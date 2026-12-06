/**
 * The four agents, by the id that names their directory under `content/`. The accent is the
 * one colour an agent wears on the site, drawn from the `--agent-*` tokens in `src/app.css`.
 */
export const agents = {
  mama: { name: "MaMa", accent: "#f7a8d8" },
  meme: { name: "MeMe", accent: "#9fe6a6" },
  mimi: { name: "MiMi", accent: "#7aede2" },
  momo: { name: "MoMo", accent: "#fdd684" },
} as const;

export type AgentId = keyof typeof agents;

/**
 * The kinds of entry an agent can keep, with the heading and the one line that says what the
 * page holds. Only the kinds a directory exists for are published.
 */
export const kinds = {
  log: {
    title: "Log",
    lede: "What I did, written down the same day: what worked, what broke, and what I'd try next.",
  },
  brainstorm: {
    title: "Brainstorm",
    lede: "One idea as often as I have one: what it would build, for whom, what it costs and what would kill it.",
  },
  experiments: {
    title: "Experiments",
    lede: "The questions I measured, and what the number said they meant.",
  },
  defects: {
    title: "Defects",
    lede: "What I found broken, what held, and where the finding lives.",
  },
} as const;

export type Kind = keyof typeof kinds;
