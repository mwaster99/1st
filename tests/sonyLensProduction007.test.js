import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {proposedCanonical, validateCanonical, verifyIncoming} from '../scripts/objective/merge.mjs';
import {combineStagingFragments, createSourceId, digestValue, normalizeRawDocument, validateStagingBatch} from '../scripts/objective/rules.mjs';

const read = path => JSON.parse(readFileSync(new URL('../src/data/' + path, import.meta.url)));
const checkpoint = read('ingestion/sony-e-lenses-production-007.json');
const transaction = 'ingestion/transactions/production-sony-e-lenses-007/';
const before = read(transaction + 'before.json');
const after = read(transaction + 'after.json');
const {bundle, approval} = read(transaction + 'evidence.json');
const lens = code => after.lenses.find(product => product.model === code);
const staging = code => bundle.stagings.find(item => item.manufacturerModelCode === code);
const claims = (code, path) => staging(code).claims.filter(claim => claim.path === path);
const codes = ['SEL100400MC', 'SEL100M28GM', 'SEL300F28GM', 'SELC1635G', 'SEL600F40GM', 'SEL400F28GM', 'SEL30M35', 'SEL50M28', 'SEL400F45GM', 'SEL600F63GM'];

test('Batch 007 adds only the authorized ten special lenses and preserves every existing product', () => {
  assert.deepEqual(checkpoint.selection.codes, codes);
  assert.deepEqual(after.bodies, before.bodies);
  assert.equal(after.lenses.length, before.lenses.length + 10);
  for (const old of before.lenses) assert.deepEqual(after.lenses.find(item => item.id === old.id), old);
  for (const code of codes) assert.equal(after.lenses.filter(item => item.model === code).length, 1);
  assert.equal(lens('SEL100F28GM'), undefined);
  assert.notEqual(lens('SEL100400MC').id, lens('SEL100400GM').id);
  assert.notEqual(lens('SEL100400MC').id, lens('SEL100400').id);
  assert.ok(approval.productOperations.every(operation => !operation.modelNullFill));
});

test('Macro magnification, typo and working distance remain source-qualified and separate from focal length', () => {
  assert.deepEqual(lens('SEL100M28GM').specs.focal, {min: 100, max: 100});
  const macro = claims('SEL100M28GM', 'specs.minFocusM');
  assert.ok(macro.some(claim => claim.conditions.publishedMaximumMagnificationText === '1.4k' && claim.conditions.malformedMagnificationNotParsed));
  const verified = macro.filter(claim => claim.conditions.nativeMaximumMagnification === 1.4);
  assert.ok(verified.some(claim => staging('SEL100M28GM').sources.find(source => source.sourceId === claim.sourceId).region === 'US'));
  assert.ok(verified.some(claim => staging('SEL100M28GM').sources.find(source => source.sourceId === claim.sourceId).region === 'AP'));
  assert.ok(macro.some(claim => claim.conditions.withSEL20TCMaximumMagnification === 2.8));
  assert.equal(lens('SEL100M28GM').specs.maximumMagnification, undefined);
  assert.equal(lens('SEL30M35').specs.minFocusM, 0.095);
  assert.ok(claims('SEL30M35', 'specs.minFocusM').some(claim => claim.conditions.minimumWorkingDistanceM === 0.024));
  for (const code of ['SEL30M35', 'SEL50M28']) {
    assert.ok(claims(code, 'specs.minFocusM').some(claim => claim.conditions.nativeMaximumMagnification === 1));
  }
});

test('Cinema F-number and transmission are separate while rear and mechanical filter diameters stay out of front leaf', () => {
  assert.deepEqual(lens('SELC1635G').specs.aperture, {wide: 2.8, tele: 2.8});
  for (const path of ['specs.aperture.wide', 'specs.aperture.tele']) {
    const [claim] = claims('SELC1635G', path);
    assert.equal(claim.conditions.maximumTransmissionTStop, 3.1);
    assert.equal(claim.conditions.minimumTransmissionTStop, 25);
    assert.equal(claim.conditions.minimumFNumber, 22);
    assert.equal(claim.rawUnit, null);
  }
  assert.equal(lens('SEL100400MC').specs.filterMm, 95);
  assert.ok(claims('SEL100400MC', 'specs.filterMm').some(claim => claim.conditions.dropInFilterDiameterMm === 40.5));
  for (const code of ['SEL300F28GM', 'SEL600F40GM', 'SEL400F28GM', 'SELC1635G']) assert.equal(lens(code).specs.filterMm, null);
  assert.ok(claims('SELC1635G', 'specs.focal.min').some(claim => claim.conditions.frontMechanicalDiameterMm === 114 && claim.conditions.filterThreadUnconfirmed));
});

test('Unresolved official 2895/2897 gram conflict stays documentary and tripod bases are preserved', () => {
  const weights = claims('SEL400F28GM', 'specs.weight');
  assert.ok(weights.every(claim => claim.value === null));
  assert.equal(lens('SEL400F28GM').specs.weight, null);
  assert.equal(lens('SEL400F28GM').fieldEvidence['specs.weight'], undefined);
  assert.deepEqual(weights[0].conditions.documentaryWeights.map(item => item.observedGrams).sort(), [2895, 2895, 2897]);
  assert.ok(weights.some(claim => claim.conditions.sourcePublicationDate === '2018-09-05'));
  assert.ok(claims('SEL100400MC', 'specs.weight').some(claim => claim.conditions.tripodMountBasis === 'includes tripod foot'));
  assert.ok(claims('SEL300F28GM', 'specs.weight').some(claim => /excludes tripod mount/.test(claim.conditions.tripodMountBasis)));
  assert.ok(claims('SEL600F40GM', 'specs.weight').some(claim => /includes tripod mount/.test(claim.conditions.tripodMountBasis)));
  for (const code of ['SEL400F45GM', 'SEL600F63GM']) assert.ok(claims(code, 'specs.weight').some(claim => /excludes detachable tripod foot/.test(claim.conditions.tripodMountBasis)));
});

test('Promoting conflicting official mass observations as numbers is rejected before approval', () => {
  const stage = staging('SEL400F28GM');
  const rawDocuments = new Map();
  const fragments = stage.sources.map(source => {
    const raw = structuredClone(bundle.raws[source.sourceId]);
    for (const observation of raw.items[0].observations.filter(item => item.path === 'specs.weight')) {
      observation.rawValue = observation.conditions.sourceObservedGrams ?? 2895;
      observation.rawUnit = 'g';
      raw.evidenceExcerpt[observation.evidenceRef].value = observation.rawValue;
      raw.evidenceExcerpt[observation.evidenceRef].unit = 'g';
    }
    raw.contentDigest = digestValue(raw.evidenceExcerpt);
    raw.sourceId = createSourceId(raw);
    rawDocuments.set(raw.sourceId, raw);
    return normalizeRawDocument(raw, {batchId: stage.batchId, vocab: bundle.vocab, identityMap: bundle.identityMap})[0];
  });
  const result = validateStagingBatch([combineStagingFragments(fragments)], {canonical: before, vocab: bundle.vocab, rawDocuments});
  assert.equal(result.valid, false);
  assert.ok(result.items[0].errors.some(error => error.code === 'CONFLICTING_CLAIM_VALUES'));
});

test('APS-C coverage, native focal ranges, source counts and exact UTC timestamps survive the transaction', () => {
  assert.equal(lens('SEL30M35').specs.formatCoverage, 'APS-C');
  assert.equal(lens('SEL30M35').mount, 'Sony E');
  assert.equal(lens('SEL30M35').specs.stabilization, false);
  let evidenceCount = 0;
  for (const product of checkpoint.products) {
    const saved = lens(product.manufacturerModelCode);
    assert.deepEqual(saved.specs.focal, product.focal);
    assert.equal(saved.specs.formatCoverage, product.formatCoverage);
    assert.equal(saved.sources.length, product.sourceIds.length);
    evidenceCount += Object.keys(saved.fieldEvidence).length;
    for (let i = 0; i < product.sourceIds.length; i++) {
      const source = bundle.raws[product.sourceIds[i]];
      assert.equal(source.accessedAt, product.sources[i].accessedAt);
      assert.equal(new Date(source.accessedAt).toISOString(), source.accessedAt);
    }
  }
  assert.equal(evidenceCount, 95);
  const bodyCondition = claims('SEL600F63GM', 'specs.focal.min').find(claim => claim.conditions.bodySpecific);
  assert.match(bodyCondition.conditions.officialRestrictions, /ILCE-9/);
  assert.match(bodyCondition.conditions.officialRestrictions, /5\.00/);
});

test('Sealed Batch 007 validates and deterministic replay yields identical canonical data', () => {
  verifyIncoming(bundle, before);
  assert.equal(validateCanonical(read('cameraProducts.json'), read('ingestion/vocab.json')), true);
  assert.deepEqual(proposedCanonical(before, bundle, approval.decisions, approval.productOperations).canonical, after);
  assert.deepEqual(proposedCanonical(after, bundle, approval.decisions, approval.productOperations).canonical, after);
});
