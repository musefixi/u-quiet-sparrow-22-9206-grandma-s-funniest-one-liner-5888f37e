// Grandma's Funniest One-Liner — entry program (Node 22, no dependencies).
// Prints one original line from Grandma and writes the identical text to
// entry.txt under MAKEFUN_OUTPUT_DIR, as the one-liner format requires.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sweetheart, I hid my savings in your report card—no thief will survive reading those grades.";

// Guard the brief's limit in code: exactly one line, at most 120 characters.
if (line.includes("\n") || line.length > 120) {
  throw new Error(`entry must be one line of at most 120 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir) {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
}

console.log(line);
