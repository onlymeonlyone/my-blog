import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'Home', component: () => import('@/views/HomeView.vue') },
  { path: '/blog', name: 'BlogList', component: () => import('@/views/BlogListView.vue') },
  { path: '/blog/:id', name: 'BlogPost', component: () => import('@/views/BlogPostView.vue'), props: true },
  { path: '/about', name: 'About', component: () => import('@/views/AboutView.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
