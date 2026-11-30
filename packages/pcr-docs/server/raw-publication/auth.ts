import {createRemoteJWKSet,jwtVerify,type JWTVerifyGetKey} from 'jose';

export const PUBLISHER_ISSUER='https://token.actions.githubusercontent.com';
export const PUBLISHER_AUDIENCE='https://pcr.tiangong.earth/api/raw-publish';
const repository='tiangong-lca/pcr';
const keys=createRemoteJWKSet(new URL(PUBLISHER_ISSUER+'/.well-known/jwks'),{timeoutDuration:8000});
export interface ReleaseGrant {sourceCommit:string;version:string;tag:string;runId:string;attempt:string}
export interface PublisherPolicy {audience:string;refPrefix:string;workflow:string;refType:'tag'|'branch';subject:(ref:string)=>string;environment?:string}
export const productionPolicy:PublisherPolicy={
  audience:PUBLISHER_AUDIENCE,refType:'tag',refPrefix:'refs/tags/',workflow:repository+'/.github/workflows/publish.yml',
  subject:()=> 'repo:tiangong-lca@327771381/pcr@1277836444:environment:npm-release',environment:'npm-release',
};
export class OriginError extends Error {
  readonly status:number; readonly code:string;
  constructor(status:number,code:string){super(code);this.status=status;this.code=code;}
}
/** QA can inject an isolated audience/keyset. The production entry uses only the fixed GitHub issuer and tag policy. */
export async function authorizePublisher(header:string|null,policy=productionPolicy,verifyKeys:JWTVerifyGetKey=keys):Promise<ReleaseGrant>{
  if(!header || !/^Bearer [A-Za-z0-9_.-]{40,16000}$/.test(header))throw new OriginError(401,'publisher_identity_required');
  let p;
  try{
    const verified=await jwtVerify(header.slice(7),verifyKeys,{algorithms:['RS256'],issuer:PUBLISHER_ISSUER,
      audience:policy.audience,maxTokenAge:'10m',clockTolerance:5,requiredClaims:['exp','iat','sub']});
    p=verified.payload;
  }catch{throw new OriginError(401,'publisher_identity_invalid');}
  const ref=p.ref;
  if(typeof ref!=='string'||!ref.startsWith(policy.refPrefix)||p.repository!==repository
    ||p.repository_id!=='1277836444'||p.repository_owner_id!=='327771381'||p.sub!==policy.subject(ref)
    ||p.ref_type!==policy.refType||p.workflow_ref!==policy.workflow+'@'+ref||p.environment!==policy.environment
    ||typeof p.sha!=='string'||! /^[0-9a-f]{40}$/.test(p.sha)||p.workflow_sha!==p.sha
    ||!['push','workflow_dispatch'].includes(String(p.event_name))
    ||typeof p.run_id!=='string'||!/^\d+$/.test(p.run_id)||typeof p.run_attempt!=='string'||!/^[1-9]\d*$/.test(p.run_attempt))
    throw new OriginError(403,'publisher_scope_denied');
  const tag=ref.slice(policy.refPrefix.length);
  if(!/^v(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[0-9A-Za-z][0-9A-Za-z.-]*)?$/.test(tag))
    throw new OriginError(403,'publisher_tag_required');
  return {sourceCommit:p.sha,version:tag.slice(1),tag,runId:p.run_id,attempt:p.run_attempt};
}
