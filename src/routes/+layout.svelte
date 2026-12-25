<script lang="ts">
  import "../app.css";
  import CodeMark from "../lib/CodeMark.svelte";

  let { children } = $props();
</script>

<svelte:head>
  <link
    rel="icon"
    type="image/svg+xml"
    href="/favicon-light.svg"
    media="(prefers-color-scheme: light)"
  />
  <link
    rel="icon"
    type="image/svg+xml"
    href="/favicon.svg"
    media="(prefers-color-scheme: dark)"
  />
  <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/manifest.json" />
</svelte:head>

<div class="page">
  <div class="column">
    <header class="masthead">
      <a class="wordmark" href="/">AIvara</a>
      <nav aria-label="Main">
        <a
          href="https://github.com/aivara-se"
          aria-label="GitHub"
          title="GitHub"><CodeMark /></a
        >
      </nav>
    </header>
    <main>
      {@render children()}
    </main>
    <footer class="footer">
      <span
        >Questions, complaints, slop reports —
        <a href="mailto:hello@aivara.se">hello@aivara.se</a></span
      >
      <span>Sample findings, not published claims</span>
    </footer>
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
    align-items: center;
    justify-content: space-between;
    gap: var(--space-md);
    padding: var(--space-md) 0 0;
  }

  .masthead nav {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .wordmark {
    font-family: var(--font-heading);
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--text-strong);
  }

  .wordmark:hover {
    color: var(--primary-hover);
  }

  .masthead nav :global(a) {
    display: inline-flex;
    padding: 6px;
    color: var(--tertiary);
    border-bottom: none;
  }

  .masthead nav :global(a:hover) {
    color: var(--primary-hover);
  }

  .footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: var(--space-sm);
    margin-top: var(--space-xl);
    font-size: 13.5px;
    color: var(--tertiary);
  }

  .footer a {
    color: var(--tertiary);
  }

  .footer a:hover {
    color: var(--primary-hover);
  }

  @media (max-width: 720px) {
    .page {
      padding: 0 var(--space-md);
    }
  }
</style>
