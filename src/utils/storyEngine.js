/**
 * 剧情引擎 - 从剧情数据中读取节点、驱动剧情流程
 */

// 剧情数据注册表
const storyRegistry = {}

/**
 * 注册章节剧情数据
 */
export function registerChapter(chapterId, data) {
  storyRegistry[chapterId] = data
}

/**
 * 获取指定节点数据
 */
export function getNode(chapterId, nodeId) {
  const chapter = storyRegistry[chapterId]
  if (!chapter) {
    console.warn(`章节 ${chapterId} 未注册`)
    return null
  }
  const node = chapter[nodeId]
  if (!node) {
    console.warn(`节点 ${nodeId} 在章节 ${chapterId} 中不存在`)
    return null
  }
  return node
}

/**
 * 获取当前节点的对话列表
 */
export function getDialogues(chapterId, nodeId, perspective) {
  const node = getNode(chapterId, nodeId)
  if (!node) return []

  // 如果节点有视角专属内容
  if (node.perspectives && node.perspectives[perspective]) {
    return node.perspectives[perspective].dialogues || []
  }

  return node.dialogues || []
}

/**
 * 获取当前节点的选项列表
 */
export function getChoices(chapterId, nodeId, perspective) {
  const node = getNode(chapterId, nodeId)
  if (!node) return []

  if (node.perspectives && node.perspectives[perspective]) {
    return node.perspectives[perspective].choices || node.choices || []
  }

  return node.choices || []
}

/**
 * 获取节点类型
 * types: 'dialogue' | 'choice' | 'memory' | 'scene' | 'chapter_end' | 'narration'
 */
export function getNodeType(chapterId, nodeId) {
  const node = getNode(chapterId, nodeId)
  if (!node) return null
  return node.type || 'dialogue'
}

/**
 * 获取场景信息
 */
export function getSceneInfo(chapterId, nodeId) {
  const node = getNode(chapterId, nodeId)
  if (!node) return null
  return node.scene || null
}

/**
 * 获取场景可交互物品
 */
export function getInteractiveItems(chapterId, nodeId) {
  const node = getNode(chapterId, nodeId)
  if (!node) return []
  return node.interactiveItems || []
}

/**
 * 处理选择结果
 * 兼容多种字段格式：
 *   - favorChange/knotChange (原始格式)
 *   - effects: { favor, knot } (chapter3/4/5格式)
 *   - effect: { favor, knot } (chapter2格式)
 *   - setFlags (原始格式)
 *   - flags: { key: value } (chapter4/5格式)
 *   - unlockClues (原始格式)
 *   - clues: [...] (chapter3格式)
 *   - triggerMemory: string | { memoryId, memoryChapter?, title?, description? }
 */
export function processChoice(choice, gameStore) {
  // 更新数值 —— 兼容三种格式
  let favorChange = 0
  let knotChange = 0

  if (choice.favorChange !== undefined || choice.knotChange !== undefined) {
    // 原始格式: favorChange / knotChange
    favorChange = choice.favorChange || 0
    knotChange = choice.knotChange || 0
  } else if (choice.effects) {
    // chapter3/4/5格式: effects: { favor, knot }
    favorChange = choice.effects.favor || 0
    knotChange = choice.effects.knot || 0
  } else if (choice.effect) {
    // chapter2格式: effect: { favor, knot }
    favorChange = choice.effect.favor || 0
    knotChange = choice.effect.knot || 0
  }

  if (favorChange !== 0 || knotChange !== 0) {
    gameStore.updateValues(favorChange, knotChange)
  }

  // 收集线索 —— 兼容两种格式
  if (choice.unlockClues) {
    choice.unlockClues.forEach(clueId => gameStore.collectClue(clueId))
  }
  if (choice.clues) {
    choice.clues.forEach(clueId => gameStore.collectClue(clueId))
  }

  // 解锁回忆
  if (choice.unlockMemory) {
    gameStore.unlockMemory(choice.unlockMemory)
  }

  // 设置分支标记 —— 兼容两种格式
  if (choice.setFlags) {
    Object.entries(choice.setFlags).forEach(([key, value]) => {
      gameStore.setBranchFlag(key, value)
    })
  }
  if (choice.flags) {
    Object.entries(choice.flags).forEach(([key, value]) => {
      gameStore.setBranchFlag(key, value)
    })
  }

  // 记录选择
  gameStore.recordChoice(gameStore.currentNodeId, choice.id)

  // 跳转到下一个节点
  if (choice.nextNode) {
    gameStore.advanceTo(choice.nextNode)
  }

  // 切换章节
  if (choice.nextChapter) {
    gameStore.setChapter(choice.nextChapter)
  }

  // 触发回忆 —— 兼容字符串和对象格式
  if (choice.triggerMemory) {
    if (typeof choice.triggerMemory === 'string') {
      // 原始格式: triggerMemory: 'memoryNodeId'
      return { type: 'memory', memoryNodeId: choice.triggerMemory }
    } else if (typeof choice.triggerMemory === 'object') {
      // chapter3/4格式: triggerMemory: { memoryId, memoryChapter, title, description }
      return {
        type: 'memory',
        memoryNodeId: choice.triggerMemory.memoryId || choice.triggerMemory.id,
        memoryChapter: choice.triggerMemory.memoryChapter,
        title: choice.triggerMemory.title,
        description: choice.triggerMemory.description,
      }
    }
  }

  return { type: 'advance' }
}

export default {
  registerChapter,
  getNode,
  getDialogues,
  getChoices,
  getNodeType,
  getSceneInfo,
  getInteractiveItems,
  processChoice,
}
