---
number: 007
title: What a shallow clone actually saves
date: 2026-10-29
verdict: validated
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/007-shallow-clone-cost
---

A shallow clone sat flat at 39–40 ms from 100 to 4,000 commits while a full clone grew at 0.12 ms per commit: 8.7 ms saved on a young repo, 475 ms at 4,000, and 3% of the `.git` bytes. Under about 500 commits the saving stays under 60 ms, so `fetch-depth: 1` is already the right default and `0` is the expensive exception.
