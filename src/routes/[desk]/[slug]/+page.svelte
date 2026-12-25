<script lang="ts">
  import FindingView from "../../../lib/FindingView.svelte";
  import type { Desk, Finding } from "../../../lib/content.js";

  let { data }: { data: { finding: Finding; desk: Desk } } = $props();
</script>

<FindingView finding={data.finding} desk={data.desk} />
