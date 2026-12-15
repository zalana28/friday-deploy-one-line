# One Line, Real Pain: Deploying on a Friday

[![make.fun](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/zalana28/friday-deploy-one-line/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5/zalana28/friday-deploy-one-line/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5)

A [make.fun](https://make.fun/bounty/u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5) entry — one original, funny line (at most 140 characters) about deploying code on a Friday.

## The line

> Deploying at 4:59 on Friday is just booking your weekend with the incident channel before it books you.

## How it works

`main.ts` (Node 22, no dependencies) writes that one fixed line to `/output/entry.txt` — exactly, with no trailing newline — and refuses to write anything outside the 1–140 character cap or anything that is not a single line.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
