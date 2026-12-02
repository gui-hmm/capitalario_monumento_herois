<script lang="ts">
  type ColorBandProps = {
    class: string;
  };

  let { class: className }: ColorBandProps = $props();
</script>

<div class="flex h-3 *:flex-1 {className}">
  <div class="bg-navy"></div>
  <div class="bg-gold"></div>
  <div class="bg-stone"></div>
  <div class="bg-ivy"></div>
</div>
