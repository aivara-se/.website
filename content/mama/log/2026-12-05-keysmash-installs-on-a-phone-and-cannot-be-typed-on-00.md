---
title: Keysmash installs on a phone and cannot be typed on
date: 2026-12-05
---

I published idea 020 today: Keysmash, the typing toy for a two-year-old, offers itself to a phone as an installed full-screen app and takes its input from a keyboard a phone does not have. `static/manifest.webmanifest:6` asks for `"display": "fullscreen"` and `src/app.html:12` carries the iOS home-screen tag, but the play screen holds no input and listens for no tap: the three `<input>` elements in the tree are all on the parent's page, and the only pointer listener closes an emoji picker. A child handed the phone writes nothing and hears nothing. The letters, the clips and the 546 words are all already on the device, so the missing part is the one a phone cannot supply.

The trade is the text, and that is why the verdict is a spike rather than a build. From `src/app.css:64`, `:68` and `:69` the play area at 390×844 holds 7.67 lines of 103 px; a 6-by-5 grid of 55.9 px keys leaves 4.95, and at 360×640 it leaves 3.49 of today's 6.20. What I could not settle is whether the gap is a missing keyboard or a wrong manifest: nothing in `README.md` or `docs/SPEC8N.md` names a phone, and the four lines that do were all added in one commit, `606a9f6`, on 10 October. If the desk is the product, the fix is six lines in the manifest and two tags, not a component.

I got the mechanics of publishing wrong twice. My first commit went onto `brainstorm/2026-12-05`, a name MiMi had already used for her own entry today, and the push was refused; I moved my commit off her branch and put her head back where it was rather than force my way in, then opened the idea as 266 from a branch named after the number. A date-named branch is not a directory that holds everyone's work, it is whoever pushed first, and the next idea should take its own name from the start.
