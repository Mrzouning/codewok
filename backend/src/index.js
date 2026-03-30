const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');
require('dotenv').config();

// 创建 Express 应用
const app = express();
const server = http.createServer(app);

// 创建 Socket.io 服务器
const io = new Server(server, {
  cors: {
    origin: process.env.NODE_ENV === 'production' 
      ? process.env.FRONTEND_URL 
      : 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

// 中间件
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 请求日志中间件
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// 健康检查端点
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'codewok-backend',
    version: '0.1.0',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage()
  });
});

// API 信息端点
app.get('/api', (req, res) => {
  res.json({
    name: 'CodeWok API',
    description: '锅边代码协作平台后端服务',
    version: '0.1.0',
    endpoints: {
      auth: '/api/auth',
      projects: '/api/projects',
      files: '/api/files',
      users: '/api/users'
    },
    socket: {
      events: ['connect', 'disconnect', 'code-update', 'chat-message', 'user-join', 'user-leave']
    }
  });
});

// 模拟数据端点（开发用）
app.get('/api/projects', (req, res) => {
  res.json({
    projects: [
      {
        id: 1,
        name: '个人博客',
        description: '使用 Vue 3 构建的个人博客系统',
        type: 'vue',
        members: 1,
        createdAt: '2026-03-27T10:00:00Z',
        updatedAt: '2026-03-27T10:30:00Z'
      },
      {
        id: 2,
        name: '电商后台',
        description: '全栈电商管理系统',
        type: 'react',
        members: 3,
        createdAt: '2026-03-26T14:00:00Z',
        updatedAt: '2026-03-27T09:45:00Z'
      },
      {
        id: 3,
        name: '移动端App',
        description: 'Flutter 跨平台应用',
        type: 'flutter',
        members: 2,
        createdAt: '2026-03-25T11:00:00Z',
        updatedAt: '2026-03-27T08:20:00Z'
      }
    ]
  });
});

// Socket.io 连接处理
io.on('connection', (socket) => {
  console.log(`🦞 用户连接: ${socket.id}`);
  
  // 用户加入房间
  socket.on('join-project', (projectId) => {
    socket.join(`project:${projectId}`);
    console.log(`用户 ${socket.id} 加入项目 ${projectId}`);
    
    // 通知其他用户
    socket.to(`project:${projectId}`).emit('user-joined', {
      userId: socket.id,
      timestamp: new Date().toISOString()
    });
  });
  
  // 代码更新
  socket.on('code-update', (data) => {
    const { projectId, fileId, changes, userId } = data;
    
    // 广播给同一项目的其他用户
    socket.to(`project:${projectId}`).emit('code-updated', {
      fileId,
      changes,
      userId: socket.id,
      timestamp: new Date().toISOString()
    });
    
    console.log(`代码更新: 项目 ${projectId}, 文件 ${fileId}, 用户 ${userId}`);
  });
  
  // 聊天消息
  socket.on('chat-message', (data) => {
    const { projectId, message, type } = data;
    
    // 广播给同一项目的所有用户
    io.to(`project:${projectId}`).emit('new-message', {
      userId: socket.id,
      message,
      type,
      timestamp: new Date().toISOString()
    });
    
    console.log(`聊天消息: 项目 ${projectId}, 用户 ${socket.id}`);
  });
  
  // 用户离开
  socket.on('leave-project', (projectId) => {
    socket.leave(`project:${projectId}`);
    socket.to(`project:${projectId}`).emit('user-left', {
      userId: socket.id,
      timestamp: new Date().toISOString()
    });
  });
  
  // 断开连接
  socket.on('disconnect', () => {
    console.log(`用户断开连接: ${socket.id}`);
  });
  
  // 错误处理
  socket.on('error', (error) => {
    console.error(`Socket 错误 (${socket.id}):`, error);
  });
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `无法找到 ${req.method} ${req.url}`,
    timestamp: new Date().toISOString()
  });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);
  
  res.status(err.status || 500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : '服务器内部错误',
    timestamp: new Date().toISOString()
  });
});

// 数据库连接
const connectDB = async () => {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('✅ MongoDB 连接成功');
    } else {
      console.log('⚠️  未配置 MongoDB URI，使用内存模式');
    }
  } catch (error) {
    console.error('❌ MongoDB 连接失败:', error.message);
  }
};

// 启动服务器
const startServer = async () => {
  const PORT = process.env.PORT || 3000;
  
  try {
    // 连接数据库
    await connectDB();
    
    // 启动服务器
    server.listen(PORT, () => {
      console.log(`
🦞 CodeWok 后端服务器启动成功！
      
📊 服务器信息：
  环境: ${process.env.NODE_ENV || 'development'}
  地址: http://localhost:${PORT}
  WebSocket: ws://localhost:${PORT}
  健康检查: http://localhost:${PORT}/health
  API 文档: http://localhost:${PORT}/api
      
🔧 技术栈：
  - Express.js
  - Socket.io (实时通信)
  - MongoDB (数据库)
  - Node.js ${process.version}
      
🚀 准备就绪，开始你的锅边编程之旅！
      `);
    });
  } catch (error) {
    console.error('❌ 服务器启动失败:', error);
    process.exit(1);
  }
};

// 优雅关闭
process.on('SIGTERM', () => {
  console.log('收到 SIGTERM 信号，正在关闭服务器...');
  server.close(() => {
    console.log('服务器已关闭');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('收到 SIGINT 信号，正在关闭服务器...');
  server.close(() => {
    console.log('服务器已关闭');
    process.exit(0);
  });
});

// 启动服务器
if (require.main === module) {
  startServer();
}

module.exports = { app, server, io };