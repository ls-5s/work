<template>
  <main class="mx-auto max-w-1180px px-5 py-8 sm:px-8">
    <section class="demo-panel">
      <p class="mb-3 text-sm font-800 uppercase tracking-wide text-brand-700">
        Practice Page
      </p>
      <h1 class="m-0 text-8 font-900 leading-tight text-ink">
        UnoCSS 测试页
      </h1>
      <p class="mt-4 max-w-720px text-base leading-8 text-slate-600">
        这个页面留给你自己写 UnoCSS。可以参考
        <span class="prose-code">md/Unocss1.md</span>，然后直接改
        <span class="prose-code">src/pages/TestPage.vue</span>。
      </p>
    </section>

    <section class="mt-5 grid gap-5 lg:grid-cols-[260px_1fr]">
      <aside class="demo-panel">
        <h2 class="demo-title">
          练习清单
        </h2>
        <ol class="mt-4 grid gap-3 text-sm leading-6 text-slate-700">
          <li>1. 写 3 个不同宽高的色块</li>
          <li>2. 用 margin / padding 做间距</li>
          <li>3. 写 border、rounded、shadow</li>
          <li>4. 写 text、font、leading</li>
          <li>5. 写背景色、透明度和渐变</li>
        </ol>
      </aside>

      <section class="demo-panel min-h-420px">
        <h2 class="demo-title">
          你的练习区域
        </h2>
        <p class="demo-note mt-3">
          从这里开始写。下面先放一个很小的样例，你可以删掉或继续扩展。
        </p>

        <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article class="rounded-2 border border-slate-200 bg-white p-5 shadow-sm transition hover:(-translate-y-1 shadow-md)">
            <div class="h-10 w-10 rounded-full bg-brand-600"></div>
            <h3 class="mt-4 text-base font-900 text-slate-900">
              示例卡片
            </h3>
            <p class="mt-2 text-sm leading-6 text-slate-600">
              试着修改这里的宽高、边距、边框、文字和颜色 class。
            </p>
            <button class="action-btn mt-4" type="button">
              按钮
            </button>
          </article>
        </div>
      </section>
    </section>
  </main>
</template>
