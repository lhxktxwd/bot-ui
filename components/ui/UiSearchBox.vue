<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '../../composables/useI18n'

const props = defineProps<{
  modelValue?: string
  placeholder?: string
}>()

const { t } = useI18n()

const defaultPlaceholder = computed(() => t('searchPlaceholder'))

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="flex items-center gap-2 rounded-sm px-2 py-1.5">
    <svg class="h-4 w-4 flex-shrink-0 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="7" cy="7" r="5" />
      <path d="M11 11L14 14" />
    </svg>
    <input
      type="text"
      :value="modelValue"
      :placeholder="placeholder || defaultPlaceholder"
      class="flex-1 bg-transparent text-sm font-secondary text-foreground placeholder:text-muted-foreground focus:outline-none"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <button
      v-if="modelValue"
      type="button"
      class="flex-shrink-0 text-foreground cursor-pointer"
      @click="emit('update:modelValue', '')"
    >
      <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 4L12 12M12 4L4 12" />
      </svg>
    </button>
  </div>
</template>
