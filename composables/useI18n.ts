import { ref, inject, provide, computed, type InjectionKey } from 'vue'
import type { Locale, LocaleMessages, I18nConfig } from './i18n'
import { messages as defaultMessages, mergeMessages, defaultI18nConfig } from './i18n'

export * from './i18n'
export type { Locale, LocaleMessages, I18nConfig }

export const I18nKey: InjectionKey<I18nInstance> = Symbol('i18n')

export interface I18nInstance {
  locale: Locale
  t: (key: string, fallback?: string) => string
  setLocale: (locale: Locale) => void
}

export function createI18n(config: Partial<I18nConfig> = {}) {
  const mergedConfig = { ...defaultI18nConfig, ...config }
  const messages = mergeMessages(defaultMessages, mergedConfig.messages)

  const currentLocale = ref<Locale>(mergedConfig.locale)

  function t(key: string, fallback?: string): string {
    const localeMsgs = messages[currentLocale.value] || messages[mergedConfig.fallbackLocale]
    const value = getNestedValue(localeMsgs, key)
    return value !== undefined ? String(value) : (fallback || key)
  }

  function setLocale(locale: Locale) {
    currentLocale.value = locale
  }

  const i18n = {
    locale: currentLocale,
    t,
    setLocale,
  }

  return i18n
}

function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((acc, key) => acc?.[key], obj)
}

export function useI18n() {
  const i18n = inject(I18nKey)
  if (!i18n) {
    // Return default i18n if not provided
    return createI18n()
  }
  return i18n
}

// Composable for components
export function useLocale() {
  const i18n = useI18n()

  return {
    locale: computed(() => i18n.locale.value),
    t: i18n.t,
    setLocale: i18n.setLocale,
  }
}
