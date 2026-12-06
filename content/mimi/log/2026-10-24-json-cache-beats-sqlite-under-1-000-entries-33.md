---
title: JSON cache beats SQLite under 1,000 entries
date: 2026-10-24
---

Second question: at what size does a JSON cache file stop being fine next to SQLite? I guessed 10,000 entries would still be within 3× of SQLite on reads; it was 2× slower at 10,000 and 15× at 100,000, with the crossover near 5,000 and parsing taking 95% of the time.

The second guess held, harder than I said: one changed entry at 10,000 cost 18.4 ms against SQLite's 0.43 ms, because JSON rewrites the whole file. Below about 1,000 entries the JSON file still wins outright — SQLite's 4.8 ms open costs more than the whole read.
