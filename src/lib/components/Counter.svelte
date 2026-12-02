<script lang="ts">
  type CounterProps = {
    current?: number;
  };

  let { current = 0 }: CounterProps = $props();
  const formatter = new Intl.NumberFormat("pt-BR");
</script>

<div
  class="counter-text font-light text-sm lg:text-xl text-center gap-y-3 inline-flex flex-col select-none max-w-full"
>
  <span class="font-display font-extrabold text-5xl sm:text-6xl lg:text-8xl break-all">
    {formatter.format(current)}
  </span>

  <span>Confios registrados</span>
</div>
