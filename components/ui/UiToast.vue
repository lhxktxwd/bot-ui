<script setup lang="ts">
type ToastVariant = 'success' | 'error'

const props = withDefaults(defineProps<{
  variant?: ToastVariant
  title: string
  description?: string
  visible?: boolean
}>(), {
  variant: 'success',
  visible: true,
})

const emit = defineEmits<{
  close: []
}>()

const variantClasses: Record<ToastVariant, string> = {
  success: 'bg-success text-success-foreground',
  error: 'bg-error text-error-foreground',
}

const iconName: Record<ToastVariant, string> = {
  success: 'circle-check',
  error: 'circle-x',
}
</script>

<template>
  <Transition
    enter-active-class="transition ease-out duration-200"
    enter-from-class="opacity-0 translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition ease-in duration-150"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-2"
  >
    <div
      v-if="visible"
      :class="[
        'flex items-center gap-3 rounded-[16px] p-4',
        variantClasses[variant],
      ]"
    >
      <svg class="h-5 w-5 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <template v-if="variant === 'success'">
          <circle cx="12" cy="12" r="10" />
          <path d="M9 12l2 2 4-4" />
        </template>
        <template v-else>
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </template>
      </svg>

      <div class="flex flex-1 flex-col gap-0.5">
        <p class="text-sm font-semibold font-primary">{{ title }}</p>
        <p v-if="description" class="text-[13px] font-secondary">{{ description }}</p>
      </div>

      <button type="button" class="flex-shrink-0 cursor-pointer" @click="emit('close')">
        <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  </Transition>
</template>
