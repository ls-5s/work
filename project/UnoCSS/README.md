# Vue 3 + UnoCSS 学习项目

这是一个从入门到高级学习 UnoCSS 的 Vue 3 demo，使用 Vite、TypeScript 和 `<script setup>`。

## 启动

```bash
npm install
npm run dev
```

## 重点文件

- `src/App.vue`：课程式页面，展示原子类、任意值、响应式、Attributify、Variant Group、动态 class 和交互练习。
- `src/styles/main.css`：使用 `@apply` 复用 UnoCSS 工具类。
- `uno.config.ts`：UnoCSS 配置，包含 presets、shortcuts、theme、rules、safelist 和 transformers。
- `src/main.ts`：引入 reset 和 `virtual:uno.css`。

## 学习路径

1. 入门：先改 `src/App.vue` 里的原子类，比如 `p-5`、`text-slate-600`、`grid-cols-1`。
2. 入门：尝试任意值，例如 `max-w-1180px`、`grid-cols-[1fr_320px]`。
3. 进阶：观察 `hover:(-translate-y-1 shadow-md)` 如何通过 `transformerVariantGroup()` 生效。
4. 进阶：观察 Attributify 写法，例如 `flex="~ wrap gap-3"`。
5. 进阶：把重复样式抽进 `uno.config.ts` 的 `shortcuts`。
6. 高级：修改 `theme.colors.brand`，理解设计令牌。
7. 高级：修改 `rules`，创建项目自己的工具类。
8. 高级：理解动态 class 为什么需要完整字符串映射或 `safelist`。

## 可以尝试的练习

1. 修改 `uno.config.ts` 里的 `brand` 颜色，再观察页面变化。
2. 把更多重复 class 抽成 shortcuts。
3. 新增一个 rules 正则，例如生成 `rotate-y-30`。
4. 删除某个 class 后重新运行，观察 UnoCSS 的按需生成效果。
