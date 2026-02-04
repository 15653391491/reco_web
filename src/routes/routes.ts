import {createWebHistory, createRouter, type RouteRecordRaw} from 'vue-router'

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: "home",
        component: () => import("@/pages/IndexPage.vue"),
        children: [
            {
                path: "/login",
                name: "login",
                component: () => import("@/pages/LoginPage.vue")
            },
            {
                path: "/settings",
                name: "setting",
                component: () => import("@/pages/SettingPage.vue"),
            },
            {
                path: "/clean",
                name: "clean",
                component: () => import("@/pages/CleanPage.vue"),
            },
            {
                path: "/mark",
                name: "mark",
                component: () => import("@/pages/MarkPage.vue"),
            }
        ]
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router
