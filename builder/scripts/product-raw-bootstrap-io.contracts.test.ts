import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash,generateKeyPairSync} from 'node:crypto';
import {createProductionPublisherIO} from './product-publish-io.ts';
import {validateProductManifest} from './product-release.ts';
import {rawManifestBytes,type RawManifestRow} from '../../packages/pcr-docs/lib/raw-manifest.ts';
import {signRawBootstrap} from './product-raw-bootstrap.ts';
import {RAW_SOURCE_PATHS} from './product-raw.ts';
import {STATIC_ROUTE_ALIAS_PROBE_SOURCES,WEB_PROBE_ROUTES} from './product-web.ts';
import {rscAliasTarget} from '../../packages/pcr-docs/scripts/static-route-aliases.ts';
import type {ProductIdentity} from './product-identity.ts';
import type {ProductManifest} from './release-types.ts';
import type {BuildProof,ReleaseAsset,ReleaseRecord} from './publisher-types.ts';

const hash=(b:Uint8Array|string)=>createHash('sha256').update(b).digest('hex');
const encode=(value:unknown)=>Buffer.from(JSON.stringify(value)+'\n');
const prior:ProductIdentity={schema:1,version:'0.4.15',tag:'v0.4.15',sourceCommit:'d8f63b23ac4624e7f6bb0dc1c2c5bf0a09dec8d7',sourceFingerprint:'sha256:'+'f'.repeat(64)};
const current:ProductIdentity={...prior,version:'0.4.16',tag:'v0.4.16',sourceCommit:'a'.repeat(40)};
const rows:RawManifestRow[]=[['/generated/raw/classifications/indexes/cpc-3.0-coverage.json',8,'c'.repeat(64),'application/json']];
function manifest(identity:ProductIdentity,raw:Uint8Array):ProductManifest{
  const artifact=(filename:string)=>({filename,bytes:1,sha256:'1'.repeat(64)});
  const packageReceipt=(name:string)=>({...artifact(name.slice(1).replace('/','-')+'-'+identity.version+'.tgz'),name,version:identity.version,tag:identity.tag,
    sourceCommit:identity.sourceCommit,integrity:'sha512-'+createHash('sha512').update('fixture').digest('base64')});
  const tool=packageReceipt('@tiangong-lca/pcr'),library=packageReceipt('@tiangong-lca/pcr-library');
  const webArtifact=artifact('pcr-web-'+identity.version+'.tar.gz');
  const probe=(path:string)=>({path,bytes:1,sha256:'sha256:'+'1'.repeat(64)});
  return validateProductManifest({schema:1,kind:'pcr-product-release',identity,toolchain:{node:'24.19.0',npm:'12.2.0'},packages:{tool,library},
    artifacts:[tool,library,artifact('library.sqlite'),artifact('library.sqlite.json'),webArtifact],
    web:{...webArtifact,treeSha256:'sha256:'+'2'.repeat(64),files:1,uncompressedBytes:1,origin:'https://pcr.tiangong.earth',probes:{identity,
      counts:{pcrs:1,pages:2,languages:2,sourceBytes:8},routes:WEB_PROBE_ROUTES.map(probe),rawDownload:{...probe(rows[0]![0]),bytes:8},
      rawManifest:{path:'/generated/raw-manifest.json',bytes:raw.length,sha256:'sha256:'+hash(raw)},rawSamples:[],
      rawClosure:{schemaVersion:1,sourceCommit:identity.sourceCommit,files:RAW_SOURCE_PATHS.map(path=>({...probe(path),bytes:1}))},
      staticRouteAliases:{schemaVersion:1,sourceCommit:identity.sourceCommit,manifest:probe('/generated/static-route-aliases.json'),
        pairs:STATIC_ROUTE_ALIAS_PROBE_SOURCES.map(source=>({source,target:rscAliasTarget(source),bytes:1,sha256:'3'.repeat(64)}))}}}});
}
function fixture(){
  const before=rawManifestBytes({schemaVersion:1,identity:prior,files:rows}),after=rawManifestBytes({schemaVersion:1,identity:current,files:rows});
  const oldManifest=manifest(prior,before),newManifest=manifest(current,after),releaseBytes=encode(oldManifest),productHash='b'.repeat(64);
  const proof:BuildProof={schema:1,identity:prior,manifestSha256:hash(releaseBytes),artifactId:'15',runId:'15'};
  const oldRelease:ReleaseRecord={id:15,tag_name:prior.tag,draft:false,prerelease:true,body:'Preparing. <!--pcr-product-build-proof:'+Buffer.from(JSON.stringify(proof)).toString('base64')+'-->'};
  const {privateKey,publicKey}=generateKeyPairSync('ed25519');
  const authority=current.sourceCommit+':'+publicKey.export({format:'der',type:'spki'}).toString('base64url');
  const signature=signRawBootstrap(current,after,productHash,{sourceCommit:current.sourceCommit,version:current.version,manifestSha256:'sha256:'+hash(after),paths:1,uniqueObjects:1,uploaded:0,reused:1,manifestUploaded:true},privateKey,'42','1');
  const originals=new Map([['release.json',releaseBytes],['build-proof.json',encode(proof)],['raw-manifest.json',Buffer.from(before)]]);
  const io=createProductionPublisherIO({root:process.cwd(),toolchain:{node:'24.19.0',npm:'12.2.0'},env:{PCR_RAW_FIRST_RELEASE_AUTHORITY:authority},fetcher:async()=>assert.fail('No network in this boundary fixture')});
  let live:ProductIdentity=prior,reads=0,afterProof:undefined|(()=>void);
  io.getLiveIdentity=async()=>({state:'product',identity:live});
  io.getTag=async()=>({type:'commit',sha:prior.sourceCommit});io.getRelease=async()=>oldRelease;
  const asset=(name:string,bytes:Uint8Array):ReleaseAsset=>({id:1,name,size:bytes.length,digest:'sha256:'+hash(bytes)});
  io.listAssets=async release=>release.id===15?[...originals].map(([name,bytes])=>asset(name,bytes)):[asset('raw-bootstrap-42-1.json',signature)];
  io.readAsset=async a=>{reads++;if(a.name.startsWith('raw-bootstrap-')){afterProof?.();return signature;}const b=originals.get(a.name);assert(b);return b;};
  const call=()=>io.firstRawBootstrap!({id:16},after,newManifest,productHash,'42','1');
  return {io,call,originals,oldRelease,newManifest,after,signature,reads:()=>reads,live:(id:ProductIdentity)=>{live=id;},afterProof:(fn:()=>void)=>{afterProof=fn;}};
}
test('0.4.16 bootstrap authenticates the original 0.4.15 seal and rechecks exact live predecessor after the new signature',async()=>{
  const f=fixture();const result=await f.call();assert.equal(result?.verified,true);assert.equal(f.reads(),4);
  const currentLive=fixture();currentLive.live(current);assert.equal(await currentLive.call(),null);assert.equal(currentLive.reads(),0);
  const stale=fixture();stale.afterProof(()=>stale.live({...prior,sourceCommit:'e'.repeat(40)}));await assert.rejects(stale.call(),/predecessor/);
});
test('changed predecessors, seals, original ledgers and immutable state cannot authorize recovery',async()=>{
  const wrong=fixture();wrong.live({...prior,sourceCommit:'d'.repeat(40)});await assert.rejects(wrong.call(),/predecessor/);
  const stable=fixture();stable.oldRelease.prerelease=false;await assert.rejects(stable.call(),/seal/);
  const missing=fixture();missing.originals.delete('build-proof.json');await assert.rejects(missing.call(),/incomplete/);
  const altered=fixture();altered.originals.set('release.json',Buffer.from('{}'));await assert.rejects(altered.call());
  const ledger=fixture();ledger.originals.set('raw-manifest.json',Buffer.from('{}'));await assert.rejects(ledger.call(),/ledger/);
  const embedded=fixture();embedded.oldRelease.body='missing';await assert.rejects(embedded.call(),/proof/);
});
