import {
  defineConfig,
  presetAttributify,
  presetUno,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
  ],
  shortcuts: {
    'demo-panel': 'border border-slate-200 rounded-2 bg-white p-5 shadow-sm',
    'demo-title': 'text-sm font-700 tracking-wide text-slate-900',
    'demo-note': 'text-sm leading-6 text-slate-600',
    'action-btn': 'inline-flex items-center justify-center rounded-2 bg-brand-600 px-4 py-2 text-sm font-700 text-white transition hover:bg-brand-700 active:translate-y-0.5',
  },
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
  },
  rules: [
    [/^text-shadow-(.+)$/, ([, value]) => ({ 'text-shadow': value.replace(/_/g, ' ') })],
    [/^grid-auto-fit-(\d+)$/, ([, value]) => ({
      'grid-template-columns': `repeat(auto-fit, minmax(${value}px, 1fr))`,
    })],
  ],
  safelist: [
    'bg-emerald-500',
    'bg-amber-500',
    'bg-rose-500',
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
})
