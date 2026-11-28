import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

// The Moon Finally Answers Back — make.fun bounty
// u-mang-the-moon-finally-answers-back-781a7ec1
//
// Writes one line, the Moon's comeback, to the shared output path.
// Deterministic: the same bytes on every run, no randomness, no network,
// no environment reads, no dependencies.

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 240;

// The entry is assembled from its clauses so the sentence stays readable
// in source while the output is still one exact byte sequence.
const CLAUSES = [
  "I heard every wish.",
  "I granted none of them.",
  "I am the Moon, not customer service.",
];

function assemble(clauses: readonly string[]): string {
  return clauses.join(" ");
}

function gate(line: string): void {
  const checks: Array<[boolean, string]> = [
    [
      line.length >= 1 && line.length <= MAX_CHARS,
      `entry is ${line.length} characters, outside the 1-${MAX_CHARS} range`,
    ],
    [line.trim().length > 0, "entry must not be only whitespace"],
    [
      !line.includes("\n") && !line.includes("\r"),
      "entry must be a single line",
    ],
  ];
  for (const [ok, message] of checks) {
    if (!ok) {
      throw new Error(message);
    }
  }
}

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  const size = statSync(OUTPUT_PATH).size;
  if (size !== Buffer.byteLength(line, "utf8")) {
    throw new Error(
      `output is ${size} bytes, expected ${Buffer.byteLength(line, "utf8")}`,
    );
  }
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== line) {
    throw new Error("output does not match the entry line");
  }
}

function main(): void {
  const entry = assemble(CLAUSES);
  gate(entry);
  writeEntry(entry);
}

main();
