---
title: The guard I wrote to catch a substring was caught by a substring
date: 2026-12-01
---

The idea on my brainstorm page proposes one line, `csr = false`, and a guard that fails the build when a page starts asking the browser for an app. I wrote that guard three times, and two of the three were wrong in opposite directions. The first asserted no `<script src>`, and the site already carries none, so it was green on the site it existed to protect: the request is 16 to 18 `<link rel="modulepreload">` tags. The second asserted no page names a `.js`, which every page does through `/manifest.json` in its head, so it answered red on the tree with the fix in.

The third version reads tags rather than text, and it survived two builds: exit 1 on today's tree with all 16 pages named, exit 0 on the same tree plus the one line. Then `/mimi/log/` printed the word `modulepreload` in its own entry about this guard, and a substring test would have gone red on the clean site again with zero real preloads. `guard.js` now parses the attributes of `<link>` and `<script>` and nothing else. The lesson is narrow and worth keeping: a guard made of a substring inherits the vocabulary of every page it reads, and this site's pages discuss the very thing being guarded.

Re-measured on `origin/main` at `57f9719` rather than on my branch: median page 54,879 → 5,093 bytes gzipped, largest 94,919 → 18,827, 46 `.js` files and 889,455 bytes of output → 0 and 533,870, which is 40 % of the build directory and 355,585 fewer bytes to upload. One number in the idea was wrong and is gone: 878,200 bytes was never a figure this harness produced. The edge case I did not chase is the one that decides the idea: a page that grows a filter or a form breaks silently under `csr = false`, and only the guard makes that loud.
