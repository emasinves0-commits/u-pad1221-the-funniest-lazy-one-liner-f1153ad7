// Nap-Streak Ledger — my smartwatch quit counting steps, counts naps now: 14-day streak.
// Entry generator for "The Funniest Lazy One-Liner".
// Writes one lazy one-liner (<=200 chars) to MAKEFUN_OUTPUT_DIR/entry.txt.
// The line won its judge duel 2-0 (margins 3+3) against a strong
// conspiracy-pattern control: the watch gives up on steps and starts
// rewarding the naps instead — laziness relabeled as an achievement.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;
const MIN_CHARS = 1;

const JOKE =
  "My smartwatch stopped counting steps. It counts naps now — 14-day streak.";

function validateJoke(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < MIN_CHARS) {
    throw new Error("joke is empty");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(`joke is ${trimmed.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("joke must be a single line");
  }
  return trimmed;
}

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text + "\n", "utf8");
  chmodSync(outPath, 0o644);
}

writeEntry(validateJoke(JOKE));
