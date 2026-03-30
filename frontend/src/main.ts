import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './styles/main.css'

// 创建Vue应用
const app = createApp(App)

// 使用Pinia状态管理
app.use(createPinia())

// 挂载到DOM
app.mount('#app')

// 开发环境日志
if (import.meta.env.DEV) {
  console.log('🦞 CodeWok 前端启动成功！')
  console.log('环境:', import.meta.env.MODE)
  console.log('API地址:', import.meta.env.VITE_API_URL)
  console.log('WebSocket地址:', import.meta.env.VITE_WS_URL)
}