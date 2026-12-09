// The Funniest Lazy One-Liner — entry generator.
// Writes one lazy one-liner (<=200 chars) to MAKEFUN_OUTPUT_DIR/entry.txt.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;
const MIN_CHARS = 1;

const JOKE =
  "My fitness app asked if I was still alive. I tapped 'Remind me later' 14 times. It sent flowers.";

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
