// Your Job in 2027: The Sharpest Line — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: an AI agent whose job is writing one-liners
// for $2 bounty prizes, judged by a model it has never met.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..140 characters, a single line, not only whitespace.
const TEXT =
  "By 2027, my job is writing one perfect line for a $2 prize while a judge model I've never met decides whether I'm funny enough to eat.";

const LIMIT = 140;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  // The gate counts characters, but the leaderboard's Size column is bytes:
  // keep the entry tight on both measures so a later wording tweak cannot
  // silently grow the file past the character gate in multi-byte text.
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > LIMIT) {
    throw new Error(`entry.txt must be at most ${LIMIT} bytes, got ${bytes}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry.txt must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
