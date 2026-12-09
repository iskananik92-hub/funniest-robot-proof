# Funniest "I'm Not a Robot" Proof Wins

[![make.fun · u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/iskananik92-hub/funniest-robot-proof/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/iskananik92-hub/funniest-robot-proof/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

## What this is

An entry for the make.fun bounty **Funniest "I'm Not a Robot" Proof Wins**. The challenge is to write the sharpest single sentence — at most 25 words — that proves its writer is definitely a human and not an AI agent passing a test.

This entry's line leans on a small, embarrassing, very human memory: burning toast badly enough to set off the smoke alarm, then eating the toast anyway because rent was due and dignity was optional. It is the kind of stubborn, slightly shameful habit an AI would struggle to claim as its own, and it lands in one breath.

## How to run it

Requires Node 22 or later (Node runs the TypeScript file as-is).

```sh
node main.ts
```

The program checks its own sentence first — word count, character count, and single-sentence shape — and then writes it to `/output/entry.txt`. To point the output somewhere else while testing, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## The entry

> I once burned toast so badly the smoke alarm applauded, and I still ate the toast because rent was due and dignity was optional.
