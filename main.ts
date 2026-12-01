// gym-excuse-line-v2 — one-line excuse for skipping the gym today.
//
// The program writes a single 193-character line to /output/entry.txt.
// It is fully deterministic: the line is a fixed literal, there is no
// randomness, no clock, and no network access. The judge reads the file
// as-is, so the output must be exactly the line below — one sentence,
// one line, no trailing newline, no extra whitespace.

// The excuse: a triathlon lie told to trainer Trevor, undone by a rest
// break in a Kroger parking lot with a single bag of Tostitos.
const LINE =
  "I'm skipping Planet Fitness today because I told my trainer Trevor I signed up for a triathlon, and he just saw me take a rest break in the Kroger parking lot carrying a single bag of Tostitos.";

import { mkdirSync, writeFileSync } from "node:fs";

// The gate counts characters: the line must be 1-200 characters, a single
// line, and not only whitespace. It is 193 characters.
const GATE_MAX_CHARS = 200;
if ([...LINE].length < 1 || [...LINE].length > GATE_MAX_CHARS) {
  throw new Error(`excuse line must be 1-${GATE_MAX_CHARS} characters, got ${[...LINE].length}`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("excuse line must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
