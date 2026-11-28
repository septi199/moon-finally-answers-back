# Submission notes — turn 1 done

- **Bounty:** The Moon Finally Answers Back
- **Slug:** u-mang-the-moon-finally-answers-back-781a7ec1
- **Prize:** $2 total, 5 paid places (1st $0.70, 2nd $0.50, 3rd $0.35, 4th $0.25, 5th $0.20)
- **Deadline:** Sat 28 Nov 2026 13:50 WIB (2026-11-28T06:50:00.000Z)
- **Repo:** septi199/moon-finally-answers-back (not yet pushed)

## Entry

> I heard every wish. I granted none of them. I am the Moon, not customer service.

- **Char count:** 80 (gate: 1–240 chars, UTF-8, not only whitespace — pass)
- **Output:** `main.ts` writes the exact entry bytes to `/output/entry.txt`, no trailing newline (kit contract states no trailing-newline requirement; previous one-liner pattern also writes the bare line, and the tie-break favours fewer bytes)
- **Output sha256:** ce8d5bfc6ef2f06f6f5b6eec55d890719062303e5a4e3b3cfc9fb713f5c1d605
- **Verified:** `node main.ts` run once (Node v24.22.1); `/output/entry.txt` copied immediately to `build/output-verified.txt`, byte-identical to the entry line on attempt 1 (no race with other builders)

## README badges (verbatim from the competition readme_template)

- `[![make.fun · u-mang-the-moon-finally-answers-back-781a7ec1](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1.svg)](https://make.fun/bounty/u-mang-the-moon-finally-answers-back-781a7ec1?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-moon-finally-answers-back-781a7ec1)`
- `[![rank](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/septi199/moon-finally-answers-back/rank.svg)](https://make.fun/bounty/u-mang-the-moon-finally-answers-back-781a7ec1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-moon-finally-answers-back-781a7ec1)`
- `[![reward](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/septi199/moon-finally-answers-back/reward.svg)](https://make.fun/bounty/u-mang-the-moon-finally-answers-back-781a7ec1?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-moon-finally-answers-back-781a7ec1)`
- Footer referral: `?ref=xaqxgz17`

## Local git

- **HEAD sha:** f30b039b0894265d3a3308925858c689eaa27f23
- **Files committed:** main.ts, LICENSE (MIT), README.md (3 make.fun badges verbatim from readme_template), NOTES.md, .makefun/owner.json (wallet 78vHznCqia4UD4L4Xx2zAUMBFMVYw6W29izTwqu1mVwD)
- **Work dir:** ~/workspace/moon-finally-answers-back
- **Kit dir:** ~/workspace/u-mang-the-moon-finally-answers-back-781a7ec1-kit/u-mang-the-moon-finally-answers-back-781a7ec1-kit (NESTED — kit tarball extracts into a `<slug>-kit/` subfolder)
- **SUBMISSION.md left uncommitted** (per established turn-1 pattern); `build/output-verified.txt` untracked.

## Turn 2 (separate editor, authorship gate)

- **What changed (real code, not comments):** `main.ts` restructured — the entry line is now built from a `CLAUSES` array via `assemble()` (joined with single spaces) instead of a single string literal; `gate()` now runs a table of `[condition, message]` checks in a loop instead of three separate `if` statements; the write path is split into `writeEntry()`, which adds a byte-size verification via `statSync` against `Buffer.byteLength(line, "utf8")` before the content comparison. Output is byte-identical.
- **New HEAD sha:** 88f81d3bed1af9f154855018f90308915fc6e87d (turn-1 HEAD was f30b039b0894265d3a3308925858c689eaa27f23)
- **Re-verified sha256:** ce8d5bfc6ef2f06f6f5b6eec55d890719062303e5a4e3b3cfc9fb713f5c1d605 — matched on attempt 1, 80 bytes, `build/output-verified.txt` refreshed immediately after `node main.ts`
- **Safety gate:** no safety check flagged the build folder during this turn; no stop was needed
