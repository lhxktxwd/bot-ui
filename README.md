# Bot UI

<p align="center">
  <img src="./bot-ui-logo.svg" alt="Bot UI Logo" width="120" height="120">
</p>

<p align="center">
  <strong>现代、轻量的 Vue 3 组件库</strong>
</p>

<p align="center">
  <a href="#特性">特性</a> •
  <a href="#安装">安装</a> •
  <a href="#快速开始">快速开始</a> •
  <a href="#组件文档">组件文档</a>
</p>

---

## 特性

- **43+ 组件** - 覆盖表单、数据展示、反馈、导航等常用场景
- **Vue 3 Composition API** - 充分利用 Vue 3 的响应式系统
- **TypeScript 支持** - 完整的类型定义
- **主题定制** - 灵活的主题配置系统
- **国际化支持** - 内置中英文，支持扩展
- **图标系统** - 支持离线、本地、CDN 三种模式
- **Tailwind CSS** - 基于 Tailwind 的样式系统

## 安装

```bash
npm install
```

> 确保项目已配置 Tailwind CSS

## 快速开始

### 完整引入

```typescript
import { createApp } from 'vue'
import { createUi } from './index'
import App from './App.vue'

const app = createApp(App)

app.use(createUi())
app.mount('#app')
```

```vue
<template>
  <UiButton variant="primary">点击我</UiButton>
  <UiInput v-model="text" placeholder="请输入" />
</template>
```

### 按需引入

```vue
<script setup>
import { UiButton, UiInput } from './index'
</script>

<template>
  <UiButton>点击我</UiButton>
  <UiInput v-model="text" />
</template>
```

## 主题配置

```typescript
app.use(createUi({
  colors: {
    primary: {
      DEFAULT: '#3b82f6',
      foreground: '#ffffff',
    },
    secondary: {
      DEFAULT: '#f5f5f5',
      foreground: '#171717',
    },
    success: { DEFAULT: '#22c55e', foreground: '#ffffff' },
    warning: { DEFAULT: '#f59e0b', foreground: '#ffffff' },
    error: { DEFAULT: '#ef4444', foreground: '#ffffff' },
  },
  fonts: {
    primary: 'Inter, system-ui, sans-serif',
  },
  radius: {
    DEFAULT: '4px',
    sm: '2px',
    md: '4px',
    lg: '8px',
  },
}))
```

## 组件文档

### 基础组件

| 组件 | 说明 | 示例 |
|------|------|------|
| `UiButton` | 按钮 | `<UiButton variant="primary">确定</UiButton>` |
| `UiIcon` | 图标 | `<UiIcon name="home" size="md" />` |

### 表单组件

| 组件 | 说明 |
|------|------|
| `UiInput` | 输入框 |
| `UiTextarea` | 文本域 |
| `UiSelect` | 下拉选择 |
| `UiCheckbox` | 复选框 |
| `UiRadio` | 单选框 |
| `UiSwitch` | 开关 |
| `UiOtpInput` | 验证码输入 |
| `UiFileUpload` | 文件上传 |
| `UiFormItem` | 表单项包装器 |
| `UiDatePicker` | 日期选择器 |

### 反馈组件

| 组件 | 说明 |
|------|------|
| `UiAlert` | 警告提示 |
| `UiToast` | 轻提示 |
| `UiBadge` | 徽章 |
| `UiProgress` | 进度条 |
| `UiSpinner` | 加载中 |
| `UiStatusBadge` | 状态徽章 |

### 数据展示

| 组件 | 说明 |
|------|------|
| `UiCard` | 卡片 |
| `UiTable` | 表格 |
| `UiStatCard` | 统计卡片 |
| `UiAvatar` | 头像 |
| `UiTimeline` | 时间线 |
| `UiStepper` | 步骤条 |
| `UiEmptyState` | 空状态 |
| `UiSkeleton` | 骨架屏 |
| `UiTag` | 标签 |
| `UiTree` | 树形选择 |

### 导航组件

| 组件 | 说明 |
|------|------|
| `UiSidebar` | 侧边栏 |
| `UiSidebarItem` | 侧边栏项 |
| `UiTopNav` | 顶部导航 |
| `UiBreadcrumb` | 面包屑 |
| `UiTabs` | 标签页 |
| `UiPagination` | 分页 |
| `UiSearchBox` | 搜索框 |

### 浮层组件

| 组件 | 说明 |
|------|------|
| `UiModal` | 模态框 |
| `UiDialog` | 对话框 |
| `UiDrawer` | 抽屉 |
| `UiTooltip` | 工具提示 |
| `UiDropdown` | 下拉菜单 |
| `UiAccordion` | 手风琴 |

## 图标使用

### 离线模式（默认）

```vue
<UiIcon name="home" />
<UiIcon name="user" size="lg" />
```

### CDN 模式

```vue
<!-- Carbon 图标集 -->
<UiIcon name="home" />

<!-- 其他图标集 -->
<UiIcon name="heart" set="mdi" />
```

### 本地图标

```bash
node scripts/download-icons.js
```

```vue
<UiIcon name="home" local-base="/icons" />
```

## 国际化

```typescript
app.use(createUi({}, {
  locale: 'zh',
  messages: {
    zh: { confirm: '确认', cancel: '取消' },
    en: { confirm: 'Confirm', cancel: 'Cancel' },
  },
}))
```

## 目录结构

```
components/ui/       # 组件目录
composables/         # 组合式函数
  └── useI18n.ts     # 国际化
icons/               # 本地图标
scripts/             # 脚本工具
docs/                # 文档
index.ts             # 入口文件
```

## License

MIT
