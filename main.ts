// The Printer Apology — a one-line apology from an office printer to the
// people who jam it, feed it cheap paper and swear at it.
// Writes exactly one line (76 chars, within the 1–120 gate) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Sorry I jammed again—your cheap paper and my will to live are both too thin.";

// Gate check: the entry must be 1–120 characters, not only whitespace.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 120 || !ENTRY_LINE.trim()) {
  throw new Error(`Entry line out of gate: ${ENTRY_LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
