<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900">
    <header class="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav class="mx-auto flex max-w-1180px items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <RouterLink class="text-sm font-900 text-ink" to="/">
          UnoCSS Learning Lab
        </RouterLink>

        <div class="flex items-center gap-2">
          <RouterLink class="nav-link" to="/">
            学习页
          </RouterLink>
          <RouterLink class="nav-link" to="/test">
            测试页
          </RouterLink>
        </div>
      </nav>
    </header>

    <RouterView />
  </div>
</template>
