<script setup lang="ts">
defineProps<{
  icon?: string
  label: string
  active?: boolean
}>()
</script>

<template>
  <button
    type="button"
    :class="[
      'flex w-full items-center gap-4 rounded-full px-4 py-3 text-base font-secondary transition-colors cursor-pointer',
      active
        ? 'bg-sidebar-accent text-sidebar-accent-foreground'
        : 'text-sidebar-foreground hover:bg-sidebar-accent/50',
    ]"
  >
    <slot name="icon" />
    <span class="leading-6">{{ label }}</span>
  </button>
</template>
