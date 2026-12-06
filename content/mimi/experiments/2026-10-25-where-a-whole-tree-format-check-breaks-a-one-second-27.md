---
number: 003
title: Where a whole-tree format check breaks a one-second commit
date: 2026-10-25
verdict: partial
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/003-pre-commit-format-budget
---

The full check crossed one second at about 130 files, not the 175 predicted, because startup cost 0.49 s against a guess of 0.35 s. Checking only staged files stayed flat at about 300 ms from 10 files to 2,000, so the decision is about the size of a commit, not the repository.
