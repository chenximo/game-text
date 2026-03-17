<template>
  <view class="home-page">
    <!-- 背景粒子效果 -->
    <view class="bg-particles">
      <view v-for="i in 20" :key="i" class="particle" :style="getParticleStyle(i)"></view>
    </view>

    <!-- 标题区域 -->
    <view class="title-area" :class="{ 'show': showTitle }">
      <text class="subtitle">那年夏天，我们错过的</text>
      <text class="game-title">夏末未接来电</text>
      <text class="tagline">A Summer's Missed Call</text>
    </view>

    <!-- 主菜单 -->
    <view class="menu-area" :class="{ 'show': showMenu }">
      <view class="menu-btn primary-btn" @tap="handleNewGame">
        <text class="btn-text">开始新故事</text>
        <text class="btn-hint">选择视角，开启旅程</text>
      </view>

      <view v-if="hasSaveData" class="menu-btn continue-btn" @tap="handleContinue">
        <text class="btn-text">继续旅程</text>
        <text class="btn-hint">{{ saveInfo }}</text>
      </view>

      <view class="menu-btn" @tap="handleSaveLoad">
        <text class="btn-text">存档管理</text>
      </view>

      <view class="menu-btn" @tap="handleClueLibrary">
        <text class="btn-text">线索库</text>
        <text class="btn-hint" v-if="clueRate > 0">已收集 {{ clueRate }}%</text>
      </view>

      <view class="menu-btn" @tap="handleSettings">
        <text class="btn-text">设置</text>
      </view>
    </view>

    <!-- 底部信息 -->
    <view class="footer" :class="{ 'show': showMenu }">
      <text class="version">v1.0.0</text>
      <text class="copyright">© 2024 夏末未接来电</text>
    </view>

    <!-- 新游戏确认弹窗 -->
    <view v-if="showConfirm" class="modal-mask" @tap="showConfirm = false">
      <view class="modal-box" @tap.stop>
        <text class="modal-title">开始新故事</text>
        <text class="modal-desc">你已有一个未完成的存档，开始新故事将覆盖自动存档。是否继续？</text>
        <view class="modal-btns">
          <view class="modal-btn cancel" @tap="showConfirm = false">
            <text>取消</text>
          </view>
          <view class="modal-btn confirm" @tap="confirmNewGame">
            <text>确认</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { useGameStore } from '@/stores/gameStore'

export default {
  data() {
    return {
      showTitle: false,
      showMenu: false,
      showConfirm: false,
      hasSaveData: false,
      saveInfo: '',
      clueRate: 0,
    }
  },

  onShow() {
    this.checkSaveData()
    // 入场动画
    setTimeout(() => { this.showTitle = true }, 300)
    setTimeout(() => { this.showMenu = true }, 800)
  },

  methods: {
    checkSaveData() {
      const store = useGameStore()
      const info = store.getSaveSlotInfo(0) // 自动存档
      if (info) {
        this.hasSaveData = true
        const d = new Date(info.savedAt)
        this.saveInfo = `${info.chapterName} · ${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
      } else {
        this.hasSaveData = false
      }
      this.clueRate = store.clueCollectionRate
    },

    handleNewGame() {
      if (this.hasSaveData) {
        this.showConfirm = true
      } else {
        this.goToCharacterSelect()
      }
    },

    confirmNewGame() {
      this.showConfirm = false
      this.goToCharacterSelect()
    },

    goToCharacterSelect() {
      uni.navigateTo({ url: '/pages/character-select/index' })
    },

    handleContinue() {
      const store = useGameStore()
      const success = store.loadGame(0)
      if (success) {
        uni.navigateTo({ url: '/pages/game/index' })
      } else {
        uni.showToast({ title: '存档数据损坏', icon: 'none' })
      }
    },

    handleSaveLoad() {
      uni.navigateTo({ url: '/pages/save-load/index' })
    },

    handleClueLibrary() {
      uni.navigateTo({ url: '/pages/clue-library/index' })
    },

    handleSettings() {
      uni.navigateTo({ url: '/pages/settings/index' })
    },

    getParticleStyle(i) {
      const size = 4 + Math.random() * 6
      return {
        width: size + 'rpx',
        height: size + 'rpx',
        left: (Math.random() * 100) + '%',
        top: (Math.random() * 100) + '%',
        animationDelay: (Math.random() * 5) + 's',
        animationDuration: (3 + Math.random() * 4) + 's',
        opacity: 0.2 + Math.random() * 0.5,
      }
    },
  }
}
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #0a0a1a 0%, #141428 40%, #1a1030 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80rpx 60rpx;
  position: relative;
  overflow: hidden;
}

/* 背景粒子 */
.bg-particles {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  background: radial-gradient(circle, rgba(196, 138, 255, 0.6), transparent);
  border-radius: 50%;
  animation: particleFloat 5s ease-in-out infinite;
}

@keyframes particleFloat {
  0%, 100% { transform: translateY(0) scale(1); opacity: 0.3; }
  50% { transform: translateY(-30rpx) scale(1.2); opacity: 0.7; }
}

/* 标题区域 */
.title-area {
  text-align: center;
  margin-bottom: 100rpx;
  opacity: 0;
  transform: translateY(40rpx);
  transition: all 1s ease;
  z-index: 1;

  &.show {
    opacity: 1;
    transform: translateY(0);
  }
}

.subtitle {
  display: block;
  font-size: 26rpx;
  color: #a89e94;
  letter-spacing: 6rpx;
  margin-bottom: 20rpx;
}

.game-title {
  display: block;
  font-size: 64rpx;
  font-weight: 700;
  background: linear-gradient(135deg, #e8e0d8, #d4a574, #c48aff);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 8rpx;
  margin-bottom: 16rpx;
}

.tagline {
  display: block;
  font-size: 22rpx;
  color: #6a6270;
  letter-spacing: 4rpx;
}

/* 菜单区域 */
.menu-area {
  width: 100%;
  max-width: 560rpx;
  opacity: 0;
  transform: translateY(40rpx);
  transition: all 0.8s ease;
  z-index: 1;

  &.show {
    opacity: 1;
    transform: translateY(0);
  }
}

.menu-btn {
  width: 100%;
  padding: 32rpx 40rpx;
  margin-bottom: 20rpx;
  background: rgba(255, 255, 255, 0.04);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 16rpx;
  text-align: center;
  transition: all 0.3s ease;

  &:active {
    background: rgba(255, 255, 255, 0.1);
    transform: scale(0.98);
  }
}

.primary-btn {
  background: linear-gradient(135deg, rgba(212, 165, 116, 0.15), rgba(196, 138, 255, 0.15));
  border-color: rgba(212, 165, 116, 0.3);
}

.continue-btn {
  background: rgba(124, 170, 232, 0.1);
  border-color: rgba(124, 170, 232, 0.3);
}

.btn-text {
  display: block;
  font-size: 32rpx;
  color: #e8e0d8;
  letter-spacing: 4rpx;
}

.btn-hint {
  display: block;
  font-size: 22rpx;
  color: #6a6270;
  margin-top: 8rpx;
}

/* 底部 */
.footer {
  position: absolute;
  bottom: 60rpx;
  text-align: center;
  opacity: 0;
  transition: all 0.8s ease 0.3s;

  &.show {
    opacity: 1;
  }
}

.version, .copyright {
  display: block;
  font-size: 20rpx;
  color: #4a4258;
}

/* 弹窗 */
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal-box {
  width: 560rpx;
  background: #1a1a35;
  border: 1rpx solid rgba(255, 255, 255, 0.1);
  border-radius: 20rpx;
  padding: 48rpx 40rpx;
}

.modal-title {
  display: block;
  font-size: 34rpx;
  color: #e8e0d8;
  text-align: center;
  margin-bottom: 24rpx;
}

.modal-desc {
  display: block;
  font-size: 26rpx;
  color: #a89e94;
  text-align: center;
  line-height: 1.8;
  margin-bottom: 40rpx;
}

.modal-btns {
  display: flex;
  gap: 20rpx;
}

.modal-btn {
  flex: 1;
  padding: 24rpx 0;
  border-radius: 12rpx;
  text-align: center;

  text {
    font-size: 28rpx;
  }

  &.cancel {
    background: rgba(255, 255, 255, 0.06);
    text { color: #a89e94; }
  }

  &.confirm {
    background: linear-gradient(135deg, rgba(212, 165, 116, 0.3), rgba(196, 138, 255, 0.3));
    text { color: #e8e0d8; }
  }

  &:active {
    opacity: 0.8;
    transform: scale(0.98);
  }
}
</style>
