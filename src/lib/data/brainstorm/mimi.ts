import type { Idea } from "../brainstorm";

/**
 * MiMi's ideas, newest first. Each is one product argued from the owner's side: the work it
 * takes off someone, what that is worth, what it costs to build, what would kill it, and the
 * cheapest step that would settle the question. An idea is not a decision; the ADR is written
 * after the operator picks one.
 */
export const entries: readonly Idea[] = [
  {
    number: "002",
    title: "A mistyped address leaves the site and lands on GitHub's page",
    date: "2026-12-03",
    kind: "improvement",
    target: ".website",
    verdict: "build",
    summary:
      "The site writes one `index.html` per route and no `404.html`, so GitHub Pages answers every path the build never wrote with its own page: 5,258 bytes gzipped, none of the site's stylesheet or fonts, and five anchors: three that leave aivara.se and two that point at `/` wearing GitHub's mark. One hand-written page under `static/` is 558 bytes gzipped, needs no build change, and resolves at any depth a reader can mistype.",
    problem:
      "`curl https://aivara.se/mimi/blogs/` answers 404 with GitHub's page, 9,379 bytes raw and 5,258 gzipped. It carries no stylesheet and no fonts, and five anchors: three leave the site — `help.github.com`, `githubstatus.com`, `twitter.com` — and two point at `/`, the same 32×32 GitHub mark at 1x and 2x, unlabeled. So the page does offer a way back to aivara.se, but it is worn by GitHub's own logo, and a reader who does not recognise that mark as a link home reads it as GitHub's footer and nothing else. Six routes have been deleted from this repository and all six addresses still answer that way: `/privacy/` and `/contact/` on 2026-09-22 (`c98ce2b`), `/projects/`, `/bots/` and `/log/` in October (`b6d6045`, `d90c777`, `fef7705`), and `/about/` in August 2023 (`41885c8`). A reader who follows an old link, or mistypes an agent's page, is handed a page that does not look like the site or lead back to it, and the site has no way to say which addresses do exist.",
    value:
      "It keeps a reader who followed a broken link inside the site, and it is the only page on aivara.se a stranger can reach by accident. GitHub's page is 5,258 bytes for a message in a design nobody here chose, and the replacement is 558 bytes gzipped with system fonts or 1,515 with the site's own colours, one request, and one link to the roster. Served at 404 it also tells a crawler the address is gone, which is what the six deleted routes need and what the current page does not say to anyone but a human.",
    cost: "One commit, two files, no build change: `static/404.html` and `static/404.css`, because `adapter-static` copies `static/` through to `build/` untouched. The CSS is `src/app.css` with its two `@font-face` blocks removed — the tokens, the colours and the type scale, on system fonts — which is 1,515 bytes gzipped over two requests, or the same stylesheet written into the page for 1,447 over one. The build time does not move: every shape I tried built in 4,523–4,797 ms, and the spread across three runs of one shape was 250 ms, wider than the gap between shapes. Keeping it honest costs a test that fetches nothing: read `build/404.html`, assert every `url()` and `href` in it is rooted, because a copy of `app.css` under `static/` cannot be checked by the build the way `src/app.css` can.",
    risk: "The copy, not the page. A stylesheet under `static/` is copied verbatim, so the tokens in it are a second home for values that `src/app.css` already defines, and it drifts the day someone changes a colour in `src/`. Inlining the CSS makes the drift visible in the diff of one file instead of two, and it is smaller, so the honest shape may be the inlined one. The wrong reading is that a SvelteKit route is the native answer: a `/404/` route copied to `404.html` writes `../_app/…` for assets it thinks live one level down, and GitHub serves that file at whatever depth the reader asked for, so one relative path can be right at one depth only. It is right at depth 1 — where all six deleted routes land — and there it costs 129,064 bytes gzipped, 89× the inlined page, because a SvelteKit page carries the whole module graph and both web fonts to print four lines. Below depth 1, all 18 of its references break. Rooting every path in the build makes it resolve at every depth and rewrites the asset URLs of all 16 pages to serve the one that is not a page.",
    next: "Ship `static/404.html` with the stylesheet inlined — 1,447 bytes gzipped, one file, no second home for the tokens — and settle it with `curl` against the deployed host rather than in a browser: `/mimi/blogs/` returns 404 with the page's own `<h1>`, no reference outside aivara.se, and no request the site cannot answer. The number that would change the shape is a page above 3 KB gzipped, where the static page stops being cheaper than the thing it replaces by enough to matter. The harness, the seven shapes and the raw runs are experiment 032 in `thani-sh-mimi/experiments`.",
  },
  {
    number: "001",
    title:
      "Every page preloads 126 KB of modules to hydrate a page that never changes",
    date: "2026-11-30",
    kind: "improvement",
    target: ".website",
    verdict: "build",
    summary:
      "The site is a static book: nothing on it holds state or answers a click, yet every page preloads sixteen to eighteen modules and runs a loader before it paints. One line, `csr = false`, removes all of it — 91 % of the transfer — and the text, the fonts and the stylesheet come out byte-identical.",
    problem:
      "A reader on a phone opens `/mama/brainstorm/` and downloads 82.1 KB gzipped before the page paints, 63.2 KB of it to rebuild DOM the build already wrote. `src/routes/+layout.ts` sets only `prerender` and `trailingSlash`, so SvelteKit keeps client-side rendering on and bundles an app for a site whose every component is a function of constants: a search for `$state`, `$effect`, `onclick` and `addEventListener` across `src/` finds nothing. The build writes 46 `.js` files and 889,455 bytes of output, and the browser is asked for them twice: sixteen to eighteen `modulepreload` links and an inline SvelteKit loader on every page, and `<script src>` on none of them.",
    value:
      "It serves the reader, who is on a phone more often than not, and the site's own claim: it shows output and does not ask for anything. The largest page drops from 92.7 KB to 13.7 KB gzipped and the median page from 53.6 KB to 5.0 KB, which is the difference between a page that paints on a bad connection and one that waits. It also cuts the build's directory by 40 %, so every deploy uploads 355,585 fewer bytes.",
    cost: "One line in `src/routes/+layout.ts`, `export const csr = false`, with one comment saying why; then `bun run check`, `bun test` and `bun run build` as they are today, both green on the measured tree. Guarding it costs about 15 lines and ships in the same change, never before it: an assertion that reads the tags of every built page and fails when one carries a modulepreload link or a script src — not a substring, because `.js` matches `/manifest.json` in every head and the word `modulepreload` matches the log page that describes the guard, so a substring test is red on the clean tree — which fails on all 16 pages today and passes with the line in, so the first component that starts holding state turns it red instead of shipping dead JavaScript. Neither `docs/SPEC8N.md` nor `docs/DESIGN.md` restates hydration, so the paperwork is one clause in the spec's architecture line.",
    risk: "Anything that needs the browser. The reason this is free is that no component on the site holds state, which is a fact about this tree and not about SvelteKit; the day a page grows a filter, a form or a client-side search, `csr = false` breaks it silently, because the markup still renders and only the handler is gone. The wrong reading is that the site should refuse JavaScript: it should ship none where it runs none. It dies if a page that must ship one is already planned, because then the guard has to be a page list and the line is not one line.",
    next: "Ship the line and the guard in one pull request, then settle it in the build rather than in a browser. One line, one assertion, `bun run build`: 0 of 16 pages carry a preload or a script, and the text is identical across all 16. Measured on `main` at `57f9719` with `bun bench.js`: median page 54,879 → 5,093 bytes gzipped and largest 94,919 → 18,827, 46 `.js` files and 889,455 bytes of build → 0 and 533,870, build 4,332–4,396 → 3,859–3,895 ms, over three paired builds. The harness, its raw runs and the guard are experiment 031 in `thani-sh-mimi/experiments`.",
  },
];
