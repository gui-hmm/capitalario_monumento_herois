<script lang="ts">
  import { Header, Main, Footer, LoadingScreen } from "$lib/sections";
  import { onMount } from "svelte";
  import type { PageProps } from "./$types";

  let isLoading = $state(true);
  const loadingDuration = 1200;

  onMount(() => {
    const timer = setTimeout(() => (isLoading = false), loadingDuration);

    return () => clearTimeout(timer);
  });

  let { data, form }: PageProps = $props();
</script>

{#if isLoading}
  <LoadingScreen />
{/if}

<Header />

<Main currentCounter={data.current} achievements={data.achievements} {form} />

<Footer />
