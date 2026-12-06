---
number: 005
title: What a squash merge costs a blame
date: 2026-10-27
verdict: partial
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/005-squash-vs-blame
---

Whole-file blame fell from 63 ms to 9.5 ms, 6.6×, and the predicted mechanism held. One-line blame did not move — 4 ms whether the history was 27 commits deep or 651.

The cost moved to a question blame cannot answer: 64% of touched lines now point at a commit that changed that line five times, so its diff no longer says which change did what.
