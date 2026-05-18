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
        这个页面留给你自己写 UnoCSS。可以直接改
        <span class="prose-code">src/pages/TestPage.vue</span>。
      </p>
    </section>

    <section class="mt-5 grid gap-5 lg:grid-cols-[260px_1fr]">
      <aside class="demo-panel">
        <h2 class="demo-title">
          练习清单
        </h2>
        <ol class="mt-4 grid gap-3 text-sm leading-6 text-slate-700">
          <li>1. 写一个按钮组件样式</li>
          <li>2. 写一个响应式卡片网格</li>
          <li>3. 写 hover / focus 状态</li>
          <li>4. 尝试 Attributify 写法</li>
          <li>5. 尝试 shortcuts：demo-panel、action-btn</li>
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
              试着修改这里的 class，观察页面变化。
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
