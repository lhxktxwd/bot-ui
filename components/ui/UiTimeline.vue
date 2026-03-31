<script setup lang="ts">
defineProps<{
  items: {
    title: string
    description?: string
    time?: string
    color?: string
  }[]
}>()
</script>

<template>
  <div class="flex flex-col">
    <div
      v-for="(item, i) in items"
      :key="i"
      class="flex gap-4"
    >
      <!-- Timeline indicator -->
      <div class="flex flex-col items-center">
        <div
          class="h-3 w-3 rounded-full"
          :class="item.color || (i === 0 ? 'bg-primary' : i === items.length - 1 ? 'bg-muted-foreground' : 'bg-success')"
        />
        <div
          v-if="i < items.length - 1"
          class="w-0.5 flex-1 bg-border"
        />
      </div>

      <!-- Content -->
      <div class="flex flex-col gap-1 pb-6">
        <span class="text-sm font-medium font-primary text-foreground leading-6">{{ item.title }}</span>
        <span v-if="item.description" class="text-[13px] font-secondary text-muted-foreground leading-6">{{ item.description }}</span>
        <span v-if="item.time" class="text-xs font-secondary text-muted-foreground leading-6">{{ item.time }}</span>
      </div>
    </div>
  </div>
</template>
