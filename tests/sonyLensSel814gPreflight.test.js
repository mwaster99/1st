import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, realpath, rm } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { approveBatch, applyBatch } from '../scripts/objective/promotion.mjs';
import { validateCanonical } from '../scripts/objective/merge.mjs';
import { digestValue } from '../scripts/objective/rules.mjs';
import { sha256, writeJsonAtomic } from '../scripts/objective/storage.mjs';
import { cli, project } from './support/objectiveFixture.mjs';

const ingestion = path.join(project, 'src/data/ingestion');
const readJson = async file => JSON.parse(await readFile(file));
const checkpoint = await readJson(path.join(ingestion, 'sony-e-lenses-sel814g-preflight-009.json'));
const { rawDocuments, identityMapping, batchId } = checkpoint;
const { productId, manufacturerModelCode } = identityMapping;
const priorTransaction = path.join(ingestion, 'transactions/production-sony-e-lenses-008');
const baseline = await readFile(path.join(priorTransaction, 'after.json'));
const { bundle } = await readJson(path.join(priorTransaction, 'evidence.json'));

test('SEL814G preflight reconciles released stock without marking the blocked model applied', () => {
  assert.equal(checkpoint.inventory.currentCodes.length, 70);
  assert.equal(new Set(checkpoint.inventory.currentCodes).size, 70);
  const missing = checkpoint.inventory.currentCodes.filter(code => !checkpoint.products.productionComplete.includes(code));
  assert.deepEqual(missing, [manufacturerModelCode]);
  assert.deepEqual(missing, checkpoint.products.notApplied);
  assert.equal(checkpoint.state.productionApplied, false);
  assert.equal(checkpoint.state.approval, null);
  assert.equal(checkpoint.state.transaction, null);
  assert.equal(sha256(baseline), checkpoint.baseline.canonicalSha256);
});

test('A fresh process resumes SEL814G from saved raw, validates and replays without a new worker call', async t => {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), 'sel814g-preflight-')));
  t.after(() => rm(root, { recursive: true, force: true }));
  const data = path.join(root, 'src/data');
  const dir = path.join(data, 'ingestion');
  const canonical = path.join(data, 'cameraProducts.json');
  const manifestFile = path.join(dir, 'batches', batchId + '.json');
  const run = command => execFileSync(process.execPath, [cli, command, '--root', root, '--batch', batchId], { encoding: 'utf8' });

  await writeJsonAtomic(canonical, JSON.parse(baseline));
  await writeJsonAtomic(path.join(dir, 'vocab.json'), bundle.vocab);
  await writeJsonAtomic(path.join(dir, 'identity-map.json'), {
    ...bundle.identityMap,
    entries: [...bundle.identityMap.entries, identityMapping],
  });
  for (const raw of rawDocuments) await writeJsonAtomic(path.join(dir, 'raw', raw.sourceId + '.json'), raw);
  await writeJsonAtomic(manifestFile, {
    schemaVersion: 1, batchId, scope: 'SEL814G isolated preflight', tier: 1,
    baselineCommit: checkpoint.baseline.head, canonicalBaselineDigest: sha256(baseline),
    lastSuccessfulGate: 'collect',
    items: [{
      itemKey: productId, productId, state: 'collected', attempt: 1,
      sourceIds: rawDocuments.map(raw => raw.sourceId), rawDigests: rawDocuments.map(digestValue),
      stagingDigest: null, diffDigest: null, issues: [],
    }],
  });

  run('normalize');
  // This command runs in a different process; it uses the existing staging rather than fetching again.
  assert.equal(JSON.parse(run('status')).batchId, batchId);
  assert.equal((await readJson(manifestFile)).items[0].state, 'normalized');
  const validation = JSON.parse(run('validate'));
  assert.equal(validation.valid, true);
  const review = run('diff');
  assert.match(review, /10 fields \/ 2 sources/);
  const diff = await readJson(path.join(dir, 'diffs', batchId + '.json'));
  const stage = await readJson(path.join(dir, 'staging', batchId, productId + '.json'));
  assert.equal(diff.items.length, 1);
  assert.equal(diff.items[0].operation, 'new-product');
  assert.equal(diff.items[0].productId, productId);
  assert.equal(digestValue(diff), checkpoint.isolatedVerification.diffDigest);
  assert.equal(digestValue(stage), checkpoint.isolatedVerification.stagingDigest);

  const focal = stage.claims.find(claim => claim.path === 'specs.focal.min' && claim.sourceId === rawDocuments[1].sourceId);
  assert.equal(focal.value, 8);
  assert.equal(focal.rawUnit, 'mm');
  assert.equal(focal.conditions.opticalProjection, 'fisheye');
  assert.deepEqual(focal.conditions.officialFullFrameAngleDeg, [180, 180]);
  assert.deepEqual(focal.conditions.officialAPSCEquivalentMm, [12, 21]);
  assert.equal(focal.conditions.fullFrameAt14mm, 'diagonal');
  assert.equal(stage.claims.find(claim => claim.path === 'specs.filterMm').conditions.rearFilter, 'sheet');

  await assert.rejects(() => applyBatch(root, batchId), /Approval required/);
  const approval = await approveBatch(root, batchId, {
    method: 'test-fixture', confirm: true, allowNewProducts: true,
    reviewer: 'Isolated SEL814G regression', reason: 'Verify existing atomic contract and resume mechanics',
    diffDigest: digestValue(diff),
  });
  assert.equal((await applyBatch(root, batchId)).status, 'canonicalized');
  const after = await readJson(canonical);
  assert.ok(validateCanonical(after, bundle.vocab));
  assert.deepEqual(after.bodies, JSON.parse(baseline).bodies);
  assert.equal(after.lenses.length, JSON.parse(baseline).lenses.length + 1);
  const lens = after.lenses.find(lens => lens.id === productId);
  assert.deepEqual(lens.specs.focal, { min: 8, max: 14 });
  assert.deepEqual(lens.specs.aperture, { wide: 3.5, tele: 3.5 });
  assert.equal(lens.specs.formatCoverage, 'full-frame');
  assert.equal(lens.specs.stabilization, false);
  assert.equal(lens.specs.filterMm, null);
  assert.equal(lens.specs.weight, 314);
  assert.equal(lens.sources.length, 2);
  assert.equal(Object.keys(lens.fieldEvidence).length, 9);
  const once = await readFile(canonical);
  assert.equal(sha256(once), approval.expectedCanonicalDigest);
  assert.deepEqual(await applyBatch(root, batchId), { status: 'already-canonicalized', batchId, canonicalMatches: true });
  assert.deepEqual(await readFile(canonical), once);
});
