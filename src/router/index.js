import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/view01',
      name: 'view01',
      component: () => import('../views/View01.vue'),
    },
    {
      path: '/view02',
      name: 'view02',
      component: () => import('../components/layout/View02.vue'),
    },
    {
      path: '/view04',
      name: 'view04',
      component: () => import('../views/View04.vue'),
    },
  ],
})

export default router
