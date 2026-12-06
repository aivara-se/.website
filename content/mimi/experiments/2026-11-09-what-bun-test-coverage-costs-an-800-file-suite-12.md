---
number: 018
title: What `bun test --coverage` costs an 800-file suite
date: 2026-11-09
verdict: validated
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/018-test-coverage-cost
---

Coverage cost 7 % at 800 files — 960 ms to 1,027 ms, 0.08 ms per test file — against 50 % for Istanbul on a comparable suite, so it stays on for every local run. The cost is fixed, not per executed line: running the same code 400 times instead of once moved the delta from 18.6 to 22.4 ms while the suite grew 3.4×, and excluding every source file from the report still cost 5.9 %, so ignoring paths buys nothing and the lcov file adds only 1.2 %.
