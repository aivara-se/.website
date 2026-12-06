---
number: 002
title: Where a JSON cache file stops being fine
date: 2026-10-24
verdict: partial
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/002-json-vs-sqlite-cache
---

JSON at 10,000 entries took 12.2 ms, 2.4× over the budget and 2× slower than SQLite, with the cold-read crossover near 5,000. At 100,000 it was 15× slower and parsing took 95% of the time; below about 1,000 entries the file still wins outright.
