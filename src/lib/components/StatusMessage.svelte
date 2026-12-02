<script lang="ts">
  import type { Snippet } from "svelte";

  let { children, role = "status" }: {
    children: Snippet;
    role?: "status" | "alert";
  } = $props();
</script>

<p {role}>{@render children()}</p>

<style>
  p {
    color: var(--page-text);
    max-width: 36rem;
    text-align: center;
  }
</style>