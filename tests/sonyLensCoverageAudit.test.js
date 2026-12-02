import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { proposedCanonical, verifyIncoming } from '../scripts/objective/merge.mjs';
import { digestValue, getAtPath } from '../scripts/objective/rules.mjs';
import { sha256 } from '../scripts/objective/storage.mjs';

const ingestion = new URL('../src/data/ingestion/', import.meta.url);
const bytes = file => readFileSync(new URL(file, ingestion));
const read = file => JSON.parse(bytes(file));
const audit = read('sony-e-lenses-coverage-audit-2026-12-02.json');
const archive = batch => `transactions/${batch}/`;
const baseline = read(archive(audit.batches.at(-1).id) + 'after.json');

test('Sony lenses audit records official status changes without inflating historical production coverage', () => {
  const prior = read('sony-e-lenses-production-008.json').officialCurrentReview;
  const codes = audit.inventory.cards.map(item => item.model);
  assert.equal(new Set(codes).size, codes.length);
  assert.deepEqual(codes.sort(), [...prior.renderedModelCodes].sort());
  const current = audit.inventory.cards.filter(item => item.status === 'released/current');
  assert.deepEqual(current.map(item => item.model).sort(), audit.products.map(item => item.model).sort());
  const missing = audit.products.filter(item => !item.productionProvenance);
  assert.deepEqual(missing.map(item => item.model), audit.outcome.missingModels);
  assert.ok(missing.some(item => item.model === 'SEL814G'));
  for (const item of missing) {
    assert.equal(item.canonicalId, null);
    assert.ok(!baseline.lenses.some(lens => lens.model === item.model));
    assert.ok(audit.issues.some(issue => issue.model === item.model && issue.severity === 'CRITICAL'));
  }
  assert.equal(audit.outcome.coverageComplete, false);
});

test('Every produced current model has a unique archived identity and source-backed known leaves', () => {
  const byBatch = new Map(audit.batches.map(({ id }) => [id, read(archive(id) + 'evidence.json').bundle]));
  const matched = audit.products.filter(item => item.productionProvenance);
  assert.equal(new Set(matched.map(item => item.canonicalId)).size, matched.length);
  let known = 0;
  let unknown = 0;
  for (const item of matched) {
    const lens = baseline.lenses.find(candidate => candidate.id === item.canonicalId);
    const bundle = byBatch.get(item.productionBatch);
    const stage = bundle.stagings.find(s => s.product.id === lens.id);
    assert.equal(lens.model, item.model);
    assert.equal(stage.manufacturerModelCode, item.model);
    assert.equal(lens.identityEvidence.sourceId, stage.identityEvidence.sourceId);
    for (const field of item.fields) {
      assert.deepEqual(getAtPath(lens, field.path) ?? null, field.value);
      if (field.value === null) {
        unknown++;
        assert.equal(lens.fieldEvidence[field.path], undefined);
        continue;
      }
      known++;
      assert.deepEqual(lens.fieldEvidence[field.path].claimIds, field.claimIds);
      for (const claimId of field.claimIds) {
        const claim = stage.claims.find(value => value.claimId === claimId);
        const raw = bundle.raws[claim.sourceId];
        assert.equal(claim.path, field.path);
        assert.deepEqual(claim.value, field.value);
        assert.equal(raw.publisher, 'Sony');
        assert.equal(raw.sourceType, 'manufacturer');
        assert.ok(raw.items.some(sourceItem => sourceItem.manufacturerModelCode === item.model));
        assert.ok(item.sources.some(source => source.id === raw.sourceId && source.accessedAt === raw.accessedAt));
        assert.ok(lens.sources.some(source => source.sourceId === raw.sourceId && source.fields.includes(field.path)));
      }
    }
  }
  assert.equal(known, audit.provenance.knownObjectiveLeaves);
  assert.equal(unknown, audit.provenance.unknownCanonicalLeaves);
});

test('Sony lens audit preserves the sealed chain across all eight approved transactions', () => {
  let previous;
  for (const batch of audit.batches) {
    const dir = archive(batch.id);
    const journal = read(dir + 'journal.json');
    const evidence = read(dir + 'evidence.json');
    const { bundle, approval } = evidence;
    const before = read(dir + 'before.json');
    const after = read(dir + 'after.json');
    assert.equal(journal.phase, 'canonicalized');
    assert.equal(journal.evidenceDigest, digestValue(evidence));
    assert.equal(journal.baselineCanonicalDigest, sha256(bytes(dir + 'before.json')));
    assert.equal(journal.expectedCanonicalDigest, sha256(bytes(dir + 'after.json')));
    if (previous) assert.equal(previous, journal.baselineCanonicalDigest);
    verifyIncoming(bundle, before);
    for (const canonical of [before, after]) {
      assert.equal(proposedCanonical(canonical, bundle, approval.decisions, approval.productOperations).digest, journal.expectedCanonicalDigest);
    }
    previous = journal.expectedCanonicalDigest;
  }
  assert.equal(previous, audit.baseline.canonicalSha256);
});
