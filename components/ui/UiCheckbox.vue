<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue?: boolean
  label?: string
  description?: string
  disabled?: boolean
  size?: 'sm' | 'default' | 'lg'
}>(), {
  modelValue: false,
  size: 'default',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const sizeClasses = {
  sm: 'h-3.5 w-3.5',
  default: 'h-4 w-4',
  lg: 'h-5 w-5',
}

const textSizes = {
  sm: 'text-sm',
  default: 'text-base',
  lg: 'text-lg',
}
</script>

<template>
  <label class="flex gap-2 cursor-pointer" :class="{ 'opacity-50 pointer-events-none': disabled }">
    <div class="relative mt-1 flex-shrink-0">
      <input
        type="checkbox"
        :checked="modelValue"
        :disabled="disabled"
        class="peer sr-only"
        @change="emit('update:modelValue', !modelValue)"
      />
      <div
        :class="[
          'rounded-none border transition-colors',
          sizeClasses[size],
          modelValue
            ? 'border-foreground bg-foreground'
            : 'border-foreground bg-background',
        ]"
      >
        <svg
          v-if="modelValue"
          class="h-full w-full text-background"
          xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" fill="none"
        >
          <path d="M1 4L3 6L7 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </div>
    <div v-if="label || description" class="flex flex-col">
      <span v-if="label" :class="[textSizes[size], 'font-secondary text-foreground leading-6']">{{ label }}</span>
      <span v-if="description" :class="[textSizes[size], 'font-secondary text-muted-foreground leading-6']">{{ description }}</span>
    </div>
  </label>
</template>
