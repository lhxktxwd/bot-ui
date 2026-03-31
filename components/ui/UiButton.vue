<script setup lang="ts">
type ButtonVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost'
type ButtonSize = 'small' | 'default' | 'large' | 'icon' | 'icon-large'

const props = withDefaults(defineProps<{
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  as?: string
}>(), {
  variant: 'default',
  size: 'default',
  as: 'button',
})

const variantClasses: Record<ButtonVariant, string> = {
  default: 'bg-primary text-primary-foreground',
  secondary: 'bg-secondary text-secondary-foreground',
  destructive: 'bg-destructive text-foreground',
  outline: 'bg-background text-foreground border border-border shadow-sm',
  ghost: 'text-foreground',
}

const sizeClasses: Record<ButtonSize, string> = {
  small: 'h-8 px-3 py-1.5 gap-1 text-xs',
  default: 'h-10 px-4 py-2.5 gap-1.5 text-sm',
  large: 'h-12 px-6 py-3 gap-1.5 text-sm',
  icon: 'h-10 w-10 p-2.5',
  'icon-large': 'h-12 w-12 p-3',
}
</script>

<template>
  <component
    :is="as"
    :class="[
      'inline-flex items-center justify-center rounded-full font-primary font-medium transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      'disabled:pointer-events-none disabled:opacity-50',
      'cursor-pointer',
      variantClasses[variant],
      sizeClasses[size],
    ]"
    :disabled="disabled"
  >
    <slot />
  </component>
</template>
