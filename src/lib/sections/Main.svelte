<script lang="ts">
  import {
    Achievements,
    Comment,
    Counter,
    InfoList,
    PrayerCounterButtons,
    StatusMessage,
  } from "$lib/components";
  import watermark from "$lib/assets/logo-santuario.png";
  import type { PageData, ActionData } from "../../routes/$types";

  type MainProps = {
    currentCounter: number | null;
    achievements: PageData["achievements"];
    form: ActionData;
  };

  let { currentCounter, achievements, form }: MainProps = $props();
</script>

<main class="flex flex-col items-center gap-16 lg:gap-24 lg:mx-auto max-w-7xl">
  <section
    id="counter"
    class="relative isolate flex flex-col lg:flex-row justify-center items-center gap-8 w-full"
  >
    <img src={watermark} alt="" aria-hidden="true" class="counter-watermark" />
    <div class="flex grow-2 flex-col items-center gap-6 lg:gap-9 py-4 lg:py-8">
      <h1 class="text-secondary text-center text-2xl lg:text-4xl font-bold">Capital de Graças</h1>
      {#if currentCounter !== null}
        <Counter current={currentCounter} />
        <PrayerCounterButtons {form} />
      {:else}
        <StatusMessage>Não foi possível carregar o contador. Recarregue a página e tente novamente.</StatusMessage>
      {/if}
    </div>

    <div class="space-y-4 lg:w-1/4">
      <Comment title="Oração da confiança">
        Confio em teu poder e em tua bondade. Em ti, confio com filialidade.
        Confio, cegamente, em toda situação, Mãe, no teu Filho e em tua proteção
        (Pe. José Kentenich).
      </Comment>

      <InfoList
        items={[
          "Faça sua entrega e reze a Oração da Confiança",
          "Registre sua contribuição com o Capital de Graças",
          "Acompanhe as conquistas do nosso monumento",
        ]}
      />
    </div>
  </section>
  <Achievements {achievements} current={currentCounter} />
</main>

<style>
  .counter-watermark {
    position: absolute;
    inset: 0;
    z-index: -1;
    height: 100%;
    max-width: 100%;
    margin: auto;
    object-fit: contain;
    opacity: 0.07;
    pointer-events: none;
    user-select: none;
  }

  :global(:root[data-theme="dark"]) .counter-watermark {
    filter: brightness(0) invert(1);
    opacity: 0.05;
  }
</style>
