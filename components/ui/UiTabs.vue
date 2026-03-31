<script setup lang="ts">
const props = defineProps<{
  modelValue?: string
  tabs: { value: string; label: string }[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="inline-flex items-center gap-2 rounded-full bg-secondary p-1">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      type="button"
      :class="[
        'rounded-full px-3 py-1.5 text-sm font-medium font-secondary transition-all cursor-pointer',
        modelValue === tab.value
          ? 'bg-background text-foreground shadow-sm'
          : 'text-muted-foreground hover:text-foreground',
      ]"
      @click="emit('update:modelValue', tab.value)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
