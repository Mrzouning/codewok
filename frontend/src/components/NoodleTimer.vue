<template>
  <div class="noodle-timer" :class="{ running: isRunning, break: isBreak }">
    <div class="timer-header">
      <span class="timer-icon">🍜</span>
      <h4>泡面计时器</h4>
      <span class="timer-mode">{{ isBreak ? '休息中' : '工作中' }}</span>
    </div>
    
    <div class="timer-display">
      <div class="time">
        {{ formattedMinutes }}:{{ formattedSeconds }}
      </div>
      <div class="time-label">
        {{ isBreak ? '休息时间' : '工作时间' }}
      </div>
    </div>
    
    <div class="timer-progress">
      <div 
        class="progress-bar" 
        :style="{ width: progress + '%' }"
      ></div>
      <div class="progress-labels">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
    
    <div class="timer-controls">
      <button 
        @click="toggleTimer" 
        class="control-btn"
        :class="{ pause: isRunning }"
      >
        {{ isRunning ? '⏸️ 暂停' : '▶️ 开始' }}
      </button>
      <button 
        @click="resetTimer" 
        class="control-btn reset"
      >
        🔄 重置
      </button>
    </div>
    
    <div class="timer-stats">
      <div class="stat">
        <span class="stat-label">今日完成</span>
        <span class="stat-value">{{ sessionsCompleted }} 轮</span>
      </div>
      <div class="stat">
        <span class="stat-label">总时间</span>
        <span class="stat-value">{{ totalWorkTime }} 分钟</span>
      </div>
    </div>
    
    <div class="timer-tips" v-if="showTip">
      <span class="tip-icon">💡</span>
      <span class="tip-text">{{ currentTip }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

// 计时器配置
const WORK_TIME = 25 * 60 // 25分钟工作
const BREAK_TIME = 5 * 60 // 5分钟休息

// 状态
const timeLeft = ref(WORK_TIME)
const isRunning = ref(false)
const isBreak = ref(false)
const sessionsCompleted = ref(0)
const totalWorkTime = ref(0)
const showTip = ref(true)

// 提示语
const tips = [
  '站起来走走，活动一下颈椎',
  '喝口水，保持水分',
  '看看窗外，放松眼睛',
  '做几个深呼吸',
  '泡面时间到！🍜'
]

const currentTip = ref(tips[0])

// 计算属性
const minutes = computed(() => Math.floor(timeLeft.value / 60))
const seconds = computed(() => timeLeft.value % 60)

const formattedMinutes = computed(() => 
  minutes.value.toString().padStart(2, '0')
)

const formattedSeconds = computed(() => 
  seconds.value.toString().padStart(2, '0')
)

const progress = computed(() => {
  const totalTime = isBreak.value ? BREAK_TIME : WORK_TIME
  return ((totalTime - timeLeft.value) / totalTime) * 100
})

// 方法
const toggleTimer = () => {
  isRunning.value = !isRunning.value
  if (isRunning.value && timeLeft.value === 0) {
    resetTimer()
  }
}

const resetTimer = () => {
  isRunning.value = false
  isBreak.value = false
  timeLeft.value = WORK_TIME
  showTip.value = true
  currentTip.value = tips[Math.floor(Math.random() * tips.length)]
}

const completeSession = () => {
  if (!isBreak.value) {
    // 完成工作时段
    sessionsCompleted.value++
    totalWorkTime.value += WORK_TIME / 60
    isBreak.value = true
    timeLeft.value = BREAK_TIME
    currentTip.value = '休息时间！泡杯茶或站起来活动一下 🍵'
  } else {
    // 完成休息时段
    isBreak.value = false
    timeLeft.value = WORK_TIME
    currentTip.value = tips[Math.floor(Math.random() * tips.length)]
  }
  
  // 播放提示音（模拟）
  if (typeof window !== 'undefined') {
    console.log('🔔 时段完成！')
  }
}

// 计时器逻辑
let timer: number | null = null

const startTimer = () => {
  if (timer) clearInterval(timer)
  
  timer = setInterval(() => {
    if (timeLeft.value > 0) {
      timeLeft.value--
      
      // 最后10秒提醒
      if (timeLeft.value <= 10 && timeLeft.value > 0) {
        console.log(`⏰ 还剩 ${timeLeft.value} 秒`)
      }
    } else {
      completeSession()
    }
  }, 1000)
}

const stopTimer = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

// 响应式控制
const watchIsRunning = () => {
  if (isRunning.value) {
    startTimer()
  } else {
    stopTimer()
  }
}

// 生命周期
onMounted(() => {
  console.log('🍜 泡面计时器已加载')
  watchIsRunning()
})

onUnmounted(() => {
  stopTimer()
  console.log('🍜 泡面计时器已卸载')
})

// 监听状态变化
watchIsRunning()
</script>

<style scoped>
.noodle-timer {
  background: linear-gradient(135deg, #2d1b00 0%, #4a2c00 100%);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  border: 2px solid #ff9800;
  transition: all 0.3s ease;
}

.noodle-timer.running {
  border-color: #4caf50;
  box-shadow: 0 0 15px rgba(76, 175, 80, 0.3);
}

.noodle-timer.break {
  background: linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%);
  border-color: #81c784;
}

.timer-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.timer-icon {
  font-size: 1.5rem;
}

.timer-header h4 {
  margin: 0;
  flex: 1;
  color: #fff;
  font-size: 1rem;
}

.timer-mode {
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 0.8rem;
  color: #ffcc80;
}

.timer-display {
  text-align: center;
  margin-bottom: 16px;
}

.time {
  font-size: 2.5rem;
  font-weight: bold;
  font-family: 'Courier New', monospace;
  color: #fff;
  text-shadow: 0 0 10px rgba(255, 152, 0, 0.5);
}

.time-label {
  color: #ffcc80;
  font-size: 0.9rem;
  margin-top: 4px;
}

.timer-progress {
  background: rgba(0, 0, 0, 0.3);
  height: 8px;
  border-radius: 4px;
  margin-bottom: 8px;
  overflow: hidden;
  position: relative;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #ff9800, #ff5722);
  border-radius: 4px;
  transition: width 1s linear;
}

.progress-labels {
  display: flex;
  justify-content: space-between;
  font-size: 0.7rem;
  color: #aaa;
  margin-top: 4px;
}

.timer-controls {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.control-btn {
  flex: 1;
  padding: 8px;
  border: none;
  border-radius: 6px;
  background: #ff9800;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;
}

.control-btn:hover {
  background: #ff5722;
  transform: translateY(-2px);
}

.control-btn.pause {
  background: #f44336;
}

.control-btn.reset {
  background: #607d8b;
}

.timer-stats {
  display: flex;
  justify-content: space-between;
  background: rgba(0, 0, 0, 0.2);
  padding: 8px;
  border-radius: 6px;
  margin-bottom: 12px;
}

.stat {
  text-align: center;
}

.stat-label {
  display: block;
  font-size: 0.8rem;
  color: #ffcc80;
}

.stat-value {
  display: block;
  font-size: 1rem;
  font-weight: bold;
  color: #fff;
}

.timer-tips {
  background: rgba(255, 193, 7, 0.1);
  border-left: 3px solid #ffc107;
  padding: 8px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.tip-icon {
  color: #ffc107;
}

.tip-text {
  color: #ffecb3;
  font-size: 0.9rem;
  flex: 1;
}
</style>