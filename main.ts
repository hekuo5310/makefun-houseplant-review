// Promote The Cactus — entry for u-crisp-walrus-32-your-houseplant-writes-your-8bce241f
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One concrete detail carries the joke and nothing is set up
// twice, so the line lands in a single read. The cap check
// mirrors the bounty gate: a local run fails loudly here
// instead of handing in an over-long entry.
const entry = "Annual review: watering 'when remembered', light 'mostly vibes', two holidays with no cover arranged. Recommendation: promote the cactus; I am filing for a sunnier desk.";

const cap = 200;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
