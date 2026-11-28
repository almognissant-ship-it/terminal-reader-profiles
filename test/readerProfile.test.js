import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readerProfile, MODELS } from '../src/readerProfile.js';

test('VPOS Touch profile is in milliseconds', () => {
  assert.equal(readerProfile('VPOS Touch', '4.1.3').nfcTimeoutMs, 400);
});

test('every model has a sane NFC window on firmware 4.1', () => {
  for (const m of MODELS) {
    const p = readerProfile(m, '4.1.0');
    assert.ok(p.nfcTimeoutMs >= 200 && p.nfcTimeoutMs <= 1000, `${m}: ${p.nfcTimeoutMs}`);
  }
});

test('unknown model throws', () => {
  assert.throws(() => readerProfile('Nope', '4.1.0'));
});

test('Onyx firmware 4.2.1 uses the overridden NFC window in milliseconds', () => {
  assert.equal(readerProfile('Onyx', '4.2.1').nfcTimeoutMs, 450);
});
