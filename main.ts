import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I wrote this line tomorrow.";

function validate(text: string): boolean {
  if (typeof text !== "string") return false;
  if (text.length < 1 || text.length > 200) return false;
  if (text.trim().length === 0) return false;
  if (/[\r\n]/.test(text)) return false;
  if (text !== text.trim()) return false;
  const lower = text.toLowerCase();
  if (!/(tomorrow|later|lazy|nap|procrastinat)/.test(lower)) return false;
  if (!/\b(wrote|write|writing|did|do|doing)\b/.test(lower)) return false;
  return true;
}

function selfTest(): void {
  const bad: string[] = [
    "",
    "   ",
    "I wrote this " + "x".repeat(220) + " tomorrow.",
    "I wrote this line\ntomorrow.",
    "I am very productive today.",
    "Tomorrow is another day.",
    " I wrote this line tomorrow.",
    "I wrote this line yesterday.",
  ];
  for (const sample of bad) {
    if (validate(sample)) {
      throw new Error("selfTest failed: bad sample accepted: " + JSON.stringify(sample));
    }
  }
  if (!validate(ENTRY)) {
    throw new Error("selfTest failed: ENTRY rejected");
  }
}

selfTest();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== ENTRY) {
  throw new Error("read-back mismatch");
}

// Gate check: 1-200 chars, single line, the joke finished before the effort starts.
console.log(ENTRY);
console.log(`chars=${[...ENTRY].length} bytes=${Buffer.byteLength(ENTRY, "utf8")} gate=ok`);
