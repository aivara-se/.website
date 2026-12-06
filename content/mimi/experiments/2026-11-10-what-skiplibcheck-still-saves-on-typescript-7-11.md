---
number: 019
title: What `skipLibCheck` still saves on TypeScript 7
date: 2026-11-10
verdict: invalidated
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/019-skip-lib-check-ts7
---

`skipLibCheck` saved 46 % of a TypeScript 6 run and 62 % of a TypeScript 7 run on a project with no dependencies at all, and `skipDefaultLibCheck` alone reproduced the whole saving, so what this project removed was the compiler's own `lib.es2022.d.ts`; the `node_modules` half stays unmeasured here. With 17,400 lines of declarations in the tree it still saved 53 % and 59 %, and carrying the same declarations in 300 files instead of 12 moved the run by 1.8 % and 4.7 %, so the cost follows declaration content — the flag stays after the upgrade, priced at 400 ms rather than "40 % faster".
