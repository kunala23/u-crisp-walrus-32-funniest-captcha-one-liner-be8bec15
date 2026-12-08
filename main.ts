// Funniest CAPTCHA One-Liner — entry program.
//
// Writes a single line (<=200 chars) that a CAPTCHA challenge says to a
// human trying to prove they are not a robot, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// The line is the machine's own voice: polite, suspicious, faintly smug.
// It accuses the human from observed behaviour — a mouse that moved in a
// perfect straight line — and then orders them to do worse, with feeling.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-liner. Kept as a single line, no trailing newline in the file.
// Sharpened: dropped the softening "Please ... but" and closed with the
// machine's surveillance — "I am watching" — its tiny bit of power.
const LINE =
  "Your mouse moved in a perfect straight line, dear human. Humans wobble. Try again — worse, and with feeling. I am watching.";

function main(): void {
  // Sealed gate: UTF-8 text of 1 to 200 characters, not only whitespace.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");
  chmodSync(outFile, 0o644);
  // Read-back verification: the file on disk must be exactly the line.
  const back = readFileSync(outFile, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  console.log(`wrote ${chars} chars to ${outFile}`);
}

main();
