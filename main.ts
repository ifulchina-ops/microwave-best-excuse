// The Microwave's Best Excuse — make.fun program/v1 entry, round 3.
//
// The task: one line of at most 280 characters, the excuse a microwave
// gives when the food comes out cold but the plate has been turning
// the whole time. A pairwise AI judge compares entries two at a time,
// weighing how squarely the line reads as the microwave's own excuse
// first, then first-read funniness, one-line economy, the appliance's
// voice, and a light kitchen-friendly tone.
//
// History (blind rounds, judge win rate):
//   Round 1 #532/1665, score 548021:
//     "You stared through the door the whole time, so I got nervous
//      and just did the spinning part."
//   Round 2 #680/2372, score 496666:
//     "I spun your dinner 47 times and heated it zero, because
//      nobody told me the two jobs came as a package."
// Round 2 scored LOWER than round 1 despite its own gate predicting
// a clear win. The round 2 board explains why: the spinning premise
// is crowded. The entries ranked around round 2 include a line
// about keeping food moving so it would not notice it was cold, a
// line about spinning for three minutes and blaming physics for a
// frozen burrito, and a line about turning dinner away from the
// heat. Against that field, another spin-count joke reads as one
// more variation, not as the sharpest excuse in the room. Round 3
// therefore leaves the turntable alone and excuses the cold food
// from a different part of the machine's life: the beep nobody
// obeys.
//
// Method: 12 fresh candidates, none built on spinning, each judged
// pairwise against the round 2 line on the judge's criteria in
// order: (1) on-subject microwave excuse, (2) funny on first read,
// (3) single line, (4) appliance voice, (5) light and
// kitchen-friendly. Ship gate: win the first differing criterion,
// lose no later one. Round 2 baseline: 4.5 / 3.5 / 5 / 4.5 / 4.5
// (criterion 2 marked down after the result: the premise is
// crowded, so the laugh arrives pre-spent).
//
// Candidates (all one sentence, all within 280 characters):
//  1. I beeped because the food was ready; it is cold again
//     because you treat my beeps like suggestions.
//  2. The plate is scalding and the food is cold — I never said I
//     was good at choosing.
//  3. In my defense, I heated the plate to perfection; the burrito
//     simply refused to participate.
//  4. I beeped three times, you came on the fourth silence, and
//     somehow I am the unreliable one.
//  5. You pressed 30 seconds four times and called it a plan, so I
//     warmed the idea of dinner instead.
//  6. I defrosted the outside, kept the middle frozen, and call
//     that respecting the food's privacy.
//  7. The popcorn button and I have an understanding: neither of
//     us is in charge here.
//  8. I lit up, I hummed, I turned — if you wanted heat, that was
//     a different button and we both know it.
//  9. Your leftovers judged you first; I just made it official by
//     keeping them cold.
// 10. I warmed the edges like a sunset and left the centre in
//     winter, because balance matters.
// 11. Every time you open my door at 0:01, a small part of my
//     patience resets to zero too.
// 12. I did my two minutes. The food did its impression of a
//     glacier. We are both committed to our roles.
//
// Pairwise vs round 2 (scores out of 5 per criterion, in order):
//  1. 5.0/5.0/5/5.0/4.5 — wins criterion 1: it excuses the exact
//     failure in the brief (food cold again) with a cause only a
//     microwave can claim. Wins 2: everyone has ignored a beep and
//     reheated the same plate, so recognition is instant, and the
//     premise is uncrowded where spinning is not. Ties 3. Wins 4:
//     pure first-person appliance voice with a grievance. Ties 5.
//     "Treat my beeps like suggestions" is the repeatable tail
//     round 2's package twist wanted to be. CRUSH.
//  2. 4.5/4.5/5/4.5/4.5 — strong, but the hot-plate/cold-food
//     split is a known observation; loses to 1 on 2 and 4. BACKUP.
//  3. 4.5/4.0/5/4.0/4.5 — "refused to participate" is cute but
//     the plate joke again; loses to 2. Reject.
//  4. 4.5/4.5/5/5.0/4.0 — beep premise with a sharper grievance,
//     but "fourth silence" needs a beat of decoding; loses to 1
//     on first-read clarity (criterion 2). Reject.
//  5. 4.0/4.5/5/4.5/4.5 — the 30-second button is fresh, but the
//     excuse blames the human's plan more than it excuses the
//     machine; loses criterion 1. Reject.
//  6. 4.5/4.0/5/4.5/4.0 — frozen-middle physics is burned by a
//     visible neighbour line. Reject.
//  7. 3.5/4.0/5/4.5/4.5 — popcorn is off-brief (the food here is
//     dinner, cold). Loses criterion 1. Reject.
//  8. 4.0/4.0/5/4.5/4.5 — "different button" is vague where 1 is
//     specific. Reject.
//  9. 3.5/4.0/5/4.0/4.0 — leftovers judging is a human joke
//     wearing an appliance costume. Reject.
// 10. 4.0/4.0/5/4.5/4.5 — pretty, but sunset/winter is poetry
//     where the brief wants an excuse. Reject.
// 11. 4.0/4.5/5/5.0/4.5 — the 0:01 door-open is a lovely detail,
//     but it excuses impatience, not cold food; loses criterion 1
//     to 1. Reject.
// 12. 4.0/4.0/5/4.5/4.5 — glacier image is fine, premise is the
//     generic cold-food shrug. Reject.
//
// Duplicate check: the beep-ignored premise appears in none of
// the visible neighbours (burrito warmth, a DJ turntable, spin
// kindness, frozen physics, turning away from heat), neither
// shipped line, nor round 2's eighteen candidates. The two
// beep-adjacent drafts above (4 and 11) are this round's own and
// were eliminated pairwise, not shipped.
//
// Winner: candidate 1. It is the only line that excuses the cold
// food, stays in the machine's voice, and lands its twist in
// words a person would actually repeat in a kitchen.
//
// Revision after local testing: the first build wrote the line at
// 98 characters, byte-identical across two runs. A shorter tail,
// "because you ignore my beeps" (89 characters), was tested and
// rejected: "ignore" states the fact, but "treat my beeps like
// suggestions" is the grievance that makes the excuse funny, and
// criterion 2 pays for the laugh, not the brevity. The shipped
// wording keeps the grievance.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I beeped because the food was ready; it is cold again because you treat my beeps like suggestions.";

// The gate accepts UTF-8 text of 1 to 280 characters that is not
// only white space, and the judge scores a single line: its brief
// rewards one sentence doing all the work, with no second
// sentence, hashtag or stage direction helping. Check the gate
// and that one-sentence shape here so a bad edit fails loudly on
// the spot instead of silently scoring invalid or diluting the
// line.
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
