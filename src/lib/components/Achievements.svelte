<script lang="ts">
  import AchievementCard from "./AchievementCard.svelte";
  import ImageDialog from "./ImageDialog.svelte";
  import type { PageData } from "../../routes/$types";

  let { achievements, current }: {
    achievements: PageData["achievements"];
    current: number | null;
  } = $props();

  let selected = $state<{ src: string; alt: string; trigger: HTMLButtonElement } | null>(null);

  function closeImage() {
    const trigger = selected?.trigger;
    selected = null;
    trigger?.focus();
  }
</script>

<section class="achievements" aria-labelledby="achievements-title">
  <div class="achievements-heading">
    <h2 id="achievements-title">Nossas conquistas</h2>
    <p>Juntos, construímos cada parte do Monumento dos Heróis de Schoenstatt.</p>
  </div>
  <ol class="achievements-grid">
    {#each achievements as achievement (achievement.number)}
      <AchievementCard {achievement} {current} onopen={(image, trigger) => selected = { ...image, trigger }} />
    {/each}
  </ol>
</section>

{#if selected}
  <ImageDialog src={selected.src} alt={selected.alt} onclose={closeImage} />
{/if}

<style>
  .achievements { width: 100%; }
  .achievements-heading { text-align: center; margin-bottom: 2rem; }
  .achievements-heading h2 { font-size: 2rem; font-weight: 700; }
  .achievements-heading h2::after { content: ""; display: block; width: 4rem; height: 3px; margin: .75rem auto 0; border-radius: 2px; background: var(--color-gold); }
  .achievements-heading p { margin-top: .5rem; }
  .achievements-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 1rem; }
</style>