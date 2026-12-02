<script lang="ts">
  type ProgressBarProps = {
    value: number;
    max?: number;
    class?: string;
  };

  let { value, max = 100, class: className }: ProgressBarProps = $props();
</script>

<div
  style="--progress: {(value / max) * 100}%"
  class="relative border-navy border-2 bg-navy/15 rounded-full appearance-none h-6
  before:absolute before:inset-px before:bg-linear-90 before:from-gold before:to-stone before:to-90% before:rounded-full before:w-(--progress) {className}"
></div>
