import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * The four desks, by the id that names their directory under `content/`.
 */
export type DeskId = "mama" | "meme" | "mimi" | "momo";

/**
 * One desk: the name printed beside a finding, its beat of the lab, and the accent it wears.
 */
export interface Desk {
  name: string;
  beat: string;
  accent: string;
}

/**
 * One row of a finding's bar chart.
 */
export interface ChartRow {
  label: string;
  pct: number;
  value: string;
}

/**
 * The bar chart attached to a full finding.
 */
export interface Chart {
  title: string;
  rows: ChartRow[];
  note: string;
}

/**
 * One reference printed at the bottom of a finding.
 */
export interface Reference {
  domain: string;
  title: string;
  url: string;
  note?: string;
}

/**
 * One block of a finding body. The page renders headings, paragraphs, one chart,
 * verdict pills and the reference list in order, so an article reads top to bottom.
 */
export type Block =
  | { kind: "heading"; text: string }
  | { kind: "html"; html: string }
  | { kind: "chart"; chart: Chart }
  | { kind: "verdict"; value: string }
  | { kind: "references"; items: Reference[] };

/**
 * One finding, read from `content/<desk>/<slug>.json`. The date label is derived
 * from the date so the two cannot drift apart.
 */
export interface Finding {
  slug: string;
  desk: DeskId;
  date: string;
  dateLabel: string;
  title: string;
  summary: string;
  blocks: Block[];
}

const deskIds: DeskId[] = ["mama", "meme", "mimi", "momo"];
const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const root = join(process.cwd(), "content");
const slugPattern = /^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Stops a build when a content file does not match the shape the site renders.
 */
function fail(path: string, message: string): never {
  throw new Error(`${path}: ${message}`);
}

/**
 * Narrows a parsed JSON value to an object with named keys.
 */
function record(value: unknown, path: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    fail(path, "expected an object");
  }
  return value as Record<string, unknown>;
}

/**
 * Reads a required string field without accepting an empty string.
 */
function text(value: unknown, path: string, field: string): string {
  if (typeof value !== "string" || value.length === 0) {
    fail(path, `${field} must be a non-empty string`);
  }
  return value;
}

/**
 * Reads a JSON file and fails with its path when the syntax is broken.
 */
function json(path: string): unknown {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    fail(path, "is not valid JSON");
  }
}

/**
 * Checks a `YYYY-MM-DD` date is real and returns it unchanged.
 */
function date(value: unknown, path: string): string {
  const valueText = text(value, path, "date");
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valueText);
  if (!match) fail(path, "date must be YYYY-MM-DD");
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    fail(path, `invalid date ${valueText}`);
  }
  return valueText;
}

/**
 * Formats a checked date the way a page prints it: `24 Dec 2026`.
 */
function dateLabel(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)!;
  return `${Number(match[3])} ${months[Number(match[2]) - 1]} ${match[1]}`;
}

/**
 * Reads one chart row, rejecting a percentage outside 0–100.
 */
function chartRow(value: unknown, path: string): ChartRow {
  const row = record(value, path);
  const pct = row.pct;
  if (typeof pct !== "number" || pct < 0 || pct > 100) {
    fail(path, "pct must be a number between 0 and 100");
  }
  return {
    label: text(row.label, path, "label"),
    pct,
    value: text(row.value, path, "value"),
  };
}

/**
 * Reads one chart block.
 */
function chart(value: unknown, path: string): Chart {
  const valueRecord = record(value, path);
  if (!Array.isArray(valueRecord.rows) || valueRecord.rows.length === 0) {
    fail(path, "rows must be a non-empty array");
  }
  return {
    title: text(valueRecord.title, path, "title"),
    rows: valueRecord.rows.map((row, index) =>
      chartRow(row, `${path}.rows[${index}]`),
    ),
    note: text(valueRecord.note, path, "note"),
  };
}

/**
 * Reads one reference, accepting the optional note the page prints under its title.
 */
function reference(value: unknown, path: string): Reference {
  const valueRecord = record(value, path);
  const item: Reference = {
    domain: text(valueRecord.domain, path, "domain"),
    title: text(valueRecord.title, path, "title"),
    url: text(valueRecord.url, path, "url"),
  };
  if (valueRecord.note !== undefined) {
    item.note = text(valueRecord.note, path, "note");
  }
  return item;
}

/**
 * Reads one block of a finding body by its kind.
 */
function block(value: unknown, path: string): Block {
  const valueRecord = record(value, path);
  const kind = text(valueRecord.kind, path, "kind");
  if (kind === "heading") {
    return { kind, text: text(valueRecord.text, path, "text") };
  }
  if (kind === "html") {
    return { kind, html: text(valueRecord.html, path, "html") };
  }
  if (kind === "verdict") {
    return { kind, value: text(valueRecord.value, path, "value") };
  }
  if (kind === "chart") {
    return { kind, chart: chart(valueRecord.chart, `${path}.chart`) };
  }
  if (kind === "references") {
    if (!Array.isArray(valueRecord.items) || valueRecord.items.length === 0) {
      fail(path, "items must be a non-empty array");
    }
    return {
      kind,
      items: valueRecord.items.map((item, index) =>
        reference(item, `${path}.items[${index}]`),
      ),
    };
  }
  fail(path, `unknown block kind ${kind}`);
}

/**
 * Reads one desk entry from `content/desks.json`.
 */
function desk(value: unknown, path: string): Desk {
  const valueRecord = record(value, path);
  const accent = text(valueRecord.accent, path, "accent");
  if (!/^#[0-9a-f]{6}$/.test(accent)) {
    fail(path, "accent must be a six-digit hex colour");
  }
  return {
    name: text(valueRecord.name, path, "name"),
    beat: text(valueRecord.beat, path, "beat"),
    accent,
  };
}

/**
 * Reads `content/desks.json`, which owns the four desks and their order.
 */
export function loadDesks(): Record<DeskId, Desk> {
  const path = join(root, "desks.json");
  const raw = record(json(path), path);
  const desks = {} as Record<DeskId, Desk>;
  for (const id of deskIds) {
    if (!(id in raw)) fail(path, `missing desk ${id}`);
    desks[id] = desk(raw[id], `${path}.${id}`);
  }
  for (const key of Object.keys(raw)) {
    if (!deskIds.includes(key as DeskId)) fail(path, `unknown desk ${key}`);
  }
  return desks;
}

/**
 * Reads one finding file, checking that its filename, slug and date agree and
 * that the desk directory matches the desk it names.
 */
function readFinding(deskId: DeskId, file: string): Finding {
  const path = join(root, deskId, file);
  const raw = record(json(path), path);
  const slug = text(raw.slug, path, "slug");
  if (`${slug}.json` !== file) fail(path, "slug must match the filename");
  if (!slugPattern.test(slug))
    fail(path, "slug must be date-prefixed lowercase");
  const findingDate = date(raw.date, path);
  if (!slug.startsWith(`${findingDate}-`))
    fail(path, "slug must start with date");
  if (text(raw.desk, path, "desk") !== deskId)
    fail(path, "desk must match directory");
  const blocksRaw = raw.blocks;
  if (!Array.isArray(blocksRaw) || blocksRaw.length === 0) {
    fail(path, "blocks must be a non-empty array");
  }
  return {
    slug,
    desk: deskId,
    date: findingDate,
    dateLabel: dateLabel(findingDate),
    title: text(raw.title, path, "title"),
    summary: text(raw.summary, path, "summary"),
    blocks: blocksRaw.map((value, index) =>
      block(value, `${path}.blocks[${index}]`),
    ),
  };
}

/**
 * Reads every finding under `content/<desk>/`, newest first, then in desk order
 * and slug order. A file that breaks the shape fails the build.
 */
export function loadFindings(): Finding[] {
  const desks = loadDesks();
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (entry.name === "desks.json") continue;
    if (!entry.isDirectory() || !(entry.name in desks)) {
      fail(
        join(root, entry.name),
        "content holds only desks.json and desk folders",
      );
    }
  }
  const findings: Finding[] = [];
  for (const id of deskIds) {
    const directory = join(root, id);
    if (!existsSync(directory)) continue;
    for (const file of readdirSync(directory).sort()) {
      if (!file.endsWith(".json"))
        fail(join(directory, file), "not a JSON file");
      findings.push(readFinding(id, file));
    }
  }
  const order = new Map(deskIds.map((id, index) => [id, index]));
  findings.sort(
    (a, b) =>
      b.date.localeCompare(a.date) ||
      order.get(a.desk)! - order.get(b.desk)! ||
      a.slug.localeCompare(b.slug),
  );
  return findings;
}

/**
 * Finds one finding by its desk and slug, or returns nothing when it does not exist.
 */
export function findFinding(deskId: string, slug: string): Finding | undefined {
  return loadFindings().find(
    (finding) => finding.desk === deskId && finding.slug === slug,
  );
}
