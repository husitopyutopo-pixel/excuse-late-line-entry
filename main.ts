// One-line excuse for being late: a fixed original sentence, written
// by this program to /output/entry.txt for the make.fun program/v1 gate.
// Gate: the output file must be UTF-8 text of 1 to 120 characters, not
// only whitespace, and exactly one line with no embedded newline.
// Determinism: the text is a fixed string constant, there is no input,
// no randomness, no network access and no dependency, so every run
// writes byte-identical output to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I was on time until my smart lock forgot my face and I had to prove to my own front door that I live here.";

// Fail loudly instead of writing an output that could never pass the gate.
if (
  LINE.length < 1 ||
  LINE.length > 120 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error("entry line fails the 1-120 character single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
