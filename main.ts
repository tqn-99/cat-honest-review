// cat-honest-review — main.ts
// One-line entry for make.fun: "One Line Only: Your Cat's Honest Review of You".
// The program writes exactly one line of text (<= 120 characters) to
// /output/entry.txt and nothing else. Deterministic: same bytes every run.
//
// Run with Node 22.18+ (TypeScript is stripped natively):
//   node main.ts
// The grader runs it twice and requires byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: a cat's honest review of its human, in the cat's own voice.
// Beats covered: food service, closed doors, laptop-as-bed, 3am zoomies ban.
// One concrete feline detail (the laptop bed, the 3am zoomies) does the work;
// the twist lands on the final clause.
const ENTRY =
  "Food: 4 stars. Doors: always closed. Laptop bed: warm. " +
  "The 3am zoomies ban is a violation of my rights.";

const MAX_CHARS = 120;

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
    throw new Error("entry must be a single non-padded line");
  }

  // The grader hands the program /output as its writable directory.
  // Fall back to a local ./output when run outside the sandbox.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, ENTRY, "utf8");
}

main();
