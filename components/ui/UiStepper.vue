<script setup lang="ts">
defineProps<{
  steps: { label: string; active?: boolean; completed?: boolean }[]
}>()
</script>

<template>
  <div class="flex items-center">
    <template v-for="(step, i) in steps" :key="i">
      <div class="flex items-center gap-2">
        <div
          :class="[
            'flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold font-primary',
            step.active || step.completed
              ? 'bg-primary text-primary-foreground'
              : 'border border-border bg-secondary text-muted-foreground',
          ]"
        >
          {{ i + 1 }}
        </div>
        <span
          :class="[
            'text-sm font-medium font-secondary leading-6',
            step.active || step.completed ? 'text-foreground' : 'text-muted-foreground',
          ]"
        >
          {{ step.label }}
        </span>
      </div>
      <div
        v-if="i < steps.length - 1"
        :class="[
          'mx-2 h-0.5 w-12',
          step.completed ? 'bg-primary' : 'bg-border',
        ]"
      />
    </template>
  </div>
</template>
