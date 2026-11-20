import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {proposedCanonical, validateCanonical, verifyIncoming} from '../scripts/objective/merge.mjs';
import {combineStagingFragments, createSourceId, digestValue, normalizeRawDocument, validateStagingBatch} from '../scripts/objective/rules.mjs';
import {CAMERA_BODIES, CAMERA_LENSES} from '../src/cameraData.js';
import {compareCapability, compareLens} from '../src/cameraComparisons.js';
import {generateLensCandidates} from '../src/cameraScenarioEngine.js';
import {FIRST_PURCHASE_SYSTEMS} from '../src/firstPurchaseEngine.js';

const read = path => JSON.parse(readFileSync(new URL('../src/data/' + path, import.meta.url)));
const transaction = 'ingestion/transactions/production-sony-e-lenses-008/';
const before = read(transaction + 'before.json');
const after = read(transaction + 'after.json');
const {bundle, approval} = read(transaction + 'evidence.json');
const checkpoint = read('ingestion/sony-e-lenses-production-008.json');
const [staging] = bundle.stagings;
const id = 'sony-fe-100-f28-stf-gm-oss';
const lens = after.lenses.find(product => product.id === id);
const claims = path => staging.claims.filter(claim => claim.path === path);

function invalidAperture(rawValue, rawUnit) {
  const rawDocuments = new Map();
  const fragments = staging.sources.map(source => {
    const raw = structuredClone(bundle.raws[source.sourceId]);
    if (source.region === 'KR' && source.url.endsWith('/specifications')) {
      for (const observation of raw.items[0].observations.filter(item => item.path.startsWith('specs.aperture.'))) {
        observation.rawValue = rawValue;
        observation.rawUnit = rawUnit;
        raw.evidenceExcerpt[observation.evidenceRef].value = rawValue;
        raw.evidenceExcerpt[observation.evidenceRef].unit = rawUnit;
      }
    }
    raw.contentDigest = digestValue(raw.evidenceExcerpt);
    raw.sourceId = createSourceId(raw);
    rawDocuments.set(raw.sourceId, raw);
    return normalizeRawDocument(raw, {batchId: staging.batchId, vocab: bundle.vocab, identityMap: bundle.identityMap})[0];
  });
  return validateStagingBatch([combineStagingFragments(fragments)], {canonical: before, vocab: bundle.vocab, rawDocuments});
}

test('Pilot 008 adds only the STF prime and preserves every previous product', () => {
  assert.deepEqual(after.bodies, before.bodies);
  assert.equal(after.lenses.length, before.lenses.length + 1);
  for (const old of before.lenses) assert.deepEqual(after.lenses.find(item => item.id === old.id), old);
  assert.equal(after.lenses.filter(item => item.model === 'SEL100F28GM').length, 1);
  assert.equal(lens.type, 'prime');
  assert.equal(lens.mount, 'Sony E');
  assert.equal(lens.specs.formatCoverage, 'full-frame');
  assert.deepEqual(lens.specs.focal, {min: 100, max: 100});
  assert.equal(lens.specs.stabilization, true);
});

test('Geometric F2.8 remains canonical and T5.6/T22 remain verified conditional evidence', () => {
  assert.deepEqual(lens.specs.aperture, {wide: 2.8, tele: 2.8});
  for (const path of ['specs.aperture.wide', 'specs.aperture.tele']) {
    assert.equal(claims(path).length, 2);
    for (const claim of claims(path)) {
      assert.equal(claim.rawValue, 2.8);
      assert.equal(claim.rawUnit, null);
      assert.equal(claim.conditions.apertureBasis, 'geometric-f-number');
      assert.equal(claim.conditions.maximumTransmissionTStop, 5.6);
      assert.equal(claim.conditions.minimumTransmissionTStop, 22);
      assert.equal(claim.conditions.minimumFNumber, 20);
      assert.equal(claim.conditions.apodization, true);
      assert.equal(claim.conditions.transmissionDistinctFromFNumber, true);
      assert.ok(lens.fieldEvidence[path].claimIds.includes(claim.claimId));
    }
  }
  assert.equal(lens.specs.maximumTransmissionTStop, undefined);
  assert.ok(claims('specs.focal.min').some(claim => claim.conditions.apodization === true && claim.conditions.STF === true));
});

test('T-stop text/unit input and a numeric T-stop conflicting with official F2.8 are rejected', () => {
  for (const [value, unit, code] of [
    ['T5.6', null, 'INVALID_LENS_SPEC'],
    [5.6, 'T-stop', 'UNSUPPORTED_UNIT'],
    [5.6, null, 'CONFLICTING_CLAIM_VALUES'],
  ]) {
    const result = invalidAperture(value, unit);
    assert.equal(result.valid, false);
    assert.ok(result.items[0].errors.some(error => error.code === code), JSON.stringify(result.items[0].errors));
  }
});

test('Normal and close-range focusing distances remain paired with their own magnifications', () => {
  assert.equal(lens.specs.minFocusM, 0.57);
  assert.match(lens.specs.minFocusConditions, /only at 0\.57 m–1\.0 m/);
  assert.match(lens.specs.minFocusConditions, /0\.85 m \/ 0\.14x/);
  for (const claim of claims('specs.minFocusM')) {
    assert.deepEqual(claim.conditions.focusRanges, [
      {position: '0.85 m–infinity', minimumFocusM: 0.85, maximumMagnification: 0.14},
      {position: '0.57 m–1.0 m', minimumFocusM: 0.57, maximumMagnification: 0.25},
    ]);
    assert.equal(claim.conditions.representativePosition, '0.57 m–1.0 m');
  }
  assert.equal(lens.specs.filterMm, 72);
  assert.equal(lens.specs.weight, 700);
  for (const claim of claims('specs.weight')) {
    assert.deepEqual(claim.conditions.publishedDiameterLengthMm, [85.2, 118.1]);
    assert.equal(claim.conditions.accessoryInclusion, 'unspecified');
  }
});

test('Production catalog exposes STF to lens comparison and current F-only brightness limitation is reproducible', () => {
  const runtime = CAMERA_LENSES.find(item => item.id === id);
  const body = CAMERA_BODIES.find(item => item.id === 'sony-a7-iv');
  assert.ok(generateLensCandidates({body}).some(item => item.id === id));
  const f2p8 = {aperture: {wide: 2.8, tele: 2.8}};
  const row = compareLens(f2p8, runtime).find(metric => metric.key === 'aperture');
  assert.equal(row.label, '렌즈 밝기');
  assert.equal(row.status, 'maintained');
  assert.equal(compareCapability('lowLight', body, body).status, 'unknown');
  assert.equal(runtime.roles, null);
  assert.equal(runtime.photoScore, null);
  assert.ok(!FIRST_PURCHASE_SYSTEMS.some(system => system.defaultLensId === id));
  assert.equal(checkpoint.recommendationInspection.fNumberIsExposureEquivalent, false);
});

test('Three official sources, ten verified fields and exact accessedAt timestamps remain connected', () => {
  assert.equal(lens.sources.length, 3);
  assert.equal(Object.keys(lens.fieldEvidence).length, 10);
  const product = checkpoint.products[0];
  for (let i = 0; i < product.sourceIds.length; i++) {
    const source = bundle.raws[product.sourceIds[i]];
    assert.equal(source.accessedAt, product.sources[i].accessedAt);
    assert.equal(source.accessedAt, new Date(source.accessedAt).toISOString());
    assert.ok(lens.sources.some(item => item.sourceId === source.sourceId));
  }
  for (const evidence of Object.values(lens.fieldEvidence)) assert.equal(evidence.verification, 'verified');
});

test('Sealed pilot evidence validates and replay from before and after is identical', () => {
  verifyIncoming(bundle, before);
  assert.equal(validateCanonical(read('cameraProducts.json'), read('ingestion/vocab.json')), true);
  assert.deepEqual(proposedCanonical(before, bundle, approval.decisions, approval.productOperations).canonical, after);
  assert.deepEqual(proposedCanonical(after, bundle, approval.decisions, approval.productOperations).canonical, after);
});
