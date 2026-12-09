// Best Excuse Wins — line writer.
// Reads the locked excuse from entry.txt, validates it against the
// bounty gate in the kit RULES.txt (UTF-8, 1-140 chars, not only
// whitespace), and writes it byte-for-byte to /output/entry.txt.
// Uses node:fs only. Runs with no arguments: `node main.ts`.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

const sourceUrl = new URL("./entry.txt", import.meta.url);
const outputPath = "/output/entry.txt";

// Read raw bytes and decode strictly: a plain utf8 read would silently
// replace an invalid sequence with U+FFFD, so decode with fatal mode
// and check the round-trip, keeping the gate's UTF-8 requirement honest.
const raw = readFileSync(sourceUrl);
const text = new TextDecoder("utf-8", { fatal: true }).decode(raw);
if (!Buffer.from(text, "utf8").equals(raw)) {
  throw new Error("entry.txt is not valid UTF-8");
}

if (text.trim().length === 0) {
  throw new Error("entry.txt is empty or only whitespace");
}
if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
  throw new Error(
    `entry is ${text.length} chars; gate requires ${MIN_CHARS}-${MAX_CHARS} chars`,
  );
}

// The brief asks for one short line in a single sentence: exactly one
// sentence-terminating mark, at the very end of the text.
const terminators = text.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, text, "utf8");

// Verify the write landed byte-for-byte: read it back and compare.
const written = readFileSync(outputPath, "utf8");
if (written !== text) {
  throw new Error("output differs from entry.txt after write");
}
console.log(`wrote ${text.length} chars to ${outputPath}`);
