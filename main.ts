// Entry for make.fun "Sum up 6 December's world news in one image".
// The picture (entry.png, rendered from page.html) is copied to the output directory.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, 'entry.png'));

// Sanity check: PNG signature and 1024x1024 size, reported on stderr only.
const head = readFileSync(source).subarray(0, 24);
const isPng = head.subarray(1, 4).toString('latin1') === 'PNG';
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (!isPng || width > 1024 || height > 1024) console.error(`main.ts: unexpected picture (${isPng ? 'png' : 'not png'} ${width}x${height})`);

// The copy must be byte-identical to the source, since the judge sees exactly these bytes.
if (!readFileSync(source).equals(readFileSync(join(outDir, 'entry.png')))) {
  console.error('main.ts: copied entry.png differs from the source');
  process.exitCode = 1;
}
