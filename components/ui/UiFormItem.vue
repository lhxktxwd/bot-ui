<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  /**
   * Label text
   */
  label?: string
  /**
   * Whether the field is required
   */
  required?: boolean
  /**
   * Error message
   */
  error?: string
  /**
   * Help text / Description
   */
  help?: string
  /**
   * Label position
   */
  labelPosition?: 'top' | 'left'
  /**
   * Label width (when labelPosition is 'left')
   */
  labelWidth?: string | number
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  required: false,
  error: '',
  help: '',
  labelPosition: 'top',
  labelWidth: '120px',
})

const labelWidthValue = computed(() => {
  if (typeof props.labelWidth === 'number') return `${props.labelWidth}px`
  return props.labelWidth
})
</script>

<template>
  <div
    class="form-item"
    :class="[
      labelPosition === 'left' ? 'form-item--horizontal' : 'form-item--vertical',
      error ? 'form-item--error' : '',
    ]"
  >
    <label
      v-if="label"
      class="form-item__label text-sm font-medium font-secondary text-foreground"
      :class="[
        required ? 'form-item__label--required' : '',
      ]"
      :style="labelPosition === 'left' ? { width: labelWidthValue } : {}"
    >
      {{ label }}
    </label>
    <div class="form-item__content">
      <slot />
      <p
        v-if="error"
        class="form-item__error mt-1.5 text-sm font-secondary text-destructive leading-5"
      >
        {{ error }}
      </p>
      <p
        v-else-if="help"
        class="form-item__help mt-1.5 text-sm font-secondary text-muted-foreground leading-5"
      >
        {{ help }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.form-item {
  display: flex;
}

.form-item--vertical {
  flex-direction: column;
  gap: 6px;
}

.form-item--horizontal {
  flex-direction: row;
  align-items: flex-start;
  gap: 16px;
}

.form-item--horizontal .form-item__label {
  flex-shrink: 0;
  padding-top: 8px;
  text-align: right;
}

.form-item--horizontal .form-item__content {
  flex: 1;
  min-width: 0;
}

.form-item__label--required::after {
  content: '*';
  color: var(--color-destructive, #ef4444);
  margin-left: 4px;
}
</style>
