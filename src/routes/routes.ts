import {createMemoryHistory, createRouter, type RouteRecordRaw} from 'vue-router'

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: "home",
        component: () => import("@/pages/IndexPage.vue")
    },
    {
        path: "/login",
        name: "login",
        component: () => import("@/pages/LoginPage.vue")
    }
]

const router = createRouter({
    history: createMemoryHistory(),
    routes,
})

export default router
