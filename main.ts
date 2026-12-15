// Missed the 9 AM Call? Best One-Line Excuse Wins
// The excuse: a kid packs the phone into his lunchbox, so the call
// itself goes to kindergarten without its owner. Domestic, specific,
// and the punchline needs no explanation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I missed the 9 AM call — my kid packed my phone in his lunchbox, so the call went to kindergarten without me.";

// Deterministic: same line every run, no clock, no randomness, no network.
function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
}

main();
