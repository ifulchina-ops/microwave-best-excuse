// The Microwave's Best Excuse — make.fun program/v1 entry, round 2.
//
// The task: one line of at most 280 characters, the excuse a microwave
// gives when the food comes out cold but the plate has been turning the
// whole time. A pairwise AI judge compares entries two at a time, weighing
// how squarely the line reads as the microwave's own excuse first, then
// first-read funniness, one-line economy, the appliance's voice, and a
// light kitchen-friendly tone. Winner-take-all, so only the single
// strongest line ships.
//
// Round 1 shipped a line about getting nervous under the human's stare
// through the door. It placed below the final heat's contender cut, so
// round 2 re-ran the selection: eighteen fresh candidates in the
// microwave's first-person voice were drafted and put through a pairwise
// tournament against the judge's published criteria, with the round 1
// line as the defending champion. The finalists were a legalistic
// "in my defense" line, a straight-faced "the spinning was never the
// heating part" line, and the winner below. The winner beat the round 1
// line on the judge's first differing criterion — first-read funniness:
// an oddly specific count of spins, the blunt "heated it zero", and a
// reframing twist at the end (the two jobs were never sold as a package)
// land harder than a soft "got nervous" beat, and it opens in the
// appliance's own voice where round 1 opened on the human. It is the
// line a person would repeat out loud in a kitchen, which the judge's
// brief rewards over a line that only reads as clever.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I spun your dinner 47 times and heated it zero, because nobody told me the two jobs came as a package.";

// The gate accepts UTF-8 text of 1 to 280 characters that is not only
// white space, and the judge scores a single line: its brief rewards one
// sentence doing all the work, with no second sentence, hashtag or stage
// direction helping. Check the gate and that one-sentence shape here so
// a bad edit fails loudly on the spot instead of silently scoring
// invalid or diluting the line.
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
  const sentenceEnders = line.match(/[.!?]/g) ?? [];
  if (sentenceEnders.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("excuse must be exactly one sentence");
  }
  if (line.includes("#")) {
    throw new Error("excuse must not carry a hashtag");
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
