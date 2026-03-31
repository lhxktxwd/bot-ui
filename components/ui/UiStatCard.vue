<script setup lang="ts">
defineProps<{
  label: string
  value: string | number
  change?: string
  trend?: 'up' | 'down'
}>()
</script>

<template>
  <div class="flex flex-col gap-2 rounded-none border border-border bg-card p-6 shadow-sm">
    <span class="text-sm font-secondary text-muted-foreground">{{ label }}</span>
    <span class="text-[28px] font-semibold font-primary text-foreground">{{ value }}</span>
    <div v-if="change" class="flex items-center gap-1">
      <svg
        v-if="trend === 'up'"
        class="h-3.5 w-3.5 text-success"
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
      >
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
      </svg>
      <svg
        v-else-if="trend === 'down'"
        class="h-3.5 w-3.5 text-error"
        xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
      >
        <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" /><polyline points="17 18 23 18 23 12" />
      </svg>
      <span
        :class="[
          'text-xs font-primary',
          trend === 'up' ? 'text-success' : trend === 'down' ? 'text-error' : 'text-muted-foreground',
        ]"
      >
        {{ change }}
      </span>
    </div>
  </div>
</template>
