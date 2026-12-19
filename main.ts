// Grandma's Funniest One-Liner — a make.fun program/v1 entry.
//
// The whole program is a line writer: it writes one grandma text to
// /output/entry.txt, exactly as the harness contract requires (UTF-8
// text, 1-120 characters, no trailing newline so the byte count stays
// tight for the tie-break).
//
// The line, built around the device "prayer creates debt": Grandma
// answers a read-receipt expectation with prayer, then converts the
// prayer into a gentle debt — a Sunday visit plus $5 for candles.
// Anchors: a named person (Kevin), a number ($5), and a concrete day
// (Sunday). The run-on comma flow and trailing "x" sign-off carry her
// typing voice and gentle mischief, and the turn lands in the final
// clause so the joke works in a single read.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

const LINE =
  "Kevin I don't do read receipts, if I read it I prayed for you, so now you owe me a Sunday visit and $5 for candles x";

// Second-pass hardening: validate the line against the harness gate
// (UTF-8 text, 1-120 characters, not only white space) and against the
// anchors the joke depends on — Kevin, $5, and Sunday — so a future
// edit to LINE fails loudly here instead of at grading. The line
// itself is unchanged; the output stays byte-identical.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`entry line must be 1-120 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not carry leading or trailing white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  const required: Array<[RegExp, string]> = [
    [/Kevin/, "named person (Kevin)"],
    [/\$5/, "number ($5)"],
    [/Sunday/, "concrete day (Sunday)"],
    [/prayed for you/, "prayer turn"],
    [/read receipts/, "read-receipt setup"],
  ];
  for (const [pattern, part] of required) {
    if (!pattern.test(line)) {
      throw new Error(`entry line is missing the ${part}`);
    }
  }
}

assertGate(LINE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(LINE);
