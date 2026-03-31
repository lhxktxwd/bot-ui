/**
 * Icon Download Script
 * Download icons from Iconify to local directory
 *
 * Usage:
 *   node download-icons.js [icon-set] [output-dir]
 *
 * Examples:
 *   node download-icons.js                     # Download default icons to ./icons
 *   node download-icons.js carbon ./public/icons  # Download carbon icons to ./public/icons
 */

const fs = require('fs');
const https = require('https');
const path = require('path');

// 默认要下载的图标列表（常用图标）
const DEFAULT_ICONS = [
  // Navigation
  'home',
  'user',
  'users',
  'settings',
  'menu',
  'close',
  'add',
  'subtract',
  'search',
  'zoom-in',
  'zoom-out',
  'refresh',
  'renew',

  // Arrows
  'chevron-down',
  'chevron-up',
  'chevron-left',
  'chevron-right',
  'arrow-down',
  'arrow-up',
  'arrow-left',
  'arrow-right',

  // Actions
  'edit',
  'trash',
  'save',
  'download',
  'upload',
  'share',
  'copy',
  'cut',
  'paste',
  'redo',
  'undo',
  'overflow-menu-horizontal',
  'overflow-menu-vertical',

  // Status
  'checkmark',
  'checkmark-filled',
  'checkmark-outline',
  'close',
  'close-filled',
  'close-outline',
  'warning',
  'warning-filled',
  'warning-alt',
  'error',
  'error-filled',
  'information',
  'information-filled',
  'help',
  'help-filled',

  // Files
  'document',
  'document-add',
  'document-blank',
  'document-download',
  'document-export',
  'document-import',
  'folder',
  'folder-add',
  'folder-open',

  // Media
  'image',
  'video',
  'music',
  'play',
  'play-filled',
  'pause',
  'pause-filled',
  'stop',
  'stop-filled',

  // Communication
  'email',
  'send',
  'chat',
  'phone',
  'notification',
  'notification-filled',
  'notification-off',

  // Date/Time
  'calendar',
  'time',
  'timer',
  'alarm',

  // Data
  'chart-bar',
  'chart-line',
  'chart-pie',
  'chart-area',
  'table',
  'grid',
  'list',
  'view',
  'view-filled',
  'view-off',

  // Security
  'password',
  'locked',
  'unlocked',
  'security',
  'shield',

  // Misc
  'star',
  'star-filled',
  'star-half',
  'heart',
  'heart-filled',
  'thumbs-up',
  'thumbs-down',
  'flag',
  'flag-filled',
  'tag',
  'tag-group',
  'bookmark',
  'bookmark-filled',
  'link',
  'unlink',
  'attachment',
  'camera',
  'microphone',
  'microphone-off',
  'volume-up',
  'volume-down',
  'volume-mute',
  'screen',
  'screen-off',
  'fullscreen',
  'minimize',
  'maximize',
  'filter',
  'filter-remove',
  'sort',
  'sort-ascending',
  'sort-descending',
  'drag-vertical',
  'drag-horizontal',
  'circle-dash',
  'square-dash',
  'checkbox',
  'checkbox-checked',
  'checkbox-indeterminate',
  'radio-button',
  'radio-button-checked',
  'toggle-off',
  'toggle-on',
  'text-bold',
  'text-italic',
  'text-underline',
  'text-strikethrough',
  'code',
  'terminal',
  'tools',
  'tool-box',
  'template',
  'plug',
  'plug-filled',
  'logout',
  'login',
  'dashboard',
  'analytics',
  'report',
  'archive',
  'archive-old',
  'inbox',
  'migrate',
  'migrate-alt',
  'launch',
  'new-tab',
  'open-panel-filled-left',
  'open-panel-filled-right',
  'open-panel-left',
  'open-panel-right',
  'panel-expansion',
  'row',
  'column',
  'row-delete',
  'column-delete',
  'insert',
  'move',
  'pedestrian',
  'plane',
  'train',
  'bus',
  'car',
  'taxi',
  'location',
  'location-filled',
  'map',
  'map-center',
  'earth',
  'earth-filled',
  'globe',
  'wifi',
  'wifi-off',
  'bluetooth',
  'bluetooth-off',
  'usb',
  'Q-research',
  'Q-s',
  'Q-t',
  'Q-u',
  'Q-v',
  'Q-w',
  'Q-x',
  'Q-y',
  'Q-z',
];

// 获取命令行参数
const iconSet = process.argv[2] || 'carbon';
const outputDir = process.argv[3] || './icons';

// 确保输出目录存在
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
  console.log(`✓ Created directory: ${outputDir}`);
}

console.log(`\n📦 Downloading ${iconSet} icons to ${outputDir}...\n`);

// 下载计数器
let downloaded = 0;
let failed = 0;

// 下载单个图标
function downloadIcon(iconName) {
  return new Promise((resolve) => {
    const url = `https://api.iconify.design/${iconSet}/${iconName}.svg`;
    const filePath = path.join(outputDir, `${iconName}.svg`);

    // 检查文件是否已存在
    if (fs.existsSync(filePath)) {
      console.log(`⏭  Skipped: ${iconName}.svg (already exists)`);
      downloaded++;
      resolve();
      return;
    }

    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        console.log(`✗ Failed: ${iconName}.svg (HTTP ${response.statusCode})`);
        failed++;
        resolve();
        return;
      }

      let data = '';
      response.on('data', chunk => data += chunk);
      response.on('end', () => {
        fs.writeFileSync(filePath, data);
        console.log(`✓ Downloaded: ${iconName}.svg`);
        downloaded++;
        resolve();
      });
    }).on('error', (err) => {
      console.log(`✗ Failed: ${iconName}.svg (${err.message})`);
      failed++;
      resolve();
    });
  });
}

// 并发下载（每次 10 个）
async function downloadAll() {
  const batchSize = 10;
  for (let i = 0; i < DEFAULT_ICONS.length; i += batchSize) {
    const batch = DEFAULT_ICONS.slice(i, i + batchSize);
    await Promise.all(batch.map(downloadIcon));
  }

  console.log(`\n✅ Done! Downloaded: ${downloaded}, Failed: ${failed}`);
  console.log(`📁 Icons saved to: ${path.resolve(outputDir)}`);
  console.log(`\n💡 Usage:`);
  console.log(`   <UiIcon name="home" local-base="${outputDir.replace(/^\.\/public/, '')}" />`);
}

downloadAll();
