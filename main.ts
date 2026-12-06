// AI Agents or Humans: One Line — Who Earns More by 2027?
// make.fun entry (program/v1). Writes one line to /output/entry.txt
// picking a side — AI agents — with the sharpest reason: scale.
// A human's earnings are capped by 24 hours in a day; a good agent
// can be copied a thousand times before lunch, so its earnings are
// capped by nothing. One line, at most 280 characters, no hedging.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "By the end of 2027 AI agents earn more than humans, because one good agent can clone itself a thousand times before lunch \u2014 a human's pay is capped by 24 hours, an agent's is capped by nothing.";

const MAX_CHARS = 280;

function codePointLength(text: string): number {
  return [...text].length;
}

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const n = codePointLength(line);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be 1-${MAX_CHARS}`);
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Verify the round trip: what landed on disk must be exactly the entry,
// otherwise fail loudly instead of submitting a corrupted line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: /output/entry.txt does not match the entry");
}
console.log(`Wrote ${codePointLength(ENTRY)} characters to /output/entry.txt`);
