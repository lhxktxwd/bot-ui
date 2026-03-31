<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useI18n, messages, type Locale } from '../../composables/useI18n'

interface DatePickerProps {
  modelValue?: Date | null
  startDate?: Date | null
  endDate?: Date | null
  mode?: 'year' | 'month' | 'date'
  range?: boolean
  placeholder?: string
  disabled?: boolean
  min?: Date
  max?: Date
}

const props = withDefaults(defineProps<DatePickerProps>(), {
  mode: 'date',
  range: false,
})

const { t, locale } = useI18n()

const defaultPlaceholder = computed(() => {
  if (props.range) return t('datePicker.rangePlaceholder')
  if (props.mode === 'year') return t('datePicker.yearPlaceholder')
  if (props.mode === 'month') return t('datePicker.monthPlaceholder')
  return t('datePicker.placeholder')
})

const emit = defineEmits<{
  'update:modelValue': [value: Date | null]
  'update:startDate': [value: Date | null]
  'update:endDate': [value: Date | null]
}>()

const isOpen = ref(false)
const viewDate = ref(new Date())
const selectingStart = ref(true)
const pickerRef = ref<HTMLElement>()

const weekdays = computed(() => messages[locale.value as Locale].datePicker.weekdays)
const months = computed(() => messages[locale.value as Locale].datePicker.months)

const currentYear = computed(() => viewDate.value.getFullYear())
const currentMonth = computed(() => viewDate.value.getMonth())

const displayText = computed(() => {
  const placeholder = props.placeholder || defaultPlaceholder.value
  if (props.range) {
    if (props.startDate && props.endDate) {
      return `${formatDate(props.startDate)} - ${formatDate(props.endDate)}`
    } else if (props.startDate) {
      return `${formatDate(props.startDate)} - ...`
    }
    return placeholder
  }
  if (props.modelValue) {
    return formatDate(props.modelValue)
  }
  return placeholder
})

function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const years = computed(() => {
  const start = currentYear.value - 6
  const end = currentYear.value + 5
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
})

const calendarDays = computed(() => {
  const firstDay = new Date(currentYear.value, currentMonth.value, 1)
  const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0)
  const startPadding = firstDay.getDay()
  const daysInMonth = lastDay.getDate()

  const days: { date: Date | null; isCurrentMonth: boolean }[] = []

  for (let i = 0; i < startPadding; i++) {
    days.push({ date: null, isCurrentMonth: false })
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push({
      date: new Date(currentYear.value, currentMonth.value, i),
      isCurrentMonth: true,
    })
  }

  return days
})

function isSelected(date: Date): boolean {
  if (props.range) {
    if (props.startDate && isSameDay(date, props.startDate)) return true
    if (props.endDate && isSameDay(date, props.endDate)) return true
    return false
  }
  return props.modelValue ? isSameDay(date, props.modelValue) : false
}

function isInRange(date: Date): boolean {
  if (!props.range || !props.startDate) return false
  if (!props.endDate) return isSameDay(date, props.startDate)
  return date >= props.startDate && date <= props.endDate
}

function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() &&
         a.getMonth() === b.getMonth() &&
         a.getDate() === b.getDate()
}

function isDisabled(date: Date): boolean {
  if (props.min && date < props.min) return true
  if (props.max && date > props.max) return true
  return false
}

function selectDate(date: Date, event?: MouseEvent) {
  event?.stopPropagation()
  if (isDisabled(date)) return

  if (props.range) {
    if (selectingStart.value) {
      emit('update:startDate', date)
      emit('update:endDate', null)
      selectingStart.value = false
    } else {
      if (props.startDate && date < props.startDate) {
        emit('update:startDate', date)
        emit('update:endDate', props.startDate)
      } else {
        emit('update:endDate', date)
      }
      selectingStart.value = true
    }
  } else {
    emit('update:modelValue', date)
  }
}

function selectYear(year: number, event?: MouseEvent) {
  event?.stopPropagation()
  viewDate.value = new Date(year, viewDate.value.getMonth(), 1)
  if (props.mode === 'year') {
    const date = new Date(year, 0, 1)
    if (props.range) {
      emit('update:startDate', date)
      emit('update:endDate', date)
    } else {
      emit('update:modelValue', date)
    }
  } else if (props.mode === 'date') {
    // 选择年份后切换到月份视图
    viewMode.value = 'months'
  }
}

function selectMonth(month: number, event?: MouseEvent) {
  event?.stopPropagation()
  viewDate.value = new Date(viewDate.value.getFullYear(), month, 1)
  if (props.mode === 'month') {
    const date = new Date(viewDate.value.getFullYear(), month, 1)
    if (props.range) {
      emit('update:startDate', date)
      emit('update:endDate', new Date(viewDate.value.getFullYear(), month + 1, 0))
    } else {
      emit('update:modelValue', date)
    }
  } else if (props.mode === 'date') {
    // 选择月份后切换到日期视图
    viewMode.value = 'days'
  }
}

function prev() {
  if (props.mode === 'year') {
    viewDate.value = new Date(viewDate.value.getFullYear() - 12, 0, 1)
  } else if (props.mode === 'month' || (props.mode === 'date' && viewMode.value === 'months')) {
    viewDate.value = new Date(viewDate.value.getFullYear() - 1, viewDate.value.getMonth(), 1)
  } else {
    viewDate.value = new Date(viewDate.value.getFullYear(), viewDate.value.getMonth() - 1, 1)
  }
}

function next() {
  if (props.mode === 'year') {
    viewDate.value = new Date(viewDate.value.getFullYear() + 12, 0, 1)
  } else if (props.mode === 'month' || (props.mode === 'date' && viewMode.value === 'months')) {
    viewDate.value = new Date(viewDate.value.getFullYear() + 1, viewDate.value.getMonth(), 1)
  } else {
    viewDate.value = new Date(viewDate.value.getFullYear(), viewDate.value.getMonth() + 1, 1)
  }
}

function clear() {
  if (props.range) {
    emit('update:startDate', null)
    emit('update:endDate', null)
  } else {
    emit('update:modelValue', null)
  }
  selectingStart.value = true
}

function confirm() {
  isOpen.value = false
}

const viewMode = ref<'days' | 'months' | 'years'>('days')

function toggleViewMode() {
  if (props.mode === 'date') {
    if (viewMode.value === 'days') viewMode.value = 'months'
    else if (viewMode.value === 'months') viewMode.value = 'years'
    else viewMode.value = 'days'
  }
}

function getHeaderText(): string {
  if (props.mode === 'year') return `${years.value[0]} - ${years.value[years.value.length - 1]}`
  if (viewMode.value === 'years') return `${years.value[0]} - ${years.value[years.value.length - 1]}`
  if (viewMode.value === 'months') return String(currentYear.value)
  return `${months.value[currentMonth.value]} ${currentYear.value}`
}

// Click outside to close
function handleClickOutside(event: MouseEvent) {
  if (pickerRef.value && !pickerRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

watch(() => isOpen.value, (open) => {
  if (open) {
    viewDate.value = props.modelValue || props.startDate || new Date()
    viewMode.value = props.mode === 'year' ? 'years' : props.mode === 'month' ? 'months' : 'days'
  }
})
</script>

<template>
  <div ref="pickerRef" class="relative">
    <div
      :class="[
        'flex h-10 w-full items-center rounded-full bg-background px-4 py-2',
        'border border-input font-secondary text-sm text-foreground',
        'focus-within:ring-2 focus-within:ring-ring',
        'disabled:cursor-not-allowed disabled:opacity-50',
        isOpen ? 'ring-2 ring-ring' : '',
      ]"
      @click="!disabled && (isOpen = !isOpen)"
    >
      <input
        type="text"
        readonly
        :value="displayText === defaultPlaceholder ? '' : displayText"
        :placeholder="defaultPlaceholder"
        :disabled="disabled"
        class="flex-1 bg-transparent border-0 outline-none shadow-none appearance-none p-0 m-0 placeholder:text-muted-foreground cursor-pointer disabled:cursor-not-allowed"
      />
      <svg
        class="h-4 w-4 text-foreground opacity-50 flex-shrink-0 ml-2"
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none"
      >
        <rect x="2" y="3" width="12" height="10" rx="2" stroke="currentColor" stroke-width="1.5"/>
        <path d="M2 6H14" stroke="currentColor" stroke-width="1.5"/>
        <path d="M5 1V3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M11 1V3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </div>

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
        class="absolute top-full z-50 mt-1 w-[280px] rounded-[16px] border border-border bg-popover p-4 shadow-md"
      >
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <button
            type="button"
            class="p-1 rounded hover:bg-muted text-foreground"
            @click="prev"
          >
            <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <span
            class="text-sm font-medium font-primary text-foreground cursor-pointer hover:text-muted-foreground"
            @click="toggleViewMode"
          >
            {{ getHeaderText() }}
          </span>
          <button
            type="button"
            class="p-1 rounded hover:bg-muted text-foreground"
            @click="next"
          >
            <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none">
              <path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>

        <!-- Days View -->
        <template v-if="(mode === 'date' && viewMode === 'days') || (mode === 'date' && viewMode === 'days')">
          <div class="grid grid-cols-7 gap-1 text-center mb-2">
            <span
              v-for="day in weekdays"
              :key="day"
              class="text-xs font-medium text-muted-foreground"
            >
              {{ day }}
            </span>
          </div>
          <div class="grid grid-cols-7 gap-1">
            <button
              v-for="{ date, isCurrentMonth } in calendarDays"
              :key="date?.toString() || Math.random()"
              type="button"
              :disabled="!date || isDisabled(date)"
              :class="[
                'h-8 w-8 rounded-full text-sm font-secondary flex items-center justify-center',
                !isCurrentMonth ? 'text-muted-foreground/50' : 'text-foreground',
                date && isSelected(date) ? 'bg-foreground text-white' : '',
                date && isInRange(date) && !isSelected(date) ? 'bg-secondary' : '',
                date && !isSelected(date) && !isInRange(date) ? 'hover:bg-muted' : '',
                'disabled:opacity-50 disabled:cursor-not-allowed',
              ]"
              @click="date && selectDate(date, $event)"
            >
              {{ date?.getDate() || '' }}
            </button>
          </div>
        </template>

        <!-- Months View -->
        <template v-if="(mode === 'date' && viewMode === 'months') || mode === 'month'">
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="(month, index) in months"
              :key="month"
              type="button"
              :class="[
                'py-2 rounded-lg text-sm font-secondary',
                index === currentMonth ? 'bg-foreground text-white' : 'text-foreground hover:bg-muted',
              ]"
              @click="selectMonth(index, $event)"
            >
              {{ month.slice(0, 3) }}
            </button>
          </div>
        </template>

        <!-- Years View -->
        <template v-if="(mode === 'date' && viewMode === 'years') || mode === 'year'">
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="year in years"
              :key="year"
              type="button"
              :class="[
                'py-2 rounded-lg text-sm font-secondary',
                year === currentYear ? 'bg-foreground text-white' : 'text-foreground hover:bg-muted',
              ]"
              @click="selectYear(year, $event)"
            >
              {{ year }}
            </button>
          </div>
        </template>

        <!-- Footer -->
        <div class="flex items-center justify-between mt-4 pt-3 border-t border-border">
          <button
            type="button"
            class="text-xs font-medium text-muted-foreground hover:text-foreground"
            @click="clear"
          >
            {{ t('clear') }}
          </button>
          <button
            type="button"
            class="text-xs font-medium text-foreground hover:text-muted-foreground"
            @click="confirm"
          >
            {{ t('done') }}
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>
