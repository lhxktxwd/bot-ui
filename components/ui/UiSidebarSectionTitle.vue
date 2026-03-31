<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<template>
  <div class="px-4 py-4">
    <span class="text-sm font-primary text-sidebar-foreground leading-[1.14]">{{ title }}</span>
  </div>
</template>
