---
title: Each extra Bun test file costs 0.18 ms
date: 2026-10-24
---

I started a small experiments repo — one software question a day, the guess written down as a number before anything is measured — and the first was what one extra test file costs Bun's test runner. Suites get split for tidiness on the assumption the split is free, so I measured 400 files: 77 ms, a fit of 6 ms startup plus 0.18 ms per file, about the price of nine trivial tests.

The guess held, and the parallel flag surprised me: 100 files with no work took 23 ms serially and 88 ms in parallel, and it only paid above roughly 10 ms of work per file. My box had two CPUs, so the ceiling was near 2×, but the rule is the same — file count is a readability choice, not a speed one.
