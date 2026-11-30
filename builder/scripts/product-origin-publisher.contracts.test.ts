import assert from 'node:assert/strict';
import test from 'node:test';
import {createLocalJWKSet,exportJWK,generateKeyPair,SignJWT} from 'jose';
import {authorizePublisher,productionPolicy,PUBLISHER_ISSUER,PUBLISHER_AUDIENCE,type ReleaseGrant} from '../../packages/pcr-docs/server/raw-publication/auth.ts';
import {createOriginPublisher,type PublicationStore} from '../../packages/pcr-docs/server/raw-publication/publisher.ts';
import {hash,loadQualifiedLedger,ledgerFromBytes,fetchOriginal,type SourceFetch} from '../../packages/pcr-docs/server/raw-publication/release.ts';
import {rawManifestBytes,type RawManifestRow} from '../../packages/pcr-docs/lib/raw-manifest.ts';
import {stageOriginDownloads,actionsOriginClient,type OriginCommand} from './product-raw-origin-client.ts';
import {createPublisherEntry,onRequest as productionEntry} from '../../cloud-functions/api/raw-publish.ts';

const grant:ReleaseGrant={tag:'v0.4.15',version:'0.4.15',sourceCommit:'1'.repeat(40),runId:'1234',attempt:'1'};
const identity={schema:1 as const,version:grant.version,tag:grant.tag,sourceCommit:grant.sourceCommit,sourceFingerprint:'sha256:'+'a'.repeat(64)};
const asBytes=(value:unknown)=>new TextEncoder().encode(JSON.stringify(value)+'\n');
const values=new Map<string,Uint8Array>();
const rows:RawManifestRow[]=Array.from({length:35},(_,i)=>{
  const path='/generated/raw/library/pcrs/a/b/m'+String(i).padStart(2,'0')+'/manifest.yaml';
  const bytes=new TextEncoder().encode('row: '+String(i===34?0:i)+'\n');values.set(path,bytes);
  return [path,bytes.length,hash(bytes),'application/octet-stream'];
});
const ledger=rawManifestBytes({schemaVersion:1,identity,files:rows}),digest=hash(ledger);

test('the Cloud entry preserves a Node-bridge internal URL and never treats host headers as authorization',async()=>{
  // Official 1.7.7 createEdgeoneCompatibleRequest uses raw Node Host here;
  // eo-pages-host is used separately for routing/logging, not Request.url.
  const originalReq={url:'/api/raw-publish',headers:{host:'127.0.0.1:9000','x-forwarded-proto':'https, http',
    'eo-pages-host':'pcr.tiangong.earth','x-forwarded-host':'arbitrary.example'}};
  const protocol=originalReq.headers['x-forwarded-proto'].split(',')[0]!.trim().toLowerCase();
  const request=new Request(protocol+'://'+originalReq.headers.host+originalReq.url,{method:'POST',
    headers:{...originalReq.headers,'content-type':'application/json','content-length':'2'},body:'{}'});
  Object.defineProperty(request,'body',{get:()=>({}),configurable:true});
  const entry=createPublisherEntry(async actual=>{
    assert.equal(actual,request);assert.equal(new URL(actual.url).hostname,'127.0.0.1');
    assert.deepEqual(new Uint8Array(await actual.arrayBuffer()),new TextEncoder().encode('{}'));
    return Response.json({delegated:true});
  });
  assert.deepEqual(await(await entry({request})).json(),{delegated:true});
  for(const host of ['127.0.0.1:9000','pcr.tiangong.earth','arbitrary.example']){
    const response=await productionEntry({request:new Request('http://'+host+'/api/raw-publish',{method:'POST',
      headers:{'content-type':'application/json','x-forwarded-host':'pcr.tiangong.earth'},body:'{}'})});
    assert.equal(response.status,401);assert.deepEqual(await response.json(),{code:'publisher_identity_required'});
    assert.equal(response.headers.get('cache-control'),'no-store');
  }
  assert.equal((await productionEntry({request:new Request('http://127.0.0.1:9000/api/raw-publish')})).status,405);
});

test('real RS256 signature, issuer, audience, immutable repository subject and exact protected workflow constrain writes',async()=>{
  const {privateKey,publicKey}=await generateKeyPair('RS256',{extractable:true});
  const trusted=createLocalJWKSet({keys:[{...await exportJWK(publicKey),kid:'fixture',alg:'RS256',use:'sig'}]});
  const ref='refs/tags/'+grant.tag,claims={repository:'tiangong-lca/pcr',repository_id:'1277836444',repository_owner_id:'327771381',
    workflow_ref:productionPolicy.workflow+'@'+ref,ref_type:'tag',environment:'npm-release',ref,sha:grant.sourceCommit,workflow_sha:grant.sourceCommit,
    event_name:'workflow_dispatch',run_id:grant.runId,run_attempt:grant.attempt,sub:productionPolicy.subject(ref)};
  const sign=(patch:Record<string,string>,aud=PUBLISHER_AUDIENCE,iss=PUBLISHER_ISSUER,expires='5m')=>new SignJWT({...claims,...patch})
    .setProtectedHeader({alg:'RS256',kid:'fixture'}).setIssuedAt().setExpirationTime(expires).setAudience(aud).setIssuer(iss).sign(privateKey);
  assert.deepEqual(await authorizePublisher('Bearer '+await sign({}),productionPolicy,trusted),grant);
  for(const patch of [{repository_id:'2'},{repository_owner_id:'2'},{environment:'other'},{sub:'repo:another'},{ref_type:'branch'},
    {ref:'refs/heads/main'},{workflow_sha:'2'.repeat(40)},{workflow_ref:'wrong'},{event_name:'pull_request'},{run_attempt:'0'}]){
    await assert.rejects(authorizePublisher('Bearer '+await sign(patch as Record<string,string>),productionPolicy,trusted),/denied|required/);
  }
  for(const jwt of [await sign({},'other'),await sign({},PUBLISHER_AUDIENCE,'https://invalid.example'),await sign({},PUBLISHER_AUDIENCE,PUBLISHER_ISSUER,'-1m')])
    await assert.rejects(authorizePublisher('Bearer '+jwt,productionPolicy,trusted),/invalid/);
  await assert.rejects(authorizePublisher(null,productionPolicy,trusted),/required/);
});
test('broker binds the original public build proof, original manifest bytes, source identity and fixed source URL',async()=>{
  const rel=asBytes({identity,web:{probes:{rawManifest:{path:'/generated/raw-manifest.json',bytes:ledger.length,sha256:'sha256:'+digest}}}});
  const proof=asBytes({schema:1,identity,artifactId:'456',runId:'123',manifestSha256:hash(rel)});
  const assets=new Map([['release.json',rel],['build-proof.json',proof],['raw-manifest.json',ledger]]);
  const fixture:SourceFetch=async input=>{
    const name=new URL(input).pathname.split('/').pop()!;
    if(input.startsWith('https://github.com/tiangong-lca/pcr/releases/download/v0.4.15/'))return new Response(null,{status:302,headers:{location:'https://release-assets.githubusercontent.com/test/'+name}});
    if(input.startsWith('https://release-assets.githubusercontent.com/test/')&&assets.has(name))return new Response(Uint8Array.from(assets.get(name)!));
    throw Error('Unexpected URL');
  };
  assert.equal((await loadQualifiedLedger(grant,digest,fixture)).objects.length,34);
  await assert.rejects(loadQualifiedLedger(grant,digest,async()=>new Response(null,{status:302,headers:{location:'https://outside.example/file'}})),/redirect/);
  assets.set('build-proof.json',asBytes({schema:1,identity,artifactId:'456',runId:'123',manifestSha256:'0'.repeat(64)}));
  await assert.rejects(loadQualifiedLedger(grant,digest,fixture),/proof_mismatch/);
  const row=rows[0]!;
  assert.deepEqual(await fetchOriginal(grant,row,async url=>{
    assert.equal(url,'https://raw.githubusercontent.com/tiangong-lca/pcr/'+grant.sourceCommit+row[0].slice('/generated/raw'.length));
    return new Response(Uint8Array.from(values.get(row[0])!));
  }),Buffer.from(values.get(row[0])!));
  await assert.rejects(fetchOriginal(grant,row,async()=>new Response('bad')),/differ/);
});
function fixture(){
  const stored=new Map<string,ArrayBuffer>(),writes:string[]=[];
  const store:PublicationStore={
    get:async(key,opts)=>{assert.deepEqual(opts,{type:'arrayBuffer',consistency:'strong'});return stored.get(key)?.slice(0)??null;},
    set:async(key,bytes)=>{assert(!stored.has(key),'immutable key overwritten');writes.push(key);stored.set(key,bytes.slice(0));},
  };
  let active=grant;
  const serve=createOriginPublisher({authorize:async()=>active,storage:()=>store,
    ledger:async g=>ledgerFromBytes(ledger,g,digest),original:async(_,r)=>values.get(r[0])!});
  async function call(command:unknown){
    const response=await serve(new Request('https://fixture.test/api/raw-publish',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(command)}));
    const json=await response.json() as Record<string,unknown>;return {response,json};
  }
  return {store,stored,writes,call,serve,attempt:(n:string)=>{active={...grant,attempt:n};}};
}
test('native Request transfer bypasses the legacy body getter and bounds chunked bytes without Content-Length',async()=>{
  const f=fixture(),command=JSON.stringify({op:'prepare',digest:'sha256:'+digest});
  for(const [text,status] of [[command,200],['{bad',400],['x'.repeat(1025),413]] as const){
    const request=new Request('http://internal:9000/api/raw-publish',{method:'POST',headers:{'content-type':'application/json'},body:text});
    let getterCalls=0;
    Object.defineProperty(request,'body',{get(){getterCalls++;throw Error('Private legacy JSON parse text must never be read');}});
    const response=await f.serve(request);assert.equal(response.status,status);assert.equal(getterCalls,0);
    if(status===400)assert.deepEqual(await response.json(),{code:'invalid_command'});
  }
  assert.equal(f.writes.length,0);
  const empty=await f.serve(new Request('http://internal:9000/api/raw-publish',{method:'POST',headers:{'content-type':'application/json'}}));
  assert.equal(empty.status,400);assert.deepEqual(await empty.json(),{code:'invalid_command'});
});
test('origin errors expose only safe numeric HTTP status and command phase',async()=>{
  const token='eyJ.'+'x'.repeat(80)+'.sig';
  const client=actionsOriginClient({ACTIONS_ID_TOKEN_REQUEST_URL:'https://fixture.actions.githubusercontent.com/oidc',
    ACTIONS_ID_TOKEN_REQUEST_TOKEN:'PRIVATE_RUNNER_TOKEN'},async input=>{
    if(new URL(String(input)).hostname.endsWith('.actions.githubusercontent.com'))return Response.json({value:token});
    return new Response('PRIVATE_RESPONSE',{status:403});
  });
  await assert.rejects(client({op:'prepare',digest:'sha256:'+digest}),(error:unknown)=>{
    assert(error instanceof Error&&'httpStatus'in error&&error.httpStatus===403&&'originOperation'in error&&error.originOperation==='prepare');
    assert(!JSON.stringify(error).includes('PRIVATE')&&!error.message.includes(token));return true;
  });
});
test('project-local CAS activation requires every current attempt batch; retries reuse bytes and manifests',async()=>{
  const f=fixture(),d='sha256:'+digest;
  assert.equal((await f.call({op:'activate',digest:d})).response.status,409);
  assert.equal((await f.call({op:'batch',digest:d,index:2})).response.status,400);
  assert.equal((await f.call({op:'batch',digest:d,index:0,store:'other'})).response.status,400);
  let lost=true;
  const invoke:OriginCommand=async cmd=>{
    const {response,json}=await f.call(cmd);assert.equal(response.status,200);
    if(cmd.op==='batch'&&cmd.index===0&&lost){lost=false;throw Error('lost reply after commit');}return json;
  };
  const result=await stageOriginDownloads(ledger,identity,p=>values.get(p)!,invoke,async()=>{});
  assert.equal(result.uniqueObjects,34);assert.equal(result.paths,35);assert.equal(result.manifestUploaded,true);
  assert.equal(f.writes.filter(k=>k.startsWith('objects/')).length,34);
  assert.equal(f.writes.at(-1),'manifests/sha256/'+digest);
  f.attempt('2');assert.equal((await f.call({op:'activate',digest:d})).response.status,409);
  const again=await stageOriginDownloads(ledger,identity,p=>values.get(p)!,invoke,async()=>{});assert.equal(again.uploaded,0);assert.equal(again.manifestUploaded,false);
  assert.equal(f.writes.filter(k=>k.startsWith('objects/')).length,34);
  const broken=fixture();broken.stored.set('objects/sha256/'+rows[0]![2],new Uint8Array([0]).buffer);
  assert.equal((await broken.call({op:'batch',digest:d,index:0})).response.status,409);
  assert.equal((await broken.call({op:'activate',digest:d})).response.status,409);
  assert(!broken.stored.has('manifests/sha256/'+digest));
  await assert.rejects(stageOriginDownloads(ledger,identity,()=>new Uint8Array([1]),invoke),/LOCAL_ORIGINAL_MISMATCH/);
});
test('Actions exchanges its runner credential only with GitHub and sends only the short-lived audience token to the fixed origin',async()=>{
  const calls:string[]=[],token='eyJ.'+'x'.repeat(80)+'.sig';
  const client=actionsOriginClient({ACTIONS_ID_TOKEN_REQUEST_URL:'https://example.actions.githubusercontent.com/oidc?api-version=2',
    ACTIONS_ID_TOKEN_REQUEST_TOKEN:'runner-request-token'},async(input,init)=>{
    const url=new URL(String(input));calls.push(url.hostname);
    const h=new Headers(init?.headers);
    if(url.hostname.endsWith('.actions.githubusercontent.com')){
      assert.equal(h.get('authorization'),'Bearer runner-request-token');assert.equal(url.searchParams.get('audience'),PUBLISHER_AUDIENCE);
      return Response.json({value:token});
    }
    assert.equal(url.href,PUBLISHER_AUDIENCE);assert.equal(h.get('authorization'),'Bearer '+token);assert.equal(init?.redirect,'error');return Response.json({verified:true});
  });
  await client({op:'prepare',digest:'sha256:'+digest});await client({op:'status',index:0,digest:'sha256:'+digest});
  assert.deepEqual(calls,['example.actions.githubusercontent.com','pcr.tiangong.earth','pcr.tiangong.earth']);
  assert.throws(()=>actionsOriginClient({ACTIONS_ID_TOKEN_REQUEST_URL:'https://wrong.example/a',ACTIONS_ID_TOKEN_REQUEST_TOKEN:'private'}),/ENDPOINT/);
});
test('bootstrap receipt requires a fresh exact production staging proof and the one-use protected public key',async()=>{
  const {generateKeyPairSync}=await import('node:crypto');
  const {signRawBootstrap,verifyRawBootstrap}=await import('./product-raw-bootstrap.ts');
  const {privateKey,publicKey}=generateKeyPairSync('ed25519'),now=Date.now(),productHash='e'.repeat(64);
  const authority=grant.sourceCommit+':'+publicKey.export({type:'spki',format:'der'}).toString('base64url');
  const stage={sourceCommit:grant.sourceCommit,version:grant.version,manifestSha256:'sha256:'+digest,paths:35,uniqueObjects:34,uploaded:10,reused:24,manifestUploaded:true};
  const receipt=signRawBootstrap(identity,ledger,productHash,stage,privateKey,grant.runId,grant.attempt,now);
  assert.equal(verifyRawBootstrap(receipt,authority,identity,ledger,productHash,grant.runId,grant.attempt,now).objects,34);
  for(const [key,product,time] of [[authority,'0'.repeat(64),now],[authority,productHash,now+7*3600_000],['0'.repeat(40)+authority.slice(40),productHash,now]] as const)
    assert.throws(()=>verifyRawBootstrap(receipt,key,identity,ledger,product,grant.runId,grant.attempt,time));
  assert.throws(()=>signRawBootstrap(identity,ledger,productHash,{...stage,reused:23},privateKey,grant.runId,grant.attempt));
  const changed=Buffer.from(receipt.toString().replace('makers-5hadzwjpsblu','another-real-project'));assert.throws(()=>verifyRawBootstrap(changed,authority,identity,ledger,productHash,grant.runId,grant.attempt,now));
});
