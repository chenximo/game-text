/**
 * 第一卷：不得不加的好友申请
 * 时间：实习第一周，项目启动会
 */

const chapter1 = {
  // ====== 第一卷开始 - 章节标题（男主视角入口） ======
  ch1_male_start: {
    type: 'dialogue',
    showChapterTitle: true,
    chapterTitle: '不得不加的好友申请',
    chapterSubtitle: '第一卷 · 实习第一周',
    nextNode: 'ch1_male_project_kickoff',
  },

  // ====== 第一卷开始 - 章节标题（女主视角入口） ======
  ch1_female_start: {
    type: 'dialogue',
    showChapterTitle: true,
    chapterTitle: '不得不加的好友申请',
    chapterSubtitle: '第一卷 · 实习第一周',
    nextNode: 'ch1_female_project_kickoff',
  },

  // ====== 通用入口（从序章跳转） ======
  ch1_start: {
    type: 'dialogue',
    showChapterTitle: true,
    chapterTitle: '不得不加的好友申请',
    chapterSubtitle: '第一卷 · 实习第一周',
    perspectives: {
      male: { nextNode: 'ch1_male_project_kickoff' },
      female: { nextNode: 'ch1_female_project_kickoff' },
    },
    nextNode: 'ch1_male_project_kickoff', // fallback
  },

  // ====== 男主视角：项目启动会 ======
  ch1_male_project_kickoff: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 项目会议室', time: '2024年6月 · 周三上午' },
    interactiveItems: [
      {
        id: 'item_project_doc',
        icon: '📄',
        hint: '星芒计划方案书',
        x: '75%',
        y: '25%',
        triggerDialogue: [
          { type: 'inner', speaker: '内心', text: '项目名字叫「星芒计划」……挺好听的。' },
          { type: 'inner', speaker: '内心', text: '不知道苏晚负责的那部分是什么。' },
          { type: 'inner', speaker: '内心', text: '……你在想什么。专心看方案。' },
        ],
      },
    ],
    dialogues: [
      { type: 'narration', text: '周三上午，项目会议室。' },
      { type: 'narration', text: '「星芒计划」项目启动会，二十多号人围坐在长桌两侧。' },
      { type: 'narration', text: '你坐在技术部那一侧，她坐在对面的市场部一侧。' },
      { type: 'narration', text: '隔着一整张会议桌的距离，你们偶尔对视，又迅速移开。' },
      { speaker: '项目经理', text: '「好，跨部门对接名单确认一下——技术部核心开发对接人，林屿。市场部需求对接人，苏晚。」' },
      { speaker: '项目经理', text: '「你们俩负责全周期的需求沟通、方案对接和落地跟进，后续有什么问题直接一对一沟通。」' },
      { type: 'inner', speaker: '内心', text: '一对一沟通……' },
      { type: 'inner', speaker: '内心', text: '和苏晚。' },
      { speaker: '项目经理', text: '「对了，你们先互加微信，基础需求别在大群刷屏，私下同步就行。」' },
      { type: 'narration', text: '散会后，我拿着手机，盯着微信通讯录发呆。' },
    ],
    nextNode: 'ch1_male_wechat_moment',
  },

  // ====== 女主视角：项目启动会 ======
  ch1_female_project_kickoff: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 项目会议室', time: '2024年6月 · 周三上午' },
    interactiveItems: [
      {
        id: 'item_wechat_group',
        icon: '💬',
        hint: '项目群消息',
        x: '30%',
        y: '30%',
        triggerDialogue: [
          { type: 'inner', speaker: '内心', text: '群里已经有人在发消息了。林屿的头像是一只猫……' },
          { type: 'inner', speaker: '内心', text: '你想起高中时他捡过一只流浪猫，你们一起在学校后门喂过它。' },
          { type: 'inner', speaker: '内心', text: '那只猫后来被他带回家了。他给它取名叫什么来着……' },
          { type: 'inner', speaker: '内心', text: '……算了，和你没关系。' },
        ],
        unlockClue: 'clue_stray_cat',
      },
    ],
    dialogues: [
      { type: 'narration', text: '周三上午，项目会议室。' },
      { type: 'narration', text: '「星芒计划」项目启动会，你坐在市场部这一侧。' },
      { type: 'narration', text: '一抬头就能看到对面的林屿，正低头翻方案书，表情很认真。' },
      { type: 'inner', speaker: '内心', text: '他做事还是那么专注。高中的时候他解数学题也是这个表情……' },
      { type: 'inner', speaker: '内心', text: '别看了。' },
      { speaker: '项目经理', text: '「跨部门对接名单——技术部核心开发对接人，林屿。市场部需求对接人，苏晚。」' },
      { speaker: '项目经理', text: '「你们俩后续一对一对接，有什么问题直接沟通。」' },
      { type: 'inner', speaker: '内心', text: '……一对一？' },
      { type: 'inner', speaker: '内心', text: '命运这是什么意思。' },
      { speaker: '项目经理', text: '「先互加微信，基础需求私下同步。」' },
      { type: 'narration', text: '散会后，你坐在工位上，看着手机里的项目群。' },
      { type: 'narration', text: '他的微信头像是一只猫。和高中时他捡的那只，好像不太一样。' },
      { type: 'inner', speaker: '内心', text: '他会先发好友申请吗……还是我该先发？' },
    ],
    nextNode: 'ch1_female_wechat_moment',
  },

  // ====== 男主视角：微信加好友 - 选择节点 ======
  ch1_male_wechat_moment: {
    type: 'dialogue',
    scene: { id: 'wechat', name: '微信', time: '' },
    dialogues: [
      { type: 'narration', text: '我盯着群里苏晚的头像。' },
      { type: 'narration', text: '是一片海。和高中时她用的头像一模一样。' },
      { type: 'inner', speaker: '内心', text: '四年了，她还是喜欢海。' },
      { type: 'narration', text: '我的手指在「添加好友」的按钮上反复悬停。' },
      { type: 'inner', speaker: '内心', text: '上一次加她微信，是高二下学期。她回了一个笑脸。' },
      { type: 'inner', speaker: '内心', text: '上一次被她拉黑，是高考后。' },
      { type: 'inner', speaker: '内心', text: '这一次……' },
    ],
    choices: [
      {
        id: 'add_active',
        text: '主动发送好友申请',
        favorChange: 2,
        knotChange: -1,
        nextNode: 'ch1_male_add_active',
        setFlags: { ch1_wechat_choice: 'active' },
        unlockMemory: 'memory_note_promise',
      },
      {
        id: 'add_wait',
        text: '等她先发好友申请',
        favorChange: 0,
        knotChange: 0,
        nextNode: 'ch1_male_add_wait',
        setFlags: { ch1_wechat_choice: 'wait' },
      },
      {
        id: 'add_reject',
        text: '不想加，让项目经理转达',
        favorChange: -5,
        knotChange: 5,
        nextNode: 'ch1_male_add_reject',
        setFlags: { ch1_wechat_choice: 'reject' },
        unlockMemory: 'memory_blocked_wechat',
      },
    ],
  },

  // ====== 女主视角：微信加好友 - 选择节点 ======
  ch1_female_wechat_moment: {
    type: 'dialogue',
    scene: { id: 'wechat', name: '微信', time: '' },
    dialogues: [
      { type: 'narration', text: '我盯着群里林屿的头像。' },
      { type: 'narration', text: '一只橘猫。不是高中时那只黑白的，换了一只。' },
      { type: 'inner', speaker: '内心', text: '他以前说想养一屋子的猫。看来后来真的养了。' },
      { type: 'narration', text: '我在等——等他先发好友申请。' },
      { type: 'narration', text: '五分钟过去了，他没有动静。' },
      { type: 'inner', speaker: '内心', text: '他不会主动的。他从来都不会主动。' },
      { type: 'inner', speaker: '内心', text: '……那我呢？我要主动吗？' },
    ],
    choices: [
      {
        id: 'add_active',
        text: '主动发送好友申请',
        favorChange: 2,
        knotChange: -1,
        nextNode: 'ch1_female_add_active',
        setFlags: { ch1_wechat_choice: 'active' },
        unlockMemory: 'memory_note_promise',
      },
      {
        id: 'add_wait',
        text: '继续等他先发',
        favorChange: 0,
        knotChange: 0,
        nextNode: 'ch1_female_add_wait',
        setFlags: { ch1_wechat_choice: 'wait' },
      },
      {
        id: 'add_reject',
        text: '不想加他，让经理协调',
        favorChange: -5,
        knotChange: 5,
        nextNode: 'ch1_female_add_reject',
        setFlags: { ch1_wechat_choice: 'reject' },
        unlockMemory: 'memory_blocked_wechat',
      },
    ],
  },

  // ====== 男主 - 主动加好友 ======
  ch1_male_add_active: {
    type: 'dialogue',
    dialogues: [
      { type: 'narration', text: '我深吸一口气，点了「添加好友」。' },
      { type: 'narration', text: '备注写了：「我是林屿，星芒计划项目对接」。' },
      { type: 'inner', speaker: '内心', text: '我删掉了三遍才发出去。第一遍写的是「好久不见」，第二遍写的是「林屿」，最终写了最公式化的那个。' },
      { type: 'narration', text: '三秒钟。' },
      { type: 'narration', text: '她通过了。' },
      { type: 'inner', speaker: '内心', text: '……三秒。她是一直在等吗？' },
      { type: 'narration', text: '通过好友后没有任何寒暄，她直接发来了一条消息。' },
      { speaker: '苏晚', text: '「你好，我是苏晚，星芒计划市场对接人。基础需求文档我今天下班前发你，请查收。」' },
      { type: 'inner', speaker: '内心', text: '公式化得像模板。' },
      { type: 'inner', speaker: '内心', text: '但至少……我们又加回了好友。' },
      { speaker: '林屿', text: '「好的，收到。」' },
    ],
    nextNode: 'ch1_work_communication',
  },

  // ====== 男主 - 等她加好友 ======
  ch1_male_add_wait: {
    type: 'dialogue',
    dialogues: [
      { type: 'narration', text: '我放下手机，告诉自己不着急。' },
      { type: 'inner', speaker: '内心', text: '她会先发的。工作需要。' },
      { type: 'narration', text: '半小时后，微信弹出一条好友申请。' },
      { type: 'narration', text: '备注：「星芒计划市场对接 苏晚」。' },
      { type: 'inner', speaker: '内心', text: '她没有写名字。用的是最正式的称呼。' },
      { type: 'inner', speaker: '内心', text: '也对。现在我们只是同事。' },
      { type: 'narration', text: '我点了「通过」。' },
      { speaker: '苏晚', text: '「你好，基础需求文档今天下班前发你。」' },
      { speaker: '林屿', text: '「好。」' },
      { type: 'inner', speaker: '内心', text: '我打了三个字，删到只剩一个「好」。' },
    ],
    nextNode: 'ch1_work_communication',
  },

  // ====== 男主 - 拒绝加好友 ======
  ch1_male_add_reject: {
    type: 'dialogue',
    dialogues: [
      { type: 'narration', text: '我没有加她的微信，而是给项目经理发了消息。' },
      { speaker: '林屿', text: '「经理，需求对接的内容我通过项目群同步可以吗？」' },
      { type: 'narration', text: '十分钟后，项目经理打来了电话。' },
      { speaker: '项目经理', text: '「林屿，一对一对接你就直接加微信，细节沟通在大群刷屏不合适。这是工作要求，赶紧加。」' },
      { type: 'inner', speaker: '内心', text: '……' },
      { type: 'narration', text: '我被迫发出了好友申请。备注：「林屿，技术对接」。' },
      { type: 'narration', text: '她过了五分钟才通过。' },
      { type: 'narration', text: '通过后没有任何消息。我们的聊天窗口空白得像一张白纸。' },
      { type: 'inner', speaker: '内心', text: '我在躲什么呢。躲也躲不过去。' },
      { speaker: '苏晚', text: '「需求文档今天下班前发。」' },
      { speaker: '林屿', text: '「好。」' },
    ],
    triggerMemory: 'memory_blocked_wechat',
    nextNode: 'ch1_work_communication',
  },

  // ====== 女主 - 主动加好友 ======
  ch1_female_add_active: {
    type: 'dialogue',
    dialogues: [
      { type: 'narration', text: '你咬了咬嘴唇，点了「添加好友」。' },
      { type: 'narration', text: '备注写了：「苏晚，星芒计划市场对接」。' },
      { type: 'inner', speaker: '内心', text: '你本来想写「是我」，但觉得太奇怪了。你们已经不是四年前那个随口就能说「是我」的关系了。' },
      { type: 'narration', text: '他几乎是秒通过的。' },
      { type: 'inner', speaker: '内心', text: '这么快？他是不是一直在等……' },
      { type: 'inner', speaker: '内心', text: '别自作多情了。他可能只是正好在看手机。' },
      { speaker: '林屿', text: '「你好，收到。基础需求什么时候方便同步？」' },
      { type: 'inner', speaker: '内心', text: '他的第一句话是工作。意料之中。' },
      { speaker: '苏晚', text: '「今天下班前我把文档发你。」' },
      { speaker: '林屿', text: '「好。」' },
      { type: 'inner', speaker: '内心', text: '一个「好」字。和高中时他回你纸条时一样言简意赅。' },
    ],
    nextNode: 'ch1_work_communication',
  },

  // ====== 女主 - 等他加好友 ======
  ch1_female_add_wait: {
    type: 'dialogue',
    dialogues: [
      { type: 'narration', text: '你放下手机，假装在看需求文档。' },
      { type: 'inner', speaker: '内心', text: '他会先发的。他是技术对接人，他应该先发。' },
      { type: 'narration', text: '十分钟。二十分钟。半小时。' },
      { type: 'narration', text: '你的手机一直没响。' },
      { type: 'inner', speaker: '内心', text: '……他不会主动的。他从来都不会。' },
      { type: 'narration', text: '你深吸一口气，发出了好友申请。' },
      { type: 'narration', text: '备注：「星芒计划市场对接 苏晚」。' },
      { type: 'narration', text: '他通过了。没有任何额外的话。' },
      { speaker: '苏晚', text: '「你好，基础需求文档今天下班前发你。」' },
      { speaker: '林屿', text: '「好。」' },
      { type: 'inner', speaker: '内心', text: '一个字。他连多打一个标点的心情都没有吗。' },
    ],
    nextNode: 'ch1_work_communication',
  },

  // ====== 女主 - 拒绝加好友 ======
  ch1_female_add_reject: {
    type: 'dialogue',
    dialogues: [
      { type: 'narration', text: '你给项目经理发了消息，问能不能统一在群里沟通。' },
      { type: 'narration', text: '项目经理直接打来了电话。' },
      { speaker: '项目经理', text: '「苏晚，一对一对接就得加微信，这是工作流程。你和林屿抓紧加上，别耽误进度。」' },
      { type: 'inner', speaker: '内心', text: '……好吧。' },
      { type: 'narration', text: '你硬着头皮发出了好友申请。' },
      { type: 'narration', text: '他过了三分钟才通过。可能在犹豫。' },
      { type: 'narration', text: '通过之后，聊天窗口安静得像冬天的教室。' },
      { speaker: '苏晚', text: '「需求文档今天下班前发。」' },
      { speaker: '林屿', text: '「好。」' },
      { type: 'inner', speaker: '内心', text: '果然。我们之间只剩下工作了。' },
    ],
    triggerMemory: 'memory_blocked_wechat',
    nextNode: 'ch1_work_communication',
  },

  // ====== 加好友后的工作沟通 ======
  ch1_work_communication: {
    type: 'dialogue',
    scene: { id: 'wechat', name: '微信聊天', time: '实习第一周' },
    dialogues: [
      { type: 'narration', text: '添加好友后，你们开始了纯工作的沟通。' },
      { type: 'narration', text: '微信聊天记录里全是需求文档、修改意见、截止时间。' },
      { type: 'narration', text: '没有一句私人对话。' },
      { type: 'narration', text: '但每一次发送消息前，你都会反复修改措辞。' },
      { type: 'narration', text: '每一次收到对方的消息，心脏都会不受控制地加速。' },
      { type: 'inner', speaker: '内心', text: '你用了十分钟斟酌一句「收到，我看看」。' },
      { type: 'inner', speaker: '内心', text: '你很清楚，对其他同事你从来不会这样。' },
    ],
    nextNode: 'ch1_friday_document',
  },

  // ====== 周五：需求文档触发核心回忆 ======
  ch1_friday_document: {
    type: 'dialogue',
    scene: { id: 'office', name: '工位', time: '2024年6月 · 周五傍晚' },
    interactiveItems: [
      {
        id: 'item_coffee_cup',
        icon: '☕',
        hint: '桌上的咖啡杯',
        x: '20%',
        y: '40%',
        triggerDialogue: [
          { type: 'inner', speaker: '内心', text: '下午的咖啡已经凉了。你盯着杯子发呆，脑子里全是刚才那三个字。' },
          { type: 'inner', speaker: '内心', text: '「麻烦了」。' },
          { type: 'inner', speaker: '内心', text: '她以前不说「麻烦了」。她说「麻烦啦」。' },
          { type: 'inner', speaker: '内心', text: '一字之差。四年。' },
        ],
        unlockClue: 'clue_mafanle',
      },
    ],
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '周五下班前，微信弹出一条消息。' },
          { speaker: '苏晚', text: '「最终版需求文档发你了，麻烦了，辛苦你周末看一下。」' },
          { type: 'narration', text: '你盯着「麻烦了」三个字，愣了很久。' },
          { type: 'inner', speaker: '内心', text: '「麻烦了」。' },
          { type: 'inner', speaker: '内心', text: '高中的时候，她传纸条让你帮忙讲题，结尾永远写的是「麻烦啦」。' },
          { type: 'inner', speaker: '内心', text: '你每次都会在纸条背面画一个笑脸，写着「不麻烦」。' },
          { type: 'inner', speaker: '内心', text: '现在变成了「麻烦了」。多了一个句号，少了一个语气词。' },
          { type: 'inner', speaker: '内心', text: '像是同一个人，又像是完全不同的人。' },
          { speaker: '林屿', text: '「收到。」' },
          { type: 'inner', speaker: '内心', text: '你打了又删，删了又打。最后只发了两个字。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '周五下班前，你把最终版需求文档发给了林屿。' },
          { type: 'narration', text: '手指打完最后一个字，你停住了。' },
          { type: 'inner', speaker: '内心', text: '结尾该怎么写？「辛苦了」太客气，「谢谢」太生疏。' },
          { type: 'narration', text: '你打了「麻烦啦」，盯着看了三秒钟，把「啦」改成了「了」。' },
          { speaker: '苏晚', text: '「最终版需求文档发你了，麻烦了，辛苦你周末看一下。」' },
          { type: 'inner', speaker: '内心', text: '「麻烦啦」是你高中时对他说的。' },
          { type: 'inner', speaker: '内心', text: '「麻烦了」是你现在对同事说的。' },
          { type: 'inner', speaker: '内心', text: '他不会注意到的。这只是一个语气词的差别。' },
          { type: 'narration', text: '他回了一条：「收到。」' },
          { type: 'inner', speaker: '内心', text: '两个字。他还是那么惜字如金。' },
        ],
      },
    },
    triggerMemory: 'memory_passing_notes',
    nextNode: 'ch1_weekend_document_review',
  },

  // ====== 周末：审查需求文档 - 选择节点 ======
  ch1_weekend_document_review: {
    type: 'dialogue',
    scene: { id: 'office', name: '出租屋', time: '2024年6月 · 周六下午' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '周末，你在出租屋里打开了需求文档。' },
          { type: 'narration', text: '看了两个小时，发现里面有几处明显的逻辑漏洞，会影响后续开发。' },
          { type: 'inner', speaker: '内心', text: '这几个地方不改的话，后面技术实现会有很大问题。' },
          { type: 'inner', speaker: '内心', text: '需要告诉她。但该怎么说？' },
          { type: 'inner', speaker: '内心', text: '直接说她写的有问题？太生硬了。' },
          { type: 'inner', speaker: '内心', text: '可要是不说……项目进度会受影响。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '周末你在家加班改方案，下午手机震了一下。' },
          { type: 'narration', text: '是林屿发来的消息。' },
          { type: 'inner', speaker: '内心', text: '他这么快就看完了？' },
        ],
      },
    },
    choices: [
      {
        id: 'doc_direct',
        text: '直接在文档标注修改意见，只聊工作',
        favorChange: 1,
        knotChange: 0,
        nextNode: 'ch1_doc_direct',
        setFlags: { ch1_doc_choice: 'direct' },
      },
      {
        id: 'doc_gentle',
        text: '私聊委婉提醒，顺便问她是不是周末太累了',
        favorChange: 2,
        knotChange: -1,
        nextNode: 'ch1_doc_gentle',
        setFlags: { ch1_doc_choice: 'gentle' },
      },
      {
        id: 'doc_manager',
        text: '反馈给项目经理，让经理转达',
        favorChange: -3,
        knotChange: 3,
        nextNode: 'ch1_doc_manager',
        setFlags: { ch1_doc_choice: 'manager' },
      },
    ],
  },

  // ====== 选择1：直接标注修改 ======
  ch1_doc_direct: {
    type: 'dialogue',
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '你把修改意见直接标注在文档里，截图发给了她。' },
          { speaker: '林屿', text: '「这里有几个地方我标了一下，你看看。」' },
          { type: 'narration', text: '她过了一会回复。' },
          { speaker: '苏晚', text: '「嗯，看到了，谢谢。」' },
          { type: 'inner', speaker: '内心', text: '语气很公式化。和她对其他同事说的一模一样。' },
          { type: 'inner', speaker: '内心', text: '你也不知道自己在期待什么。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '他发来了标注后的文档截图，说有几个地方需要修改。' },
          { type: 'narration', text: '你仔细看了看，确实有几处逻辑漏洞，是你赶工时遗漏的。' },
          { type: 'inner', speaker: '内心', text: '他看得很仔细。高中时帮你改作文也是这样，会在旁边画小箭头标注。' },
          { speaker: '苏晚', text: '「嗯，看到了，谢谢。」' },
          { type: 'inner', speaker: '内心', text: '你打了三遍才定稿。第一遍写的是「嗯嗯好的谢谢你」，太亲近了。第二遍写的是「收到」，太冷了。' },
        ],
      },
    },
    nextNode: 'ch1_week_end',
  },

  // ====== 选择2：委婉提醒 ======
  ch1_doc_gentle: {
    type: 'dialogue',
    perspectives: {
      male: {
        dialogues: [
          { speaker: '林屿', text: '「文档看了，有几个小地方可以优化一下。」' },
          { speaker: '林屿', text: '「你是不是周末又加班了？别太累了。」' },
          { type: 'inner', speaker: '内心', text: '发出去的瞬间就后悔了。最后一句话太多余了。' },
          { type: 'inner', speaker: '内心', text: '她会不会觉得你在多管闲事。' },
          { type: 'narration', text: '她过了好一会才回复。' },
          { speaker: '苏晚', text: '「谢谢，我改一下。」' },
          { speaker: '苏晚', text: '「嗯，周末有点忙。」' },
          { type: 'inner', speaker: '内心', text: '她回了。语气比之前柔和了一点。' },
          { type: 'inner', speaker: '内心', text: '只是一点。但你捕捉到了。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '他发来了修改意见，然后……问你是不是周末加班太累了。' },
          { type: 'inner', speaker: '内心', text: '……' },
          { type: 'inner', speaker: '内心', text: '他在关心你？' },
          { type: 'inner', speaker: '内心', text: '不。他只是客气。同事之间的客气。' },
          { type: 'inner', speaker: '内心', text: '……但他对其他同事也会这样吗？' },
          { speaker: '苏晚', text: '「谢谢，我改一下。」' },
          { type: 'narration', text: '你犹豫了很久，加了一句。' },
          { speaker: '苏晚', text: '「嗯，周末有点忙。」' },
          { type: 'inner', speaker: '内心', text: '你没有问他周末在干嘛。你不想知道。' },
          { type: 'inner', speaker: '内心', text: '……你骗谁呢。' },
        ],
      },
    },
    nextNode: 'ch1_week_end',
  },

  // ====== 选择3：反馈给经理 ======
  ch1_doc_manager: {
    type: 'dialogue',
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '你把修改意见整理好，发给了项目经理，让他统一转达。' },
          { type: 'inner', speaker: '内心', text: '这样比较正式。也比较……安全。' },
          { type: 'narration', text: '周一上班后，你听到苏晚在和同事说话。' },
          { speaker: '苏晚', text: '「经理说技术那边对需求文档有修改意见……」' },
          { type: 'narration', text: '她的声音很平静，但你能听出来一丝不自然。' },
          { type: 'inner', speaker: '内心', text: '她知道是你提的了。你们明明可以直接沟通的。' },
          { type: 'inner', speaker: '内心', text: '但你选择绕了一大圈。' },
          { type: 'inner', speaker: '内心', text: '就像当年那样。什么都不说，什么都靠别人转达。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '周一上班，经理转发了一份文档修改意见给你。' },
          { speaker: '项目经理', text: '「苏晚，技术部那边对需求文档有些修改建议，你看下。」' },
          { type: 'narration', text: '你看了一眼修改意见的细致程度，就知道是谁写的。' },
          { type: 'inner', speaker: '内心', text: '他连直接和你说一句都不愿意吗。' },
          { type: 'inner', speaker: '内心', text: '非要绕一圈让经理转达。' },
          { type: 'inner', speaker: '内心', text: '……他是在刻意保持距离。就像四年前那样。' },
          { type: 'inner', speaker: '内心', text: '算了。反正只是工作。' },
        ],
      },
    },
    nextNode: 'ch1_week_end',
  },

  // ====== 第一周结束 ======
  ch1_week_end: {
    type: 'chapter_end',
    scene: { id: 'office', name: '出租屋', time: '周日晚上' },
    dialogues: [
      { type: 'narration', text: '就这样，实习的第一周过去了。' },
      { type: 'narration', text: '你们的微信聊天记录里，全是需求文档、修改意见、截止日期。' },
      { type: 'narration', text: '没有一句私人对话。没有一个多余的表情。' },
      { type: 'narration', text: '但你翻着聊天记录，反复看了很多遍。' },
      { type: 'narration', text: '就好像在那些公式化的语句之间，藏着什么你还没有读懂的东西。' },
      { type: 'inner', speaker: '内心', text: '或许只是你的错觉。' },
      { type: 'inner', speaker: '内心', text: '……或许不是。' },
      { type: 'narration', text: '窗外的夏风带着夜晚的凉意吹进来。你关掉手机，闭上了眼。' },
      { type: 'narration', text: '——第一卷 · 完——' },
    ],
    nextChapter: 'chapter2',
    nextNodeId: 'ch2_start',
  },

  // ====== 回忆碎片：传纸条（核心固定回忆，由"麻烦了"触发） ======
  memory_passing_notes: {
    type: 'dialogue',
    scene: { id: 'classroom', name: '高二教室 · 晚自习', time: '2019年11月' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '晚自习，教室很安静，只有笔尖在纸上沙沙的声音。' },
          { type: 'narration', text: '你感觉前桌有什么东西递过来——是一张折叠的纸条。' },
          { type: 'narration', text: '你打开纸条，上面写着：' },
          { speaker: '纸条', text: '「林屿，第三题选择题不会，帮我讲一下嘛？麻烦啦 ——苏晚」' },
          { type: 'narration', text: '你笑了一下，翻到纸条背面。' },
          { type: 'narration', text: '你画了一个笑脸，旁边写了两个字。' },
          { speaker: '纸条', text: '「不麻烦 :)」' },
          { type: 'narration', text: '你把纸条递回去，她回头看了你一眼，脸红了。' },
          { type: 'narration', text: '你也红了。' },
          { type: 'inner', speaker: '内心', text: '从那以后，她的纸条结尾永远是「麻烦啦」，而你的回复永远是「不麻烦」。' },
          { type: 'inner', speaker: '内心', text: '那是你们之间最隐秘的暗号。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '晚自习，你写了一张纸条，偷偷往后桌递。' },
          { speaker: '纸条', text: '「林屿，第三题帮我讲一下嘛？麻烦啦 ——苏晚」' },
          { type: 'narration', text: '其实你会做。你只是想找个借口和他说话。' },
          { type: 'narration', text: '纸条递回来了，你打开一看。' },
          { type: 'narration', text: '他画了一个笑脸，旁边写着——' },
          { speaker: '纸条', text: '「不麻烦 :)」' },
          { type: 'narration', text: '你的心跳漏了一拍。' },
          { type: 'narration', text: '你回头看了他一眼，他正好也在看你。' },
          { type: 'narration', text: '两个人都红了脸，赶紧低下头假装写作业。' },
          { type: 'inner', speaker: '内心', text: '从那天起，你的纸条结尾永远带着「麻烦啦」。' },
          { type: 'inner', speaker: '内心', text: '因为你知道，他一定会回「不麻烦」。' },
          { type: 'inner', speaker: '内心', text: '那是只有你们两个人才懂的暗号。' },
        ],
      },
    },
    unlockClues: ['clue_passing_notes'],
    nextNode: '_memory_exit',
  },

  // ====== 回忆碎片：约定看海（主动加好友触发） ======
  memory_note_promise: {
    type: 'dialogue',
    scene: { id: 'classroom', name: '高三教室 · 晚自习', time: '2020年2月' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '高三的晚自习，教室里弥漫着紧张的气氛。' },
          { type: 'narration', text: '你偷偷递了一张纸条给苏晚。' },
          { speaker: '纸条', text: '「高考完了我们去看海吧。就我们两个。」' },
          { type: 'narration', text: '她看完纸条，回头看了你一眼，眼睛亮亮的。' },
          { type: 'narration', text: '她在纸条上认真地写了回复，递了回来。' },
          { speaker: '纸条', text: '「好！说好了不许反悔。我要去那个有灯塔的海滩，你查查路线 ——麻烦啦 :)」' },
          { type: 'inner', speaker: '内心', text: '你把那张纸条夹在了课本里，小心翼翼地保存着。' },
          { type: 'inner', speaker: '内心', text: '你不知道，那个约定，永远没有实现的那天。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '高三的晚自习，后桌递来了一张纸条。' },
          { speaker: '纸条', text: '「高考完了我们去看海吧。就我们两个。」' },
          { type: 'narration', text: '你看着那几个字，心跳得很快。' },
          { type: 'narration', text: '你在纸条上写了回复，字写得比平时好看很多。' },
          { speaker: '纸条', text: '「好！说好了不许反悔。我要去有灯塔的海滩 ——麻烦啦 :)」' },
          { type: 'narration', text: '你回头看他的时候，他正笑着冲你点头。' },
          { type: 'narration', text: '那是高三最灰暗的日子里，最明亮的一个瞬间。' },
          { type: 'inner', speaker: '内心', text: '后来你才知道，有些约定，说出口的时候，就已经是最完整的样子了。' },
        ],
      },
    },
    unlockClues: ['clue_sea_promise'],
    nextNode: '_memory_exit',
  },

  // ====== 回忆碎片：好友申请被拒（拒绝加好友触发） ======
  memory_blocked_wechat: {
    type: 'dialogue',
    scene: { id: 'road', name: '林屿家', time: '2020年7月 · 高考结束后' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '高考结束后的第三天，你从医院回来，终于有时间看手机。' },
          { type: 'narration', text: '你翻开和苏晚的聊天，最后一条消息还停在一个月前。' },
          { type: 'narration', text: '你打了一行字：「苏晚，我有话想跟你说。」' },
          { type: 'narration', text: '发送失败。' },
          { type: 'inner', speaker: '内心', text: '什么意思？' },
          { type: 'narration', text: '你试着发好友申请。' },
          { type: 'narration', text: '「对方已将你加入黑名单。」' },
          { type: 'narration', text: '……' },
          { type: 'narration', text: '你盯着屏幕，很久很久。' },
          { type: 'inner', speaker: '内心', text: '她拉黑了你。' },
          { type: 'inner', speaker: '内心', text: '也对。你活该。' },
          { type: 'narration', text: '你又发了一次好友申请。又一次。又一次。' },
          { type: 'narration', text: '全部失败。她已经把你从她的世界里彻底删除了。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '高考结束的那天晚上，你拉黑了林屿的微信。' },
          { type: 'narration', text: '手指按下「加入黑名单」的时候，眼泪啪嗒啪嗒地掉在屏幕上。' },
          { type: 'inner', speaker: '内心', text: '他不要你了。他有别人了。他再也不会回你纸条了。' },
          { type: 'narration', text: '拉黑之后，你把和他的聊天记录删了。' },
          { type: 'narration', text: '但你删不掉那些纸条。你把它们都锁在了日记本里。' },
          { type: 'narration', text: '后来的四年，你换了三部手机，但从来没有解除过那个黑名单。' },
          { type: 'inner', speaker: '内心', text: '你告诉自己，忘了他。' },
          { type: 'inner', speaker: '内心', text: '可你的微信头像，一直都是那片海。' },
          { type: 'inner', speaker: '内心', text: '你答应他要一起去看的那片海。' },
        ],
      },
    },
    unlockClues: ['clue_blocked_wechat', 'clue_sea_avatar'],
    nextNode: '_memory_exit',
  },

  // ====== 回忆退出标记（复用） ======
  _memory_exit: {
    type: 'memory_exit',
    dialogues: [
      { type: 'narration', text: '……' },
      { type: 'narration', text: '回忆的画面渐渐褪去，你回到了现在。' },
    ],
  },
}

export default chapter1
