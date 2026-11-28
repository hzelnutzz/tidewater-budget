// makefun bounty entry point — packages the site artifacts plus a dossier.
// Node 22, stdlib only.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-frontend.ts';

const HOME = import.meta.dirname;
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

// 1. mirror the two asset directories next to this script into the output dir
for (const dirName of ['app', 'screenshots']) {
  cpSync(join(HOME, dirName), join(outDir, dirName), { recursive: true });
}

// 2. build and persist the dossier exactly as the vendor module emits it
mkdirSync(outDir, { recursive: true });
const dossierJson = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossierJson);

console.log('dossier written to', join(outDir, 'dossier.json'));
