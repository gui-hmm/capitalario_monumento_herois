<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";

  type ButtonProps = {
    children: Snippet;
  } & HTMLButtonAttributes;

  let { children, type = "button", ...restProps }: ButtonProps = $props();
</script>

<button
  {type}
  {...restProps}
  class="relative outline-none group disabled:opacity-80 cursor-pointer disabled:cursor-not-allowed"
>
  <div
    class="size-full bg-gold rounded-full border-2 border-gold-border px-4 py-3 z-0 text-navy group-active:translate-y-1.5 transition-transform duration-250 select-none in-focus-visible:outline-2 flex items-center justify-center"
  >
    {@render children()}
  </div>
</button>

<style>
  button {
    &::before {
      content: "";
      background: var(--button-base);
      border-radius: 9999px;
      inset: 0;
      position: absolute;
      transform: translateY(8px);
      z-index: -1;
    }

    &::after {
      content: "";
      background: var(--color-stone);
      border: 2px solid var(--color-stone-border);
      border-radius: 9999px;
      inset: 0;
      left: -2%;
      position: absolute;
      transform: translateY(15px);
      width: 104%;
      z-index: -2;
    }
  }
</style>
