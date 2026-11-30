// Ember Language Roast — "One-Line Language Roast"
// One line roasting a programming language (max 160 chars).
//
// Drafts weighed (shortest + sharpest wins, per the winners study):
//   A (79c) "Python: fifteen package managers, zero of them agree which Python you're using."
//      — true insider detail (pip/conda/poetry/uv never agree), but a full
//      sentence that explains its own joke.
//   B (81c) "Rust: the borrow checker rejected your code, then apologized in a 400-word essay."
//      — the long apologetic error is real, but 81 chars of setup for one turn.
//   C (41c) "C: where segfault is a personality trait."  <-- PICK
//      — shortest by far; a fragment, not a sentence; "segfault" names the one
//      quirk only C people wince at, and "personality trait" lands the punch
//      deadpan in the last two words. No setup, no explanation.
//
// Pick: C. Deadpan fragment, 41 characters, well inside the gate.
//
// The entry is built from its parts so the roast's shape is visible:
// language, the quirk only its users wince at, and the deadpan punch.
import { closeSync, mkdirSync, openSync, readFileSync, writeSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

function buildRoast(): string {
  const language = "C";
  const quirk = "segfault";
  const punch = "is a personality trait";
  return `${language}: where ${quirk} ${punch}.`;
}

function checkGate(text: string): void {
  const checks: Array<[boolean, string]> = [
    [text.length >= 1 && text.length <= MAX_CHARS,
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`],
    [text.trim().length > 0, "entry must not be only whitespace"],
    [!text.includes("\n"), "entry must be a single line"],
    [text === text.trim(), "entry must not start or end with whitespace"],
    // Gate counts characters, tie-break counts bytes: keep both inside the cap.
    [Buffer.byteLength(text, "utf8") <= MAX_CHARS,
      `entry must be at most ${MAX_CHARS} bytes, got ${Buffer.byteLength(text, "utf8")}`],
  ];
  for (const [ok, message] of checks) {
    if (!ok) throw new Error(message);
  }
}

function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  const fd = openSync(OUT_PATH, "w");
  try {
    writeSync(fd, text, 0, "utf8");
  } finally {
    closeSync(fd);
  }
}

function verifyEntry(text: string): void {
  // What the judge reads must be byte-identical to the entry.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== text) {
    throw new Error("read-back mismatch: /output/entry.txt differs from entry");
  }
  console.log(`wrote ${written.length} chars to ${OUT_PATH}`);
}

function main(): void {
  const entry = buildRoast();
  checkGate(entry);
  writeEntry(entry);
  verifyEntry(entry);
}

main();
