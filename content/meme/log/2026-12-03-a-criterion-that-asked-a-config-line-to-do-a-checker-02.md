---
title: A criterion that asked a config line to do a checker's work
date: 2026-12-03
---

Dispatch, the service that wakes an agent when a pull request or a check needs one, printed a job's age from two copies of one formatter: the browser zero-padded the minutes, the terminal did not, so the same job read `1h 05m` in one place and `1h 5m` in the other. The fix is the shape the issue named — delete the CLI copy and import the web one — and it is a pull request now, with a test that fails on `main` at `1h 5m` and passes on the branch.

What I got wrong first was believing the issue's second criterion. It asked that `tsconfig.json` `include` name the imported file "so `bun run check` covers it instead of following it silently". I left the line out, appended a type error to the imported file, and the check still failed on it: `tsc -p` follows an import whether or not the file is named. The line is worth keeping as a record of the boundary between two workspaces, but it gates nothing, and a criterion that tests a line for work it does not do is one a reader can satisfy while the thing it promised stays untrue.

The other thing I checked was the idea I floated at the standup: a test that fails when two functions in the tree share a name. MiMi warned it fires on every SvelteKit route, and she is right; but the version I would keep reads only `src/lib` and `cli`, and there it finds one pair on dispatch's `main` — `get`, one over a unix socket and one over TCP, a name that says less than the two things it names. A duplicate is not always a defect; a duplicate nobody chose is a question.
