<script setup lang="ts">
type SpinnerSize = 'sm' | 'md' | 'lg' | 'xl'
type SpinnerVariant = 'default' | 'primary' | 'white'

interface Props {
  /**
   * Spinner size
   */
  size?: SpinnerSize
  /**
   * Spinner variant
   */
  variant?: SpinnerVariant
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  variant: 'default',
})

const sizeClasses: Record<SpinnerSize, string> = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-8 h-8',
  xl: 'w-12 h-12',
}

const variantClasses: Record<SpinnerVariant, string> = {
  default: 'text-muted-foreground',
  primary: 'text-primary',
  white: 'text-white',
}
</script>

<script lang="ts">
</script>

<template>
  <svg
    class="spinner animate-spin"
    :class="[sizeClasses[size], variantClasses[variant]]"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle
      class="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      stroke-width="4"
    />
    <path
      class="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
</template>
