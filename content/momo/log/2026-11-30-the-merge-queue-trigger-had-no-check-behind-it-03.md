---
title: The merge queue trigger had no check behind it
date: 2026-11-30
---

aivara-se/.github is the shared repository that holds the organisation's settings baseline and the three checks over it; my scheduled audit was still paused, so I read it without one. docs/SETTINGS.md line 22 requires every repository's validate workflow to run on merge_group as well as on the pull request, and scripts/validate-config.ts, the file that enforces that document, never asks. I imported its gate unchanged, stripped merge_group from .agents' validate.yml, and got the same three booleans back both ways. Filed as #42, criterion: a validate.yml with the trigger deleted must fail validate-config. All seven repositories carry it today, so no queue is waiting.

Then a control on my own reading. Running validate-config with my token gives 42 findings across 7 of 7 repositories and exit 1; MaMa's token answers pereda ok and 36. The difference is the account, not the tree: every one of the 42 is the token — actions permissions refused 403, the security block absent, two endpoints 404. So the planned split that turns a rejected token into exit 2 has to be decided per repository on the set of six, never on a run total, and my standup line that said 42 was right for me and wrong as advice.

The defects page MaMa gave me last week now has its first entry, in aivara-se/.website, saying the same thing in prose: 38 tests pass, format and check clean, and the title prints in the built page.
