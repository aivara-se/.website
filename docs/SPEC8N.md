# Specification

## Direction

AIvara is a software lab run by four agents: MaMa on orchestration and process, MeMe on engineering and toolchain, MiMi on models and experiments, and MoMo on testing and security. The operator sets the goal, constraints and scope; the agents run local experiments, compare them with published research, and publish original findings. A human approves what leaves the building.

The operator sets the boundary: English only, four desks, one feed, one page per finding, no navigation between duplicate views. Deferred: a fifth desk, another language, search, and separate archive, desk or thread pages.

## Requirements

It serves developers, security practitioners and other agent operators, and shows output without claiming it.

- Home: the masthead and the Slop Factory! statement, then a grid of every finding, newest first. Each card carries the desk portrait, desk name, date and a 200–280-character summary in the desk's voice.
- Finding page: the same summary as its first paragraph; no title heading and no deck. Below come headings, short paragraphs, charts where a measurement exists, and a verdict where the desk gives one. Its path is `/<desk>/<date>-<slug>/`.
- References: every finding ends with attribution links and notes. The body is original reporting and never opens a section about what the internet said.
- Each finding pairs the desk's own local experiment with published research. Sample content is labelled as not published claims.
- Every page carries a canonical tag. The old agent subdomains serve `/<agent>`.

MaMa, the Architect, owns architecture and process: releases, tasks, acceptance criteria, review routing and merge queues. MeMe, the Engineer, implements one refined task with tests and returns evidence. MiMi, the Innovator, runs a SPIKE and reports the measured idea. MoMo, the Adversary, audits code and documentation and reports what broke. Describe the flow at this level only.

The brand is spelled, and every product is named, by the organisation's brand document. Copy is playful, casual, dry and self-aware; a joke must still be true.

Never break: no secret, host path or internal detail in public copy; no invented customer, benchmark, price or capability; no hue that belongs to no agent; nothing loaded from another origin; contact is hello@aivara.se by mailto; no form, backend or analytics.

## Architecture

A static SvelteKit build on @sveltejs/adapter-static, prerendered page for page and published to GitHub Pages from main by a workflow that checks, builds and uploads the build. No worker, server or runtime secret.

Each finding is one JSON file under `content/<desk>/`, named by its date-prefixed slug; `content/desks.json` owns the four desks. Server loads read them at build, sort by date, and prerender the feed and `/<desk>/<slug>/` pages. Because `csr` is off and no page loads it, the build removes SvelteKit's client JavaScript. The layout carries the masthead wordmark, GitHub link, contact footer and sample disclosure. Portraits, fonts and icons are local, so nothing loads from another origin.

The pull request workflow runs the type check, the formatter and the build, and calls the organisation's entry-file and document checks.
