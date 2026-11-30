import {createHash} from 'node:crypto';
import {OriginError,type ReleaseGrant} from './auth.ts';
import {parseRawManifest,rawManifestSourcePath,RAW_MANIFEST_LIMIT,RAW_FILE_LIMIT,type RawManifestRow} from '../../lib/raw-manifest.ts';

const repository='tiangong-lca/pcr';
export const batchSize=32;
export const hash=(data:Uint8Array):string=>createHash('sha256').update(data).digest('hex');
export type SourceFetch=(input:string,options:RequestInit)=>Promise<Response>;
export interface Ledger {bytes:Uint8Array;rows:number;objects:RawManifestRow[];digest:string}
const object=(value:unknown):Record<string,unknown>=>{
  if(!value||typeof value!=='object'||Array.isArray(value))throw new OriginError(409,'sealed_release_invalid');
  return value as Record<string,unknown>;
};
const decoder=new TextDecoder('utf-8',{fatal:true});
const gitHosts=new Set(['release-assets.githubusercontent.com','objects.githubusercontent.com','github-releases.githubusercontent.com']);
async function boundedGitRead(initial:URL,limit:number,release:boolean,fetcher:SourceFetch):Promise<Uint8Array>{
  let url=initial;
  for(let hop=0;hop<5;hop++){
    if(url.protocol!=='https:'||url.username||url.password||url.port||url.hash
      ||!(url.href===initial.href || (release && gitHosts.has(url.hostname))))throw new OriginError(409,'untrusted_source_redirect');
    const res=await fetcher(url.href,{redirect:'manual',headers:{'accept-encoding':'identity'},signal:AbortSignal.timeout(35_000)});
    if([301,302,303,307,308].includes(res.status)){
      const location=res.headers.get('location');await res.body?.cancel();if(!location)break;url=new URL(location,url);continue;
    }
    if(!res.ok||res.status!==200||!res.body){await res.body?.cancel();throw new OriginError(503,'qualified_source_unavailable');}
    const len=res.headers.get('content-length');
    if(len!==null&&(!/^\d+$/.test(len)||Number(len)>limit)){await res.body.cancel();throw new OriginError(409,'source_too_large');}
    const reader=res.body.getReader(),parts:Uint8Array[]=[];let length=0;
    try{
      for(;;){const {value,done}=await reader.read();if(done)break;
        if(!value||value.length>limit-length)throw new OriginError(409,'source_too_large');
        parts.push(value);length+=value.length;
      }
    }finally{await reader.cancel().catch(()=>{});}
    return Buffer.concat(parts,length);
  }
  throw new OriginError(503,'source_redirect_limit');
}
export function checkBytes(bytes:Uint8Array,size:number,digest:string):void{
  if(bytes.length!==size||hash(bytes)!==digest)throw new OriginError(409,'immutable_bytes_differ');
}
export function ledgerFromBytes(bytes:Uint8Array,grant:ReleaseGrant,digest:string):Ledger{
  if(hash(bytes)!==digest)throw new OriginError(409,'manifest_hash_mismatch');
  const m=parseRawManifest(bytes);
  if(m.identity.sourceCommit!==grant.sourceCommit||m.identity.version!==grant.version||m.identity.tag!==grant.tag)
    throw new OriginError(409,'manifest_identity_mismatch');
  const seen=new Set<string>(),objects:RawManifestRow[]=[];
  for(const row of m.files){if(!seen.has(row[2])){objects.push(row);seen.add(row[2]);}}
  return {bytes,rows:m.files.length,objects,digest};
}
export async function loadQualifiedLedger(grant:ReleaseGrant,digest:string,fetcher:SourceFetch=fetch):Promise<Ledger>{
  const prefix='https://github.com/'+repository+'/releases/download/'+grant.tag+'/';
  const asset=(name:string,limit:number)=>boundedGitRead(new URL(prefix+name),limit,true,fetcher);
  const [releaseBytes,proofBytes]=await Promise.all([asset('release.json',4*1024*1024),asset('build-proof.json',64*1024)]);
  const release=object(JSON.parse(decoder.decode(releaseBytes))),proof=object(JSON.parse(decoder.decode(proofBytes)));
  const identity=object(release.identity), proofId=object(proof.identity), probe=object(object(object(release.web).probes).rawManifest);
  if(proof.schema!==1||proof.manifestSha256!==hash(releaseBytes)||!/^\d+$/.test(String(proof.artifactId))
    ||!/^\d+$/.test(String(proof.runId))||identity.sourceCommit!==grant.sourceCommit||identity.version!==grant.version||identity.tag!==grant.tag
    ||Object.keys(identity).some(k=>identity[k]!==proofId[k])||probe.path!=='/generated/raw-manifest.json'||probe.sha256!=='sha256:'+digest
    ||typeof probe.bytes!=='number'||!Number.isSafeInteger(probe.bytes)||probe.bytes<=0||probe.bytes>=RAW_MANIFEST_LIMIT)
    throw new OriginError(409,'original_build_proof_mismatch');
  const bytes=await asset('raw-manifest.json',probe.bytes);
  checkBytes(bytes,probe.bytes,digest);
  const m=parseRawManifest(bytes);if(m.identity.sourceFingerprint!==identity.sourceFingerprint)throw new OriginError(409,'manifest_fingerprint_mismatch');
  return ledgerFromBytes(bytes,grant,digest);
}
export async function fetchOriginal(grant:ReleaseGrant,row:RawManifestRow,fetcher:SourceFetch=fetch):Promise<Uint8Array>{
  const relative=rawManifestSourcePath(row[0]);
  const url=new URL('https://raw.githubusercontent.com/'+repository+'/'+grant.sourceCommit+'/'+relative.split('/').map(encodeURIComponent).join('/'));
  const body=await boundedGitRead(url,Math.min(RAW_FILE_LIMIT-1,row[1]),false,fetcher);
  checkBytes(body,row[1],row[2]);return body;
}
