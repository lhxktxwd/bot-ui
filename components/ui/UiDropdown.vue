<script setup lang="ts">
import { ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  open?: boolean
  width?: string
}>(), {
  open: false,
  width: '240px',
})

const isOpen = ref(props.open)
watch(() => props.open, (v) => { isOpen.value = v })
</script>

<template>
  <div class="relative inline-block">
    <div @click="isOpen = !isOpen">
      <slot name="trigger" />
    </div>
    <Transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        class="absolute left-0 top-full z-50 mt-1 overflow-hidden rounded-[16px] border border-border bg-popover shadow-md"
        :style="{ width }"
      >
        <slot />
      </div>
    </Transition>
  </div>
</template>
