import {createWebHistory, createRouter, type RouteRecordRaw} from 'vue-router'
import {useUserStore} from "../store";
import {ElMessage} from "element-plus";

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: "home",
        component: () => import("@/pages/IndexPage.vue"),
        redirect: "/settings",
        children: [
            {
                path: "/login",
                name: "login",
                component: () => import("@/pages/LoginPage.vue"),
                meta: {title: "Login", requireLogin: false},
            },
            {
                path: "/settings",
                name: "setting",
                component: () => import("@/pages/settingPage/SettingPage.vue"),
                meta: {title: "Login", requireLogin: true},
            },
            {
                path: "/clean",
                name: "clean",
                component: () => import("@/pages/CleanPage.vue"),
                meta: {title: "Login", requireLogin: true},
            },
            {
                path: "/mark",
                name: "mark",
                component: () => import("@/pages/MarkPage.vue"),
                meta: {title: "Login", requireLogin: true},
            }
        ]
    },
]
const router = createRouter({
    history: createWebHistory(),
    routes,
})
// 路由守卫
router.beforeEach((to, from, next) => {
    const needAuth = to.meta.requireLogin;
    const userStore = useUserStore()
    if (needAuth) {
        if (userStore.userInfo.username !== "") {
            next()
        } else {
            ElMessage.warning("请先登录")
            next({
                path: "/login",
                query: {redirect: to.fullPath},
            })
        }
    } else {
        next()
    }
})


export default router
