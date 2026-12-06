<script lang="ts">
  import EntryPage from "../../../lib/EntryPage.svelte";
  import type { Entry } from "../../../lib/content.js";
  import type { AgentId, Kind } from "../../../lib/agents.js";

  let { data }: { data: { agent: AgentId; kind: Kind; entries: Entry[] } } =
    $props();
</script>

<EntryPage {data} />
