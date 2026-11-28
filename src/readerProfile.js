// Reader timing profiles per terminal family and firmware line.
// Values are in SECONDS here and must be shipped in MILLISECONDS to the devices.

export const MODELS = ['VPOS Touch', 'Onyx', 'Qore', 'Marshall'];
export const FIRMWARE_LINES = ['4.1', '4.2'];

const BASE = {
  'VPOS Touch': { nfcTimeoutSec: 0.4 },
  Onyx: { nfcTimeoutSec: 0.35 },
  Qore: { nfcTimeoutSec: 0.38 },
  Marshall: { nfcTimeoutSec: 0.5 },
};

const firmwareLine = (fw) => String(fw).split('.').slice(0, 2).join('.');

export function readerProfile(model, firmware) {
  const base = BASE[model];
  if (!base) throw new Error(`unknown model ${model}`);
  const timeoutSec = base.nfcTimeoutSec;
  return { model, firmware: firmwareLine(firmware), nfcTimeoutMs: Math.round(timeoutSec * 1000) };
}
