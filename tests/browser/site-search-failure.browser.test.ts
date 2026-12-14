import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createServer,type ServerResponse} from 'node:http';
import {webkit,type Browser} from 'playwright';
import {checkSearch,recordSiteBrowserFailure,captureSiteSearchFailure} from '../../scripts/engineering/site-browser.ts';

test('real WebKit search timeout keeps its 45-second failure and bounded console/Worker evidence',{timeout:75_000},async()=>{
 let held:ServerResponse|undefined;let requested=false;
 const server=createServer((request,response)=>{
  const path=new URL(request.url??'/','http://fixture').pathname;
  if(path==='/held-search-asset'){requested=true;held=response;return;}
  if(path==='/ready-search-asset'){response.setHeader('content-type','application/json');response.end('{}');return;}
  if(path==='/generated/search-worker.mjs'){
   response.setHeader('content-type','text/javascript');response.end('self.onmessage=async()=>{await fetch("/ready-search-asset").then(r=>r.json());await fetch("/held-search-asset");};');return;
  }
  if(path==='/favicon.ico'){response.writeHead(204);response.end();return;}
  response.setHeader('content-type','text/html; charset=utf-8');
  response.end(`<!doctype html><html lang="zh-CN"><body><h1>开始使用</h1><button data-search onclick="document.getElementById('dialog').hidden=false">搜索</button><div id="dialog" hidden data-pcr-search><input role="combobox" aria-label="搜索 PCR、领域或关键词…" oninput="if(!window.fixtureWorker){window.fixtureWorker=new Worker('/generated/search-worker.mjs',{type:'module'});}console.error('controlled-search-console');window.fixtureWorker.postMessage({query:this.value});"><p role="status">正在加载搜索索引…</p></div></body></html>`);
 });
 let browser:Browser|undefined;
 try{
  await new Promise<void>((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});const address=server.address();assert.ok(address&&typeof address==='object');const origin='http://127.0.0.1:'+address.port;
  browser=await webkit.launch({headless:true});const page=await browser.newPage();await page.goto(origin+'/zh/docs/getting-started/');
  const evidence:Parameters<typeof checkSearch>[2]={engine:'webkit',engineVersion:browser.version(),viewport:'desktop',route:{kind:'guide',locale:'zh',path:'/zh/docs/getting-started/'},assertions:[],errors:[],ignoredPrefetchAborts:[],requestFailures:[],prefetchUrls:[],screenshot:'controlled-fixture'};
  const consoleErrors:{text:string;url:string}[]=[];page.on('console',message=>{if(message.type()==='error')consoleErrors.push({text:message.text(),url:message.location().url});});
  let failed=false;
  try{await checkSearch(page,evidence.route,evidence);}catch(error){failed=true;recordSiteBrowserFailure(evidence,error,consoleErrors);await captureSiteSearchFailure(page,evidence);}
  assert.ok(failed,'A pending Worker must never qualify as success');assert.ok(requested,'The emitted Worker must reach the real held HTTP request');
  assert.match(evidence.failure??'',/Timeout 45000ms exceeded/u);assert.ok(evidence.errors.some(error=>error.includes('controlled-search-console')));
  assert.equal(evidence.search?.phase,'awaiting-terminal-state');assert.equal(evidence.search?.query,'开始');
  const diagnostic=evidence.searchFailureDiagnostics;assert.ok(diagnostic);assert.ok(diagnostic.page.status==='observed');assert.equal(diagnostic.page.value.language,'zh-CN');assert.equal(diagnostic.page.value.query,'开始');assert.equal(diagnostic.page.value.footerCount,0);assert.equal(diagnostic.page.value.errorCount,0);
  const worker=diagnostic.workers[0];assert.ok(worker);assert.equal(worker.path,'/generated/search-worker.mjs');assert.ok(worker.observation.status==='observed');assert.ok(worker.observation.value.resources.some(resource=>resource.path==='/ready-search-asset'));
 }finally{held?.end();await browser?.close();server.closeAllConnections();await new Promise<void>(resolve=>server.close(()=>resolve()));}
});
