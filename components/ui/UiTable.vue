<script setup lang="ts">
defineProps<{
  columns: { key: string; label: string; width?: string }[]
  rows: Record<string, any>[]
}>()
</script>

<template>
  <div class="w-full overflow-hidden rounded-none border border-border bg-background">
    <!-- Header -->
    <div class="flex border-b border-border">
      <div
        v-for="col in columns"
        :key="col.key"
        class="flex flex-1 items-center px-3 py-3"
        :style="col.width ? { flexBasis: col.width, flexGrow: 0, flexShrink: 0 } : undefined"
      >
        <span class="text-sm font-primary text-muted-foreground leading-[1.43]">{{ col.label }}</span>
      </div>
    </div>
    <!-- Rows -->
    <div
      v-for="(row, i) in rows"
      :key="i"
      class="flex border-b border-border last:border-b-0"
    >
      <div
        v-for="col in columns"
        :key="col.key"
        class="flex flex-1 items-center px-3 py-3"
        :style="col.width ? { flexBasis: col.width, flexGrow: 0, flexShrink: 0 } : undefined"
      >
        <slot :name="col.key" :row="row" :value="row[col.key]">
          <span class="text-sm font-secondary text-foreground leading-[1.43]">{{ row[col.key] }}</span>
        </slot>
      </div>
    </div>
  </div>
</template>
