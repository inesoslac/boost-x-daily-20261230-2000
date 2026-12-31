# boost-x-daily-20261230-2000

[![Bounty Badge](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![Rank Badge](https://make.fun/badge/boost-x-daily-20261230-2000/inesoslac/boost-x-daily-20261230-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![Reward Badge](https://make.fun/badge/boost-x-daily-20261230-2000/inesoslac/boost-x-daily-20261230-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)

## Overview

This entry consists of the four quote posts listed in `POSTS.json`:
1. `https://x.com/Girlgym67/status/2138474626087010476`
2. `https://x.com/Girlgym67/status/2138474749403468094`
3. `https://x.com/Girlgym67/status/2138474853313499607`
4. `https://x.com/Girlgym67/status/2138474965381132329`

Scoring for this bounty counts the reposts, quotes, and likes these posts gain after entry submission.

## Validation

The `main.ts` program performs the following checks on `POSTS.json` before copying it to the output directory:
- **Format**: The file must be a valid JSON object (not an array or primitive).
- **Structure**: It must contain a `posts` key whose value is an array.
- **Quantity**: The `posts` array must contain between 1 and 4 items.
- **URL Pattern**: Each post address must match the shape `https://x.com/<handle>/status/<digits>`.
- **Uniqueness**: Duplicate post addresses are strictly rejected.

## How to Run

To validate and copy the posts configuration using Node 22, run:

```bash
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node --import tsx main.ts
```

Alternatively, if compiling or running directly with Node's native TypeScript support or running compiled JS:
```bash
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
