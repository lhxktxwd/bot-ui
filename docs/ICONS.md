# 图标使用指南

## 三种使用方式

### 1. 离线模式（推荐） - 预置图标

组件已内置 20+ 个常用 Carbon 图标，无需网络即可使用：

```vue
<template>
  <!-- 这些图标已内置，无需下载 -->
  <UiIcon name="home" />
  <UiIcon name="user" />
  <UiIcon name="settings" />
  <UiIcon name="add" />
  <UiIcon name="close" />
  <UiIcon name="search" />
  <UiIcon name="edit" />
  <UiIcon name="trash" />
  <UiIcon name="checkmark" />
  <UiIcon name="chevron-down" />
  <UiIcon name="chevron-up" />
  <UiIcon name="chevron-left" />
  <UiIcon name="chevron-right" />
  <UiIcon name="menu" />
  <UiIcon name="more" />
  <UiIcon name="download" />
  <UiIcon name="upload" />
  <UiIcon name="calendar" />
  <UiIcon name="time" />
  <UiIcon name="email" />
  <UiIcon name="password" />
  <UiIcon name="warning" />
  <UiIcon name="error" />
  <UiIcon name="info" />
  <UiIcon name="success" />
</template>
```

### 2. 本地图标模式

将图标文件下载到本地目录：

```vue
<template>
  <!-- 从本地 /icons/ 目录加载 -->
  <UiIcon name="home" local-base="/icons" />

  <!-- 指定不同的图标集目录 -->
  <UiIcon name="dashboard" local-base="/icons/custom" />

  <!-- 指定文件扩展名 -->
  <UiIcon name="home" local-base="/icons" extension="icon" />
</template>
```

**目录结构：**
```
public/
  icons/
    home.svg
    user.svg
    settings.svg
    ...
```

### 3. CDN 模式（需要网络）

使用 Iconify CDN 加载（支持 100,000+ 图标）：

```vue
<template>
  <!-- Carbon 图标集（默认） -->
  <UiIcon name="home" />
  <UiIcon name="user" set="carbon" />

  <!-- 其他图标集 -->
  <UiIcon name="heart" set="mdi" />           <!-- Material Design -->
  <UiIcon name="github" set="simple-icons" /> <!-- Simple Icons -->
  <UiIcon name="twitter" set="fa" />          <!-- Font Awesome -->
</template>
```

查看所有可用图标：https://icon-sets.iconify.design/

## 下载本地图标脚本

创建 `download-icons.js`：

```javascript
const fs = require('fs');
const https = require('https');
const path = require('path');

// 要下载的图标列表
const icons = [
  'home',
  'user',
  'settings',
  'add',
  'close',
  'search',
  'edit',
  'trash',
  'checkmark',
  'chevron-down',
  'chevron-up',
  'menu',
  'more',
  'download',
  'upload',
  'calendar',
  'time',
  'warning',
  'error',
  'info',
  'success',
  // 添加更多...
];

const iconSet = 'carbon';
const outputDir = './public/icons';

// 确保目录存在
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// 下载每个图标
icons.forEach(icon => {
  const url = `https://api.iconify.design/${iconSet}/${icon}.svg`;
  const filePath = path.join(outputDir, `${icon}.svg`);

  https.get(url, (response) => {
    let data = '';
    response.on('data', chunk => data += chunk);
    response.on('end', () => {
      fs.writeFileSync(filePath, data);
      console.log(`✓ Downloaded: ${icon}.svg`);
    });
  }).on('error', (err) => {
    console.error(`✗ Failed: ${icon}.svg`, err.message);
  });
});
```

运行下载：
```bash
node download-icons.js
```

## 添加自定义预置图标

编辑 `UiIcon.vue`，在 `predefinedIcons` 中添加：

```typescript
const predefinedIcons: Record<string, string> = {
  // 现有图标...
  'my-custom-icon': `<svg viewBox="0 0 32 32" fill="currentColor">...</svg>`,
};
```

## 使用自定义 SVG

```vue
<template>
  <!-- 直接使用 SVG 字符串 -->
  <UiIcon svg="<svg viewBox='0 0 24 24'><path d='...'/></svg>" />

  <!-- 从变量 -->
  <UiIcon :svg="customSvg" />
</template>

<script setup>
const customSvg = `<svg viewBox="0 0 24 24" fill="currentColor">
  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
</svg>`;
</script>
```

## Props 说明

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `name` | `string` | `''` | 图标名称 |
| `set` | `string` | `'carbon'` | 图标集名称（CDN 模式） |
| `svg` | `string` | `''` | 自定义 SVG 字符串 |
| `size` | `'sm' \| 'md' \| 'lg' \| number` | `'md'` | 图标尺寸 |
| `color` | `string` | `'currentColor'` | 图标颜色 |
| `localBase` | `string` | `''` | 本地图标基础路径 |
| `extension` | `string` | `'svg'` | 本地图标文件扩展名 |

## 尺寸映射

| 尺寸 | 像素 |
|------|------|
| `sm` | 16px |
| `md` | 20px |
| `lg` | 24px |
| 自定义数字 | 指定像素 |

## 最佳实践

1. **内网环境**：使用 `local-base` 属性指定本地图标路径
2. **外网环境**：直接使用 `name` 属性，自动从 Iconify CDN 加载
3. **常用图标**：建议使用预置图标，无需下载和配置
4. **自定义图标**：通过 `svg` 属性传入自定义 SVG
