// refactor-commit-line — one-line commit message entry for make.fun.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt and verifies it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a deadpan one-line commit message for a "small refactor"
// that somehow touched 214 files.
const LINE =
  "refactor: tiny tidy-up, just 214 files, revert if anyone notices";

// --- Validate the line before writing anything ---
// Gate: 1..140 chars total; we keep the line itself at most 139 so that
// line + trailing newline stays within the 140-char cap.
if (LINE.length < 1 || LINE.length > 139) {
  throw new Error(`LINE must be 1..139 chars, got ${LINE.length}`);
}
// Must be a single line: no newlines or carriage returns.
if (/[\r\n]/.test(LINE)) {
  throw new Error("LINE must be a single line (no CR/LF)");
}
// No leading/trailing whitespace and no double spaces — every word earns
// its place, and the file must not be only whitespace.
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not have leading/trailing whitespace");
}
if (/  /.test(LINE)) {
  throw new Error("LINE must not contain double spaces");
}
// The joke only lands if the scale is in the line: the commit message
// must name the 214 files the "small refactor" touched.
if (!LINE.includes("214")) {
  throw new Error('LINE must name the 214 files the refactor touched');
}

// --- Resolve the output dir (required) ---
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// --- Write LINE + "\n" and verify byte-for-byte ---
// The trailing newline is part of the gate's 140-char budget: 139 + 1 = 140.
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
const expected = LINE + "\n";
writeFileSync(outPath, expected, "utf8");

// Read it back and compare exactly, so a partial write can't slip through.
const actual = readFileSync(outPath, "utf8");
if (actual !== expected) {
  throw new Error("entry.txt does not match the expected content");
}

console.log(`wrote ${outPath} (${LINE.length} chars):`);
console.log(LINE);
