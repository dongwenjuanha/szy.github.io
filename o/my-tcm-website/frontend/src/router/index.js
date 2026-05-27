import { createRouter, createWebHistory } from 'vue-router'
// 引入我们刚才创建的页面
import Home from '../views/Home.vue'
import Parents from '../views/Parents.vue'
import Admin from '../views/Admin.vue' // 引入刚才新建的页面


// 配置路由规则
const routes = [
  { path: '/', component: Home },
  { path: '/parents', component: Parents },
  // 如果你建了 Baby.vue，记得在这里加上一行：
  // { path: '/baby', component: () => import('../views/Baby.vue') },
  {
    path: '/admin',
    name: 'Admin',
    component: Admin
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router