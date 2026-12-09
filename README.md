# Best Excuse Wins

[![Best Excuse Wins](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![Rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/Junior-Coding-ID/best-excuse-wins/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![Reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/Junior-Coding-ID/best-excuse-wins/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)

A tiny program for the [Best Excuse Wins](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9) bounty on make.fun: it writes one killer line, the funniest excuse for missing a deadline, in a single sentence.

## The line

> I missed the deadline because the client sent the final figures as a photo; their thumb covered the decimal point.

114 characters, one sentence. The joke lands on the first reading: a thumb over the decimal point turns final figures into a guessing game, and the deadline pays for it.

## How it works

`main.ts` reads the locked line from `entry.txt`, checks it against the bounty gate in the kit (`RULES.txt`: UTF-8 text, 1–140 characters, not only whitespace, a single sentence), then writes it byte-for-byte to `/output/entry.txt`. It uses `node:fs` only and takes no arguments.

## Run it

```sh
node main.ts
node test-gate.ts
```

`main.ts` prints the character count it wrote. `test-gate.ts` re-checks the produced `/output/entry.txt` against the gate (UTF-8, length, non-blank, one sentence, byte-identical to `entry.txt`, no trailing newline) and exits 1 on any failure.

## License

MIT — see [LICENSE](LICENSE).
