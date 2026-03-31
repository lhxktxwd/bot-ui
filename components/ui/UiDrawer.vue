<script setup lang="ts">
const props = withDefaults(defineProps<{
  open?: boolean
  title?: string
  side?: 'right' | 'left'
}>(), {
  open: false,
  side: 'right',
})

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

function close() {
  emit('update:open', false)
}
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 z-50 flex" :class="side === 'right' ? 'justify-end' : 'justify-start'">
        <div class="fixed inset-0 bg-black/50" @click="close" />
        <Transition
          enter-active-class="transition ease-out duration-300"
          :enter-from-class="side === 'right' ? 'translate-x-full' : '-translate-x-full'"
          enter-to-class="translate-x-0"
          leave-active-class="transition ease-in duration-200"
          leave-from-class="translate-x-0"
          :leave-to-class="side === 'right' ? 'translate-x-full' : '-translate-x-full'"
        >
          <div
            v-if="open"
            class="relative z-10 flex h-full w-[480px] flex-col overflow-hidden border-border bg-card"
            :class="side === 'right' ? 'border-l' : 'border-r'"
          >
            <div class="flex items-center justify-between border-b border-border px-6 py-5">
              <h2 class="text-base font-semibold font-primary text-foreground leading-6">{{ title }}</h2>
              <button type="button" class="text-muted-foreground hover:text-foreground cursor-pointer" @click="close">
                <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div class="flex-1 overflow-y-auto p-6">
              <slot />
            </div>

            <div v-if="$slots.actions" class="flex items-center justify-end gap-3 border-t border-border px-6 py-4">
              <slot name="actions" />
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
