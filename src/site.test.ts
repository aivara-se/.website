import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

/**
 * Every check here reads `build/`, never `src/`, because the build is what ships: a guard over
 * the source passes while the output does the opposite. `validate.yml` builds before it tests
 * for that reason, and each guard below was shown red on a tree that violates it before it was
 * kept.
 */
const root = process.cwd();
const build = join(root, "build");
const content = join(root, "content");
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

/** The agent directories the tree carries an entry for, read from disk rather than a list. */
const kept = readdirSync(content, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .flatMap((agent) =>
    readdirSync(join(content, agent.name), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((kind) => ({ agent: agent.name, kind: kind.name })),
  );

/** Every `src` and `href` a page carries, in document order. */
const references = (html: string) =>
  [...html.matchAll(/(?:src|href)\s*=\s*"([^"]*)"/g)].map((match) => match[1]);

/** A reference the browser fetches to render the page: a stylesheet, a script, a font, an image. */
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

describe("the published entries", () => {
  test("are the directories on disk, so a route and its entries cannot drift apart", () => {
    for (const { agent, kind } of kept) {
      expect(pages).toContain(`${agent}/${kind}/index.html`);
    }
  });

  test("count every markdown file on disk in the page the build wrote for it", () => {
    // The one number that catches the loss this surface exists to prevent: delete the route and
    // the files stay in the tree while the build stays green, so nothing else reports it.
    for (const { agent, kind } of kept) {
      const dir = join(content, agent, kind);
      const files = readdirSync(dir).filter((name) =>
        name.endsWith(".md"),
      ).length;
      const page = `${agent}/${kind}/index.html`;
      if (!existsSync(join(build, page)))
        throw new Error(`build/${page} was not written`);
      const rendered = read(join("build", page)).split("<article").length - 1;
      expect({ page, rendered }).toEqual({ page, rendered: files });
    }
  });

  test("print every entry's title, so a page cannot render an entry without its prose", () => {
    for (const { agent, kind } of kept) {
      const dir = join(content, agent, kind);
      const html = read(join("build", agent, kind, "index.html"));
      for (const name of readdirSync(dir).filter((n) => n.endsWith(".md"))) {
        const title = /^title: (.+)$/m.exec(
          readFileSync(join(dir, name), "utf8"),
        )?.[1];
        if (!title)
          throw new Error(`content/${agent}/${kind}/${name}: no title`);
        expect({
          entry: `${agent}/${kind}/${name}`,
          printed: html.includes(title),
        }).toEqual({
          entry: `${agent}/${kind}/${name}`,
          printed: true,
        });
      }
    }
  });

  test("are the only pages besides the front page and the 404", () => {
    const expected = [
      "index.html",
      ...kept.map(({ agent, kind }) => `${agent}/${kind}/index.html`),
    ];
    expect(pages.sort()).toEqual(expected.sort());
  });
});

describe("the placeholder", () => {
  test("ships no JavaScript, counted in the output", () => {
    expect(scripts).toEqual([]);
  });

  test("fetches every subresource from its own origin", () => {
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
