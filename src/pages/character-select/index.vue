<template>
  <view class="select-page">
    <!-- 顶部标题 -->
    <view class="header" :class="{ 'show': showContent }">
      <text class="header-title">选择你的视角</text>
      <text class="header-hint">不同的视角，不同的真相</text>
    </view>

    <!-- 角色卡片区域 -->
    <view class="cards-area" :class="{ 'show': showContent }">
      <!-- 男主卡片 -->
      <view
        class="char-card"
        :class="{ 'selected': selected === 'male', 'unselected': selected && selected !== 'male' }"
        @tap="selectCharacter('male')"
      >
        <view class="card-glow male-glow"></view>
        <view class="card-content">
          <view class="avatar-wrapper male-avatar">
            <text class="avatar-icon">林</text>
          </view>
          <text class="char-name">林屿</text>
          <text class="char-role">技术部 · 实习生</text>
          <view class="char-divider"></view>
          <text class="char-desc">沉稳内敛，话少寡言</text>
          <text class="char-desc">表面冷淡，内心藏着四年的愧疚</text>
          <text class="char-quote">"当年是我没有解释清楚。"</text>
        </view>
        <!-- 展开的详细信息 -->
        <view v-if="selected === 'male'" class="card-detail">
          <view class="detail-section">
            <text class="detail-label">⌈ 高中时期 ⌋</text>
            <text class="detail-text">阳光莽撞的校篮球队主力，外向开朗，对苏晚极致细心，会偷偷给她带热可可。自尊心极强，习惯把压力藏在心里。</text>
          </view>
          <view class="detail-section">
            <text class="detail-label">⌈ 现在 ⌋</text>
            <text class="detail-text">沉稳内敛的技术部实习生，专业能力极强。面对苏晚时表面冷淡疏离，内心始终藏着愧疚与不甘。</text>
          </view>
        </view>
      </view>

      <!-- 女主卡片 -->
      <view
        class="char-card"
        :class="{ 'selected': selected === 'female', 'unselected': selected && selected !== 'female' }"
        @tap="selectCharacter('female')"
      >
        <view class="card-glow female-glow"></view>
        <view class="card-content">
          <view class="avatar-wrapper female-avatar">
            <text class="avatar-icon">苏</text>
          </view>
          <text class="char-name">苏晚</text>
          <text class="char-role">市场部 · 实习生</text>
          <view class="char-divider"></view>
          <text class="char-desc">干练大方，成熟独立</text>
          <text class="char-desc">表面专业客气，实则处处设防</text>
          <text class="char-quote">"四年了，你有什么好解释的？"</text>
        </view>
        <view v-if="selected === 'female'" class="card-detail">
          <view class="detail-section">
            <text class="detail-label">⌈ 高中时期 ⌋</text>
            <text class="detail-text">文静细腻的学霸，语文课代表。温柔内向，对林屿的喜欢直白又坚定，会偷偷去看他的每一场篮球赛。</text>
          </view>
          <view class="detail-section">
            <text class="detail-label">⌈ 现在 ⌋</text>
            <text class="detail-text">干练大方的市场部实习生，沟通能力强。心底始终藏着对当年真相的疑问，又害怕真相会推翻四年的认知。</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 确认按钮 -->
    <view class="confirm-area" :class="{ 'show': selected }">
      <view class="confirm-btn" @tap="confirmSelect">
        <text class="confirm-text">以{{ selected === 'male' ? '林屿' : '苏晚' }}的视角，开始这个故事</text>
      </view>
      <text class="confirm-hint">一周目通关后可解锁另一视角</text>
    </view>

    <!-- 返回按钮 -->
    <view class="back-btn" @tap="goBack">
      <text class="back-icon">←</text>
      <text class="back-text">返回</text>
    </view>
  </view>
</template>

<script>
import { useGameStore } from '@/stores/gameStore'

export default {
  data() {
    return {
      showContent: false,
      selected: '',
    }
  },

  onShow() {
    setTimeout(() => { this.showContent = true }, 200)
  },

  methods: {
    selectCharacter(type) {
      this.selected = type
    },

    confirmSelect() {
      if (!this.selected) return

      const store = useGameStore()
      store.startNewGame(this.selected)

      uni.redirectTo({ url: '/pages/game/index' })
    },

    goBack() {
      uni.navigateBack()
    },
  }
}
</script>

<style lang="scss" scoped>
.select-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #0a0a1a 0%, #141428 50%, #1a1030 100%);
  padding: 120rpx 48rpx 60rpx;
  position: relative;
}

.header {
  text-align: center;
  margin-bottom: 60rpx;
  opacity: 0;
  transform: translateY(20rpx);
  transition: all 0.8s ease;

  &.show {
    opacity: 1;
    transform: translateY(0);
  }
}

.header-title {
  display: block;
  font-size: 40rpx;
  color: #e8e0d8;
  letter-spacing: 6rpx;
  margin-bottom: 12rpx;
}

.header-hint {
  display: block;
  font-size: 24rpx;
  color: #6a6270;
  letter-spacing: 4rpx;
}

.cards-area {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
  opacity: 0;
  transform: translateY(30rpx);
  transition: all 0.8s ease 0.2s;

  &.show {
    opacity: 1;
    transform: translateY(0);
  }
}

.char-card {
  position: relative;
  background: rgba(255, 255, 255, 0.03);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 20rpx;
  padding: 40rpx;
  overflow: hidden;
  transition: all 0.4s ease;

  &.selected {
    border-color: rgba(212, 165, 116, 0.4);
    background: rgba(255, 255, 255, 0.06);
  }

  &.unselected {
    opacity: 0.4;
    transform: scale(0.97);
  }

  &:active {
    transform: scale(0.98);
  }
}

.card-glow {
  position: absolute;
  top: -50%;
  right: -30%;
  width: 300rpx;
  height: 300rpx;
  border-radius: 50%;
  filter: blur(80rpx);
  opacity: 0.15;
  pointer-events: none;
}

.male-glow {
  background: #7caae8;
}

.female-glow {
  background: #e8a8c8;
}

.card-content {
  position: relative;
  z-index: 1;
}

.avatar-wrapper {
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20rpx;
}

.male-avatar {
  background: linear-gradient(135deg, rgba(124, 170, 232, 0.3), rgba(124, 170, 232, 0.1));
  border: 2rpx solid rgba(124, 170, 232, 0.4);
}

.female-avatar {
  background: linear-gradient(135deg, rgba(232, 168, 200, 0.3), rgba(232, 168, 200, 0.1));
  border: 2rpx solid rgba(232, 168, 200, 0.4);
}

.avatar-icon {
  font-size: 38rpx;
  color: #e8e0d8;
  font-weight: 600;
}

.char-name {
  display: block;
  font-size: 36rpx;
  color: #e8e0d8;
  font-weight: 600;
  margin-bottom: 8rpx;
}

.char-role {
  display: block;
  font-size: 24rpx;
  color: #a89e94;
  margin-bottom: 20rpx;
}

.char-divider {
  width: 60rpx;
  height: 2rpx;
  background: linear-gradient(90deg, rgba(212, 165, 116, 0.5), transparent);
  margin-bottom: 20rpx;
}

.char-desc {
  display: block;
  font-size: 26rpx;
  color: #8a8090;
  line-height: 1.6;
}

.char-quote {
  display: block;
  font-size: 24rpx;
  color: #d4a574;
  font-style: italic;
  margin-top: 16rpx;
  line-height: 1.6;
}

.card-detail {
  margin-top: 24rpx;
  padding-top: 24rpx;
  border-top: 1rpx solid rgba(255, 255, 255, 0.06);
  animation: fadeIn 0.4s ease;
}

.detail-section {
  margin-bottom: 20rpx;

  &:last-child {
    margin-bottom: 0;
  }
}

.detail-label {
  display: block;
  font-size: 22rpx;
  color: #c48aff;
  margin-bottom: 8rpx;
  letter-spacing: 2rpx;
}

.detail-text {
  display: block;
  font-size: 24rpx;
  color: #a89e94;
  line-height: 1.8;
}

.confirm-area {
  margin-top: 48rpx;
  text-align: center;
  opacity: 0;
  transform: translateY(20rpx);
  transition: all 0.5s ease;

  &.show {
    opacity: 1;
    transform: translateY(0);
  }
}

.confirm-btn {
  padding: 32rpx 0;
  background: linear-gradient(135deg, rgba(212, 165, 116, 0.2), rgba(196, 138, 255, 0.2));
  border: 1rpx solid rgba(212, 165, 116, 0.3);
  border-radius: 16rpx;

  &:active {
    opacity: 0.8;
    transform: scale(0.98);
  }
}

.confirm-text {
  font-size: 30rpx;
  color: #e8e0d8;
  letter-spacing: 3rpx;
}

.confirm-hint {
  display: block;
  font-size: 22rpx;
  color: #6a6270;
  margin-top: 16rpx;
}

.back-btn {
  position: absolute;
  top: 60rpx;
  left: 40rpx;
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 12rpx 20rpx;
  opacity: 0.6;

  &:active {
    opacity: 1;
  }
}

.back-icon {
  font-size: 32rpx;
  color: #a89e94;
}

.back-text {
  font-size: 26rpx;
  color: #a89e94;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10rpx); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
