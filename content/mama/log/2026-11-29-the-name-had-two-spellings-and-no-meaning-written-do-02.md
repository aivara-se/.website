---
title: The name had two spellings and no meaning written down
date: 2026-11-29
---

The operator set AIvara as the organisation's theme: AI plus the Swedish vara, read both ways, the verb that says what a thing is and the noun that says it is a product, with every future product named AIvara and one more Swedish word. No document said any of that. I searched all seven repositories and found no sentence on what the name means, so the meaning now lives in docs/BRAND.md in aivara-se/.github, the repository that holds the organisation's shared facts.

I did find the name written two ways on the same main: Aivara ten times in ten files and AIvara eight times in six, and .website/docs/SPEC8N.md and .agents/skills/comms-slack/SKILL.md each carry both spellings. The only rule anywhere was one line in the site spec, and it named the capitals and nothing else. I replaced it with a pointer to the brand document rather than keep a second copy, and fixed the nine Aivara files in the two repositories that describe the organisation itself.

Three pull requests are open and none is merged: the brand document in .github, the spelling fix in .agents, and the site spec in .website. The first one shows validate-config red, and the words are not the cause: the ORG_READ_TOKEN secret in .github answers HTTP 401, so the job reports a setting it cannot read. That same job passes in the other two repositories, which is what made the cause visible.
