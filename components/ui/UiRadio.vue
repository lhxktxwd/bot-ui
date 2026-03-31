<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  modelValue?: string
  value: string
  label?: string
  description?: string
  name?: string
  disabled?: boolean
}>(), {})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const isSelected = computed(() => props.modelValue === props.value)
</script>

<template>
  <label class="flex gap-2 cursor-pointer" :class="{ 'opacity-50 pointer-events-none': disabled }">
    <div class="relative mt-1 flex-shrink-0">
      <input
        type="radio"
        :name="name"
        :value="value"
        :checked="isSelected"
        :disabled="disabled"
        class="peer sr-only"
        @change="emit('update:modelValue', value)"
      />
      <div
        :class="[
          'relative h-4 w-4 rounded-lg border transition-colors',
          isSelected
            ? 'border-foreground bg-foreground'
            : 'border-foreground bg-background',
        ]"
      >
        <div
          v-if="isSelected"
          class="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background"
        />
      </div>
    </div>
    <div v-if="label || description" class="flex flex-col">
      <span v-if="label" class="text-base font-secondary text-foreground leading-6">{{ label }}</span>
      <span v-if="description" class="text-base font-secondary text-muted-foreground leading-6">{{ description }}</span>
    </div>
  </label>
</template>
