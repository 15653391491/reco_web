import {createApp} from 'vue'
import App from './App.vue'
import router from "@/routes/routes.ts"
import ElementPlus from "element-plus"
import "element-plus/dist/index.css"
import {createPinia} from "pinia";

const pinia = createPinia();

createApp(App)
    .use(pinia)
    .use(router)
    .use(ElementPlus)
    .mount('#app')
