import {rawManifestRequestPath} from './raw-manifest.ts';

/** Fixed rows hold SHA-256(path), the four-byte length, the original 16-byte HTTP ETag and a media-type byte. */
export const RAW_HEAD_ROW_BYTES = 53;
export const RAW_HTTP_TYPES = ['application/octet-stream','text/markdown;charset=utf-8','application/json'] as const;
type RawIndex = {schemaVersion:1; sourceCommit:string; manifestSha256:string; lastModified:string; table:string};
function validateIndex(input: unknown, binding: unknown): RawIndex {
  if (!input || typeof input !== 'object' || !binding || typeof binding !== 'object') throw Error('Missing raw HTTP index');
  const index=input as Record<string,unknown>, bound=binding as Record<string,unknown>;
  if (index.schemaVersion!==1 || bound.schemaVersion!==1 || index.sourceCommit!==bound.sourceCommit
    || index.manifestSha256!==bound.sha256 || typeof index.sourceCommit!=='string' || !/^[a-f0-9]{40}$/.test(index.sourceCommit)
    || typeof index.manifestSha256!=='string' || !/^sha256:[0-9a-f]{64}$/.test(index.manifestSha256)
    || typeof index.lastModified!=='string' || !Number.isFinite(Date.parse(index.lastModified)) || new Date(index.lastModified).toUTCString()!==index.lastModified
    || typeof index.table!=='string' || index.table.length===0 || index.table.length>4_000_000) throw Error('Invalid raw HTTP index');
  return {schemaVersion:1,sourceCommit:index.sourceCommit,manifestSha256:index.manifestSha256,lastModified:index.lastModified,table:index.table};
}
export function rawLastModified(index: unknown, binding: unknown): string {
  return validateIndex(index,binding).lastModified;
}
const hex=(b:Uint8Array):string=>Array.from(b,n=>n.toString(16).padStart(2,'0')).join('');
/** Edge may compress dynamic JSON HEAD even though the Blob-backed Cloud origin returns identity for GET. */
export function rawCacheControl(mediaType:string):string {
  return mediaType==='application/json'
    ? 'public, max-age=0, must-revalidate, no-transform'
    : 'public, max-age=0, must-revalidate';
}
export function etagMatches(value:string|null,etag:string):boolean {
  return value?.split(',').some(tag=>tag.trim()==='*'||tag.trim().replace(/^W\//,'')===etag)??false;
}
export function modifiedSinceMatches(req:Request,lastModified:string|undefined):boolean {
  if (!lastModified || req.headers.has('if-none-match')) return false;
  const since=req.headers.get('if-modified-since');
  return since!==null && Date.parse(since)>=Date.parse(lastModified);
}
export function createRawHeadHandler(input:unknown,binding:unknown) {
  const index=validateIndex(input,binding);
  const binary=atob(index.table);
  if(binary.length%RAW_HEAD_ROW_BYTES!==0 || btoa(binary)!==index.table)throw Error('Malformed raw HTTP index');
  const data=Uint8Array.from(binary,c=>c.charCodeAt(0)), view=new DataView(data.buffer);
  return async (request:Request):Promise<Response|undefined>=>{
    const pathname=new URL(request.url).pathname;
    if(request.method!=='HEAD' || rawManifestRequestPath(pathname)!==pathname)return;
    const key=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(pathname)));
    let lo=0, hi=data.length/RAW_HEAD_ROW_BYTES;
    while(lo<hi){
      const mid=Math.floor((lo+hi)/2), start=mid*RAW_HEAD_ROW_BYTES;
      let order=0;
      for(let i=0;i<32 && order===0;i++)order=data[start+i]!-key[i]!;
      if(order<0){lo=mid+1;continue;} if(order>0){hi=mid;continue;}
      const size=view.getUint32(start+32), type=RAW_HTTP_TYPES[data[start+52]!];
      if(size>=25_000_000 || !type)throw Error('Invalid raw file descriptor');
      const etag='"'+hex(data.subarray(start+36,start+52))+'"';
      const headers=new Headers({'content-type':type,'content-disposition':'attachment','x-robots-tag':'noindex',
        'x-content-type-options':'nosniff','cache-control':rawCacheControl(type),'accept-ranges':'bytes',
        'last-modified':index.lastModified,etag});
      if(etagMatches(request.headers.get('if-none-match'),etag)||modifiedSinceMatches(request,index.lastModified))
        return new Response(null,{status:304,headers});
      headers.set('content-length',String(size));
      // Makers computes HEAD length from the Response representation and strips it at HTTP egress.
      return new Response(new Uint8Array(size),{status:200,headers});
    }
    return;
  };
}
