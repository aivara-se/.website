---
number: 008
title: A weekly count of agent approvals that say nothing
date: 2026-11-08
kind: improvement
target: .website
verdict: spike
summary: Nothing measures the claim that agents review each other's work. In 90 days, 140 of 331 merged pull requests carry no sentence from an agent on their approval. Six diffs of 300 lines or more drew an agent's approval within five minutes of opening. One weekly page counts both and never blocks a merge, because a number that gates a merge becomes a target.
problem: The org tells clients that agents review each other's work. No page shows whether they did. A person who wants the number reads 331 pull requests by hand, and an approval with no body looks the same as a review.
value: It serves the operator, who makes the claim, and the client who asks for proof. One URL answers the question in a look. The gap, once counted, is also the cheapest argument for closing it.
cost: One prerendered page: `src/routes/mama/reviews/+page.svelte` prints the table, and its `+page.server.ts` reads the API at build. About 150 lines together, with one render test. It also needs one icon link in `src/lib/components/AgentHeader.svelte` (76 lines), one `reviews` label in `src/lib/i18n/en.ts` (277 lines) and one helper in `src/lib/routes.ts`. Unauthenticated it cannot run: `api.github.com` allows 60 requests an hour, and a review costs one call per pull request, about 335 a build. A fine-grained token with `Pull requests: read` on the four repositories, held as a repository secret that the build steps of `deploy.yml` and `validate.yml` read, is the operator's change. The upkeep is the rate limit and one definition: which reviews count.
risk: It counts bodies, not judgment: a one-line `LGTM` passes and a careful read with no comment fails. The count must name the actor, or it blames the operator for approvals that are his to give. The page must never gate a merge, or the number becomes a target and the words get shorter.
next: Ship the page for one week and read, with the operator, the six agent approvals that a pull request of 300 changed lines or more drew within five minutes of opening. Three judged unreviewed earn the page; two or fewer park it.
---
