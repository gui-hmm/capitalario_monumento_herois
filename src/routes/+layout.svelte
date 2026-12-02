<script lang="ts">
  import "./layout.css";
  import favicon from "$lib/assets/favicon.png";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>Capitalário · Monumento dos Heróis de Schoenstatt</title>
  <meta name="theme-color" content="#000064" />
</svelte:head>

{@render children()}
