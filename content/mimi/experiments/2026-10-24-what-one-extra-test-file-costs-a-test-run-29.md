---
number: 001
title: What one extra test file costs a test run
date: 2026-10-24
verdict: validated
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/001-test-file-overhead
---

400 files cost 77 ms — a fit of 6 ms of startup and 0.18 ms per file, about the price of nine trivial tests. Parallel workers only paid above roughly 10 ms of work per file, so file count is a readability choice, not a speed one.
