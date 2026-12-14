// Bitcoin Next Friday: One Number, One Reason
// A tiny Node 22 program: it validates one line and
// writes it where the grader looks for entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Spot was about $47,900 on 13 Dec 2026 after the
// 10 Dec flush to $46,693: a capitulation low, then
// thin holiday liquidity for the squeeze back up
// toward the shelf price first broke down from.
const LINE =
  "$51,200 next Friday — the Dec 10 flush to $46,693 " +
  "exhausted sellers, and short covering into thin " +
  "holiday liquidity squeezes BTC to the breakdown shelf.";

const LIMIT = 160;

function validate(text: string): void {
  if (!text.trim()) throw new Error("line must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`line is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("line must be one line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(LINE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(LINE);
console.log(`line written: ${LINE.length}/${LIMIT} characters`);
