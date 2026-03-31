<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from '../../composables/useI18n'

const props = withDefaults(defineProps<{
  label?: string
  placeholder?: string
  modelValue?: string
  options?: { label: string; value: string }[]
  disabled?: boolean
  size?: 'sm' | 'default' | 'lg'
}>(), {
  options: () => [],
  size: 'default',
})

const { t } = useI18n()

const defaultPlaceholder = computed(() => t('selectPlaceholder'))

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const isOpen = ref(false)
const selected = computed(() =>
  props.options.find((o) => o.value === props.modelValue),
)

function select(value: string) {
  emit('update:modelValue', value)
  isOpen.value = false
}

const sizeClasses = {
  sm: 'h-8 px-3 text-xs',
  default: 'h-10 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
}
</script>

<template>
  <div class="relative flex flex-col gap-1.5">
    <label v-if="label" class="text-sm font-medium font-secondary text-foreground">
      {{ label }}
    </label>
    <button
      type="button"
      :disabled="disabled"
      :class="[
        'flex w-full items-center justify-between rounded-full bg-background py-2',
        'border border-input font-secondary',
        sizeClasses[size],
        'focus:outline-none focus:ring-2 focus:ring-ring',
        'disabled:cursor-not-allowed disabled:opacity-50',
      ]"
      @click="isOpen = !isOpen"
    >
      <span :class="selected ? 'text-foreground' : 'text-muted-foreground'">
        {{ selected?.label || placeholder || defaultPlaceholder }}
      </span>
      <svg
        class="h-4 w-4 text-foreground opacity-50 transition-transform"
        :class="{ 'rotate-180': isOpen }"
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none"
      >
        <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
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
        class="absolute top-full z-50 mt-1 w-full rounded-[16px] border border-border bg-popover p-1 shadow-md"
      >
        <button
          v-for="option in options"
          :key="option.value"
          type="button"
          class="flex w-full items-center rounded-sm px-2 py-1.5 text-sm font-secondary text-popover-foreground hover:bg-muted cursor-pointer"
          @click="select(option.value)"
        >
          {{ option.label }}
        </button>
      </div>
    </Transition>
  </div>
</template>
