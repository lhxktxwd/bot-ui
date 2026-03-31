<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from '../../composables/useI18n'

const props = defineProps<{
  title?: string
  description?: string
  accept?: string
}>()

const { t } = useI18n()

const defaultTitle = computed(() => t('fileUpload.dragText'))
const defaultDescription = computed(() => '')

const emit = defineEmits<{
  files: [files: FileList]
}>()

const isDragOver = ref(false)

function handleDrop(event: DragEvent) {
  isDragOver.value = false
  if (event.dataTransfer?.files) {
    emit('files', event.dataTransfer.files)
  }
}

function handleChange(event: Event) {
  const target = event.target as HTMLInputElement
  if (target.files) {
    emit('files', target.files)
  }
}

const fileInput = ref<HTMLInputElement>()
</script>

<template>
  <div
    :class="[
      'flex flex-col items-center justify-center gap-3 rounded-[16px] border-2 border-dashed border-border bg-background p-10 transition-colors',
      isDragOver ? 'border-primary bg-primary/5' : '',
    ]"
    @dragover.prevent="isDragOver = true"
    @dragleave="isDragOver = false"
    @drop.prevent="handleDrop"
  >
    <svg class="h-10 w-10 text-muted-foreground" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
    </svg>
    <p class="text-sm font-medium font-primary text-foreground leading-6">{{ title || defaultTitle }}</p>
    <p v-if="description || defaultDescription" class="text-[13px] font-secondary text-muted-foreground leading-6">{{ description || defaultDescription }}</p>
    <input ref="fileInput" type="file" :accept="accept" class="hidden" @change="handleChange" />
    <button
      type="button"
      class="inline-flex items-center justify-center rounded-full font-primary font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer bg-background text-foreground border border-border shadow-sm h-10 px-4 py-2.5 gap-1.5 text-sm mt-2"
      @click="fileInput?.click()"
    >
      {{ t('fileUpload.clickToUpload') }}
    </button>
  </div>
</template>
