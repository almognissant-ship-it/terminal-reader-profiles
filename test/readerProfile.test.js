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

test('Onyx firmware 4.2.1 uses the longer NFC window in milliseconds', () => {
  assert.equal(readerProfile('Onyx', '4.2.1').nfcTimeoutMs, 450);
});

test('shipped profiles match reader profiles for each firmware line', async () => {
  const { readFile } = await import('node:fs/promises');
  const { FIRMWARE_LINES } = await import('../src/readerProfile.js');
  const shipped = JSON.parse(await readFile(new URL('../dist/profiles.json', import.meta.url), 'utf8'));
  for (const model of MODELS) {
    for (const firmware of FIRMWARE_LINES) {
      assert.equal(shipped[model][firmware].nfcTimeoutMs,
        readerProfile(model, `${firmware}.1`).nfcTimeoutMs, `${model} ${firmware}`);
    }
  }
});
