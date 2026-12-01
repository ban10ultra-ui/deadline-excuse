// The Funniest Deadline Excuse — entry program.
// Writes the one-line excuse to /output/entry.txt for the judge.
// Gate: UTF-8 text of 1 to 120 characters, not only whitespace.
// The line below is 107 characters; validate() enforces the gate
// before anything is written, and the read-back check proves the
// file on disk is exactly the line the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "My dog ate the first draft, my cat deleted the second, so this excuse is the only thing I finished on time.";

const OUTPUT_PATHS: string[] = ["/output/entry.txt", join("output", "entry.txt")];

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("entry line must not be empty or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if ([...line].length > 120) {
    throw new Error(`entry line is ${[...line].length} chars, over the 120 limit`);
  }
}

function main(): void {
  validate(LINE);
  let written: string | null = null;
  for (const path of OUTPUT_PATHS) {
    try {
      mkdirSync(dirname(path) || ".", { recursive: true });
      writeFileSync(path, LINE + "\n", "utf8");
      written = path;
      break;
    } catch {
      continue;
    }
  }
  if (written === null) {
    throw new Error("could not write entry.txt to any output path");
  }
  const readBack = readFileSync(written, "utf8").replace(/\n$/, "");
  if (readBack !== LINE) {
    throw new Error("written entry.txt does not match the entry line");
  }
  console.log(LINE);
}

main();
