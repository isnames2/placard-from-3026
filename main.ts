// Placard from 3026 — a single deadpan museum wall card for a 2026 household object.
// Writes one sentence to /output/entry.txt (1-280 chars, single sentence).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Television remote control, 2026: a plastic slab bearing forty-seven buttons, ' +
  'four of which the household used, blamed for every lost channel and recovered, ' +
  'as a rule, from between the sofa cushions.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
