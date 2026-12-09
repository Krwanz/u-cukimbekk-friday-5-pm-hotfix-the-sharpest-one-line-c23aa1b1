# Friday 5 PM Hotfix: the sharpest one-line commit message

[![make.fun](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/competitions/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/Krwanz/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/rank.svg)](https://make.fun/competitions/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/Krwanz/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/reward.svg)](https://make.fun/competitions/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

Entry for the [Friday 5 PM Hotfix bounty on make.fun](https://make.fun/competitions/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1).

## What it does

`main.ts` writes exactly one line — the git commit message for a Friday
5 PM production hotfix — to `/output/entry.txt`:

> Fix Friday 5 PM deploy crash; production restored

The line names what broke (the Friday 5 PM deploy crash) and that it is
fixed (production restored), in as few hard words as possible. No filler,
no ticket noise, no exclamation marks — just the fix, readable at a glance
in the log at 5 PM on a Friday.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.6 or later (Node runs the TypeScript directly).
