<script setup lang="ts">
defineProps<{
  title?: string
  description?: string
}>()
</script>

<template>
  <div class="rounded-none border border-border bg-card shadow-sm">
    <div v-if="$slots.header || title" class="flex flex-col justify-center border-b-0 p-6">
      <slot name="header">
        <h3 v-if="title" class="text-lg font-semibold font-primary text-foreground leading-[1.4]">{{ title }}</h3>
        <p v-if="description" class="text-sm font-secondary text-muted-foreground leading-[1.43]">{{ description }}</p>
      </slot>
    </div>
    <div v-if="$slots.default" class="p-6">
      <slot />
    </div>
    <div v-if="$slots.actions" class="flex items-center gap-2 p-6">
      <slot name="actions" />
    </div>
  </div>
</template>
