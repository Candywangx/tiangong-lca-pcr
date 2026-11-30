import {productionPublisher} from '../../packages/pcr-docs/server/raw-publication/publisher.ts';

export function createPublisherEntry(publish:(request:Request)=>Promise<Response>){
  // Makers builds request.url from the Node transport Host, which can be internal.
  // Neither that URL nor client-supplied forwarding headers establish authority.
  // Preserve the original bridge Request and let the fixed GitHub OIDC policy
  // authenticate before commands, qualified ledgers or project storage are read.
  return function onRequest({request}:{request:Request}):Promise<Response>{
    return publish(request);
  };
}
export const onRequest=createPublisherEntry(productionPublisher);
