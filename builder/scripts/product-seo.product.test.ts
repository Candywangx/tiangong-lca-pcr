import assert from 'node:assert/strict';
import test,{type TestContext} from 'node:test';
import {copyFileSync,existsSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,rmSync,symlinkSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import type {RawManifestRow} from '../../packages/pcr-docs/lib/raw-manifest.ts';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {runProductSeo} from './product-seo.ts';
import {PRODUCT_MIRRORS,readProductIdentity} from './product-identity.ts';
import {rawManifestBytes,rawManifestMediaType} from '../../packages/pcr-docs/lib/raw-manifest.ts';
const put=(file:string,body:string|Uint8Array)=>{mkdirSync(path.dirname(file),{recursive:true});writeFileSync(file,body);};
const json=(file:string)=>JSON.parse(readFileSync(file,'utf8')) as Record<string,unknown>;
function repositoryRoot(){let root=path.dirname(fileURLToPath(import.meta.url));while(!existsSync(path.join(root,'node_modules/typescript/bin/tsc'))){const parent=path.dirname(root);if(root===parent)throw Error('Missing repository compiler');root=parent;}return root;}
function fixture(t:TestContext,legacy=false){
 const parent=mkdtempSync(path.join(tmpdir(),'pcr-seo-contract-')),root=path.join(parent,'repo'),web=path.join(parent,'web'),output=path.join(parent,'report.json');mkdirSync(root);t.after(()=>rmSync(parent,{recursive:true,force:true}));
 const git=(...args:string[])=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:'pipe'}).trim();git('init','-q');git('config','user.name','SEO test');git('config','user.email','seo@example.invalid');
 const version=legacy?'0.4.14':'0.4.15';put(path.join(root,'product-release.json'),JSON.stringify({schema:1,version,node:process.versions.node,npm:'12.2.0',web:{site:'global',origin:'https://pcr.tiangong.earth'}}));for(const [relative,name]of PRODUCT_MIRRORS)put(path.join(root,relative),JSON.stringify({name,version,private:true}));
 const originals=[['library/pcrs/a/b/c/structured.yaml',Buffer.from('\ufeffvalue: 原文\r\nempty: []\r\n')],['library/pcrs/a/b/c/pcr.en-US.md',Buffer.from('# Complete original\r\n中文\n')]] as const;
 for(const [relative,body]of originals)put(path.join(root,relative),body);
 for(const name of ['check.py','manifest.json']){const relative='scripts/vendor/workspace-seo/'+name;mkdirSync(path.dirname(path.join(root,relative)),{recursive:true});copyFileSync(path.join(repositoryRoot(),relative),path.join(root,relative));}
 git('add','.');git('commit','-qm','canonical fixture');const identity=readProductIdentity(root);
 put(path.join(web,'generated/product-release.json'),JSON.stringify(identity));
 if(!legacy)put(path.join(web,'generated/raw-manifest.json'),rawManifestBytes({schemaVersion:1,identity,files:[...originals].map(([relative,body]):RawManifestRow=>{const url='/generated/raw/'+relative;return [url,body.length,createHash('sha256').update(body).digest('hex'),rawManifestMediaType(url)];}).sort((a,b)=>a[0]<b[0]?-1:1)}));
 else for(const [relative,body]of originals)put(path.join(web,'generated/raw',relative),body);
 const html=(target:string,body:string)=>'<html><head><title>Complete page</title><meta name="description" content="Useful complete description"><link rel="canonical" href="https://pcr.tiangong.earth'+target+'"></head><body><h1>Complete initial content</h1>'+body+'</body></html>';
 const links=originals.map(([relative])=>'<a href="/generated/raw/'+relative+'">Original</a>').join('');
 put(path.join(web,'index.html'),html('/','<a href="/en/docs/pcr/a/b/c/">Record</a>'));
 put(path.join(web,'en/docs/pcr/a/b/c/index.html'),html('/en/docs/pcr/a/b/c/',links+'<a href="/">Home</a><p id="detail">Full body</p>'));
 put(path.join(web,'sitemap.xml'),'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://pcr.tiangong.earth/</loc></url><url><loc>https://pcr.tiangong.earth/en/docs/pcr/a/b/c/</loc></url></urlset>');
 return{root,web,output,parent,originals,options:{root,webDirectory:web,seoReport:output}};
}
test('full shared artifact SEO resolves authenticated raw bytes outside the real website and cleans the fixture',async t=>{
 const f=fixture(t),before=readFileSync(path.join(f.web,'en/docs/pcr/a/b/c/index.html'));await runProductSeo(f.options);
 const result=json(f.output),evidence=result.rawServingFixture as {virtualRoutes:number;bodyAndHeaderChecks:number;fixtureRemoved:boolean;fixtureDirectory:string};
 assert.equal(result.complete,true);assert.equal((result.counts as {error?:number}).error??0,0);assert.equal(result.sitemap_urls,2);assert.equal(result.mode,'artifact');assert.equal(evidence.virtualRoutes,2);assert.equal(evidence.bodyAndHeaderChecks,2);assert.equal(evidence.fixtureRemoved,true);assert.equal(existsSync(evidence.fixtureDirectory),false);assert.equal(existsSync(path.join(f.web,'generated/raw')),false);assert.deepEqual(readFileSync(path.join(f.web,'en/docs/pcr/a/b/c/index.html')),before);
});
for(const failure of ['missing-raw','missing-html','canonical']as const)test('full SEO keeps '+failure+' findings with CAS transport',async t=>{
 const f=fixture(t),page=path.join(f.web,'en/docs/pcr/a/b/c/index.html');
 const body=readFileSync(page,'utf8');put(page,failure==='canonical'?body.replace('rel="canonical" href="https://pcr.tiangong.earth/en/docs/pcr/a/b/c/"','rel="canonical" href="https://pcr.tiangong.earth/wrong/"'):body.replace('</body>','<a href="'+(failure==='missing-raw'?'/generated/raw/library/pcrs/a/b/c/not-declared.yaml':'/absent-document/')+'">Missing</a></body>'));
 await assert.rejects(runProductSeo(f.options));const result=json(f.output);assert.equal(result.complete,true);assert((result.counts as {error:number}).error>0);assert((result.findings as {code:string}[]).some(finding=>finding.code===(failure==='canonical'?'canonical':'internal-link-missing')));assert.equal((result.rawServingFixture as {fixtureRemoved:boolean}).fixtureRemoved,true);assert.equal(existsSync(path.join(f.web,'generated/raw')),false);
});
test('changed source bytes and symlinked artifacts fail closed before successful SEO evidence',async t=>{
 for(const kind of ['source','symlink']as const){const f=fixture(t);if(kind==='source')put(path.join(f.root,f.originals[0][0]),'Substituted original');else symlinkSync(path.join(f.web,'index.html'),path.join(f.web,'alias.html'));
  await assert.rejects(runProductSeo(f.options));const result=json(f.output);assert.equal(result.complete,false);assert.equal(result.mode,'artifact');assert(Array.isArray(result.checked_urls));assert((result.findings as {id:string}[]).every(finding=>typeof finding.id==='string'));assert((result.counts as {error:number}).error>0);assert.equal(readdirSync(f.parent).some(name=>name.startsWith('.pcr-seo-fixture-')),false);
 }
});
test('historical physical raw artifacts retain the unmodified complete checker path',async t=>{
 const f=fixture(t,true);await runProductSeo(f.options);const result=json(f.output);assert.equal(result.complete,true);assert.equal((result.counts as {error?:number}).error??0,0);assert.equal(result.rawServingFixture,undefined);assert(existsSync(path.join(f.web,'generated/raw')));
});

test('SEO evidence cannot enter the real export through direct or symlinked parents',async t=>{
 const f=fixture(t);await assert.rejects(runProductSeo({...f.options,seoReport:path.join(f.web,'new-evidence','seo.json')}),/outside the website/);assert.equal(existsSync(path.join(f.web,'new-evidence')),false);
 const alias=path.join(f.parent,'web-alias');symlinkSync(f.web,alias,'dir');await assert.rejects(runProductSeo({...f.options,seoReport:path.join(alias,'seo.json')}),/outside the website/);assert.equal(existsSync(path.join(f.web,'seo.json')),false);
});
