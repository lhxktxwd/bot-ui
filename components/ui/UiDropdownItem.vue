<script setup lang="ts">
defineProps<{
  label: string
  checked?: boolean
  shortcut?: string
  disabled?: boolean
}>()

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    type="button"
    :disabled="disabled"
    class="flex w-full items-center justify-between rounded-sm px-2 py-1.5 text-sm font-secondary text-popover-foreground hover:bg-muted cursor-pointer disabled:opacity-50"
    @click="emit('click')"
  >
    <div class="flex items-center gap-2">
      <svg v-if="checked" class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8L6 11L13 5" /></svg>
      <span :class="{ 'pl-6': !checked }">{{ label }}</span>
    </div>
    <span v-if="shortcut" class="text-xs text-muted-foreground opacity-60">{{ shortcut }}</span>
  </button>
</template>
