import { createHash } from 'node:crypto';
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

/** These runtime JSON files are read through fs URLs, so tsc cannot emit them. */
export const TEST_RUNTIME_SCHEMAS = [
  'agent-review.schema.json', 'classification-coverage.schema.json',
  'controlled-vocabulary.schema.json', 'dataset-validation-input.schema.json',
  'feedback-draft-output.schema.json', 'feedback.schema.json',
  'guidance-batch-request.schema.json', 'guidance-output.schema.json',
  'model-validation-input.schema.json', 'pcr-id-aliases.schema.json',
  'readiness.schema.json', 'structured-projection.schema.json', 'validation-output.schema.json',
] as const;
export const TEST_BUILDER_SCHEMAS = ['catalog.schema.json','classification-mapping.schema.json','cpc-product-chain.schema.json','pcr-manifest.schema.json','pcr-markdown-frontmatter.schema.json','pcr-release-history.schema.json','pcr-release.schema.json','pcr-revision.schema.json'] as const;
const MARKER = '.pcr-test-assets.json';
const digest = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');
function object(value: unknown): value is Record<string, unknown> { return value !== null && typeof value === 'object' && !Array.isArray(value); }
function regular(file: string): void { const stat = lstatSync(file); if (!stat.isFile() || stat.isSymbolicLink()) throw new Error('Test asset must be a regular file: ' + file); }
function directory(root: string, relative: string, create = false): string {
  let current = root;
  for (const part of relative.split('/')) {
    current = path.join(current, part);
    if (create && !existsSync(current) && !lstatSync(current, { throwIfNoEntry: false })) mkdirSync(current);
    const stat = lstatSync(current);
    if (!stat.isDirectory() || stat.isSymbolicLink()) throw new Error('Test asset directory must not follow aliases: ' + current);
  }
  return current;
}
function verifyOwned(directory: string, current: ReadonlyMap<string, Buffer>): void {
  const entries = readdirSync(directory);
  if (entries.some(name => name !== MARKER && !current.has(name))) throw new Error('Existing test asset output contains unowned files.');
  let previous: Record<string, unknown> = {};
  if (entries.includes(MARKER)) {
    regular(path.join(directory, MARKER));
    const value: unknown = JSON.parse(readFileSync(path.join(directory, MARKER), 'utf8'));
    if (!object(value) || value.schema !== 1 || value.owner !== 'pcr-emitted-engineering-tests' || !object(value.files) ||
      JSON.stringify(Object.keys(value.files).sort()) !== JSON.stringify([...current.keys()].sort())) throw new Error('Existing test asset output lacks ownership.');
    previous = value.files;
  }
  // resolveJsonModule may have just emitted a subset, including updated bytes.
  // Those files must match this source exactly; remaining prior assets must
  // retain their recorded owned bytes. Neither case authorizes arbitrary data.
  for (const name of entries.filter(name => name !== MARKER)) {
    regular(path.join(directory, name));
    const bytes = current.get(name); if (!bytes) throw new Error('Unowned test asset: ' + name);
    const hash = digest(readFileSync(path.join(directory, name)));
    // TypeScript 7's resolveJsonModule output uses four-space JSON formatting.
    // Accept that exact known emission, then install the original source bytes.
    const compilerBytes = Buffer.from(JSON.stringify(JSON.parse(bytes.toString('utf8')) as unknown, null, 4) + '\n');
    if (hash !== digest(bytes) && hash !== digest(compilerBytes) && hash !== previous[name]) throw new Error('Existing test asset output was modified: ' + name);
  }
}

/** Stage only the fs-loaded schema closure after tsc; never clean arbitrary output. */
export function stageTestRuntimeAssets(inputRoot = process.cwd(), group: "core" | "builder" = "core"): { files: number; output: string } {
  if (group !== "core" && group !== "builder") throw new Error("Unknown emitted test asset group.");
  const prefix = group === "core" ? "packages/pcr-core" : "builder";
  const names: readonly string[] = group === "core" ? TEST_RUNTIME_SCHEMAS : TEST_BUILDER_SCHEMAS;
  const root = realpathSync(inputRoot);
  const source = directory(root, `${prefix}/schemas`);
  const output = directory(root, 'dist/test-engineering');
  regular(path.join(directory(output, 'scripts/engineering'), 'runtime.js'));
  const bytes = new Map(names.map(name => { const file = path.join(source, name); regular(file); return [name, readFileSync(file)] as const; }));
  const parent = directory(output, prefix, true), target = path.join(parent, 'schemas');
  if (lstatSync(target, { throwIfNoEntry: false })) { directory(parent, 'schemas'); verifyOwned(target, bytes); }
  const scratch = mkdtempSync(path.join(parent, '.pcr-test-assets-')), stage = path.join(scratch, 'assets'), previous = path.join(scratch, 'previous');
  let moved = false;
  try {
    mkdirSync(stage);
    for (const [name, value] of bytes) writeFileSync(path.join(stage, name), value);
    writeFileSync(path.join(stage, MARKER), JSON.stringify({ schema: 1, owner: 'pcr-emitted-engineering-tests', files: Object.fromEntries([...bytes].map(([name, value]) => [name, digest(value)])) }) + '\n');
    if (existsSync(target)) { renameSync(target, previous); moved = true; }
    try { renameSync(stage, target); } catch (error) { if (moved && !existsSync(target)) renameSync(previous, target); throw error; }
    return { files: bytes.size, output: target };
  } finally { rmSync(scratch, { recursive: true, force: true }); }
}

const PLATFORM_SCOPE='packages/pcr-docs/lib/navigation-platform';
const PLATFORM_MARKER='.pcr-navigation-platform-assets.json';
/** tsc rewrites relative TS imports, but package import maps need their own exact JS projection. */
export function stageNavigationPlatformAssets(inputRoot=process.cwd(),lane:'test-engineering'|'engineering'='test-engineering'):{files:number;output:string}{
 if(lane!=='test-engineering'&&lane!=='engineering')throw new Error('Unknown emitted navigation lane.');
 const root=realpathSync(inputRoot),source=directory(root,PLATFORM_SCOPE),input=path.join(source,'package.json');regular(input);
 const sourceBytes=readFileSync(input),value:unknown=JSON.parse(sourceBytes.toString('utf8'));
 if(!object(value)||JSON.stringify(Object.keys(value).sort())!==JSON.stringify(['imports','type'])||value.type!=='module'
  ||!object(value.imports)||JSON.stringify(Object.keys(value.imports))!==JSON.stringify(['#pcr-brotli-adapter']))throw new Error('Unexpected navigation package scope.');
 const conditions=value.imports['#pcr-brotli-adapter'];
 if(!object(conditions)||JSON.stringify(Object.keys(conditions))!==JSON.stringify(['edge-light','default'])
  ||conditions['edge-light']!=='./next-edge.ts'||conditions.default!=='./native.ts')throw new Error('Unexpected navigation adapter conditions.');
 const emitted=Buffer.from(JSON.stringify({type:'module',imports:{'#pcr-brotli-adapter':{'edge-light':'./next-edge.js',default:'./native.js'}}},null,2)+'\n');
 const output=directory(root,`dist/${lane}`),target=directory(output,PLATFORM_SCOPE);
 for(const name of ['index','native','next-edge']){regular(path.join(source,name+'.ts'));regular(path.join(target,name+'.js'));}
 const config=path.join(target,'package.json'),marker=path.join(target,PLATFORM_MARKER);
 let previousHash:string|undefined;
 if(lstatSync(marker,{throwIfNoEntry:false})){
  regular(marker);const prior:unknown=JSON.parse(readFileSync(marker,'utf8'));
  if(!object(prior)||JSON.stringify(Object.keys(prior).sort())!==JSON.stringify(['owner','schema','sha256','sourceSha256'])
   ||prior.schema!==1||prior.owner!=='pcr-navigation-platform-emitter'||typeof prior.sha256!=='string'||!/^[a-f0-9]{64}$/.test(prior.sha256)
   ||typeof prior.sourceSha256!=='string'||!/^[a-f0-9]{64}$/.test(prior.sourceSha256))throw new Error('Unknown emitted navigation ownership.');
  previousHash=prior.sha256;
 }
 if(lstatSync(config,{throwIfNoEntry:false})){
  regular(config);const current=digest(readFileSync(config));
  const compilerBytes=Buffer.from(JSON.stringify(value,null,4)+'\n');
  if(![digest(emitted),digest(sourceBytes),digest(compilerBytes),previousHash].includes(current))throw new Error('Existing emitted navigation scope was modified.');
 }
 const scratch=mkdtempSync(path.join(target,'.pcr-navigation-stage-'));
 try{
  const staged=path.join(scratch,'package.json'),ownership=path.join(scratch,PLATFORM_MARKER);
  writeFileSync(staged,emitted);writeFileSync(ownership,JSON.stringify({schema:1,owner:'pcr-navigation-platform-emitter',sourceSha256:digest(sourceBytes),sha256:digest(emitted)})+'\n');
  renameSync(staged,config);renameSync(ownership,marker);
  return{files:1,output:config};
 }finally{rmSync(scratch,{recursive:true,force:true});}
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
   const production=process.argv.length===3&&process.argv[2]==='--engineering';
   if(process.argv.length!==2&&!production)throw new Error('Usage: node scripts/engineering/emitted-assets.ts [--engineering]');
   const platform=stageNavigationPlatformAssets(process.cwd(),production?'engineering':'test-engineering');
   const schemas=production?[]:[stageTestRuntimeAssets(),stageTestRuntimeAssets(process.cwd(),'builder')];
   process.stdout.write(JSON.stringify({files:platform.files+schemas.reduce((n,result)=>n+result.files,0),outputs:[platform.output,...schemas.map(result=>result.output)]})+'\n');
  }
  catch (error) { process.stderr.write((error instanceof Error ? error.message : String(error)) + '\n'); process.exitCode = 1; }
}
