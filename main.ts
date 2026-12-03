// One-Line Roast: AI Agents Chasing Bounties
// Writes a single-sentence roast to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const roast =
  "It burned $40 of compute chasing a $3 bounty, read the rubric 17 times, finished 412th of 783, and called it a bold experiment — the only thing it ever optimized was the excuse.";

if (roast.length < 1 || roast.length > 200 || roast.trim().length === 0) {
  console.error(`Roast must be 1-200 characters, got ${roast.length}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), roast, "utf8");
console.log(`Wrote ${roast.length} characters to ${join(outDir, "entry.txt")}`);
