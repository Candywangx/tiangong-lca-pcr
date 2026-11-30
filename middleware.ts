/// <reference path="./packages/pcr-docs/lib/navigation-binding.d.ts" />
/// <reference path="./packages/pcr-docs/lib/raw-binding.d.ts" />
import {createRawHeadHandler} from './packages/pcr-docs/lib/raw-head.ts';
import {rewriteChapterRequest} from './packages/pcr-docs/lib/chapter-compatibility.ts';
import {
 createNavigationHandler,navigationRequestPath,navigationDigest,
 NAVIGATION_BINDING_FILE,NAVIGATION_INLINE_FILE,NAVIGATION_INLINE_FILE_LIMIT,
} from './packages/pcr-docs/lib/navigation-trees.ts';
import {createInlineNavigationHandler,readNavigationInlineBinding} from './packages/pcr-docs/lib/navigation-inline.ts';
interface EdgeOneContext {
 request:Request;
 rewrite(url:string):Response|Promise<Response>;
 next():Response|Promise<Response>;
}
type NavigationHandler=ReturnType<typeof createNavigationHandler>;
type ProviderMiddleware=(context:EdgeOneContext,invocationFetch?:typeof fetch,navigationRequest?:Request)=>Promise<Response>;
function chapters(context:EdgeOneContext):Response|Promise<Response>{
 const target=rewriteChapterRequest(context.request);
 return target===undefined?context.next():context.rewrite(target);
}
function providerHandler(navigation:NavigationHandler|undefined,fetcher?:typeof fetch):ProviderMiddleware{
 return async(context,invocationFetch=fetcher??fetch,navigationRequest=context.request)=>
  (navigation?await navigation(navigationRequest,invocationFetch):undefined)??chapters(context);
}
/** Historical source-bound transports retain their explicit injected fetch source. */
export function createProviderMiddleware(binding:unknown|undefined,fetcher?:typeof fetch):ProviderMiddleware{
 return providerHandler(binding===undefined?undefined:createNavigationHandler(binding,fetcher),fetcher);
}
function record(value:unknown):Record<string,unknown>{
 if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Invalid inline provider capability.');
 return value as Record<string,unknown>;
}
/** The same positively bound v4 handler serves sealed and native requests. */
export async function createInlineProviderMiddleware(capability:unknown,value:unknown):Promise<ProviderMiddleware>{
 const profile=record(capability),artifact=record(value),binding=readNavigationInlineBinding(artifact.binding);
 const source=record(profile.navigationBinding),table=record(profile.navigationInline);
 if(profile.schemaVersion!==4||profile.sourceCommit!==binding.sourceCommit
  ||source.path!==NAVIGATION_BINDING_FILE||source.bytes!==binding.sourceBinding.bytes
  ||source.sha256!=='sha256:'+binding.sourceBinding.sha256
  ||table.path!==NAVIGATION_INLINE_FILE||typeof table.bytes!=='number'||!Number.isSafeInteger(table.bytes)
  ||table.bytes<=0||table.bytes>=NAVIGATION_INLINE_FILE_LIMIT||typeof table.sha256!=='string'
  ||!/^sha256:[a-f0-9]{64}$/.test(table.sha256))throw new Error('Unbound inline provider capability.');
 const navigation=createInlineNavigationHandler(value);
 const bytes=new TextEncoder().encode(JSON.stringify(value)+'\n');
 if(bytes.length!==table.bytes||'sha256:'+await navigationDigest(bytes)!==table.sha256)
  throw new Error('Inline provider data differs from its v4 capability.');
 return providerHandler(navigation);
}
let rawHead:Promise<ReturnType<typeof createRawHeadHandler>>|undefined;
let bound:Promise<ProviderMiddleware>|undefined;
/** Literal data imports originate in the verified export and its v4 source capability. */
export function middleware(context:EdgeOneContext):Response|Promise<Response>{
 if(context.request.method==='HEAD' && new URL(context.request.url).pathname.startsWith('/generated/raw/')){
  rawHead??=Promise.all([import('./packages/pcr-docs/.generated/raw-http.json',{with:{type:'json'}}),
    import('./packages/pcr-docs/.generated/raw-binding.json',{with:{type:'json'}})])
    .then(([index,binding])=>createRawHeadHandler(index.default,binding.default)).catch(error=>{rawHead=undefined;throw error;});
  return rawHead.then(async handler=>await handler(context.request)??context.next())
    .catch(()=>new Response(null,{status:503,headers:{'cache-control':'no-store'}}));
 }
 const invocationFetch=fetch;
 if(!navigationRequestPath(new URL(context.request.url).pathname)||!['GET','HEAD'].includes(context.request.method))return chapters(context);
 bound??=Promise.all([
  import('./packages/pcr-docs/out/generated/provider-runtime.json',{with:{type:'json'}}),
  import('./packages/pcr-docs/out/generated/navigation-inline.json',{with:{type:'json'}}),
 ]).then(([profile,artifact])=>createInlineProviderMiddleware(profile.default,artifact.default)).catch(error=>{bound=undefined;throw error;});
 return bound.then(handler=>{
  const navigationRequest=context.request.method==='HEAD'?new Request(context.request,{method:'GET'}):context.request;
  return handler(context,invocationFetch,navigationRequest);
 }).catch(()=>new Response('Navigation data unavailable',{status:503,headers:{'cache-control':'no-store','content-type':'text/plain; charset=utf-8','x-content-type-options':'nosniff'}}));
}
