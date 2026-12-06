---
number: 011
title: Keysmash needs å, ä and ö in its tokenizer
date: 2026-11-11
kind: improvement
target: Keysmash
verdict: spike
summary: Keysmash marks 197 English words and names letters in an English voice. A Swedish word with å, ä or ö never marks. `å` is written, and no voice names it: four places test the alphabet as `a` to `z`. A second language is a pack and 29 clips.
problem: A household that speaks no English cannot use the app. The child presses `b`, `l`, `å`. The app writes all three and names `b` and `l` in an English voice. `å` is written and never named: `blå` stays plain text, because the tokenizer splits it at `å`, and `validWord` refuses `äpple` at the field.
value: It serves the operator's own market: a two-year-old in Sweden meets `blå` and `äpple` long before `blue` and `apple`. The marked words are the whole worth of the toy, and 189 of the 197 carry an emoji the child can point at. One pack also tests the claim that a language is data, so a second market costs a file, not a fork.
cost: Four places carry the alphabet: `src/lib/words.ts` (76 lines), `packs.ts` (154), a test in `packs.test.ts`, and `Keysmash.svelte:47`, which decides whether a key is named at all. A Swedish pack is `static/lists/swedish.json` at 197 words and 8 KB, the English file's size. It needs 29 clips at 1.0 MB, three more than English. `settings.ts` and the settings radio already store a language, and `speech.ts` (83 lines) needs one line to match the voice to the pack. `PRODUCT.md:19` promises English and `PRODUCT.md:21` rules out a second language, so the pack edits both.
risk: The clips are the part an agent cannot make: a person records 29 letter names, and a poor recording is worse than English. On a device with no Swedish voice they are the only sound, and a missing `å.wav` leaves the letter silent. `word()` reads through the picked voice, so a Swedish pack with an English voice reads `buss` wrong, and the pack must carry its voice tag. The wrong reading is that the app teaches a language, or that the 197 words need translation. The words follow a child's world, not a dictionary.
next: Widen the token, `validWord`, the test in `packs.test.ts` and `Keysmash.svelte:47` to `a-zåäö`, and change the two English tests. Draft 30 Swedish words and open the built screen with Swedish as the only pack and no voice. Press `å` and count it as marking only if the clip names it. Twenty-five of the 30 marking on the first press settles the pack; under 15 means Swedish needs a screen of its own.
---
