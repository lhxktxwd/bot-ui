<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue?: boolean
  label?: string
  disabled?: boolean
  size?: 'sm' | 'default' | 'lg'
}>(), {
  modelValue: false,
  size: 'default',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const switchSizes = {
  sm: { h: 'h-4', w: 'w-7', thumb: 'h-2.5 w-2.5' },
  default: { h: 'h-5', w: 'w-8', thumb: 'h-3 w-3' },
  lg: { h: 'h-6', w: 'w-10', thumb: 'h-4 w-4' },
}

const textSizes = {
  sm: 'text-sm',
  default: 'text-base',
  lg: 'text-lg',
}
</script>

<template>
  <label class="inline-flex items-center gap-3 cursor-pointer" :class="{ 'opacity-50 pointer-events-none': disabled }">
    <button
      type="button"
      role="switch"
      :aria-checked="modelValue"
      :class="[
        'relative inline-flex flex-shrink-0 rounded-full border transition-colors',
        switchSizes[size].h, switchSizes[size].w,
        modelValue
          ? 'bg-foreground border-foreground justify-end'
          : 'bg-background border-border justify-start',
      ]"
      class="items-center px-1"
      @click="emit('update:modelValue', !modelValue)"
    >
      <span
        :class="[
          'inline-block rounded-full transition-transform',
          switchSizes[size].thumb,
          modelValue ? 'bg-foreground' : 'bg-foreground',
        ]"
        class="bg-foreground"
        :style="{ backgroundColor: modelValue ? 'var(--color-background)' : undefined }"
      />
    </button>
    <span v-if="label" :class="[textSizes[size], 'font-secondary text-foreground leading-6']">{{ label }}</span>
  </label>
</template>
