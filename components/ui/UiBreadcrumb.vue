<script setup lang="ts">
defineProps<{
  items: { label: string; href?: string }[]
}>()
</script>

<template>
  <nav class="flex items-center gap-2">
    <template v-for="(item, i) in items" :key="i">
      <span v-if="i > 0" class="text-muted-foreground">
        <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none">
          <path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <component
        :is="item.href ? 'a' : 'span'"
        :href="item.href"
        :class="[
          'text-sm font-secondary leading-[1.43]',
          i === items.length - 1 ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
        ]"
      >
        {{ item.label }}
      </component>
    </template>
  </nav>
</template>
