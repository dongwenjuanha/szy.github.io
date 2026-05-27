import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // 引入刚才配置好的路由


const app = createApp(App)
app.use(router) // 告诉 Vue 我们要使用路由
app.mount('#app')



