import {createHash} from 'node:crypto';
import {Agent,request} from 'node:https';
import {brotliDecompressSync,gunzipSync} from 'node:zlib';
import type {IncomingHttpHeaders} from 'node:http';
import type {Socket} from 'node:net';
import type {ProductManifest} from './release-types.ts';
type Wire={status:number;headers:IncomingHttpHeaders;data:Buffer;socket:Socket};
type ContentCoding='identity'|'br'|'gzip';
export const RAW_WIRE_ORIGIN='https://pcr.tiangong.earth';
export const RAW_WIRE_PATH='/generated/raw/classifications/indexes/cpc-3.0-coverage.json';
export const RAW_WIRE_ACCEPT_ENCODINGS=['identity','br','gzip','gzip, deflate, br'] as const;
export interface RawWireRequest {origin:string;path:string;acceptEncoding:string}
interface RawPairVerification {
  coding:ContentCoding;headCoding:ContentCoding;encodedBytes:number;originalBytes:number;
  /** HEAD's declared coded-representation size, not a measurement of fetched coded bytes. */
  headDeclaredEncodedBytes:number|null;acceptedHeadCodingDifference:boolean;
  sha256:string;etag:string;verified:true;
}
const sha=(b:Uint8Array)=>createHash('sha256').update(b).digest('hex');
function invalid():never{throw Object.assign(new Error('Raw download representation did not match its release.'),{code:'PCR_PRODUCT_RAW_WIRE_MISMATCH',retryable:true});}
const header=(w:Wire,k:string)=>typeof w.headers[k]==='string'?w.headers[k]:'';
const isRecord=(value:unknown):value is Record<string,unknown>=>typeof value==='object'&&value!==null&&!Array.isArray(value);
const isCoding=(value:unknown):value is ContentCoding=>value==='identity'||value==='br'||value==='gzip';
function isNegotiatedCoding(accept:string,coding:ContentCoding){
  return coding==='identity'||coding==='br'&&(accept==='br'||accept==='gzip, deflate, br')
    ||coding==='gzip'&&(accept==='gzip'||accept==='gzip, deflate, br');
}
function permitsHeadCodingDifference(context:RawWireRequest|undefined,headCoding:ContentCoding,coding:ContentCoding){
  if(!context||context.origin!==RAW_WIRE_ORIGIN||context.path!==RAW_WIRE_PATH||coding!=='identity')return false;
  return headCoding!=='identity'&&isNegotiatedCoding(context.acceptEncoding,headCoding);
}
function declaredLength(response:Wire,limit:number):number|null{
  const value=response.headers['content-length'];
  if(value===undefined)return null;
  if(typeof value!=='string')invalid();
  const bytes=Number(value);
  if(!/^\d+$/.test(value)||!Number.isSafeInteger(bytes)||bytes<=0||bytes>limit)invalid();
  return bytes;
}
function wire(url:URL,method:'GET'|'HEAD',headers:Record<string,string>,agent:Agent,limit:number,timeout:number):Promise<Wire>{
  return new Promise((resolve,reject)=>{
    const req=request(url,{method,headers,agent,signal:AbortSignal.timeout(timeout)},res=>{
      const parts:Buffer[]=[];let size=0;const socket=res.socket;
      res.on('data',(b:Buffer)=>{if(b.length>limit-size){req.destroy(new Error('Raw wire limit'));return;}size+=b.length;parts.push(b);});
      res.once('error',reject);res.once('aborted',()=>reject(new Error('Raw wire interrupted')));
      res.once('end',()=>resolve({status:res.statusCode??0,headers:res.headers,data:Buffer.concat(parts,size),socket}));
    });
    req.once('error',reject);req.end();
  });
}
export function verifyRawPair(head:Wire,get:Wire,size:number,digest:string,requireLength:boolean,context?:RawWireRequest):RawPairVerification{
  if(!Number.isSafeInteger(size)||size<=0||size>=25_000_000||!/^[a-f0-9]{64}$/.test(digest))invalid();
  const coding=header(get,'content-encoding').toLowerCase()||'identity';
  const headCoding=header(head,'content-encoding').toLowerCase()||'identity';
  if(!isCoding(coding)||!isCoding(headCoding)||head.status!==200||get.status!==200||head.data.length||head.socket!==get.socket
    ||get.data.length>size+65536||(context&&!isNegotiatedCoding(context.acceptEncoding,coding)))invalid();
  const acceptedHeadCodingDifference=headCoding!==coding;
  if(acceptedHeadCodingDifference&&(requireLength||!permitsHeadCodingDifference(context,headCoding,coding)))invalid();
  let body:Buffer;
  try{body=coding==='br'?brotliDecompressSync(get.data,{maxOutputLength:size}):coding==='gzip'?gunzipSync(get.data,{maxOutputLength:size}):get.data;}
  catch{invalid();}
  if(body.length!==size||sha(body)!==digest)invalid();
  const headDeclaredEncodedBytes=declaredLength(head,size+65536),getDeclaredEncodedBytes=declaredLength(get,size+65536);
  if((getDeclaredEncodedBytes!==null&&getDeclaredEncodedBytes!==get.data.length)
    ||(!acceptedHeadCodingDifference&&headDeclaredEncodedBytes!==null&&headDeclaredEncodedBytes!==get.data.length))invalid();
  const etag='"'+createHash('md5').update(body).digest('hex')+'"';
  for(const r of [head,get]){
    const cc=header(r,'cache-control').toLowerCase().split(',').map(x=>x.trim());
    if(header(r,'etag')!==etag
      ||header(r,'content-type').toLowerCase().split(';')[0]!=='application/json'
      ||!/^attachment(?:;|$)/i.test(header(r,'content-disposition'))||header(r,'x-content-type-options').toLowerCase()!=='nosniff'
      ||!header(r,'x-robots-tag').toLowerCase().split(/[,\s]+/).includes('noindex')
      ||!cc.includes('public')||!cc.includes('max-age=0')||!cc.includes('must-revalidate'))invalid();
  }
  if(requireLength&&(headDeclaredEncodedBytes!==size||headCoding!=='identity'||coding!=='identity'))invalid();
  return {coding,headCoding,encodedBytes:get.data.length,originalBytes:body.length,headDeclaredEncodedBytes,
    acceptedHeadCodingDifference,sha256:'sha256:'+digest,etag,verified:true};
}
/** Revalidate the bounded wire receipt at the actual stable-publication boundary. */
export function validateProductionRawWireProof(value:unknown,manifest:ProductManifest):void{
  const sample=manifest.web.probes.rawDownload;
  if(!isRecord(value)||value.verified!==true||value.origin!==RAW_WIRE_ORIGIN||manifest.web.origin!==RAW_WIRE_ORIGIN
    ||value.sourceCommit!==manifest.identity.sourceCommit||value.path!==RAW_WIRE_PATH||sample.path!==RAW_WIRE_PATH
    ||!Number.isSafeInteger(sample.bytes)||sample.bytes<4||sample.bytes>=25_000_000||!/^sha256:[a-f0-9]{64}$/.test(sample.sha256)
    ||!Array.isArray(value.rows)||value.rows.length!==RAW_WIRE_ACCEPT_ENCODINGS.length)invalid();
  let etag:unknown;
  for(const [index,row] of value.rows.entries()){
    const accept=RAW_WIRE_ACCEPT_ENCODINGS[index];
    if(!isRecord(row)||row.accept!==accept||!isCoding(row.coding)||!isCoding(row.headCoding)||row.verified!==true
      ||row.sha256!==sample.sha256||row.originalBytes!==sample.bytes||typeof row.encodedBytes!=='number'
      ||!Number.isSafeInteger(row.encodedBytes)||row.encodedBytes<=0||row.encodedBytes>sample.bytes+65536
      ||(row.coding==='identity'&&row.encodedBytes!==sample.bytes)||!isNegotiatedCoding(accept??'',row.coding)
      ||typeof row.etag!=='string'||!/^"[a-f0-9]{32}"$/.test(row.etag)
      ||(etag!==undefined&&row.etag!==etag))invalid();
    etag=row.etag;
    const declared=row.headDeclaredEncodedBytes;
    if(declared!==null&&(typeof declared!=='number'||!Number.isSafeInteger(declared)||declared<=0||declared>sample.bytes+65536))invalid();
    const difference=row.headCoding!==row.coding;
    if(row.acceptedHeadCodingDifference!==difference
      ||(difference&&!permitsHeadCodingDifference({origin:RAW_WIRE_ORIGIN,path:RAW_WIRE_PATH,acceptEncoding:accept??''},row.headCoding,row.coding))
      ||(!difference&&declared!==null&&declared!==row.encodedBytes)
      ||(accept==='identity'&&(row.coding!=='identity'||row.headCoding!=='identity'||declared!==sample.bytes)))invalid();
  }
}
export async function verifyProductionRawWire(manifest:ProductManifest,timeoutMs=120_000){
  const sample=manifest.web.probes.rawDownload;
  const origin=manifest.web.origin;
  if(origin!==RAW_WIRE_ORIGIN||sample.path!==RAW_WIRE_PATH
    ||!Number.isSafeInteger(sample.bytes)||sample.bytes<4||sample.bytes>=25_000_000||!/^sha256:[a-f0-9]{64}$/.test(sample.sha256))invalid();
  const url=new URL(sample.path,origin),deadline=Date.now()+timeoutMs,rows=[];
  const budget=()=>Math.max(1,Math.min(30_000,deadline-Date.now()));
  for(const accept of RAW_WIRE_ACCEPT_ENCODINGS){
    const agent=new Agent({keepAlive:true,maxSockets:1,maxFreeSockets:1});
    try{
      const headers={'accept-encoding':accept,'user-agent':'PCR-product-wire-verification'};
      const h=await wire(url,'HEAD',headers,agent,0,budget());
      const g=await wire(url,'GET',headers,agent,sample.bytes+65536,budget());
      const result=verifyRawPair(h,g,sample.bytes,sample.sha256.slice(7),accept==='identity',{origin,path:sample.path,acceptEncoding:accept});
      if(accept==='identity'){
        const r=await wire(url,'GET',{...headers,range:'bytes=0-3','if-range':result.etag},agent,4,budget());
        if(r.status!==206||header(r,'content-range')!=='bytes 0-3/'+sample.bytes||!r.data.equals(g.data.subarray(0,4)))invalid();
      }
      rows.push({accept,...result});
    }catch(err){
      if(err instanceof Error && 'code' in err && err.code==='PCR_PRODUCT_RAW_WIRE_MISMATCH')throw err;
      throw Object.assign(new Error('Production original-wire verification could not complete'),{code:'PCR_PRODUCT_RAW_WIRE_UNAVAILABLE',retryable:true});
    }finally{agent.destroy();}
  }
  const proof={verified:true,origin,sourceCommit:manifest.identity.sourceCommit,path:sample.path,rows};
  validateProductionRawWireProof(proof,manifest);return proof;
}
