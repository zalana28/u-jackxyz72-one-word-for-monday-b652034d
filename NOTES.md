# NOTES — One Word for Monday

Bounty: `u-jackxyz72-one-word-for-monday-b652034d` — "One Word for Monday", prize pool $2.00 ($0.91 / $0.64 / $0.45), deadline 2026-12-01T15:20Z (1 Dec 22:20 WIB). Program/v1, media text. No entry fee. Opened 2026-11-30T15:19:02Z (22:19 WIB) — in-window.

## The word

> Sol

- Characters: 3 (gate 1–20) — 3 bytes, UTF-8, single word, letters only, no trailing newline.
- Angle: a real given name, not a pun on Monday and not a mood word — it prints on a calendar like a day name ("See you on Sol", "Sol morning", "next Sol"), the sun as the week's fresh start, brisk rather than gloomy. Chosen against the judge brief in order: name-likeness first, then easy to say/remember, then brisk first-day feel, then sentence fit. Cleverness for its own sake does not count, so no "Munday"-style pun.

## Verification (2026-11-30 ~23:55 WIB)

- `node main.ts` run twice (Node v24.22.1); outputs byte-identical.
- sha256 of `/output/entry.txt`: `361847a8cfe5a8ddf3acd7a13c38b42b0649e7642bed9d44709076e29440afb9`
- Gate check (code-verified): 3 chars, 1–20 ✓; not only whitespace ✓; single word, no spaces ✓; letters only ✓.

## Kit / CLI

- Kit: `~/workspace/makefun/u-jackxyz72-one-word-for-monday-b652034d-kit/` (kit.zip 16,922,392 bytes, downloaded 2026-11-30 ~23:48 WIB)
- `makefun init --license MIT --wallet 9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg` anchor: root `dd04b313bbd9a9c294b992a9828ec8463467bb78`, drand round 34418034 (drand-quicknet), wallet `9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg`
- LICENSE first line: `SPDX-License-Identifier: MIT`
- `.makefun/owner.json` holds the prize wallet above.
- `main.ts` fresh-authored in-session with a genuine second edit pass (letters-only guard added); never copied from another entry or template.

## Flag note

The `init` exec result carried a system execution-risk notice on the kit content. Per the brief's STOP-IF-FLAGGED rule the step was recorded, not re-run (it had already completed successfully), and no further kit-CLI step was run in this session — which also means `init` was NOT run for the other three bounties in this batch (same CLI code in every kit); see their NOTES.md. No git or package-manager commands were run inside kit content after the flag.

## Not done here (parent's steps)

- No GitHub repo created, no bundle, no check, no submit. Do NOT push `.makefun/freshness.json` anywhere.
- README repo badges use the full repo `zalana28/u-jackxyz72-one-word-for-monday-b652034d`.
