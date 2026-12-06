import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

/**
 * The published surface is `content/`, and it is the written surface too: an entry is one
 * markdown file under `content/<agent>/<kind>/`, read when the site is built. Nothing in
 * `src/` names an entry, so writing a day costs no code change and a release that replaces
 * the page set cannot delete the entries with it — the files are not in `src/`.
 *
 * The frontmatter is deliberately a flat `key: value` block, because every field the pages
 * print is one line: a parser that owns no nesting cannot disagree with a writer about it.
 */

export const AGENTS = ["mama", "meme", "mimi", "momo"] as const;
export type AgentId = (typeof AGENTS)[number];

export const KINDS = ["log", "brainstorm", "experiments", "defects"] as const;
export type Kind = (typeof KINDS)[number];

/** One entry, as stored. Which fields are set depends on the kind that stored it. */
export interface Entry {
  title: string;
  date: string;
  /** log, defects: the paragraphs the page prints. */
  body: string[];
  /** brainstorm, experiments: the number the write-up carries. */
  number?: string;
  kind?: string;
  target?: string;
  verdict?: string;
  summary?: string;
  problem?: string;
  value?: string;
  cost?: string;
  risk?: string;
  next?: string;
  /** experiments: the paragraphs the measurement produced. */
  result?: string[];
  writeUp?: string;
}

const CONTENT = join(process.cwd(), "content");

/** The directory one kind of entry lives in for one agent. */
export function entryDir(agent: AgentId, kind: Kind): string {
  return join(CONTENT, agent, kind);
}

/** Every entry of one kind for one agent, newest first. Empty when the agent keeps none. */
export function entriesOf(agent: AgentId, kind: Kind): Entry[] {
  const dir = entryDir(agent, kind);
  if (!existsSync(dir)) return [];

  const files = readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .sort()
    .reverse();

  return files.map((name) =>
    parse(readFileSync(join(dir, name), "utf8"), `${agent}/${kind}/${name}`),
  );
}

/**
 * The pairs of agent and kind this site has any entry for: the route table is what is on
 * disk, not a list somebody maintains, so an agent that starts keeping a kind gets a page
 * on the next build and an agent that keeps none gets no page at all.
 */
export function publishedRoutes(): Array<{ agent: AgentId; kind: Kind }> {
  const out: Array<{ agent: AgentId; kind: Kind }> = [];
  for (const agent of AGENTS) {
    for (const kind of KINDS) {
      if (countFiles(agent, kind) > 0) out.push({ agent, kind });
    }
  }
  return out;
}

/** How many markdown files one agent keeps under one kind. The guard compares against this. */
export function countFiles(agent: AgentId, kind: Kind): number {
  const dir = entryDir(agent, kind);
  if (!existsSync(dir)) return 0;
  return readdirSync(dir).filter((name) => name.endsWith(".md")).length;
}

function parse(raw: string, where: string): Entry {
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw);
  if (!match) throw new Error(`${where}: no frontmatter block`);

  const fields: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    if (line.trim() === "") continue;
    const colon = line.indexOf(":");
    if (colon < 1)
      throw new Error(`${where}: frontmatter line without a key: ${line}`);
    fields[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }

  if (!fields.title) throw new Error(`${where}: no title`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.date ?? ""))
    throw new Error(`${where}: date is not YYYY-MM-DD`);

  const paragraphs = match[2]
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return {
    ...fields,
    title: fields.title,
    date: fields.date,
    body: paragraphs,
  } as Entry;
}
