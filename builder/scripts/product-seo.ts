/** Full shared SEO traversal over a disposable serving fixture; never deploys originals. */
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {constants,copyFileSync,createReadStream,existsSync,linkSync,lstatSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,realpathSync,rmSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {RAW_MANIFEST_FILE,RAW_MANIFEST_LIMIT,readRawManifestBytes} from '../../packages/pcr-docs/lib/raw-manifest.ts';
import {readCanonicalRawSource,verifyRawManifestSources} from '../../packages/pcr-docs/scripts/raw-manifest-export.ts';
import {createRawDownloadHandler} from '../../packages/pcr-docs/lib/raw-blob-route.ts';
import {assertProductIdentity,readProductIdentity,productSha256} from './product-identity.ts';
import {productTreeSha256} from './product-release.ts';
import type {ArchiveFile} from './release-types.ts';
const origin='https://pcr.tiangong.earth';
const sha=(bytes:Uint8Array)=>createHash('sha256').update(bytes).digest('hex');
interface Options {root:string;webDirectory:string;seoReport:string;checker?:string;env?:NodeJS.ProcessEnv}
async function inventory(root:string):Promise<ArchiveFile[]> {
 const files:ArchiveFile[]=[];
 async function visit(relative:string):Promise<void>{
  for(const entry of readdirSync(path.join(root,relative),{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:1)){
   const key=relative?relative+'/'+entry.name:entry.name,file=path.join(root,key),before=lstatSync(file);
   if(before.isSymbolicLink())throw Error('SEO fixture input refuses symlinks');
   if(before.isDirectory())await visit(key);
   else if(before.isFile()){
    if(before.size>=25_000_000)throw Error('SEO fixture input exceeds the original static file bound');
    const hash=createHash('sha256');for await(const bytes of createReadStream(file))hash.update(bytes);
    const after=lstatSync(file);if(after.dev!==before.dev||after.ino!==before.ino||after.size!==before.size||after.mtimeMs!==before.mtimeMs)throw Error('SEO input changed during hashing');
    files.push({path:key,bytes:before.size,sha256:hash.digest('hex')});
   }else throw Error('SEO fixture input must be a regular file');
  }
 }
 await visit('');if(files.length>=20_000)throw Error('SEO input exceeds the original deployment file bound');return files;
}
function incomplete(report:string):void{
 const result:Record<string,unknown>=existsSync(report)?JSON.parse(readFileSync(report,'utf8')) as Record<string,unknown>:{schema:1,origin,mode:'artifact',generated_at:new Date().toISOString(),sitemap_files:0,sitemap_urls:0,checked_urls:[],requests:0,findings:[]};
 const findings=Array.isArray(result.findings)?result.findings:[];
 if(!findings.some(item=>item&&typeof item==='object'&&item.code==='check-incomplete'&&item.severity==='error'&&item.url===origin))findings.push({id:createHash('sha256').update('error|check-incomplete|'+origin).digest('hex').slice(0,20),severity:'error',code:'check-incomplete',url:origin,message:'Authenticated raw serving fixture or immutable inputs could not be verified.'});
 result.complete=false;result.findings=findings;
 const counts:Record<string,number>={};for(const finding of findings){const severity=(finding as {severity?:unknown}).severity;if(typeof severity==='string')counts[severity]=(counts[severity]??0)+1;}result.counts=counts;
 writeFileSync(report,JSON.stringify(result,null,2)+'\n');
}
function checkSnapshot(root:string,checker:string):void{
 const manifest=JSON.parse(readFileSync(path.join(root,'scripts/vendor/workspace-seo/manifest.json'),'utf8')) as Record<string,unknown>;
 if(manifest.schema!==1||manifest.generated!==true||manifest.source_repository!=='tiangong-lca/workspace'||manifest.source_path!=='scripts/seo/check.py'||typeof manifest.source_commit!=='string'||!/^[a-f0-9]{40}$/u.test(manifest.source_commit)||manifest.sha256!==sha(readFileSync(checker)))throw Error('SEO checker differs from its source manifest');
}
function reportPath(root:string,web:string,requested:string):string{
 let ancestor=path.resolve(requested);const suffix:string[]=[];
 while(!lstatSync(ancestor,{throwIfNoEntry:false})){suffix.unshift(path.basename(ancestor));ancestor=path.dirname(ancestor);}
 const target=path.join(realpathSync(ancestor),...suffix),relative=path.relative(root,target).split(path.sep).join('/');
 if(target===web||target.startsWith(web+path.sep)||!relative||(!relative.startsWith('../')&&!path.isAbsolute(relative)&&!relative.startsWith('.reports/')&&!relative.startsWith('dist/')))throw Error('SEO evidence must stay outside the website and protected source');
 return target;
}
export async function runProductSeo(options:Options):Promise<void>{
 const root=realpathSync(options.root),web=realpathSync(options.webDirectory),report=reportPath(root,web,options.seoReport),checker=options.checker??path.join(root,'scripts/vendor/workspace-seo/check.py');
 if(existsSync(report))throw Error('SEO report already exists');mkdirSync(path.dirname(report),{recursive:true});checkSnapshot(root,checker);
 let fixture:string|undefined,failed=false,evidence:Record<string,unknown>|undefined;
 try{
  let auditRoot=web;
  if(existsSync(path.join(web,RAW_MANIFEST_FILE))){
   if(existsSync(path.join(web,'generated/raw')))throw Error('CAS website must contain zero static raw originals');
   const identity=assertProductIdentity(JSON.parse(readFileSync(path.join(web,'generated/product-release.json'),'utf8')) as unknown),rawFile=path.join(web,RAW_MANIFEST_FILE);
   if(lstatSync(rawFile).isSymbolicLink()||lstatSync(rawFile).size>=RAW_MANIFEST_LIMIT)throw Error('Invalid raw manifest file');
   const bytes=readFileSync(rawFile),manifest=readRawManifestBytes(bytes,identity),current=readProductIdentity(root,{requireClean:false});
   if(current.version!==identity.version||current.sourceFingerprint!==identity.sourceFingerprint)throw Error('SEO original source snapshot differs');
   const sourceHead=current.sourceCommit,entries=verifyRawManifestSources(root,manifest,identity),byHash=new Map(entries.map(entry=>[entry.sha256,entry]));
   const before=await inventory(web),beforeHash=productTreeSha256(before);
   fixture=mkdtempSync(path.join(realpathSync(path.dirname(report)),'.pcr-seo-fixture-'));auditRoot=path.join(fixture,'site');mkdirSync(auditRoot);
   let linkedFiles=0,copiedFiles=0;
   for(const file of before){
    const target=path.join(auditRoot,file.path);mkdirSync(path.dirname(target),{recursive:true});
    try{linkSync(path.join(web,file.path),target);linkedFiles++;}
    catch(error){if(!(error instanceof Error)||!('code'in error)||error.code!=='EXDEV')throw error;copyFileSync(path.join(web,file.path),target,constants.COPYFILE_EXCL);copiedFiles++;}
   }
   const digest=sha(bytes),reader={async get(key:string,settings:{type:'arrayBuffer';consistency:'strong'}):Promise<ArrayBuffer|null>{
    if(settings.type!=='arrayBuffer'||settings.consistency!=='strong')throw Error('Unexpected raw fixture read');
    if(key==='manifests/sha256/'+digest)return new Uint8Array(bytes).buffer;
    const entry=key.startsWith('objects/sha256/')?byHash.get(key.slice('objects/sha256/'.length)):undefined;
    return entry?new Uint8Array(readCanonicalRawSource(root,entry.path)).buffer:null;
   }};
   const time=execFileSync('git',['show','-s','--format=%ct',identity.sourceCommit],{cwd:root,encoding:'utf8'}).trim();
   if(!/^\d{1,11}$/u.test(time))throw Error('Invalid raw source date');
   const handler=createRawDownloadHandler({schemaVersion:1,sourceCommit:identity.sourceCommit,version:identity.version,sha256:productSha256(bytes),bytes:bytes.length},reader,new Date(Number(time)*1000).toUTCString());
   let originalBytes=0;
   for(const entry of entries){
    const response=await handler(new Request(origin+entry.path));
    if(response.status!==200||response.headers.get('content-type')!==entry.mediaType||response.headers.get('content-length')!==String(entry.bytes)||response.headers.get('x-content-type-options')!=='nosniff'||!/(?:^|,)\s*noindex\s*(?:,|$)/u.test(response.headers.get('x-robots-tag')??'')||!/^attachment(?:;|$)/u.test(response.headers.get('content-disposition')??'')||!/(?:^|,)\s*must-revalidate\s*(?:,|$)/u.test(response.headers.get('cache-control')??''))throw Error('Raw fixture headers do not match declared serving behavior');
    const body=new Uint8Array(await response.arrayBuffer());if(body.byteLength!==entry.bytes||sha(body)!==entry.sha256)throw Error('Raw fixture bytes differ');
    const target=path.join(auditRoot,'generated/raw',entry.sourcePath);mkdirSync(path.dirname(target),{recursive:true});writeFileSync(target,body,{flag:'wx',mode:0o400});originalBytes+=body.byteLength;
   }
   evidence={schemaVersion:1,kind:'pcr-authenticated-external-raw-fixture',sourceCommit:identity.sourceCommit,sourceFingerprint:identity.sourceFingerprint,manifest:{path:'/'+RAW_MANIFEST_FILE,bytes:bytes.length,sha256:productSha256(bytes)},virtualRoutes:entries.length,bodyAndHeaderChecks:entries.length,originalBytes,staticRawFilesInDeployment:0,artifact:{files:before.length,treeSha256:beforeHash},linkedFiles,copiedFiles,fixtureDirectory:fixture,fixtureRemoved:false};
   try{execFileSync('python3',[checker,'--root',auditRoot,'--origin',origin,'--output',report],{cwd:root,env:{...process.env,...options.env},stdio:'inherit'});}catch{failed=true;}
   if(productTreeSha256(await inventory(web))!==beforeHash)throw Error('Real website changed during SEO traversal');
   const after=readProductIdentity(root,{requireClean:false});if(after.sourceCommit!==sourceHead||after.sourceFingerprint!==current.sourceFingerprint)throw Error('Canonical source changed during SEO traversal');
  }else{
   try{execFileSync('python3',[checker,'--root',auditRoot,'--origin',origin,'--output',report],{cwd:root,env:{...process.env,...options.env},stdio:'inherit'});}catch{failed=true;}
  }
 }catch(error){incomplete(report);throw error;}
 finally{
  if(fixture)rmSync(fixture,{recursive:true,force:true});
  if(evidence&&existsSync(report)){evidence.fixtureRemoved=fixture!==undefined&&!existsSync(fixture);const result=JSON.parse(readFileSync(report,'utf8')) as Record<string,unknown>;result.rawServingFixture=evidence;writeFileSync(report,JSON.stringify(result,null,2)+'\n');}
 }
 if(failed)throw Error('SEO verification failed; original findings are retained');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const [webDirectory,seoReport]=process.argv.slice(2);if(!webDirectory||!seoReport||process.argv.length!==4)throw Error('Usage: product-seo.ts <existing-web-export> <new-report>');
 await runProductSeo({root:process.cwd(),webDirectory,seoReport});
}
