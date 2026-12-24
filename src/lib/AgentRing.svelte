<script lang="ts">
  import { desks } from "./findings.js";
  import type { DeskId } from "./findings.js";

  let { desk, size = 40 }: { desk: DeskId; size?: number } = $props();
</script>

<span class="ring" style={`--size: ${size}px; --accent: ${desks[desk].accent}`}>
  <img src={`/agents/${desk}.webp`} alt="" width={size} height={size} />
</span>

<style>
  .ring {
    display: inline-block;
    flex: 0 0 auto;
    box-sizing: content-box;
    width: var(--size);
    height: var(--size);
    padding: 2px;
    border: 2px solid var(--accent);
    border-radius: 50%;
    overflow: hidden;
    vertical-align: middle;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
</style>
