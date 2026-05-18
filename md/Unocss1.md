# UnoCSS 基础样式速查：宽高、边距、边框、文本、颜色

> 本篇整理 UnoCSS 最常用的基础工具类。UnoCSS 的默认预设写法和 Tailwind 很接近，所以你之前学过的 Tailwind 宽高、边距、边框、文本、颜色等类名，大部分可以直接迁移到 UnoCSS。

## 目录

1. 宽高
2. 边距
3. 边框
4. 文本
5. 颜色
6. 总结

## 1. 宽高

### 1.1 预定义宽度和高度

常用写法：

- `w-*`：设置宽度
- `h-*`：设置高度

```html
<div class="w-20 h-20 bg-blue-500">
  width and height
</div>
```

换算规则：

- `w-1 = 0.25rem = 4px`
- `w-20 = 5rem = 80px`
- `h-20 = 5rem = 80px`

UnoCSS 默认预设里的尺寸规则和 Tailwind 基本一致。

### 1.2 任意值宽高

如果预设尺寸不够，可以用方括号写任意值。

```html
<div class="w-[80px] h-20 bg-blue-500">
  80px width
</div>

<div class="w-[5rem] h-20 bg-blue-500">
  5rem width
</div>

<div class="w-[5em] h-20 bg-blue-500">
  5em width
</div>
```

说明：

- `w-[80px]` 表示 `width: 80px`
- `w-[5rem]` 表示 `width: 5rem`
- `w-[5em]` 表示 `width: 5em`
- UnoCSS 原生支持任意值，不需要额外配置

### 1.3 百分比宽度

```html
<div class="w-1/2 h-20 bg-blue-300">
  w-1/2
</div>

<div class="w-1/3 h-20 bg-blue-300">
  w-1/3
</div>

<div class="w-1/4 h-20 bg-blue-300">
  w-1/4
</div>
```

对应含义：

- `w-1/2`：宽度为 `50%`
- `w-1/3`：宽度约为 `33.333333%`
- `w-1/4`：宽度为 `25%`

### 1.4 `w-full` 和 `w-screen`

```html
<div class="w-[500px] border">
  <div class="w-full h-20 bg-blue-100">
    w-full
  </div>

  <div class="w-screen h-20 bg-blue-100">
    w-screen
  </div>
</div>
```

区别：

- `w-full = width: 100%`
- `w-screen = width: 100vw`

`w-full` 取父元素宽度，`w-screen` 取浏览器视口宽度。

### 1.5 `h-dvh`

移动端页面高度建议优先考虑 `h-dvh`。

```html
<div class="h-dvh bg-gray-100">
  占满屏幕高度，移动端更稳定
</div>
```

说明：

- `h-dvh = height: 100dvh`
- `dvh` 会根据移动端浏览器地址栏变化动态计算高度

### 1.6 最小宽高和最大宽高

```html
<div class="min-w-20 max-w-[200px] min-h-10 max-h-20 bg-green-200">
  最小宽度 + 最大宽度
</div>
```

常用类：

- `min-w-*`
- `max-w-*`
- `min-h-*`
- `max-h-*`

### 1.7 `size-*`

`size-*` 可以同时设置宽度和高度。

```html
<div class="size-20 bg-blue-500">
  等价于 w-20 h-20
</div>
```

等价于：

```html
<div class="w-20 h-20 bg-blue-500">
  size example
</div>
```

## 2. 边距

### 2.1 Margin

```html
<div class="mr-2 inline bg-red-200">inline1</div>
<div class="mr-2 inline bg-red-300">inline2</div>
<div class="mr-2 inline bg-red-400">inline3</div>
```

方向规则：

- `mt-*`：上边距
- `mb-*`：下边距
- `ml-*`：左边距
- `mr-*`：右边距
- `mx-*`：左右边距
- `my-*`：上下边距

水平居中：

```html
<main class="w-[1280px] mx-auto h-screen bg-sky-200">
  水平居中
</main>
```

说明：

- `mx-auto` 通常配合固定宽度或最大宽度使用
- 常见写法是 `max-w-1200px mx-auto px-4`

### 2.2 Padding

```html
<p class="py-5 px-10 bg-yellow-300">
  #p1
</p>

<p class="py-5 px-10 bg-yellow-400">
  #p2
</p>
```

方向规则：

- `pt-*`：上内边距
- `pb-*`：下内边距
- `pl-*`：左内边距
- `pr-*`：右内边距
- `px-*`：左右内边距
- `py-*`：上下内边距

### 2.3 `space-*` 子元素间距

水平间距：

```html
<div class="space-x-4">
  <div class="inline-block bg-slate-400">01</div>
  <div class="inline-block bg-slate-500">02</div>
</div>
```

垂直间距：

```html
<div class="space-y-4">
  <div class="bg-emerald-300">01</div>
  <div class="bg-emerald-400">02</div>
</div>
```

说明：

- `space-x-*` 给相邻子元素添加水平间距
- `space-y-*` 给相邻子元素添加垂直间距
- 如果使用 `flex` 或 `grid`，更常见的是用 `gap-*`

```html
<div class="flex gap-4">
  <div class="bg-slate-400">01</div>
  <div class="bg-slate-500">02</div>
</div>
```

## 3. 边框

### 3.1 线宽和颜色

```html
<div class="border border-sky-500 size-10"></div>
<div class="border-2 border-sky-500 size-10"></div>
<div class="border-4 border-sky-500 size-10"></div>
```

方向边框：

- `border-t`
- `border-r`
- `border-b`
- `border-l`
- `border-x`
- `border-y`

示例：

```html
<div class="border-b border-slate-200 p-4">
  只有底部边框
</div>
```

### 3.2 线类型

```html
<div class="border border-solid border-red-500">
  solid
</div>

<div class="border border-dashed border-red-500">
  dashed
</div>

<div class="border border-dotted border-red-500">
  dotted
</div>
```

常用边框样式：

- `border-solid`
- `border-dashed`
- `border-dotted`
- `border-none`

### 3.3 圆角

```html
<div class="rounded bg-gray-200 p-2">
  小圆角
</div>

<div class="rounded-full bg-gray-200 p-2">
  椭圆或圆形
</div>
```

常用圆角：

- `rounded`
- `rounded-sm`
- `rounded-md`
- `rounded-lg`
- `rounded-xl`
- `rounded-full`

方向圆角：

- `rounded-t-*`
- `rounded-r-*`
- `rounded-b-*`
- `rounded-l-*`
- `rounded-tl-*`
- `rounded-tr-*`
- `rounded-br-*`
- `rounded-bl-*`

## 4. 文本

### 4.1 字体大小

```html
<p class="text-sm">小字体</p>
<p class="text-base">默认 16px</p>
<p class="text-lg">大字体</p>
<p class="text-xl">超大字体</p>
<p class="text-[20px]">任意字体</p>
```

常用字号：

- `text-xs`
- `text-sm`
- `text-base`
- `text-lg`
- `text-xl`
- `text-2xl`
- `text-[20px]`

### 4.2 文本对齐

```html
<p class="text-left">左对齐</p>
<p class="text-center">居中</p>
<p class="text-right">右对齐</p>
<p class="text-justify">两端对齐</p>
```

### 4.3 字重和斜体

```html
<p class="italic">斜体</p>
<p class="font-thin">100</p>
<p class="font-light">300</p>
<p class="font-normal">400</p>
<p class="font-bold">700</p>
<p class="font-black">900</p>
```

常用字重：

- `font-thin = 100`
- `font-light = 300`
- `font-normal = 400`
- `font-medium = 500`
- `font-semibold = 600`
- `font-bold = 700`
- `font-black = 900`

### 4.4 行高和文本截断

```html
<p class="leading-6">
  设置行高
</p>

<p class="truncate w-40">
  这是一段很长很长的文字，会被单行省略
</p>

<p class="line-clamp-2">
  这是一段很长很长的文字，会被限制为两行显示。
</p>
```

说明：

- `leading-*` 设置行高
- `truncate` 单行省略
- `line-clamp-*` 多行省略，是否可用取决于当前 preset 支持情况

## 5. 颜色

### 5.1 文本、背景、边框颜色

```html
<p class="text-red-500">
  文字颜色
</p>

<p class="border-2 border-sky-500">
  边框颜色
</p>

<p class="bg-orange-500">
  背景色
</p>

<p class="bg-orange-500/75">
  背景 75% 透明度
</p>
```

颜色类规律：

- `text-*`：文字颜色
- `bg-*`：背景颜色
- `border-*`：边框颜色
- `/75`：透明度，表示 `75%`

### 5.2 渐变

UnoCSS 支持常见渐变写法。

```html
<div class="bg-gradient-to-r from-purple-500 to-pink-500 p-4 text-white">
  向右渐变
</div>
```

常用方向：

- `bg-gradient-to-r`：向右
- `bg-gradient-to-l`：向左
- `bg-gradient-to-t`：向上
- `bg-gradient-to-b`：向下
- `bg-gradient-to-br`：向右下

渐变颜色：

- `from-*`：起始颜色
- `via-*`：中间颜色
- `to-*`：结束颜色

```html
<div class="bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-500 p-4 text-white">
  三段渐变
</div>
```

## 6. 总结

这篇整理了 UnoCSS 基础样式中最常用的几类：

- 宽高：`w-*`、`h-*`、`size-*`、`min-w-*`、`max-w-*`
- 边距：`m-*`、`p-*`、`mx-auto`、`space-*`、`gap-*`
- 边框：`border`、`border-*`、`rounded-*`
- 文本：`text-*`、`font-*`、`leading-*`、`truncate`
- 颜色：`text-*`、`bg-*`、`border-*`、渐变

你之前学过的 Tailwind 基础工具类，基本都可以直接用于 UnoCSS。区别主要出现在 UnoCSS 的配置能力上，比如 `shortcuts`、`rules`、`variants`、`theme` 等，这些适合在进阶阶段再系统学习。
