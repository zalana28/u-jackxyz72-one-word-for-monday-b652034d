// One Word for Monday — make.fun program/v1 entry (Node 22, no dependencies).
//
// Writes a single replacement name for Monday to /output/entry.txt.
// The sealed gate wants UTF-8 text of 1 to 20 characters, not only
// whitespace; the judge then reads the word on its own, in pairs, against
// a naming brief: it must read as a name (not a description, a mood, or a
// joke that needs explaining), be easy to say and remember after one
// hearing, feel brisk like the first day of a working week, and slide into
// ordinary sentences wherever "Monday" would go.
//
// The word is "Sol". Why this word, against that brief:
//   - It is a real given name, so on a calendar it prints like a day name
//     rather than a label or a punchline. "See you on Sol", "Sol morning",
//     "last Sol", "next Sol" all read as ordinary sentences.
//   - It is the sun, the start of light: the first day of the week as a
//     fresh start, brisk rather than gloomy, with no gloom to explain.
//   - Three letters, one syllable, heard once and remembered.
//   - It is not a pun on Monday and not a mood word, so it loses nothing
//     to the brief's ban on cleverness for its own sake.
// The word is fixed in this session; the program's job is only to emit it
// exactly, guarded by the gate's own checks, so a typo can never ship.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Sol";

const OUT = "/output/entry.txt";

// Gate limits from the kit: 1 to 20 characters, not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 20;

const CHARS = [...WORD].length;

if (CHARS < MIN_CHARS || CHARS > MAX_CHARS) {
  throw new Error(
    `entry is ${CHARS} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
  );
}

if (WORD.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("entry must be letters only, a name with no digits or punctuation");
}

if (/\s/.test(WORD)) {
  throw new Error("entry must be a single word with no spaces");
}

if (WORD.includes("\n") || WORD.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, WORD, "utf8");
console.log(`wrote ${CHARS} characters to ${OUT}`);
