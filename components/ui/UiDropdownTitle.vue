<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <div class="px-2 py-2 pl-8">
    <span class="text-xs font-medium font-secondary text-muted-foreground">{{ label }}</span>
  </div>
</template>
