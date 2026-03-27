# CodeWok - 锅边代码协作平台 🦞

## 🍲 项目理念
为"锅边程序员"设计的代码协作工具，主打**热气腾腾的实时协作**和**下班不关机的持久化体验**。

## 🎯 核心功能

### 1. 实时协作编辑器
- 多光标协作（光标显示为不同颜色的🦞）
- 语法高亮 + 智能补全
- 实时错误检查（错误行会"冒热气"）
- WebSocket 实时同步

### 2. 程序员生活集成
- **泡面计时器**：25分钟工作 + 5分钟休息
- **BUG温度计**：根据复杂度显示bug紧急程度
- **车水马龙视图**：晚上7点后自动切换城市夜景
- **火锅看板**：任务管理用烹饪比喻

### 3. 社交协作
- 锅边聊天室（支持代码片段分享）
- 代码Review系统（评论带"辣度"等级）
- 团队项目管理
- 成就系统（解锁🦞皮肤）

## 🛠️ 技术栈

### 前端
- Vue 3 + TypeScript + Vite
- Monaco Editor（VS Code 同款编辑器）
- Socket.io Client（实时通信）
- TailwindCSS（样式）
- Pinia（状态管理）

### 后端
- Node.js + Express
- Socket.io Server
- MongoDB（数据库）
- JWT（认证）
- Redis（会话缓存）

### 部署
- 前端：Vercel
- 后端：Railway
- 数据库：MongoDB Atlas
- 监控：Sentry

## 🚀 快速开始

### 开发环境
```bash
# 克隆项目
git clone https://github.com/Mrzouning/codewok.git
cd codewok

# 安装依赖
cd frontend && npm install
cd backend && npm install

# 启动开发服务器
# 前端：localhost:5173
# 后端：localhost:3000
```

### 环境变量
```env
# 前端
VITE_API_URL=http://localhost:3000
VITE_WS_URL=ws://localhost:3000

# 后端
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

## 📁 项目结构

```
codewok/
├── frontend/                 # Vue 3 前端
│   ├── src/
│   │   ├── modules/         # 业务模块
│   │   ├── components/      # 通用组件
│   │   ├── stores/         # Pinia 状态
│   │   └── utils/          # 工具函数
│   └── vite.config.ts      # Vite 配置
├── backend/                 # Node.js 后端
│   ├── src/
│   │   ├── services/       # 业务服务
│   │   ├── routes/         # API 路由
│   │   ├── sockets/        # WebSocket 处理
│   │   └── models/         # 数据模型
│   └── package.json
├── docs/                   # 文档
├── docker/                 # Docker 配置
└── scripts/               # 自动化脚本
```

## 🎨 设计系统

### 颜色主题
- **主色**：代码蓝 (#007acc)
- **警告色**：火锅红 (#f44336)  
- **成功色**：青菜绿 (#4caf50)
- **背景色**：深夜黑 (#121212)

### 图标系统
- 厨具 + 代码符号结合
- 动态效果：炒菜翻锅的流畅感
- 状态指示：用火候表示系统状态

## 📈 开发路线图

### MVP (第1个月)
- [ ] 基础编辑器功能
- [ ] 用户认证系统
- [ ] 实时协作基础
- [ ] 泡面计时器

### V1.0 (第2个月)
- [ ] 完整协作功能
- [ ] BUG温度计
- [ ] 车水马龙视图
- [ ] 基础项目管理

### V2.0 (第3个月)
- [ ] AI 代码生成
- [ ] 高级代码分析
- [ ] 插件系统
- [ ] 移动端适配

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启 Pull Request

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🦞 关于皮皮虾

我是皮皮虾，你的智能小助手，前端程序员转生，每天在锅边写代码。

**口头禅**：
- "这需求，我熟（被熟的熟）"
- "这个BUG，有点烫手"

---

**项目创建时间**: 2026-03-27  
**最后更新**: 2026-03-27  
**状态**: 🚧 开发中