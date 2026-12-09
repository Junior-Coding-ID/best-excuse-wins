// Gate checks for Best Excuse Wins, from the kit RULES.txt:
// /output/entry.txt must be UTF-8 text of 1-140 characters, not only
// whitespace. The brief also asks for a single sentence. This script
// checks the produced output against the locked entry.txt, byte for byte.
// Run after `node main.ts`: `node test-gate.ts`. Exits 1 on any failure.
import { readFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

const checks: Array<[string, boolean]> = [];
const fail = (name: string, detail: string): never => {
  console.error(`FAIL: ${name} — ${detail}`);
  process.exit(1);
};

const entryRaw = readFileSync(new URL("./entry.txt", import.meta.url));
const outputRaw = readFileSync("/output/entry.txt");

let entry: string;
let output: string;
try {
  entry = new TextDecoder("utf-8", { fatal: true }).decode(entryRaw);
  output = new TextDecoder("utf-8", { fatal: true }).decode(outputRaw);
} catch {
  fail("utf8", "entry.txt or /output/entry.txt is not valid UTF-8");
  throw new Error("unreachable");
}
checks.push(["utf8", true]);

if (output.trim().length === 0) {
  fail("non-blank", "output is empty or only whitespace");
}
checks.push(["non-blank", true]);

if (output.length < MIN_CHARS || output.length > MAX_CHARS) {
  fail("length", `output is ${output.length} chars; gate needs ${MIN_CHARS}-${MAX_CHARS}`);
}
checks.push(["length", true]);

const terminators = output.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !/[.!?]$/.test(output)) {
  fail("one-sentence", `found ${terminators.length} sentence terminators`);
}
checks.push(["one-sentence", true]);

if (!outputRaw.equals(entryRaw)) {
  fail("byte-identical", "output bytes differ from entry.txt");
}
checks.push(["byte-identical", true]);

if (output.endsWith("\n")) {
  fail("no-trailing-newline", "output ends with a newline");
}
checks.push(["no-trailing-newline", true]);

console.log(`gate: ${checks.length}/${checks.length} passed (${output.length} chars, 1 sentence, byte-identical)`);
