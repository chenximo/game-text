<template>
  <view class="save-load-page">
    <!-- 自定义导航栏 -->
    <view class="nav-bar">
      <view class="nav-back" @tap="goBack">
        <text class="back-icon">‹</text>
        <text class="back-text">返回</text>
      </view>
      <text class="nav-title">{{ pageTitle }}</text>
      <view class="nav-placeholder"></view>
    </view>

    <!-- 模式切换（仅从首页进入时显示） -->
    <view v-if="!fixedMode" class="mode-tabs">
      <view
        class="tab-item"
        :class="{ active: currentMode === 'save' }"
        @tap="switchMode('save')"
      >
        <text class="tab-text">保存存档</text>
      </view>
      <view
        class="tab-item"
        :class="{ active: currentMode === 'load' }"
        @tap="switchMode('load')"
      >
        <text class="tab-text">读取存档</text>
      </view>
    </view>

    <!-- 存档列表 -->
    <view class="save-list">
      <!-- 自动存档位 slot 0 -->
      <view class="save-slot auto-slot" @tap="handleSlotTap(0)">
        <view class="slot-header">
          <view class="slot-badge auto">
            <text class="badge-text">自动</text>
          </view>
          <text class="slot-label">自动存档</text>
        </view>
        <view v-if="slots[0]" class="slot-content">
          <view class="slot-info-row">
            <text class="slot-chapter">{{ slots[0].chapterName }}</text>
          </view>
          <view class="slot-meta-row">
            <view class="perspective-tag" :class="slots[0].perspective">
              <text class="perspective-text">{{ slots[0].perspective === 'male' ? '林屿视角' : '苏晚视角' }}</text>
            </view>
            <text class="slot-time">{{ formatTime(slots[0].savedAt) }}</text>
          </view>
          <view class="slot-values-row">
            <view class="value-item favor">
              <text class="value-icon">♡</text>
              <view class="value-bar-bg">
                <view class="value-bar-fill" :style="{ width: slots[0].favorability + '%' }"></view>
              </view>
              <text class="value-num">{{ slots[0].favorability }}</text>
            </view>
            <view class="value-item knot">
              <text class="value-icon">✦</text>
              <view class="value-bar-bg">
                <view class="value-bar-fill" :style="{ width: slots[0].heartKnot + '%' }"></view>
              </view>
              <text class="value-num">{{ slots[0].heartKnot }}</text>
            </view>
          </view>
        </view>
        <view v-else class="slot-empty">
          <text class="empty-text">暂无自动存档</text>
        </view>
        <!-- 自动存档只允许读取，显示操作提示 -->
        <view v-if="slots[0]" class="slot-action-hint">
          <text class="action-hint-text">{{ currentMode === 'load' ? '点击读取' : '自动存档不可手动覆盖' }}</text>
        </view>
      </view>

      <!-- 手动存档位 slot 1-3 -->
      <view
        v-for="i in 3"
        :key="i"
        class="save-slot manual-slot"
        @tap="handleSlotTap(i)"
        @longpress="handleLongPress(i)"
      >
        <view class="slot-header">
          <view class="slot-badge manual">
            <text class="badge-text">{{ i }}</text>
          </view>
          <text class="slot-label">存档 {{ i }}</text>
          <!-- 删除按钮 -->
          <view
            v-if="slots[i]"
            class="slot-delete-btn"
            @tap.stop="handleDelete(i)"
          >
            <text class="delete-icon">✕</text>
          </view>
        </view>

        <view v-if="slots[i]" class="slot-content">
          <view class="slot-info-row">
            <text class="slot-chapter">{{ slots[i].chapterName }}</text>
          </view>
          <view class="slot-meta-row">
            <view class="perspective-tag" :class="slots[i].perspective">
              <text class="perspective-text">{{ slots[i].perspective === 'male' ? '林屿视角' : '苏晚视角' }}</text>
            </view>
            <text class="slot-time">{{ formatTime(slots[i].savedAt) }}</text>
          </view>
          <view class="slot-values-row">
            <view class="value-item favor">
              <text class="value-icon">♡</text>
              <view class="value-bar-bg">
                <view class="value-bar-fill" :style="{ width: slots[i].favorability + '%' }"></view>
              </view>
              <text class="value-num">{{ slots[i].favorability }}</text>
            </view>
            <view class="value-item knot">
              <text class="value-icon">✦</text>
              <view class="value-bar-bg">
                <view class="value-bar-fill" :style="{ width: slots[i].heartKnot + '%' }"></view>
              </view>
              <text class="value-num">{{ slots[i].heartKnot }}</text>
            </view>
          </view>
        </view>
        <view v-else class="slot-empty">
          <text class="empty-icon">◇</text>
          <text class="empty-text">{{ currentMode === 'save' ? '点击保存至此位置' : '空存档位' }}</text>
        </view>
      </view>
    </view>

    <!-- 底部提示 -->
    <view class="bottom-hint">
      <text class="hint-text" v-if="currentMode === 'save'">选择一个存档位保存当前进度</text>
      <text class="hint-text" v-else-if="currentMode === 'load'">选择一个存档继续你的旅程</text>
      <text class="hint-text" v-else>管理你的存档数据</text>
    </view>

    <!-- 确认弹窗 -->
    <view v-if="showModal" class="modal-mask" @tap="closeModal">
      <view class="modal-box" @tap.stop>
        <text class="modal-title">{{ modalTitle }}</text>
        <text class="modal-desc">{{ modalDesc }}</text>
        <view class="modal-btns">
          <view class="modal-btn cancel" @tap="closeModal">
            <text>取消</text>
          </view>
          <view class="modal-btn confirm" :class="modalType" @tap="confirmAction">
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
      currentMode: 'load',    // 'save' | 'load'
      fixedMode: false,        // 是否由game页面指定了固定模式
      slots: {},               // 存档位数据 { 0: info, 1: info, ... }

      // 弹窗状态
      showModal: false,
      modalTitle: '',
      modalDesc: '',
      modalConfirmText: '确认',
      modalType: '',           // 'danger' | ''
      pendingAction: null,     // 待执行的操作函数
    }
  },

  computed: {
    pageTitle() {
      if (this.fixedMode) {
        return this.currentMode === 'save' ? '保存存档' : '读取存档'
      }
      return '存档管理'
    },
  },

  onLoad(options) {
    if (options.mode) {
      this.currentMode = options.mode
      this.fixedMode = true
    }
    this.refreshSlots()
  },

  onShow() {
    this.refreshSlots()
  },

  methods: {
    // ====== 数据加载 ======

    refreshSlots() {
      const store = useGameStore()
      const data = {}
      for (let i = 0; i <= 3; i++) {
        data[i] = store.getSaveSlotInfo(i)
      }
      this.slots = data
    },

    // ====== 交互处理 ======

    handleSlotTap(slotIndex) {
      if (this.currentMode === 'save') {
        this.handleSave(slotIndex)
      } else {
        this.handleLoad(slotIndex)
      }
    },

    handleSave(slotIndex) {
      // 自动存档位不允许手动保存
      if (slotIndex === 0) {
        uni.showToast({ title: '自动存档不可手动覆盖', icon: 'none' })
        return
      }

      // 检查是否从游戏页面进入（即有活跃游戏状态）
      const store = useGameStore()
      if (!store.perspective || !store.currentNodeId) {
        uni.showToast({ title: '没有可保存的游戏进度', icon: 'none' })
        return
      }

      // 如果存档位已有数据，弹出覆盖确认
      if (this.slots[slotIndex]) {
        this.openModal(
          '覆盖存档',
          `存档位 ${slotIndex} 已有数据（${this.slots[slotIndex].chapterName}），覆盖后将无法恢复。确认覆盖吗？`,
          '覆盖保存',
          '',
          () => this.executeSave(slotIndex)
        )
      } else {
        this.executeSave(slotIndex)
      }
    },

    executeSave(slotIndex) {
      const store = useGameStore()
      const success = store.saveGame(slotIndex)
      if (success) {
        uni.showToast({ title: '保存成功', icon: 'success' })
        this.refreshSlots()
      } else {
        uni.showToast({ title: '保存失败', icon: 'none' })
      }
    },

    handleLoad(slotIndex) {
      const slotData = this.slots[slotIndex]
      if (!slotData) {
        if (slotIndex === 0) {
          uni.showToast({ title: '暂无自动存档', icon: 'none' })
        } else {
          uni.showToast({ title: '此存档位为空', icon: 'none' })
        }
        return
      }

      this.openModal(
        '读取存档',
        `确定读取此存档吗？\n${slotData.chapterName}\n当前未保存的游戏进度将丢失。`,
        '确认读取',
        '',
        () => this.executeLoad(slotIndex)
      )
    },

    executeLoad(slotIndex) {
      const store = useGameStore()
      const success = store.loadGame(slotIndex)
      if (success) {
        uni.showToast({ title: '读取成功', icon: 'success' })
        // 跳转到游戏页面
        setTimeout(() => {
          // 如果是从game页面过来的，直接返回；否则跳转
          if (this.fixedMode) {
            uni.navigateBack()
          } else {
            uni.navigateTo({ url: '/pages/game/index' })
          }
        }, 600)
      } else {
        uni.showToast({ title: '存档数据损坏', icon: 'none' })
      }
    },

    handleDelete(slotIndex) {
      const slotData = this.slots[slotIndex]
      if (!slotData) return

      this.openModal(
        '删除存档',
        `确定删除存档 ${slotIndex} 吗？\n${slotData.chapterName}\n删除后将无法恢复。`,
        '确认删除',
        'danger',
        () => this.executeDelete(slotIndex)
      )
    },

    executeDelete(slotIndex) {
      const store = useGameStore()
      const success = store.deleteSave(slotIndex)
      if (success) {
        uni.showToast({ title: '已删除', icon: 'success' })
        this.refreshSlots()
      } else {
        uni.showToast({ title: '删除失败', icon: 'none' })
      }
    },

    handleLongPress(slotIndex) {
      if (!this.slots[slotIndex]) return
      // 长按弹出操作菜单
      const actions = ['读取此存档', '删除此存档']
      if (this.currentMode !== 'load') {
        actions.unshift('保存到此位置')
      }
      uni.showActionSheet({
        itemList: actions,
        success: (res) => {
          if (this.currentMode !== 'load') {
            if (res.tapIndex === 0) this.handleSave(slotIndex)
            else if (res.tapIndex === 1) this.handleLoad(slotIndex)
            else if (res.tapIndex === 2) this.handleDelete(slotIndex)
          } else {
            if (res.tapIndex === 0) this.handleLoad(slotIndex)
            else if (res.tapIndex === 1) this.handleDelete(slotIndex)
          }
        },
      })
    },

    // ====== 弹窗控制 ======

    openModal(title, desc, confirmText, type, action) {
      this.modalTitle = title
      this.modalDesc = desc
      this.modalConfirmText = confirmText
      this.modalType = type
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

    // ====== 工具方法 ======

    switchMode(mode) {
      this.currentMode = mode
    },

    formatTime(timestamp) {
      if (!timestamp) return ''
      const d = new Date(timestamp)
      const year = d.getFullYear()
      const month = String(d.getMonth() + 1).padStart(2, '0')
      const day = String(d.getDate()).padStart(2, '0')
      const hour = String(d.getHours()).padStart(2, '0')
      const min = String(d.getMinutes()).padStart(2, '0')
      return `${year}/${month}/${day} ${hour}:${min}`
    },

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
.save-load-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #0a0a1a 0%, #10102a 50%, #0d0d20 100%);
  padding-bottom: 60rpx;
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

/* ====== 模式切换标签 ====== */
.mode-tabs {
  display: flex;
  margin: 16rpx 32rpx 0;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 12rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.06);
  overflow: hidden;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 22rpx 0;
  transition: all 0.3s ease;
  position: relative;

  &.active {
    background: rgba(212, 165, 116, 0.12);

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 20%;
      right: 20%;
      height: 3rpx;
      background: linear-gradient(90deg, transparent, $color-accent-gold, transparent);
    }
  }

  &:active {
    opacity: 0.7;
  }
}

.tab-text {
  font-size: $font-md;
  color: $color-text-dim;
  letter-spacing: 3rpx;

  .active & {
    color: $color-accent-gold;
  }
}

/* ====== 存档列表 ====== */
.save-list {
  padding: 32rpx 32rpx 0;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

/* ====== 存档卡片 ====== */
.save-slot {
  background: $color-bg-card;
  border: 1rpx solid rgba(255, 255, 255, 0.06);
  border-radius: 20rpx;
  padding: 28rpx 32rpx;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3rpx;
    background: linear-gradient(90deg, transparent, rgba(212, 165, 116, 0.3), transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:active {
    transform: scale(0.98);
    border-color: rgba(212, 165, 116, 0.2);

    &::before {
      opacity: 1;
    }
  }
}

.auto-slot {
  border-color: rgba(196, 138, 255, 0.12);

  &::before {
    background: linear-gradient(90deg, transparent, rgba(196, 138, 255, 0.4), transparent);
  }
}

/* 存档头部 */
.slot-header {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 16rpx;
}

.slot-badge {
  width: 48rpx;
  height: 48rpx;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;

  &.auto {
    background: linear-gradient(135deg, rgba(196, 138, 255, 0.25), rgba(196, 138, 255, 0.1));
    border: 1rpx solid rgba(196, 138, 255, 0.3);
  }

  &.manual {
    background: linear-gradient(135deg, rgba(212, 165, 116, 0.2), rgba(212, 165, 116, 0.08));
    border: 1rpx solid rgba(212, 165, 116, 0.25);
  }
}

.badge-text {
  font-size: $font-xs;
  color: $color-text-primary;
  font-weight: 500;
}

.auto .badge-text {
  color: $color-accent-memory;
  font-size: 20rpx;
}

.slot-label {
  font-size: $font-md;
  color: $color-text-primary;
  letter-spacing: 2rpx;
  flex: 1;
}

.slot-delete-btn {
  width: 52rpx;
  height: 52rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(200, 138, 138, 0.08);
  transition: all 0.3s ease;

  &:active {
    background: rgba(200, 138, 138, 0.2);
    transform: scale(0.9);
  }
}

.delete-icon {
  font-size: $font-xs;
  color: $color-down;
}

/* 存档内容 */
.slot-content {
  padding-left: 64rpx;
}

.slot-info-row {
  margin-bottom: 12rpx;
}

.slot-chapter {
  font-size: $font-sm;
  color: $color-text-primary;
  letter-spacing: 1rpx;
  line-height: 1.6;
}

.slot-meta-row {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 16rpx;
}

.perspective-tag {
  padding: 4rpx 16rpx;
  border-radius: 6rpx;
  border: 1rpx solid;

  &.male {
    background: rgba(124, 170, 232, 0.1);
    border-color: rgba(124, 170, 232, 0.25);
  }

  &.female {
    background: rgba(232, 168, 200, 0.1);
    border-color: rgba(232, 168, 200, 0.25);
  }
}

.perspective-text {
  font-size: 20rpx;
  letter-spacing: 1rpx;

  .male & {
    color: $color-male;
  }

  .female & {
    color: $color-female;
  }
}

.slot-time {
  font-size: $font-xs;
  color: $color-text-dim;
  letter-spacing: 1rpx;
}

/* 数值条 */
.slot-values-row {
  display: flex;
  gap: 24rpx;
}

.value-item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10rpx;
}

.value-icon {
  font-size: 22rpx;

  .favor & {
    color: $color-accent-warm;
  }

  .knot & {
    color: $color-accent-cool;
  }
}

.value-bar-bg {
  flex: 1;
  height: 8rpx;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 4rpx;
  overflow: hidden;
}

.value-bar-fill {
  height: 100%;
  border-radius: 4rpx;
  transition: width 0.6s ease;

  .favor & {
    background: linear-gradient(90deg, rgba(232, 168, 124, 0.4), $color-accent-warm);
  }

  .knot & {
    background: linear-gradient(90deg, rgba(124, 170, 232, 0.4), $color-accent-cool);
  }
}

.value-num {
  font-size: 20rpx;
  color: $color-text-dim;
  min-width: 44rpx;
  text-align: right;
  font-weight: 500;
}

/* 空存档位 */
.slot-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 36rpx 0 20rpx;
  gap: 12rpx;
}

.empty-icon {
  font-size: 48rpx;
  color: $color-text-dim;
  opacity: 0.4;
}

.empty-text {
  font-size: $font-sm;
  color: $color-text-dim;
  letter-spacing: 2rpx;
}

/* 自动存档操作提示 */
.slot-action-hint {
  margin-top: 12rpx;
  padding-top: 12rpx;
  border-top: 1rpx solid rgba(255, 255, 255, 0.04);
  text-align: center;
}

.action-hint-text {
  font-size: $font-xs;
  color: $color-text-dim;
  letter-spacing: 2rpx;
}

/* ====== 底部提示 ====== */
.bottom-hint {
  text-align: center;
  padding: 40rpx 32rpx 0;
}

.hint-text {
  font-size: $font-xs;
  color: $color-text-dim;
  letter-spacing: 3rpx;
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

  &.confirm {
    background: linear-gradient(135deg, rgba(212, 165, 116, 0.25), rgba(196, 138, 255, 0.2));
    border: 1rpx solid rgba(212, 165, 116, 0.3);

    text {
      color: $color-text-primary;
    }

    &.danger {
      background: linear-gradient(135deg, rgba(200, 138, 138, 0.25), rgba(200, 100, 100, 0.15));
      border-color: rgba(200, 138, 138, 0.35);

      text {
        color: $color-down;
      }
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
