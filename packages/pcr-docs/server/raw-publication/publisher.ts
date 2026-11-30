import {getStore} from '@edgeone/pages-blob';
import {authorizePublisher,OriginError,type ReleaseGrant} from './auth.ts';
import {batchSize,hash,checkBytes,fetchOriginal,loadQualifiedLedger,type Ledger} from './release.ts';
import type {RawManifestRow} from '../../lib/raw-manifest.ts';

declare module '@edgeone/pages-blob' {
  function getStore(options:{name:string;consistency:'strong'}):import('@edgeone/pages-blob').Store;
}
export interface PublicationStore {
  get(key:string,options:{type:'arrayBuffer';consistency:'strong'}):Promise<ArrayBuffer|null>;
  set(key:string,bytes:ArrayBuffer):Promise<void>;
}
export interface PublisherDependencies {
  authorize(header:string|null):Promise<ReleaseGrant>;
  storage():PublicationStore;
  ledger(grant:ReleaseGrant,digest:string):Promise<Ledger>;
  original(grant:ReleaseGrant,row:RawManifestRow):Promise<Uint8Array>;
}
const encode=(value:unknown)=>new TextEncoder().encode(JSON.stringify(value)+'\n');
const reply=(value:unknown,status=200)=>Response.json(value,{status,headers:{'cache-control':'no-store','x-content-type-options':'nosniff'}});
const isNativeRequest=(value:unknown):boolean=>value instanceof Request;
const read=async(s:PublicationStore,key:string)=>{
  const data=await s.get(key,{type:'arrayBuffer',consistency:'strong'});return data===null?null:new Uint8Array(data);
};
async function putVerified(s:PublicationStore,key:string,bytes:Uint8Array):Promise<boolean>{
  const sha=hash(bytes),prev=await read(s,key);
  if(prev!==null){checkBytes(prev,bytes.length,sha);return false;}
  await s.set(key,new Uint8Array(bytes).buffer);
  const after=await read(s,key);
  if(after===null)throw new OriginError(503,'blob_write_unconfirmed');
  checkBytes(after,bytes.length,sha);return true;
}
async function strictRequest(req:Request):Promise<{op:'prepare'|'batch'|'activate'|'status';digest:string;index:number}>{
  if(!/^application\/json(?:\s*;|$)/i.test(req.headers.get('content-type')??''))throw new OriginError(415,'json_required');
  const declared=req.headers.get('content-length'),limit=1024;
  if(declared!==null && (!/^\d+$/.test(declared)||Number(declared)>limit))throw new OriginError(413,'request_too_large');
  let bytes:Uint8Array;
  // The official bridge supplies a genuine Request but shadows its .body getter
  // with parsed JSON. A standard Request transfer uses the native body slot,
  // avoids that getter and preserves a single bounded stream even without CL.
  const standard=isNativeRequest(req);
  let body:Request['body']|undefined;
  if(standard)body=new Request(req).body;
  else{try{body=req.body;}catch{body=undefined;}}
  if(body && typeof body.getReader==='function'){
    const reader=body.getReader(),pieces:Uint8Array[]=[];let n=0;
    try{for(;;){const {done,value}=await reader.read();if(done)break;
      if(!value||value.length>limit-n)throw new OriginError(413,'request_too_large');
      pieces.push(value);n+=value.length;
    }}finally{await reader.cancel().catch(()=>{});}
    bytes=Buffer.concat(pieces,n);
  }else if(standard){
    bytes=new Uint8Array();
  }else{
    // Makers' Node bridge exposes arrayBuffer even when its body is not a Web stream.
    // Require a bounded transport length before using this buffered compatibility path.
    if(declared===null)throw new OriginError(411,'content_length_required');
    bytes=new Uint8Array(await req.arrayBuffer());
  }
  if(bytes.byteLength>limit || (declared!==null && bytes.byteLength!==Number(declared)))throw new OriginError(413,'request_too_large');
  let value;try{value=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)) as unknown;}catch{throw new OriginError(400,'invalid_command');}
  if(!value||typeof value!=='object'||Array.isArray(value))throw new OriginError(400,'invalid_command');
  const r=value as Record<string,unknown>;
  if(!['prepare','batch','activate','status'].includes(String(r.op))||typeof r.digest!=='string'||!/^sha256:[a-f0-9]{64}$/.test(r.digest))throw new OriginError(400,'invalid_command');
  const indexed=r.op==='batch'||r.op==='status';
  if(Object.keys(r).sort().join(',')!==(indexed?'digest,index,op':'digest,op') || (indexed&&(!Number.isSafeInteger(r.index)||Number(r.index)<0)))
    throw new OriginError(400,'invalid_command');
  return {op:r.op as 'prepare'|'batch'|'activate'|'status',digest:r.digest.slice(7),index:indexed?Number(r.index):0};
}
async function boundedWorkers<T>(values:readonly T[],width:number,work:(value:T)=>Promise<void>){
  let n=0,stopping=false;
  async function worker(){
    try{while(!stopping&&n<values.length)await work(values[n++]!);}catch(e){stopping=true;throw e;}
  }
  const results=await Promise.allSettled(Array.from({length:Math.min(width,values.length)},worker));
  for(const r of results)if(r.status==='rejected')throw r.reason;
}
/** Only tag-bound, publicly sealed repository sources enter the local project store. There is no generic Blob/DNS/account API. */
export function createOriginPublisher(deps:PublisherDependencies){
  const cache=new Map<string,{until:number;promise:Promise<Ledger>}>();
  const flights=new Map<string,Promise<{uploaded:number;reused:number}>>();
  const load=(grant:ReleaseGrant,digest:string,refresh=false)=>{
    const key=grant.sourceCommit+'/'+digest;
    const old=cache.get(key);if(!refresh&&old&&Date.now()<old.until)return old.promise;
    if(cache.size>=2)cache.delete(cache.keys().next().value!);
    const promise=deps.ledger(grant,digest).catch(error=>{if(cache.get(key)?.promise===promise)cache.delete(key);throw error;});
    cache.set(key,{until:Date.now()+300_000,promise});return promise;
  };
  return async(req:Request):Promise<Response>=>{
    if(req.method!=='POST')return reply({code:'post_required'},405);
    try{
      const grant=await deps.authorize(req.headers.get('authorization'));
      const cmd=await strictRequest(req), ledger=await load(grant,cmd.digest,cmd.op==='activate');
      const groups=Math.ceil(ledger.objects.length/batchSize);
      const common={sourceCommit:grant.sourceCommit,tag:grant.tag,manifestSha256:'sha256:'+cmd.digest,paths:ledger.rows,objects:ledger.objects.length,batches:groups};
      if(cmd.op==='prepare')return reply(common);
      const store=deps.storage();
      const rowsAt=(i:number)=>ledger.objects.slice(i*batchSize,(i+1)*batchSize);
      const receiptKey=(i:number)=>`checks/v1/${cmd.digest}/${grant.runId}-${grant.attempt}/${i}`;
      const receiptBinding=(i:number)=>({schema:1,source:grant.sourceCommit,digest:cmd.digest,run:grant.runId,attempt:grant.attempt,index:i,
        members:hash(encode(rowsAt(i).map(r=>[r[2],r[1]])))});
      const checked=async(i:number)=>{
        const value=await read(store,receiptKey(i));if(value===null)return null;
        if(value.length>1024)throw new OriginError(409,'batch_receipt_invalid');
        let rec:unknown;try{rec=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(value)) as unknown;}catch{throw new OriginError(409,'batch_receipt_invalid');}
        if(!rec || typeof rec!=='object'||!('uploaded'in rec)||!('reused'in rec))throw new OriginError(409,'batch_receipt_invalid');
        const uploaded=rec.uploaded,reused=rec.reused;
        if(typeof uploaded!=='number'||typeof reused!=='number'||!Number.isSafeInteger(uploaded)||uploaded<0
          ||!Number.isSafeInteger(reused)||reused<0||uploaded+reused!==rowsAt(i).length)throw new OriginError(409,'batch_receipt_invalid');
        const expected=encode({...receiptBinding(i),uploaded,reused});checkBytes(value,expected.length,hash(expected));return{uploaded,reused};
      };
      if(cmd.op==='activate'){
        await boundedWorkers(Array.from({length:groups},(_,i)=>i),8,async i=>{
          if(!await checked(i))throw new OriginError(409,'unverified_object_batch');
        });
        const manifestUploaded=await putVerified(store,'manifests/sha256/'+cmd.digest,ledger.bytes);
        return reply({...common,verified:true,manifestUploaded});
      }
      if(cmd.index>=groups)throw new OriginError(400,'batch_out_of_range');
      const previous=await checked(cmd.index);
      if(previous)return reply({...common,index:cmd.index,verified:true,...previous,replayed:true});
      if(cmd.op==='status')return reply({...common,index:cmd.index,verified:false});
      const flightKey=receiptKey(cmd.index);
      let pending=flights.get(flightKey);
      if(!pending){
        const stage=async()=>{
          let uploaded=0,reused=0;
          await boundedWorkers(rowsAt(cmd.index),4,async row=>{
            const [,size,sha]=row,key='objects/sha256/'+sha;
            const previous=await read(store,key);
            if(previous!==null){checkBytes(previous,size,sha);reused++;return;}
            const bytes=await deps.original(grant,row);checkBytes(bytes,size,sha);
            // putVerified repeats the strong read after fetching source, so a concurrent completed write is reused.
            if(await putVerified(store,key,bytes))uploaded++;else reused++;
          });
          await putVerified(store,flightKey,encode({...receiptBinding(cmd.index),uploaded,reused}));
          return {uploaded,reused};
        };
        pending=stage().finally(()=>{flights.delete(flightKey);});flights.set(flightKey,pending);
      }
      return reply({...common,index:cmd.index,verified:true,...await pending});
    }catch(err){return err instanceof OriginError?reply({code:err.code},err.status):reply({code:'origin_temporarily_unavailable'},503);}
  };
}
export const productionPublisher=createOriginPublisher({
  authorize:authorizePublisher,storage:()=>getStore({name:'pcr-raw-v1',consistency:'strong'}),ledger:loadQualifiedLedger,original:fetchOriginal,
});
