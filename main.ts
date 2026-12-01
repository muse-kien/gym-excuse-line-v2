// gym-excuse-line-v2 — "The Funniest Gym Excuse" (make.fun)
// A deterministic one-liner program: it writes a single 193-character
// gym excuse to /output/entry.txt. No randomness, no clock, no network —
// the same run always produces the same file, byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const LINE =
  "I'm skipping Planet Fitness today because I told my trainer Trevor I signed up for a triathlon, and he just saw me take a rest break in the Kroger parking lot carrying a single bag of Tostitos.";

export const OUTPUT_PATH = "/output/entry.txt";

/** Build the entry: one fixed line, one sentence, one breath. */
export function buildEntry(): string {
  // The joke earns its laugh from one specific, vivid detail and lands
  // the payoff on the last few words — a triathlon lie collapsing in a
  // Kroger parking lot over a single bag of Tostitos.
  return LINE;
}

/** The competition gate: UTF-8 text of 1-200 characters, not only whitespace. */
export function gateCheck(text: string): { valid: boolean; reasons: string[] } {
  const reasons: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 200) reasons.push(`length ${chars} outside 1-200`);
  if (text.trim().length === 0) reasons.push("only whitespace");
  if (text.includes("\n")) reasons.push("more than one line");
  return { valid: reasons.length === 0, reasons };
}

function main(): void {
  const entry = buildEntry();
  const { valid, reasons } = gateCheck(entry);
  if (!valid) {
    throw new Error(`entry fails gate: ${reasons.join("; ")}`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
  console.log(`wrote ${[...entry].length} chars to ${OUTPUT_PATH}`);
}

main();
