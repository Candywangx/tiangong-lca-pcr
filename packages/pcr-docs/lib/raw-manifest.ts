/** Canonical source/release-bound inventory for immutable raw Blob objects. No I/O. */
export const RAW_MANIFEST_FILE='generated/raw-manifest.json';
export const RAW_MANIFEST_LIMIT=25_000_000;
export const RAW_FILE_LIMIT=25_000_000;
/** Allocation ceiling derived from the mandatory 64-byte digest in every wire row, not a storage quota. */
export const RAW_MANIFEST_MAX_FILES=Math.floor((RAW_MANIFEST_LIMIT-1)/64);
export const RAW_BINDING_FILE='packages/pcr-docs/.generated/raw-binding.json';
const prefix='/generated/raw/';
export interface RawManifestIdentity {schema:1;version:string;tag:string;sourceCommit:string;sourceFingerprint:string}
export type RawManifestRow=[path:string,bytes:number,sha256:string,mediaType:string];
export interface RawManifest {schemaVersion:1;identity:RawManifestIdentity;files:RawManifestRow[]}
export interface RawManifestEntry {path:string;sourcePath:string;bytes:number;sha256:string;mediaType:string}
export interface RawBinding {schemaVersion:1;sourceCommit:string;version:string;sha256:string;bytes:number}
export function requiresRawManifest(version:string):boolean{
 const match=/^(\d+)\.(\d+)\.(\d+)(?:-|$)/.exec(version);if(!match)throw new Error('Invalid raw transport release version.');
 const major=Number(match[1]),minor=Number(match[2]),patch=Number(match[3]);return major>0||minor>4||minor===4&&patch>=15;
}
const utf8=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
function valid(condition:unknown,message='Invalid raw manifest.'):asserts condition{if(!condition)throw new Error(message);}
function record(value:unknown):Record<string,unknown>{valid(value!==null&&typeof value==='object'&&!Array.isArray(value));return value as Record<string,unknown>;}
function exact(value:Record<string,unknown>,fields:string[]):void{valid(Object.keys(value).sort().join(',')===[...fields].sort().join(','));}
function digest(value:unknown):value is string{return typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);}
function identity(value:unknown):RawManifestIdentity{
 const item=record(value);exact(item,['schema','version','tag','sourceCommit','sourceFingerprint']);
 valid(item.schema===1&&typeof item.version==='string'&&item.version.length<=128
  &&/^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[0-9A-Za-z][0-9A-Za-z.-]*)?$/.test(item.version)
  &&item.tag==='v'+item.version&&typeof item.sourceCommit==='string'&&/^[a-f0-9]{40}$/.test(item.sourceCommit)
  &&typeof item.sourceFingerprint==='string'&&/^sha256:[a-f0-9]{64}$/.test(item.sourceFingerprint));
 return{schema:1,version:item.version,tag:item.tag,sourceCommit:item.sourceCommit,sourceFingerprint:item.sourceFingerprint};
}
/** Only canonical public repository-source URLs are eligible; never normalize an unsafe alias. */
export function rawManifestRequestPath(value:string):string|undefined{
 if(!value.startsWith(prefix)||value.length>=RAW_MANIFEST_LIMIT||/[?#\\\u0000-\u0020\u007f]/.test(value))return;
 const raw=value.slice(prefix.length),parts=raw.split('/');
 if(parts.length<2)return;
 try{
  const decoded=parts.map(part=>{
   const text=decodeURIComponent(part);
   if(!text||text.startsWith('.')||/[\\/\u0000-\u001f\u007f:?#]/.test(text)||encodeURIComponent(text)!==part)throw new Error('Unsafe raw path');
   return text;
  });
  if(!['library','classifications'].includes(decoded[0]!))return;
  return value;
 }catch{return;}
}
export function rawManifestSourcePath(value:string):string{
 valid(rawManifestRequestPath(value)===value,'Unsafe raw source path.');
 return value.slice(prefix.length).split('/').map(part=>decodeURIComponent(part)).join('/');
}
/** Exact existing production MIME strings, measured before moving the physical originals. */
export function rawManifestMediaType(path:string):string{
 const source=path.startsWith(prefix)?rawManifestSourcePath(path):path;
 if(/\.ya?ml$/i.test(source))return'application/octet-stream';
 if(/\.md$/i.test(source))return'text/markdown;charset=utf-8';
 if(/\.json$/i.test(source))return'application/json';
 throw new Error('Unsupported raw source media type.');
}
export function readRawManifest(value:unknown,expectedIdentity?:RawManifestIdentity):RawManifest{
 const manifest=record(value);exact(manifest,['schemaVersion','identity','files']);
 valid(manifest.schemaVersion===1&&Array.isArray(manifest.files)&&manifest.files.length>0&&manifest.files.length<=RAW_MANIFEST_MAX_FILES);
 const release=identity(manifest.identity);
 if(expectedIdentity)valid(JSON.stringify(release)===JSON.stringify(identity(expectedIdentity)),'Raw manifest release/source identity differs.');
 let previous='',metadataBytes=0;
 const files:RawManifestRow[]=manifest.files.map(raw=>{
  valid(Array.isArray(raw)&&raw.length===4);const[path,bytes,sha256,mediaType]=raw;
  valid(typeof path==='string'&&rawManifestRequestPath(path)===path&&path>previous
   &&typeof bytes==='number'&&Number.isSafeInteger(bytes)&&bytes>=0&&bytes<RAW_FILE_LIMIT&&digest(sha256)
   &&typeof mediaType==='string'&&mediaType===rawManifestMediaType(path));
  metadataBytes+=path.length+mediaType.length+sha256.length+40;valid(metadataBytes<RAW_MANIFEST_LIMIT,'Raw manifest metadata exceeds its existing file bound.');
  previous=path;return[path,bytes,sha256,mediaType];
 });
 return{schemaVersion:1,identity:release,files};
}
export function rawManifestBytes(value:RawManifest):Uint8Array{
 const bytes=utf8.encode(JSON.stringify(readRawManifest(value))+'\n');valid(bytes.length<RAW_MANIFEST_LIMIT,'Raw manifest exceeds its existing file bound.');return bytes;
}
export function readRawManifestBytes(bytes:Uint8Array,expectedIdentity?:RawManifestIdentity):RawManifest{
 valid(bytes.byteLength>0&&bytes.byteLength<RAW_MANIFEST_LIMIT,'Unbounded raw manifest.');
 const manifest=readRawManifest(JSON.parse(decoder.decode(bytes)) as unknown,expectedIdentity),canonical=rawManifestBytes(manifest);
 valid(bytes.byteLength===canonical.byteLength&&bytes.every((byte,index)=>byte===canonical[index]),'Noncanonical raw manifest bytes.');
 return manifest;
}
export const parseRawManifest=readRawManifestBytes;
export function rawManifestEntries(value:RawManifest):RawManifestEntry[]{
 return readRawManifest(value).files.map(([path,bytes,sha256,mediaType])=>({path,sourcePath:rawManifestSourcePath(path),bytes,sha256,mediaType}));
}
