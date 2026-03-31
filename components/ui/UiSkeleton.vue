<script setup lang="ts">
import { computed } from 'vue'

type SkeletonVariant = 'text' | 'circular' | 'rectangular' | 'rounded'

interface Props {
  /**
   * Skeleton variant
   */
  variant?: SkeletonVariant
  /**
   * Width - can be CSS value or number (px)
   */
  width?: string | number
  /**
   * Height - can be CSS value or number (px)
   */
  height?: string | number
  /**
   * Enable animation
   */
  animated?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'text',
  animated: true,
})

const widthValue = computed(() => {
  if (typeof props.width === 'number') return `${props.width}px`
  return props.width
})

const heightValue = computed(() => {
  if (typeof props.height === 'number') return `${props.height}px`
  return props.height
})

const variantClasses: Record<SkeletonVariant, string> = {
  text: 'rounded-sm',
  circular: 'rounded-full',
  rectangular: 'rounded-none',
  rounded: 'rounded-md',
}
</script>

<script lang="ts">
import { computed } from 'vue'
</script>

<template>
  <div
    class="skeleton bg-secondary"
    :class="[
      variantClasses[variant],
      { 'skeleton--animated': animated },
    ]"
    :style="{
      width: widthValue,
      height: heightValue,
    }"
  />
</template>

<style scoped>
.skeleton {
  display: block;
}

.skeleton--animated {
  position: relative;
  overflow: hidden;
}

.skeleton--animated::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.4),
    transparent
  );
  animation: skeleton-loading 1.5s infinite;
}

@keyframes skeleton-loading {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}
</style>
