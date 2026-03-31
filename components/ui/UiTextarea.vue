<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '../../composables/useI18n'

const props = withDefaults(defineProps<{
  label?: string
  placeholder?: string
  modelValue?: string
  disabled?: boolean
  rows?: number
  size?: 'sm' | 'default' | 'lg'
}>(), {
  rows: 3,
  size: 'default',
})

const { t } = useI18n()

const defaultPlaceholder = computed(() => t('textareaPlaceholder'))

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs',
  default: 'px-4 py-2 text-sm',
  lg: 'px-5 py-3 text-base',
}
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" class="text-sm font-medium font-secondary text-foreground">
      {{ label }}
    </label>
    <textarea
      :value="modelValue"
      :placeholder="placeholder || defaultPlaceholder"
      :disabled="disabled"
      :rows="rows"
      :class="[
        'w-full rounded-[16px] bg-background font-secondary text-foreground',
        sizeClasses[size],
        'border border-input placeholder:text-muted-foreground',
        'focus:outline-none focus:ring-2 focus:ring-ring',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'resize-none',
      ]"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
  </div>
</template>
