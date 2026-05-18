import { createRouter, createWebHistory } from 'vue-router'

import LearningPage from '../pages/LearningPage.vue'
import TestPage from '../pages/TestPage.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'learning',
      component: LearningPage,
    },
    {
      path: '/test',
      name: 'test',
      component: TestPage,
    },
  ],
})
