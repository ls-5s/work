# UnoCSS 从入门到高级：覆盖 99% 常见业务开发场景

> 这里的“99%”指 Vue/Vite 业务项目里最常遇到的 UnoCSS 使用场景：页面布局、组件样式、主题、暗黑模式、图标、富文本、动态 class、工程化配置、调试和常见坑。剩下的 1% 通常是写 UnoCSS 插件、深度定制 extractor、做框架集成或维护设计系统底层包。

## 目录

1. UnoCSS 是什么
2. 在 Vue 3 + Vite 中安装
3. 最小配置
4. 入门：原子类
5. 入门：响应式、状态和任意值
6. 入门：Vue 中写动态 class
7. 进阶：Attributify 属性化写法
8. 进阶：Variant Group
9. 进阶：Shortcuts
10. 进阶：Theme 设计令牌
11. 进阶：`@apply`、`@screen`、`theme()`
12. 高级：Rules 自定义工具类
13. 高级：Variants 自定义变体
14. 高级：Safelist、Blocklist、Content 扫描
15. 高级：Preflights 全局 CSS
16. 高级：Layers 控制优先级
17. 高级：Icons 图标
18. 高级：Typography 富文本
19. 高级：Web Fonts 字体
20. 高级：暗黑模式
21. 组件实战模式
22. 完整配置模板
23. 调试、性能和常见坑
24. 99% 开发检查表

## 1. UnoCSS 是什么

UnoCSS 是一个按需生成的原子 CSS 引擎。

核心心智模型：

- 你在源码里写了 `class="p-4 text-sm bg-white"`。
- UnoCSS 扫描源码，发现这些工具类。
- 构建时只生成这些工具类对应的 CSS。
- 没用到的工具类不会进产物。

它和 Tailwind CSS 的区别不是“class 长得像不像”，而是 UnoCSS 更像一个可配置的 CSS 生成引擎：

- `presets` 提供规则集合。
- `rules` 自定义工具类。
- `shortcuts` 组合工具类。
- `variants` 改写选择器。
- `theme` 存设计令牌。
- `transformers` 支持额外语法，比如 `@apply` 和 variant group。

## 2. 在 Vue 3 + Vite 中安装

```bash
pnpm add vue
pnpm add -D vite typescript vue-tsc @vitejs/plugin-vue unocss @unocss/reset
```

`vite.config.ts`：

```ts
import vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    vue(),
    UnoCSS(),
  ],
})
```

`src/main.ts`：

```ts
import '@unocss/reset/tailwind.css'
import 'virtual:uno.css'

import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
```

TypeScript 声明：

```ts
/// <reference types="vite/client" />

declare module '*.css'
declare module 'virtual:uno.css'
```

## 3. 最小配置

新项目建议使用 `presetWind3()` 或 `presetWind4()`。老资料里常见的 `presetUno()` 已被官方说明为旧名字，学习时能用，但新项目建议换新 preset。

`uno.config.ts`：

```ts
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetWind3,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(),
    presetAttributify(),
    presetIcons(),
    presetTypography(),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
})
```

## 4. 入门：原子类

原子类就是“一个 class 负责一小段样式”。

```vue
<template>
  <button class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-700 text-white hover:bg-blue-700">
    保存
  </button>
</template>
```

常用分类：

```html
<!-- 布局 -->
<div class="flex items-center justify-between gap-4"></div>

<!-- 间距 -->
<div class="m-4 px-6 py-3"></div>

<!-- 尺寸 -->
<div class="h-10 w-10 max-w-1200px"></div>

<!-- 颜色 -->
<div class="bg-white text-slate-900 border-slate-200"></div>

<!-- 字体 -->
<p class="text-sm font-600 leading-6"></p>

<!-- 边框和圆角 -->
<div class="border border-slate-200 rounded-2"></div>

<!-- 阴影和过渡 -->
<div class="shadow-sm transition hover:shadow-md"></div>
```

开发建议：

- 页面布局可以直接写工具类。
- 复用组件可以用工具类加 props。
- 重复很多次的组合，用 shortcuts 或组件封装。

## 5. 入门：响应式、状态和任意值

响应式写法：

```html
<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"></div>
```

状态写法：

```html
<button class="bg-slate-900 text-white hover:bg-slate-700 active:scale-98 disabled:opacity-50">
  提交
</button>
```

焦点可访问性：

```html
<button class="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
  可键盘聚焦
</button>
```

任意值：

```html
<div class="max-w-1180px grid-cols-[1fr_320px] text-[15px] leading-[1.75]"></div>
```

什么时候用任意值：

- 页面最大宽度：`max-w-1180px`
- 特殊 grid：`grid-cols-[1fr_320px]`
- 临时设计稿尺寸：`h-[42px]`

不要滥用任意值。稳定的颜色、间距、字号应放进 `theme`。

## 6. 入门：Vue 中写动态 class

推荐：完整 class 字符串映射。

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

type Tone = 'success' | 'warning' | 'danger'

const tone = ref<Tone>('success')

const toneClass = computed(() => {
  return {
    success: 'bg-emerald-500 text-white',
    warning: 'bg-amber-500 text-slate-950',
    danger: 'bg-rose-500 text-white',
  }[tone.value]
})
</script>

<template>
  <span class="rounded px-2 py-1 text-xs font-700" :class="toneClass">
    状态
  </span>
</template>
```

不推荐：运行时拼接 class。

```vue
<template>
  <!-- 不推荐：UnoCSS 扫描不到完整 class -->
  <div :class="`bg-${color}-500`"></div>
</template>
```

如果必须运行时生成，使用 `safelist` 兜底。

```ts
export default defineConfig({
  safelist: [
    'bg-emerald-500',
    'bg-amber-500',
    'bg-rose-500',
  ],
})
```

## 7. 进阶：Attributify 属性化写法

Attributify 把 class 拆成属性，适合 class 很长的模板。

```vue
<template>
  <button
    flex="~ items-center gap-2"
    rounded="lg"
    bg="blue-600 hover:blue-700"
    text="sm white"
    p="x-4 y-2"
  >
    保存
  </button>
</template>
```

普通写法等价于：

```html
<button class="flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-4 py-2 text-sm text-white">
  保存
</button>
```

使用建议：

- 团队喜欢接近 HTML 属性的写法，可以启用。
- 如果团队更熟 Tailwind 风格，保持 class 写法即可。
- 不要在同一项目里混得太乱，最好约定组件层或页面层怎么写。

## 8. 进阶：Variant Group

开启 `transformerVariantGroup()` 后，可以把重复前缀合并。

```html
<button class="hover:(-translate-y-1 shadow-md bg-blue-700) focus-visible:(outline-none ring-2 ring-blue-500)">
  按钮
</button>
```

等价于：

```html
<button class="hover:-translate-y-1 hover:shadow-md hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
  按钮
</button>
```

适合：

- 多个 hover 样式。
- 多个 dark 样式。
- 多个 responsive 样式。

## 9. 进阶：Shortcuts

Shortcuts 用来组合常用工具类。

静态 shortcuts：

```ts
export default defineConfig({
  shortcuts: {
    'btn': 'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-700 transition',
    'btn-primary': 'btn bg-blue-600 text-white hover:bg-blue-700',
    'panel': 'rounded-lg border border-slate-200 bg-white p-5 shadow-sm',
  },
})
```

使用：

```html
<button class="btn-primary">保存</button>
<section class="panel">内容</section>
```

动态 shortcuts：

```ts
export default defineConfig({
  shortcuts: [
    [/^badge-(.+)$/, ([, color]) => `rounded px-2 py-1 text-xs font-700 bg-${color}-100 text-${color}-700`],
  ],
})
```

使用：

```html
<span class="badge-emerald">成功</span>
<span class="badge-rose">失败</span>
```

注意：动态 shortcuts 里拼出来的 class 也要能被对应规则生成；颜色太动态时要考虑 safelist 或限制输入范围。

## 10. 进阶：Theme 设计令牌

把稳定的设计变量放到 `theme`。

```ts
export default defineConfig({
  theme: {
    colors: {
      brand: {
        50: '#ecfeff',
        100: '#cffafe',
        500: '#06b6d4',
        600: '#0891b2',
        700: '#0e7490',
      },
      ink: '#111827',
    },
    breakpoints: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
  },
})
```

使用：

```html
<div class="bg-brand-600 text-white border-brand-100"></div>
<p class="text-ink"></p>
```

什么时候进 theme：

- 品牌色。
- 语义颜色。
- 断点。
- 统一字号。
- 统一阴影。
- 动画时间。

什么时候不进 theme：

- 只用一次的特殊尺寸。
- 设计稿临时微调。
- 某个页面独有的布局值。

## 11. 进阶：`@apply`、`@screen`、`theme()`

需要启用：

```ts
import { transformerDirectives } from 'unocss'

export default defineConfig({
  transformers: [
    transformerDirectives(),
  ],
})
```

`@apply` 复用工具类：

```css
.card {
  @apply rounded-lg border border-slate-200 bg-white p-5 shadow-sm;
}
```

带变体时建议加引号：

```css
.link {
  @apply text-blue-600 'hover:text-blue-700' 'focus-visible:ring-2';
}
```

`theme()` 读取主题：

```css
.brand-title {
  color: theme('colors.brand.600');
}
```

`@screen` 使用断点：

```css
.dashboard {
  display: grid;
  gap: 16px;
}

@screen lg {
  .dashboard {
    grid-template-columns: 1fr 320px;
  }
}
```

建议：

- 模板样式优先写工具类。
- 复杂组件的内部复用可以用 `@apply`。
- 全局样式、富文本样式、第三方库覆盖更适合写 CSS。

## 12. 高级：Rules 自定义工具类

Rules 可以定义项目自己的原子类。

静态 rule：

```ts
export default defineConfig({
  rules: [
    ['content-auto', { 'content-visibility': 'auto' }],
  ],
})
```

使用：

```html
<section class="content-auto"></section>
```

动态 rule：

```ts
export default defineConfig({
  rules: [
    [/^grid-auto-fit-(\d+)$/, ([, size]) => ({
      'grid-template-columns': `repeat(auto-fit, minmax(${size}px, 1fr))`,
    })],
    [/^text-shadow-(.+)$/, ([, value]) => ({
      'text-shadow': value.replace(/_/g, ' '),
    })],
  ],
})
```

使用：

```html
<div class="grid grid-auto-fit-260 gap-4"></div>
<h1 class="text-shadow-0_8px_24px_rgba(8,145,178,.25)">标题</h1>
```

Rule 适合：

- 项目有固定命名规律。
- 一个 class 能生成一组 CSS。
- 不想到处写重复 CSS。

Rule 不适合：

- 只有一个页面使用的样式。
- 命名过于抽象，看不出用途。
- 业务状态本身，应该交给组件 props。

## 13. 高级：Variants 自定义变体

Variants 用来改写 selector。比如创建一个 `hocus:`，同时覆盖 hover 和 focus-visible。

```ts
export default defineConfig({
  variants: [
    (matcher) => {
      if (!matcher.startsWith('hocus:')) return matcher

      return {
        matcher: matcher.slice('hocus:'.length),
        selector: (selector) => `${selector}:hover, ${selector}:focus-visible`,
      }
    },
  ],
})
```

使用：

```html
<button class="hocus:bg-blue-700 hocus:text-white">
  hover 或键盘聚焦
</button>
```

再写一个 `children:` 变体：

```ts
export default defineConfig({
  variants: [
    (matcher) => {
      if (!matcher.startsWith('children:')) return matcher

      return {
        matcher: matcher.slice('children:'.length),
        selector: (selector) => `${selector} > *`,
      }
    },
  ],
})
```

使用：

```html
<ul class="children:border-b children:border-slate-200">
  <li>第一项</li>
  <li>第二项</li>
</ul>
```

## 14. 高级：Safelist、Blocklist、Content 扫描

### Safelist

Safelist 保证某些 class 永远生成。

```ts
export default defineConfig({
  safelist: [
    'bg-emerald-500',
    'bg-amber-500',
    'bg-rose-500',
  ],
})
```

函数形式：

```ts
export default defineConfig({
  safelist: [
    () => ['p-1', 'p-2', 'p-3'],
  ],
})
```

### Blocklist

Blocklist 用来阻止某些 class 被生成，适合解决误匹配。

```ts
export default defineConfig({
  blocklist: [
    'container',
    /^debug-/,
  ],
})
```

### Content 扫描

默认情况下，UnoCSS 会从构建工具管线中扫描常见文件。需要额外扫描 Markdown 或第三方目录时，配置 `content.filesystem`。

```ts
export default defineConfig({
  content: {
    filesystem: [
      'src/**/*.{vue,ts,html,md}',
      'content/**/*.md',
    ],
  },
})
```

不要扫描太宽：

```ts
// 不推荐，慢且容易误匹配
content: {
  filesystem: ['**/*'],
}
```

## 15. 高级：Preflights 全局 CSS

Preflights 用来从配置里注入全局 CSS。

```ts
export default defineConfig({
  preflights: [
    {
      getCSS: ({ theme }) => `
        :root {
          color: ${theme.colors?.slate?.[900] ?? '#0f172a'};
          background: #f8fafc;
        }

        body {
          margin: 0;
          min-width: 320px;
        }
      `,
    },
  ],
})
```

适合：

- 全局 reset 的补充。
- 项目 CSS 变量。
- 统一滚动条。
- 基础 body 背景和字体。

不适合：

- 大量组件样式。
- 页面私有布局。

## 16. 高级：Layers 控制优先级

CSS 顺序会影响优先级。UnoCSS 支持把规则放到不同 layer。

```ts
export default defineConfig({
  rules: [
    ['btn-base', { padding: '8px 12px' }, { layer: 'components' }],
    [/^m-(\d+)$/, ([, d]) => ({ margin: `${Number(d) / 4}rem` }), { layer: 'utilities' }],
  ],
  layers: {
    components: -1,
    default: 1,
    utilities: 2,
  },
})
```

也可以使用 layer 变体：

```html
<p class="uno-layer-components:text-sm layer-my-layer:text-blue-600">
  文本
</p>
```

什么时候关心 layers：

- 你在做组件库。
- shortcuts 和 utilities 优先级冲突。
- 需要和第三方 CSS 共存。

普通业务项目很少需要一开始就配置 layers。

## 17. 高级：Icons 图标

安装图标 preset 和图标集：

```bash
pnpm add -D @iconify-json/lucide
```

配置：

```ts
import { defineConfig, presetIcons, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(),
    presetIcons({
      scale: 1.1,
      warn: true,
    }),
  ],
})
```

使用：

```html
<button class="inline-flex items-center gap-2 rounded bg-slate-900 px-4 py-2 text-white">
  <span class="i-lucide-save h-4 w-4" aria-hidden="true"></span>
  保存
</button>
```

可访问性：

```html
<!-- 装饰图标 -->
<span class="i-lucide-search" aria-hidden="true"></span>

<!-- 只有图标的按钮要有 aria-label -->
<button aria-label="搜索" class="i-lucide-search h-5 w-5"></button>
```

## 18. 高级：Typography 富文本

安装：

```bash
pnpm add -D @unocss/preset-typography
```

配置：

```ts
import { defineConfig, presetTypography, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(),
    presetTypography(),
  ],
})
```

使用：

```html
<article class="prose prose-slate max-w-none">
  <h1>文章标题</h1>
  <p>这里是正文内容。</p>
  <pre><code>pnpm run dev</code></pre>
</article>
```

暗黑模式：

```html
<article class="prose prose-slate dark:prose-invert">
  ...
</article>
```

适合：

- Markdown 内容。
- CMS 内容。
- 文档站正文。

不适合：

- 后台表单。
- 高度定制的业务卡片。

## 19. 高级：Web Fonts 字体

配置：

```ts
import { defineConfig, presetWebFonts, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(),
    presetWebFonts({
      fonts: {
        sans: 'Inter',
        mono: 'JetBrains Mono',
      },
    }),
  ],
})
```

使用：

```html
<main class="font-sans">
  <code class="font-mono">const name = 'UnoCSS'</code>
</main>
```

业务建议：

- 国内项目慎用远程 Google Fonts，考虑本地字体或系统字体栈。
- 管理后台通常用系统字体已经足够。

## 20. 高级：暗黑模式

常见策略：给 `html` 加 `class="dark"`。

```html
<html class="dark">
  ...
</html>
```

使用：

```html
<section class="bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
  内容
</section>
```

Vue 切换示例：

```vue
<script setup lang="ts">
import { ref, watchEffect } from 'vue'

const dark = ref(false)

watchEffect(() => {
  document.documentElement.classList.toggle('dark', dark.value)
})
</script>

<template>
  <button
    class="rounded border px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
    type="button"
    @click="dark = !dark"
  >
    切换主题
  </button>
</template>
```

更工程化的做法：使用 CSS 变量。

```css
:root {
  --color-bg: 255 255 255;
  --color-text: 15 23 42;
}

.dark {
  --color-bg: 2 6 23;
  --color-text: 241 245 249;
}
```

```ts
export default defineConfig({
  theme: {
    colors: {
      app: {
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        text: 'rgb(var(--color-text) / <alpha-value>)',
      },
    },
  },
})
```

```html
<main class="bg-app-bg text-app-text"></main>
```

## 21. 组件实战模式

### Button 组件

```vue
<script setup lang="ts">
type ButtonVariant = 'primary' | 'secondary' | 'danger'

const props = withDefaults(defineProps<{
  variant?: ButtonVariant
}>(), {
  variant: 'primary',
})

const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50',
  danger: 'bg-rose-600 text-white hover:bg-rose-700',
}
</script>

<template>
  <button
    class="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-700 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50"
    :class="variantClass[props.variant]"
    type="button"
  >
    <slot />
  </button>
</template>
```

### Badge 组件

```vue
<script setup lang="ts">
type BadgeTone = 'gray' | 'success' | 'warning' | 'danger'

withDefaults(defineProps<{
  tone?: BadgeTone
}>(), {
  tone: 'gray',
})

const toneClass: Record<BadgeTone, string> = {
  gray: 'bg-slate-100 text-slate-700',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-800',
  danger: 'bg-rose-100 text-rose-700',
}
</script>

<template>
  <span class="inline-flex rounded px-2 py-1 text-xs font-800" :class="toneClass[tone]">
    <slot />
  </span>
</template>
```

### Card 组件

```vue
<template>
  <article class="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
    <header v-if="$slots.title" class="mb-4 border-b border-slate-100 pb-3">
      <slot name="title" />
    </header>
    <slot />
  </article>
</template>
```

### 表单控件

```html
<label class="grid gap-1">
  <span class="text-sm font-700 text-slate-700">邮箱</span>
  <input
    class="h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
    type="email"
    placeholder="name@example.com"
  >
</label>
```

### 表格

```html
<div class="overflow-hidden rounded-lg border border-slate-200">
  <table class="w-full border-collapse text-sm">
    <thead class="bg-slate-50 text-left text-slate-600">
      <tr>
        <th class="px-4 py-3 font-800">名称</th>
        <th class="px-4 py-3 font-800">状态</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-slate-100 bg-white">
      <tr class="hover:bg-slate-50">
        <td class="px-4 py-3">订单 A</td>
        <td class="px-4 py-3">已完成</td>
      </tr>
    </tbody>
  </table>
</div>
```

## 22. 完整配置模板

```ts
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetWebFonts,
  presetWind3,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(),
    presetAttributify(),
    presetIcons({
      scale: 1.1,
      warn: true,
    }),
    presetTypography(),
    presetWebFonts({
      fonts: {
        sans: 'Inter',
        mono: 'JetBrains Mono',
      },
    }),
  ],

  theme: {
    colors: {
      brand: {
        50: '#ecfeff',
        100: '#cffafe',
        500: '#06b6d4',
        600: '#0891b2',
        700: '#0e7490',
      },
      app: {
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        text: 'rgb(var(--color-text) / <alpha-value>)',
      },
    },
  },

  shortcuts: [
    {
      btn: 'inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-700 transition focus-visible:outline-none focus-visible:ring-2',
      panel: 'rounded-lg border border-slate-200 bg-white p-5 shadow-sm',
    },
    [/^btn-(primary|danger)$/, ([, type]) => {
      const map = {
        primary: 'btn bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-500',
        danger: 'btn bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500',
      }

      return map[type as keyof typeof map]
    }],
  ],

  rules: [
    ['content-auto', { 'content-visibility': 'auto' }],
    [/^grid-auto-fit-(\d+)$/, ([, size]) => ({
      'grid-template-columns': `repeat(auto-fit, minmax(${size}px, 1fr))`,
    })],
    [/^text-shadow-(.+)$/, ([, value]) => ({
      'text-shadow': value.replace(/_/g, ' '),
    })],
  ],

  variants: [
    (matcher) => {
      if (!matcher.startsWith('hocus:')) return matcher

      return {
        matcher: matcher.slice('hocus:'.length),
        selector: (selector) => `${selector}:hover, ${selector}:focus-visible`,
      }
    },
  ],

  safelist: [
    'bg-emerald-500',
    'bg-amber-500',
    'bg-rose-500',
  ],

  blocklist: [
    'container',
  ],

  preflights: [
    {
      getCSS: () => `
        :root {
          --color-bg: 255 255 255;
          --color-text: 15 23 42;
        }

        .dark {
          --color-bg: 2 6 23;
          --color-text: 241 245 249;
        }
      `,
    },
  ],

  layers: {
    components: -1,
    default: 1,
    utilities: 2,
  },

  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],

  content: {
    filesystem: [
      'src/**/*.{vue,ts,html,md}',
      'content/**/*.md',
    ],
  },
})
```

## 23. 调试、性能和常见坑

### 调试方式

安装 VS Code 扩展：

```text
UnoCSS
```

常用检查：

```bash
pnpm run build
```

如果 class 没生效，按这个顺序排查：

1. `virtual:uno.css` 是否已导入。
2. `UnoCSS()` Vite 插件是否已启用。
3. class 是否是完整字符串。
4. 文件是否在扫描范围内。
5. 使用了 preset 才有对应能力，例如 icons、typography。
6. `@apply` 是否启用了 `transformerDirectives()`。
7. variant group 是否启用了 `transformerVariantGroup()`。

### 性能建议

- 不要把 `content.filesystem` 写成 `**/*`。
- 少用无限制动态 rule。
- 组件重复组合优先用组件或 shortcuts。
- 长列表不要因为样式创建过多无意义组件。
- 新项目优先用当前推荐 preset。

### 常见坑

#### 坑 1：动态拼 class 不生成

```vue
<!-- 不推荐 -->
<div :class="`text-${color}-500`"></div>
```

改成：

```ts
const colorClass = {
  red: 'text-red-500',
  blue: 'text-blue-500',
}
```

#### 坑 2：`@apply` 失效

确认配置：

```ts
transformers: [
  transformerDirectives(),
]
```

#### 坑 3：图标不显示

确认：

```bash
pnpm add -D @iconify-json/lucide
```

```ts
presets: [
  presetIcons(),
]
```

```html
<span class="i-lucide-save"></span>
```

#### 坑 4：Markdown 里的 class 不生效

加扫描路径：

```ts
content: {
  filesystem: ['content/**/*.md'],
}
```

#### 坑 5：TypeScript 报 `virtual:uno.css`

加声明：

```ts
declare module 'virtual:uno.css'
```

## 24. 99% 开发检查表

入门必须会：

- 安装 UnoCSS。
- 在 Vite 中启用插件。
- 导入 `virtual:uno.css`。
- 写布局、间距、颜色、字体、边框、阴影工具类。
- 写响应式：`sm:`、`md:`、`lg:`。
- 写状态：`hover:`、`active:`、`disabled:`、`focus-visible:`。
- 使用任意值：`w-[42px]`、`grid-cols-[1fr_320px]`。

进阶必须会：

- Vue 中用对象映射写动态 class。
- 使用 safelist 处理必须动态生成的 class。
- 使用 shortcuts 抽取重复组合。
- 使用 theme 管品牌色和设计令牌。
- 使用 Attributify。
- 使用 Variant Group。
- 使用 `@apply`、`@screen`、`theme()`。

高级必须会：

- 写自定义 rules。
- 写自定义 variants。
- 配置 preflights。
- 理解 layers 和 CSS 顺序。
- 使用 icons preset。
- 使用 typography preset。
- 配置暗黑模式。
- 处理 Markdown 或 CMS 内容扫描。
- 排查 class 不生效的问题。
- 判断什么该放模板、什么该放 shortcuts、什么该放 CSS、什么该放组件。

剩下 1%：

- 写 UnoCSS 插件。
- 深度定制 extractor。
- 维护跨项目 preset 包。
- 给非 Vite 框架做底层集成。
- 做复杂编译优化。

## 官方参考

- UnoCSS Config：https://unocss.dev/config/
- UnoCSS Presets：https://unocss.dev/presets/
- Safelist：https://unocss.dev/config/safelist
- Layers：https://unocss.dev/config/layers
- Preflights：https://unocss.dev/config/preflights
- Directives Transformer：https://unocss.dev/transformers/directives
- Theme：https://unocss.dev/config/theme
- Shortcuts：https://unocss.dev/config/shortcuts
- Variants：https://unocss.dev/config/variants
- Icons Preset：https://unocss.dev/presets/icons.html
