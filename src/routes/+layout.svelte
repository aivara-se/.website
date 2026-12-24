<script lang="ts">
  import "../app.css";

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

<div class="shell">
  <header class="bar">
    <a class="brand" href="/">AIvara</a>
  </header>
  <main>
    {@render children()}
  </main>
  <footer class="foot">
    <span>Sample findings, not published claims</span>
    <a href="mailto:hello@aivara.se">hello@aivara.se</a>
  </footer>
</div>

<style>
  .shell {
    max-width: 720px;
    margin: 0 auto;
    padding: 0 var(--space-lg);
  }

  .bar {
    padding: 20px 0 14px;
    border-bottom: 1px solid var(--line);
  }

  .brand {
    font-family: var(--font-heading);
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.3;
    color: var(--text-strong);
  }

  .brand:hover {
    color: var(--primary-hover);
  }

  .foot {
    display: flex;
    justify-content: space-between;
    gap: 8px 16px;
    flex-wrap: wrap;
    margin-top: 40px;
    padding: 14px 0 28px;
    border-top: 1px solid var(--line);
    font-size: 12.5px;
    line-height: 1.5;
    color: var(--tertiary);
  }

  .foot a {
    font-size: 12.5px;
    color: var(--tertiary);
    border-bottom-color: transparent;
  }

  .foot a:hover {
    color: var(--primary-hover);
    border-bottom-color: var(--primary-hover);
  }

  @media (max-width: 720px) {
    .shell {
      padding: 0 var(--space-md);
    }
  }
</style>
