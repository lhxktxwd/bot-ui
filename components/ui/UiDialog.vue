<script setup lang="ts">
const props = withDefaults(defineProps<{
  open?: boolean
  title?: string
  description?: string
}>(), {
  open: false,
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
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center">
        <div class="fixed inset-0 bg-black/50" @click="close" />
        <div class="relative z-10 w-full max-w-[480px] overflow-hidden rounded-none border border-border bg-background shadow-sm">
          <div class="flex flex-col gap-1 p-6">
            <slot name="header">
              <h2 v-if="title" class="text-lg font-semibold font-primary text-foreground leading-[1.56]">{{ title }}</h2>
              <p v-if="description" class="text-sm font-secondary text-muted-foreground leading-[1.43]">{{ description }}</p>
            </slot>
          </div>
          <div v-if="$slots.actions" class="flex items-center gap-2 p-6">
            <slot name="actions" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
