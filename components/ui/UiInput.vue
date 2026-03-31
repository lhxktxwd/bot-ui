<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '../../composables/useI18n'

const props = withDefaults(defineProps<{
  label?: string
  placeholder?: string
  modelValue?: string
  disabled?: boolean
  type?: string
  size?: 'sm' | 'default' | 'lg'
}>(), {
  type: 'text',
  size: 'default',
})

const { t } = useI18n()

const defaultPlaceholder = computed(() => t('inputPlaceholder'))

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const sizeClasses = {
  sm: 'h-8 px-3 text-xs',
  default: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
}
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" class="text-sm font-medium font-secondary text-foreground">
      {{ label }}
    </label>
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder || defaultPlaceholder"
      :disabled="disabled"
      :class="[
        'w-full rounded-full bg-background py-2 font-secondary text-foreground',
        sizeClasses[size],
        'border border-input placeholder:text-muted-foreground',
        'focus:outline-none focus:ring-2 focus:ring-ring',
        'disabled:cursor-not-allowed disabled:opacity-50',
      ]"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
  </div>
</template>
