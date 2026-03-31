<script setup lang="ts">
type StatusVariant = 'active' | 'inactive' | 'pending'

const props = withDefaults(defineProps<{
  variant?: StatusVariant
  label?: string
}>(), {
  variant: 'active',
})

const variantClasses: Record<StatusVariant, { bg: string; dot: string; text: string }> = {
  active: {
    bg: 'bg-success',
    dot: 'bg-success-foreground',
    text: 'text-success-foreground',
  },
  inactive: {
    bg: 'bg-secondary',
    dot: 'bg-muted-foreground',
    text: 'text-muted-foreground',
  },
  pending: {
    bg: 'bg-warning',
    dot: 'bg-warning-foreground',
    text: 'text-warning-foreground',
  },
}

const defaultLabels: Record<StatusVariant, string> = {
  active: 'Active',
  inactive: 'Inactive',
  pending: 'Pending',
}
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 rounded-full px-3 py-1',
      variantClasses[variant].bg,
    ]"
  >
    <span :class="['h-2 w-2 rounded-full', variantClasses[variant].dot]" />
    <span :class="['text-xs font-medium font-primary leading-[1.5]', variantClasses[variant].text]">
      {{ label || defaultLabels[variant] }}
    </span>
  </span>
</template>
