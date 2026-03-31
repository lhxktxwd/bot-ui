import type { App, Plugin } from 'vue'

// Import i18n
import {
  createI18n,
  useI18n,
  useLocale,
  I18nKey,
  type I18nConfig,
  type Locale,
  type LocaleMessages,
} from './composables/useI18n'

// Import all components
import UiButton from './components/ui/UiButton.vue'
import UiIcon from './components/ui/UiIcon.vue'
import UiInput from './components/ui/UiInput.vue'
import UiTextarea from './components/ui/UiTextarea.vue'
import UiSelect from './components/ui/UiSelect.vue'
import UiCheckbox from './components/ui/UiCheckbox.vue'
import UiRadio from './components/ui/UiRadio.vue'
import UiSwitch from './components/ui/UiSwitch.vue'
import UiOtpInput from './components/ui/UiOtpInput.vue'
import UiFileUpload from './components/ui/UiFileUpload.vue'
import UiFormItem from './components/ui/UiFormItem.vue'
import UiAlert from './components/ui/UiAlert.vue'
import UiToast from './components/ui/UiToast.vue'
import UiBadge from './components/ui/UiBadge.vue'
import UiProgress from './components/ui/UiProgress.vue'
import UiStatusBadge from './components/ui/UiStatusBadge.vue'
import UiSpinner from './components/ui/UiSpinner.vue'
import UiCard from './components/ui/UiCard.vue'
import UiModal from './components/ui/UiModal.vue'
import UiDialog from './components/ui/UiDialog.vue'
import UiDrawer from './components/ui/UiDrawer.vue'
import UiTooltip from './components/ui/UiTooltip.vue'
import UiDropdown from './components/ui/UiDropdown.vue'
import UiDropdownItem from './components/ui/UiDropdown.vue'
import UiDropdownDivider from './components/ui/UiDropdownDivider.vue'
import UiDropdownTitle from './components/ui/UiDropdownTitle.vue'
import UiAccordion from './components/ui/UiAccordion.vue'
import UiTabs from './components/ui/UiTabs.vue'
import UiTable from './components/ui/UiTable.vue'
import UiPagination from './components/ui/UiPagination.vue'
import UiBreadcrumb from './components/ui/UiBreadcrumb.vue'
import UiAvatar from './components/ui/UiAvatar.vue'
import UiSearchBox from './components/ui/UiSearchBox.vue'
import UiStatCard from './components/ui/UiStatCard.vue'
import UiEmptyState from './components/ui/UiEmptyState.vue'
import UiStepper from './components/ui/UiStepper.vue'
import UiTimeline from './components/ui/UiTimeline.vue'
import UiSidebar from './components/ui/UiSidebar.vue'
import UiSidebarItem from './components/ui/UiSidebarItem.vue'
import UiSidebarSectionTitle from './components/ui/UiSidebarSectionTitle.vue'
import UiTopNav from './components/ui/UiTopNav.vue'
import UiSkeleton from './components/ui/UiSkeleton.vue'
import UiTag from './components/ui/UiTag.vue'
import UiTree from './components/ui/UiTree.vue'
import UiDatePicker from './components/ui/UiDatePicker.vue'

// Theme configuration interface
export interface UiThemeConfig {
  colors?: {
    border?: string
    input?: string
    ring?: string
    background?: string
    foreground?: string
    primary?: {
      DEFAULT?: string
      foreground?: string
    }
    secondary?: {
      DEFAULT?: string
      foreground?: string
    }
    destructive?: {
      DEFAULT?: string
      foreground?: string
    }
    muted?: {
      DEFAULT?: string
      foreground?: string
    }
    accent?: {
      DEFAULT?: string
      foreground?: string
    }
    success?: {
      DEFAULT?: string
      foreground?: string
    }
    warning?: {
      DEFAULT?: string
      foreground?: string
    }
    info?: {
      DEFAULT?: string
      foreground?: string
    }
    error?: {
      DEFAULT?: string
      foreground?: string
    }
    card?: {
      DEFAULT?: string
      foreground?: string
    }
    popover?: {
      DEFAULT?: string
      foreground?: string
    }
  }
  fonts?: {
    primary?: string
    secondary?: string
  }
  radius?: {
    DEFAULT?: string
    sm?: string
    md?: string
    lg?: string
    full?: string
  }
}

// Default theme
const defaultTheme: UiThemeConfig = {
  colors: {
    border: '#e5e5e5',
    input: '#e5e5e5',
    ring: '#171717',
    background: '#ffffff',
    foreground: '#171717',
    primary: {
      DEFAULT: '#171717',
      foreground: '#ffffff',
    },
    secondary: {
      DEFAULT: '#f5f5f5',
      foreground: '#171717',
    },
    destructive: {
      DEFAULT: '#ef4444',
      foreground: '#ffffff',
    },
    muted: {
      DEFAULT: '#f5f5f5',
      foreground: '#737373',
    },
    accent: {
      DEFAULT: '#f5f5f5',
      foreground: '#171717',
    },
    success: {
      DEFAULT: '#22c55e',
      foreground: '#ffffff',
    },
    warning: {
      DEFAULT: '#f59e0b',
      foreground: '#ffffff',
    },
    info: {
      DEFAULT: '#3b82f6',
      foreground: '#ffffff',
    },
    error: {
      DEFAULT: '#ef4444',
      foreground: '#ffffff',
    },
    card: {
      DEFAULT: '#ffffff',
      foreground: '#171717',
    },
    popover: {
      DEFAULT: '#ffffff',
      foreground: '#171717',
    },
  },
  fonts: {
    primary: 'Inter, system-ui, sans-serif',
    secondary: 'Inter, system-ui, sans-serif',
  },
  radius: {
    DEFAULT: '0px',
    sm: '0px',
    md: '0px',
    lg: '0px',
    full: '9999px',
  },
}

// Theme injection key
export const UI_THEME_KEY = Symbol('ui-theme')

// Create install function
export function createUi(theme: UiThemeConfig = {}, i18nConfig?: I18nConfig): Plugin {
  const mergedTheme = mergeDeep(defaultTheme, theme)

  return {
    install(app: App) {
      // Provide theme to all components
      app.provide(UI_THEME_KEY, mergedTheme)

      // Provide i18n to all components
      const i18n = createI18n(i18nConfig)
      app.provide(I18nKey, i18n)

      // Apply CSS variables
      applyTheme(mergedTheme)

      // Register all components globally
      app.component('UiButton', UiButton)
      app.component('UiIcon', UiIcon)
      app.component('UiInput', UiInput)
      app.component('UiTextarea', UiTextarea)
      app.component('UiSelect', UiSelect)
      app.component('UiCheckbox', UiCheckbox)
      app.component('UiRadio', UiRadio)
      app.component('UiSwitch', UiSwitch)
      app.component('UiOtpInput', UiOtpInput)
      app.component('UiFileUpload', UiFileUpload)
      app.component('UiFormItem', UiFormItem)
      app.component('UiAlert', UiAlert)
      app.component('UiToast', UiToast)
      app.component('UiBadge', UiBadge)
      app.component('UiProgress', UiProgress)
      app.component('UiStatusBadge', UiStatusBadge)
      app.component('UiSpinner', UiSpinner)
      app.component('UiCard', UiCard)
      app.component('UiModal', UiModal)
      app.component('UiDialog', UiDialog)
      app.component('UiDrawer', UiDrawer)
      app.component('UiTooltip', UiTooltip)
      app.component('UiDropdown', UiDropdown)
      app.component('UiDropdownItem', UiDropdownItem)
      app.component('UiDropdownDivider', UiDropdownDivider)
      app.component('UiDropdownTitle', UiDropdownTitle)
      app.component('UiAccordion', UiAccordion)
      app.component('UiTabs', UiTabs)
      app.component('UiTable', UiTable)
      app.component('UiPagination', UiPagination)
      app.component('UiBreadcrumb', UiBreadcrumb)
      app.component('UiAvatar', UiAvatar)
      app.component('UiSearchBox', UiSearchBox)
      app.component('UiStatCard', UiStatCard)
      app.component('UiEmptyState', UiEmptyState)
      app.component('UiStepper', UiStepper)
      app.component('UiTimeline', UiTimeline)
      app.component('UiSidebar', UiSidebar)
      app.component('UiSidebarItem', UiSidebarItem)
      app.component('UiSidebarSectionTitle', UiSidebarSectionTitle)
      app.component('UiTopNav', UiTopNav)
      app.component('UiSkeleton', UiSkeleton)
      app.component('UiTag', UiTag)
      app.component('UiTree', UiTree)
      app.component('UiDatePicker', UiDatePicker)
    },
  }
}

// Apply theme as CSS variables
function applyTheme(theme: UiThemeConfig) {
  const root = document.documentElement

  if (theme.colors) {
    Object.entries(theme.colors).forEach(([key, value]) => {
      if (typeof value === 'string') {
        root.style.setProperty(`--color-${key}`, value)
      } else if (typeof value === 'object') {
        Object.entries(value).forEach(([subKey, subValue]) => {
          const varName = subKey === 'DEFAULT' ? `--color-${key}` : `--color-${key}-${subKey}`
          root.style.setProperty(varName, subValue as string)
        })
      }
    })
  }

  if (theme.fonts) {
    Object.entries(theme.fonts).forEach(([key, value]) => {
      root.style.setProperty(`--font-${key}`, value)
    })
  }

  if (theme.radius) {
    Object.entries(theme.radius).forEach(([key, value]) => {
      const varName = key === 'DEFAULT' ? '--radius' : `--radius-${key}`
      root.style.setProperty(varName, value)
    })
  }
}

// Deep merge utility
function mergeDeep<T extends Record<string, any>>(target: T, source: Partial<T>): T {
  const output = { ...target }

  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach((key) => {
      if (isObject(source[key])) {
        if (!(key in target)) {
          Object.assign(output, { [key]: source[key] })
        } else {
          output[key as keyof T] = mergeDeep(
            target[key] as Record<string, any>,
            source[key] as Record<string, any>
          ) as T[keyof T]
        }
      } else {
        Object.assign(output, { [key]: source[key] })
      }
    })
  }

  return output
}

function isObject(item: any): item is Record<string, any> {
  return item && typeof item === 'object' && !Array.isArray(item)
}

// Export individual components
export {
  UiButton,
  UiIcon,
  UiInput,
  UiTextarea,
  UiSelect,
  UiCheckbox,
  UiRadio,
  UiSwitch,
  UiOtpInput,
  UiFileUpload,
  UiFormItem,
  UiAlert,
  UiToast,
  UiBadge,
  UiProgress,
  UiStatusBadge,
  UiSpinner,
  UiCard,
  UiModal,
  UiDialog,
  UiDrawer,
  UiTooltip,
  UiDropdown,
  UiDropdownItem,
  UiDropdownDivider,
  UiDropdownTitle,
  UiAccordion,
  UiTabs,
  UiTable,
  UiPagination,
  UiBreadcrumb,
  UiAvatar,
  UiSearchBox,
  UiStatCard,
  UiEmptyState,
  UiStepper,
  UiTimeline,
  UiSidebar,
  UiSidebarItem,
  UiSidebarSectionTitle,
  UiTopNav,
  UiSkeleton,
  UiTag,
  UiTree,
  UiDatePicker,
}

// Export i18n
export { useI18n, useLocale, createI18n, I18nKey, type I18nConfig, type Locale, type LocaleMessages }

// Export default for convenience
export default createUi
