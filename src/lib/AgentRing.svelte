<script lang="ts">
  import type { DeskId } from "./content.js";

  let {
    desk,
    accent,
    size = 40,
  }: { desk: DeskId; accent: string; size?: number } = $props();
</script>

<span class="ring" style={`--size: ${size}px; --accent: ${accent}`}>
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
