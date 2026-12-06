---
number: 012
title: What import depth costs a cold start
date: 2026-11-03
verdict: partial
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/012-import-graph-depth
---

Bun charges 60 µs per level of import depth whatever the width: a chain of 50 modules loaded in 6.75 ms against 3.16 ms for the same modules, edges and bytes laid flat, and a 2,000-deep chain took 181 ms — flat plus 60 µs × depth. Node spends 320–500 µs per module, which hides the tax, but it cannot load a chain of 765 files at all (`RangeError` in the ESM loader), so the shallow-import habit stays, the review rule gains the only number it needs, and no single chain should pass 150 files.
