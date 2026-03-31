<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '../../composables/useI18n'

const props = withDefaults(defineProps<{
  modelValue?: number
  total: number
  perPage?: number
}>(), {
  modelValue: 1,
  perPage: 10,
})

const { t } = useI18n()

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const totalPages = computed(() => Math.ceil(props.total / props.perPage))

const visiblePages = computed(() => {
  const pages: (number | '...')[] = []
  const current = props.modelValue
  const total = totalPages.value

  if (total <= 5) {
    for (let i = 1; i <= total; i++) pages.push(i)
  } else {
    pages.push(1)
    if (current > 3) pages.push('...')
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
      pages.push(i)
    }
    if (current < total - 2) pages.push('...')
    pages.push(total)
  }
  return pages
})
</script>

<template>
  <nav class="flex items-center gap-2">
    <button
      type="button"
      class="inline-flex h-10 items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-primary text-foreground cursor-pointer disabled:opacity-50"
      :disabled="modelValue <= 1"
      @click="emit('update:modelValue', modelValue - 1)"
    >
      {{ t('pagination.prev') }}
    </button>

    <template v-for="(page, i) in visiblePages" :key="i">
      <span v-if="page === '...'" class="flex h-10 w-10 items-center justify-center text-sm text-muted-foreground">...</span>
      <button
        v-else
        type="button"
        :class="[
          'flex h-10 w-10 items-center justify-center rounded-full text-sm font-primary transition-colors cursor-pointer',
          page === modelValue
            ? 'border border-border bg-background text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground',
        ]"
        @click="emit('update:modelValue', page)"
      >
        {{ page }}
      </button>
    </template>

    <button
      type="button"
      class="inline-flex h-10 items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-primary text-foreground cursor-pointer disabled:opacity-50"
      :disabled="modelValue >= totalPages"
      @click="emit('update:modelValue', modelValue + 1)"
    >
      {{ t('pagination.next') }}
    </button>
  </nav>
</template>
