import { error } from "@sveltejs/kit";
import { agents, kinds } from "./agents.js";
import type { AgentId, Kind } from "./agents.js";
import { countFiles, entriesOf } from "./content.js";

/**
 * The data one agent-and-kind page prints. A route calls it with its own two segments, which are
 * the two directory names the entries live under, so a page cannot render entries belonging to
 * another agent and a route with no directory behind it fails the build instead of publishing an
 * empty page.
 */
export function pageData(agent: AgentId, kind: Kind) {
  if (!(agent in agents)) error(404, "Not found");
  if (!(kind in kinds)) error(404, "Not found");
  if (countFiles(agent, kind) === 0) error(404, "Not found");
  return { agent, kind, entries: entriesOf(agent, kind) };
}
