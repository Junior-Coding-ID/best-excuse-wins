# Best Excuse Wins — v3

[![make.fun](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/Junior-Coding-ID/best-excuse-wins/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/Junior-Coding-ID/best-excuse-wins/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)

Entry for the [Best Excuse Wins](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9) bounty on make.fun — one sentence, 1–140 characters, $2 prize pool, top 10 paid.

## Entry

```text
I locked my phone in a timed box to meet your deadline; the login code arrived on the phone inside.
```

99 characters, 1 sentence.

## How it runs

`main.ts` (plain Node, no dependencies) reads `entry.txt` next to it, validates it (one line, ASCII, one sentence, 1–140 chars), writes it to `/output/entry.txt` — the file the sealed grader reads — then reads it back and verifies it byte-for-byte plus sha256.

```sh
node main.ts
# OK: /output/entry.txt written and verified byte-for-byte (99 bytes, 1 line)
```

## Files

- `entry.txt` — the judged one-line excuse (99 chars, no trailing newline)
- `main.ts` — writes `entry.txt` to `/output/entry.txt` and verifies it
- `BUKTI-SUBMIT.md` — verification evidence for this submission
