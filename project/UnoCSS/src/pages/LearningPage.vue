<script setup lang="ts">
type Topic = {
  title: string
  description: string
  classes: string[]
}

const topics: Topic[] = [
  {
    title: '宽高',
    description: 'w-*、h-*、size-*、min/max、百分比和任意值。',
    classes: ['w-20', 'h-20', 'w-[80px]', 'w-1/2', 'w-full', 'h-dvh', 'size-20'],
  },
  {
    title: '边距',
    description: 'margin、padding、mx-auto、space-* 和 gap-*。',
    classes: ['mt-*', 'mx-auto', 'px-10', 'py-5', 'space-x-4', 'gap-4'],
  },
  {
    title: '边框',
    description: '线宽、颜色、方向、线型和圆角。',
    classes: ['border', 'border-2', 'border-sky-500', 'border-b', 'border-dashed', 'rounded-full'],
  },
  {
    title: '文本',
    description: '字号、对齐、字重、斜体、行高和省略。',
    classes: ['text-sm', 'text-center', 'italic', 'font-bold', 'leading-6', 'truncate'],
  },
  {
    title: '颜色',
    description: '文字色、背景色、边框色、透明度和渐变。',
    classes: ['text-red-500', 'bg-orange-500', 'border-sky-500', 'bg-orange-500/75', 'from-purple-500'],
  },
]
</script>

<template>
  <main class="bg-slate-50">
    <section class="border-b border-slate-200 bg-white">
      <div class="mx-auto max-w-1180px px-5 py-8 sm:px-8 lg:py-10">
        <p class="mb-3 text-sm font-800 uppercase tracking-wide text-brand-700">
          UnoCSS Basics
        </p>
        <h1 class="m-0 max-w-820px text-8 font-900 leading-tight text-ink sm:text-11">
          基础样式速查：宽高、边距、边框、文本、颜色
        </h1>
        <p class="mt-5 max-w-780px text-base leading-8 text-slate-600">
          这个页面参考 <span class="prose-code">md/Unocss1.md</span> 重新整理，
          用可视化小例子展示 UnoCSS 最常用的基础工具类。你可以打开源码对照每个 class 的效果。
        </p>

        <div class="mt-6 grid grid-auto-fit-220 gap-4">
          <article
            v-for="topic in topics"
            :key="topic.title"
            class="rounded-2 border border-slate-200 bg-slate-50 p-4"
          >
            <h2 class="m-0 text-base font-900 text-slate-900">
              {{ topic.title }}
            </h2>
            <p class="mt-2 text-sm leading-6 text-slate-600">
              {{ topic.description }}
            </p>
            <div class="mt-3 flex flex-wrap gap-2">
              <span
                v-for="className in topic.classes"
                :key="className"
                class="rounded-1 bg-white px-2 py-1 text-xs font-700 text-slate-600 shadow-sm"
              >
                {{ className }}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="mx-auto grid max-w-1180px gap-6 px-5 py-8 sm:px-8">
      <article class="demo-panel">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="m-0 text-sm font-800 text-brand-700">
              01
            </p>
            <h2 class="demo-title mt-1">
              宽高
            </h2>
          </div>
          <code class="prose-code">w-* / h-* / size-* / min-* / max-*</code>
        </div>

        <div class="mt-5 grid gap-5 lg:grid-cols-2">
          <section class="example-box">
            <h3 class="example-title">
              预定义尺寸
            </h3>
            <div class="mt-4 flex flex-wrap items-end gap-4">
              <div class="w-20 h-20 rounded-2 bg-blue-500 text-center text-xs font-800 leading-20 text-white">
                w-20
              </div>
              <div class="w-24 h-12 rounded-2 bg-blue-400 text-center text-xs font-800 leading-12 text-white">
                w-24
              </div>
              <div class="size-16 rounded-2 bg-cyan-500 text-center text-xs font-800 leading-16 text-white">
                size
              </div>
            </div>
            <code class="code-block mt-4">&lt;div class="w-20 h-20 bg-blue-500"&gt;&lt;/div&gt;</code>
          </section>

          <section class="example-box">
            <h3 class="example-title">
              任意值和百分比
            </h3>
            <div class="mt-4 grid gap-3">
              <div class="w-[80px] h-10 rounded-2 bg-blue-500 px-3 text-xs font-800 leading-10 text-white">
                80px
              </div>
              <div class="w-1/2 h-10 rounded-2 bg-blue-300 px-3 text-xs font-800 leading-10 text-slate-900">
                w-1/2
              </div>
              <div class="w-full h-10 rounded-2 bg-blue-100 px-3 text-xs font-800 leading-10 text-slate-700">
                w-full
              </div>
            </div>
            <code class="code-block mt-4">&lt;div class="w-[80px] h-10"&gt;&lt;/div&gt;</code>
          </section>

          <section class="example-box lg:col-span-2">
            <h3 class="example-title">
              最小 / 最大宽高
            </h3>
            <div class="mt-4 min-w-20 max-w-[260px] min-h-10 max-h-20 overflow-hidden rounded-2 bg-green-200 p-4 text-sm text-green-950">
              min-w-20 max-w-[260px] min-h-10 max-h-20
            </div>
          </section>
        </div>
      </article>

      <article class="demo-panel">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="m-0 text-sm font-800 text-brand-700">
              02
            </p>
            <h2 class="demo-title mt-1">
              边距
            </h2>
          </div>
          <code class="prose-code">m-* / p-* / mx-auto / space-* / gap-*</code>
        </div>

        <div class="mt-5 grid gap-5 lg:grid-cols-2">
          <section class="example-box">
            <h3 class="example-title">
              margin 和 mx-auto
            </h3>
            <div class="mt-4 rounded-2 bg-slate-100 p-4">
              <div class="mx-auto w-[220px] rounded-2 bg-sky-300 p-3 text-center text-sm font-800 text-sky-950">
                mx-auto 水平居中
              </div>
            </div>
            <code class="code-block mt-4">&lt;main class="w-[220px] mx-auto"&gt;&lt;/main&gt;</code>
          </section>

          <section class="example-box">
            <h3 class="example-title">
              padding
            </h3>
            <div class="mt-4 grid gap-3">
              <p class="m-0 py-5 px-10 rounded-2 bg-yellow-300 text-sm font-800 text-yellow-950">
                py-5 px-10
              </p>
              <p class="m-0 p-4 rounded-2 bg-yellow-400 text-sm font-800 text-yellow-950">
                p-4
              </p>
            </div>
          </section>

          <section class="example-box">
            <h3 class="example-title">
              space 子元素间距
            </h3>
            <div class="mt-4 space-y-4">
              <div class="rounded-2 bg-emerald-300 p-3 text-sm font-800 text-emerald-950">01</div>
              <div class="rounded-2 bg-emerald-400 p-3 text-sm font-800 text-emerald-950">02</div>
            </div>
            <code class="code-block mt-4">&lt;div class="space-y-4"&gt;...&lt;/div&gt;</code>
          </section>

          <section class="example-box">
            <h3 class="example-title">
              gap 更适合 flex/grid
            </h3>
            <div class="mt-4 flex flex-wrap gap-4">
              <div class="rounded-2 bg-slate-400 p-3 text-sm font-800 text-white">01</div>
              <div class="rounded-2 bg-slate-500 p-3 text-sm font-800 text-white">02</div>
              <div class="rounded-2 bg-slate-600 p-3 text-sm font-800 text-white">03</div>
            </div>
          </section>
        </div>
      </article>

      <article class="demo-panel">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="m-0 text-sm font-800 text-brand-700">
              03
            </p>
            <h2 class="demo-title mt-1">
              边框
            </h2>
          </div>
          <code class="prose-code">border / border-* / rounded-*</code>
        </div>

        <div class="mt-5 grid gap-5 lg:grid-cols-3">
          <section class="example-box">
            <h3 class="example-title">
              线宽 + 颜色
            </h3>
            <div class="mt-4 flex gap-4">
              <div class="size-12 border border-sky-500 rounded-2"></div>
              <div class="size-12 border-2 border-sky-500 rounded-2"></div>
              <div class="size-12 border-4 border-sky-500 rounded-2"></div>
            </div>
          </section>

          <section class="example-box">
            <h3 class="example-title">
              线类型
            </h3>
            <div class="mt-4 grid gap-3 text-sm font-800 text-red-700">
              <div class="border border-solid border-red-500 rounded-2 p-2">solid</div>
              <div class="border border-dashed border-red-500 rounded-2 p-2">dashed</div>
              <div class="border border-dotted border-red-500 rounded-2 p-2">dotted</div>
            </div>
          </section>

          <section class="example-box">
            <h3 class="example-title">
              圆角
            </h3>
            <div class="mt-4 grid gap-3 text-sm font-800 text-slate-700">
              <div class="rounded bg-gray-200 p-3">rounded</div>
              <div class="rounded-lg bg-gray-200 p-3">rounded-lg</div>
              <div class="rounded-full bg-gray-200 p-3 text-center">rounded-full</div>
            </div>
          </section>
        </div>
      </article>

      <article class="demo-panel">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="m-0 text-sm font-800 text-brand-700">
              04
            </p>
            <h2 class="demo-title mt-1">
              文本
            </h2>
          </div>
          <code class="prose-code">text-* / font-* / leading-* / truncate</code>
        </div>

        <div class="mt-5 grid gap-5 lg:grid-cols-2">
          <section class="example-box">
            <h3 class="example-title">
              字号
            </h3>
            <div class="mt-4 grid gap-2">
              <p class="m-0 text-sm">text-sm 小字体</p>
              <p class="m-0 text-base">text-base 默认 16px</p>
              <p class="m-0 text-lg">text-lg 大字体</p>
              <p class="m-0 text-xl">text-xl 超大字体</p>
              <p class="m-0 text-[20px]">text-[20px] 任意字体</p>
            </div>
          </section>

          <section class="example-box">
            <h3 class="example-title">
              对齐、字重和斜体
            </h3>
            <div class="mt-4 grid gap-2">
              <p class="m-0 text-left">text-left 左对齐</p>
              <p class="m-0 text-center">text-center 居中</p>
              <p class="m-0 text-right">text-right 右对齐</p>
              <p class="m-0 italic">italic 斜体</p>
              <p class="m-0 font-bold">font-bold 700</p>
              <p class="m-0 font-black">font-black 900</p>
            </div>
          </section>

          <section class="example-box lg:col-span-2">
            <h3 class="example-title">
              行高和省略
            </h3>
            <p class="mt-4 max-w-720px text-sm leading-6 text-slate-600">
              leading-6 用来控制多行文本的阅读节奏。后台页面、卡片说明、表格辅助文字里都很常见。
            </p>
            <p class="mt-3 w-72 truncate rounded-2 bg-slate-100 p-3 text-sm text-slate-700">
              truncate 会把很长很长很长很长的单行文字省略掉
            </p>
          </section>
        </div>
      </article>

      <article class="demo-panel">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="m-0 text-sm font-800 text-brand-700">
              05
            </p>
            <h2 class="demo-title mt-1">
              颜色
            </h2>
          </div>
          <code class="prose-code">text-* / bg-* / border-* / gradient</code>
        </div>

        <div class="mt-5 grid gap-5 lg:grid-cols-2">
          <section class="example-box">
            <h3 class="example-title">
              文本、背景、边框和透明度
            </h3>
            <div class="mt-4 grid gap-3">
              <p class="m-0 text-red-500 font-800">text-red-500 文字颜色</p>
              <p class="m-0 border-2 border-sky-500 rounded-2 p-3 text-slate-700">border-sky-500 边框颜色</p>
              <p class="m-0 rounded-2 bg-orange-500 p-3 font-800 text-white">bg-orange-500 背景色</p>
              <p class="m-0 rounded-2 bg-orange-500/75 p-3 font-800 text-white">bg-orange-500/75 透明度</p>
            </div>
          </section>

          <section class="example-box">
            <h3 class="example-title">
              渐变
            </h3>
            <div class="mt-4 grid gap-3">
              <div class="rounded-2 bg-gradient-to-r from-purple-500 to-pink-500 p-4 text-sm font-900 text-white">
                bg-gradient-to-r from-purple-500 to-pink-500
              </div>
              <div class="rounded-2 bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-500 p-4 text-sm font-900 text-white">
                from-sky-500 via-cyan-400 to-emerald-500
              </div>
            </div>
          </section>
        </div>
      </article>

      <article class="rounded-2 border border-brand-100 bg-brand-50 p-5">
        <h2 class="m-0 text-lg font-900 text-brand-700">
          总结
        </h2>
        <p class="mt-3 text-sm leading-6 text-slate-700">
          这一页对应 <span class="prose-code">md/Unocss1.md</span> 的基础内容。
          先熟悉这些工具类，再继续学习 shortcuts、theme、rules、variants，就能逐步进入 UnoCSS 的进阶用法。
        </p>
      </article>
    </section>
  </main>
</template>
