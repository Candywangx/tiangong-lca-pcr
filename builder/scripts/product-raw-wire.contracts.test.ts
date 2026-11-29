import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {Socket} from 'node:net';
import {verifyRawPair} from './product-raw-wire.ts';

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
