<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  value?: number
  max?: number
}>(), {
  value: 0,
  max: 100,
})

const percentage = computed(() => Math.min(100, Math.max(0, (props.value / props.max) * 100)))
</script>

<template>
  <div class="h-4 w-full overflow-hidden rounded-full bg-secondary">
    <div
      class="h-full rounded-full bg-primary transition-all duration-300"
      :style="{ width: `${percentage}%` }"
    />
  </div>
</template>
