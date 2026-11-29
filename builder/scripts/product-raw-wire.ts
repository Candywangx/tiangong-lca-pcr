import {createHash} from 'node:crypto';
import {Agent,request} from 'node:https';
import {brotliDecompressSync,gunzipSync} from 'node:zlib';
import type {IncomingHttpHeaders} from 'node:http';
import type {Socket} from 'node:net';
import type {ProductManifest} from './release-types.ts';
type Wire={status:number;headers:IncomingHttpHeaders;data:Buffer;socket:Socket};
const sha=(b:Uint8Array)=>createHash('sha256').update(b).digest('hex');
const invalid=():never=>{throw Object.assign(new Error('Raw download representation did not match its release.'),{code:'PCR_PRODUCT_RAW_WIRE_MISMATCH',retryable:true});};
const header=(w:Wire,k:string)=>typeof w.headers[k]==='string'?w.headers[k]:'';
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
export function verifyRawPair(head:Wire,get:Wire,size:number,digest:string,requireLength:boolean){
  const coding=header(get,'content-encoding').toLowerCase()||'identity';
  if(head.status!==200||get.status!==200||head.data.length||head.socket!==get.socket
    ||(header(head,'content-encoding').toLowerCase()||'identity')!==coding)invalid();
  const body=coding==='br'?brotliDecompressSync(get.data,{maxOutputLength:size}):coding==='gzip'?gunzipSync(get.data,{maxOutputLength:size}):coding==='identity'?get.data:invalid();
  if(body.length!==size||sha(body)!==digest)invalid();
  const etag='"'+createHash('md5').update(body).digest('hex')+'"';
  for(const r of [head,get]){
    const n=header(r,'content-length'),cc=header(r,'cache-control').toLowerCase().split(',').map(x=>x.trim());
    if((n&&(!/^\d+$/.test(n)||Number(n)!==get.data.length)) || header(r,'etag')!==etag
      ||header(r,'content-type').toLowerCase().split(';')[0]!=='application/json'
      ||!/^attachment(?:;|$)/i.test(header(r,'content-disposition'))||header(r,'x-content-type-options').toLowerCase()!=='nosniff'
      ||!header(r,'x-robots-tag').toLowerCase().split(/[,\s]+/).includes('noindex')
      ||!cc.includes('public')||!cc.includes('max-age=0')||!cc.includes('must-revalidate'))invalid();
  }
  if(requireLength && (!header(head,'content-length')||coding!=='identity'))invalid();
  return {coding,encodedBytes:get.data.length,originalBytes:body.length,etag,verified:true};
}
export async function verifyProductionRawWire(manifest:ProductManifest,timeoutMs=120_000){
  const sample=manifest.web.probes.rawDownload;
  const origin=manifest.web.origin;
  if(origin!=='https://pcr.tiangong.earth'||sample.path!=='/generated/raw/classifications/indexes/cpc-3.0-coverage.json'
    ||!Number.isSafeInteger(sample.bytes)||sample.bytes<4||sample.bytes>=25_000_000||!/^sha256:[a-f0-9]{64}$/.test(sample.sha256))invalid();
  const url=new URL(sample.path,origin),deadline=Date.now()+timeoutMs,rows=[];
  const budget=()=>Math.max(1,Math.min(30_000,deadline-Date.now()));
  for(const accept of ['identity','br','gzip','gzip, deflate, br']){
    const agent=new Agent({keepAlive:true,maxSockets:1,maxFreeSockets:1});
    try{
      const headers={'accept-encoding':accept,'user-agent':'PCR-product-wire-verification'};
      const h=await wire(url,'HEAD',headers,agent,0,budget());
      const g=await wire(url,'GET',headers,agent,sample.bytes+65536,budget());
      const result=verifyRawPair(h,g,sample.bytes,sample.sha256.slice(7),accept==='identity');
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
  return {verified:true,sourceCommit:manifest.identity.sourceCommit,path:sample.path,rows};
}
