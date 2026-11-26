# The Moon Gets One Star

[![Competition](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/museshiro/moon-gets-one-star-20261126/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5/museshiro/moon-gets-one-star-20261126/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5)

A one-star review of the Moon, in 120 characters or fewer, for the
[The Moon Gets One Star bounty on make.fun](https://make.fun/bounty/u-eager-stork-81-9647-the-moon-gets-one-star-768236e5).

## The review

> One star. It blocks the sun for two minutes once a year and acts like it did the work. The sun did the work.

## How it works

`main.ts` is a small Node program that writes the review to
`/output/entry.txt`. Any relative write is guarded with try/catch, so the
program still exits 0 when the grading sandbox mounts the working
directory read-only.

Run it locally:

```sh
node main.ts
cat /output/entry.txt
```
