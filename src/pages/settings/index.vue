<template>
  <view class="settings-page">
    <!-- 自定义导航栏 -->
    <view class="nav-bar">
      <view class="nav-back" @tap="goBack">
        <text class="back-icon">‹</text>
        <text class="back-text">返回</text>
      </view>
      <text class="nav-title">设置</text>
      <view class="nav-placeholder"></view>
    </view>

    <!-- 设置内容区 -->
    <scroll-view scroll-y class="settings-content">

      <!-- ======== 音频设置 ======== -->
      <view class="section">
        <view class="section-header">
          <text class="section-icon">♫</text>
          <text class="section-title">音频设置</text>
        </view>

        <!-- 背景音乐音量 -->
        <view class="setting-item">
          <view class="item-row">
            <text class="item-label">背景音乐</text>
            <text class="item-value">{{ bgmVolume }}</text>
          </view>
          <view class="slider-row">
            <text class="slider-icon">🔈</text>
            <slider
              class="custom-slider"
              :value="bgmVolume"
              :min="0"
              :max="100"
              :step="5"
              :block-size="14"
              activeColor="#d4a574"
              backgroundColor="rgba(255,255,255,0.08)"
              block-color="#e8e0d8"
              @change="onBgmVolumeChange"
            />
            <text class="slider-icon">🔊</text>
          </view>
        </view>

        <!-- 音效开关 -->
        <view class="setting-item" @tap="toggleSfx">
          <view class="item-row clickable">
            <text class="item-label">游戏音效</text>
            <view class="toggle-switch" :class="{ active: sfxEnabled }">
              <view class="toggle-thumb"></view>
            </view>
          </view>
          <text class="item-hint">点击交互、场景切换等音效反馈</text>
        </view>

        <!-- 静音模式 -->
        <view class="setting-item" @tap="toggleMute">
          <view class="item-row clickable">
            <text class="item-label">静音模式</text>
            <view class="toggle-switch" :class="{ active: isMuted }">
              <view class="toggle-thumb"></view>
            </view>
          </view>
          <text class="item-hint">关闭所有音频输出</text>
        </view>
      </view>

      <!-- ======== 播放设置 ======== -->
      <view class="section">
        <view class="section-header">
          <text class="section-icon">✎</text>
          <text class="section-title">播放设置</text>
        </view>

        <!-- 文字播放速度 -->
        <view class="setting-item">
          <view class="item-row">
            <text class="item-label">文字播放速度</text>
            <text class="item-value-text">{{ speedLabel }}</text>
          </view>
          <view class="speed-selector">
            <view
              v-for="opt in speedOptions"
              :key="opt.value"
              class="speed-btn"
              :class="{ active: textSpeed === opt.value }"
              @tap="setTextSpeed(opt.value)"
            >
              <text class="speed-text">{{ opt.label }}</text>
              <text class="speed-desc">{{ opt.desc }}</text>
            </view>
          </view>
        </view>

        <!-- 自动播放 -->
        <view class="setting-item" @tap="toggleAutoPlay">
          <view class="item-row clickable">
            <text class="item-label">自动播放对话</text>
            <view class="toggle-switch" :class="{ active: autoPlay }">
              <view class="toggle-thumb"></view>
            </view>
          </view>
          <text class="item-hint">对话文字显示完毕后自动推进到下一段</text>
        </view>

        <!-- 二周目快进 -->
        <view class="setting-item" :class="{ disabled: !hasCompletedFirstRun }" @tap="toggleSkip">
          <view class="item-row clickable">
            <view class="item-label-group">
              <text class="item-label">剧情快进</text>
              <view v-if="!hasCompletedFirstRun" class="lock-badge">
                <text class="lock-text">二周目解锁</text>
              </view>
            </view>
            <view class="toggle-switch" :class="{ active: skipEnabled, locked: !hasCompletedFirstRun }">
              <view class="toggle-thumb"></view>
            </view>
          </view>
          <text class="item-hint">跳过已阅读过的对话内容</text>
        </view>
      </view>

      <!-- ======== 缓存管理 ======== -->
      <view class="section">
        <view class="section-header">
          <text class="section-icon">⚙</text>
          <text class="section-title">数据管理</text>
        </view>

        <!-- 清除全部存档 -->
        <view class="setting-item" @tap="confirmClearSaves">
          <view class="item-row clickable danger-item">
            <text class="item-label danger-label">清除全部存档</text>
            <text class="item-arrow">›</text>
          </view>
          <text class="item-hint">删除所有游戏存档（含自动存档），此操作不可恢复</text>
        </view>

        <!-- 清除解锁内容 -->
        <view class="setting-item" @tap="confirmClearProgress">
          <view class="item-row clickable danger-item">
            <text class="item-label danger-label">清除解锁内容</text>
            <text class="item-arrow">›</text>
          </view>
          <text class="item-hint">重置已收集的线索、回忆碎片和已解锁结局</text>
        </view>
      </view>

      <!-- ======== 关于 ======== -->
      <view class="section about-section">
        <view class="section-header">
          <text class="section-icon">✦</text>
          <text class="section-title">关于游戏</text>
        </view>

        <view class="about-content">
          <view class="about-title-group">
            <text class="about-game-name">夏末未接来电</text>
            <text class="about-subtitle">A Missed Call in Late Summer</text>
          </view>

          <view class="about-divider"></view>

          <view class="about-info">
            <view class="info-row">
              <text class="info-label">版本</text>
              <text class="info-value">v1.0.0</text>
            </view>
            <view class="info-row">
              <text class="info-label">类型</text>
              <text class="info-value">文字点击式互动情感模拟</text>
            </view>
            <view class="info-row">
              <text class="info-label">引擎</text>
              <text class="info-value">UniApp + Vue 3</text>
            </view>
          </view>

          <view class="about-divider"></view>

          <view class="about-desc">
            <text class="desc-text">
              一段关于重逢、误解与和解的故事。\n在职场的交集中，两条曾经平行的人生轨迹再次交汇。\n每一个选择，都将改变这个夏天的结局。
            </text>
          </view>

          <view class="about-divider"></view>

          <view class="about-credits">
            <text class="credits-title">制作信息</text>
            <text class="credits-item">策划 & 剧本：创作团队</text>
            <text class="credits-item">程序开发：技术团队</text>
            <text class="credits-item">UI 设计：设计团队</text>
          </view>

          <view class="about-footer">
            <text class="copyright-text">© 2026 夏末未接来电 制作组</text>
            <text class="copyright-text">保留所有权利</text>
          </view>
        </view>
      </view>

      <!-- 底部留白 -->
      <view class="bottom-spacer"></view>
    </scroll-view>

    <!-- 确认弹窗 -->
    <view v-if="showModal" class="modal-mask" @tap="closeModal">
      <view class="modal-box" @tap.stop>
        <text class="modal-title">{{ modalTitle }}</text>
        <text class="modal-desc">{{ modalDesc }}</text>
        <view class="modal-btns">
          <view class="modal-btn cancel" @tap="closeModal">
            <text>取消</text>
          </view>
          <view class="modal-btn confirm danger" @tap="confirmAction">
            <text>{{ modalConfirmText }}</text>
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
      // 音频设置
      bgmVolume: 80,
      sfxEnabled: true,
      isMuted: false,

      // 播放设置
      textSpeed: 'normal',
      autoPlay: false,
      skipEnabled: false,

      // 二周目状态
      hasCompletedFirstRun: false,

      // 速度选项
      speedOptions: [
        { value: 'slow', label: '慢速', desc: '80ms/字' },
        { value: 'normal', label: '正常', desc: '50ms/字' },
        { value: 'fast', label: '快速', desc: '20ms/字' },
      ],

      // 弹窗状态
      showModal: false,
      modalTitle: '',
      modalDesc: '',
      modalConfirmText: '确认',
      pendingAction: null,
    }
  },

  computed: {
    speedLabel() {
      const map = { slow: '慢速', normal: '正常', fast: '快速' }
      return map[this.textSpeed] || '正常'
    },
  },

  onLoad() {
    this.loadSettings()
  },

  onShow() {
    this.loadSettings()
  },

  methods: {
    // ====== 初始化 ======

    loadSettings() {
      const store = useGameStore()
      // 从store同步设置
      this.bgmVolume = store.settings.bgmVolume
      this.sfxEnabled = store.settings.sfxEnabled
      this.textSpeed = store.settings.textSpeed
      this.autoPlay = store.settings.autoPlay
      this.skipEnabled = store.settings.skipEnabled
      this.hasCompletedFirstRun = store.hasCompletedFirstRun

      // 从本地存储加载扩展设置
      try {
        const extra = uni.getStorageSync('game_settings_extra')
        if (extra) {
          const parsed = JSON.parse(extra)
          this.isMuted = parsed.isMuted || false
        }
      } catch (e) {
        // 忽略解析错误
      }
    },

    // ====== 持久化 ======

    saveToStore() {
      const store = useGameStore()
      store.settings.bgmVolume = this.bgmVolume
      store.settings.sfxEnabled = this.sfxEnabled
      store.settings.textSpeed = this.textSpeed
      store.settings.autoPlay = this.autoPlay
      store.settings.skipEnabled = this.skipEnabled

      // 持久化到本地存储
      try {
        uni.setStorageSync('game_settings', JSON.stringify(store.settings))
        uni.setStorageSync('game_settings_extra', JSON.stringify({
          isMuted: this.isMuted,
        }))
      } catch (e) {
        console.error('设置保存失败:', e)
      }
    },

    // ====== 音频设置 ======

    onBgmVolumeChange(e) {
      this.bgmVolume = e.detail.value
      if (this.bgmVolume > 0) {
        this.isMuted = false
      }
      this.saveToStore()
    },

    toggleSfx() {
      this.sfxEnabled = !this.sfxEnabled
      this.saveToStore()
    },

    toggleMute() {
      this.isMuted = !this.isMuted
      if (this.isMuted) {
        // 静音时不改变音量值，只标记静音状态
      }
      this.saveToStore()
    },

    // ====== 播放设置 ======

    setTextSpeed(speed) {
      this.textSpeed = speed
      this.saveToStore()
    },

    toggleAutoPlay() {
      this.autoPlay = !this.autoPlay
      this.saveToStore()
    },

    toggleSkip() {
      if (!this.hasCompletedFirstRun) {
        uni.showToast({ title: '完成一周目后解锁', icon: 'none' })
        return
      }
      this.skipEnabled = !this.skipEnabled
      this.saveToStore()
    },

    // ====== 缓存管理 ======

    confirmClearSaves() {
      this.openModal(
        '清除全部存档',
        '此操作将删除所有存档数据（包括自动存档和手动存档），删除后将无法恢复。\n\n确定要继续吗？',
        '确认清除',
        () => this.executeClearSaves()
      )
    },

    executeClearSaves() {
      const store = useGameStore()
      let success = true
      for (let i = 0; i <= 3; i++) {
        if (!store.deleteSave(i)) {
          success = false
        }
      }
      if (success) {
        uni.showToast({ title: '存档已清除', icon: 'success' })
      } else {
        uni.showToast({ title: '部分存档清除失败', icon: 'none' })
      }
    },

    confirmClearProgress() {
      this.openModal(
        '清除解锁内容',
        '此操作将重置以下数据：\n· 已收集的线索\n· 已解锁的回忆碎片\n· 已解锁的结局\n\n游戏存档不受影响，但解锁进度将归零。\n确定要继续吗？',
        '确认重置',
        () => this.executeClearProgress()
      )
    },

    executeClearProgress() {
      const store = useGameStore()
      store.collectedClues = []
      store.unlockedMemories = []
      store.unlockedEndings = []

      // 持久化清除
      try {
        uni.removeStorageSync('game_unlocked_clues')
        uni.removeStorageSync('game_unlocked_memories')
        uni.removeStorageSync('game_unlocked_endings')
      } catch (e) {
        // 忽略
      }

      uni.showToast({ title: '解锁内容已重置', icon: 'success' })
    },

    // ====== 弹窗控制 ======

    openModal(title, desc, confirmText, action) {
      this.modalTitle = title
      this.modalDesc = desc
      this.modalConfirmText = confirmText
      this.pendingAction = action
      this.showModal = true
    },

    closeModal() {
      this.showModal = false
      this.pendingAction = null
    },

    confirmAction() {
      if (this.pendingAction) {
        this.pendingAction()
      }
      this.closeModal()
    },

    // ====== 导航 ======

    goBack() {
      uni.navigateBack({
        fail: () => {
          uni.reLaunch({ url: '/pages/home/index' })
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.settings-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #0a0a1a 0%, #10102a 50%, #0d0d20 100%);
  display: flex;
  flex-direction: column;
}

/* ====== 导航栏 ====== */
.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 60rpx 32rpx 24rpx;
  background: linear-gradient(180deg, rgba(10, 10, 26, 0.95), transparent);
  position: sticky;
  top: 0;
  z-index: 10;
}

.nav-back {
  display: flex;
  align-items: center;
  gap: 4rpx;
  padding: 12rpx 16rpx;
  min-width: 120rpx;
}

.back-icon {
  font-size: 40rpx;
  color: $color-accent-gold;
  font-weight: 300;
}

.back-text {
  font-size: $font-sm;
  color: $color-text-secondary;
  letter-spacing: 2rpx;
}

.nav-title {
  font-size: $font-lg;
  color: $color-text-primary;
  letter-spacing: 6rpx;
  font-weight: 300;
}

.nav-placeholder {
  min-width: 120rpx;
}

/* ====== 内容区 ====== */
.settings-content {
  flex: 1;
  padding: 0 32rpx;
}

/* ====== 设置分区 ====== */
.section {
  margin-bottom: 36rpx;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 14rpx;
  padding: 20rpx 0 16rpx;
  margin-bottom: 8rpx;
}

.section-icon {
  font-size: $font-md;
  color: $color-accent-gold;
  opacity: 0.7;
}

.section-title {
  font-size: $font-md;
  color: $color-accent-gold;
  letter-spacing: 4rpx;
  font-weight: 400;
}

/* ====== 设置项 ====== */
.setting-item {
  background: $color-bg-card;
  border: 1rpx solid rgba(255, 255, 255, 0.05);
  border-radius: 16rpx;
  padding: 28rpx 32rpx;
  margin-bottom: 16rpx;
  transition: all 0.3s ease;

  &.disabled {
    opacity: 0.5;
  }

  &:active {
    transform: scale(0.99);
  }
}

.item-row {
  display: flex;
  align-items: center;
  justify-content: space-between;

  &.clickable {
    cursor: pointer;
  }
}

.item-label {
  font-size: $font-md;
  color: $color-text-primary;
  letter-spacing: 2rpx;
}

.item-label-group {
  display: flex;
  align-items: center;
  gap: 14rpx;
}

.lock-badge {
  padding: 3rpx 14rpx;
  border-radius: 6rpx;
  background: rgba(196, 138, 255, 0.12);
  border: 1rpx solid rgba(196, 138, 255, 0.25);
}

.lock-text {
  font-size: 20rpx;
  color: $color-accent-memory;
  letter-spacing: 1rpx;
}

.item-value {
  font-size: $font-md;
  color: $color-accent-gold;
  font-weight: 500;
  min-width: 56rpx;
  text-align: right;
}

.item-value-text {
  font-size: $font-sm;
  color: $color-text-secondary;
  letter-spacing: 2rpx;
}

.item-hint {
  display: block;
  font-size: $font-xs;
  color: $color-text-dim;
  letter-spacing: 1rpx;
  margin-top: 12rpx;
  line-height: 1.5;
}

.item-arrow {
  font-size: 36rpx;
  color: $color-text-dim;
  font-weight: 300;
}

/* ====== 音量滑块 ====== */
.slider-row {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-top: 20rpx;
  padding: 0 4rpx;
}

.slider-icon {
  font-size: 24rpx;
  color: $color-text-dim;
}

.custom-slider {
  flex: 1;
}

/* ====== 开关 ====== */
.toggle-switch {
  width: 88rpx;
  height: 44rpx;
  border-radius: 22rpx;
  background: rgba(255, 255, 255, 0.08);
  border: 1rpx solid rgba(255, 255, 255, 0.1);
  position: relative;
  transition: all 0.35s ease;
  flex-shrink: 0;

  &.active {
    background: rgba(212, 165, 116, 0.2);
    border-color: rgba(212, 165, 116, 0.4);

    .toggle-thumb {
      transform: translateX(44rpx);
      background: $color-accent-gold;
      box-shadow: 0 0 12rpx rgba(212, 165, 116, 0.4);
    }
  }

  &.locked {
    background: rgba(255, 255, 255, 0.04);
    border-color: rgba(255, 255, 255, 0.06);

    .toggle-thumb {
      background: rgba(255, 255, 255, 0.15);
    }
  }
}

.toggle-thumb {
  position: absolute;
  top: 4rpx;
  left: 4rpx;
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: $color-text-dim;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

/* ====== 速度选择器 ====== */
.speed-selector {
  display: flex;
  gap: 16rpx;
  margin-top: 20rpx;
}

.speed-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6rpx;
  padding: 20rpx 0;
  border-radius: 14rpx;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.06);
  transition: all 0.3s ease;

  &.active {
    background: rgba(212, 165, 116, 0.12);
    border-color: rgba(212, 165, 116, 0.3);

    .speed-text {
      color: $color-accent-gold;
    }

    .speed-desc {
      color: $color-text-secondary;
    }
  }

  &:active {
    transform: scale(0.96);
  }
}

.speed-text {
  font-size: $font-md;
  color: $color-text-secondary;
  letter-spacing: 3rpx;
  transition: color 0.3s ease;
}

.speed-desc {
  font-size: 20rpx;
  color: $color-text-dim;
  letter-spacing: 1rpx;
  transition: color 0.3s ease;
}

/* ====== 危险操作 ====== */
.danger-item {
  .item-arrow {
    color: $color-down;
    opacity: 0.6;
  }
}

.danger-label {
  color: $color-down !important;
}

/* ====== 关于区域 ====== */
.about-section {
  margin-bottom: 0;
}

.about-content {
  background: $color-bg-card;
  border: 1rpx solid rgba(255, 255, 255, 0.05);
  border-radius: 16rpx;
  padding: 40rpx 36rpx;
}

.about-title-group {
  text-align: center;
  margin-bottom: 8rpx;
}

.about-game-name {
  display: block;
  font-size: $font-xl;
  color: $color-text-primary;
  letter-spacing: 8rpx;
  font-weight: 300;
  margin-bottom: 10rpx;
}

.about-subtitle {
  display: block;
  font-size: $font-xs;
  color: $color-text-dim;
  letter-spacing: 2rpx;
  font-style: italic;
}

.about-divider {
  height: 1rpx;
  background: linear-gradient(90deg, transparent, rgba(212, 165, 116, 0.2), transparent);
  margin: 28rpx 0;
}

.about-info {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-label {
  font-size: $font-sm;
  color: $color-text-dim;
  letter-spacing: 3rpx;
}

.info-value {
  font-size: $font-sm;
  color: $color-text-secondary;
  letter-spacing: 1rpx;
}

.about-desc {
  text-align: center;
}

.desc-text {
  font-size: $font-sm;
  color: $color-text-secondary;
  line-height: 2.2;
  letter-spacing: 2rpx;
  white-space: pre-line;
}

.about-credits {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12rpx;
}

.credits-title {
  font-size: $font-sm;
  color: $color-text-secondary;
  letter-spacing: 4rpx;
  margin-bottom: 4rpx;
}

.credits-item {
  font-size: $font-xs;
  color: $color-text-dim;
  letter-spacing: 2rpx;
}

.about-footer {
  text-align: center;
  margin-top: 32rpx;
  padding-top: 24rpx;
  border-top: 1rpx solid rgba(255, 255, 255, 0.04);
}

.copyright-text {
  display: block;
  font-size: 20rpx;
  color: $color-text-dim;
  letter-spacing: 2rpx;
  opacity: 0.6;
  line-height: 1.8;
}

/* ====== 底部留白 ====== */
.bottom-spacer {
  height: 80rpx;
}

/* ====== 确认弹窗 ====== */
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  animation: fadeIn 0.3s ease;
}

.modal-box {
  width: 580rpx;
  background: $color-bg-dialog;
  border: 1rpx solid rgba(255, 255, 255, 0.1);
  border-radius: 24rpx;
  padding: 48rpx 40rpx;
  animation: slideUp 0.3s ease;
}

.modal-title {
  display: block;
  font-size: $font-lg;
  color: $color-text-primary;
  text-align: center;
  letter-spacing: 4rpx;
  margin-bottom: 24rpx;
}

.modal-desc {
  display: block;
  font-size: $font-sm;
  color: $color-text-secondary;
  text-align: center;
  line-height: 1.9;
  margin-bottom: 40rpx;
  white-space: pre-line;
}

.modal-btns {
  display: flex;
  gap: 20rpx;
}

.modal-btn {
  flex: 1;
  padding: 26rpx 0;
  border-radius: 14rpx;
  text-align: center;
  transition: all 0.2s ease;

  text {
    font-size: $font-md;
    letter-spacing: 3rpx;
  }

  &.cancel {
    background: rgba(255, 255, 255, 0.06);
    border: 1rpx solid rgba(255, 255, 255, 0.08);

    text {
      color: $color-text-secondary;
    }
  }

  &.confirm.danger {
    background: linear-gradient(135deg, rgba(200, 138, 138, 0.25), rgba(200, 100, 100, 0.15));
    border: 1rpx solid rgba(200, 138, 138, 0.35);

    text {
      color: $color-down;
    }
  }

  &:active {
    opacity: 0.8;
    transform: scale(0.97);
  }
}

/* ====== 动画 ====== */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { transform: translateY(40rpx); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
</style>
