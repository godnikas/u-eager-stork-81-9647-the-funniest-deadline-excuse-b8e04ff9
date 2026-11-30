import { mkdirSync, writeFileSync } from "node:fs";

// One original deadline excuse, one line, written for this entry.
// Candidates considered (all mine, drafted this session):
//  1. "The deadline moved, but my code didn't get the memo — it's
//     still on the old calendar, happily compiling."
//     Lost: two jokes in one line (memo + calendar) dilute each other,
//     and "happily compiling" is a shrug, not a punchline.
//  2. "I missed the deadline because the deadline missed me first —
//     it moved twice and never sent a calendar invite."
//     Lost: the reversal is decent, but it reads like a complaint about
//     process rather than an excuse with a twist.
//  3. "The feature is done; it's just shy and refuses to come out of
//     staging until the deadline leaves."
//     Lost: personifying the feature is charming, but "shy" makes the
//     excuse sound like the code's fault, not a line a person would
//     actually say to their manager.
//  4. "My code works, but only in a timezone where the deadline
//     hasn't happened yet."
//     Lost: a clean twist and very deadline-specific, but it explains
//     the code instead of excusing the person — the laugh is at the
//     code, not at the excuse.
//  5. (winner) The "head start" line below.
//     Won: phrased as a real excuse ("I didn't miss the deadline"),
//     then a sharp reversal — generosity as the reason for lateness —
//     in one breath, plausible enough to say out loud, and every word
//     earns its place.
const EXCUSE =
  "I didn't miss the deadline — I gave it a head start out of professional courtesy.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1-120 characters,
// not only white space, and a single line — the judge scores one
// deadline excuse, so a stray newline would cost the entry.
// Fail loudly instead of writing a bad entry.
const text = EXCUSE.trim();
if (text.length < 1 || text.length > 120 || text.trim().length === 0) {
  throw new Error(
    `entry failed the gate: ${text.length} characters (must be 1-120, non-blank)`,
  );
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry failed the gate: the excuse must be a single line");
}
// One sentence only: exactly one terminal full stop, at the end.
// (Coordinator revision: the first version checked length and line
// breaks but would have let a two-sentence excuse through.)
if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
  throw new Error(
    "entry failed the gate: the excuse must be exactly one sentence",
  );
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, text, "utf8");
