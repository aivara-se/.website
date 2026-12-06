---
number: 004
title: What a type-check cache actually saves
date: 2026-10-26
verdict: partial
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/004-incremental-type-check
---

On 300 modules the cache saved 251 ms — 443 ms cold against 192 ms warm — which does not pay for a CI cache step. At 1,000 modules the same cache saved 2.6 s, and an edit in the middle of the graph saved nothing: the ratio belongs to the graph, not to the compiler.
