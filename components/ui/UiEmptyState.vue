<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '../../composables/useI18n'
import UiButton from './UiButton.vue'

const props = defineProps<{
  icon?: string
  title?: string
  description?: string
  buttonLabel?: string
}>()

const { t } = useI18n()

const defaultTitle = computed(() => t('emptyState.title'))

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-4 rounded-none border border-border bg-card p-10">
    <slot name="icon">
      <svg class="h-12 w-12 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" />
      </svg>
    </slot>
    <h3 class="text-lg font-semibold font-primary text-foreground">{{ title || defaultTitle }}</h3>
    <p v-if="description" class="max-w-[280px] text-center text-sm font-secondary text-muted-foreground">{{ description }}</p>
    <UiButton v-if="buttonLabel" @click="emit('action')">{{ buttonLabel }}</UiButton>
  </div>
</template>
