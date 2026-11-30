import {execFileSync} from 'node:child_process';
import {createHash, randomUUID} from 'node:crypto';
import {lstatSync,mkdirSync,readFileSync,realpathSync,renameSync,rmSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {RAW_HEAD_ROW_BYTES,RAW_HTTP_TYPES} from '../lib/raw-head.ts';
import {rawManifestBytes,type RawManifest} from '../lib/raw-manifest.ts';
import {readCanonicalRawSource} from './raw-manifest-export.ts';

export function writeRawHttpIndex(root:string,manifest:RawManifest,{outputDirectory}: {outputDirectory?: string} = {}):string{
  root=realpathSync(root);
  const docs=path.join(root,'packages/pcr-docs');
  const directory=outputDirectory===undefined?path.join(docs,'.generated'):path.resolve(outputDirectory);
  if(!/^\.generated(?:-stage-[A-Za-z0-9_-]+)?$/.test(path.basename(directory)))
    throw Error('Raw HTTP bindings belong to the private generator directory');
  mkdirSync(directory,{recursive:true});
  if(realpathSync(directory)!==directory||!lstatSync(directory).isDirectory())throw Error('Invalid private HTTP binding directory');
  const time=execFileSync('git',['show','-s','--format=%ct',manifest.identity.sourceCommit],{cwd:root,encoding:'utf8'}).trim();
  if(!/^\d{1,11}$/.test(time))throw Error('Cannot determine raw HTTP release timestamp');
  const lastModified=new Date(Number(time)*1000).toUTCString();
  const rows=manifest.files.map(([url,size,digest,type])=>{
    const bytes=readCanonicalRawSource(root,url);
    if(bytes.length!==size||createHash('sha256').update(bytes).digest('hex')!==digest)throw Error('Raw HTTP index source differs');
    const media=RAW_HTTP_TYPES.findIndex(value=>value===type);
    if(media<0)throw Error('Unsupported raw HTTP media type');
    const row=Buffer.alloc(RAW_HEAD_ROW_BYTES);
    createHash('sha256').update(url).digest().copy(row,0);
    row.writeUInt32BE(size,32);
    createHash('md5').update(bytes).digest().copy(row,36);
    row[52]=media;
    return row;
  }).sort(Buffer.compare);
  for(let i=1;i<rows.length;i++)
    if(rows[i]!.subarray(0,32).equals(rows[i-1]!.subarray(0,32)))throw Error('Duplicate raw HTTP path digest');
  const manifestSha256='sha256:'+createHash('sha256').update(rawManifestBytes(manifest)).digest('hex');
  const encoded=JSON.stringify({schemaVersion:1,sourceCommit:manifest.identity.sourceCommit,manifestSha256,lastModified,
    table:Buffer.concat(rows).toString('base64')})+'\n';
  const target=path.join(directory,'raw-http.json'),scratch=path.join(directory,'.raw-http-'+randomUUID());
  try{
    writeFileSync(scratch,encoded,{flag:'wx',mode:0o600});
    if(readFileSync(scratch,'utf8')!==encoded)throw Error('Incomplete raw HTTP index write');
    renameSync(scratch,target);
  }finally{rmSync(scratch,{force:true});}
  return lastModified;
}
