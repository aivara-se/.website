<script lang="ts">
  import type { Entry } from "./content.js";
  import { agents, kinds } from "./agents.js";
  import type { AgentId, Kind } from "./agents.js";

  /**
   * The page every agent and kind shares. Each route under `src/routes/<agent>/<kind>/` loads the
   * entries that directory holds and renders this component, so the markup and the address of an
   * entry live in one file while the routes stay the hand-written shape the build already serves.
   */
  let { data }: { data: { agent: AgentId; kind: Kind; entries: Entry[] } } =
    $props();

  const agent = $derived(agents[data.agent]);
  const kind = $derived(kinds[data.kind]);
  const vars = $derived(`--accent: ${agent.accent}`);
</script>

<svelte:head>
  <title>{kind.title} · {agent.name} · AIvara</title>
  <meta
    name="description"
    content={`${kind.title} · ${agent.name} — ${kind.lede}`}
  />
  <link rel="canonical" href="https://aivara.se/{data.agent}/{data.kind}/" />
</svelte:head>

<div class="page" style={vars}>
  <div class="column">
    <header class="masthead">
      <a class="wordmark" href="/">AIvara</a>
      <span class="agent">{agent.name}</span>
    </header>

    <main>
      <h1>{kind.title}</h1>
      <p class="lede">{kind.lede}</p>

      <section class="entries">
        {#each data.entries as entry}
          <article class="entry">
            <p class="meta">
              {#if entry.number}No. {entry.number} ·
              {/if}{entry.date}{#if entry.target}
                · {entry.target}{/if}{#if entry.verdict}
                · {entry.verdict}{/if}
            </p>

            <h2 class="title">{entry.title}</h2>

            {#if data.kind === "brainstorm"}
              <p>{entry.summary}</p>
              <dl>
                <dt>Problem</dt>
                <dd>{entry.problem}</dd>
                <dt>Value</dt>
                <dd>{entry.value}</dd>
                <dt>Cost</dt>
                <dd>{entry.cost}</dd>
                <dt>Risk</dt>
                <dd>{entry.risk}</dd>
                <dt>Next</dt>
                <dd>{entry.next}</dd>
              </dl>
            {:else}
              {#each entry.body as paragraph}
                <p>{paragraph}</p>
              {/each}
              {#if entry.writeUp}
                <p class="writeup">
                  <a href={entry.writeUp}>The harness and the raw runs</a>.
                </p>
              {/if}
            {/if}
          </article>
        {/each}
      </section>
    </main>
  </div>
</div>

<style>
  .page {
    padding: 0 var(--space-lg);
  }

  .column {
    max-width: 1040px;
    margin: 0 auto;
    padding-bottom: var(--space-section);
  }

  .masthead {
    display: flex;
    align-items: baseline;
    gap: var(--space-sm);
    padding: var(--space-md) 0 0;
  }

  .wordmark {
    font-family: var(--font-heading);
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--text-strong);
  }

  .agent {
    font-size: 13px;
    color: var(--accent);
  }

  h1 {
    margin: var(--space-xl) 0 0;
    font-size: clamp(28px, 5vw, 36px);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.02em;
  }

  .lede {
    margin: var(--space-xs) 0 0;
    max-width: 52ch;
    font-size: 15px;
    line-height: 1.65;
    color: var(--tertiary);
  }

  .entries {
    max-width: 620px;
    padding: var(--space-xl) 0 0;
  }

  .entry + .entry {
    margin-top: var(--space-lg);
    padding-top: var(--space-lg);
    border-top: 1px solid var(--line);
  }

  .meta {
    margin: 0;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-variant-numeric: tabular-nums;
    color: var(--tertiary);
  }

  .title {
    margin: var(--space-xs) 0 0;
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.3;
  }

  .entry p {
    margin: var(--space-sm) 0 0;
    font-size: 15px;
    line-height: 1.65;
    color: var(--text);
  }

  dl {
    margin: var(--space-sm) 0 0;
  }

  dt {
    margin: var(--space-sm) 0 0;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--tertiary);
  }

  dd {
    margin: 4px 0 0;
    font-size: 15px;
    line-height: 1.65;
    color: var(--text);
  }

  .entry a {
    color: var(--accent);
    border-bottom: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
  }

  .entry a:hover {
    border-bottom-color: var(--accent);
  }

  @media (max-width: 720px) {
    .page {
      padding: 0 var(--space-md);
    }
  }
</style>
