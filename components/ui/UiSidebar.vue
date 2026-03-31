<script setup lang="ts">
defineProps<{
  title?: string
  userName?: string
  userEmail?: string
}>()
</script>

<template>
  <aside class="flex h-full w-[280px] flex-col gap-6 border-r border-sidebar-border bg-sidebar">
    <!-- Header -->
    <div class="flex h-[88px] items-center border-b border-sidebar-border px-8 py-6">
      <slot name="logo">
        <span class="text-lg font-bold font-primary text-primary">{{ title || 'LUNARIS' }}</span>
      </slot>
    </div>

    <!-- Navigation -->
    <nav class="flex flex-1 flex-col px-4">
      <slot />
    </nav>

    <!-- Footer -->
    <div v-if="userName" class="flex items-center gap-2 px-8 py-6">
      <div class="flex flex-1 flex-col gap-1">
        <span class="text-base font-secondary text-sidebar-accent-foreground leading-6">{{ userName }}</span>
        <span v-if="userEmail" class="text-base font-secondary text-sidebar-foreground leading-6">{{ userEmail }}</span>
      </div>
      <svg class="h-6 w-6 text-sidebar-foreground" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z" /></svg>
    </div>
  </aside>
</template>
