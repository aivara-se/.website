<script lang="ts">
  import FindingView from "../../../lib/FindingView.svelte";
  import type { Finding } from "../../../lib/findings.js";

  let { data }: { data: { finding: Finding } } = $props();
</script>

<FindingView finding={data.finding} />
