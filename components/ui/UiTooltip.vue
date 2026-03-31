<script setup lang="ts">
defineProps<{
  text: string
  position?: 'top' | 'bottom'
}>()
</script>

<template>
  <div class="group relative inline-block">
    <slot />
    <div
      :class="[
        'pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-popover px-3 py-1.5 text-sm font-secondary text-popover-foreground shadow-sm',
        'opacity-0 transition-opacity group-hover:opacity-100',
        position === 'bottom' ? 'top-full mt-2' : 'bottom-full mb-2',
      ]"
    >
      {{ text }}
    </div>
  </div>
</template>
