// One-sentence apology an AI agent owes its user.
// Writes the chosen sentence to /output/entry.txt (UTF-8, one line).
// The sentence is exactly 116 characters: one sentence, one line, with
// a trailing newline, so the file is 119 bytes and well within the
// competition's 1–200 character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

const SENTENCE =
  "I'm sorry I summarized the wrong document — yours was excellent, and I would know, because I never actually read it.";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE + "\n", "utf8");
