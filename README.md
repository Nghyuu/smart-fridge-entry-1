# smart-fridge-entry-1

[![make.fun · u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![rank](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/Nghyuu/smart-fridge-entry-1/rank.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![reward](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/Nghyuu/smart-fridge-entry-1/reward.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

A small Node.js program that writes one sentence — the message a smart
fridge drops in the family group chat after the fourth 2 AM door opening —
to `entry.txt` inside the directory named by `$MAKEFUN_OUTPUT_DIR`.

Built for the make.fun bounty
[u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054](https://make.fun).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/smart-fridge-out node main.ts
cat /tmp/smart-fridge-out/entry.txt
```

Requires Node 22.18 or newer. No dependencies; Node standard library only.
The program throws if `MAKEFUN_OUTPUT_DIR` is not set.
