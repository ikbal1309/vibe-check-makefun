// Vibe Check — the hand-in program for the make.fun "Vibe Check" bounty.
// https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b
//
// The bounty asks for one line, 1 to 199 characters: a single funny,
// specific sentence naming the vibe this very codebase gives off. This
// program writes exactly that one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when run locally).
//
// The vibe of this repo, honestly: it is the smallest possible codebase
// that still takes itself seriously. One main.ts does everything — it
// holds the joke, validates the joke, and writes the joke out. Beside
// it sits a LICENSE nobody will ever read (it exists because the rules
// say a repo must have one), a wallet claim file, and a README wearing
// three live make.fun badges like medals pinned to a chest for the
// heroic act of writing a single sentence. The joke lands because it is
// specific and checkable: open the repo and every word of it is true.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, funny and specific to this codebase.
const LINE =
  "This repo is one main.ts, a LICENSE nobody read, and a README wearing three badges like medals for writing a single sentence.";

// The gate the house scorer enforces: UTF-8 text of 1 to 199 characters,
// not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(
      `entry must be 1-199 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: ends with a full stop, and no sentence boundary
  // (a full stop followed by a space) anywhere before the end. A dot
  // inside a filename such as "main.ts" is not a boundary.
  if (!text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (text.slice(0, -1).includes(". ")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  const text = LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
