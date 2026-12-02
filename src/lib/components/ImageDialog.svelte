<script lang="ts">
  import { X } from "@lucide/svelte";
  import { onMount } from "svelte";

  let { src, alt, onclose }: {
    src: string;
    alt: string;
    onclose: () => void;
  } = $props();

  let dialog = $state<HTMLDialogElement>();

  onMount(() => {
    dialog?.showModal();
  });

  function closeOnBackdrop(event: MouseEvent) {
    if (!dialog || event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  }
</script>

<dialog bind:this={dialog} aria-label={alt} onclose={onclose} onclick={closeOnBackdrop}>
  <button type="button" class="close-button" aria-label="Fechar imagem" title="Fechar imagem" onclick={() => dialog?.close()} autofocus>
    <X size={22} aria-hidden="true" />
  </button>
  <img {src} {alt} />
</dialog>

<style>
  dialog {
    position: fixed;
    margin: auto;
    padding: 3.5rem 1rem 1rem;
    width: min(94vw, 75rem);
    height: min(90dvh, 60rem);
    max-width: none;
    max-height: none;
    overflow: hidden;
    border: 1px solid var(--card-border);
    border-radius: 8px;
    background: var(--card-background);
    color: var(--page-text);
  }

  dialog::backdrop { background: rgb(0 0 0 / 75%); }
  img { display: block; width: 100%; height: 100%; object-fit: contain; }
  .close-button { position: absolute; top: .5rem; right: .5rem; display: grid; place-items: center; width: 44px; height: 44px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--card-background); color: var(--page-text); cursor: pointer; }
  .close-button:focus-visible { outline: 3px solid var(--counter-text); outline-offset: 2px; }

  @media (max-width: 480px) {
    dialog { width: 96vw; height: 88dvh; padding: 3.5rem .5rem .5rem; }
  }
</style>