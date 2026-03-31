<script setup lang="ts">
import { ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  open?: boolean
  title: string
}>(), {
  open: false,
})

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const isOpen = ref(props.open)

watch(() => props.open, (val) => { isOpen.value = val })

function toggle() {
  isOpen.value = !isOpen.value
  emit('update:open', isOpen.value)
}
</script>

<template>
  <div class="border-b border-border">
    <button
      type="button"
      class="flex w-full items-center justify-between px-4 py-4 text-base font-medium font-primary text-foreground leading-6 cursor-pointer"
      @click="toggle"
    >
      <span>{{ title }}</span>
      <svg
        class="h-4 w-4 text-foreground transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none"
      >
        <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="max-h-0 opacity-0"
      enter-to-class="max-h-96 opacity-100"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="max-h-96 opacity-100"
      leave-to-class="max-h-0 opacity-0"
    >
      <div v-if="isOpen" class="overflow-hidden pb-4">
        <div class="px-4 text-sm font-secondary text-muted-foreground leading-[1.43]">
          <slot />
        </div>
      </div>
    </Transition>
  </div>
</template>
