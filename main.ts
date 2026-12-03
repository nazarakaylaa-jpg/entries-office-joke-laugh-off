// One-Line Office Joke Laugh-Off — make.fun entry.
//
// Writes a single original one-line joke about office life to
// /output/entry.txt. The gate requires UTF-8 text of 1-200 characters,
// not only whitespace, on a single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE =
  "My manager said his door is always open, so I walked in and found him hiding under his desk from his own manager.";

const OUTPUT_PATH = "/output/entry.txt";

function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  validateEntry(JOKE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, JOKE, "utf8");

  // Read back and verify what actually landed on disk, byte for byte.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== JOKE) {
    throw new Error(
      `read-back mismatch: disk holds ${JSON.stringify(written)}, expected ${JSON.stringify(JOKE)}`,
    );
  }
  validateEntry(written);
  console.log(
    `Wrote ${OUTPUT_PATH}: ${[...written].length} characters, 1 line.`,
  );
  console.log(written);
}

main();
