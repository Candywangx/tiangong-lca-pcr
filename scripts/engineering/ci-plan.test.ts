import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { classifyQualification, createCiPlan, isReusableContext, verifiedReviewEvidence, verifyCiPlan } from './ci-plan.ts';
const pcr = 'library/pcrs/machinery/general/machine/pcr.en-US.md';
const decision = (paths: readonly string[], options: Partial<{event:string;reusable:boolean;verifiedDiff:boolean;forceFull:boolean}> = {}) => classifyQualification({event:'pull_request',reusable:false,verifiedDiff:true,paths,...options});

test('only bounded canonical data and associated derived data use pr-data on PRs and data on main push', () => {
  const value = decision([pcr,pcr,pcr.replace('en-US','zh-CN'),'library/catalog.yaml','library/indexes/pcr-index.yaml',
    'classifications/mappings/cpc-3.0-to-pcr.yaml','classifications/indexes/cpc-3.0-coverage.json','classifications/aliases/pcr-id-aliases.yaml','docs/adr/0300-accept-machine-mapping.md']);
  assert.equal(value.mode,'pr-data');assert.equal(value.changedPaths.length,8);
  assert.deepEqual(value.changedPcrs,['library/pcrs/machinery/general/machine']);
  assert.equal(decision([pcr,'AGENTS.md','README.md','.docpact/config.yaml','docs/authoring-guide.md']).mode,'pr-data');
  assert.equal(decision([pcr.replace('pcr.en-US.md','manifest.yaml')],{event:'push'}).mode,'data');
  assert.equal(decision([pcr,'AGENTS.md'],{event:'push'}).mode,'full');
  assert.equal(decision([pcr],{forceFull:true}).mode,'full');
});

test('unknown, mixed, shared, executable, history and optional-language changes select full', () => {
  for (const name of ['package.json','package-lock.json','.github/workflows/validate.yml','scripts/engineering/ci-plan.ts',
    'builder/lib/markdown-projection.ts','library/modules/core/allocation.md','classifications/systems/cpc/3.0/source.csv',
    pcr.replace('en-US','de-DE'),pcr.replace('pcr.en-US.md','revision/pcr.en-US.md'),
    pcr.replace('pcr.en-US.md','release-history.yaml'),'unknown']) {
    assert.equal(decision([pcr,name]).mode,'full',name);
  }
  assert.equal(decision(['library/catalog.yaml']).reason,'no-selected-canonical-record');
  assert.equal(decision(['docs/adr/0300-accept-mapping.md']).mode,'full');
  assert.equal(decision([]).reason,'empty-diff');
  assert.equal(decision([pcr],{verifiedDiff:false}).reason,'diff-not-proven');
});

test('generated lock routing never reduces dependency, engineering, web or unknown qualification', () => {
  for (const name of ['package-lock.json', 'package.json', 'packages/pcr-core/package.json',
    'packages/pcr-docs/package-lock.json', 'builder/lib/pcr-document-history.ts',
    'scripts/engineering/ci-workflow.test.ts', '.github/workflows/validate.yml', 'config/unregistered.json']) {
    assert.equal(decision([name]).mode, 'full', name);
    assert.equal(decision(['package-lock.json', name]).mode, 'full', `root lock plus ${name}`);
  }
  assert.equal(decision(['package-lock.json', '.docpact/config.yaml']).mode, 'full');
  assert.equal(decision(['package-lock.json', 'docs/dependency-maintenance.md']).mode, 'full');
});

test('PR-only docs-only and pr-code lanes stay fail-closed and never apply to push, release or ci:full', () => {
  assert.equal(decision(['AGENTS.md', 'README.md', '.docpact/config.yaml', 'docs/dependency-maintenance.md']).mode, 'docs-only');
  assert.equal(decision(['builder/lib/markdown-projection.ts', 'packages/tiangong-pcr-cli/bin/tiangong-pcr.ts', 'skills/tiangong-pcr/SKILL.md', 'tests/browser/viewer.browser.test.ts', 'README.md']).mode, 'pr-code');
  assert.equal(decision(['AGENTS.md'], { event: 'push' }).mode, 'full');
  assert.equal(decision(['builder/cli/index.ts'], { event: 'push' }).mode, 'full');
  assert.equal(decision(['AGENTS.md'], { forceFull: true }).mode, 'full');
  assert.equal(decision(['builder/cli/index.ts'], { forceFull: true }).mode, 'full');
  assert.equal(decision(['AGENTS.md'], { reusable: true }).mode, 'full');
  assert.equal(decision(['builder/lib/pcr-document-history.ts']).mode, 'full');
});

test('invalid and platform-dependent paths cannot enter a reduced plan', () => {
  for(const name of ['/absolute','../outside','./relative','double//path','back\\slash','space path','control\npath','nul\0path','tab\tpath','delete\u007f'])
    assert.equal(decision([pcr,name]).reason,'unrecognized-path',JSON.stringify(name));
});

test('all reusable invocations including an empty legacy tag select full', () => {
  for(const inputs of ['{"product_tag":""}','{"product_tag":"v0.4.2"}','{"force_full":false}','[]','true','nullish','null '])
    assert.equal(isReusableContext(inputs),true,inputs);
  for(const inputs of [undefined,'','null','{}'])assert.equal(isReusableContext(inputs),false);
  assert.equal(decision([pcr],{reusable:true}).reason,'reusable-release-qualification');
  assert.equal(decision([pcr],{event:'workflow_call'}).mode,'full');
  for(const event of ['workflow_dispatch','pull_request_target','schedule','unknown',''])assert.equal(decision([pcr],{event}).mode,'full');
});

function repository(t: import('node:test').TestContext) {
  const root=mkdtempSync(path.join(tmpdir(),'pcr-ci-plan-'));
  t.after(()=>rmSync(root,{recursive:true,force:true}));
  const git=(...args:string[])=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
  git('init','-q');git('config','user.name','Qualification test');git('config','user.email','qualification@example.invalid');
  writeFileSync(path.join(root,'README.md'),'base\n');git('add','.');git('commit','-qm','base');const base=git('rev-parse','HEAD');
  mkdirSync(path.dirname(path.join(root,pcr)),{recursive:true});writeFileSync(path.join(root,pcr),'source\n');
  git('add','.');git('commit','-qm','data');const head=git('rev-parse','HEAD');
  return {root,base,head,git,context:{event:'pull_request',reusable:false,base,head}};
}

test('actual Git diff binds added/deleted records and refuses head/source drift', t => {
  const f=repository(t);const plan=createCiPlan(f.root,f.context);assert.equal(plan.mode,'pr-data');
  assert.deepEqual(verifyCiPlan(f.root,plan,f.context),plan);
  assert.throws(()=>verifyCiPlan(f.root,{...plan,mode:'full'},f.context),/changed/);
  assert.throws(()=>verifyCiPlan(f.root,{...plan,extra:true},f.context),/changed/);
  assert.throws(()=>verifyCiPlan(f.root,plan,{...f.context,reusable:true}),/changed/);
  for(const value of [null,[],1,{head:1},{head:f.head,event:'push',reusable:false,base:1}])assert.throws(()=>verifyCiPlan(f.root,value,f.context),/Invalid/);
  assert.throws(()=>createCiPlan(f.root,{...f.context,head:'--help'}),/exact checked-out/);
  assert.throws(()=>createCiPlan(f.root,{...f.context,head:f.base}),/exact checked-out/);
  writeFileSync(path.join(f.root,pcr),'drift\n');assert.throws(()=>createCiPlan(f.root,f.context));
  f.git('checkout','--',pcr);f.git('rm',pcr);f.git('commit','-qm','delete');
  const deleted=createCiPlan(f.root,{...f.context,base:f.head,head:f.git('rev-parse','HEAD')});
  assert.equal(deleted.mode,'pr-data');assert.deepEqual(deleted.changedPaths,[pcr]);
  assert.equal(createCiPlan(f.root,{...f.context,event:'push',base:f.head,head:f.git('rev-parse','HEAD')}).mode,'data');
});

test('missing history, new branch and nonancestor bases fail back to full', t => {
  const f=repository(t);
  for(const base of [undefined,'','0'.repeat(40),'f'.repeat(40),'--help'])
    assert.equal(createCiPlan(f.root,{event:'push',reusable:false,head:f.head,...(base===undefined?{}:{base})}).mode,'full');
  f.git('checkout','--orphan','other');f.git('rm','-rf','.');writeFileSync(path.join(f.root,'other'),'other');
  f.git('add','.');f.git('commit','-qm','other');const other=f.git('rev-parse','HEAD');f.git('checkout','--detach',f.head);
  assert.equal(createCiPlan(f.root,{...f.context,base:other}).reason,'diff-not-proven');
});

test('command creates once and verifies against fresh workflow context', t => {
  const f=repository(t);const script=fileURLToPath(new URL(import.meta.url.endsWith('.js')?'./ci-plan.js':'./ci-plan.ts',import.meta.url));const output=path.join(f.root,'plan.json');
  const env={...process.env,CI_EVENT_NAME:'pull_request',CI_WORKFLOW_INPUTS:'{}',CI_FORCE_FULL:'false',CI_BASE_SHA:f.base,CI_HEAD_SHA:f.head};
  const run=(...args:string[])=>spawnSync(process.execPath,[script,...args],{cwd:f.root,env,encoding:'utf8'});
  assert.equal(run('plan',output).status,0);assert.equal(run('verify',output).status,0);
  assert.equal(run('plan',output).status,1);assert.equal(run('unknown',output).status,1);assert.equal(run('plan').status,1);
  const plan:unknown=JSON.parse(readFileSync(output,'utf8'));assert.ok(plan);
  const forced=spawnSync(process.execPath,[script,'verify',output],{cwd:f.root,env:{...env,CI_WORKFLOW_INPUTS:'{"product_tag":""}'},encoding:'utf8'});
  assert.equal(forced.status,1);assert.match(forced.stderr,/changed/);
  const forcedLabel=spawnSync(process.execPath,[script,'verify',output],{cwd:f.root,env:{...env,CI_FORCE_FULL:'true'},encoding:'utf8'});
  assert.equal(forcedLabel.status,1);assert.match(forcedLabel.stderr,/changed/);
  const fullOutput=path.join(f.root,'full-plan.json');
  const fullEnv={...env,CI_FORCE_FULL:'true'};
  const fullPlan=spawnSync(process.execPath,[script,'plan',fullOutput],{cwd:f.root,env:fullEnv,encoding:'utf8'});
  assert.equal(fullPlan.status,0,fullPlan.stderr);
  const fullVerification=spawnSync(process.execPath,[script,'verify',fullOutput],{cwd:f.root,env:fullEnv,encoding:'utf8'});
  assert.equal(fullVerification.status,0,fullVerification.stderr);
  assert.equal(JSON.parse(fullVerification.stdout).mode,'full');
});

test('changed-content verification binds the ci:full override to the same PCR diff', t => {
  const f = repository(t);
  f.git('rm', pcr);
  f.git('commit', '-qm', 'remove record');
  const context = { ...f.context, base: f.head, head: f.git('rev-parse', 'HEAD') };
  assert.equal(createCiPlan(f.root, context).mode, 'pr-data');
  const plan = createCiPlan(f.root, { ...context, forceFull: true });
  const file = path.join(f.root, 'full.json');
  writeFileSync(file, JSON.stringify(plan));
  const script = fileURLToPath(new URL(import.meta.url.endsWith('.js') ? './ci-content.js' : './ci-content.ts', import.meta.url));
  const run = (flag: string) => spawnSync(process.execPath, [script, file, path.join(f.root, 'report.json')], {
    cwd: f.root, encoding: 'utf8', env: { ...process.env, CI_EVENT_NAME: context.event, CI_WORKFLOW_INPUTS: '{}',
      CI_BASE_SHA: context.base, CI_HEAD_SHA: context.head, CI_FORCE_FULL: flag },
  });
  const mismatch = run('false');
  assert.equal(mismatch.status, 1);
  assert.match(mismatch.stderr, /changed or no longer matches/);
  const result = run('true');
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(result.stdout).mode, 'full');
  assert.equal(JSON.parse(result.stdout).records[0].status, 'removed');
});

test('full decisions name the first unsupported path without changing the gate reason', () => {
  const plan = decision([pcr, 'docs/reviews/unregistered/report.json']);
  assert.equal(plan.mode, 'full');
  assert.equal(plan.reason, 'code-shared-or-unknown-change');
  assert.equal(plan.firstUnsupportedPath, 'docs/reviews/unregistered/report.json');
  assert.equal(decision(['README.md', 'packages/pcr-docs/app/page.tsx']).firstUnsupportedPath, 'packages/pcr-docs/app/page.tsx');
});

function reviewRepository(t: import('node:test').TestContext) {
  const f = repository(t);
  const folder = 'docs/reviews/registered-evidence/';
  const file = `${folder}report.json`;
  mkdirSync(path.join(f.root, 'config'), { recursive: true });
  writeFileSync(path.join(f.root, 'config/ci-review-evidence.json'), JSON.stringify({ schema: 1, roots: [folder] }));
  f.git('add', '.'); f.git('commit', '-qm', 'register reviewed evidence');
  const base = f.git('rev-parse', 'HEAD');
  mkdirSync(path.join(f.root, folder), { recursive: true });
  writeFileSync(path.join(f.root, file), '{}\n');
  writeFileSync(path.join(f.root, pcr), 'updated canonical source\n');
  const commit = () => { f.git('add', '.'); f.git('commit', '-qm', 'candidate'); return f.git('rev-parse', 'HEAD'); };
  const context = () => ({ ...f.context, base, head: f.git('rev-parse', 'HEAD') });
  return { ...f, folder, file, commit, context };
}

test('registered regular evidence joins pr-data; docs-only and pr-code keep their existing work', t => {
  const f = reviewRepository(t); const head = f.commit();
  const plan = createCiPlan(f.root, f.context());
  assert.equal(plan.mode, 'pr-data'); assert.deepEqual(verifyCiPlan(f.root, plan, f.context()), plan);
  const verifiedReviewPaths = verifiedReviewEvidence(f.root, [f.file], f.context().base, head);
  assert.deepEqual(verifiedReviewPaths, [f.file]);
  assert.equal(classifyQualification({event:'pull_request',reusable:false,verifiedDiff:true,paths:[f.file],verifiedReviewPaths}).mode, 'docs-only');
  assert.equal(classifyQualification({event:'pull_request',reusable:false,verifiedDiff:true,paths:[f.file,'builder/cli/index.ts'],verifiedReviewPaths}).mode, 'pr-code');
  const webChange = classifyQualification({event:'pull_request',reusable:false,verifiedDiff:true,paths:[pcr,f.file,'packages/pcr-docs/scripts/category-titles.ts'],verifiedReviewPaths});
  assert.equal(webChange.mode, 'full'); assert.equal(webChange.firstUnsupportedPath, 'packages/pcr-docs/scripts/category-titles.ts');
  for (const override of [{event:'push'}, {reusable:true}, {forceFull:true}])
    assert.equal(createCiPlan(f.root, {...f.context(), ...override}).mode, 'full');
  f.git('rm', f.file); f.git('commit', '-qm', 'remove evidence');
  assert.equal(createCiPlan(f.root, { ...f.context(), base: head }).mode, 'docs-only');
});

test('registry edits, code references, unregistered roots and unsafe evidence always fall back to full', async t => {
  for (const variant of ['registry-edit', 'missing-registry', 'malformed-registry', 'duplicate-root', 'reference', 'basename-reference', 'canonical-reference', 'docs-code-reference', 'unregistered', 'executable', 'symlink', 'script', 'nested', 'metadata'] as const) {
    await t.test(variant, child => {
      const f = reviewRepository(child);
      const registry = path.join(f.root, 'config/ci-review-evidence.json');
      if (variant === 'registry-edit') writeFileSync(registry, JSON.stringify({schema:1,roots:[f.folder, 'docs/reviews/another/']}));
      if (variant === 'missing-registry') f.git('rm', 'config/ci-review-evidence.json');
      if (variant === 'malformed-registry') writeFileSync(registry, '{');
      if (variant === 'duplicate-root') writeFileSync(registry, JSON.stringify({schema:1,roots:[f.folder, f.folder]}));
      if (variant === 'reference' || variant === 'basename-reference') {
        mkdirSync(path.join(f.root, 'packages'), {recursive:true});
        writeFileSync(path.join(f.root, 'packages/input.ts'), `export const fixture = '${variant === 'reference' ? f.file : f.folder.split('/')[2]}';\n`);
      }
      if (variant === 'canonical-reference') writeFileSync(path.join(f.root, pcr), `Evidence: ${f.file}\n`);
      if (variant === 'docs-code-reference') writeFileSync(path.join(f.root, 'docs/consumer.ts'), `export const input = '${f.file}';`);
      if (variant === 'unregistered') {
        mkdirSync(path.join(f.root, 'docs/reviews/unregistered'), {recursive:true});
        writeFileSync(path.join(f.root, 'docs/reviews/unregistered/report.json'), '{}');
      }
      if (variant === 'executable') chmodSync(path.join(f.root, f.file), 0o755);
      if (variant === 'symlink') { rmSync(path.join(f.root, f.file)); symlinkSync('../../README.md', path.join(f.root, f.file)); }
      if (variant === 'script') writeFileSync(path.join(f.root, f.folder, 'run.ts'), 'throw new Error();');
      if (variant === 'nested') {
        mkdirSync(path.join(f.root, f.folder, 'nested'), {recursive:true});
        writeFileSync(path.join(f.root, f.folder, 'nested/report.json'), '{}');
      }
      if (variant === 'metadata') writeFileSync(path.join(f.root, f.folder, 'package.json'), '{}');
      f.commit();
      assert.equal(createCiPlan(f.root, f.context()).mode, 'full');
      if (['missing-registry','malformed-registry','duplicate-root','reference','basename-reference','canonical-reference','docs-code-reference','executable','symlink'].includes(variant))
        assert.deepEqual(verifiedReviewEvidence(f.root, [f.file], f.context().base, f.context().head), []);
    });
  }
});

test('pre-existing referenced fixtures and executable base modes cannot become evidence by deletion or chmod', t => {
  const f = reviewRepository(t); chmodSync(path.join(f.root, f.file), 0o755);
  const base = f.commit(); chmodSync(path.join(f.root, f.file), 0o644); f.commit();
  assert.equal(createCiPlan(f.root, {...f.context(), base}).mode, 'full');
  assert.equal(verifiedReviewEvidence(f.root, [f.file], base, f.context().head).length, 0);
});

test('a reviewed root used by unchanged source is still a fixture and cannot reduce', t => {
  const f = reviewRepository(t);
  mkdirSync(path.join(f.root, 'packages'), {recursive:true});
  writeFileSync(path.join(f.root, 'packages/input.test.ts'), `import proof from '../${f.file}' with {type:'json'};\n`);
  const base = f.commit(); writeFileSync(path.join(f.root, f.file), '{"changed":true}'); f.commit();
  assert.equal(createCiPlan(f.root, {...f.context(), base}).mode, 'full');
});

test('a malformed, unknown or non-regular registry grants no review path authority', t => {
  const f = reviewRepository(t);
  for (const value of [null, [], true, {}, {schema:2,roots:[f.folder]}, {schema:1,roots:'all'},
    {schema:1,roots:[f.folder],extra:true}, {schema:1,roots:['docs/reviews/../']}, {schema:1,roots:[null]}]) {
    writeFileSync(path.join(f.root, 'config/ci-review-evidence.json'), JSON.stringify(value)); f.commit();
    assert.deepEqual(verifiedReviewEvidence(f.root, [f.file], f.context().base, f.context().head), [], JSON.stringify(value));
  }
  rmSync(path.join(f.root, 'config/ci-review-evidence.json'));
  symlinkSync('../README.md', path.join(f.root, 'config/ci-review-evidence.json')); f.commit();
  assert.deepEqual(verifiedReviewEvidence(f.root, [f.file], f.context().base, f.context().head), []);
});
