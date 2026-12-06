---
number: 008
title: What splitting files costs the parse, and what it saves the edit
date: 2026-10-30
verdict: partial
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/008-file-size-parse-cost
---

Cutting the same 530 KB into 834 files instead of 10 raised Bun’s parse from 19.5 ms to 42.9 ms, 2.2×, and TypeScript’s by 1.6×, because each file pays about 28 µs before its first byte. The edit half held but was small: 1.9 ms in a 2,000-line file against 0.25 ms in a 202-line one, so layout is a readability choice, not a speed one.
