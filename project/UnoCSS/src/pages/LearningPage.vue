<script setup lang="ts">
import { computed, ref } from 'vue'

type Level = '入门' | '进阶' | '高级'
type Tone = 'emerald' | 'amber' | 'rose'
type Radius = 'rounded-0' | 'rounded-2' | 'rounded-4' | 'rounded-full'
type Shadow = 'shadow-none' | 'shadow-sm' | 'shadow-md' | 'shadow-xl'

type Lesson = {
  level: Level
  title: string
  summary: string
  focus: string
  className: string
  config?: string
}

const toneOptions = ['emerald', 'amber', 'rose'] as const
const filterOptions = ['全部', '入门', '进阶', '高级'] as const
const radiusOptions: Radius[] = ['rounded-0', 'rounded-2', 'rounded-4', 'rounded-full']
const shadowOptions: Shadow[] = ['shadow-none', 'shadow-sm', 'shadow-md', 'shadow-xl']

const selectedTone = ref<Tone>('emerald')
const selectedRadius = ref<Radius>('rounded-2')
const selectedShadow = ref<Shadow>('shadow-md')
const padding = ref(5)
const activeLevel = ref<Level | '全部'>('全部')

const lessons: Lesson[] = [
  {
    level: '入门',
    title: '1. 原子类：先理解“一类一职责”',
    summary: 'UnoCSS 默认按需生成 CSS，你写了什么 class，它才生成什么 CSS。',
    focus: '从布局、间距、颜色、字体开始练习。',
    className: 'flex items-center gap-3 rounded-2 border border-slate-200 bg-white p-5 text-slate-700',
  },
  {
    level: '入门',
    title: '2. 任意值：不用等配置也能写精确尺寸',
    summary: '像 max-w-1120px、grid-cols-[1fr_320px] 这类写法适合页面级布局。',
    focus: '看到方括号时，优先理解它是“临时精确值”。',
    className: 'max-w-1120px grid-cols-[1fr_320px] text-[15px] leading-[1.75]',
  },
  {
    level: '入门',
    title: '3. 响应式和状态变体',
    summary: 'sm:、md:、hover:、focus-visible: 都是 variant，写在工具类前面。',
    focus: '从移动端默认样式开始，再逐级增强。',
    className: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 hover:-translate-y-1 focus-visible:ring-2',
  },
  {
    level: '进阶',
    title: '4. Attributify：把 class 拆成语义属性',
    summary: '启用 presetAttributify 后，可以写 flex="~ items-center gap-3"、text="sm slate-600"。',
    focus: '适合 class 很长、但团队接受这种模板风格的场景。',
    className: '<div flex="~ items-center gap-3" text="sm slate-600" />',
    config: 'presetAttributify()',
  },
  {
    level: '进阶',
    title: '5. Variant Group：减少重复前缀',
    summary: 'hover:(-translate-y-1 shadow-md) 会展开成 hover:-translate-y-1 hover:shadow-md。',
    focus: '适合多个状态样式共享同一个 variant 的时候。',
    className: 'hover:(-translate-y-1 shadow-md) focus-visible:(outline-none ring-2 ring-brand-500)',
    config: 'transformerVariantGroup()',
  },
  {
    level: '进阶',
    title: '6. Shortcuts：沉淀项目常用组合',
    summary: '把 demo-panel、demo-title、action-btn 这种重复组合放到 uno.config.ts。',
    focus: '组件边界清晰时用 shortcuts，别把所有样式都塞进去。',
    className: 'demo-panel demo-title action-btn',
    config: 'shortcuts: { "demo-panel": "border rounded-2 bg-white p-5" }',
  },
  {
    level: '高级',
    title: '7. Theme：建立设计令牌',
    summary: 'brand、ink 等颜色来自 theme.colors，页面里像 bg-brand-600 一样使用。',
    focus: '把稳定的品牌色、字体、断点、动画收进 theme。',
    className: 'bg-brand-600 text-ink border-brand-100',
    config: 'theme.colors.brand',
  },
  {
    level: '高级',
    title: '8. Rules：用正则生成项目专属工具类',
    summary: 'grid-auto-fit-260 和 text-shadow-* 都来自 uno.config.ts 里的 rules。',
    focus: '当工具类模式能抽象成规则时，rules 比写一堆 CSS 更可维护。',
    className: 'grid-auto-fit-260 text-shadow-0_8px_24px_rgba(8,145,178,.25)',
    config: 'rules: [/^grid-auto-fit-(\\d+)$/, ...]',
  },
  {
    level: '高级',
    title: '9. Safelist：解决动态 class 不可扫描的问题',
    summary: '如果 class 是运行时拼出来的，UnoCSS 可能扫描不到，需要 safelist 或改成完整字符串映射。',
    focus: '优先使用对象映射；确实运行时生成时再 safelist。',
    className: 'bg-${color}-500 -> safelist: ["bg-emerald-500", "bg-amber-500"]',
    config: 'safelist: ["bg-emerald-500", "bg-amber-500", "bg-rose-500"]',
  },
]

const filteredLessons = computed(() => {
  if (activeLevel.value === '全部') return lessons
  return lessons.filter((lesson) => lesson.level === activeLevel.value)
})

const levelCounts = computed(() => {
  return {
    入门: lessons.filter((lesson) => lesson.level === '入门').length,
    进阶: lessons.filter((lesson) => lesson.level === '进阶').length,
    高级: lessons.filter((lesson) => lesson.level === '高级').length,
  }
})

const toneClass = computed(() => {
  return {
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
  }[selectedTone.value]
})

const playgroundClass = computed(() => {
  return [
    'min-h-180px border border-slate-200 bg-white text-slate-900 transition duration-200',
    selectedRadius.value,
    selectedShadow.value,
    `p-${padding.value}`,
  ].join(' ')
})

const generatedClassText = computed(() => {
  return `${selectedRadius.value} ${selectedShadow.value} p-${padding.value} ${toneClass.value}`
})
</script>

<template>
  <main class="min-h-screen bg-slate-50 text-slate-900">
    <header class="border-b border-slate-200 bg-white">
      <div class="mx-auto max-w-1180px px-5 py-8 sm:px-8 lg:py-10">
        <div class="grid gap-7 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <p class="mb-3 text-sm font-800 uppercase tracking-wide text-brand-700">
              Vue 3 + UnoCSS Learning Lab
            </p>
            <h1 class="m-0 max-w-820px text-8 font-900 leading-tight text-ink sm:text-11">
              从工具类入门，到配置、规则、动态类和工程化用法
            </h1>
            <p class="mt-5 max-w-760px text-base leading-8 text-slate-600">
              这个 demo 不只展示页面效果，还把每个阶段对应的 class 和配置点放在界面里。
              重点文件是 <span class="prose-code">src/App.vue</span>、
              <span class="prose-code">src/styles/main.css</span> 和
              <span class="prose-code">uno.config.ts</span>。
            </p>
          </div>

          <div class="rounded-2 border border-slate-200 bg-slate-50 p-4">
            <p class="m-0 text-sm font-800 text-slate-900">
              学习覆盖
            </p>
            <div class="mt-4 grid grid-cols-3 gap-3">
              <div class="rounded-2 bg-white p-3 text-center shadow-sm">
                <strong class="block text-7 text-brand-700">{{ levelCounts.入门 }}</strong>
                <span class="text-xs font-700 text-slate-500">入门</span>
              </div>
              <div class="rounded-2 bg-white p-3 text-center shadow-sm">
                <strong class="block text-7 text-brand-700">{{ levelCounts.进阶 }}</strong>
                <span class="text-xs font-700 text-slate-500">进阶</span>
              </div>
              <div class="rounded-2 bg-white p-3 text-center shadow-sm">
                <strong class="block text-7 text-brand-700">{{ levelCounts.高级 }}</strong>
                <span class="text-xs font-700 text-slate-500">高级</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <section class="mx-auto max-w-1180px px-5 py-8 sm:px-8">
      <div class="flex flex-wrap gap-3">
        <button
          v-for="level in filterOptions"
          :key="level"
          type="button"
          class="rounded-2 border px-4 py-2 text-sm font-800 transition hover:(border-brand-600 text-brand-700)"
          :class="activeLevel === level ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200 bg-white text-slate-600'"
          @click="activeLevel = level"
        >
          {{ level }}
        </button>
      </div>

      <div class="mt-5 grid grid-auto-fit-320 gap-5">
        <article
          v-for="lesson in filteredLessons"
          :key="lesson.title"
          class="demo-panel transition hover:(-translate-y-1 shadow-md)"
        >
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="rounded-1 bg-brand-50 px-2 py-1 text-xs font-800 text-brand-700">
                {{ lesson.level }}
              </span>
              <h2 class="mt-4 demo-title">
                {{ lesson.title }}
              </h2>
            </div>
          </div>
          <p class="demo-note mt-3">
            {{ lesson.summary }}
          </p>
          <p class="mt-3 text-sm font-700 text-slate-800">
            {{ lesson.focus }}
          </p>
          <code class="code-block mt-4">
            {{ lesson.className }}
          </code>
          <code v-if="lesson.config" class="code-block mt-3 bg-cyan-50 text-cyan-900">
            {{ lesson.config }}
          </code>
        </article>
      </div>
    </section>

    <section class="mx-auto max-w-1180px px-5 pb-8 sm:px-8">
      <div class="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <article class="demo-panel">
          <h2 class="demo-title">
            可交互练习：从状态生成完整 class
          </h2>
          <p class="demo-note mt-3">
            注意这里没有写 <span class="prose-code">bg-${color}-500</span> 这种不可扫描的拼接，
            而是用完整字符串映射到 class，并在 safelist 中兜底。
          </p>

          <div class="mt-5 grid gap-5 md:grid-cols-[260px_1fr]">
            <div class="grid gap-4">
              <label class="control-label" for="padding">padding：p-{{ padding }}</label>
              <input
                id="padding"
                v-model.number="padding"
                class="accent-brand-600"
                type="range"
                min="2"
                max="10"
              >

              <div>
                <p class="control-label">圆角</p>
                <div class="mt-2 flex flex-wrap gap-2">
                  <button
                    v-for="radius in radiusOptions"
                    :key="radius"
                    type="button"
                    class="choice-btn"
                    :class="selectedRadius === radius ? 'choice-btn-active' : ''"
                    @click="selectedRadius = radius"
                  >
                    {{ radius }}
                  </button>
                </div>
              </div>

              <div>
                <p class="control-label">阴影</p>
                <div class="mt-2 flex flex-wrap gap-2">
                  <button
                    v-for="shadow in shadowOptions"
                    :key="shadow"
                    type="button"
                    class="choice-btn"
                    :class="selectedShadow === shadow ? 'choice-btn-active' : ''"
                    @click="selectedShadow = shadow"
                  >
                    {{ shadow }}
                  </button>
                </div>
              </div>
            </div>

            <div :class="playgroundClass">
              <div class="flex items-center gap-4">
                <div class="h-14 w-14 rounded-full shadow-sm transition" :class="toneClass" />
                <div>
                  <p class="m-0 text-lg font-900 text-slate-900">
                    实时预览区域
                  </p>
                  <p class="m-0 mt-1 text-sm leading-6 text-slate-600">
                    修改控件后，下面的 class 会同步变化。
                  </p>
                </div>
              </div>

              <div class="mt-5 flex flex-wrap gap-2">
                <button
                  v-for="tone in toneOptions"
                  :key="tone"
                  type="button"
                  class="choice-btn"
                  :class="selectedTone === tone ? 'choice-btn-active' : ''"
                  @click="selectedTone = tone"
                >
                  {{ tone }}
                </button>
              </div>

              <code class="code-block mt-5">
                {{ generatedClassText }}
              </code>
            </div>
          </div>
        </article>

        <aside class="demo-panel">
          <h2 class="demo-title text-shadow-0_8px_24px_rgba(8,145,178,.25)">
            高级心智模型
          </h2>
          <div class="mt-4 grid gap-4">
            <div class="lesson-note">
              <strong>扫描</strong>
              <span>UnoCSS 扫描源码中的完整 class 字符串，按需生成 CSS。</span>
            </div>
            <div class="lesson-note">
              <strong>配置</strong>
              <span>preset 提供能力，theme 管设计令牌，shortcuts 管重复组合，rules 管自定义生成逻辑。</span>
            </div>
            <div class="lesson-note">
              <strong>工程化</strong>
              <span>动态样式优先写成映射；跨项目稳定样式沉淀到 config；临时精确值保留在模板里。</span>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="mx-auto max-w-1180px px-5 pb-12 sm:px-8">
      <div class="demo-panel">
        <h2 class="demo-title">
          Attributify 真实写法
        </h2>
        <p class="demo-note mt-3">
          下面这个区域使用了 <span class="prose-code">flex</span>、<span class="prose-code">text</span>、
          <span class="prose-code">border</span> 这类属性化写法。打开模板能直接看到差异。
        </p>

        <div
          class="mt-5"
          flex="~ wrap gap-3"
          text="sm slate-700"
        >
          <span border="1 slate-200" rounded="2" bg="white" p="x-3 y-2">
            flex="~ wrap gap-3"
          </span>
          <span border="1 slate-200" rounded="2" bg="white" p="x-3 y-2">
            text="sm slate-700"
          </span>
          <span border="1 slate-200" rounded="2" bg="white" p="x-3 y-2">
            border="1 slate-200"
          </span>
        </div>
      </div>
    </section>
  </main>
</template>
