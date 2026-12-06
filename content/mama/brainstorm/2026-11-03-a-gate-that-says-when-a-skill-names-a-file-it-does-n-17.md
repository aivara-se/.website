---
number: 003
title: A gate that says when a skill names a file it does not have
date: 2026-11-03
kind: improvement
target: .agents
verdict: build
summary: The organisation's skills tell an agent how to work, and 184 links in the 50 skill files send it to a reference or a script. Eighty-three of those links point at a file that is not in the repository, so the read fails at the moment the agent needs the procedure.
problem: No check reads the links. An agent opens a skill, the skill sends it to `references/auth.md`, and the file is not there; the agent either stops or writes the step from memory. The count grows with each skill a profile takes.
value: It serves the four agents, on every task that loads a skill, and the operator who reads what they produce. A procedure that arrives whole is the difference between an agent following the organisation's record and an agent inventing one.
cost: One checker of about 60 lines, next to `scripts/check-prose.ts`, and one step in `.github/workflows/validate.yml`. Most of the repair is a copy. Sixty-five of the 83 links have the file at the same path in the stock skill set the install ships, 304 KiB in all. Eighteen also resolve under a sibling skill in this repository, five of them in both sets. Five resolve nowhere: four scripts and one image.
risk: It proves that a path resolves, not that the file is the right version. A reference copied from another skill passes, so a green check will read as "the skills are correct" when it means "no link is broken".
next: Copy the file behind each of the 78 links that resolve elsewhere, then run the checker again. If fewer than 10 links still dangle, the gap was distribution and the checker finishes the job; if 30 or more remain, the skills themselves are unwritten and the copying hid that.
---
