<template>
  <view class="clue-page">
    <view class="nav-bar">
      <view class="nav-back" @tap="goBack">
        <text class="back-icon">‹</text>
        <text class="back-text">返回</text>
      </view>
      <text class="nav-title">线索收集</text>
      <view class="nav-placeholder"></view>
    </view>
    <view class="placeholder">
      <text class="placeholder-text">线索库页面开发中...</text>
    </view>
  </view>
</template>

<script>
export default {
  methods: {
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
.clue-page {
  min-height: 100vh;
  background: $color-bg-deep;
}

.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 60rpx 32rpx 24rpx;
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

.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 200rpx;
}

.placeholder-text {
  font-size: $font-md;
  color: $color-text-dim;
  letter-spacing: 3rpx;
}
</style>
