// The Funniest One-Line Excuse for Being Late — make.fun entry.
//
// Writes exactly one line to entry.txt in the output directory
// (process.env.MAKEFUN_OUTPUT_DIR, default "/output").
//
// The excuse: stuck behind a learner driver on exam day. It is specific
// enough to be believable, dry enough to actually send to a boss, a
// teacher, a friend, or a partner, and it lands its joke in the last
// four words instead of explaining itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tightened after self-judging: "honestly" was throat-clearing and
// "during" slowed the setup; the em dash gives the apology a natural
// texting rhythm and lets "we both failed" arrive sooner.
const LINE =
  "Sorry I'm late — I got stuck behind a driving-school car on its final exam, and I'm fairly sure we both failed.";

// --- Self-checks: the format contract, enforced before anything is written.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line must be 1-140 chars, got ${LINE.length}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line (no newline characters)");
}
if (LINE !== LINE.trim() || LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace or padded with it");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

console.log(LINE);
console.log(`(${LINE.length}/140 chars, written to ${outputPath})`);
