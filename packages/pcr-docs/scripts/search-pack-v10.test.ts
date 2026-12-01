import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {brotliCompressSync, constants, gzipSync} from 'node:zlib';
import {packSearchShards,unpackSearchFile,readSearchManifest,type SearchManifest,type SearchPhysicalFile} from '../lib/search-pack.ts';
import {encodeBrotliSearchPack,decodeBrotliSearchPack} from './search-brotli.ts';
const hash=(bytes:string|Uint8Array)=>'sha256:'+createHash('sha256').update(bytes).digest('hex');
const commit='a'.repeat(40),language='zh-CN';
const wires=Array.from({length:3},(_,i)=>JSON.stringify({entries:{map:[Array.from({length:600},(_,j)=>'term'+j),Array(600).fill(513),Array.from({length:600},(_,j)=>[j%30,i,2])],native:[['__proto__',null]]},columnarMaps:['map'],records:[{id:'0',url:'/same',content:'完整中文😀',extra:{preserve:[i,null]}}]}));
function fixture(version:7|8|9=9){
 const inner=packSearchShards(wires,commit,language,0,version),payload=encodeBrotliSearchPack(inner,version),bytes=Buffer.from(payload);
 const file:SearchPhysicalFile={url:'/generated/search/zh-CN/pack-000.json',bytes:bytes.length,gzipBytes:gzipSync(bytes,{level:9}).length,sha256:hash(bytes),firstLogicalShard:0,logicalShardCount:wires.length,records:wires.length,logicalShards:wires.map(wire=>({wireBytes:Buffer.byteLength(wire),wireSha256:hash(wire),records:1}))};
 const manifest:SearchManifest={schemaVersion:10,sourceCommit:commit,language,logicalShardCount:wires.length,files:[file]};return {inner,payload,bytes,file,manifest};
}
for(const version of [7,8,9] as const)test('v10 restores every logical byte through inner v'+version,async()=>{
 const f=fixture(version);assert.equal(encodeBrotliSearchPack(f.inner,version),f.payload);
 assert.deepEqual((await unpackSearchFile(readSearchManifest(f.manifest,language),f.file,f.bytes,hash,decodeBrotliSearchPack)).map(x=>JSON.stringify(x)),wires);
});
test('Brotli window selection improves distant repetition and restores exact logical bytes', async () => {
 const alphabet = Buffer.from('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/');
 const block = Buffer.alloc(4 * 1024 * 1024 + 65536);
 let state = 0x12345678;
 for (let i = 0; i < block.length; i++) {
  state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
  block[i] = alphabet[(state >>> 0) & 63]!;
 }
 const text = block.toString('ascii');
 const logical = JSON.stringify({entries:{native:[text,text]},records:[{id:'0',url:'/distant',content:'完整中文😀'}]});
 const inner = packSearchShards([logical],commit,language,0,8);
 const payload = encodeBrotliSearchPack(inner,8);
 const envelope = JSON.parse(payload) as {data:string};
 const candidates = [22,23,24].map(window => JSON.stringify({...envelope,data:brotliCompressSync(inner,{params:{
  [constants.BROTLI_PARAM_QUALITY]:11,[constants.BROTLI_PARAM_LGWIN]:window,
 }}).toString('base64')}));
 const costs = candidates.map(candidate => gzipSync(candidate,{level:9}).length);
 assert.ok(costs[0]! > Math.min(...costs), 'a wider window must recover the distant repetition');
 assert.equal(payload,candidates[costs.indexOf(Math.min(...costs))]);
 const bytes = Buffer.from(payload);
 const file:SearchPhysicalFile = {url:'/generated/search/zh-CN/pack-000.json',bytes:bytes.length,
  gzipBytes:gzipSync(bytes,{level:9}).length,sha256:hash(bytes),firstLogicalShard:0,logicalShardCount:1,records:1,
  logicalShards:[{wireBytes:Buffer.byteLength(logical),wireSha256:hash(logical),records:1}]};
 const manifest:SearchManifest = {schemaVersion:10,sourceCommit:commit,language,logicalShardCount:1,files:[file]};
 assert.deepEqual((await unpackSearchFile(manifest,file,bytes,hash,decodeBrotliSearchPack)).map(value=>JSON.stringify(value)),[logical]);
});
test('v10 rejects forged envelopes, expansion bounds, truncation, trailing bytes and stale inner hashes',async()=>{
 const mutations:((p:Record<string,unknown>)=>void)[]=[
 p=>{p.innerVersion=10;},p=>{p.innerBytes=20_000_001;},p=>{p.innerBytes=1;},p=>{p.innerBytes=Number(p.innerBytes)+1;},p=>{p.innerSha256='sha256:'+'0'.repeat(64);},p=>{p.data='!';},p=>{p.data=String(p.data).slice(0,-4);},p=>{p.data=Buffer.concat([Buffer.from(String(p.data),'base64'),Buffer.from([0])]).toString('base64');},p=>{p.sourceCommit='b'.repeat(40);},p=>{p.extra=true;},p=>{p.language='en-US';},p=>{p.firstLogicalShard=1;}
 ];
 for(const mutate of mutations){const f=fixture(),p=JSON.parse(f.payload) as Record<string,unknown>;mutate(p);const bytes=Buffer.from(JSON.stringify(p));await assert.rejects(unpackSearchFile(f.manifest,{...f.file,bytes:bytes.length,sha256:hash(bytes)},bytes,hash,decodeBrotliSearchPack));}
});
test('v10 authenticates physical bytes before decoding and retains logical receipt checks',async()=>{
 const f=fixture();let decoded=false;
 await assert.rejects(unpackSearchFile(f.manifest,{...f.file,sha256:'sha256:'+'0'.repeat(64)},f.bytes,hash,()=>{decoded=true;return new Uint8Array();}));assert.equal(decoded,false);
 await assert.rejects(unpackSearchFile(f.manifest,f.file,f.bytes,hash));
 f.file.logicalShards[1]!.wireSha256='sha256:'+'0'.repeat(64);
 await assert.rejects(unpackSearchFile(f.manifest,f.file,f.bytes,hash,decodeBrotliSearchPack));
});

test('v11 restores canonical v8 bytes and rejects forged context sizes, channel ownership and coded data', async () => {
 const base = fixture(8);
 const payload = encodeBrotliSearchPack(base.inner, 8, true);
 const envelope = JSON.parse(payload) as {data:string; codedBytes:number; innerBytes:number; innerVersion:number};
 const manifest = {...base.manifest, schemaVersion:11 as const};
 const read = (value: typeof envelope) => {
  const bytes = Buffer.from(JSON.stringify(value));
  return unpackSearchFile(manifest, {...base.file, bytes:bytes.length, sha256:hash(bytes)}, bytes, hash, decodeBrotliSearchPack);
 };
 assert.deepEqual((await read(envelope)).map(member => JSON.stringify(member)), wires);
 for (const invalid of [{codedBytes:0}, {codedBytes:20_000_001}, {innerVersion:9}, {innerBytes:envelope.innerBytes + 1}]) {
  await assert.rejects(read({...envelope, ...invalid}));
 }
 const decoded = decodeBrotliSearchPack(Buffer.from(envelope.data, 'base64'), envelope.codedBytes);
 type CodedPack = {numericColumns: [{lengths:number[]}, unknown, unknown, unknown, string[]]; shards: {entries:{map:number[]}}[]};
 const mutations: ((pack: CodedPack) => void)[] = [
  pack => { pack.numericColumns[0].lengths[0] = 20_000_001; },
  pack => { pack.numericColumns[0].lengths.pop(); },
  pack => { pack.numericColumns[4][0] = '!'; },
  pack => { pack.shards[0]!.entries.map[0] = 999; },
 ];
 for (const mutate of mutations) {
  const pack = JSON.parse(Buffer.from(decoded).toString('utf8')) as CodedPack;
  mutate(pack);
  const bytes = Buffer.from(JSON.stringify(pack));
  await assert.rejects(read({...envelope, codedBytes:bytes.length, data:brotliCompressSync(bytes).toString('base64')}));
 }
});

test('v12 joins the dictionary and restores an authenticated physical group larger than v11', async () => {
 const logical=Array.from({length:17},(_, i)=>wires[i%wires.length]!);
 const inner=packSearchShards(logical,commit,language,0,8,true);
 const bytes=Buffer.from(encodeBrotliSearchPack(inner,8,true,true));
 const file:SearchPhysicalFile={...fixture().file,bytes:bytes.length,gzipBytes:gzipSync(bytes,{level:9}).length,
  sha256:hash(bytes),logicalShardCount:logical.length,records:logical.length,
  logicalShards:logical.map(wire=>({wireBytes:Buffer.byteLength(wire),wireSha256:hash(wire),records:1}))};
 const manifest={...fixture().manifest,schemaVersion:12 as const,logicalShardCount:logical.length,files:[file]};
 assert.throws(()=>readSearchManifest({...manifest,schemaVersion:11},language));
 assert.deepEqual((await unpackSearchFile(readSearchManifest(manifest,language),file,bytes,hash,decodeBrotliSearchPack)).map(member=>JSON.stringify(member)),logical);
 const envelope=JSON.parse(bytes.toString());
 const decoded=JSON.parse(Buffer.from(decodeBrotliSearchPack(Buffer.from(envelope.data,'base64'),envelope.codedBytes)).toString());
 assert.equal(typeof decoded.dictionary,'string');
 decoded.dictionary=' '+decoded.dictionary;
 const corrupt=Buffer.from(JSON.stringify(decoded));
 const corrupted=Buffer.from(JSON.stringify({...envelope,codedBytes:corrupt.length,data:brotliCompressSync(corrupt).toString('base64')}));
 await assert.rejects(unpackSearchFile(manifest,{...file,bytes:corrupted.length,sha256:hash(corrupted)},corrupted,hash,decodeBrotliSearchPack));
});

test('v12 retains dictionary values containing the join separator', async () => {
 const logical=wires.map(wire=>wire.replace('"term0"','"term with spaces"'));
 const inner=packSearchShards(logical,commit,language,0,8,true);
 const payload=encodeBrotliSearchPack(inner,8,true,true),bytes=Buffer.from(payload);
 const {file,manifest}=fixture();
 const descriptor={...file,bytes:bytes.length,sha256:hash(bytes),logicalShards:logical.map(wire=>({wireBytes:Buffer.byteLength(wire),wireSha256:hash(wire),records:1}))};
 assert.deepEqual((await unpackSearchFile({...manifest,schemaVersion:12},descriptor,bytes,hash,decodeBrotliSearchPack)).map(member=>JSON.stringify(member)),logical);
});
