// i18n configuration
export type Locale = 'en' | 'zh'

export interface LocaleMessages {
  // Common
  confirm: string
  cancel: string
  clear: string
  done: string
  loading: string
  close: string
  open: string
  select: string
  search: string
  noData: string

  // DatePicker
  datePicker: {
    placeholder: string
    rangePlaceholder: string
    yearPlaceholder: string
    monthPlaceholder: string
    today: string
    yesterday: string
    tomorrow: string
    thisWeek: string
    lastWeek: string
    thisMonth: string
    lastMonth: string
    thisYear: string
    lastYear: string
    months: string[]
    weekdays: string[]
  }

  // Form
  form: {
    required: string
    optional: string
    pleaseInput: string
    pleaseSelect: string
  }

  // FileUpload
  fileUpload: {
    dragText: string
    clickToUpload: string
    fileTooLarge: string
    invalidFileType: string
    uploadFailed: string
    uploadSuccess: string
  }

  // Pagination
  pagination: {
    total: string
    page: string
    prev: string
    next: string
    first: string
    last: string
    jumpTo: string
    pageSize: string
  }

  // EmptyState
  emptyState: {
    title: string
    description: string
  }

  // Tree
  tree: {
    expandAll: string
    collapseAll: string
    selectAll: string
  }

  // OTP Input
  otpInput: {
    placeholder: string
  }

  // Select
  selectPlaceholder: string

  // Input
  inputPlaceholder: string

  // Textarea
  textareaPlaceholder: string

  // SearchBox
  searchPlaceholder: string
}

const enMessages: LocaleMessages = {
  confirm: 'Confirm',
  cancel: 'Cancel',
  clear: 'Clear',
  done: 'Done',
  loading: 'Loading...',
  close: 'Close',
  open: 'Open',
  select: 'Select',
  search: 'Search',
  noData: 'No Data',

  datePicker: {
    placeholder: 'Select date',
    rangePlaceholder: 'Select date range',
    yearPlaceholder: 'Select year',
    monthPlaceholder: 'Select month',
    today: 'Today',
    yesterday: 'Yesterday',
    tomorrow: 'Tomorrow',
    thisWeek: 'This Week',
    lastWeek: 'Last Week',
    thisMonth: 'This Month',
    lastMonth: 'Last Month',
    thisYear: 'This Year',
    lastYear: 'Last Year',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    weekdays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
  },

  form: {
    required: 'Required',
    optional: 'Optional',
    pleaseInput: 'Please input',
    pleaseSelect: 'Please select',
  },

  fileUpload: {
    dragText: 'Drag and drop files here',
    clickToUpload: 'Click to upload',
    fileTooLarge: 'File is too large',
    invalidFileType: 'Invalid file type',
    uploadFailed: 'Upload failed',
    uploadSuccess: 'Upload successful',
  },

  pagination: {
    total: 'Total',
    page: 'Page',
    prev: 'Previous',
    next: 'Next',
    first: 'First',
    last: 'Last',
    jumpTo: 'Go to',
    pageSize: 'items per page',
  },

  emptyState: {
    title: 'No Data',
    description: 'No data available',
  },

  tree: {
    expandAll: 'Expand All',
    collapseAll: 'Collapse All',
    selectAll: 'Select All',
  },

  otpInput: {
    placeholder: '',
  },

  selectPlaceholder: 'Select an option',
  inputPlaceholder: 'Please input',
  textareaPlaceholder: 'Please enter content',
  searchPlaceholder: 'Search...',
}

const zhMessages: LocaleMessages = {
  confirm: '确定',
  cancel: '取消',
  clear: '清除',
  done: '完成',
  loading: '加载中...',
  close: '关闭',
  open: '展开',
  select: '选择',
  search: '搜索',
  noData: '暂无数据',

  datePicker: {
    placeholder: '选择日期',
    rangePlaceholder: '选择日期范围',
    yearPlaceholder: '选择年份',
    monthPlaceholder: '选择月份',
    today: '今天',
    yesterday: '昨天',
    tomorrow: '明天',
    thisWeek: '本周',
    lastWeek: '上周',
    thisMonth: '本月',
    lastMonth: '上月',
    thisYear: '今年',
    lastYear: '去年',
    months: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'],
    weekdays: ['日', '一', '二', '三', '四', '五', '六'],
  },

  form: {
    required: '必填',
    optional: '选填',
    pleaseInput: '请输入',
    pleaseSelect: '请选择',
  },

  fileUpload: {
    dragText: '将文件拖拽到此处',
    clickToUpload: '点击上传',
    fileTooLarge: '文件过大',
    invalidFileType: '文件类型不支持',
    uploadFailed: '上传失败',
    uploadSuccess: '上传成功',
  },

  pagination: {
    total: '共',
    page: '页',
    prev: '上一页',
    next: '下一页',
    first: '首页',
    last: '末页',
    jumpTo: '跳至',
    pageSize: '条/页',
  },

  emptyState: {
    title: '暂无数据',
    description: '暂无相关数据',
  },

  tree: {
    expandAll: '展开全部',
    collapseAll: '收起全部',
    selectAll: '全选',
  },

  otpInput: {
    placeholder: '',
  },

  selectPlaceholder: '请选择',
  inputPlaceholder: '请输入',
  textareaPlaceholder: '请输入内容',
  searchPlaceholder: '搜索...',
}

export const messages: Record<Locale, LocaleMessages> = {
  en: enMessages,
  zh: zhMessages,
}

export interface I18nConfig {
  locale: Locale
  fallbackLocale: Locale
  messages?: Partial<Record<Locale, Partial<LocaleMessages>>>
}

export const defaultI18nConfig: I18nConfig = {
  locale: 'zh',
  fallbackLocale: 'en',
}

// Merge custom messages with defaults
export function mergeMessages(
  base: Record<Locale, LocaleMessages>,
  custom?: Partial<Record<Locale, Partial<LocaleMessages>>>,
): Record<Locale, LocaleMessages> {
  if (!custom) return base

  const merged = { ...base }

  ;(Object.keys(custom) as Locale[]).forEach((locale) => {
    if (custom[locale]) {
      merged[locale] = deepMerge(merged[locale], custom[locale] as LocaleMessages)
    }
  })

  return merged
}

function deepMerge<T extends Record<string, any>>(target: T, source: Partial<T>): T {
  const output = { ...target }

  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      output[key] = deepMerge(target[key] || {}, source[key] as any)
    } else {
      output[key] = source[key] as T[Extract<keyof T, string>]
    }
  }

  return output
}
