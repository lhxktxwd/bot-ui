<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<template>
  <header class="flex h-14 items-center justify-between border-b border-border bg-card px-6">
    <slot name="left">
      <span class="text-base font-semibold font-primary text-foreground">{{ title }}</span>
    </slot>
    <div class="flex items-center gap-4">
      <slot name="right" />
    </div>
  </header>
</template>
