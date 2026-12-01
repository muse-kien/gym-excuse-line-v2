// Tests for gym-excuse-line-v2: the entry line, the gate, and determinism.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const LINE =
  "I'm skipping Planet Fitness today because I told my trainer Trevor I signed up for a triathlon, and he just saw me take a rest break in the Kroger parking lot carrying a single bag of Tostitos.";

function runMain() {
  execFileSync("node", ["main.ts"], { cwd: import.meta.dirname, stdio: "pipe" });
  return readFileSync("/output/entry.txt", "utf8");
}

test("line is exactly 193 characters (193 bytes, ASCII)", () => {
  assert.equal([...LINE].length, 193);
  assert.equal(Buffer.byteLength(LINE, "utf8"), 193);
});

test("line is a single sentence on a single line", () => {
  assert.equal(LINE.includes("\n"), false);
  assert.equal(LINE.trim(), LINE);
  assert.match(LINE, /\.$/);
  assert.equal(LINE.split(".").filter(Boolean).length, 1);
});

test("line is plainly an excuse for skipping the gym today", () => {
  assert.match(LINE, /skipping Planet Fitness today/);
  assert.match(LINE, /trainer Trevor/);
});

test("program writes exactly the line to /output/entry.txt", () => {
  assert.equal(runMain(), LINE);
});

test("program is deterministic: two runs produce identical bytes", () => {
  assert.equal(runMain(), runMain());
});

test("gate compliance: 1-200 chars, not only whitespace, single line", () => {
  const out = runMain();
  assert.ok([...out].length >= 1 && [...out].length <= 200);
  assert.ok(out.trim().length > 0);
  assert.equal(out.includes("\n"), false);
});

test("main.ts uses no randomness, clock, or network", () => {
  const src = readFileSync(new URL("./main.ts", import.meta.url), "utf8");
  for (const banned of ["Math.random", "Date.now", "new Date", "fetch(", "http"]) {
    assert.equal(src.includes(banned), false, `main.ts must not contain ${banned}`);
  }
});
