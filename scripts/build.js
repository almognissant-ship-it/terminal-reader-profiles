import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export async function buildProfiles(root) {
  const { readerProfile, MODELS, FIRMWARE_LINES } = await import(pathToFileURL(path.join(root, 'src', 'readerProfile.js')).href + `?t=${Date.now()}`);
  const out = {};
  for (const m of MODELS) {
    out[m] = {};
    for (const fw of FIRMWARE_LINES) out[m][fw] = { nfcTimeoutMs: readerProfile(m, `${fw}.0`).nfcTimeoutMs };
  }
  fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(root, 'dist', 'profiles.json'), JSON.stringify(out, null, 2) + '\n');
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await buildProfiles(process.cwd());
  console.log('dist/profiles.json written');
}
