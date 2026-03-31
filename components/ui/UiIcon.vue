<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  /**
   * Icon name from Iconify Carbon icon set
   * e.g. 'home', 'user', 'settings', 'add', 'close'
   */
  name?: string
  /**
   * Icon set name (default: 'carbon')
   */
  set?: string
  /**
   * Custom SVG string for third-party icons
   */
  svg?: string
  /**
   * Icon size
   */
  size?: 'sm' | 'md' | 'lg' | number
  /**
   * Icon color - uses CSS color value or theme color
   */
  color?: string
  /**
   * Base URL for local icons (e.g. '/icons/')
   * If provided, will load from local instead of Iconify CDN
   */
  localBase?: string
  /**
   * Icon file extension for local icons (default: 'svg')
   */
  extension?: string
}

const props = withDefaults(defineProps<Props>(), {
  name: '',
  set: 'carbon',
  svg: '',
  size: 'md',
  color: 'currentColor',
  localBase: '',
  extension: 'svg',
})

const sizeMap = {
  sm: 16,
  md: 20,
  lg: 24,
}

const iconSize = computed(() => {
  if (typeof props.size === 'number') return props.size
  return sizeMap[props.size]
})

// Icon URL - use local if localBase is provided, otherwise use Iconify CDN
const iconUrl = computed(() => {
  if (!props.name) return ''

  // Use local icons if base URL is provided
  if (props.localBase) {
    // Remove trailing slash from base and add extension
    const base = props.localBase.replace(/\/$/, '')
    return `${base}/${props.name}.${props.extension}`
  }

  // Fallback to Iconify CDN
  return `https://api.iconify.design/${props.set}/${props.name}.svg`
})

const sizeStyle = computed(() => ({
  width: `${iconSize.value}px`,
  height: `${iconSize.value}px`,
}))

// Predefined common Carbon icons as inline SVG (for offline use)
const predefinedIcons: Record<string, string> = {
  'home': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16.612 2.214a1.01 1.01 0 0 0-1.242 0L1 13.419l1.243 1.572L4 13.621V26a2.004 2.004 0 0 0 2 2h20a2.004 2.004 0 0 0 2-2V13.63l1.755 1.36L30 13.419zM18 26h-4v-8h4zm2 0v-8a2.002 2.002 0 0 0-2-2h-4a2.002 2.002 0 0 0-2 2v8H6V12.062l10-7.79l10 7.8V26z"/></svg>`,
  'user': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 4a5 5 0 1 1-5 5a5 5 0 0 1 5-5m0-2a7 7 0 1 0 7 7a7 7 0 0 0-7-7zm10 28h-2v-5a5 5 0 0 0-5-5h-6a5 5 0 0 0-5 5v5H6v-5a7 7 0 0 1 7-7h6a7 7 0 0 1 7 7z"/></svg>`,
  'settings': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M27 16.76v-1.53l1.92-1.68A1 1 0 0 0 29.3 11l-2.36-4.07a1.06 1.06 0 0 0-.34-.34l-.04-.02l-.03-.01a1 1 0 0 0-1.14.2l-1.88 1.88a.6.6 0 0 1-.33.18l-.29.05h-.18a6.03 6.03 0 0 0-.72-.42l-.15-.37a.6.6 0 0 1-.05-.24l-.01-.14V6.1a1 1 0 0 0-1-1.1h-4.72a1 1 0 0 0-1 1.1l.01.25a.6.6 0 0 1-.06.25l-.05.13l-.15.37a6.03 6.03 0 0 0-.72.42h-.18l-.29-.05a.6.6 0 0 1-.33-.18l-1.88-1.88a1 1 0 0 0-1.55.17l-2.36 4.07a1 1 0 0 0 .38 1.45l1.92 1.68v1.53l-1.92 1.68a1 1 0 0 0-.38 1.45l2.36 4.07a1 1 0 0 0 1.55.17l1.88-1.88a.6.6 0 0 1 .33-.18l.29-.05h.18a6.03 6.03 0 0 0 .72.42l.15.37a.6.6 0 0 1 .05.24l.01.14V25.9a1 1 0 0 0 1 1.1h4.72a1 1 0 0 0 1-1.1l-.01-.25a.6.6 0 0 1 .06-.25l.05-.13l.15-.37a6.03 6.03 0 0 0 .72-.42h.18l.29.05a.6.6 0 0 1 .33.18l1.88 1.88a1 1 0 0 0 1.55-.17l2.36-4.07a1 1 0 0 0-.38-1.45zM25.26 22l-1.64 1.44a2.6 2.6 0 0 0-1.45.8l-.22.54a4.07 4.07 0 0 1-.55.89l-.43.44l.02.74v.01l-.02 1.14h-2.33l-.02-1.14V26l.02-.74l-.43-.44a4.07 4.07 0 0 1-.55-.89l-.22-.54a2.6 2.6 0 0 0-1.45-.8L13.74 22l-.74 1.29l-2.05-3.55l1.64-1.44a2.6 2.6 0 0 0 .77-1.38l.06-.58a4.07 4.07 0 0 1 0-1.48l-.06-.58a2.6 2.6 0 0 0-.77-1.38l-1.64-1.44l2.05-3.55l1.64 1.44a2.6 2.6 0 0 0 1.45.8l.58.08a4.07 4.07 0 0 1 .89 0l.58-.08a2.6 2.6 0 0 0 1.45-.8l1.64-1.44l2.05 3.55l-1.64 1.44a2.6 2.6 0 0 0-.77 1.38l-.06.58a4.07 4.07 0 0 1 0 1.48l.06.58a2.6 2.6 0 0 0 .77 1.38l1.64 1.44zM16 12a4 4 0 1 1-4 4a4 4 0 0 1 4-4m0-2a6 6 0 1 0 6 6a6 6 0 0 0-6-6z"/></svg>`,
  'add': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M17 15V8h-2v7H8v2h7v7h2v-7h7v-2z"/></svg>`,
  'close': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M17.414 16L24 9.414L22.586 8L16 14.586L9.414 8L8 9.414L14.586 16L8 22.586L9.414 24L16 17.414L22.586 24L24 22.586z"/></svg>`,
  'search': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M29 27.586l-7.552-7.552a11.018 11.018 0 1 0-1.414 1.414L27.586 29zM4 13a9 9 0 1 1 9 9a9.01 9.01 0 0 1-9-9z"/></svg>`,
  'edit': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M2 26h28v2H2zM25.4 9c.8-.8.8-2 0-2.8l-3.6-3.6c-.8-.8-2-.8-2.8 0l-15 15V24h6.4l15-15zm-5-5L24 7.6l-3 3L17.4 7l3-3zM6 22v-3.6l10-10l3.6 3.6l-10 10z"/></svg>`,
  'trash': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M12 12h2v12h-2zm6 0h2v12h-2z"/><path d="M4 6v2h2v20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8h2V6zm4 22V8h16v20zm4-26h8v2h-8z"/></svg>`,
  'checkmark': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M13 24L4 15l-1.4 1.4L13 27l21-21L31.6 4.6z"/></svg>`,
  'chevron-down': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 22L6 12l1.4-1.4L16 19.2l8.6-8.6L26 12z"/></svg>`,
  'chevron-up': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 10l10 10-1.4 1.4L16 12.8l-8.6 8.6L6 20z"/></svg>`,
  'chevron-left': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M10 16l10-10l1.4 1.4L12.8 16l8.6 8.6L20 26z"/></svg>`,
  'chevron-right': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M22 16l-10 10l-1.4-1.4l8.6-8.6l-8.6-8.6L12 6z"/></svg>`,
  'menu': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M4 6h24v2H4zm0 9h24v2H4zm0 9h24v2H4z"/></svg>`,
  'more': `<svg viewBox="0 0 32 32" fill="currentColor"><circle cx="16" cy="8" r="2"/><circle cx="16" cy="16" r="2"/><circle cx="16" cy="24" r="2"/></svg>`,
  'download': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M26 24v4H6v-4H4v4a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2v-4zm0-10l-1.4-1.4-8.6 8.6V2h-2v19.2l-8.6-8.6L4 14l12 12z"/></svg>`,
  'upload': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M6 18v4h20v-4h2v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4zm10-4.2l-8.6-8.6L10 4l12 12-1.4 1.4-8.6-8.6V30h-2V13.8z"/></svg>`,
  'calendar': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M26 4h-4V2h-2v2h-8V2h-2v2H6a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 22H6V12h20zm0-16H6V6h20z"/></svg>`,
  'time': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 30a14 14 0 1 1 14-14a14 14 0 0 1-14 14zm0-26a12 12 0 1 0 12 12A12 12 0 0 0 16 4z"/><path d="M20.59 22L15 16.41V7h2v8.58l5 5.01z"/></svg>`,
  'email': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M28 6H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-2.2 2L16 14.78L6.2 8zM4 24V8.91l11.43 7.91a1 1 0 0 0 1.14 0L28 8.91V24z"/></svg>`,
  'password': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M21 2a9 9 0 0 0-9 9 8.87 8.87 0 0 0 .39 2.61L2 24v6h6l10.39-10.39A9 9 0 0 0 30 11a9 9 0 0 0-9-9zm0 14a5 5 0 1 1 5-5a5 5 0 0 1-5 5z"/></svg>`,
  'warning': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 2C8.3 2 2 8.3 2 16s6.3 14 14 14 14-6.3 14-14S23.7 2 16 2zm-1.1 6h2.2v11h-2.2V8zM16 25c-.8 0-1.5-.7-1.5-1.5S15.2 22 16 22s1.5.7 1.5 1.5S16.8 25 16 25z"/></svg>`,
  'error': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 2C8.2 2 2 8.2 2 16s6.2 14 14 14 14-6.2 14-14S23.8 2 16 2zm5.4 21L16 17.6 10.6 23 9 21.4l5.4-5.4L9 10.6 10.6 9l5.4 5.4L21.4 9l1.6 1.6-5.4 5.4 5.4 5.4-1.6 1.6z"/></svg>`,
  'info': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 2a14 14 0 1 0 14 14A14 14 0 0 0 16 2zm0 6a1.5 1.5 0 1 1-1.5 1.5A1.5 1.5 0 0 1 16 8zm4 16.5h-8v-2h2.5v-6.5H12v-2h4v8.5H20v2z"/></svg>`,
  'success': `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 2C8.3 2 2 8.3 2 16s6.3 14 14 14 14-6.3 14-14S23.7 2 16 2zm-2 21.6l-7-7 1.6-1.6 5.4 5.4 9.4-9.4 1.6 1.6-11 11z"/></svg>`,
}

// Check if icon is predefined (for offline use)
const predefinedSvg = computed(() => {
  if (!props.name || props.svg) return ''
  const key = `${props.set}:${props.name}`
  return predefinedIcons[key] || predefinedIcons[props.name] || ''
})
</script>

<template>
  <!-- Predefined inline SVG (offline mode) -->
  <span
    v-if="name && predefinedSvg && !localBase && !svg"
    class="ui-icon"
    :class="[$attrs.class]"
    :style="[sizeStyle, { color }]"
    v-html="predefinedSvg"
  />
  <!-- Local icon file -->
  <img
    v-else-if="name && localBase && !svg"
    :src="iconUrl"
    :style="sizeStyle"
    class="ui-icon"
    :class="[$attrs.class]"
    alt=""
    aria-hidden="true"
    @error="$event.target.style.display='none'"
  />
  <!-- Iconify CDN Icon -->
  <img
    v-else-if="name && !svg"
    :src="iconUrl"
    :style="sizeStyle"
    class="ui-icon"
    :class="[$attrs.class]"
    alt=""
    aria-hidden="true"
  />
  <!-- Custom SVG Icon -->
  <span
    v-else-if="svg"
    class="ui-icon"
    :class="[$attrs.class]"
    :style="[sizeStyle, { color }]"
    v-html="svg"
  />
  <!-- Fallback slot -->
  <span
    v-else
    class="ui-icon"
    :class="[$attrs.class]"
    :style="sizeStyle"
  >
    <slot />
  </span>
</template>

<style scoped>
.ui-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ui-icon :deep(svg) {
  width: 100%;
  height: 100%;
}
</style>
