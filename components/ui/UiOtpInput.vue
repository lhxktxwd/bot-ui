<script setup lang="ts">
const props = withDefaults(defineProps<{
  label?: string
  length?: number
  modelValue?: string
}>(), {
  length: 6,
  modelValue: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const inputs = ref<HTMLInputElement[]>([])

function handleInput(index: number, event: Event) {
  const target = event.target as HTMLInputElement
  const value = target.value.slice(-1)
  target.value = value

  const chars = props.modelValue.split('')
  chars[index] = value
  emit('update:modelValue', chars.join(''))

  if (value && index < props.length - 1) {
    inputs.value[index + 1]?.focus()
  }
}

function handleKeydown(index: number, event: KeyboardEvent) {
  if (event.key === 'Backspace' && !props.modelValue[index] && index > 0) {
    inputs.value[index - 1]?.focus()
  }
}

const separatorIndex = Math.floor(props.length / 2)
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" class="text-sm font-medium font-secondary text-foreground">
      {{ label }}
    </label>
    <div class="flex items-center gap-[-1px]">
      <template v-for="(_, i) in length" :key="i">
        <div v-if="i === separatorIndex" class="flex h-10 w-10 items-center justify-center">
          <span class="text-sm text-foreground">&bull;</span>
        </div>
        <input
          :ref="(el) => { if (el) inputs[i] = el as HTMLInputElement }"
          type="text"
          inputmode="numeric"
          maxlength="1"
          :value="modelValue[i] || ''"
          :class="[
            'h-10 w-0 flex-1 border border-input bg-background text-center font-secondary text-sm text-foreground',
            'focus:outline-none focus:ring-2 focus:ring-ring focus:z-10',
            i === 0 ? 'rounded-l-full' : '',
            i === separatorIndex - 1 ? 'rounded-r-md' : '',
            i === separatorIndex ? 'rounded-l-md' : '',
            i === length - 1 ? 'rounded-r-full' : '',
            i > 0 && i !== separatorIndex ? '-ml-px' : '',
          ]"
          @input="handleInput(i, $event)"
          @keydown="handleKeydown(i, $event)"
        />
      </template>
    </div>
  </div>
</template>
