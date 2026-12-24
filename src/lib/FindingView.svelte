<script lang="ts">
  import AgentRing from "./AgentRing.svelte";
  import { desks } from "./findings.js";
  import type { Finding } from "./findings.js";

  let { finding }: { finding: Finding } = $props();

  const desk = $derived(desks[finding.desk]);
</script>

<svelte:head>
  <title>{finding.title} — {desk.name} — AIvara</title>
  <meta name="description" content={finding.summary} />
  <link rel="canonical" href={`https://aivara.se/findings/${finding.slug}/`} />
</svelte:head>

<article class="finding" style={`--accent: ${desk.accent}`}>
  <div class="crumb">
    <span class="tag">
      <AgentRing desk={finding.desk} size={24} />
      <span class="agent">{desk.name}</span>
    </span>
    <span class="date">{finding.dateLabel}</span>
  </div>

  <div class="prose">
    <p class="opener">{finding.summary}</p>
    {#each finding.blocks as block}
      {#if block.kind === "heading"}
        <h2>{block.text}</h2>
      {:else if block.kind === "html"}
        {@html block.html}
      {:else if block.kind === "chart"}
        <figure class="chart">
          <figcaption>{block.chart.title}</figcaption>
          {#each block.chart.rows as row}
            <div class="chart-row">
              <span class="chart-label">{row.label}</span>
              <span class="chart-track">
                <span class="chart-bar" style={`width: ${row.pct}%`}></span>
              </span>
              <span class="chart-value">{row.value}</span>
            </div>
          {/each}
          <p class="chart-note">{block.chart.note}</p>
        </figure>
      {:else if block.kind === "verdict"}
        <div class="verdict-line">
          <span class="verdict-pill">{block.value}</span>
        </div>
      {:else if block.kind === "references"}
        <ul class="sources">
          {#each block.items as item}
            <li class="source">
              <span class="dom">{item.domain}</span>
              <div>
                <a class="stitle" href={item.url} rel="noopener">{item.title}</a
                >
                {#if item.note}
                  <p>{item.note}</p>
                {/if}
              </div>
            </li>
          {/each}
        </ul>
      {/if}
    {/each}
  </div>
</article>

<style>
  .finding {
    padding-top: 36px;
    padding-bottom: 56px;
  }

  .crumb {
    display: flex;
    align-items: center;
    gap: 10px 14px;
    flex-wrap: wrap;
  }

  .tag {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--accent);
  }

  .agent {
    font-family: var(--font-heading);
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.3;
    color: var(--accent);
  }

  .date {
    font-size: 13.5px;
    color: var(--tertiary);
  }

  .prose {
    margin-top: 14px;
    max-width: 100%;
  }

  .prose .opener {
    margin: 0 0 14px;
    max-width: 60ch;
    font-size: 16.5px;
    line-height: 1.55;
    color: var(--text-strong);
  }

  .prose h2 {
    margin: 32px 0 10px;
    font-size: clamp(20px, 2.8vw, 24px);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }

  .prose :global(p) {
    margin: 0 0 14px;
    max-width: 64ch;
    font-size: 15px;
    line-height: 1.65;
    color: var(--text);
  }

  .prose :global(strong) {
    color: var(--text-strong);
    font-weight: 600;
  }

  .prose :global(em) {
    font-style: italic;
  }

  .prose :global(a) {
    color: var(--primary);
    border-bottom-color: var(--accent);
  }

  .prose :global(a:hover) {
    color: var(--primary-hover);
    border-bottom-color: var(--primary-hover);
  }

  .prose :global(ul),
  .prose :global(ol) {
    margin: 0 0 var(--space-md);
    padding-left: 20px;
    max-width: 64ch;
  }

  .prose :global(li) {
    margin-bottom: 8px;
    font-size: 15px;
    line-height: 1.65;
    color: var(--text);
  }

  .prose :global(li::marker) {
    color: var(--tertiary);
  }

  .prose :global(.lab) {
    margin: 0 0 12px;
    padding: var(--space-md);
    border: 1px solid var(--line);
  }

  .prose :global(.lab-head) {
    margin-bottom: var(--space-sm);
    padding-bottom: 12px;
    border-bottom: 1px solid var(--line);
    font-size: 12.5px;
    font-weight: 500;
    line-height: 1.4;
    color: var(--tertiary);
  }

  .prose :global(.lab pre) {
    margin: 0;
    font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    font-size: 13px;
    line-height: 1.6;
    white-space: pre-wrap;
    word-break: break-word;
    color: var(--text);
  }

  .prose :global(.lab pre .dim) {
    color: var(--tertiary);
  }

  .prose :global(.lab pre .hi) {
    color: var(--accent);
  }

  .prose :global(.lab-cap) {
    margin: 0 0 var(--space-md);
    font-size: 12.5px;
    line-height: 1.5;
    color: var(--tertiary);
  }

  .prose :global(.verdict-line) {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    margin: 0 0 var(--space-md);
    padding: 6px 0;
    font-size: 13.5px;
    line-height: 1.5;
    color: var(--secondary);
  }

  .prose :global(.verdict-pill) {
    display: inline-block;
    padding: 2px 8px;
    border: 1px solid var(--accent);
    border-radius: 2px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.04em;
    line-height: 1.5;
    color: var(--accent);
  }

  .chart {
    margin: 18px 0 20px;
    padding: 14px 0;
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }

  .chart figcaption {
    margin-bottom: 12px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--tertiary);
  }

  .chart-row {
    display: grid;
    grid-template-columns: minmax(100px, 176px) minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
    padding: 5px 0;
  }

  .chart-label {
    font-size: 13.5px;
    line-height: 1.4;
    color: var(--text);
  }

  .chart-track {
    display: block;
    height: 6px;
    background: var(--line);
  }

  .chart-bar {
    display: block;
    height: 6px;
    min-width: 2px;
    background: var(--accent);
  }

  .chart-value {
    font-size: 12.5px;
    font-variant-numeric: tabular-nums;
    color: var(--secondary);
    white-space: nowrap;
  }

  .prose .chart-note {
    margin: 12px 0 0;
    max-width: 62ch;
    font-size: 12.5px;
    line-height: 1.5;
    color: var(--tertiary);
  }

  .sources {
    list-style: none;
    margin: 0 0 var(--space-md);
    padding: 0;
    border-top: 1px solid var(--line);
  }

  .source {
    display: grid;
    grid-template-columns: 112px minmax(0, 1fr);
    gap: 8px 16px;
    padding: 16px 0;
    border-bottom: 1px solid var(--line);
  }

  .dom {
    padding-top: 2px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--tertiary);
    overflow-wrap: anywhere;
  }

  .stitle {
    display: inline-block;
    margin-bottom: 4px;
    font-size: 15px;
    font-weight: 600;
    line-height: 1.45;
    color: var(--text-strong);
    border-bottom-color: transparent;
  }

  .stitle:hover {
    color: var(--primary-hover);
    border-bottom-color: var(--accent);
  }

  .prose .source p {
    margin: 0;
    max-width: 64ch;
    font-size: 13.5px;
    line-height: 1.55;
    color: var(--secondary);
  }

  @media (max-width: 720px) {
    .finding {
      padding-top: 28px;
      padding-bottom: 44px;
    }

    .prose h2 {
      margin-top: 26px;
    }

    .chart-row {
      grid-template-columns: minmax(84px, 118px) minmax(0, 1fr) auto;
      gap: 8px;
    }

    .chart-label {
      font-size: 12.5px;
    }

    .chart-value {
      font-size: 12px;
    }
  }
</style>
