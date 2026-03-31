<script setup lang="ts">
import UiIcon from './UiIcon.vue'

type AlertVariant = 'info' | 'success' | 'warning' | 'error'

const props = withDefaults(defineProps<{
  variant?: AlertVariant
  title: string
  description?: string
  icon?: string
}>(), {
  variant: 'info',
})

const variantClasses: Record<AlertVariant, string> = {
  info: 'bg-info text-info-foreground',
  success: 'bg-success text-success-foreground',
  warning: 'bg-warning text-warning-foreground',
  error: 'bg-error text-error-foreground',
}

const iconMap: Record<AlertVariant, string> = {
  info: 'info',
  success: 'success',
  warning: 'warning',
  error: 'error',
}
</script>

<template>
  <div
    :class="[
      'flex gap-3 rounded-none p-4',
      variantClasses[variant],
    ]"
  >
    <div class="flex-shrink-0">
      <slot name="icon">
        <UiIcon :name="icon || iconMap[variant]" size="lg" />
      </slot>
    </div>
    <div class="flex flex-col gap-1">
      <p class="text-base font-medium font-secondary leading-6">{{ title }}</p>
      <p v-if="description" class="text-base font-secondary leading-6">{{ description }}</p>
    </div>
  </div>
</template>
