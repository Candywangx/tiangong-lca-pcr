import {productionPublisher} from '../../packages/pcr-docs/server/raw-publication/publisher.ts';

export function onRequest({request}:{request:Request}):Promise<Response>{
  if(new URL(request.url).hostname!=='pcr.tiangong.earth')return Promise.resolve(new Response(null,{status:403,headers:{'cache-control':'no-store'}}));
  return productionPublisher(request);
}
