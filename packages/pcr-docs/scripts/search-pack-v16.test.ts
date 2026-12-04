import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import {brotliCompressSync,gzipSync} from 'node:zlib';
import {Index} from 'flexsearch';
import {execFileSync} from 'node:child_process';
import {packSearchShards,unpackSearchFile,readSearchManifest,SEARCH_RAW_LIMIT,type SearchManifestV16,type SearchPhysicalFile} from '../lib/search-pack.ts';
import {normalizeSearchWire,restoreSortedSearchContext} from '../lib/search-sorted.ts';
import {encodeSearchEntries,decodeSearchEntries,SEARCH_SCORE_SLOTS} from '../lib/search-wire.ts';
import {searchTerms} from '../lib/search-terms.ts';
import {readDemandManifest} from '../lib/search-demand.ts';
import {encodeSearchChannel} from '../lib/search-arithmetic.ts';
import {encodeBrotliSearchPack,decodeBrotliSearchPack} from './search-brotli.ts';
import {verifySearchAssets} from './search-assets.ts';
import type {SearchResult} from '../lib/types.ts';

const hash=(bytes:string|Uint8Array)=>'sha256:'+createHash('sha256').update(bytes).digest('hex');
const commit='a'.repeat(40);
interface Wire {entries:Record<string,unknown[]>;sparseMaps?:string[];scoreMasks?:boolean;postingDeltas?:boolean;columnarMaps?:string[];records:SearchResult[]}
interface Envelope {data:string;codedBytes:number;[key:string]:unknown}
interface Coded {dictionary:{codec:string;lengths:string;suffixes:string};numericColumns:unknown[];shards:{entries:Record<string,unknown[]>;columnarMaps?:string[]}[]}
function entries(wire:string):Record<string,unknown[]> {
 const value=JSON.parse(wire) as Wire;
 return decodeSearchEntries(value.entries,value.sparseMaps,4,value.scoreMasks,value.postingDeltas,value.columnarMaps);
}
function fixture(original:string[],language='en-US') {
 const wires=original.map(normalizeSearchWire);
 const inner=packSearchShards(wires,commit,language,0,8,true,true);
 const payload=encodeBrotliSearchPack(inner,8,true,true,true,true,true),bytes=Buffer.from(payload);
 const file:SearchPhysicalFile={url:`/generated/search/${language}/pack-000.json`,bytes:bytes.length,gzipBytes:gzipSync(bytes,{level:9}).length,sha256:hash(bytes),firstLogicalShard:0,logicalShardCount:wires.length,records:wires.reduce((n,w)=>n+(JSON.parse(w) as Wire).records.length,0),logicalShards:wires.map(w=>({wireBytes:Buffer.byteLength(w),wireSha256:hash(w),records:(JSON.parse(w) as Wire).records.length}))};
 const manifest:SearchManifestV16={schemaVersion:16,sourceCommit:commit,language,logicalShardCount:wires.length,files:[file]};
 return {original,wires,inner,payload,bytes,file,manifest};
}
async function restore(f:ReturnType<typeof fixture>,bytes:Uint8Array=f.bytes) {
 return (await unpackSearchFile(f.manifest,{...f.file,bytes:bytes.length,sha256:hash(bytes)},bytes,hash,decodeBrotliSearchPack)).map(value=>JSON.stringify(value));
}
function coded(f:ReturnType<typeof fixture>):{envelope:Envelope;pack:Coded} {
 const envelope=JSON.parse(f.payload) as Envelope;
 const pack=JSON.parse(Buffer.from(decodeBrotliSearchPack(Buffer.from(envelope.data,'base64'),envelope.codedBytes)).toString()) as Coded;
 return {envelope,pack};
}
function replace(f:ReturnType<typeof fixture>,mutate:(pack:Coded)=>void):Buffer {
 const {envelope,pack}=coded(f);mutate(pack);const raw=Buffer.from(JSON.stringify(pack));
 return Buffer.from(JSON.stringify({...envelope,codedBytes:raw.length,data:brotliCompressSync(raw).toString('base64')}));
}
function record(id:number,shard:number):SearchResult {
 return {id:String(id),type:'page',url:id===0?'/same/':`/s${shard}/${id}/`,content:id%2?'Water allocation':'小麦 Water',description:'Complete original record '+id,breadcrumbs:['PCR',String(shard)]};
}
function manualWire(shard:number):string {
 const records=Array.from({length:80},(_,i)=>record(i,shard));
 const terms=Array.from({length:120},(_,i)=>`allocation_${String(119-i).padStart(3,'0')}`);
 terms.push('😀one','😁two','小麦','__proto__');
 const map=terms.map((term,i)=>[term,[null,[i%76],null,[i%76+1,i%76+2]]] as [string,unknown[]]);
 return JSON.stringify({...encodeSearchEntries({'1.reg':records.map((_,i)=>i),'1.map':map},4),records});
}
function engine(language:string):Index {
 return new Index({tokenize:'strict',resolution:SEARCH_SCORE_SLOTS,encode:(value:unknown)=>searchTerms(value,language)});
}
function query(wires:string[],language:string,query:string):SearchResult[] {
 const seen=new Set<string>(),results:SearchResult[]=[];
 for(const wire of wires){
  const index=engine(language),data=JSON.parse(wire) as Wire;
  for(const [key,value]of Object.entries(entries(wire)))index.import(key,JSON.stringify(value));
  const records=new Map(data.records.map(value=>[value.id,value]));
  for(const hit of index.search(query,{limit:30})){
   const value=records.get(String(hit));if(value&&!seen.has(value.url)){seen.add(value.url);results.push(value);}
  }
 }
 const normalized=query.trim().toLowerCase();
 const rank=(title:string)=>{const value=title.toLowerCase();return(value===normalized?100:value.startsWith(normalized)?50:value.includes(normalized)?20:0)-value.length/10000;};
 return results.sort((a,b)=>rank(b.content)-rank(a.content)||a.content.localeCompare(b.content,language)).slice(0,30);
}

test('query-scoped v15 and whole-language v16 reject each other without format fallback',()=>{
 const demand={schemaVersion:15,sourceCommit:commit,language:'en-US',logicalShardCount:0,records:0,files:[]};
 readDemandManifest(demand,'en-US');
 assert.throws(()=>readSearchManifest(demand,'en-US'));
 const packed=fixture([manualWire(0)]).manifest;
 readSearchManifest(packed,'en-US');
 assert.throws(()=>readDemandManifest(packed,'en-US'));
 assert.throws(()=>readSearchManifest({...packed,schemaVersion:15},'en-US'));
 assert.throws(()=>readDemandManifest({...packed,schemaVersion:15},'en-US'));
});

test('v16 normalizes only top-level term keys and restores exact normalized wires',async()=>{
 const f=fixture([manualWire(0),manualWire(1)]),restored=await restore(f);
 assert.deepEqual(restored,f.wires);assert.notEqual(f.original[0],f.wires[0]);
 assert.equal(normalizeSearchWire(f.wires[0]!),f.wires[0]);
 for(let i=0;i<f.wires.length;i++){
  const before=entries(f.original[i]!),after=entries(restored[i]!);
  assert.deepEqual(Object.keys(after),Object.keys(before));assert.deepEqual(after['1.reg'],before['1.reg']);
  const originalMap=new Map(before['1.map'] as [string,unknown][]),actual=after['1.map'] as [string,unknown][];
  assert.equal(actual.length,originalMap.size);
  for(const [term,slots]of actual)assert.deepEqual(slots,originalMap.get(term));
  assert.deepEqual((JSON.parse(restored[i]!) as Wire).records,(JSON.parse(f.original[i]!) as Wire).records);
 }
 const oldBytes=Buffer.from(encodeBrotliSearchPack(f.inner,8,true,true,true));
 const oldFile={...f.file,bytes:oldBytes.length,sha256:hash(oldBytes)};
 assert.deepEqual((await unpackSearchFile({...f.manifest,schemaVersion:13},oldFile,oldBytes,hash,decodeBrotliSearchPack)).map(value=>JSON.stringify(value)),f.wires);
 await assert.rejects(unpackSearchFile({...f.manifest,schemaVersion:13},f.file,f.bytes,hash,decodeBrotliSearchPack));
});

for(const language of ['en-US','zh-CN'])test(`v16 ${language} preserves ordered native search results, cutoff and URL deduplication`,async()=>{
 const wires:string[]=[];
 for(let shard=0;shard<3;shard++){
  const index=engine(language),records=Array.from({length:80},(_,i)=>record(i,shard));
  for(const item of records)index.add(Number(item.id),`${item.content} water wheat allocation boundary 边界 小麦 珊瑚 cpc:3.0:62211 pcr_rule_boundary 550e8400-e29b-41d4-a716-446655440000 ${Number(item.id)%3?'common':'rare_term'}`);
  const values:Record<string,unknown[]>={};await index.export((key,value)=>{values[key]=JSON.parse(value) as unknown[];});
  wires.push(JSON.stringify({...encodeSearchEntries(values,4),records}));
 }
 const f=fixture(wires,language),restored=await restore(f);
 for(const term of ['water','water wheat','allocation rare_term','小麦','瑚','珊瑚','边界','ＷＡＴＥＲ','cpc:3.0:62211','pcr_rule_boundary','550e8400-e29b-41d4-a716-446655440000','notpresent']){
  assert.deepEqual(query(restored,language,term),query(wires,language,term),term);
 }
});

test('v16 rejects invalid LCP, noncanonical VLQs, reordered dictionaries and term references',async()=>{
 const f=fixture([manualWire(0),manualWire(1)]);
 const mutations:((pack:Coded)=>void)[]=[
  p=>{p.dictionary.codec='unknown';},
  p=>{p.dictionary.lengths='!';},
  p=>{p.dictionary.lengths='gA'+p.dictionary.lengths.slice(1);},
  p=>{p.dictionary.lengths='B'+p.dictionary.lengths.slice(1);},
  p=>{p.dictionary.suffixes+=' extra';},
  p=>{p.dictionary.suffixes='';},
  p=>{p.numericColumns[0]=encodeSearchChannel(['/////f'],2);},
  p=>{const key=p.shards[0]!.columnarMaps![0]!;p.shards[0]!.entries[key]=[999999];},
  p=>{const shard=p.shards[0]!;shard.columnarMaps!.push(shard.columnarMaps![0]!);},
 ];
 for(const mutate of mutations)await assert.rejects(restore(f,replace(f,mutate)));
 const pack=coded(f).pack;
 assert.throws(()=>restoreSortedSearchContext(pack,1));
 assert.throws(()=>readSearchManifest({...f.manifest,files:[{...f.file,logicalShardCount:57}]},'en-US'));
 assert.throws(()=>readSearchManifest({...f.manifest,files:[{...f.file,logicalShards:f.file.logicalShards.map(item=>({...item,wireBytes:SEARCH_RAW_LIMIT}))}]},'en-US'));
 const envelope=JSON.parse(f.payload) as Envelope;
 const over=Buffer.from(JSON.stringify({...envelope,codedBytes:SEARCH_RAW_LIMIT+1}));
 await assert.rejects(restore(f,over));
 let decompressed=false;
 await assert.rejects(unpackSearchFile(f.manifest,{...f.file,sha256:hash('different')},f.bytes,hash,()=>{decompressed=true;return new Uint8Array();}));
 assert.equal(decompressed,false);
});

test('v16 static verification checks complete source, receipt and manifest-inclusive accounting',async()=>{
 const f=fixture([manualWire(0),manualWire(1)]),root=fs.mkdtempSync(path.join(tmpdir(),'search-v16-'));
 const manifestText=JSON.stringify(f.manifest),manifestBytes=Buffer.from(manifestText);
 const manifest={url:'/generated/search/en-US/manifest.json',bytes:manifestBytes.length,gzipBytes:gzipSync(manifestBytes,{level:9}).length,records:0,sha256:hash(manifestBytes)};
 const report={language:'en-US',records:f.file.records,rawBytes:manifest.bytes+f.file.bytes,gzipBytes:manifest.gzipBytes+f.file.gzipBytes,shards:[f.file],manifest,logicalShardCount:f.manifest.logicalShardCount};
 try{
  fs.mkdirSync(path.join(root,'generated/search/en-US'),{recursive:true});
  fs.writeFileSync(path.join(root,manifest.url),manifestBytes);fs.writeFileSync(path.join(root,f.file.url),f.bytes);
  await verifySearchAssets(root,commit,[report]);
  await assert.rejects(verifySearchAssets(root,'b'.repeat(40),[report]),/source/);
  await assert.rejects(verifySearchAssets(root,commit,[{...report,gzipBytes:report.gzipBytes-1}]),/accounting/);
  fs.appendFileSync(path.join(root,f.file.url),' ');
  await assert.rejects(verifySearchAssets(root,commit,[report]));
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});


test('v16 accepts 57 to 256 members across the reader and actual bilingual capacity audit',async()=>{
 const root=fs.mkdtempSync(path.join(tmpdir(),'search-v16-audit-')),input=path.join(root,'input'),output=path.join(root,'output');
 const wire=JSON.stringify({...encodeSearchEntries({'1.reg':[0],'1.map':[['water',[[0]]]]},4),records:[record(0,0)]});
 try{
  for(const language of ['en-US','zh-CN']){
   const f=fixture(Array.from({length:57},()=>wire),language);readSearchManifest(f.manifest,language);assert.deepEqual(await restore(f),f.wires);
   const dir=path.join(input,language);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'manifest.json'),JSON.stringify(f.manifest));fs.writeFileSync(path.join(dir,'pack-000.json'),f.bytes);
  }
  execFileSync(process.execPath,['packages/pcr-docs/scripts/search-capacity-audit.ts',input,output],{cwd:process.cwd(),stdio:'pipe'});
  const report=JSON.parse(fs.readFileSync(path.join(output,'comparison.json'),'utf8')) as {reports:{language:string;logicalShards:number;exactLogicalWireEquality:boolean}[]};
  assert.deepEqual(report.reports.map(row=>[row.language,row.logicalShards,row.exactLogicalWireEquality]),[['en-US',57,true],['zh-CN',57,true]]);
  const maximum=fixture(Array.from({length:256},()=>wire));readSearchManifest(maximum.manifest,'en-US');assert.deepEqual(await restore(maximum),maximum.wires);
  assert.throws(()=>fixture(Array.from({length:257},()=>wire)));
  assert.throws(()=>readSearchManifest({...maximum.manifest,schemaVersion:13},'en-US'));
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});

test('v16 joint postings reject expansion, rank padding, owner substitution and mismatched fallbacks',async()=>{
 const f=fixture([manualWire(0)]);
 function joint(p:Coded):Record<string,unknown>{const rows=p.numericColumns[3];assert.ok(Array.isArray(rows));const value:unknown=rows[0];assert.ok(value&&typeof value==='object'&&!Array.isArray(value));return value as Record<string,unknown>;}
 const mutations:((p:Coded)=>void)[]=[
  p=>{joint(p).firstLength=SEARCH_RAW_LIMIT;},p=>{joint(p).tailLength=0;},p=>{joint(p).bits=-1;},
  p=>{joint(p).data=String(joint(p).data)+'AAAA';},p=>{joint(p).extra=true;},
  p=>{const rows=p.numericColumns[4];assert.ok(Array.isArray(rows));rows[0]='A';},
  p=>{const row=p.numericColumns[3];assert.ok(Array.isArray(row));row[0]='A';},
 ];
 for(const mutation of mutations)await assert.rejects(restore(f,replace(f,mutation)));
 const envelope=JSON.parse(f.payload) as Envelope;
 await assert.rejects(restore(f,Buffer.from(JSON.stringify({...envelope,encoding:'v8-sorted-disjoint-brotli-base64'}))));
 await assert.rejects(unpackSearchFile({...f.manifest,schemaVersion:14},f.file,f.bytes,hash,decodeBrotliSearchPack));
});

test('v16 preserves unsupported non-disjoint native postings through literal fallback',async()=>{
 const original=JSON.parse(manualWire(0)) as Wire,native=entries(JSON.stringify(original));
 const rows=native['1.map'] as [string,unknown[]][];rows[0]![1]=[null,[0],null,[0,1]];
 const f=fixture([JSON.stringify({...encodeSearchEntries(native,4),records:original.records})]);
 assert.deepEqual(await restore(f),f.wires);
 const firsts=coded(f).pack.numericColumns[3];assert.ok(Array.isArray(firsts));assert.equal(typeof firsts[0],'string');
});

test('v16 bounds 256-record joint ranks and exactly restores repeated contexts and sparse original IDs',async()=>{
 const records=Array.from({length:256},(_,i)=>record(13+i*17,0)),ids=records.map(r=>Number(r.id));
 const groups=[ids.filter((_,i)=>i%3===0),ids.filter((_,i)=>i%3===1),ids.filter((_,i)=>i%3===2)];
 const map=Array.from({length:320},(_,i)=>[`term_${String(i).padStart(3,'0')}`,[groups[0],null,groups[1],null,groups[2]]]);
 const f=fixture([JSON.stringify({...encodeSearchEntries({'1.reg':ids,'1.map':map},4),records})]);
 assert.deepEqual(await restore(f),f.wires);
 const firsts=coded(f).pack.numericColumns[3];assert.ok(Array.isArray(firsts));
 const first=firsts[0] as {reuse:boolean;bits:number};assert.equal(first.reuse,true);assert.ok(first.bits>53);
 await assert.rejects(restore(f,replace(f,p=>{const rows=p.numericColumns[3];assert.ok(Array.isArray(rows));(rows[0] as {reuse:unknown}).reuse='yes';})));
});
