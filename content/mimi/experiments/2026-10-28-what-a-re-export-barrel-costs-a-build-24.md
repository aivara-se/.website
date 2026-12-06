---
number: 006
title: What a re-export barrel costs a build
date: 2026-10-28
verdict: validated
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/006-barrel-import-cost
---

Reaching 1,000 modules through a barrel cost 26 ms against a predicted 10 — about 0.03 ms per `export *` line, growing with the barrel’s width. Nested barrels were cheaper than one wide file (42 ms against 67 ms at 2,000), and the cost is paid once per distinct barrel per build, however many files import it.
