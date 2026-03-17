import { defineStore } from 'pinia'

export const useGameStore = defineStore('game', {
  state: () => ({
    // 当前视角: 'male' | 'female'
    perspective: '',
    // 当前章节
    currentChapter: '',
    // 当前剧情节点ID
    currentNodeId: '',
    // 双数值系统
    favorability: 50, // 好感度 0-100
    heartKnot: 50,    // 心结值 0-100
    // 线索收集
    collectedClues: [], // 已收集线索ID列表
    totalClues: 24,
    // 已解锁回忆碎片
    unlockedMemories: [],
    // 已解锁结局
    unlockedEndings: [],
    // 当前周目
    playthrough: 1,
    // 是否已通关一周目
    hasCompletedFirstRun: false,
    // 对话历史（用于回溯）
    dialogHistory: [],
    // 已做过的选择记录
    choiceHistory: [],
    // 已点击过的场景物品
    clickedItems: [],
    // 分支标记
    branchFlags: {},
    // 游戏设置
    settings: {
      bgmVolume: 80,
      sfxEnabled: true,
      textSpeed: 'normal', // slow / normal / fast
      autoPlay: false,
      skipEnabled: false,
    },
    // 数值变化提示
    valueChangeToast: null,
    // 回忆模式
    isInMemory: false,
    memoryReturnNode: '',
  }),

  getters: {
    // 线索收集率
    clueCollectionRate(state) {
      return Math.floor((state.collectedClues.length / state.totalClues) * 100)
    },
    // 文字播放速度（毫秒/字）
    textSpeedMs(state) {
      const speeds = { slow: 80, normal: 50, fast: 20 }
      return speeds[state.settings.textSpeed] || 50
    },
    // 角色名
    protagonistName(state) {
      return state.perspective === 'male' ? '林屿' : '苏晚'
    },
    otherName(state) {
      return state.perspective === 'male' ? '苏晚' : '林屿'
    },
  },

  actions: {
    // 初始化新游戏
    startNewGame(perspective) {
      this.perspective = perspective
      this.currentChapter = 'prologue'
      this.currentNodeId = perspective === 'male' ? 'prologue_male_start' : 'prologue_female_start'
      this.favorability = 50
      this.heartKnot = 50
      this.collectedClues = []
      this.unlockedMemories = []
      this.dialogHistory = []
      this.choiceHistory = []
      this.clickedItems = []
      this.branchFlags = {}
      this.isInMemory = false
      this.memoryReturnNode = ''
    },

    // 更新数值
    updateValues(favorChange, knotChange) {
      const oldFavor = this.favorability
      const oldKnot = this.heartKnot

      this.favorability = Math.max(0, Math.min(100, this.favorability + favorChange))
      this.heartKnot = Math.max(0, Math.min(100, this.heartKnot + knotChange))

      // 生成变化提示
      const changes = []
      if (favorChange !== 0) {
        changes.push({
          name: '好感度',
          value: favorChange,
          type: favorChange > 0 ? 'up' : 'down'
        })
      }
      if (knotChange !== 0) {
        changes.push({
          name: '心结值',
          value: knotChange,
          type: knotChange > 0 ? 'up' : 'down'
        })
      }

      if (changes.length > 0) {
        this.valueChangeToast = { changes, timestamp: Date.now() }
      }
    },

    // 清除数值变化提示
    clearValueToast() {
      this.valueChangeToast = null
    },

    // 收集线索
    collectClue(clueId) {
      if (!this.collectedClues.includes(clueId)) {
        this.collectedClues.push(clueId)
        return true
      }
      return false
    },

    // 解锁回忆碎片
    unlockMemory(memoryId) {
      if (!this.unlockedMemories.includes(memoryId)) {
        this.unlockedMemories.push(memoryId)
        return true
      }
      return false
    },

    // 进入回忆模式
    enterMemory(memoryNodeId, returnNodeId) {
      this.isInMemory = true
      this.memoryReturnNode = returnNodeId
      this.currentNodeId = memoryNodeId
    },

    // 退出回忆模式
    exitMemory() {
      this.isInMemory = false
      this.currentNodeId = this.memoryReturnNode
      this.memoryReturnNode = ''
    },

    // 记录选择
    recordChoice(nodeId, choiceId) {
      this.choiceHistory.push({
        nodeId,
        choiceId,
        timestamp: Date.now(),
        chapter: this.currentChapter
      })
    },

    // 设置分支标记
    setBranchFlag(key, value) {
      this.branchFlags[key] = value
    },

    // 获取分支标记
    getBranchFlag(key) {
      return this.branchFlags[key] || null
    },

    // 推进到下一节点
    advanceTo(nodeId) {
      this.currentNodeId = nodeId
    },

    // 切换章节
    setChapter(chapter) {
      this.currentChapter = chapter
    },

    // 点击场景物品
    clickItem(itemId) {
      if (!this.clickedItems.includes(itemId)) {
        this.clickedItems.push(itemId)
        return true
      }
      return false
    },

    // 保存存档
    saveGame(slotIndex) {
      const saveData = {
        perspective: this.perspective,
        currentChapter: this.currentChapter,
        currentNodeId: this.currentNodeId,
        favorability: this.favorability,
        heartKnot: this.heartKnot,
        collectedClues: [...this.collectedClues],
        unlockedMemories: [...this.unlockedMemories],
        unlockedEndings: [...this.unlockedEndings],
        playthrough: this.playthrough,
        hasCompletedFirstRun: this.hasCompletedFirstRun,
        choiceHistory: [...this.choiceHistory],
        clickedItems: [...this.clickedItems],
        branchFlags: { ...this.branchFlags },
        savedAt: Date.now(),
        chapterName: this.getChapterDisplayName(),
      }

      try {
        uni.setStorageSync(`save_slot_${slotIndex}`, JSON.stringify(saveData))
        return true
      } catch (e) {
        console.error('保存失败:', e)
        return false
      }
    },

    // 读取存档
    loadGame(slotIndex) {
      try {
        const raw = uni.getStorageSync(`save_slot_${slotIndex}`)
        if (!raw) return false

        const data = JSON.parse(raw)
        if (!data.perspective || !data.currentNodeId) return false

        this.perspective = data.perspective
        this.currentChapter = data.currentChapter
        this.currentNodeId = data.currentNodeId
        this.favorability = data.favorability
        this.heartKnot = data.heartKnot
        this.collectedClues = data.collectedClues || []
        this.unlockedMemories = data.unlockedMemories || []
        this.unlockedEndings = data.unlockedEndings || []
        this.playthrough = data.playthrough || 1
        this.hasCompletedFirstRun = data.hasCompletedFirstRun || false
        this.choiceHistory = data.choiceHistory || []
        this.clickedItems = data.clickedItems || []
        this.branchFlags = data.branchFlags || {}
        this.isInMemory = false
        this.memoryReturnNode = ''

        return true
      } catch (e) {
        console.error('读取存档失败:', e)
        return false
      }
    },

    // 自动存档
    autoSave() {
      this.saveGame(0) // slot 0 为自动存档
    },

    // 获取存档信息
    getSaveSlotInfo(slotIndex) {
      try {
        const raw = uni.getStorageSync(`save_slot_${slotIndex}`)
        if (!raw) return null
        const data = JSON.parse(raw)
        return {
          savedAt: data.savedAt,
          chapterName: data.chapterName,
          perspective: data.perspective,
          favorability: data.favorability,
          heartKnot: data.heartKnot,
        }
      } catch (e) {
        return null
      }
    },

    // 删除存档
    deleteSave(slotIndex) {
      try {
        uni.removeStorageSync(`save_slot_${slotIndex}`)
        return true
      } catch (e) {
        return false
      }
    },

    // 获取章节显示名称
    getChapterDisplayName() {
      const names = {
        prologue: '序章：入职日的无声重逢',
        chapter1: '第一卷：不得不加的好友申请',
        chapter2: '第二卷：茶水间与加班夜的交集',
        chapter3: '第三卷：回忆翻涌与误会的裂痕',
        chapter4: '第四卷：真相大白与心结的对峙',
        chapter5: '第五卷：实习期终章的最终抉择',
      }
      return names[this.currentChapter] || '未知章节'
    },

    // 加载持久化的设置
    loadSettings() {
      try {
        const raw = uni.getStorageSync('game_settings')
        if (raw) {
          const saved = JSON.parse(raw)
          if (saved.bgmVolume !== undefined) this.settings.bgmVolume = saved.bgmVolume
          if (saved.sfxEnabled !== undefined) this.settings.sfxEnabled = saved.sfxEnabled
          if (saved.textSpeed !== undefined) this.settings.textSpeed = saved.textSpeed
          if (saved.autoPlay !== undefined) this.settings.autoPlay = saved.autoPlay
          if (saved.skipEnabled !== undefined) this.settings.skipEnabled = saved.skipEnabled
        }
      } catch (e) {
        console.error('加载设置失败:', e)
      }
    },

    // 更新并持久化设置
    updateSettings(partial) {
      Object.assign(this.settings, partial)
      try {
        uni.setStorageSync('game_settings', JSON.stringify(this.settings))
      } catch (e) {
        console.error('保存设置失败:', e)
      }
    },

    // 检查选项是否满足解锁条件
    checkCondition(condition) {
      if (!condition) return true
      const { minFavor, maxFavor, minKnot, maxKnot, requireFlag, requireClue } = condition
      if (minFavor !== undefined && this.favorability < minFavor) return false
      if (maxFavor !== undefined && this.favorability > maxFavor) return false
      if (minKnot !== undefined && this.heartKnot < minKnot) return false
      if (maxKnot !== undefined && this.heartKnot > maxKnot) return false
      if (requireFlag) {
        // 支持两种格式:
        // 1. 简单标记检查: requireFlag: 'flagName' -> 检查 branchFlags['flagName'] 是否存在
        // 2. 键值匹配检查: requireFlag: 'key_value' -> 检查 branchFlags['key'] === 'value'
        //    例: 'endingRoute_true_ending' -> branchFlags['endingRoute'] === 'true_ending'
        if (this.branchFlags[requireFlag]) {
          // 直接匹配到了，通过
        } else {
          // 尝试 key_value 格式拆分
          const underscoreIndex = requireFlag.indexOf('_')
          if (underscoreIndex > 0) {
            const flagKey = requireFlag.substring(0, underscoreIndex)
            const flagValue = requireFlag.substring(underscoreIndex + 1)
            if (this.branchFlags[flagKey] !== flagValue) return false
          } else {
            return false
          }
        }
      }
      if (requireClue && !this.collectedClues.includes(requireClue)) return false
      return true
    },
  }
})
