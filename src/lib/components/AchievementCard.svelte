<script lang="ts">
  import { onMount } from "svelte";
  import type { PageData } from "../../routes/$types";

  let { achievement, current, onopen }: {
    achievement: PageData["achievements"][number];
    current: number | null;
    onopen: (image: { src: string; alt: string }, trigger: HTMLButtonElement) => void;
  } = $props();

  let imageMissing = $state(false);
  let imageLoaded = $state(false);
  let imageElement = $state<HTMLImageElement>();
  const formatter = new Intl.NumberFormat("pt-BR");

  onMount(() => {
    if (imageElement?.complete) {
      imageLoaded = imageElement.naturalWidth > 0;
      imageMissing = !imageLoaded;
    }
  });

  function formatDate(date: string) {
    const [year, month, day] = date.split("-");
    return `${day}/${month}/${year}`;
  }
</script>

<li class="achievement" class:is-unlocked={achievement.unlocked}>
  <div class="achievement-image">
    {#if achievement.unlocked && !imageMissing}
      <button
        type="button"
        class="image-button"
        disabled={!imageLoaded}
        aria-label="Ampliar imagem da parte {achievement.number} do monumento"
        onclick={(event) => onopen({ src: achievement.image, alt: `Parte ${achievement.number} do monumento` }, event.currentTarget)}
      >
        <img src={achievement.image} bind:this={imageElement} alt="Parte {achievement.number} do monumento" onload={() => imageLoaded = true} onerror={() => imageMissing = true} />
      </button>
    {:else}
      <span aria-hidden="true">{achievement.number.toString().padStart(2, "0")}</span>
    {/if}
  </div>
  <div class="achievement-content">
    <div class="achievement-status">{achievement.unlocked ? "Conquistada" : "A conquistar"}</div>
    <h3>Parte {achievement.number}</h3>
    {#if !achievement.unlocked && achievement.mode === "meta" && achievement.goal !== null}
      <p>Meta: {formatter.format(achievement.goal)} confios</p>
      {#if current !== null}
        <progress max={achievement.goal} value={Math.min(current, achievement.goal)} aria-label="Progresso da parte {achievement.number}"></progress>
      {/if}
    {:else if !achievement.unlocked && achievement.mode === "data" && achievement.date}
      <p>Disponível em {formatDate(achievement.date)}</p>
    {:else if achievement.unlocked && imageMissing}
      <p>Imagem em breve</p>
    {/if}
  </div>
</li>

<style>
  .achievement { min-width: 0; overflow: hidden; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-background); }
  .achievement-image { aspect-ratio: 3 / 4; display: grid; place-items: center; overflow: hidden; background: var(--image-background); color: var(--page-text); }
  .image-button { display: block; width: 100%; height: 100%; cursor: zoom-in; }
  .image-button:disabled { cursor: default; }
  .image-button:focus-visible { outline: 3px solid var(--counter-text); outline-offset: -3px; }
  .achievement-image img { width: 100%; height: 100%; object-fit: contain; }
  .achievement-image span { font-family: var(--font-display); font-size: 2.5rem; font-weight: 700; opacity: .5; }
  .achievement-content { padding: 1rem; }
  .achievement-status { display: inline-block; padding: .15rem .6rem; border: 1px solid var(--card-border); border-radius: 999px; font-size: .7rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; opacity: .8; }
  .achievement.is-unlocked .achievement-status { background: var(--color-gold); border-color: var(--color-gold-border); color: #000064; opacity: 1; }
  .achievement-content h3 { font-size: 1.15rem; font-weight: 700; margin: .5rem 0 .25rem; }
  .achievement-content p { font-size: .875rem; }
  .achievement-content progress { width: 100%; height: .75rem; accent-color: var(--counter-text); }
</style>