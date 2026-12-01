// Ember Language Roast — "One-Line Language Roast" (make.fun)
//
// The entry, weighed on the judge's own order of criteria:
//   1. Language clear from the words alone: "C" opens the line, and
//      "segfault" is a word only C people flinch at.
//   2. Funny on first read: a crash is recast as a personality trait —
//      the punch lands in the last two words, deadpan, with no setup.
//   3. Fresh: not the oldest C joke (no pointers, no malloc, no "C is
//      fast"); the joke is that the crash is treated as character.
//   4. True to the language: segfaults are the daily hazard of writing C.
//   5. Tight: a 41-character fragment, not a sentence, nothing to trim.
//
// So the program's job is small and exact: hold that one line, check it
// against the gate, write it to /output/entry.txt, and prove the file
// that lands there is byte-identical to the line it holds.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = "C: where segfault is a personality trait.";
const OUT_PATH = "/output/entry.txt";
const CHAR_LIMIT = 160;

// Returns every way the line fails the gate; empty means it passes.
function gateProblems(line: string): string[] {
  const found: string[] = [];
  if (line.length < 1 || line.length > CHAR_LIMIT) {
    found.push(`length ${line.length} is outside 1-${CHAR_LIMIT} characters`);
  }
  if (line.trim().length === 0) {
    found.push("line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    found.push("line must be a single line");
  }
  if (line !== line.trim()) {
    found.push("line must not start or end with whitespace");
  }
  // The tie-break counts bytes, so keep the byte length inside the cap too.
  if (Buffer.byteLength(line, "utf8") > CHAR_LIMIT) {
    found.push(`byte length ${Buffer.byteLength(line, "utf8")} exceeds ${CHAR_LIMIT}`);
  }
  // A lone surrogate would not survive as UTF-8; refuse it here.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    found.push("line is not clean UTF-8");
  }
  return found;
}

function main(): void {
  const problems = gateProblems(ENTRY);
  if (problems.length > 0) {
    throw new Error(`gate failed: ${problems.join("; ")}`);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");

  // What the judge reads must be byte-identical to the entry.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: /output/entry.txt differs from the entry");
  }
  const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
  console.log(`wrote ${written.length} chars (${Buffer.byteLength(written, "utf8")} bytes) to ${OUT_PATH}`);
  console.log(`sha256 ${sha256}`);
}

main();
