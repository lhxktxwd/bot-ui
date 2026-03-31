<script setup lang="ts">
type BadgeVariant = 'secondary' | 'success' | 'warning' | 'info'

const props = withDefaults(defineProps<{
  variant?: BadgeVariant
  icon?: boolean
}>(), {
  variant: 'secondary',
  icon: false,
})

const variantClasses: Record<BadgeVariant, string> = {
  secondary: 'bg-secondary text-secondary-foreground',
  success: 'bg-success text-success-foreground',
  warning: 'bg-warning text-warning-foreground',
  info: 'bg-info text-info-foreground',
}
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1 rounded-full font-primary text-sm leading-4',
      icon ? 'p-2' : 'px-2 py-2',
      variantClasses[variant],
    ]"
  >
    <slot />
  </span>
</template>
