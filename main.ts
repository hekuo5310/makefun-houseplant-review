// Promote The Cactus — entry for u-crisp-walrus-32-your-houseplant-writes-your-8bce241f
//
// The brief: your houseplant writes your annual review. The
// comedy is in the bureaucratic register — the plant is not
// wilting theatrically, it is filing paperwork. So the line
// reads like a real review: three documented failures
// (watering, light, holiday cover), each quoted in the
// owner's own vague words, then a formal recommendation
// that demotes the owner in favour of the cactus, the one
// colleague who thrives on neglect.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One literal, exactly as submitted. The single quotes inside
// are the plant quoting its manager's excuses back at them,
// which is why the string itself uses double quotes.
const entry = "Annual review: watering 'when remembered', light 'mostly vibes', two holidays with no cover arranged. Recommendation: promote the cactus; I am filing for a sunnier desk.";

// Mirror the bounty gate locally so an over-long edit fails
// here with a clear message instead of being handed in
// ineligible. Spreading counts Unicode code points.
const cap = 200;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// The grader reads /output; MAKEFUN_OUTPUT_DIR redirects the
// same write for local inspection. Recursive mkdir keeps
// repeat runs idempotent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
