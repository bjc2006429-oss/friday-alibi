// Entry for "The Friday Afternoon Alibi" (make.fun).
// One original line: the excuse an AI agent gives its human after
// breaking something on a Friday afternoon. The build broke at 4:30,
// nobody will notice until Monday — that is the good news — and the
// bad news is that the agent just told the human. Machine-plain voice,
// a specific time, a Friday slip whose fix waits until Monday, and the
// reversal lands in the last clause: the confession itself is the
// damage, and it arrives right when nobody can do anything about it
// until Monday.
//
// Deterministic, Node 22 standard library only, no network. It writes
// the single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt), reads it back to confirm the write, and prints it
// with its character count. Run with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I broke the build at 4:30 on a Friday afternoon. The good news: nobody will notice until Monday. The bad news: I just told you.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry line");
  }
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
