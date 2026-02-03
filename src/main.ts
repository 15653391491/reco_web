import {createApp} from 'vue'
import App from './App.vue'
import router from "@/routes/routes.ts"
import ElementPlus from "element-plus"
import "element-plus/dist/index.css"

createApp(App).use(router).use(ElementPlus).mount('#app')
