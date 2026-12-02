<script lang="ts">
  import logo from "$lib/assets/logo-santuario.png";
  import { ColorBand } from "$lib/components";
  import { onMount } from "svelte";
  import { blur } from "svelte/transition";

  let mounted = $state(false);

  onMount(() => {
    document.body.classList.add("overflow-hidden");
    mounted = true;

    return () => document.body.classList.remove("overflow-hidden");
  });
</script>

<section class="fixed inset-0 bg-[#f7f1e3] z-50 flex items-center justify-center">
  <ColorBand class="absolute inset-x-0 top-0" />

  {#if mounted}
    <img
      src={logo}
      alt="Logo do Santuário Mãe Rainha de Olinda"
      class="w-60 sm:w-84 h-auto"
      fetchpriority="high"
      in:blur={{ duration: 500 }}
    />
  {/if}
</section>
