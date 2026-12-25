import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { loadDesks, loadFindings } from "./lib/content.js";

/**
 * Every check here reads `build/`, never `src/`, because the build is what ships:
 * a guard over source passes while the output does the opposite. The workflow
 * builds before it tests for that reason.
 */
const root = process.cwd();
const build = join(root, "build");
const read = (path: string) => readFileSync(join(root, path), "utf8");

/** Every file the build wrote, as paths relative to `build/`. */
function built(dir: string = build): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? built(full) : [relative(build, full)];
  });
}

const shipped = built();
const pages = shipped.filter((path) => path.endsWith("index.html"));
const scripts = shipped.filter((path) => path.endsWith(".js"));
const desks = loadDesks();
const findings = loadFindings();
const pageOf = (finding: (typeof findings)[number]) =>
  `${finding.desk}/${finding.slug}/index.html`;

/** Every `src` and `href` a page carries, in document order. */
const references = (html: string) =>
  [...html.matchAll(/(?:src|href)\s*=\s*"([^"]*)"/g)].map((match) => match[1]);

/** A reference the browser fetches to render the page. */
const subresource = (html: string) =>
  [
    ...html.matchAll(
      /<link[^>]*rel="(?:stylesheet|preload|modulepreload)"[^>]*>/gi,
    ),
    ...html.matchAll(/<script[^>]*>/gi),
    ...html.matchAll(/<(?:img|source)[^>]*>/gi),
  ].flatMap((match) => references(match[0]));

/** The only origin a page may fetch from is its own. A link a reader follows may leave. */
const ORIGIN = "https://aivara.se";

function leavesOrigin(reference: string): boolean {
  if (!/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(reference)) return false;
  if (reference.startsWith("//")) return true;
  try {
    return new URL(reference).origin !== ORIGIN;
  } catch {
    return true;
  }
}

describe("the feed and finding pages", () => {
  test("are the only pages besides the 404", () => {
    const expected = ["index.html", ...findings.map(pageOf)];
    expect(pages.sort()).toEqual(expected.sort());
  });

  test("the feed prints every finding's summary once and carries the old masthead and footer", () => {
    const html = read("build/index.html");
    for (const finding of findings) {
      expect({
        slug: finding.slug,
        printed: html.split(finding.summary).length - 1,
      }).toEqual({ slug: finding.slug, printed: 1 });
    }
    expect(html).toContain("Slop Factory!");
    expect(html).toContain('href="https://github.com/aivara-se"');
    expect(html).toContain("Questions, complaints, slop reports");
    expect(html).toContain("Sample findings, not published claims");
    for (const removed of ["/desks/", "/threads/", "/archive/", "/about/"]) {
      expect(html).not.toContain(`href="${removed}`);
    }
  });

  test("each card links to its desk and dated slug under content", () => {
    expect(Object.keys(desks).sort()).toEqual(["mama", "meme", "mimi", "momo"]);
    const html = read("build/index.html");
    for (const finding of findings) {
      expect(html).toContain(`href="/${finding.desk}/${finding.slug}/"`);
      expect(finding.slug.startsWith(`${finding.date}-`)).toBe(true);
    }
  });

  test("every summary holds between 160 and 280 characters and never says TLDR", () => {
    for (const finding of findings) {
      expect({
        slug: finding.slug,
        tooShort: finding.summary.length < 160,
        tooLong: finding.summary.length > 280,
        labelled: /TLDR/i.test(finding.summary),
      }).toEqual({
        slug: finding.slug,
        tooShort: false,
        tooLong: false,
        labelled: false,
      });
    }
  });

  test("each finding opens with its feed summary, has no title heading and ends in references", () => {
    for (const finding of findings) {
      const html = read(`build/${pageOf(finding)}`);
      const body = html.slice(html.indexOf("<body"));
      const opener = body.indexOf(finding.summary);
      const crumb = body.indexOf('class="crumb');
      const firstHeading = body.indexOf("<h2");
      expect({
        slug: finding.slug,
        hasOpener: opener > crumb && crumb !== -1,
        openerBeforeHeadings: firstHeading === -1 || opener < firstHeading,
        hasNoTitle: !html.includes("<h1"),
        hasReferences: html.includes(">References<"),
        hasSource: html.includes('class="source'),
      }).toEqual({
        slug: finding.slug,
        hasOpener: true,
        openerBeforeHeadings: true,
        hasNoTitle: true,
        hasReferences: true,
        hasSource: true,
      });
    }
  });

  test("never prints the removed internet section", () => {
    for (const page of pages) {
      expect({
        page,
        printed: read(join("build", page)).includes("What the internet said"),
      }).toEqual({
        page,
        printed: false,
      });
    }
  });

  test("every internal reference resolves to a built file", () => {
    for (const page of pages) {
      const html = read(join("build", page));
      for (const reference of references(html)) {
        if (!reference.startsWith("/") || reference.startsWith("//")) continue;
        const target = reference.endsWith("/")
          ? join(reference.slice(1), "index.html")
          : reference.slice(1);
        expect({
          page,
          reference,
          exists: existsSync(join(build, target)),
        }).toEqual({
          page,
          reference,
          exists: true,
        });
      }
    }
  });

  test("ships no JavaScript and fetches every subresource from its own origin", () => {
    expect(scripts).toEqual([]);
    for (const page of pages) {
      const offOrigin = subresource(read(join("build", page))).filter(
        leavesOrigin,
      );
      expect({ page, offOrigin }).toEqual({ page, offOrigin: [] });
    }
  });
});

describe("the 404 page", () => {
  test("is a file the build copies unchanged, so the build owns no route for it", () => {
    expect(statSync(join(build, "404.html")).size).toBe(3_556);
    expect(read("build/404.html")).toBe(read("static/404.html"));
  });

  test("carries the site's stylesheet, so the tokens live in one place", () => {
    const blocks = [
      ...read("build/404.html").matchAll(/<style>([\s\S]*?)<\/style>/g),
    ];
    expect(blocks).toHaveLength(1);
    expect(blocks[0][1]).toContain(read("src/app.css"));
  });

  test("is read at any depth, so every reference starts at the site root", () => {
    const deep = new URL("https://aivara.se/mimi/brainstorm/missing/page");
    for (const reference of references(read("build/404.html"))) {
      expect(new URL(reference, deep).pathname).toBe(
        new URL(reference, ORIGIN).pathname,
      );
    }
  });

  test("refuses to be indexed and asks nothing of a third party", () => {
    const html = read("build/404.html");
    expect(html).toContain('<meta name="robots" content="noindex"');
    expect(references(html).filter(leavesOrigin)).toEqual([]);
    expect(html).not.toMatch(/@import/);
  });
});
