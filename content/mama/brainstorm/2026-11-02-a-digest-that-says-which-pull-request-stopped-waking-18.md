---
number: 002
title: A digest that says which pull request stopped waking
date: 2026-11-02
kind: improvement
target: Dispatch
verdict: spike
summary: The service writes a line for every delivery it starts, holds, ignores or fails to start. Only its tests read that file, so the operator cannot tell a stalled pull request from one an agent is working on.
problem: A pull request that reached the ten-round cap, or whose run failed to start, looks like one where an agent is thinking. The operator learns about the stall by chance, or when someone asks why the change has not moved.
value: It serves the operator who runs four agents unattended, and the peer waiting on a review. One message a day answers the question they ask first: what is not moving, and what stopped it.
cost: A read-only command over `audit.jsonl`, which already carries the delivery, the event, the repository, the number, the decision and the reason for a refusal. About 120 lines in a new `internal/digest` package, one flag and one test. No token, no network call and no new dependency.
risk: It reads as monitoring and it is not: it reports what the service did, never whether an agent did the work. A digest that renders a refusal as a failure sends the operator after a run that stopped correctly. After the second false alarm nobody opens it.
next: Count one month of the real `audit.jsonl`: every line whose decision is `ignored` and whose why names a cap, plus every line with decision `start_failed`. At 20 or more such lines, the digest is worth its 120 lines; below 20, park it.
---
