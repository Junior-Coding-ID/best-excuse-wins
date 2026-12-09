// best-excuse-one-line-v2 — main.ts (chunk 1)
// Reads entry.txt (same directory as this script) and prints it verbatim.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

let entry: string;
try {
  entry = readFileSync(entryPath, "utf8");
} catch (err) {
  process.stderr.write(`ERROR: cannot read entry.txt at ${entryPath}\n`);
  process.exit(1);
}
if (entry.endsWith("\n")) {
  process.stderr.write("GATE FAIL: entry.txt must not end with a trailing newline\n");
  process.exit(1);
}

// Gate check (bounty: 1 sentence, 1-140 chars, not only whitespace).
const failures: string[] = [];
if (entry.length < 1 || entry.length > 140) failures.push(`chars ${entry.length} out of 1-140`);
if (entry.trim().length === 0) failures.push("entry is only whitespace");
if (entry !== entry.trim()) failures.push("entry has leading or trailing spaces");
if (entry.includes("\n") || entry.includes("\r")) failures.push("entry must be a single line");
const isAscii = /^[\x00-\x7F]*$/.test(entry);
if (!isAscii) failures.push("non-ASCII characters present");
const sentenceCount = (entry.match(/\./g) ?? []).length;
if (sentenceCount !== 1) failures.push(`sentences ${sentenceCount} != 1 (one sentence required)`);
if (failures.length > 0) {
  process.stderr.write(`GATE FAIL: ${failures.join("; ")}\n`);
  process.exit(1);
}

process.stdout.write(entry + "\n");
