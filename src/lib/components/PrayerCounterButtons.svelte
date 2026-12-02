<script lang="ts">
  import { enhance } from "$app/forms";
  import { Button } from "$lib/components";
  import StatusMessage from "./StatusMessage.svelte";
  import type { MouseEventHandler } from "svelte/elements";
  import { fly } from "svelte/transition";
  import type { ActionData } from "../../routes/$types";

  let { form }: { form: ActionData } = $props();

  let counter = $state(1);
  let isSubmitting = $state(false);
  let localError = $state(false);

  const addCounter = () => {
    if (counter >= 50) return;
    counter++;
  };
  const subtractCounter = () => {
    if (counter > 1) counter--;
  };
</script>

{#snippet CounterButton({
  text,
  onclick,
}: {
  text: string;
  onclick: MouseEventHandler<HTMLButtonElement>;
})}
  <Button {onclick} disabled={isSubmitting} aria-label={text === "+" ? "Aumentar quantidade" : "Diminuir quantidade"}>
    <span
      class="size-4 lg:size-12 lg:text-2xl flex items-center justify-center font-bold"
    >
      {text}
    </span>
  </Button>
{/snippet}

<form
  action="?/counter"
  method="POST"
  class="self-center text-center"
  use:enhance={() => {
    isSubmitting = true;
    localError = false;
    return async ({ update, result }) => {
      try {
        if (result.type === "error") {
          console.error("Erro ao enviar a contribuição:", result.error);
          localError = true;
        } else {
          localError = false;
          await update({ invalidateAll: true });
        }
      } catch (error) {
        console.error("Erro ao atualizar o contador:", error);
        localError = true;
      } finally {
        isSubmitting = false;
      }
    };
  }}
>
  <div class="inline-flex gap-4 mb-4">
    {@render CounterButton({ text: "-", onclick: subtractCounter })}

    <input
      type="hidden"
      class="hidden"
      id="increment"
      name="increment"
      bind:value={counter}
    />

    <Button type="submit" disabled={isSubmitting} class="relative">
      <div
        class="size-12 rounded-full border-background border-3 border-l-0 border-t-0 absolute top-1/2 left-1/2 -translate-1/2 animate-spin hidden"
        class:inline-block={isSubmitting}
      ></div>

      <span class="text-md lg:text-2xl" class:invisible={isSubmitting}>
        Registrar
        {#key counter}
          <strong class="inline-block" in:fly={{ duration: 500, y: -15 }}
            >{counter}</strong
          >
        {/key}

          {counter > 1 ? "confios" : "confio"}
      </span>
    </Button>

    {@render CounterButton({ text: "+", onclick: addCounter })}
  </div>
  {#if localError}
    <StatusMessage role="alert">Não foi possível confirmar o registro. Recarregue a página e confira o total antes de tentar novamente.</StatusMessage>
  {:else if form && "message" in form}
    <StatusMessage role="alert">{form.message}</StatusMessage>
  {:else if form && "success" in form}
    <StatusMessage>Contribuição registrada. Obrigado!</StatusMessage>
  {/if}
</form>
