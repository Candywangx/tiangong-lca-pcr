import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {brotliCompressSync,gzipSync} from 'node:zlib';
import {Socket} from 'node:net';
import type {ProductManifest} from './release-types.ts';
import {RAW_WIRE_ACCEPT_ENCODINGS,RAW_WIRE_ORIGIN,RAW_WIRE_PATH,validateProductionRawWireProof,verifyRawPair} from './product-raw-wire.ts';

test('publication accepts matching original/coded representations and rejects a false HEAD or connection boundary',()=>{
  const socket=new Socket(),other=new Socket();
  try{
    const raw=Buffer.from('{"coverage":true}\n'), sha=createHash('sha256').update(raw).digest('hex');
    const stored=gzipSync(raw),etag='"'+createHash('md5').update(raw).digest('hex')+'"';
    const headers={'content-type':'application/json','content-encoding':'gzip','content-length':String(stored.length),etag,
      'x-robots-tag':'noindex','content-disposition':'attachment','x-content-type-options':'nosniff','cache-control':'public, max-age=0, must-revalidate'};
    const head={status:200,headers,data:Buffer.alloc(0),socket},get={status:200,headers,data:stored,socket};
    assert.equal(verifyRawPair(head,get,raw.length,sha,false).coding,'gzip');
    assert.throws(()=>verifyRawPair({...head,headers:{...headers,'content-encoding':'br'}},get,raw.length,sha,false),/representation/);
    assert.throws(()=>verifyRawPair({...head,headers:{...headers,'content-length':'0'}},get,raw.length,sha,false),/representation/);
    assert.throws(()=>verifyRawPair({...head,socket:other},get,raw.length,sha,false),/representation/);
    assert.throws(()=>verifyRawPair({...head,data:Buffer.of(1)},get,raw.length,sha,false),/representation/);
    assert.throws(()=>verifyRawPair(head,get,raw.length,'0'.repeat(64),false),/representation/);
    assert.throws(()=>verifyRawPair(head,get,raw.length,sha,true),/representation/);
    const identity={...headers,'content-encoding':'identity','content-length':String(raw.length)};
    assert.equal(verifyRawPair({...head,headers:identity},{...get,headers:identity,data:raw},raw.length,sha,true).coding,'identity');
  }finally{socket.destroy();other.destroy();}
});

function fixture(t:{after:(fn:()=>void)=>void}){
  const socket=new Socket();t.after(()=>socket.destroy());
  const raw=Buffer.from('{"coverage":true}\n'),digest=createHash('sha256').update(raw).digest('hex');
  const headers={'content-type':'application/json','content-length':String(raw.length),
    etag:'"'+createHash('md5').update(raw).digest('hex')+'"','content-disposition':'attachment',
    'x-content-type-options':'nosniff','x-robots-tag':'noindex','cache-control':'public, max-age=0, must-revalidate'};
  const get={status:200,headers,data:raw,socket},head={...get,data:Buffer.alloc(0)};
  const context={origin:RAW_WIRE_ORIGIN,path:RAW_WIRE_PATH,acceptEncoding:'br'};
  const compressedHead={...head,headers:{...headers,'content-encoding':'br','content-length':undefined}};
  return {raw,digest,head,get,compressedHead,context};
}

test('only the exact negotiated CPC URL accepts a bodyless coded HEAD and verified identity GET',t=>{
  const f=fixture(t);
  const result=verifyRawPair(f.compressedHead,f.get,f.raw.length,f.digest,false,f.context);
  assert.equal(result.acceptedHeadCodingDifference,true);
  assert.equal(result.headCoding,'br');assert.equal(result.coding,'identity');
  assert.equal(result.headDeclaredEncodedBytes,null,'Missing coded representation length is the observed Makers mode.');
  assert.equal(result.sha256,'sha256:'+f.digest);
  for(const context of [undefined,{...f.context,origin:'https://other.example'},
    {...f.context,path:f.context.path+'x'},{...f.context,path:f.context.path+'?query=1'},
    ...['identity','gzip','br;q=0','*','br, gzip',''].map(acceptEncoding=>({...f.context,acceptEncoding}))]){
    assert.throws(()=>verifyRawPair(f.compressedHead,f.get,f.raw.length,f.digest,false,context),/representation/);
  }
  assert.throws(()=>verifyRawPair(f.compressedHead,f.get,f.raw.length,f.digest,true,f.context),/representation/);
});

test('negotiated coded HEAD length is a declaration of its own representation, never identity GET bytes',t=>{
  const f=fixture(t),head={...f.compressedHead,headers:{...f.compressedHead.headers,'content-encoding':'gzip','content-length':'12'}};
  for(const acceptEncoding of ['gzip','gzip, deflate, br']){
    const result=verifyRawPair(head,f.get,f.raw.length,f.digest,false,{...f.context,acceptEncoding});
    assert.equal(result.headDeclaredEncodedBytes,12);assert.equal(result.encodedBytes,f.raw.length);
    assert.equal(result.acceptedHeadCodingDifference,true);
  }
  for(const length of ['','0','-1','x','1.5','9007199254740992',String(f.raw.length+65537)]){
    assert.throws(()=>verifyRawPair({...head,headers:{...head.headers,'content-length':length}},f.get,f.raw.length,f.digest,false,
      {...f.context,acceptEncoding:'gzip'}),/representation/);
  }
});

test('the exception retains HEAD status, framing, original headers and complete GET integrity',t=>{
  const f=fixture(t),other=new Socket();t.after(()=>other.destroy());
  for(const head of [{...f.compressedHead,status:204},{...f.compressedHead,data:Buffer.of(1)},
    {...f.compressedHead,socket:other},
    ...Object.entries({'content-type':'text/plain',etag:'"wrong"','content-disposition':'inline',
      'x-content-type-options':'','x-robots-tag':'','cache-control':'public, max-age=0'})
      .map(([key,value])=>({...f.compressedHead,headers:{...f.compressedHead.headers,[key]:value}}))]){
    assert.throws(()=>verifyRawPair(head,f.get,f.raw.length,f.digest,false,f.context),/representation/);
  }
  assert.throws(()=>verifyRawPair(f.compressedHead,f.get,f.raw.length,'0'.repeat(64),false,f.context),/representation/);
  assert.throws(()=>verifyRawPair(f.compressedHead,{...f.get,data:f.raw.subarray(1)},f.raw.length,f.digest,false,f.context),/representation/);
  assert.throws(()=>verifyRawPair(f.compressedHead,{...f.get,headers:{...f.get.headers,'content-length':'1'}},f.raw.length,f.digest,false,f.context),/representation/);
  assert.throws(()=>verifyRawPair({...f.head,headers:{...f.head.headers,'content-length':undefined}},f.get,f.raw.length,f.digest,true),/representation/);
});

test('encoded GETs still require real decoded bytes, hash and matching encoded lengths',t=>{
  const f=fixture(t);
  for(const [coding,data] of [['br',brotliCompressSync(f.raw)],['gzip',gzipSync(f.raw)]] as const){
    const headers={...f.get.headers,'content-encoding':coding,'content-length':String(data.length)};
    const head={...f.head,headers},get={...f.get,headers,data};
    assert.equal(verifyRawPair(head,get,f.raw.length,f.digest,false).acceptedHeadCodingDifference,false);
    assert.throws(()=>verifyRawPair({...head,headers:{...headers,'content-length':'1'}},get,f.raw.length,f.digest,false),/representation/);
    assert.throws(()=>verifyRawPair(head,{...get,data:Buffer.of(0)},f.raw.length,f.digest,false));
    assert.throws(()=>verifyRawPair({...head,headers:{...headers,'content-encoding':'identity'}},get,f.raw.length,f.digest,false,f.context),/representation/);
    if(coding==='gzip')assert.throws(()=>verifyRawPair(head,get,f.raw.length,f.digest,false,f.context),/representation/);
  }
});

test('the stable-publication boundary rejects forged, widened or source-unbound exception receipts',t=>{
  const f=fixture(t),sourceCommit='a'.repeat(40);
  // Only the fields consumed by this boundary are needed; full product parsing belongs to its caller.
  const manifest={identity:{sourceCommit},web:{origin:RAW_WIRE_ORIGIN,probes:{rawDownload:{path:RAW_WIRE_PATH,bytes:f.raw.length,sha256:'sha256:'+f.digest}}}} as ProductManifest;
  const rows=RAW_WIRE_ACCEPT_ENCODINGS.map(accept=>{
    const head=accept==='identity'?f.head:{...f.compressedHead,headers:{...f.compressedHead.headers,'content-encoding':accept==='gzip'?'gzip':'br'}};
    return {accept,...verifyRawPair(head,f.get,f.raw.length,f.digest,accept==='identity',{...f.context,acceptEncoding:accept})};
  });
  const proof={verified:true,origin:RAW_WIRE_ORIGIN,path:RAW_WIRE_PATH,sourceCommit,rows};
  validateProductionRawWireProof(proof,manifest);
  const changed=(index:number,changes:Record<string,unknown>)=>rows.map((row,i)=>i===index?{...row,...changes}:row);
  for(const value of [{...proof,origin:'https://other.example'},{...proof,path:RAW_WIRE_PATH+'x'},
    {...proof,sourceCommit:'b'.repeat(40)},{...proof,rows:[1,2,3,4]},{...proof,rows:rows.slice(1)},
    ...[changed(0,{headCoding:'br',acceptedHeadCodingDifference:true}),changed(1,{accept:'br;q=0'}),
      changed(1,{headCoding:'gzip'}),changed(1,{sha256:'sha256:'+'0'.repeat(64)}),
      changed(1,{acceptedHeadCodingDifference:false}),changed(1,{headDeclaredEncodedBytes:0}),
      changed(1,{encodedBytes:f.raw.length-1}),changed(1,{etag:'"'+'0'.repeat(32)+'"'})].map(rows=>({...proof,rows}))]){
    assert.throws(()=>validateProductionRawWireProof(value,manifest),/representation/);
  }
});
