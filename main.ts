// Your Cat's Name and Why It's Called That: One Line
// Writes a single line of plain text — the cat's name and the real
// reason behind it — to /output/entry.txt, then checks it against
// the gate: UTF-8 text, 1 to 280 characters, one line, not blank.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The line. Sarden earned her name on the day she was found: curled
// up asleep inside an empty sardine tin behind the neighbourhood
// warung. She was barely bigger than the tin. Six months on she still
// tries to climb into every tin, box and pot she finds, as if the
// first one was the best bed she ever had.
const LINE =
  "Sarden, found asleep in an empty sardine tin behind the warung — and she still tries to climb into every tin she sees.";

function gate(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 280) {
    problems.push(`length ${line.length} is outside 1..280`);
  }
  if (line.trim().length === 0) {
    problems.push("line is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("line must be a single line");
  }
  return problems;
}

const problems = gate(LINE);
if (problems.length > 0) {
  console.error("entry failed the gate:");
  for (const p of problems) console.error(` - ${p}`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE + "\n", "utf8");

// Read it back and confirm the file on disk is exactly the line we
// gated above (plus the trailing newline), so a silent write failure
// can never slip through unnoticed.
import { readFileSync } from "node:fs";
const onDisk = readFileSync(OUT_FILE, "utf8");
if (onDisk !== LINE + "\n") {
  console.error("read-back mismatch: /output/entry.txt is not the gated line");
  process.exit(1);
}
console.log(`wrote ${LINE.length} characters to ${OUT_FILE}`);
console.log(LINE);
