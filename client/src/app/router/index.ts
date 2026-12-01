import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/login', component: () => import('@/pages/login/LoginPage.vue') },
        { path: '/register', component: () => import('@/pages/register/RegisterPage.vue') },
        { path: '/', component: () => import('@/pages/main/MainPage.vue') },
        { path: '/:pathMatch(.*)*', component: () => import('@/pages/not-found/NotFound.vue') },
    ],
})

export default router
