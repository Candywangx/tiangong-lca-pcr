import test from 'node:test';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import {brotliCompressSync,gzipSync} from 'node:zlib';
import {Index} from 'flexsearch';
import {packSearchShards,unpackSearchFile,readSearchManifest,SEARCH_RAW_LIMIT,type SearchManifestV14,type SearchPhysicalFile} from '../lib/search-pack.ts';
import {encodeSearchEntries,decodeSearchEntries,normalizeSearchMaps} from '../lib/search-wire.ts';
import {encodeBrotliSearchPack,decodeBrotliSearchPack} from './search-brotli.ts';
import {planSortedSearchPacks,planSearchPacks,planSearchPacksAsync} from './search-layout.ts';
import {SearchLayoutPool} from './search-layout-pool.ts';
import {verifySearchAssets} from './search-assets.ts';
const source='a'.repeat(40),language='en-US';
const hash=(v:string|Uint8Array)=>'sha256:'+createHash('sha256').update(v).digest('hex');
function wire(terms=['','__proto__','a space','ab','abc','constructor','中文','中😀','😀','😁','\udfff'],fallback=false):string {
 const sorted=[...terms].sort();
 const native={'1.reg':[0,1,2],'1.map':sorted.map((term,i)=>[term,[null,[i%3],null,[]]]),'1.ctx':[['untouched',[null,1]]]};
 const encoded=encodeSearchEntries(native,4);
 if(fallback&&encoded.columnarMaps){
  const columns=encoded.entries['1.map'] as [string[],number[],number[][]];
  columns[2][0]=[2,-1];
 }
 return JSON.stringify({...encoded,records:Array.from({length:3},(_,id)=>({id:String(id),type:'page',url:'/p/'+id,content:'Whole record '+id,description:'完整说明😀',extra:{keep:true}}))});
}
function fixture(wires=[wire()]) {
 const inner=packSearchShards(wires,source,language,0,14),payload=encodeBrotliSearchPack(inner,14,true,true,true),bytes=Buffer.from(payload);
 const file:SearchPhysicalFile={url:'/generated/search/en-US/pack-000.json',bytes:bytes.length,gzipBytes:gzipSync(bytes,{level:9}).length,sha256:hash(bytes),firstLogicalShard:0,logicalShardCount:wires.length,records:wires.reduce((sum,w)=>sum+(JSON.parse(w) as {records:unknown[]}).records.length,0),logicalShards:wires.map(w=>({wireBytes:Buffer.byteLength(w),wireSha256:hash(w),records:(JSON.parse(w) as {records:unknown[]}).records.length}))};
 const manifest:SearchManifestV14={schemaVersion:14,sourceCommit:source,language,logicalShardCount:wires.length,files:[file]};
 return {wires,inner,bytes,file,manifest};
}
async function read(f:ReturnType<typeof fixture>,bytes:Uint8Array=f.bytes) {
 return (await unpackSearchFile(f.manifest,{...f.file,bytes:bytes.length,sha256:hash(bytes)},bytes,hash,decodeBrotliSearchPack)).map(v=>JSON.stringify(v));
}
interface Coded {dictionary:[string,string[]];numericColumns:unknown[][];shards:{entries:Record<string,unknown>;columnarMaps:string[]}[]}
function replace(f:ReturnType<typeof fixture>,mutate:(pack:Coded)=>void):Buffer {
 const envelope=JSON.parse(f.bytes.toString()) as {data:string;codedBytes:number};
 const pack=JSON.parse(Buffer.from(decodeBrotliSearchPack(Buffer.from(envelope.data,'base64'),envelope.codedBytes)).toString()) as Coded;
 mutate(pack);const bytes=Buffer.from(JSON.stringify(pack));
 return Buffer.from(JSON.stringify({...envelope,codedBytes:bytes.length,data:brotliCompressSync(bytes).toString('base64')}));
}
test('v14 exactly restores Unicode, empty/prefix terms, native fallbacks and complete records',async()=>{
 const terms=Array.from({length:300},(_,i)=>'term-'+String(i).padStart(4,'0'));
 for(const wires of [[wire()],[wire(terms),wire(terms,true)]]){
  const f=fixture(wires);assert.deepEqual(await read(f),wires);
  const a=JSON.parse(f.inner) as {dictionary:string[];numericColumns:string[][]};
  assert.deepEqual(a.dictionary,[...a.dictionary].sort());
  assert.ok(a.numericColumns[0]!.length>0);
 }
});
test('v14 merges more than 56 logical shards only within the unchanged restored-byte bound',async()=>{
 const wires=Array.from({length:88},()=>wire(['a','b','c'])),f=fixture(wires);
 readSearchManifest(f.manifest,language);assert.deepEqual(await read(f),wires);
 assert.throws(()=>readSearchManifest({...f.manifest,schemaVersion:13},language));
 assert.throws(()=>packSearchShards(Array(257).fill(wires[0]),source,language,0,14));
 const large=JSON.parse(wire(['a'])) as {records:{description:string}[]};
 large.records[0]!.description='x'.repeat(10_000_000);
 const text=JSON.stringify(large);
 assert.throws(()=>packSearchShards([text,text],source,language,0,14));
 const layout=planSortedSearchPacks([text,text],source,language)!;
 assert.equal(layout.files.length,2);
 for(const file of layout.files)assert.ok(file.descriptor.logicalShards.reduce((s,v)=>s+v.wireBytes,0)<=SEARCH_RAW_LIMIT);
});
test('v14 rejects noncanonical dictionaries, bad prefixes, channel ownership and authenticated expansion overflow',async()=>{
 const f=fixture([wire(Array.from({length:300},(_,i)=>'term-'+String(i).padStart(4,'0')))]);
 const mutations:((p:Coded)=>void)[]=[
  p=>{p.dictionary[0]='!';},p=>{p.dictionary[0]+='A';},
  p=>{p.dictionary[1].pop();},p=>{p.dictionary[1][0]='z';},
  p=>{p.dictionary[1][0]='x'.repeat(20_000_001);},
  p=>{p.dictionary[1][1]='';},
  p=>{p.numericColumns[0]=[];},
  p=>{p.shards[0]!.columnarMaps.push('1.map');},
  p=>{p.shards[0]!.entries['1.map']=[999];},
 ];
 for(const mutate of mutations)await assert.rejects(read(f,replace(f,mutate)));
 const envelope=JSON.parse(f.bytes.toString()) as {innerBytes:number;codedBytes:number};
 for(const field of ['innerBytes','codedBytes'] as const){const bad={...envelope,[field]:20_000_001};await assert.rejects(read(f,Buffer.from(JSON.stringify(bad))));}
 const badWire=JSON.parse(wire(Array.from({length:300},(_,i)=>'term-'+String(i).padStart(4,'0')))) as {entries:Record<string,unknown[]>};
 const columns=badWire.entries['1.map']!;
 if(Array.isArray(columns[0])&&typeof columns[0][0]==='string'){columns[0].reverse();assert.throws(()=>packSearchShards([JSON.stringify(badWire)],source,language,0,14));}
});
test('map normalization preserves duplicate-key and unsupported imports and never mutates its input',()=>{
 const native={'1.map':[['z',[[1]]],['a',[[0]]]],'2.map':[['same',[[0]]],['same',[[1]]]],'3.map':[['unknown',{keep:true}]],'1.reg':[1,0]};
 const before=JSON.stringify(native),normalized=normalizeSearchMaps(native);
 assert.deepEqual(normalized['1.map'],[native['1.map'][1],native['1.map'][0]]);
 for(const key of ['2.map','3.map','1.reg'])assert.deepEqual(normalized[key],native[key as keyof typeof native]);
 assert.equal(JSON.stringify(native),before);
});
test('sorting engine map keys preserves ordered hits for single/multi terms, ties and cutoffs',async()=>{
 for(const language of ['en','zh']){
  const options={tokenize:'strict' as const,resolution:9,encode:(s:unknown)=>String(s).split(' ')};
  const original=new Index(options),sorted=new Index(options);
  const vocabulary=language==='en'?['zebra','alpha','beta','betamax','__proto__','constructor','😀']:['运输','仓储','服务','种子','中文','😀'];
  let state=17;const random=(n:number)=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n;};
  for(let id=0;id<96;id++)original.add(id,Array.from({length:5+random(25)},()=>vocabulary[random(vocabulary.length)]!).join(' '));
  const entries:Record<string,unknown[]>={};await original.export((key,text)=>{entries[key]=JSON.parse(text) as unknown[];});
  const normalized=normalizeSearchMaps(entries),encoded=encodeSearchEntries(normalized,4);
  const f=fixture([JSON.stringify({...encoded,records:[]})]);
  const restored=JSON.parse((await read(f))[0]!) as typeof encoded;
  const decoded=decodeSearchEntries(restored.entries,restored.sparseMaps,4,restored.scoreMasks,restored.postingDeltas,restored.columnarMaps);
  for(const [key,value] of Object.entries(decoded))sorted.import(key,JSON.stringify(value));
  const queries=['absent','',...vocabulary,...vocabulary.flatMap(a=>vocabulary.map(b=>a+' '+b)),...Array.from({length:150},()=>Array.from({length:3},()=>vocabulary[random(vocabulary.length)]!).join(' '))];
  for(const query of queries)for(const limit of [1,7,30,100])assert.deepEqual(sorted.search(query,{limit}),original.search(query,{limit}),language+': '+query+' limit '+limit);
 }
});
test('v14 verifySearchAssets authenticates the emitted assets and rejects damaged files',async()=>{
 const clean=JSON.parse(wire()) as {entries:Record<string,unknown>};delete clean.entries['1.ctx'];
 const f=fixture([JSON.stringify(clean)]),out=fs.mkdtempSync(path.join(tmpdir(),'pcr-v14-assets-'));
 try{
  const text=JSON.stringify(f.manifest),url='/generated/search/en-US/manifest.json';
  fs.mkdirSync(path.join(out,'generated/search/en-US'),{recursive:true});
  fs.writeFileSync(path.join(out,f.file.url),f.bytes);fs.writeFileSync(path.join(out,url),text);
  const asset={url,bytes:Buffer.byteLength(text),gzipBytes:gzipSync(text,{level:9}).length,records:0,sha256:hash(text)};
  const report={language,records:f.file.records,logicalShardCount:1,shards:[f.file],manifest:asset,rawBytes:asset.bytes+f.file.bytes,gzipBytes:asset.gzipBytes+f.file.gzipBytes};
  await verifySearchAssets(out,source,[report]);
  fs.appendFileSync(path.join(out,f.file.url),' ');await assert.rejects(verifySearchAssets(out,source,[report]));
 }finally{fs.rmSync(out,{recursive:true,force:true});}
});
test('v14 serial and process-pool layouts are identical',async()=>{
 const wires=Array.from({length:60},()=>wire(['a','ab','abc']));
 const serial=planSearchPacks(wires,source,language),pool=new SearchLayoutPool(1);
 try{const parallel=await planSearchPacksAsync(wires,source,language,pool);assert.deepEqual(parallel,serial);assert.equal(serial.manifest.schemaVersion,14);}finally{await pool.close();}
});

test('capacity audit accepts a real v14 pack with 57 logical shards in both languages',()=>{
 const root=fs.mkdtempSync(path.join(tmpdir(),'pcr-v14-audit-'));
 try{
  const f=fixture(Array.from({length:57},()=>wire(['a','ab','abc'])));
  for(const language of ['en-US','zh-CN']){
   const inner=JSON.stringify({...JSON.parse(f.inner),language});
   const payload=encodeBrotliSearchPack(inner,14,true,true,true),bytes=Buffer.from(payload);
   const file={...f.file,url:`/generated/search/${language}/pack-000.json`,bytes:bytes.length,gzipBytes:gzipSync(bytes,{level:9}).length,sha256:hash(bytes)};
   const directory=path.join(root,'input',language);fs.mkdirSync(directory,{recursive:true});
   fs.writeFileSync(path.join(directory,'pack-000.json'),bytes);
   fs.writeFileSync(path.join(directory,'manifest.json'),JSON.stringify({...f.manifest,language,files:[file]}));
  }
  const result=spawnSync(process.execPath,[fileURLToPath(new URL('./search-capacity-audit.ts',import.meta.url)),path.join(root,'input'),path.join(root,'output')],{encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
  const report=JSON.parse(fs.readFileSync(path.join(root,'output/comparison.json'),'utf8')) as {reports:{logicalShards:number;exactLogicalWireEquality:boolean}[]};
  assert.equal(report.reports.length,2);
  for(const row of report.reports){assert.equal(row.logicalShards,57);assert.equal(row.exactLogicalWireEquality,true);}
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
