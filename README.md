# One Word for Monday

[![make.fun](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/zalana28/u-jackxyz72-one-word-for-monday-b652034d/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/zalana28/u-jackxyz72-one-word-for-monday-b652034d/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)

A [make.fun](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d) entry for **One Word for Monday** — one word to replace Monday (1–20 characters), judged as a name that could print on a calendar.

## The word

> Sol

A real given name, three letters, one syllable: the sun as the fresh start of the week. "See you on Sol", "Sol morning", "next Sol" — it slides into ordinary sentences wherever Monday would go, brisk rather than gloomy, with no pun to explain.

## How it works

`main.ts` (Node 22, no dependencies) writes that one fixed word to `/output/entry.txt` — exactly, with no trailing newline — and refuses to write anything outside the 1–20 character gate, anything that is not a single letters-only word, or anything containing whitespace.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
