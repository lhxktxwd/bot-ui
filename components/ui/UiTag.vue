<script setup lang="ts">
type TagVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info'
type TagSize = 'sm' | 'md' | 'lg'

interface Props {
  /**
   * Tag variant/color
   */
  variant?: TagVariant
  /**
   * Tag size
   */
  size?: TagSize
  /**
   * Whether the tag can be closed
   */
  closable?: boolean
  /**
   * Whether the tag is bordered
   */
  bordered?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'md',
  closable: false,
  bordered: false,
})

const emit = defineEmits<{
  close: []
}>()

const variantClasses: Record<TagVariant, string> = {
  default: 'bg-secondary text-secondary-foreground',
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  error: 'bg-error/10 text-error',
  info: 'bg-info/10 text-info',
}

const sizeClasses: Record<TagSize, string> = {
  sm: 'h-6 px-2 text-xs',
  md: 'h-7 px-2.5 text-sm',
  lg: 'h-8 px-3 text-base',
}
</script>

<script lang="ts">
</script>

<template>
  <span
    class="inline-flex items-center gap-1 rounded-full font-secondary font-medium transition-colors"
    :class="[
      variantClasses[variant],
      sizeClasses[size],
      bordered ? 'ring-1 ring-inset' : '',
      variant === 'default' && bordered ? 'ring-border' : '',
      variant === 'primary' && bordered ? 'ring-primary/20' : '',
      variant === 'success' && bordered ? 'ring-success/20' : '',
      variant === 'warning' && bordered ? 'ring-warning/20' : '',
      variant === 'error' && bordered ? 'ring-error/20' : '',
      variant === 'info' && bordered ? 'ring-info/20' : '',
    ]"
  >
    <slot />
    <button
      v-if="closable"
      type="button"
      class="inline-flex items-center justify-center rounded-full hover:bg-black/5 -mr-0.5 ml-0.5 p-0.5 transition-colors"
      @click="emit('close')"
    >
      <svg class="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M4 4L12 12M12 4L4 12" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
  </span>
</template>
