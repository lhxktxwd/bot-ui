<script setup lang="ts">
type AvatarSize = 'sm' | 'md' | 'lg'

const props = withDefaults(defineProps<{
  src?: string
  alt?: string
  initials?: string
  size?: AvatarSize
}>(), {
  size: 'md',
})

const sizeClasses: Record<AvatarSize, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
}
</script>

<template>
  <div
    :class="[
      'inline-flex items-center justify-center overflow-hidden rounded-full bg-secondary',
      sizeClasses[size],
    ]"
  >
    <img
      v-if="src"
      :src="src"
      :alt="alt || ''"
      class="h-full w-full object-cover"
    />
    <span v-else class="font-semibold font-primary text-secondary-foreground">
      {{ initials || '?' }}
    </span>
  </div>
</template>
