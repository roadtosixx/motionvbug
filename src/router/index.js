import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        redirect: '/home'
    },
    {
        path: '/home',
        name: 'Home',
        component: () => import('@/components/Home.vue'),
    },
    {
        path: '/test',
        name: 'Test',
        component: () => import('@/components/Test.vue'),
    }
]


const BASE_URL = '/'

const router = createRouter({
    history: createWebHistory(BASE_URL),
    routes
})

export default router
