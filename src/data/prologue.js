/**
 * 序章：入职日的无声重逢
 * 时间：2024年6月，实习第一天，新人培训
 */

const prologue = {
  // ====== 序章开始 - 章节标题 ======
  prologue_male_start: {
    type: 'dialogue',
    showChapterTitle: true,
    chapterTitle: '入职日的无声重逢',
    chapterSubtitle: '序章 · 2024年6月',
    nextNode: 'prologue_male_entering',
  },

  prologue_female_start: {
    type: 'dialogue',
    showChapterTitle: true,
    chapterTitle: '入职日的无声重逢',
    chapterSubtitle: '序章 · 2024年6月',
    nextNode: 'prologue_female_entering',
  },

  // ====== 男主视角：进入培训室 ======
  prologue_male_entering: {
    type: 'dialogue',
    scene: { id: 'training', name: '星芒互娱 · 新人培训室', time: '2024年6月 · 周一上午' },
    dialogues: [
      { type: 'narration', text: '夏天的阳光从落地窗洒进来，培训室里坐了十几个新面孔。' },
      { type: 'narration', text: '我拿着入职手册，找了个角落的位置坐下。' },
      { type: 'inner', speaker: '内心', text: '新的开始，新的城市。把过去的那些事，都留在过去吧。' },
      { type: 'narration', text: '我低头翻了两页入职手册，培训室的门又被推开了。' },
      { type: 'narration', text: '我无意间抬头——' },
      { type: 'narration', text: '……' },
      { type: 'inner', speaker: '内心', text: '是苏晚。' },
      { type: 'narration', text: '她穿着简约的白衬衫，头发留长了，褪去了高中的青涩，变得干练又陌生。' },
      { type: 'narration', text: '她的目光扫过全场，和我四目相对的瞬间，脚步顿了一下。' },
      { type: 'narration', text: '随即面无表情地移开视线，找了一个离我最远的位置坐下。' },
      { type: 'inner', speaker: '内心', text: '四年了。她还是喜欢穿白衬衫。' },
      { type: 'inner', speaker: '内心', text: '……不对，我不应该注意到这些。' },
    ],
    nextNode: 'prologue_male_training',
  },

  // ====== 女主视角：进入培训室 ======
  prologue_female_entering: {
    type: 'dialogue',
    scene: { id: 'training', name: '星芒互娱 · 新人培训室', time: '2024年6月 · 周一上午' },
    dialogues: [
      { type: 'narration', text: '我深呼一口气，推开了培训室的门。' },
      { type: 'narration', text: '新的城市，新的工作，新的生活。考研失败又怎样，一切从头开始。' },
      { type: 'narration', text: '目光扫过全场，在角落看到了一个熟悉的身影。' },
      { type: 'narration', text: '……' },
      { type: 'inner', speaker: '内心', text: '林屿？' },
      { type: 'narration', text: '他比高中时高了一点，褪去了少年的稚气，穿着黑色的T恤，眉眼间多了几分沉稳，正低头看着入职手册。' },
      { type: 'narration', text: '他抬眼和我对视。' },
      { type: 'narration', text: '我心脏猛地一缩，立刻移开视线，快步走到了离他最远的位置坐下。' },
      { type: 'inner', speaker: '内心', text: '怎么会在这里……' },
      { type: 'inner', speaker: '内心', text: '不，这只是巧合。四年了，过去的事已经过去了。' },
      { type: 'inner', speaker: '内心', text: '我不再是那个为他哭红眼的苏晚了。' },
    ],
    nextNode: 'prologue_female_training',
  },

  // ====== 男主视角：培训中 ======
  prologue_male_training: {
    type: 'dialogue',
    scene: { id: 'training', name: '培训室', time: '' },
    interactiveItems: [
      {
        id: 'item_badge',
        icon: '🪪',
        hint: '她的工牌',
        x: '70%',
        y: '30%',
        triggerDialogue: [
          { type: 'inner', speaker: '内心', text: '她的工牌上写着「市场部 · 苏晚」。市场部……' },
          { type: 'inner', speaker: '内心', text: '我不自觉地握紧了自己的工牌——「技术部 · 林屿」。' },
        ],
      },
    ],
    dialogues: [
      { type: 'narration', text: '培训全程，我都在努力看着PPT，不让自己的视线飘到左后方。' },
      { type: 'narration', text: '但我知道，她偶尔也在看我。' },
      { type: 'narration', text: '那种熟悉的感觉，就像高中课堂上，我们隔着一排座位，用余光捕捉彼此。' },
      { type: 'inner', speaker: '内心', text: '专心听培训。这里是公司，不是高二教室。' },
      { type: 'narration', text: '培训结束，HR站在讲台上公布部门分配。' },
      { speaker: 'HR', text: '「……星芒计划项目组，技术部对接人林屿，市场部对接人苏晚。你们未来三个月会有大量工作交集，请尽快建立对接关系。」' },
      { type: 'inner', speaker: '内心', text: '……' },
      { type: 'inner', speaker: '内心', text: '三个月。大量工作交集。' },
      { type: 'inner', speaker: '内心', text: '命运是不是在开玩笑。' },
    ],
    nextNode: 'prologue_male_elevator_encounter',
  },

  // ====== 女主视角：培训中 ======
  prologue_female_training: {
    type: 'dialogue',
    scene: { id: 'training', name: '培训室', time: '' },
    interactiveItems: [
      {
        id: 'item_handbook',
        icon: '📋',
        hint: '他的入职手册',
        x: '25%',
        y: '35%',
        triggerDialogue: [
          { type: 'inner', speaker: '内心', text: '他在入职手册上做了密密麻麻的笔记，字迹变得工整了不少。' },
          { type: 'inner', speaker: '内心', text: '高中的时候，他的字跟狗爬似的，每次传纸条我都要猜半天。' },
          { type: 'inner', speaker: '内心', text: '……我在想什么。' },
        ],
      },
    ],
    dialogues: [
      { type: 'narration', text: '我强迫自己盯着PPT的内容，一个字一个字地看。' },
      { type: 'narration', text: '但我控制不住自己的余光。它像是有自己的意志，一次次飘向右前方那个角落。' },
      { type: 'inner', speaker: '内心', text: '不要看他。专心听培训。' },
      { type: 'narration', text: '培训结束，HR站在讲台上公布部门分配。' },
      { speaker: 'HR', text: '「……星芒计划项目组，技术部对接人林屿，市场部对接人苏晚。你们未来三个月会有大量工作交集，请尽快建立对接关系。」' },
      { type: 'inner', speaker: '内心', text: '……什么？' },
      { type: 'inner', speaker: '内心', text: '三个月……和他一对一对接？' },
      { type: 'inner', speaker: '内心', text: '我感觉到他的目光投了过来，但我没有回头。' },
    ],
    nextNode: 'prologue_female_elevator_encounter',
  },

  // ====== 男主视角：电梯口相遇 - 选择节点 ======
  prologue_male_elevator_encounter: {
    type: 'dialogue',
    scene: { id: 'elevator', name: '公司电梯口', time: '' },
    dialogues: [
      { type: 'narration', text: '培训结束，人群陆续散去。我收拾好东西走向电梯口。' },
      { type: 'narration', text: '电梯门口，她也在等电梯。' },
      { type: 'narration', text: '只有我们两个人。' },
      { type: 'narration', text: '空气安静得有些窒息，只听到电梯运行的嗡嗡声。' },
      { type: 'inner', speaker: '内心', text: '该说点什么吗……还是假装没看到？' },
    ],
    choices: [
      {
        id: 'greet',
        text: '主动开口："好久不见，苏晚。"',
        favorChange: 3,
        knotChange: 0,
        nextNode: 'prologue_male_greet',
        setFlags: { prologue_choice: 'greet' },
        unlockMemory: 'memory_first_meet',
      },
      {
        id: 'nod',
        text: '点头示意，沉默等电梯',
        favorChange: 1,
        knotChange: 0,
        nextNode: 'prologue_male_nod',
        setFlags: { prologue_choice: 'nod' },
        unlockMemory: 'memory_graduation_avoid',
      },
      {
        id: 'avoid',
        text: '假装没看见，等下一趟电梯',
        favorChange: -1,
        knotChange: 1,
        nextNode: 'prologue_male_avoid',
        setFlags: { prologue_choice: 'avoid' },
        unlockMemory: 'memory_cold_war_corridor',
      },
    ],
  },

  // ====== 女主视角：电梯口相遇 - 选择节点 ======
  prologue_female_elevator_encounter: {
    type: 'dialogue',
    scene: { id: 'elevator', name: '公司电梯口', time: '' },
    dialogues: [
      { type: 'narration', text: '培训结束，人群陆续散去。我走向电梯口。' },
      { type: 'narration', text: '远远看到他也在等电梯。' },
      { type: 'narration', text: '只有我们两个人。' },
      { type: 'narration', text: '空气凝固了。我们之间隔着三步的距离，像隔着四年。' },
      { type: 'inner', speaker: '内心', text: '装作不认识？还是……' },
    ],
    choices: [
      {
        id: 'greet',
        text: '主动开口："好久不见，林屿。"',
        favorChange: 3,
        knotChange: 0,
        nextNode: 'prologue_female_greet',
        setFlags: { prologue_choice: 'greet' },
        unlockMemory: 'memory_first_meet',
      },
      {
        id: 'nod',
        text: '点头示意，沉默等电梯',
        favorChange: 1,
        knotChange: 0,
        nextNode: 'prologue_female_nod',
        setFlags: { prologue_choice: 'nod' },
        unlockMemory: 'memory_graduation_avoid',
      },
      {
        id: 'avoid',
        text: '假装没看见，等下一趟电梯',
        favorChange: -1,
        knotChange: 1,
        nextNode: 'prologue_female_avoid',
        setFlags: { prologue_choice: 'avoid' },
        unlockMemory: 'memory_cold_war_corridor',
      },
    ],
  },

  // ====== 男主 - 选择：打招呼 ======
  prologue_male_greet: {
    type: 'dialogue',
    dialogues: [
      { speaker: '林屿', text: '好久不见，苏晚。' },
      { type: 'narration', text: '她明显愣了一下，像是没想到我会先开口。' },
      { speaker: '苏晚', text: '……好久不见。' },
      { type: 'narration', text: '她的声音平静得像在说一句普通的问候。但我看到她握着手机的手指，微微收紧了。' },
      { type: 'narration', text: '电梯门开了，我们走了进去。' },
      { speaker: '林屿', text: '听说我们是星芒计划的对接人，以后……多多关照。' },
      { speaker: '苏晚', text: '嗯，工作上有什么问题直接说就好。' },
      { type: 'inner', speaker: '内心', text: '「工作上」。她在划清界限。' },
      { type: 'inner', speaker: '内心', text: '也对。四年了，本来就没什么关系了。' },
      { type: 'narration', text: '电梯到了，我们各自走向不同的方向。' },
      { type: 'narration', text: '但我知道，在转角之前，她回头看了一眼。' },
    ],
    triggerMemory: 'memory_first_meet',
    nextNode: 'prologue_end',
  },

  // ====== 男主 - 选择：点头 ======
  prologue_male_nod: {
    type: 'dialogue',
    dialogues: [
      { type: 'narration', text: '我抬眼对她点了点头。' },
      { type: 'narration', text: '她愣了一下，也对我点了点头。' },
      { type: 'narration', text: '两人全程无话。' },
      { type: 'narration', text: '电梯门开了，我们走了进去，一个站在左边，一个站在右边。' },
      { type: 'inner', speaker: '内心', text: '以前坐电梯，她总会站在我旁边，偷偷拉我的袖子。' },
      { type: 'inner', speaker: '内心', text: '……那是以前了。' },
      { type: 'narration', text: '电梯到了，我们各自走出去，没有回头。' },
    ],
    triggerMemory: 'memory_graduation_avoid',
    nextNode: 'prologue_end',
  },

  // ====== 男主 - 选择：回避 ======
  prologue_male_avoid: {
    type: 'dialogue',
    dialogues: [
      { type: 'narration', text: '我转身走回大厅，决定等下一趟电梯。' },
      { type: 'narration', text: '我能感觉到她的目光停留在我的背影上，但我没有回头。' },
      { type: 'inner', speaker: '内心', text: '不是不想打招呼。' },
      { type: 'inner', speaker: '内心', text: '只是不知道，开口之后该说什么。' },
      { type: 'inner', speaker: '内心', text: '当年不告而别的人是我。现在有什么资格去打招呼。' },
      { type: 'narration', text: '我在大厅站了五分钟，直到确认她已经离开，才走向电梯。' },
    ],
    triggerMemory: 'memory_cold_war_corridor',
    nextNode: 'prologue_end',
  },

  // ====== 女主 - 选择：打招呼 ======
  prologue_female_greet: {
    type: 'dialogue',
    dialogues: [
      { speaker: '苏晚', text: '好久不见，林屿。' },
      { type: 'narration', text: '他转过头来看我，眼神里闪过一丝意外。' },
      { speaker: '林屿', text: '……好久不见。' },
      { type: 'narration', text: '他的声音比高中时低了一些，也沉稳了很多。' },
      { type: 'narration', text: '电梯门开了，我们走了进去。' },
      { speaker: '苏晚', text: '没想到会在这里碰到。以后是项目对接人，工作上请多关照。' },
      { speaker: '林屿', text: '嗯，有什么问题随时说。' },
      { type: 'inner', speaker: '内心', text: '他的回答很简短，和高中时滔滔不绝给我讲理科题的样子判若两人。' },
      { type: 'inner', speaker: '内心', text: '也是。四年了，谁都会变。' },
      { type: 'narration', text: '电梯到了，我们各自走向不同的方向。' },
      { type: 'narration', text: '我没有回头，但我知道，他一直站在原地看着我走远。' },
    ],
    triggerMemory: 'memory_first_meet',
    nextNode: 'prologue_end',
  },

  // ====== 女主 - 选择：点头 ======
  prologue_female_nod: {
    type: 'dialogue',
    dialogues: [
      { type: 'narration', text: '我对他点了点头。' },
      { type: 'narration', text: '他微微颔首，没有说话。' },
      { type: 'narration', text: '两人全程无话。' },
      { type: 'narration', text: '电梯门开了，我们沉默地走了进去。' },
      { type: 'inner', speaker: '内心', text: '以前一起等电梯的时候，他会故意按错楼层，多坐几层，就为了多说几句话。' },
      { type: 'inner', speaker: '内心', text: '现在，连一个字都多余。' },
      { type: 'narration', text: '电梯到了，我先走出去，没有回头。' },
    ],
    triggerMemory: 'memory_graduation_avoid',
    nextNode: 'prologue_end',
  },

  // ====== 女主 - 选择：回避 ======
  prologue_female_avoid: {
    type: 'dialogue',
    dialogues: [
      { type: 'narration', text: '我立刻转身走回大厅，假装忘了什么东西。' },
      { type: 'inner', speaker: '内心', text: '不是害怕。只是……没有准备好。' },
      { type: 'inner', speaker: '内心', text: '没有准备好面对他，也没有准备好面对那段回忆。' },
      { type: 'narration', text: '我站在大厅的柱子后面，看着他一个人走进电梯。' },
      { type: 'narration', text: '电梯门合上的瞬间，他好像往这边看了一眼。' },
      { type: 'inner', speaker: '内心', text: '……算了。装作什么都没发生过就好。' },
    ],
    triggerMemory: 'memory_cold_war_corridor',
    nextNode: 'prologue_end',
  },

  // ====== 回忆碎片：高二初遇（打招呼触发） ======
  memory_first_meet: {
    type: 'dialogue',
    scene: { id: 'classroom', name: '高二教室', time: '2019年9月 · 文理分班第一天' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '那是文理分班后的第一天，我被调到了新教室。' },
          { type: 'narration', text: '我随手选了个靠窗的位置坐下，往前面看了一眼。' },
          { type: 'narration', text: '前桌是一个马尾辫的女生，正低头看书。' },
          { type: 'narration', text: '她突然转过头来。' },
          { speaker: '苏晚', text: '同学，能借我一块橡皮吗？我好像忘带了。' },
          { type: 'narration', text: '我递过去橡皮的时候，指尖碰到了她的手指。' },
          { type: 'narration', text: '两个人都红了耳根。' },
          { speaker: '林屿', text: '……给你。' },
          { speaker: '苏晚', text: '谢谢！我叫苏晚。' },
          { speaker: '林屿', text: '林屿。' },
          { type: 'inner', speaker: '内心', text: '那时候我不知道，这个名字会在心里住四年。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '文理分班后的第一天，我忐忑地走进了新教室。' },
          { type: 'narration', text: '坐下之后才发现忘带橡皮了，转头想问后桌借。' },
          { type: 'narration', text: '后桌是一个穿着校篮球队队服的男生，阳光又清爽。' },
          { speaker: '苏晚', text: '同学，能借我一块橡皮吗？我好像忘带了。' },
          { type: 'narration', text: '他把橡皮递过来的时候，指尖碰到了我的。' },
          { type: 'narration', text: '我的耳朵一下子红了。' },
          { speaker: '林屿', text: '……给你。' },
          { speaker: '苏晚', text: '谢谢！我叫苏晚。' },
          { speaker: '林屿', text: '林屿。' },
          { type: 'inner', speaker: '内心', text: '我不知道从那天起，每次回头借东西，都是借口。' },
        ],
      },
    },
    nextNode: '_memory_exit',
  },

  // ====== 回忆碎片：高考后回避（点头触发） ======
  memory_graduation_avoid: {
    type: 'dialogue',
    scene: { id: 'road', name: '高中校门口', time: '2020年7月 · 填志愿的那天' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '那天我去学校拿志愿表，远远看到了校门口的苏晚。' },
          { type: 'narration', text: '她穿着白色的连衣裙，站在林荫道下，和父母说着什么。' },
          { type: 'narration', text: '我攥紧了手里的志愿表，脚步停住了。' },
          { type: 'inner', speaker: '内心', text: '她看起来瘦了很多。高考她考得怎么样？' },
          { type: 'inner', speaker: '内心', text: '……我没有资格关心了。' },
          { type: 'narration', text: '她好像也看到了我，脚步顿了一下。' },
          { type: 'narration', text: '我转身，从侧门绕了进去。' },
          { type: 'narration', text: '我没有看到，她在原地站了很久，最后被母亲拉走了。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '那天我和父母去学校拿志愿表。' },
          { type: 'narration', text: '在校门口的林荫道上，我看到了林屿。' },
          { type: 'narration', text: '他一个人，拿着志愿表，站在那里看我。' },
          { type: 'inner', speaker: '内心', text: '他瘦了。黑眼圈很重。' },
          { type: 'inner', speaker: '内心', text: '……和我有什么关系。他早就不在乎了。' },
          { type: 'narration', text: '我正想走过去，他突然转身，从侧门走了。' },
          { type: 'narration', text: '我站在原地，攥紧了手里的志愿表。' },
          { type: 'inner', speaker: '内心', text: '看吧。他还是那样。永远只会自己做决定，然后转身离开。' },
        ],
      },
    },
    nextNode: '_memory_exit',
  },

  // ====== 回忆碎片：高三冷战（回避触发） ======
  memory_cold_war_corridor: {
    type: 'dialogue',
    scene: { id: 'classroom', name: '高三走廊', time: '2020年5月 · 高考前' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '我从办公室出来，走在走廊上。' },
          { type: 'narration', text: '苏晚从教室里走出来，和我打了个照面。' },
          { speaker: '苏晚', text: '林屿。' },
          { type: 'narration', text: '她叫了我的名字，声音很轻，带着小心翼翼的试探。' },
          { type: 'narration', text: '我看了她一眼，没有停下脚步，面无表情地走了过去。' },
          { type: 'inner', speaker: '内心', text: '对不起。不是不想理你。' },
          { type: 'inner', speaker: '内心', text: '是你妈妈说得对。我给不了你什么。' },
          { type: 'narration', text: '我没有回头。但我听到了身后传来的一声很轻很轻的抽泣。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '我在走廊上拦住了他。' },
          { speaker: '苏晚', text: '林屿。' },
          { type: 'narration', text: '我叫了他的名字，想要一个解释，想要他告诉我为什么突然疏远我。' },
          { type: 'narration', text: '他看了我一眼，面无表情，然后走了。' },
          { type: 'narration', text: '就那么走了。' },
          { type: 'narration', text: '我站在走廊上，手里的水杯攥得发白，眼眶红了。' },
          { type: 'inner', speaker: '内心', text: '为什么？我做错了什么吗？' },
          { type: 'inner', speaker: '内心', text: '你到底在躲什么？' },
        ],
      },
    },
    unlockClues: ['clue_cold_war_hallway'],
    nextNode: '_memory_exit',
  },

  // ====== 序章结尾 ======
  prologue_end: {
    type: 'chapter_end',
    dialogues: [
      { type: 'narration', text: '那天下班后，我坐在出租屋里，看着手机通讯录。' },
      { type: 'narration', text: '翻了很久，没有找到那个名字。' },
      { type: 'narration', text: '四年前我们就已经删掉了彼此。' },
      { type: 'narration', text: '但从明天开始，我们将成为彼此的工作搭档。' },
      { type: 'narration', text: '不得不加回好友，不得不每天对话，不得不面对那些还没有解开的心结。' },
      { type: 'narration', text: '窗外的夏风吹进来，我关掉了手机。' },
      { type: 'inner', speaker: '内心', text: '明天开始……要怎么面对呢。' },
      { type: 'narration', text: '——序章 · 完——' },
    ],
    nextChapter: 'chapter1',
    nextNodeId: 'ch1_start',
  },

  // ====== 回忆退出标记（特殊节点） ======
  _memory_exit: {
    type: 'memory_exit',
    dialogues: [
      { type: 'narration', text: '……' },
      { type: 'narration', text: '回忆的画面渐渐褪去，我回到了现在。' },
    ],
  },
}

export default prologue
