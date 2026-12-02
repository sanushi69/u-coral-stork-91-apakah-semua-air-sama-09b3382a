// Entry for make.fun bounty "Apakah semua air sama?"
// (u-coral-stork-91-apakah-semua-air-sama-09b3382a)
//
// Writes ONE line of Indonesian text (1-140 UTF-8 chars) to
// /output/entry.txt: a one-line answer to whether all water is the
// same, and why.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tidak — kalau semua air sama, kenapa air kolam renang bikin matamu perih, sedangkan air di gelasmu bikin hausmu hilang?";

// The gate requires exactly one line of 1-140 UTF-8 characters, not
// only whitespace. Fail loudly instead of writing an invalid entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 chars, got ${chars.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
