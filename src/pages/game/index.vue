<template>
  <view class="game-page" @tap="handleScreenTap">
    <!-- 场景背景 -->
    <view class="scene-bg" :class="[sceneClass, { 'memory-mode': isInMemory }]">
      <view class="scene-overlay"></view>
      <!-- 场景名称 -->
      <view v-if="showSceneName" class="scene-name-banner">
        <text class="scene-time">{{ currentScene.time }}</text>
        <text class="scene-name">{{ currentScene.name }}</text>
      </view>
    </view>

    <!-- 回忆模式指示器 -->
    <view v-if="isInMemory" class="memory-indicator">
      <text class="memory-label">◈ 回忆 · {{ currentScene.time || '过去' }} ◈</text>
    </view>

    <!-- 章节标题（章节开头显示） -->
    <view v-if="showChapterTitle" class="chapter-title-overlay">
      <view class="chapter-title-box">
        <text class="chapter-subtitle">{{ chapterSubtitle }}</text>
        <text class="chapter-title-text">{{ chapterTitle }}</text>
        <view class="chapter-line"></view>
      </view>
    </view>

    <!-- 场景可交互物品 -->
    <view v-if="currentInteractiveItems.length > 0" class="interactive-layer">
      <view
        v-for="item in currentInteractiveItems"
        :key="item.id"
        class="interactive-item"
        :class="{ 'clicked': isItemClicked(item.id) }"
        :style="{ left: item.x, top: item.y }"
        @tap.stop="handleItemClick(item)"
      >
        <text class="item-icon">{{ item.icon }}</text>
        <text v-if="!isItemClicked(item.id)" class="item-hint">{{ item.hint }}</text>
      </view>
    </view>

    <!-- 回退按钮 -->
    <view
      v-if="canGoBack && !showChapterTitle && !showMenu && !hasChoices && !showMemoryEntry"
      class="back-btn"
      @tap.stop="handleGoBack"
    >
      <text class="back-icon">‹</text>
    </view>

    <!-- 历史对话面板 -->
    <view v-if="showHistoryPanel" class="history-panel-mask" @tap.stop="closeHistoryPanel">
      <view class="history-panel" @tap.stop>
        <view class="history-header">
          <text class="history-title">对话回顾</text>
          <view class="history-close" @tap.stop="closeHistoryPanel">
            <text class="history-close-icon">×</text>
          </view>
        </view>
        <scroll-view scroll-y class="history-scroll" :scroll-into-view="historyScrollTarget">
          <view
            v-for="(item, idx) in dialogueHistoryDisplay"
            :key="idx"
            class="history-item"
            :class="getHistoryItemClass(item)"
            :id="'h-' + idx"
          >
            <text v-if="item.speaker && item.type !== 'narration' && item.type !== 'inner'" class="history-speaker">{{ item.speaker }}</text>
            <text class="history-text">{{ item.text }}</text>
          </view>
          <view id="history-bottom"></view>
        </scroll-view>
      </view>
    </view>

    <!-- 对话区域 -->
    <view class="dialogue-area" v-if="!showChapterTitle">
      <!-- 角色名称（仅角色对话时显示，旁白和内心独白不显示） -->
      <view v-if="currentDialogue && currentDialogue.speaker && currentDialogue.type !== 'narration' && currentDialogue.type !== 'inner'" class="speaker-bar">
        <view class="speaker-tag" :class="getSpeakerClass(currentDialogue.speaker)">
          <text class="speaker-name">{{ currentDialogue.speaker }}</text>
        </view>
      </view>

      <!-- 角色对话气泡（非旁白、非内心独白时显示） -->
      <view
        v-if="currentDialogue && currentDialogue.type !== 'narration' && currentDialogue.type !== 'inner'"
        class="dialogue-bubble"
        :class="getDialogueClass(currentDialogue)"
      >
        <text class="dialogue-text">{{ displayedText }}</text>
        <view v-if="textComplete && !hasChoices" class="next-indicator">
          <text class="next-arrow">▼</text>
        </view>
      </view>

      <!-- 旁白 / 内心独白 -->
      <view v-if="currentDialogue && (currentDialogue.type === 'narration' || currentDialogue.type === 'inner')" class="narration-box" :class="{ 'inner-thought': currentDialogue.type === 'inner' }">
        <text class="narration-text">{{ displayedText }}</text>
        <view v-if="textComplete && !hasChoices" class="next-indicator">
          <text class="next-arrow">▼</text>
        </view>
      </view>
    </view>

    <!-- 选项区域 -->
    <view v-if="hasChoices && textComplete" class="choices-area">
      <view
        v-for="choice in currentChoices"
        :key="choice.id"
        class="choice-btn"
        :class="{
          'disabled': !isChoiceAvailable(choice),
          'highlight': choice.isHidden
        }"
        @tap.stop="handleChoice(choice)"
      >
        <text class="choice-text">{{ choice.text }}</text>
        <text v-if="!isChoiceAvailable(choice)" class="choice-lock">
          {{ getChoiceLockHint(choice) }}
        </text>
      </view>
    </view>

    <!-- 回忆碎片触发入口 -->
    <view v-if="showMemoryEntry" class="memory-entry" @tap.stop="enterMemory">
      <view class="memory-entry-glow"></view>
      <text class="memory-entry-text">◈ 记忆碎片浮现... 点击回溯 ◈</text>
    </view>

    <!-- 数值变化提示 -->
    <view v-if="showValueChange" class="value-toast">
      <view
        v-for="(change, idx) in valueChanges"
        :key="idx"
        class="value-item"
        :class="change.type"
      >
        <text class="value-name">{{ change.name }}</text>
        <text class="value-change">{{ change.value > 0 ? '+' + change.value : change.value }}</text>
      </view>
    </view>

    <!-- 顶部状态栏 -->
    <view class="status-bar">
      <view class="status-left">
        <view class="stat-item favor">
          <text class="stat-icon">♡</text>
          <text class="stat-value">{{ favorability }}</text>
        </view>
        <view class="stat-item knot">
          <text class="stat-icon">✦</text>
          <text class="stat-value">{{ heartKnot }}</text>
        </view>
      </view>
      <view class="status-right">
        <view class="log-trigger" @tap.stop="openHistoryPanel">
          <text class="log-icon">📜</text>
        </view>
        <view class="menu-trigger" @tap.stop="toggleMenu">
          <text class="menu-icon">≡</text>
        </view>
      </view>
    </view>

    <!-- 暂停菜单 -->
    <view v-if="showMenu" class="pause-menu-mask" @tap.stop="toggleMenu">
      <view class="pause-menu" @tap.stop>
        <text class="menu-title">菜单</text>
        <view class="menu-item" @tap="handleSave"><text>保存存档</text></view>
        <view class="menu-item" @tap="handleLoad"><text>读取存档</text></view>
        <view class="menu-item" @tap="handleClue"><text>线索库</text></view>
        <view class="menu-item" @tap="handleSettingsNav"><text>设置</text></view>
        <view class="menu-divider"></view>
        <view class="menu-item" @tap="handleBackHome"><text>返回主菜单</text></view>
        <view class="menu-item cancel" @tap="toggleMenu"><text>继续游戏</text></view>
      </view>
    </view>

    <!-- 场景转场动画 -->
    <view v-if="isTransitioning" class="transition-overlay" :class="transitionType"></view>
  </view>
</template>

<script>
import { useGameStore } from '@/stores/gameStore'
import { registerChapter, getNode, getDialogues, getChoices, getNodeType, getSceneInfo, getInteractiveItems, processChoice } from '@/utils/storyEngine'

// 导入剧情数据并注册到引擎
import prologue from '@/data/prologue'
import chapter1 from '@/data/chapter1'
import chapter2 from '@/data/chapter2'
import chapter3 from '@/data/chapter3'
import chapter4 from '@/data/chapter4'
import chapter5 from '@/data/chapter5'

registerChapter('prologue', prologue)
registerChapter('chapter1', chapter1)
registerChapter('chapter2', chapter2)
registerChapter('chapter3', chapter3)
registerChapter('chapter4', chapter4)
registerChapter('chapter5', chapter5)

export default {
  data() {
    return {
      // 对话系统
      dialogueList: [],      // 当前节点的对话列表
      dialogueIndex: 0,      // 当前播放到第几句
      displayedText: '',      // 当前正在显示的文本
      textComplete: false,    // 当前文本是否播放完毕
      typingTimer: null,      // 打字机定时器
      charIndex: 0,           // 当前打到第几个字

      // 选项
      currentChoices: [],
      hasChoices: false,

      // 场景
      currentScene: { name: '', time: '' },
      sceneClass: 'scene-office',
      showSceneName: false,

      // 回忆系统
      showMemoryEntry: false,
      pendingMemoryId: '',

      // 数值显示
      showValueChange: false,
      valueChanges: [],
      valueTimer: null,

      // UI状态
      showMenu: false,
      showChapterTitle: false,
      chapterTitle: '',
      chapterSubtitle: '',
      isTransitioning: false,
      transitionType: 'fade',

      // 场景物品
      currentInteractiveItems: [],

      // 回忆退出标记
      isMemoryExiting: false,

      // 回退与历史
      dialogueHistory: [],        // 当前节点已播放过的对话历史（用于回退）
      showHistoryPanel: false,     // 是否显示历史对话面板
      historyScrollTarget: '',     // 滚动到底部标记
    }
  },

  computed: {
    store() {
      return useGameStore()
    },
    favorability() {
      return this.store.favorability
    },
    heartKnot() {
      return this.store.heartKnot
    },
    isInMemory() {
      return this.store.isInMemory
    },
    currentDialogue() {
      if (this.dialogueIndex < this.dialogueList.length) {
        return this.dialogueList[this.dialogueIndex]
      }
      return null
    },
    canGoBack() {
      // 当前节点内有可回退的对话历史
      return this.dialogueHistory.length > 0
    },
    dialogueHistoryDisplay() {
      // 历史面板展示：已播放过的历史 + 当前正在播放的
      const list = [...this.dialogueHistory]
      if (this.currentDialogue) {
        list.push(this.currentDialogue)
      }
      return list
    },
  },

  onLoad() {
    this.loadCurrentNode()
    // 监听数值变化
    this.store.$subscribe((mutation, state) => {
      if (state.valueChangeToast) {
        this.showValueChangeToast(state.valueChangeToast.changes)
        this.store.clearValueToast()
      }
    })
  },

  onUnload() {
    this.clearTyping()
    if (this.valueTimer) clearTimeout(this.valueTimer)
  },

  methods: {
    // ====== 核心流程 ======

    loadCurrentNode() {
      const chapter = this.store.currentChapter
      const nodeId = this.store.currentNodeId
      const perspective = this.store.perspective

      console.log('[剧情引擎] 加载节点:', { chapter, nodeId, perspective })

      // 防御性检查：如果章节或节点ID为空，说明游戏状态异常
      if (!chapter || !nodeId) {
        console.error('[剧情引擎] 游戏状态异常，chapter或nodeId为空:', { chapter, nodeId, perspective })
        uni.showModal({
          title: '游戏状态异常',
          content: '存档数据可能已损坏，是否返回主菜单重新开始？',
          confirmText: '返回主菜单',
          cancelText: '取消',
          success: (res) => {
            if (res.confirm) {
              uni.reLaunch({ url: '/pages/home/index' })
            }
          }
        })
        return
      }

      const node = getNode(chapter, nodeId)
      if (!node) {
        console.error('[剧情引擎] 找不到节点:', { chapter, nodeId, perspective })
        // 尝试自动修复：如果是在 chapter1 中找不到节点，可能是从旧存档恢复的
        uni.showModal({
          title: '节点加载失败',
          content: `找不到节点 "${nodeId}"（章节: ${chapter}）。可能是存档数据不兼容，是否返回主菜单？`,
          confirmText: '返回主菜单',
          cancelText: '取消',
          success: (res) => {
            if (res.confirm) {
              uni.reLaunch({ url: '/pages/home/index' })
            }
          }
        })
        return
      }

      const type = node.type || 'dialogue'

      // 处理章节结束节点（如果有对话，先播放对话）
      if (type === 'chapter_end' && node.dialogues && node.dialogues.length > 0) {
        // 处理场景切换
        if (node.scene) {
          this.handleSceneChange(node.scene)
        }
        this.dialogueList = node.dialogues
        this.dialogueIndex = 0
        this.dialogueHistory = []
        this.hasChoices = false
        this.currentChoices = []
        this.showMemoryEntry = false
        this.currentInteractiveItems = []
        if (this.dialogueList.length > 0) {
          this.startTyping()
        }
        return
      }

      // 处理回忆退出节点
      if (type === 'memory_exit') {
        // 加载退出对话，播放完后自动退出回忆模式
        this.dialogueList = node.dialogues || []
        this.dialogueIndex = 0
        this.dialogueHistory = []
        this.hasChoices = false
        this.currentChoices = []
        this.showMemoryEntry = false
        this.currentInteractiveItems = []
        this.isMemoryExiting = true  // 标记即将退出回忆
        if (this.dialogueList.length > 0) {
          this.startTyping()
        } else {
          this.exitMemoryMode()
        }
        return
      }

      // 处理场景切换
      if (node.scene) {
        this.handleSceneChange(node.scene)
      }

      // 处理章节标题
      if (node.showChapterTitle) {
        this.showChapterTitleAnim(node.chapterTitle, node.chapterSubtitle)
        return
      }

      // 处理交互物品
      this.currentInteractiveItems = node.interactiveItems || []

      // 加载对话
      const dialogues = getDialogues(chapter, nodeId, perspective)
      this.dialogueList = dialogues
      this.dialogueIndex = 0
      this.dialogueHistory = []
      this.hasChoices = false
      this.currentChoices = []
      this.showMemoryEntry = false

      // 开始播放第一句
      if (this.dialogueList.length > 0) {
        this.startTyping()
      }

      // 检查是否有选项
      const choices = getChoices(chapter, nodeId, perspective)
      if (choices && choices.length > 0) {
        this.currentChoices = choices
      }

      // 检查是否有回忆碎片触发
      if (node.triggerMemory) {
        this.pendingMemoryId = node.triggerMemory
      }
    },

    // ====== 对话系统 ======

    startTyping() {
      this.clearTyping()
      this.displayedText = ''
      this.textComplete = false
      this.charIndex = 0

      const dialogue = this.currentDialogue
      if (!dialogue) return

      const fullText = dialogue.text || ''
      const speed = this.store.textSpeedMs

      this.typingTimer = setInterval(() => {
        if (this.charIndex < fullText.length) {
          this.displayedText += fullText[this.charIndex]
          this.charIndex++
        } else {
          this.completeText()
        }
      }, speed)
    },

    completeText() {
      this.clearTyping()
      const dialogue = this.currentDialogue
      if (dialogue) {
        this.displayedText = dialogue.text || ''
      }
      this.textComplete = true

      // 检查是否是最后一句对话且有选项
      if (this.dialogueIndex >= this.dialogueList.length - 1 && this.currentChoices.length > 0) {
        this.hasChoices = true
      }

      // 检查是否触发回忆入口
      if (this.dialogueIndex >= this.dialogueList.length - 1 && this.pendingMemoryId) {
        this.showMemoryEntry = true
      }
    },

    clearTyping() {
      if (this.typingTimer) {
        clearInterval(this.typingTimer)
        this.typingTimer = null
      }
    },

    // ====== 回退与历史 ======

    handleGoBack() {
      if (this.dialogueHistory.length === 0) return

      // 从历史栈中弹出上一条
      this.dialogueHistory.pop()

      // 回退 dialogueIndex
      if (this.dialogueIndex > 0) {
        this.dialogueIndex--
      }

      // 清除选项和回忆入口状态
      this.hasChoices = false
      this.showMemoryEntry = false

      // 直接显示回退后的对话（不用打字机效果，立即显示完整文本）
      this.clearTyping()
      const dialogue = this.currentDialogue
      if (dialogue) {
        this.displayedText = dialogue.text || ''
        this.textComplete = true
      }
    },

    openHistoryPanel() {
      this.showHistoryPanel = true
      // 滚动到底部
      this.$nextTick(() => {
        this.historyScrollTarget = 'history-bottom'
      })
    },

    closeHistoryPanel() {
      this.showHistoryPanel = false
      this.historyScrollTarget = ''
    },

    getHistoryItemClass(item) {
      if (!item) return ''
      if (item.type === 'narration') return 'history-narration'
      if (item.type === 'inner') return 'history-inner'
      if (item.speaker === '林屿') return 'history-male'
      if (item.speaker === '苏晚') return 'history-female'
      return 'history-npc'
    },

    // ====== 交互处理 ======

    handleScreenTap() {
      if (this.showChapterTitle) {
        this.showChapterTitle = false
        // 章节标题节点有 nextNode，推进到下一个节点
        this.advanceToNextNode()
        return
      }

      if (this.hasChoices) return
      if (this.showMemoryEntry) return

      if (!this.textComplete) {
        // 快速完成当前文本
        this.completeText()
        return
      }

      // 进入下一句对话：先将当前对话存入历史（用于回退）
      if (this.currentDialogue) {
        this.dialogueHistory.push({ ...this.currentDialogue })
      }
      this.dialogueIndex++
      if (this.dialogueIndex < this.dialogueList.length) {
        this.startTyping()
      } else {
        // 对话列表播放完毕
        if (this.isMemoryExiting) {
          // 回忆退出对话播完，执行退出回忆
          this.isMemoryExiting = false
          this.exitMemoryMode()
        } else if (this.currentChoices.length > 0) {
          this.hasChoices = true
        } else {
          // 检查当前节点是否为 chapter_end 类型
          const chapter = this.store.currentChapter
          const nodeId = this.store.currentNodeId
          const currentNode = getNode(chapter, nodeId)
          if (currentNode && currentNode.type === 'chapter_end') {
            // 章节结束，自动存档并切换章节
            this.store.autoSave()
            if (currentNode.nextChapter) {
              this.store.setChapter(currentNode.nextChapter)
              this.store.advanceTo(currentNode.nextNodeId || `${currentNode.nextChapter}_start`)
              this.transitionToNode()
            }
          } else {
            // 自动进入下一个节点
            this.advanceToNextNode()
          }
        }
      }
    },

    handleChoice(choice) {
      if (!this.isChoiceAvailable(choice)) return

      // 处理选择
      const result = processChoice(choice, this.store)

      // 隐藏选项
      this.hasChoices = false
      this.currentChoices = []
      this.showMemoryEntry = false

      if (result.type === 'memory') {
        // 触发回忆
        this.startMemoryTransition(result.memoryNodeId)
      } else {
        // 正常推进
        this.transitionToNode()
      }
    },

    handleItemClick(item) {
      if (this.isItemClicked(item.id)) return

      this.store.clickItem(item.id)

      // 处理物品点击效果
      if (item.unlockClue) {
        this.store.collectClue(item.unlockClue)
      }
      if (item.unlockMemory) {
        this.store.unlockMemory(item.unlockMemory)
      }
      if (item.triggerMemory) {
        this.startMemoryTransition(item.triggerMemory)
        return
      }
      if (item.triggerDialogue) {
        // 插入临时对话
        this.dialogueList = item.triggerDialogue
        this.dialogueIndex = 0
        this.startTyping()
      }
      if (item.favorChange || item.knotChange) {
        this.store.updateValues(item.favorChange || 0, item.knotChange || 0)
      }
    },

    isItemClicked(itemId) {
      return this.store.clickedItems.includes(itemId)
    },

    isChoiceAvailable(choice) {
      return this.store.checkCondition(choice.condition)
    },

    getChoiceLockHint(choice) {
      if (!choice.condition) return ''
      const c = choice.condition
      const hints = []
      if (c.maxKnot !== undefined) hints.push(`心结值≤${c.maxKnot}`)
      if (c.minFavor !== undefined) hints.push(`好感度≥${c.minFavor}`)
      if (c.maxFavor !== undefined) hints.push(`好感度≤${c.maxFavor}`)
      return hints.join('，') + ' 可解锁'
    },

    // ====== 节点推进 ======

    advanceToNextNode() {
      const chapter = this.store.currentChapter
      const nodeId = this.store.currentNodeId
      const perspective = this.store.perspective
      const node = getNode(chapter, nodeId)

      if (!node) return

      // 优先从 perspectives 中获取 nextNode
      let nextNode = node.nextNode
      if (node.perspectives && node.perspectives[perspective] && node.perspectives[perspective].nextNode) {
        nextNode = node.perspectives[perspective].nextNode
      }

      if (nextNode) {
        this.store.advanceTo(nextNode)
        this.transitionToNode()
      } else if (node.type === 'chapter_end') {
        // 章节结束，自动存档
        this.store.autoSave()
        // 如果有下一章节
        if (node.nextChapter) {
          this.store.setChapter(node.nextChapter)
          this.store.advanceTo(node.nextNodeId || `${node.nextChapter}_start`)
          this.transitionToNode()
        }
      }
    },

    transitionToNode() {
      this.isTransitioning = true
      this.transitionType = 'fade'
      setTimeout(() => {
        this.loadCurrentNode()
        setTimeout(() => {
          this.isTransitioning = false
        }, 400)
      }, 400)
    },

    // ====== 回忆系统 ======

    enterMemory() {
      if (!this.pendingMemoryId) return
      this.startMemoryTransition(this.pendingMemoryId)
    },

    startMemoryTransition(memoryNodeId) {
      this.isTransitioning = true
      this.transitionType = this.isInMemory ? 'fade' : 'memory-in'

      setTimeout(() => {
        if (!this.isInMemory) {
          this.store.enterMemory(memoryNodeId, this.store.currentNodeId)
        } else {
          this.store.advanceTo(memoryNodeId)
        }
        this.showMemoryEntry = false
        this.pendingMemoryId = ''
        this.loadCurrentNode()

        setTimeout(() => {
          this.isTransitioning = false
        }, 600)
      }, 600)
    },

    exitMemoryMode() {
      this.isTransitioning = true
      this.transitionType = 'memory-out'

      setTimeout(() => {
        // 先获取返回节点的 nextNode，退出回忆后应该推进到下一个节点
        // 而不是重新播放触发回忆的那个节点的对话
        const returnChapter = this.store.currentChapter
        const returnNodeId = this.store.memoryReturnNode
        const perspective = this.store.perspective
        const returnNode = getNode(returnChapter, returnNodeId)

        this.store.exitMemory()

        if (returnNode) {
          // 优先从 perspectives 获取 nextNode
          let nextNode = returnNode.nextNode
          if (returnNode.perspectives && returnNode.perspectives[perspective] && returnNode.perspectives[perspective].nextNode) {
            nextNode = returnNode.perspectives[perspective].nextNode
          }

          if (nextNode) {
            this.store.advanceTo(nextNode)
          }
          // 否则如果是章节结束节点，处理章节切换
          else if (returnNode.type === 'chapter_end' && returnNode.nextChapter) {
            this.store.autoSave()
            this.store.setChapter(returnNode.nextChapter)
            this.store.advanceTo(returnNode.nextNodeId || `${returnNode.nextChapter}_start`)
          }
          // 返回节点没有 nextNode（比如是选择节点），保持在当前节点
          // exitMemory() 已经把 currentNodeId 设回 returnNodeId 了
        }

        this.loadCurrentNode()
        setTimeout(() => {
          this.isTransitioning = false
        }, 600)
      }, 600)
    },

    // ====== 场景系统 ======

    handleSceneChange(scene) {
      this.currentScene = scene
      this.sceneClass = `scene-${scene.id || 'default'}`

      if (scene.showName !== false) {
        this.showSceneName = true
        setTimeout(() => {
          this.showSceneName = false
        }, 2500)
      }
    },

    showChapterTitleAnim(title, subtitle) {
      this.chapterTitle = title
      this.chapterSubtitle = subtitle || ''
      this.showChapterTitle = true
    },

    // ====== 数值提示 ======

    showValueChangeToast(changes) {
      this.valueChanges = changes
      this.showValueChange = true

      if (this.valueTimer) clearTimeout(this.valueTimer)
      this.valueTimer = setTimeout(() => {
        this.showValueChange = false
      }, 2000)
    },

    // ====== UI辅助 ======

    getSpeakerClass(speaker) {
      if (speaker === '林屿') return 'male-speaker'
      if (speaker === '苏晚') return 'female-speaker'
      if (speaker === '内心') return 'inner-speaker'
      return 'npc-speaker'
    },

    getDialogueClass(dialogue) {
      if (!dialogue) return ''
      const classes = []
      if (dialogue.type === 'inner') classes.push('inner-dialogue')
      if (dialogue.type === 'narration') classes.push('narration-dialogue')
      if (dialogue.speaker === '林屿') classes.push('male-dialogue')
      if (dialogue.speaker === '苏晚') classes.push('female-dialogue')
      return classes.join(' ')
    },

    toggleMenu() {
      this.showMenu = !this.showMenu
    },

    handleSave() {
      this.showMenu = false
      uni.navigateTo({ url: '/pages/save-load/index?mode=save' })
    },

    handleLoad() {
      this.showMenu = false
      uni.navigateTo({ url: '/pages/save-load/index?mode=load' })
    },

    handleClue() {
      this.showMenu = false
      uni.navigateTo({ url: '/pages/clue-library/index' })
    },

    handleSettingsNav() {
      this.showMenu = false
      uni.navigateTo({ url: '/pages/settings/index' })
    },

    handleBackHome() {
      this.store.autoSave()
      uni.reLaunch({ url: '/pages/home/index' })
    },
  }
}
</script>

<style lang="scss" scoped>
.game-page {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
  background: #0a0a1a;
}

/* ====== 场景背景 ====== */
.scene-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  transition: background 1s ease;
}

.scene-office { background: linear-gradient(180deg, #0d1020 0%, #151530 50%, #1a1835 100%); }
.scene-training { background: linear-gradient(180deg, #101525 0%, #18203a 50%, #1a1835 100%); }
.scene-elevator { background: linear-gradient(180deg, #0a0d18 0%, #12162a 50%, #151830 100%); }
.scene-wechat { background: linear-gradient(180deg, #0a1210 0%, #0f1a15 50%, #121f1a 100%); }
.scene-classroom { background: linear-gradient(180deg, #1a1510 0%, #201a12 50%, #251e15 100%); }
.scene-road { background: linear-gradient(180deg, #101520 0%, #152030 50%, #182535 100%); }
.scene-default { background: linear-gradient(180deg, #0a0a1a 0%, #141428 50%, #1a1030 100%); }

.memory-mode {
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(196, 138, 255, 0.05);
    pointer-events: none;
  }
}

.scene-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(10, 10, 26, 0.3) 50%, rgba(10, 10, 26, 0.85) 100%);
}

/* 场景名称横幅 */
.scene-name-banner {
  position: absolute;
  top: 35%;
  left: 0;
  right: 0;
  text-align: center;
  animation: fadeIn 0.8s ease, fadeOut 0.8s ease 1.8s forwards;
  z-index: 5;
}

.scene-time {
  display: block;
  font-size: 22rpx;
  color: #a89e94;
  letter-spacing: 4rpx;
  margin-bottom: 8rpx;
}

.scene-name {
  display: block;
  font-size: 36rpx;
  color: #e8e0d8;
  letter-spacing: 6rpx;
}

/* ====== 回忆指示器 ====== */
.memory-indicator {
  position: absolute;
  top: 110rpx;
  left: 0;
  right: 0;
  text-align: center;
  z-index: 10;
}

.memory-label {
  font-size: 22rpx;
  color: #c48aff;
  letter-spacing: 4rpx;
  opacity: 0.8;
}

/* ====== 章节标题 ====== */
.chapter-title-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
  animation: fadeIn 1s ease;
}

.chapter-title-box {
  text-align: center;
}

.chapter-subtitle {
  display: block;
  font-size: 24rpx;
  color: #a89e94;
  letter-spacing: 6rpx;
  margin-bottom: 20rpx;
}

.chapter-title-text {
  display: block;
  font-size: 48rpx;
  color: #e8e0d8;
  letter-spacing: 8rpx;
  font-weight: 300;
}

.chapter-line {
  width: 120rpx;
  height: 2rpx;
  background: linear-gradient(90deg, transparent, #d4a574, transparent);
  margin: 24rpx auto 0;
}

/* ====== 交互物品 ====== */
.interactive-layer {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
}

.interactive-item {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx;

  &:not(.clicked) {
    animation: pulse 2s ease-in-out infinite;
  }

  &.clicked {
    opacity: 0.3;
  }
}

.item-icon {
  font-size: 40rpx;
}

.item-hint {
  font-size: 20rpx;
  color: #d4a574;
  margin-top: 4rpx;
  background: rgba(0, 0, 0, 0.5);
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
}

/* ====== 对话区域 ====== */
.dialogue-area {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0 32rpx 60rpx;
  z-index: 10;
}

.speaker-bar {
  margin-bottom: 12rpx;
}

.speaker-tag {
  display: inline-block;
  padding: 8rpx 24rpx;
  border-radius: 8rpx 8rpx 0 0;
  margin-left: 16rpx;
}

.male-speaker { background: rgba(124, 170, 232, 0.2); }
.female-speaker { background: rgba(232, 168, 200, 0.2); }
.inner-speaker { background: rgba(200, 184, 152, 0.2); }
.npc-speaker { background: rgba(168, 200, 168, 0.2); }

.speaker-name {
  font-size: 24rpx;
  letter-spacing: 2rpx;
}

.male-speaker .speaker-name { color: #7caae8; }
.female-speaker .speaker-name { color: #e8a8c8; }
.inner-speaker .speaker-name { color: #c8b898; }
.npc-speaker .speaker-name { color: #a8c8a8; }

.dialogue-bubble {
  background: rgba(20, 20, 40, 0.9);
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 16rpx;
  padding: 32rpx;
  min-height: 160rpx;
  position: relative;
  backdrop-filter: blur(10px);
}

.inner-dialogue {
  background: rgba(30, 25, 20, 0.9);
  border-color: rgba(200, 184, 152, 0.15);
  border-style: dashed;
}

.dialogue-text {
  font-size: 30rpx;
  color: #e8e0d8;
  line-height: 1.9;
  letter-spacing: 1rpx;
}

.inner-dialogue .dialogue-text {
  color: #c8b898;
  font-style: italic;
}

.next-indicator {
  position: absolute;
  bottom: 12rpx;
  right: 20rpx;
  animation: pulse 1.2s ease-in-out infinite;
}

.next-arrow {
  font-size: 22rpx;
  color: #6a6270;
}

/* 旁白 */
.narration-box {
  text-align: center;
  padding: 32rpx;
}

.narration-text {
  font-size: 28rpx;
  color: #a89e94;
  line-height: 2;
  letter-spacing: 2rpx;
}

/* ====== 选项区域 ====== */
.choices-area {
  position: absolute;
  bottom: 260rpx;
  left: 32rpx;
  right: 32rpx;
  z-index: 15;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  animation: slideUp 0.5s ease;
}

.choice-btn {
  padding: 28rpx 32rpx;
  background: rgba(20, 20, 40, 0.85);
  border: 1rpx solid rgba(212, 165, 116, 0.2);
  border-radius: 12rpx;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:active {
    background: rgba(212, 165, 116, 0.15);
    border-color: rgba(212, 165, 116, 0.5);
  }

  &.disabled {
    opacity: 0.4;
    border-color: rgba(255, 255, 255, 0.05);
  }

  &.highlight {
    border-color: rgba(196, 138, 255, 0.4);
    background: rgba(196, 138, 255, 0.08);
  }
}

.choice-text {
  font-size: 28rpx;
  color: #e8e0d8;
  line-height: 1.6;
  letter-spacing: 1rpx;
}

.choice-lock {
  display: block;
  font-size: 22rpx;
  color: #6a6270;
  margin-top: 8rpx;
}

/* ====== 回忆碎片入口 ====== */
.memory-entry {
  position: absolute;
  bottom: 280rpx;
  left: 0;
  right: 0;
  text-align: center;
  z-index: 12;
  padding: 20rpx 0;
  animation: pulse 2s ease-in-out infinite;
}

.memory-entry-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400rpx;
  height: 60rpx;
  background: radial-gradient(ellipse, rgba(196, 138, 255, 0.2), transparent);
  filter: blur(20rpx);
}

.memory-entry-text {
  font-size: 26rpx;
  color: #c48aff;
  letter-spacing: 4rpx;
}

/* ====== 数值提示 ====== */
.value-toast {
  position: absolute;
  top: 160rpx;
  right: 32rpx;
  z-index: 25;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
  animation: slideUp 0.4s ease, fadeOut 0.5s ease 1.5s forwards;
}

.value-item {
  display: flex;
  align-items: center;
  gap: 12rpx;
  padding: 12rpx 24rpx;
  border-radius: 8rpx;
  background: rgba(0, 0, 0, 0.6);

  &.up { border-left: 4rpx solid #8bc88a; }
  &.down { border-left: 4rpx solid #c88a8a; }
}

.value-name {
  font-size: 24rpx;
  color: #a89e94;
}

.value-change {
  font-size: 26rpx;
  font-weight: 600;
}

.up .value-change { color: #8bc88a; }
.down .value-change { color: #c88a8a; }

/* ====== 状态栏 ====== */
.status-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 60rpx 32rpx 16rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 20;
  background: linear-gradient(180deg, rgba(10, 10, 26, 0.8), transparent);
}

.status-left {
  display: flex;
  gap: 24rpx;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 8rpx 16rpx;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8rpx;
}

.stat-icon {
  font-size: 24rpx;
}

.favor .stat-icon { color: #e8a87c; }
.knot .stat-icon { color: #7caae8; }

.stat-value {
  font-size: 24rpx;
  color: #e8e0d8;
  font-weight: 500;
  min-width: 40rpx;
  text-align: center;
}

.menu-trigger {
  padding: 12rpx 20rpx;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8rpx;
}

.menu-icon {
  font-size: 36rpx;
  color: #a89e94;
}

.log-trigger {
  padding: 12rpx 16rpx;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8rpx;
}

.log-icon {
  font-size: 28rpx;
}

.status-right {
  display: flex;
  gap: 16rpx;
  align-items: center;
}

/* ====== 回退按钮 ====== */
.back-btn {
  position: absolute;
  bottom: 260rpx;
  left: 32rpx;
  z-index: 12;
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(20, 20, 40, 0.7);
  border: 1rpx solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  backdrop-filter: blur(8px);
  transition: all 0.2s ease;

  &:active {
    background: rgba(212, 165, 116, 0.15);
    border-color: rgba(212, 165, 116, 0.4);
    transform: scale(0.92);
  }
}

.back-icon {
  font-size: 36rpx;
  color: #a89e94;
  margin-right: 4rpx;
}

/* ====== 历史对话面板 ====== */
.history-panel-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  z-index: 55;
  animation: fadeIn 0.25s ease;
}

.history-panel {
  position: absolute;
  top: 60rpx;
  left: 32rpx;
  right: 32rpx;
  bottom: 60rpx;
  background: #12122a;
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 20rpx;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28rpx 32rpx 20rpx;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.06);
}

.history-title {
  font-size: 30rpx;
  color: #e8e0d8;
  letter-spacing: 4rpx;
}

.history-close {
  width: 56rpx;
  height: 56rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);

  &:active {
    background: rgba(255, 255, 255, 0.12);
  }
}

.history-close-icon {
  font-size: 36rpx;
  color: #a89e94;
}

.history-scroll {
  flex: 1;
  padding: 20rpx 28rpx;
}

.history-item {
  padding: 16rpx 20rpx;
  margin-bottom: 12rpx;
  border-radius: 12rpx;
  background: rgba(255, 255, 255, 0.02);
}

.history-speaker {
  display: block;
  font-size: 22rpx;
  margin-bottom: 6rpx;
  letter-spacing: 2rpx;
  font-weight: 500;
}

.history-text {
  font-size: 26rpx;
  line-height: 1.8;
  letter-spacing: 1rpx;
  color: #d0c8c0;
}

.history-narration {
  background: transparent;
  border-left: 3rpx solid rgba(168, 158, 148, 0.3);

  .history-text {
    color: #a89e94;
    font-size: 25rpx;
  }
}

.history-inner {
  background: rgba(200, 184, 152, 0.04);
  border-left: 3rpx solid rgba(200, 184, 152, 0.3);

  .history-text {
    color: #c8b898;
    font-style: italic;
    font-size: 25rpx;
  }
}

.history-male {
  background: rgba(124, 170, 232, 0.05);
  border-left: 3rpx solid rgba(124, 170, 232, 0.4);

  .history-speaker { color: #7caae8; }
}

.history-female {
  background: rgba(232, 168, 200, 0.05);
  border-left: 3rpx solid rgba(232, 168, 200, 0.4);

  .history-speaker { color: #e8a8c8; }
}

.history-npc {
  background: rgba(168, 200, 168, 0.05);
  border-left: 3rpx solid rgba(168, 200, 168, 0.4);

  .history-speaker { color: #a8c8a8; }
}

/* ====== 暂停菜单 ====== */
.pause-menu-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
  animation: fadeIn 0.3s ease;
}

.pause-menu {
  width: 480rpx;
  background: #1a1a35;
  border: 1rpx solid rgba(255, 255, 255, 0.08);
  border-radius: 20rpx;
  padding: 40rpx;
}

.menu-title {
  display: block;
  font-size: 34rpx;
  color: #e8e0d8;
  text-align: center;
  margin-bottom: 32rpx;
  letter-spacing: 6rpx;
}

.menu-item {
  padding: 28rpx 0;
  text-align: center;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.04);

  text {
    font-size: 28rpx;
    color: #a89e94;
    letter-spacing: 3rpx;
  }

  &:active {
    text { color: #e8e0d8; }
  }

  &.cancel {
    border-bottom: none;
    margin-top: 8rpx;
    text { color: #d4a574; }
  }
}

.menu-divider {
  height: 1rpx;
  background: rgba(255, 255, 255, 0.08);
  margin: 8rpx 0;
}

/* ====== 转场动画 ====== */
.transition-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  pointer-events: none;

  &.fade {
    background: #0a0a1a;
    animation: transitionFade 0.8s ease;
  }

  &.memory-in {
    background: rgba(196, 138, 255, 0.2);
    animation: memoryTransIn 1.2s ease;
  }

  &.memory-out {
    background: rgba(196, 138, 255, 0.2);
    animation: memoryTransOut 1.2s ease;
  }
}

@keyframes transitionFade {
  0% { opacity: 0; }
  40% { opacity: 1; }
  60% { opacity: 1; }
  100% { opacity: 0; }
}

@keyframes memoryTransIn {
  0% { opacity: 0; background: rgba(196, 138, 255, 0); }
  30% { opacity: 1; background: rgba(196, 138, 255, 0.3); }
  50% { opacity: 1; background: #0a0a1a; }
  70% { opacity: 1; background: rgba(196, 138, 255, 0.15); }
  100% { opacity: 0; background: rgba(196, 138, 255, 0); }
}

@keyframes memoryTransOut {
  0% { opacity: 0; background: rgba(196, 138, 255, 0); }
  30% { opacity: 1; background: rgba(196, 138, 255, 0.15); }
  50% { opacity: 1; background: #0a0a1a; }
  70% { opacity: 1; background: rgba(10, 10, 26, 0.8); }
  100% { opacity: 0; }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fadeOut {
  from { opacity: 1; }
  to { opacity: 0; }
}

@keyframes slideUp {
  from { transform: translateY(30rpx); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}
</style>
