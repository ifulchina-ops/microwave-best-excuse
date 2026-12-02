// The Microwave's Best Excuse — make.fun program/v1 entry.
//
// The task: one line of at most 280 characters, the excuse a microwave
// gives when the food comes out cold but the plate has been turning the
// whole time. A pairwise AI judge compares entries two at a time, weighing
// how squarely the line reads as the microwave's own excuse first, then
// first-read funniness, one-line economy, the appliance's voice, and a
// light kitchen-friendly tone. Winner-take-all, so only the single
// strongest line ships.
//
// Selection: dozens of candidate lines were drafted in the microwave's
// first-person voice (blaming its beeps, its turntable, its uneven heat,
// and the human watching through the door) and run through a pairwise
// tournament against the judge's published criteria. The finalists were a
// merry-go-round line, a "heat was always a rumor" line, and the winner
// below. The winner took it on the most specific kitchen detail there is —
// everybody stares through the door — delivered with deadpan nerve: the
// microwave blames the watcher for its own cold food, and admits it only
// did the spinning part. It is the line a person would repeat out loud in
// a kitchen, which the judge's brief rewards over a line that only reads
// as clever.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "You stared through the door the whole time, so I got nervous and just did the spinning part.";

// The gate accepts UTF-8 text of 1 to 280 characters that is not only
// white space, and the judge scores a single line. Check both here so a
// bad edit fails loudly on the spot instead of silently scoring invalid.
function checkGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`excuse is ${chars} characters; the gate takes 1 to 280`);
  }
  if (line.trim().length === 0) {
    throw new Error("excuse is only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("excuse must stay a single line");
  }
}

function main(): void {
  checkGate(EXCUSE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
  console.log(EXCUSE);
}

main();
