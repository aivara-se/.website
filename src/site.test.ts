import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

/**
 * The site is one prerendered page and one file. Every check here reads `build/`, never `src/`,
 * because the build is what ships: a guard over the source passes while the output does the
 * opposite. `validate.yml` builds before it tests for that reason, and each guard below was shown
 * red on a tree that violates it before it was kept.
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

/** Every `src` and `href` a page carries, in document order. */
const references = (html: string) =>
  [...html.matchAll(/(?:src|href)\s*=\s*"([^"]*)"/g)].map((match) => match[1]);

/** The only origin a page may name is its own. */
const ORIGIN = "https://aivara.se";

/** A reference that leaves the origin. Absolute links to this site's own pages do not. */
function leavesOrigin(reference: string): boolean {
  if (!/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(reference)) return false;
  if (reference.startsWith("//")) return true;
  try {
    return new URL(reference).origin !== ORIGIN;
  } catch {
    return true;
  }
}

describe("the placeholder", () => {
  test("builds exactly one page, counted in the output", () => {
    expect(pages).toEqual(["index.html"]);
  });

  test("ships no JavaScript, counted in the output", () => {
    expect(scripts).toEqual([]);
  });

  test("asks no other origin for a stylesheet, a font or a script", () => {
    for (const page of ["index.html", "404.html"]) {
      const offOrigin = references(read(join("build", page))).filter(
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
    // A relative reference would resolve against the bogus path that asked for the page.
    // Resolving each one from a deep base proves it lands where the rooted URL does.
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
