<template>
  <div id="app">
    <!-- 导航栏 -->
    <header class="app-header">
      <div class="header-left">
        <h1 class="logo">CodeWok 🦞</h1>
        <span class="tagline">锅边代码协作平台</span>
      </div>
      <div class="header-right">
        <div class="user-info" v-if="user">
          <img :src="user.avatar" class="avatar" alt="用户头像">
          <span>{{ user.name }}</span>
        </div>
        <button v-else @click="login" class="login-btn">
          使用 GitHub 登录
        </button>
      </div>
    </header>

    <!-- 主内容区 -->
    <main class="app-main">
      <div class="sidebar">
        <!-- 项目列表 -->
        <div class="sidebar-section">
          <h3>📁 我的项目</h3>
          <div class="project-list">
            <div 
              v-for="project in projects" 
              :key="project.id"
              class="project-item"
              :class="{ active: activeProject?.id === project.id }"
              @click="selectProject(project)"
            >
              <span class="project-icon">🍲</span>
              <span class="project-name">{{ project.name }}</span>
              <span class="project-meta">{{ project.members }}人</span>
            </div>
            <button @click="createProject" class="new-project-btn">
              + 新建项目
            </button>
          </div>
        </div>

        <!-- 工具区 -->
        <div class="sidebar-section">
          <h3>🛠️ 锅边工具</h3>
          <div class="tool-list">
            <NoodleTimer />
            <div class="tool-item">
              <span class="tool-icon">🌡️</span>
              <span>BUG温度计</span>
              <span class="tool-value">{{ bugHeat }}°C</span>
            </div>
            <div class="tool-item">
              <span class="tool-icon">🌃</span>
              <span>车水马龙视图</span>
              <span class="tool-status" :class="{ on: isNightMode }">
                {{ isNightMode ? '开启' : '关闭' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 编辑器区域 -->
      <div class="editor-area">
        <div class="editor-header">
          <div class="file-tabs">
            <div 
              v-for="file in openFiles" 
              :key="file.id"
              class="file-tab"
              :class="{ active: activeFile?.id === file.id }"
              @click="selectFile(file)"
            >
              <span class="file-icon">{{ getFileIcon(file.type) }}</span>
              <span class="file-name">{{ file.name }}</span>
              <button 
                v-if="openFiles.length > 1"
                @click.stop="closeFile(file)"
                class="close-btn"
              >
                ×
              </button>
            </div>
          </div>
          <div class="editor-actions">
            <button @click="saveFile" class="action-btn" title="保存">
              💾
            </button>
            <button @click="formatCode" class="action-btn" title="格式化">
              ✨
            </button>
            <button @click="runCode" class="action-btn run-btn" title="运行">
              ▶️
            </button>
          </div>
        </div>

        <!-- 代码编辑器 -->
        <div class="code-editor">
          <div class="editor-placeholder">
            <div class="placeholder-content">
              <div class="placeholder-icon">👨‍💻</div>
              <h3>欢迎来到 CodeWok！</h3>
              <p>选择一个项目开始编码，或者创建新项目</p>
              <p>支持实时协作、代码生成、泡面计时...</p>
              <button @click="createProject" class="start-btn">
                开始第一个项目
              </button>
            </div>
          </div>
        </div>

        <!-- 聊天区 -->
        <div class="chat-area">
          <div class="chat-header">
            <h4>💬 锅边聊天</h4>
            <span class="online-count">{{ onlineUsers }}人在线</span>
          </div>
          <div class="chat-messages">
            <div class="message system">
              <span class="message-time">10:35</span>
              <span class="message-content">欢迎来到 CodeWok！开始你的锅边编程之旅吧 🦞</span>
            </div>
          </div>
          <div class="chat-input">
            <input 
              v-model="chatMessage" 
              @keyup.enter="sendMessage"
              placeholder="输入消息... (支持代码片段)"
            />
            <button @click="sendMessage" class="send-btn">发送</button>
          </div>
        </div>
      </div>
    </main>

    <!-- 页脚 -->
    <footer class="app-footer">
      <div class="footer-left">
        <span>🦞 皮皮虾智能助手 v0.1.0</span>
        <span class="footer-sep">|</span>
        <span>状态: {{ connectionStatus }}</span>
      </div>
      <div class="footer-right">
        <span>时间: {{ currentTime }}</span>
        <span class="footer-sep">|</span>
        <span>代码热度: {{ codeHeat }}°C</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import NoodleTimer from './components/NoodleTimer.vue'

// 用户状态
const user = ref(null)
const projects = ref([
  { id: 1, name: '个人博客', members: 1, type: 'vue' },
  { id: 2, name: '电商后台', members: 3, type: 'react' },
  { id: 3, name: '移动端App', members: 2, type: 'flutter' }
])

// 编辑器状态
const activeProject = ref(null)
const activeFile = ref(null)
const openFiles = ref([])
const chatMessage = ref('')

// 工具状态
const bugHeat = ref(65)
const isNightMode = ref(false)
const onlineUsers = ref(1)
const connectionStatus = ref('已连接')
const codeHeat = ref(42)

// 计算当前时间
const currentTime = computed(() => {
  return new Date().toLocaleTimeString('zh-CN', { 
    hour: '2-digit', 
    minute: '2-digit' 
  })
})

// 文件图标映射
const getFileIcon = (type: string) => {
  const icons: Record<string, string> = {
    'vue': '🟢',
    'js': '🟡',
    'ts': '🔵',
    'css': '🎨',
    'html': '🌐',
    'json': '📄'
  }
  return icons[type] || '📝'
}

// 方法
const login = () => {
  console.log('跳转到 GitHub 登录')
  // 实际实现：重定向到 GitHub OAuth
}

const selectProject = (project: any) => {
  activeProject.value = project
  console.log('选择项目:', project.name)
}

const createProject = () => {
  const newProject = {
    id: projects.value.length + 1,
    name: `新项目${projects.value.length + 1}`,
    members: 1,
    type: 'vue'
  }
  projects.value.push(newProject)
  selectProject(newProject)
}

const selectFile = (file: any) => {
  activeFile.value = file
}

const closeFile = (file: any) => {
  const index = openFiles.value.findIndex(f => f.id === file.id)
  if (index > -1) {
    openFiles.value.splice(index, 1)
  }
  if (activeFile.value?.id === file.id) {
    activeFile.value = openFiles.value[0] || null
  }
}

const saveFile = () => {
  console.log('保存文件')
}

const formatCode = () => {
  console.log('格式化代码')
}

const runCode = () => {
  console.log('运行代码')
}

const sendMessage = () => {
  if (chatMessage.value.trim()) {
    console.log('发送消息:', chatMessage.value)
    chatMessage.value = ''
  }
}

// 生命周期
onMounted(() => {
  console.log('🦞 App 组件挂载')
  // 模拟连接状态
  setInterval(() => {
    codeHeat.value = Math.floor(Math.random() * 30) + 40
  }, 5000)
})

onUnmounted(() => {
  console.log('🦞 App 组件卸载')
})
</script>

<style scoped>
/* 样式将在 main.css 中定义 */
</style>