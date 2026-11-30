import {createHash,createPublicKey,sign,verify,type KeyObject} from 'node:crypto';
import {parseRawManifest} from '../../packages/pcr-docs/lib/raw-manifest.ts';
import type {ProductIdentity} from './product-identity.ts';

const project='makers-5hadzwjpsblu';
const lastStaticRelease = Object.freeze({
  version: '0.4.14', tag: 'v0.4.14', sourceCommit: 'd2845bab63df2f590fc6cc46947138db71998b0e',
});
const firstBlobRelease = Object.freeze({
  version: '0.4.15', tag: 'v0.4.15', sourceCommit: 'd8f63b23ac4624e7f6bb0dc1c2c5bf0a09dec8d7',
});

/** A one-time bootstrap is available only for these two specific transitions. */
export function rawBootstrapPredecessor(identity: ProductIdentity) {
  if (identity.version === '0.4.15' && identity.tag === 'v0.4.15') return lastStaticRelease;
  if (identity.version === '0.4.16' && identity.tag === 'v0.4.16') return firstBlobRelease;
  return null;
}
const sha=(b:Uint8Array)=>createHash('sha256').update(b).digest('hex');
const canonical=(value:unknown)=>Buffer.from(JSON.stringify(value)+'\n');
function requireProof(value:unknown):asserts value {if(!value)throw Object.assign(new Error('Invalid first-release raw bootstrap proof'),{code:'PCR_PRODUCT_RAW_BOOTSTRAP_INVALID'});}
/** Compare the authenticated prior ledger to the qualified recovery ledger, including path aliases. */
export function assertRecoveryOriginals(
  prior: ProductIdentity, priorBytes: Uint8Array, current: ProductIdentity, currentBytes: Uint8Array,
): void {
  requireProof(rawBootstrapPredecessor(current) === firstBlobRelease
    && prior.version === firstBlobRelease.version && prior.tag === firstBlobRelease.tag
    && prior.sourceCommit === firstBlobRelease.sourceCommit && current.sourceCommit !== prior.sourceCommit
    && current.sourceFingerprint === prior.sourceFingerprint);
  const before = parseRawManifest(priorBytes, prior).files;
  const after = parseRawManifest(currentBytes, current).files;
  requireProof(before.length === after.length && before.every((row, index) => {
    const next = after[index];
    return next && row.every((field, column) => field === next[column]);
  }));
}
function facts(identity:ProductIdentity,bytes:Uint8Array,productHash:string,runId:string,attempt:string){
  const predecessor = rawBootstrapPredecessor(identity);
  requireProof(predecessor && /^\d+$/.test(runId) && /^[1-9]\d*$/.test(attempt) && /^[a-f0-9]{64}$/.test(productHash));
  const ledger=parseRawManifest(bytes,identity),objects=new Map<string,number>();
  for(const [,length,digest] of ledger.files)objects.set(digest,length);
  const entries=[...objects].sort(([a],[b])=>a<b?-1:a>b?1:0);
  const format = predecessor === firstBlobRelease
    ? {schema: 2, kind: 'pcr-raw-production-stage-recovery', recoveryFrom: firstBlobRelease, uploaded: 0, reused: objects.size}
    : {schema: 1, kind: 'pcr-first-raw-production-stage'};
  return {...format,projectId:project,store:'pcr-raw-v1',runId,attempt,identity,
    productManifestSha256:productHash,rawManifestSha256:'sha256:'+sha(bytes),rawManifestBytes:bytes.length,
    paths:ledger.files.length,objects:objects.size,objectBytes:entries.reduce((s,e)=>s+e[1],0),
    objectInventorySha256:sha(canonical(entries))};
}
export interface BootstrapStage {sourceCommit:string;version:string;manifestSha256:string;paths:number;uniqueObjects:number;uploaded:number;reused:number;manifestUploaded:boolean}
/** Called by the local operator only after the linked primary project's SDK has verified every object and the activated ledger. */
export function signRawBootstrap(identity:ProductIdentity,bytes:Uint8Array,productHash:string,stage:BootstrapStage,key:KeyObject,runId:string,attempt:string,now=Date.now()){
  const f=facts(identity,bytes,productHash,runId,attempt);
  requireProof(key.type==='private'&&key.asymmetricKeyType==='ed25519'&&stage.sourceCommit===identity.sourceCommit
    &&stage.version===identity.version&&stage.manifestSha256===f.rawManifestSha256&&stage.paths===f.paths&&stage.uniqueObjects===f.objects
    &&Number.isSafeInteger(stage.uploaded)&&stage.uploaded>=0&&Number.isSafeInteger(stage.reused)&&stage.reused>=0
    &&stage.uploaded+stage.reused===f.objects&&typeof stage.manifestUploaded==='boolean');
  if (f.schema === 2) requireProof(stage.uploaded === 0 && stage.reused === f.objects);
  const body={...f,verifiedAt:new Date(now).toISOString()};
  return canonical({body,signature:sign(null,canonical(body),key).toString('base64url')});
}
export function verifyRawBootstrap(receipt:Uint8Array,authority:string,identity:ProductIdentity,bytes:Uint8Array,productHash:string,runId:string,attempt:string,now=Date.now()){
  requireProof(receipt.length>0&&receipt.length<=4096);
  const [commit,spki,...extra]=authority.split(':');requireProof(commit===identity.sourceCommit&&extra.length===0&&spki&&/^[A-Za-z0-9_-]{50,80}$/.test(spki));
  const key=createPublicKey({key:Buffer.from(spki,'base64url'),format:'der',type:'spki'});
  requireProof(key.asymmetricKeyType==='ed25519');
  const value:unknown=JSON.parse(Buffer.from(receipt).toString('utf8'));
  requireProof(value&&typeof value==='object'&&'body'in value&&'signature'in value&&typeof value.signature==='string'&&/^[a-zA-Z0-9_-]{86}$/.test(value.signature));
  const b=value.body;requireProof(b&&typeof b==='object'&&'verifiedAt'in b&&typeof b.verifiedAt==='string');
  const time=Date.parse(b.verifiedAt);requireProof(Number.isFinite(time)&&time<=now+30_000&&now-time<6*60*60_000&&new Date(time).toISOString()===b.verifiedAt);
  const expected={...facts(identity,bytes,productHash,runId,attempt),verifiedAt:b.verifiedAt};
  requireProof(Buffer.from(receipt).equals(canonical({body:expected,signature:value.signature})));
  requireProof(verify(null,canonical(expected),key,Buffer.from(value.signature,'base64url')));
  return {verified:true,method:'linked-primary-project',sourceCommit:identity.sourceCommit,manifestSha256:expected.rawManifestSha256,
    objects:expected.objects,paths:expected.paths,verifiedAt:expected.verifiedAt,receiptSha256:sha(receipt)};
}
