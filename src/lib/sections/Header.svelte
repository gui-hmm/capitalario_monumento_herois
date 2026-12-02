<script lang="ts">
  import logoDark from "$lib/assets/logo-text-dark.png";
  import logoLight from "$lib/assets/logo-text-light.png";
  import { Moon, Sun } from "@lucide/svelte";
  import { onMount } from "svelte";

  let dark = $state(false);

  onMount(() => {
    dark = document.documentElement.dataset.theme === "dark";
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const updatePreference = (event: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {
        return;
      }
      dark = event.matches;
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    };
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  });

  function toggleTheme() {
    dark = !dark;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }
</script>

<header class="site-header">
  <img
    class="site-logo site-logo-light"
    src={logoLight}
    alt="Capitalário, Monumento dos Heróis · Santuário Mãe Rainha"
  />
  <img
    class="site-logo site-logo-dark"
    src={logoDark}
    alt="Capitalário, Monumento dos Heróis · Santuário Mãe Rainha"
    aria-hidden="true"
  />
  <button class="theme-toggle" type="button" onclick={toggleTheme} title={dark ? "Ativar tema claro" : "Ativar tema escuro"} aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}>
    {#if dark}<Sun size={20} aria-hidden="true" />{:else}<Moon size={20} aria-hidden="true" />{/if}
  </button>
</header>