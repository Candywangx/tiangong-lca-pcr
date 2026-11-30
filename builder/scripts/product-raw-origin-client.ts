import {setTimeout as pause} from 'node:timers/promises';
import type {ProductIdentity} from './product-identity.ts';
import {parseRawManifest} from '../../packages/pcr-docs/lib/raw-manifest.ts';
import {createHash} from 'node:crypto';

export const productionOrigin='https://pcr.tiangong.earth';
const audience=productionOrigin+'/api/raw-publish';
type Command={op:'prepare'|'batch'|'activate'|'status';digest:string;index?:number};
type Reply=Record<string,unknown>;
export type OriginCommand=(command:Command)=>Promise<Reply>;
const error=(code:string)=>Object.assign(new Error(code),{code,retryable:true});
const hash=(b:Uint8Array)=>createHash('sha256').update(b).digest('hex');
async function replyJson(response:Response,limit:number):Promise<unknown>{
  const declared=response.headers.get('content-length');
  if(declared!==null&&(!/^\d+$/.test(declared)||Number(declared)>limit)){await response.body?.cancel();throw error('PCR_PRODUCT_ORIGIN_RECEIPT_INVALID');}
  if(!response.body)throw error('PCR_PRODUCT_ORIGIN_RECEIPT_INVALID');
  const reader=response.body.getReader(),parts:Uint8Array[]=[];let size=0;
  try{
    for(;;){const {done,value}=await reader.read();if(done)break;
      if(!value||value.length>limit-size)throw error('PCR_PRODUCT_ORIGIN_RECEIPT_INVALID');
      parts.push(value);size+=value.length;
    }
  }finally{await reader.cancel().catch(()=>{});}
  try{return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(parts,size))) as unknown;}
  catch{throw error('PCR_PRODUCT_ORIGIN_RECEIPT_INVALID');}
}
export function actionsOriginClient(env:NodeJS.ProcessEnv,fetcher:typeof fetch=fetch):OriginCommand{
  const requestToken=env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
  if(!requestToken||!env.ACTIONS_ID_TOKEN_REQUEST_URL)throw error('PCR_PRODUCT_ORIGIN_OIDC_REQUIRED');
  const url=new URL(env.ACTIONS_ID_TOKEN_REQUEST_URL);
  if(url.protocol!=='https:'||url.username||url.password||url.port||url.hash||!url.hostname.endsWith('.actions.githubusercontent.com'))
    throw error('PCR_PRODUCT_ORIGIN_OIDC_ENDPOINT');
  url.searchParams.set('audience',audience);
  let credential:Promise<string>|undefined,until=0;
  const token=()=>{
    if(!credential||Date.now()>=until){
      until=Date.now()+90_000;
      credential=(async()=>{
        const r=await fetcher(url,{headers:{authorization:'Bearer '+requestToken},redirect:'error',signal:AbortSignal.timeout(10_000)});
        if(r.status!==200)throw error('PCR_PRODUCT_ORIGIN_OIDC_UNAVAILABLE');
        const result=await replyJson(r,20_000);
        if(!result||typeof result!=='object'||!('value'in result)||typeof result.value!=='string'
          ||! /^[\w.-]{40,16000}$/.test(result.value))throw error('PCR_PRODUCT_ORIGIN_OIDC_INVALID');
        return result.value;
      })().catch(err=>{credential=undefined;throw err;});
    }
    return credential;
  };
  return async command=>{
    const auth=await token();
    const r=await fetcher(audience,{method:'POST',redirect:'error',headers:{authorization:'Bearer '+auth,'content-type':'application/json'},
      body:JSON.stringify(command),signal:AbortSignal.timeout(145_000)});
    if(r.status===401)credential=undefined;
    if(r.status!==200){
      await r.body?.cancel();
      throw Object.assign(error('PCR_PRODUCT_ORIGIN_STAGE_HTTP_'+r.status),{httpStatus:r.status,originOperation:command.op});
    }
    const result=await replyJson(r,4096);
    if(!result||typeof result!=='object'||Array.isArray(result))throw error('PCR_PRODUCT_ORIGIN_RECEIPT_INVALID');
    return result as Reply;
  };
}
/** Replayed batches are re-bound to the same canonical digest, workflow run and attempt at the origin. */
export async function stageOriginDownloads(bytes:Uint8Array,identity:ProductIdentity,readOriginal:(path:string)=>Uint8Array,
  invoke:OriginCommand,wait:(ms:number)=>Promise<unknown>=pause){
  const manifest=parseRawManifest(bytes,identity),unique=new Set<string>();
  for(const [path,size,sha] of manifest.files){
    const original=readOriginal(path);
    if(original.length!==size||hash(original)!==sha)throw error('PCR_PRODUCT_ORIGIN_LOCAL_ORIGINAL_MISMATCH');
    unique.add(sha);
  }
  const digest='sha256:'+hash(bytes);
  const common=(r:Reply)=>{
    if(r.sourceCommit!==identity.sourceCommit||r.tag!==identity.tag||r.manifestSha256!==digest
      ||r.paths!==manifest.files.length||r.objects!==unique.size||r.batches!==Math.ceil(unique.size/32))
      throw error('PCR_PRODUCT_ORIGIN_RECEIPT_MISMATCH');
  };
  const prepared=await invoke({op:'prepare',digest});common(prepared);
  let index=0,uploaded=0,reused=0,stopping=false;
  const blocks=Number(prepared.batches);
  async function work(){
    try{
      while(!stopping && index<blocks){
        const i=index++,size=Math.min(32,unique.size-32*i);
        let accepted:Reply|undefined;
        for(let attempt=0;attempt<3&&!accepted;attempt++){
          try{accepted=await invoke({op:'batch',digest,index:i});}
          catch(err){
            const status=await invoke({op:'status',digest,index:i});common(status);
            if(status.index!==i)throw error('PCR_PRODUCT_ORIGIN_RECEIPT_MISMATCH');
            if(status.verified===true)accepted=status;
            else if(!(err instanceof Error && 'code' in err && err.code==='PCR_PRODUCT_ORIGIN_STAGE_HTTP_503') || attempt===2)throw err;
            else await wait(1000*(attempt+1));
          }
        }
        if(!accepted)throw error('PCR_PRODUCT_ORIGIN_BATCH_UNCONFIRMED');
        common(accepted);
        const u=accepted.uploaded,r=accepted.reused;
        if(accepted.index!==i||accepted.verified!==true||typeof u!=='number'||typeof r!=='number'
          ||!Number.isSafeInteger(u)||u<0||!Number.isSafeInteger(r)||r<0||u+r!==size)
          throw error('PCR_PRODUCT_ORIGIN_BATCH_MISMATCH');
        uploaded+=u;reused+=r;
      }
    }catch(err){stopping=true;throw err;}
  }
  const jobs=await Promise.allSettled(Array.from({length:Math.min(4,blocks)},work));
  for(const job of jobs)if(job.status==='rejected')throw job.reason;
  const active=await invoke({op:'activate',digest});common(active);
  if(active.verified!==true||typeof active.manifestUploaded!=='boolean')throw error('PCR_PRODUCT_ORIGIN_ACTIVATION_UNCONFIRMED');
  return {sourceCommit:identity.sourceCommit,version:identity.version,manifestSha256:digest,paths:manifest.files.length,
    uniqueObjects:unique.size,uploaded,reused,manifestUploaded:active.manifestUploaded};
}
