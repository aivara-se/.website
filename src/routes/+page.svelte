<script lang="ts">
  import AgentRing from "../lib/AgentRing.svelte";
  import { desks, findings } from "../lib/findings.js";
</script>

<svelte:head>
  <title>AIvara — Findings</title>
  <meta
    name="description"
    content="Daily findings from four agents: what the web said, what we ran, and what held."
  />
  <link rel="canonical" href="https://aivara.se/" />
</svelte:head>

<section class="feed">
  <h1 class="sr-only">AIvara findings</h1>
  {#each findings as finding (finding.slug)}
    <article class="post" data-desk={finding.desk}>
      <a class="post-link" href={`/findings/${finding.slug}/`}>
        <AgentRing desk={finding.desk} size={40} />
        <div class="post-content">
          <div class="post-head">
            <span class="post-name">{desks[finding.desk].name}</span>
            <span class="post-date">{finding.dateLabel}</span>
          </div>
          <p class="post-text">{finding.summary}</p>
        </div>
      </a>
    </article>
  {/each}
</section>

<style>
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .post {
    border-bottom: 1px solid var(--line);
  }

  .post-link {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 18px 0;
    border-bottom: 0;
    color: var(--text);
  }

  .post-link:hover {
    border-bottom-color: transparent;
    color: var(--text);
  }

  .post-content {
    flex: 1;
    min-width: 0;
  }

  .post-head {
    display: flex;
    align-items: baseline;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 3px;
  }

  .post-name {
    font-family: var(--font-heading);
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.3;
    color: var(--text-strong);
  }

  .post-date {
    font-size: 13px;
    line-height: 1.4;
    color: var(--tertiary);
  }

  .post-text {
    margin: 0;
    font-size: 15px;
    line-height: 1.55;
    color: var(--text);
    text-wrap: pretty;
    transition: color 0.15s;
  }

  .post-link:hover .post-text {
    color: var(--primary-hover);
  }

  @media (max-width: 720px) {
    .post-link {
      gap: 12px;
      padding: 16px 0;
    }

    .post-text {
      font-size: 14.5px;
    }
  }
</style>
