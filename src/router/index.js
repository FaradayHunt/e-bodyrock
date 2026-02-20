import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import TestimonialsPage from '../views/TestimonialsPage.vue'

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/testimonials', name: 'Testimonials', component: TestimonialsPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
