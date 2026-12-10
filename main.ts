import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Letter to Your Future Self: One Crypto Lesson — one short letter.
// A letter from the writer to their own future self about one crypto
// lesson: the night they sold their ETH at $1,800 because the group
// chat was screaming sell, then watched it triple from cash. What it
// cost was not money but nerve — and what the writer now does
// differently is nothing at all for a day when the fear is loudest.
// Address, memory, lesson, closing: one short piece, not an essay or
// a list of tips, and a specific moment rather than a stock warning
// about volatility.
const LINE =
  "Dear future me, remember the night you sold your ETH at $1,800 because the group chat was screaming sell — then watched it triple from cash. You did not lose money that night, you lost your nerve. When the fear is loudest, do nothing for a day. Love, the you who learned it the hard way.";

// Entry gate: /output/entry.txt must be UTF-8 text of 1 to 500
// characters, not only white space. This letter is 287 chars.
// Judge brief, most important first: a letter to the writer's own
// future self about a crypto lesson, not an essay or a list of tips;
// clarity of what happened, the lesson, and what changes; originality
// from a specific moment, not a stock warning; emotional impact; and
// the craft of the letter form — address, memory, a closing that lands.
const MIN_CHARS = 1;
const MAX_CHARS = 500;
const CLOSING = "the you who learned it the hard way";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function validate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    fail(`entry is ${line.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line.trim().length === 0) {
    fail("entry must not be blank");
  }
  if (!line.startsWith("Dear future me")) {
    fail("entry must address the writer's future self");
  }
  if (!line.includes("$1,800")) {
    fail("entry must name the specific moment it cost");
  }
  if (!line.includes("do nothing for a day")) {
    fail("entry must say what the writer now does differently");
  }
  if (!line.includes(CLOSING)) {
    fail("entry must close as one short letter, not a fragment");
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    fail("read-back mismatch: entry.txt does not hold the letter");
  }
  console.log(`wrote ${LINE.length} chars to ${target}`);
}

main();
