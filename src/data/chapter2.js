/**
 * 第二卷：茶水间与加班夜的交集
 * 时间：实习第二周至第四周，项目需求落地期
 */

const chapter2 = {
  // ====== 通用入口（从第一卷 ch1_week_end 跳转） ======
  ch2_start: {
    type: 'dialogue',
    showChapterTitle: true,
    chapterTitle: '茶水间与加班夜的交集',
    chapterSubtitle: '第二卷 · 实习第二周至第四周',
    perspectives: {
      male: { nextNode: 'ch2_male_start' },
      female: { nextNode: 'ch2_female_start' },
    },
    nextNode: 'ch2_male_start',
  },

  ch2_male_start: {
    type: 'dialogue',
    showChapterTitle: true,
    chapterTitle: '茶水间与加班夜的交集',
    chapterSubtitle: '第二卷 · 实习第二周至第四周',
    nextNode: 'ch2_monday_morning',
  },

  ch2_female_start: {
    type: 'dialogue',
    showChapterTitle: true,
    chapterTitle: '茶水间与加班夜的交集',
    chapterSubtitle: '第二卷 · 实习第二周至第四周',
    nextNode: 'ch2_monday_morning',
  },

  // ====== 场景1：茶水间第一次偶遇（尴尬沉默） ======
  ch2_monday_morning: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 茶水间', time: '第二周 · 周一早上' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '实习第二周，「星芒计划」进入正式开发阶段。' },
          { type: 'narration', text: '工作群的消息从早上八点就没停过。' },
          { type: 'narration', text: '我端着空杯子走进茶水间，准备接杯热水。' },
          { type: 'narration', text: '推开门的一瞬间——苏晚正站在饮水机前。' },
          { type: 'narration', text: '她手里拿着浅蓝色的杯子，正在等热水。' },
          { type: 'narration', text: '四目相对。茶水间很小，最多站三个人。' },
          { type: 'inner', speaker: '内心', text: '该说点什么吗。"早"？"你也来接水啊"？' },
          { type: 'inner', speaker: '内心', text: '……不，太刻意了。' },
          { type: 'narration', text: '谁都没有开口。饮水机嗡嗡地响着。' },
          { type: 'narration', text: '「嘀——」她的水接满了。' },
          { speaker: '苏晚', text: '「……我接好了，你用吧。」' },
          { type: 'narration', text: '她侧身从我旁边走过，带过来一阵很淡的洗衣液的味道。' },
          { type: 'inner', speaker: '内心', text: '和高中时一样的味道。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '实习第二周，周一早上。' },
          { type: 'narration', text: '我早到了十分钟，趁人少去茶水间接水。' },
          { type: 'narration', text: '门响了。一抬头——是林屿。' },
          { type: 'narration', text: '他端着白色马克杯，站在门口，动作明显顿了一下。' },
          { type: 'narration', text: '茶水间太小了，我们之间只有半步的距离。' },
          { type: 'inner', speaker: '内心', text: '怎么又是他。假装正常一点。' },
          { type: 'narration', text: '空气安静得能听到饮水机里水烧开的咕噜声。' },
          { type: 'narration', text: '「嘀——」水终于满了。' },
          { speaker: '苏晚', text: '「……我接好了，你用吧。」' },
          { type: 'narration', text: '我侧身走出茶水间，心跳快得不像话。' },
          { type: 'inner', speaker: '内心', text: '刚才我们离得那么近。比四年来任何一次都近。' },
          { type: 'inner', speaker: '内心', text: '……但他什么都没说。' },
        ],
      },
    },
    nextNode: 'ch2_convenience_store',
  },

  // ====== 场景2：便利店偶遇 ======
  ch2_convenience_store: {
    type: 'dialogue',
    scene: { id: 'road', name: '公司楼下便利店', time: '第二周 · 周二午休' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '周二午休，下楼去便利店买午饭。' },
          { type: 'narration', text: '冷藏区拿了一个饭团和一瓶乌龙茶，转身去结账。' },
          { type: 'narration', text: '苏晚就站在收银台前面。' },
          { type: 'narration', text: '她手里拿着——一个饭团，和一瓶乌龙茶。一模一样。' },
          { type: 'narration', text: '她也看到了我手里的东西，愣了一下。' },
          { type: 'inner', speaker: '内心', text: '她还是喜欢金枪鱼饭团。高中时候她每次都买这个。' },
          { type: 'narration', text: '她结完账，经过我身边的时候——' },
          { speaker: '苏晚', text: '「……口味倒是没变。」' },
          { type: 'narration', text: '声音很轻，像是自言自语，又像是说给我听的。' },
          { type: 'inner', speaker: '内心', text: '她在说我口味没变。还是在说……她自己也没变？' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '午休去便利店，拿了金枪鱼饭团和无糖乌龙茶。' },
          { type: 'narration', text: '正准备结账，余光看到后面排队的人手里拿着的东西。' },
          { type: 'narration', text: '金枪鱼饭团，无糖乌龙茶。一模一样。' },
          { type: 'inner', speaker: '内心', text: '四年了，他还是吃这个。以前放学我们总一起去便利店，他永远买这两样。' },
          { type: 'narration', text: '我结完账，经过他的时候，鬼使神差地说了一句：' },
          { speaker: '苏晚', text: '「……口味倒是没变。」' },
          { type: 'narration', text: '说完就后悔了。加快脚步走出便利店，不敢回头。' },
          { type: 'inner', speaker: '内心', text: '你在说什么啊苏晚。他会不会觉得……你还在意。' },
        ],
      },
    },
    nextNode: 'ch2_tearoom_second',
  },

  // ====== 场景3：茶水间第二次偶遇（简短寒暄） ======
  ch2_tearoom_second: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 茶水间', time: '第二周 · 周三下午' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '周三下午三点，困意袭来，去茶水间冲咖啡。' },
          { type: 'narration', text: '苏晚正在泡花茶。又是她。' },
          { type: 'narration', text: '这一次，她看到我的时候嘴角微微动了一下。不算笑，但不再僵硬了。' },
          { speaker: '苏晚', text: '「你也下午犯困？」' },
          { speaker: '林屿', text: '「嗯，写了一上午代码，有点撑不住。」' },
          { speaker: '苏晚', text: '「……喝咖啡别空腹，对胃不好。」' },
          { type: 'narration', text: '她说完像是意识到说多了，低头搅了搅花茶。' },
          { type: 'inner', speaker: '内心', text: '她说"对胃不好"。高中的时候她也总说这句话。' },
          { speaker: '林屿', text: '「知道了。」' },
          { type: 'narration', text: '只有两个字，但语气比任何一次微信聊天都柔和。' },
          { type: 'inner', speaker: '内心', text: '这是实习以来，我们第一次像……正常人一样说话。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '下午三点，去茶水间泡花茶。门被推开时我就知道是他。' },
          { type: 'narration', text: '我没再像上次那样低着头。' },
          { speaker: '苏晚', text: '「你也下午犯困？」' },
          { type: 'inner', speaker: '内心', text: '我居然主动跟他说话了。' },
          { speaker: '林屿', text: '「嗯，写了一上午代码，有点撑不住。」' },
          { speaker: '苏晚', text: '「……喝咖啡别空腹，对胃不好。」' },
          { type: 'narration', text: '话说出口我就想咬掉自己的舌头。这语气也太自然了，像回到高中时候。' },
          { speaker: '林屿', text: '「知道了。」' },
          { type: 'narration', text: '只有两个字。但不是敷衍的那种"知道了"。' },
          { type: 'inner', speaker: '内心', text: '四年前他也这样回我。每次我说"注意身体"，他都说"知道了"。然后第二天真的带了早餐给我。' },
        ],
      },
    },
    nextNode: 'ch2_project_meeting',
  },

  // ====== 场景4：项目对接会上的默契 ======
  ch2_project_meeting: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 小会议室', time: '第二周 · 周四上午' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '周四上午，第三次项目对接会。' },
          { speaker: '产品经理', text: '「这个功能模块的技术实现有什么问题吗？林屿？」' },
          { speaker: '林屿', text: '「方案可行，但后台并发需要做压力测试。另外……」' },
          { type: 'narration', text: '我正想说市场侧推广时间线需要调整，苏晚突然开口了。' },
          { speaker: '苏晚', text: '「如果技术侧做压力测试需要额外两天，市场部推广排期可以往后调三天，预热期刚好能填进去。」' },
          { type: 'narration', text: '她说的，跟我想说的一模一样。' },
          { speaker: '产品经理', text: '「你们俩对接过了？」' },
          { speaker: '林屿', text: '「……没有。」' },
          { speaker: '苏晚', text: '「没有。」' },
          { type: 'narration', text: '同时开口，又同时否认。几个同事忍不住笑了一下。' },
          { type: 'inner', speaker: '内心', text: '……默契这个东西，原来四年也消磨不掉。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '对接会上，产品经理问技术侧意见，林屿正要说什么——' },
          { type: 'narration', text: '我脑子里冒出一个念头，脱口而出：' },
          { speaker: '苏晚', text: '「如果技术侧需要额外两天做压力测试，市场部推广排期可以往后调三天。」' },
          { type: 'narration', text: '他明显愣了一下。因为我说的，恰好是他想说的。' },
          { speaker: '产品经理', text: '「你们俩对接过了？」' },
          { speaker: '苏晚', text: '「没有。」' },
          { speaker: '林屿', text: '「……没有。」' },
          { type: 'narration', text: '回答的时机也撞在了一起。旁边有人笑出了声。' },
          { type: 'inner', speaker: '内心', text: '以前高中做小组作业也是这样。他还没说完，我就知道他下一句要说什么。' },
          { type: 'inner', speaker: '内心', text: '四年了，有些习惯居然还在。……这算不算一种残忍。' },
        ],
      },
    },
    nextNode: 'ch2_subway_together',
  },

  // ====== 场景5：地铁同行 ======
  ch2_subway_together: {
    type: 'dialogue',
    scene: { id: 'road', name: '地铁站', time: '第二周 · 周五傍晚' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '周五下班，往地铁站走。' },
          { type: 'narration', text: '远远看到一个熟悉的身影。马尾辫，帆布包，步子不快不慢。' },
          { type: 'narration', text: '苏晚在闸机口刷卡时回了头，刚好看到我。' },
          { speaker: '苏晚', text: '「你也坐三号线？」' },
          { speaker: '林屿', text: '「嗯，在文翠路下。」' },
          { speaker: '苏晚', text: '「……我在文翠路下一站，莲池。」' },
          { type: 'narration', text: '就一站路的距离。' },
          { type: 'narration', text: '地铁来了，人很多。各自看着手机，谁都没说话。' },
          { type: 'narration', text: '但那种沉默，跟茶水间第一次偶遇不一样了。不那么尴尬了。' },
          { type: 'narration', text: '到文翠路站，我走向车门。' },
          { speaker: '林屿', text: '「我到了。周末愉快。」' },
          { speaker: '苏晚', text: '「嗯，周末愉快。」' },
          { type: 'narration', text: '车门关上的一瞬间，我透过玻璃看到她也在看这边。' },
          { type: 'inner', speaker: '内心', text: '只隔一站路。四年前隔了一整个青春，现在只隔一站路。' },
          { type: 'inner', speaker: '内心', text: '可有些距离，不是用站数可以衡量的。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '周五傍晚，走到闸机口刷卡时不自觉回了下头。' },
          { type: 'narration', text: '林屿就在后面几步远的地方。' },
          { speaker: '苏晚', text: '「你也坐三号线？」' },
          { speaker: '林屿', text: '「嗯，在文翠路下。」' },
          { type: 'narration', text: '文翠路。我在莲池下。就一站路。' },
          { speaker: '苏晚', text: '「……我在文翠路下一站，莲池。」' },
          { type: 'narration', text: '地铁很挤，各自低头看手机。我一个字都没看进去。' },
          { type: 'narration', text: '到文翠路站时他往车门走。' },
          { speaker: '林屿', text: '「我到了。周末愉快。」' },
          { speaker: '苏晚', text: '「嗯，周末愉快。」' },
          { type: 'narration', text: '车门合拢的瞬间，我抬头看了他一眼。他也在看我。' },
          { type: 'narration', text: '地铁驶离站台，他的身影消失在隧道里。' },
          { type: 'inner', speaker: '内心', text: '一站路。地铁只要两分钟。' },
          { type: 'inner', speaker: '内心', text: '可我们隔了四年，才重新站在同一节车厢里。' },
        ],
      },
    },
    nextNode: 'ch2_tearoom_third',
  },

  // ====== 场景6：茶水间第三次偶遇（开始闲聊） ======
  ch2_tearoom_third: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 茶水间', time: '第三周 · 周二下午' },
    interactiveItems: [
      {
        id: 'item_notice_board',
        icon: '📋',
        hint: '公告栏上的团建通知',
        x: '70%',
        y: '20%',
        triggerDialogue: [
          { type: 'inner', speaker: '内心', text: '公司下个月组织团建……去海边？' },
          { type: 'inner', speaker: '内心', text: '……海边。算了，别想了。' },
        ],
      },
    ],
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '第三周了，下午三点的茶水间偶遇变成了不需要约定的默契。' },
          { speaker: '苏晚', text: '「又喝美式？你不觉得苦吗。」' },
          { speaker: '林屿', text: '「习惯了。你呢，还是那个茉莉花茶？」' },
          { speaker: '苏晚', text: '「嗯，超市打折囤了一箱。」' },
          { type: 'narration', text: '她笑了一下。很浅很浅的笑。四年来她第一次在我面前笑。' },
          { speaker: '林屿', text: '「……你高中也喝这个。」' },
          { type: 'narration', text: '空气安静了一瞬。她的笑容收了一半。' },
          { speaker: '苏晚', text: '「是吗。我不太记得了。」' },
          { type: 'inner', speaker: '内心', text: '她记得。我知道她记得。就像我知道她记得我喝美式一样。' },
          { type: 'inner', speaker: '内心', text: '我们都在假装不记得。因为记得太清楚，才需要假装。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '不知道从什么时候起，下午三点去茶水间成了我每天最紧张的时刻。' },
          { speaker: '苏晚', text: '「又喝美式？你不觉得苦吗。」' },
          { speaker: '林屿', text: '「习惯了。你呢，还是那个茉莉花茶？」' },
          { type: 'inner', speaker: '内心', text: '他记得我喝茉莉花茶。' },
          { speaker: '苏晚', text: '「嗯，超市打折囤了一箱。」' },
          { type: 'narration', text: '我笑了一下。很自然地。像忘了中间有四年空白一样。' },
          { speaker: '林屿', text: '「……你高中也喝这个。」' },
          { type: 'narration', text: '笑容僵住。他提到了高中。' },
          { speaker: '苏晚', text: '「是吗。我不太记得了。」' },
          { type: 'inner', speaker: '内心', text: '我记得。高三最后一学期他每天帮我买一杯茉莉花茶。' },
          { type: 'inner', speaker: '内心', text: '后来分手以后，我喝了四年的茉莉花茶，每一杯都是他的味道。' },
        ],
      },
    },
    nextNode: 'ch2_overtime_start',
  },

  // ====== 场景7：加班夜（核心剧情1） ======
  ch2_overtime_start: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 办公区', time: '第三周 · 周四深夜' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '「星芒计划」上线前预演出了问题。市场需求临时大改，技术部要同步调整。' },
          { type: 'narration', text: '晚上九点，大部分同事走了。十点，走廊灯灭了一半。' },
          { type: 'narration', text: '凌晨十二点，办公室只剩下两个人。我，和苏晚。' },
          { type: 'narration', text: '整层楼安静得只剩键盘声和电脑风扇的嗡嗡声。' },
          { type: 'narration', text: '我起身去接水，经过她工位——她趴在桌子上，手捂着胃，脸色很白。' },
          { type: 'inner', speaker: '内心', text: '她胃又疼了。还是老毛病，不吃饭就犯胃疼。' },
          { speaker: '林屿', text: '「苏晚？」' },
          { speaker: '苏晚', text: '「没事，就是有点胃不舒服……改完这一版就好。」' },
          { type: 'narration', text: '我看着她苍白的脸，什么都没说，转身往电梯口走。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '需求临时大改，整个项目组加班。同事们一个接一个走了。' },
          { type: 'narration', text: '凌晨十二点，整层楼只剩我和……林屿。' },
          { type: 'narration', text: '胃忽然一阵绞痛。从中午就没吃东西了。' },
          { type: 'narration', text: '疼得趴在桌子上，额头全是冷汗。' },
          { type: 'inner', speaker: '内心', text: '老毛病了。忍忍就过去了。' },
          { speaker: '林屿', text: '「苏晚？」' },
          { type: 'narration', text: '我抬头，他站在旁边，眉头紧紧皱着。' },
          { speaker: '苏晚', text: '「没事，就是胃不舒服……改完这一版就好。」' },
          { type: 'narration', text: '他什么都没说，转身走了。' },
          { type: 'inner', speaker: '内心', text: '……走了？也是。他为什么要管我。我们只是同事。' },
        ],
      },
    },
    nextNode: 'ch2_overtime_care_choice',
  },

  // ====== 加班夜选择 ======
  ch2_overtime_care_choice: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 办公区', time: '第三周 · 周四深夜' },
    dialogues: [{ type: 'narration', text: '……' }],
    choices: [
      {
        text: '去便利店买热粥和胃药',
        nextNode: 'ch2_overtime_porridge',
        effect: { favor: 5, knot: -3 },
        triggerMemory: 'memory_stomachache',
      },
      {
        text: '倒杯热水放在她桌上，默默回去工作',
        nextNode: 'ch2_overtime_water',
        effect: { favor: 2, knot: -1 },
        triggerMemory: 'memory_stomachache',
      },
      {
        text: '装作没看到，回到自己的工位',
        nextNode: 'ch2_overtime_ignore',
        effect: { favor: -2, knot: 3 },
      },
    ],
  },

  // ====== 分支A：买粥和胃药 ======
  ch2_overtime_porridge: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 办公区', time: '第三周 · 周四凌晨' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '我下楼去了便利店。热粥，白米的。胃药，铝碳酸镁。' },
          { type: 'inner', speaker: '内心', text: '高中时候书包里永远放着这两样东西。因为她总忘记吃早餐。' },
          { type: 'narration', text: '回到办公室，把热粥和胃药放在她面前。' },
          { speaker: '林屿', text: '「先喝粥，再吃药。工作不急。」' },
          { type: 'narration', text: '她抬头看我，眼里满是惊讶。然后视线落在那盒胃药上，愣了好几秒。' },
          { speaker: '苏晚', text: '「……你还记得我吃这个牌子的。」' },
          { type: 'narration', text: '我没回答。转身回了工位。' },
          { type: 'inner', speaker: '内心', text: '我怎么可能忘。连你喝粥不加糖、胃药要饭后半小时吃都记得。' },
          { type: 'inner', speaker: '内心', text: '四年了，有些事情一件都没忘。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '他走了大概十分钟。我以为他回家了。' },
          { type: 'narration', text: '然后他回来了，手里端着热粥和一盒胃药。铝碳酸镁。我从高中就吃的牌子。' },
          { speaker: '林屿', text: '「先喝粥，再吃药。工作不急。」' },
          { type: 'narration', text: '那一瞬间，我的眼泪差点掉下来。' },
          { type: 'narration', text: '不是因为胃疼。是因为这句话，他在高中也说过。一模一样。' },
          { speaker: '苏晚', text: '「……你还记得我吃这个牌子的。」' },
          { type: 'narration', text: '他没回答，转身走了。我捧着热粥，手指被烫得发红，但不想松开。' },
          { type: 'inner', speaker: '内心', text: '四年了。他还是那个会给我买胃药的林屿。' },
          { type: 'inner', speaker: '内心', text: '可我们之间没说清楚的事，像一堵看不见的墙。' },
        ],
      },
    },
    nextNode: 'ch2_overtime_after',
  },

  // ====== 分支B：倒杯热水 ======
  ch2_overtime_water: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 办公区', time: '第三周 · 周四凌晨' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '我去茶水间接了杯热水，放在她桌上。' },
          { speaker: '林屿', text: '「喝点热水，暖暖胃。」' },
          { type: 'narration', text: '只说了这一句，然后回了工位。' },
          { type: 'inner', speaker: '内心', text: '如果是四年前，我会去买粥买胃药，守着她喝完才放心。' },
          { type: 'inner', speaker: '内心', text: '可现在我们只是同事。我没有资格做那些事了。' },
          { type: 'narration', text: '但整晚，目光总忍不住飘向市场部那排工位的角落。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '他端了一杯热水过来，放在我桌上。' },
          { speaker: '林屿', text: '「喝点热水，暖暖胃。」' },
          { type: 'narration', text: '然后就走了。' },
          { type: 'inner', speaker: '内心', text: '高中时他不是这样的。他会跑去买胃药，把早餐分我一半。' },
          { type: 'inner', speaker: '内心', text: '现在他只是倒了一杯热水。刚好是同事之间的分寸。' },
          { type: 'inner', speaker: '内心', text: '可那杯水的温度，跟以前一模一样。' },
        ],
      },
    },
    nextNode: 'ch2_overtime_after',
  },

  // ====== 分支C：装作没看到 ======
  ch2_overtime_ignore: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 办公区', time: '第三周 · 周四凌晨' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '我回了工位，继续写代码。屏幕上的代码一行都看不进去。' },
          { type: 'inner', speaker: '内心', text: '你应该去买药。你应该做点什么。' },
          { type: 'inner', speaker: '内心', text: '……可你不是那个有资格关心她的人了。四年前你自己放弃了这个资格。' },
          { type: 'narration', text: '过了很久，听到那边有椅子挪动的声音。她大概自己去接了热水。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '他走了。回到工位上继续敲键盘。像什么都没发生一样。' },
          { type: 'inner', speaker: '内心', text: '他不是以前那个林屿了。或者说，他现在只是技术部的林屿，不是……我的林屿。' },
          { type: 'narration', text: '我自己去茶水间接了杯热水，捂着胃坐回来继续改方案。' },
          { type: 'narration', text: '眼泪模糊了屏幕上的字。我用力眨了眨眼，假装是灯光太刺眼了。' },
        ],
      },
    },
    nextNode: 'ch2_overtime_after',
  },

  // ====== 加班结束（汇合） ======
  ch2_overtime_after: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 大楼门口', time: '第三周 · 周五凌晨' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '凌晨两点，代码改完了。她也在收拾东西。' },
          { type: 'narration', text: '两个人在电梯口碰上，凌晨的电梯间灯光昏黄。' },
          { speaker: '苏晚', text: '「……你也改完了？」' },
          { speaker: '林屿', text: '「嗯。」' },
          { type: 'narration', text: '出了大楼，深夜的凉风吹过来。' },
          { speaker: '林屿', text: '「没地铁了。你怎么回去？」' },
          { speaker: '苏晚', text: '「打车。」' },
          { speaker: '林屿', text: '「……注意安全。」' },
          { speaker: '苏晚', text: '「嗯。你也是。」' },
          { type: 'narration', text: '她上了出租车，车灯在夜色里越来越小，消失在路的尽头。' },
          { type: 'inner', speaker: '内心', text: '如果是四年前，我会送她到家门口。' },
          { type: 'inner', speaker: '内心', text: '但现在，我只能站在路灯下面，看着她的车越走越远。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '凌晨两点，方案改完了。走到电梯口，他也刚好出来。' },
          { speaker: '苏晚', text: '「……你也改完了？」' },
          { speaker: '林屿', text: '「嗯。」' },
          { type: 'narration', text: '出了大楼，凉风吹得我打了个寒颤。' },
          { speaker: '林屿', text: '「没地铁了。你怎么回去？」' },
          { speaker: '苏晚', text: '「打车。」' },
          { speaker: '林屿', text: '「……注意安全。」' },
          { type: 'narration', text: '三个字。轻得像一声叹息。' },
          { type: 'narration', text: '我上了车，从后视镜里看到他还站在路灯下。一个人，看着我这个方向。' },
          { type: 'inner', speaker: '内心', text: '以前他从来不让我一个人走夜路。' },
          { type: 'inner', speaker: '内心', text: '现在他说"注意安全"，像普通同事的客套。可我知道他不是。' },
        ],
      },
    },
    nextNode: 'ch2_weekend_overtime',
  },

  // ====== 场景8：周末加班偶遇 ======
  ch2_weekend_overtime: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 办公区', time: '第三周 · 周六下午' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '周六下午来公司改 bug。办公室空荡荡的。' },
          { type: 'narration', text: '走到工位放下背包——市场部那边有一盏台灯是亮的。' },
          { type: 'narration', text: '苏晚。戴着耳机对着电脑做 PPT，完全没注意到我。' },
          { type: 'narration', text: '桌上放着半杯凉掉的花茶和吃了一半的面包。' },
          { type: 'narration', text: '我没打扰她，去茶水间帮她重新泡了一杯热的花茶，悄悄放在她桌角。' },
          { type: 'inner', speaker: '内心', text: '我没在便签上留名字。' },
          { type: 'inner', speaker: '内心', text: '但全公司只有我知道她喝茉莉花茶加半勺蜂蜜。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '周六下午赶方案，整个楼层就我一个人。' },
          { type: 'narration', text: '摘下耳机准备喝水的时候，发现桌角多了一杯茶。' },
          { type: 'narration', text: '热的。冒着白气。茉莉花茶，加了半勺蜂蜜。' },
          { type: 'narration', text: '我扫了一圈——技术部那边，有一台电脑屏幕是亮着的。' },
          { type: 'inner', speaker: '内心', text: '是他。全公司没有第二个人知道我的花茶要加半勺蜂蜜。' },
          { type: 'narration', text: '我捧着那杯茶喝了一口。温度刚刚好。跟高中时他帮我泡的一模一样。' },
          { type: 'inner', speaker: '内心', text: '林屿。你到底还记得多少关于我的事。' },
        ],
      },
    },
    nextNode: 'ch2_reunion_intro',
  },

  // ====== 场景9：同学聚会入场（核心剧情2） ======
  ch2_reunion_intro: {
    type: 'dialogue',
    scene: { id: 'road', name: '朝花夕拾餐厅', time: '第四周 · 周六晚上' },
    triggerMemory: 'memory_beach_walk',
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '第四周的周六，高中同班同学组了个聚会。' },
          { type: 'narration', text: '群里看到苏晚回了"去"。犹豫半天，我也回了"去"。' },
          { type: 'narration', text: '餐厅包间里十几个老同学。苏晚坐在靠窗的位置，旁边是闺蜜陈静。' },
          { type: 'narration', text: '我找了个离她最远的位子坐下。' },
          { speaker: '张浩', text: '「林屿！你跟苏晚在同一家公司实习？你们是不是和好了！」' },
          { speaker: '林屿', text: '「没有。就是巧合。」' },
          { type: 'narration', text: '余光看到苏晚也在低头，拿筷子戳着盘子里的菜，一口没吃。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '高中同学聚会。陈静说"好多年没见了，去吧"，我就答应了。' },
          { type: 'narration', text: '到了才想起来——林屿肯定也会来。' },
          { type: 'narration', text: '我挑了靠窗位子，他比我晚几分钟到，坐到最远的角落。' },
          { speaker: '张浩', text: '「苏晚，你跟林屿同一家公司！这不巧了嘛！」' },
          { speaker: '苏晚', text: '「……只是巧合。」' },
          { type: 'narration', text: '我能感觉到他在看我。但每次偷偷抬眼，他又在低头喝水。' },
          { type: 'inner', speaker: '内心', text: '我们在假装什么都没发生过。全桌人都知道我们以前在一起。' },
        ],
      },
    },
    nextNode: 'ch2_reunion_question',
  },

  // ====== 被问分手原因（核心选择） ======
  ch2_reunion_question: {
    type: 'dialogue',
    scene: { id: 'road', name: '朝花夕拾餐厅', time: '第四周 · 周六晚上' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '酒过三巡，有人喝多了。' },
          { speaker: '王磊', text: '「苏晚，你们俩当年到底为什么分的啊？高三不是挺好的吗？」' },
          { type: 'narration', text: '整个包间瞬间安静了。所有目光在我和苏晚之间来回扫。' },
          { type: 'narration', text: '苏晚端着杯子的手微微发抖。空气像凝固了一样。' },
          { type: 'inner', speaker: '内心', text: '这个问题，四年了，终于有人问出口了。' },
        ],
      },
      female: {
        dialogues: [
          { speaker: '王磊', text: '「苏晚，当年你们俩到底为什么分的啊？」' },
          { type: 'narration', text: '空气凝固了。我握着杯子，指节发白。' },
          { type: 'narration', text: '偷偷看了林屿一眼——他表情平静，但攥着筷子的手背青筋突起。' },
          { type: 'inner', speaker: '内心', text: '因为我以为他有了别人。因为他从来没解释过。因为我们都太倔了。' },
        ],
      },
    },
    choices: [
      {
        text: '直面提问："是我当时做得不好。"',
        nextNode: 'ch2_reunion_face',
        effect: { favor: 5, knot: -5 },
        triggerMemory: 'memory_first_handhold',
        perspectives: {
          male: { text: '直面提问："是我当时没处理好。"' },
          female: { text: '直面提问："是我们之间有误会。"' },
        },
      },
      {
        text: '岔开话题："都过去了，不提了"',
        nextNode: 'ch2_reunion_avoid',
        effect: { favor: -1, knot: 2 },
        triggerMemory: 'memory_farewell_dinner',
      },
      {
        text: '低声说："对不起。"',
        nextNode: 'ch2_reunion_apologize',
        effect: { favor: 8, knot: -8 },
        triggerMemory: 'memory_first_handhold',
        condition: { maxKnot: 50 },
        perspectives: {
          male: { text: '看着苏晚，低声说："对不起。"' },
          female: { text: '看着林屿，低声说："对不起。"' },
        },
      },
      {
        text: '沉默不语，假装没听到',
        nextNode: 'ch2_reunion_silent',
        effect: { favor: -3, knot: 5 },
        triggerMemory: 'memory_farewell_dinner',
      },
    ],
  },

  // ====== 聚会分支A：直面提问 ======
  ch2_reunion_face: {
    type: 'dialogue',
    scene: { id: 'road', name: '朝花夕拾餐厅', time: '第四周 · 周六晚上' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '我放下筷子，深吸一口气。' },
          { speaker: '林屿', text: '「……是我当时没处理好。不是她的错。」' },
          { type: 'narration', text: '声音不大，但整桌人都听到了。苏晚猛地抬头，眼里满是震惊。' },
          { speaker: '张浩', text: '「……那就是有机会和好呗？来来来喝酒！」' },
          { type: 'narration', text: '话题被岔开了。但苏晚的目光还停留在我身上。' },
          { type: 'inner', speaker: '内心', text: '四年了，第一次当着这么多人承认——是我做得不够好。' },
        ],
      },
      female: {
        dialogues: [
          { speaker: '林屿', text: '「……是我当时没处理好。不是她的错。」' },
          { type: 'narration', text: '我愣住了。完全没想到他会说这句话。' },
          { type: 'narration', text: '他说"是我的错"。当着所有同学的面。' },
          { type: 'narration', text: '鼻子突然一酸，赶紧低头喝水。' },
          { type: 'inner', speaker: '内心', text: '如果当时你解释了。如果当时我问清楚了。是不是一切都会不一样。' },
        ],
      },
    },
    unlockClues: ['clue_reunion_face'],
    nextNode: 'ch2_reunion_end',
  },

  // ====== 聚会分支B：岔开话题 ======
  ch2_reunion_avoid: {
    type: 'dialogue',
    scene: { id: 'road', name: '朝花夕拾餐厅', time: '第四周 · 周六晚上' },
    perspectives: {
      male: {
        dialogues: [
          { speaker: '林屿', text: '「都过去了，不提了。来，喝酒。」' },
          { type: 'narration', text: '一口闷了。话题被强行带走了。' },
          { type: 'narration', text: '但那之后，苏晚一直低着头，再也没抬起来过。' },
          { type: 'inner', speaker: '内心', text: '"都过去了"——我自己都不信这句话。' },
        ],
      },
      female: {
        dialogues: [
          { speaker: '林屿', text: '「都过去了，不提了。」' },
          { type: 'narration', text: '"都过去了"。这三个字像一盆冷水从头浇到脚。' },
          { type: 'inner', speaker: '内心', text: '那这几周的茶水间、便利店、热粥和胃药——也都是"过去了"吗。' },
          { type: 'inner', speaker: '内心', text: '……好。你说过去了，那就过去了。' },
        ],
      },
    },
    nextNode: 'ch2_reunion_end',
  },

  // ====== 聚会分支C：道歉（隐藏选项，需心结值≤50） ======
  ch2_reunion_apologize: {
    type: 'dialogue',
    scene: { id: 'road', name: '朝花夕拾餐厅', time: '第四周 · 周六晚上' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '我看着苏晚。她的眼睛里有四年没化开的雾。' },
          { type: 'narration', text: '声音很轻，轻到只有她一个人能听到。' },
          { speaker: '林屿', text: '「……对不起。」' },
          { type: 'narration', text: '两个字。在嗓子里卡了四年的两个字。' },
          { type: 'narration', text: '苏晚的眼眶瞬间红了。她咬着嘴唇使劲忍着，但还是有一颗眼泪掉了下来。' },
          { speaker: '陈静', text: '「行了行了，问什么问啊！来吃菜！」' },
          { type: 'inner', speaker: '内心', text: '我说了"对不起"。但对不起能弥补什么呢。' },
          { type: 'inner', speaker: '内心', text: '不够。远远不够。但这是我现在唯一能做的事。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '他看着我，嘴唇动了动，声音轻得像风。' },
          { speaker: '林屿', text: '「……对不起。」' },
          { type: 'narration', text: '那两个字像一把钥匙，打开了我锁了四年的那扇门。' },
          { type: 'narration', text: '四年的委屈、不解、愤怒、想念——全部涌上来了。' },
          { type: 'narration', text: '拼命忍着，但还是有一颗眼泪掉了下来。飞快擦掉，假装没事。' },
          { type: 'inner', speaker: '内心', text: '你终于说了。四年了，你终于对我说了"对不起"。' },
          { type: 'inner', speaker: '内心', text: '这意味着，你也在意。你一直都在意。' },
        ],
      },
    },
    unlockClues: ['clue_reunion_apology', 'clue_reunion_face'],
    nextNode: 'ch2_reunion_walk',
  },

  // ====== 聚会分支D：沉默不语 ======
  ch2_reunion_silent: {
    type: 'dialogue',
    scene: { id: 'road', name: '朝花夕拾餐厅', time: '第四周 · 周六晚上' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '我没有说话。拿起筷子夹了一口菜，假装没听到。但手在抖。' },
          { speaker: '陈静', text: '「王磊你喝多了吧！来聊别的——」' },
          { type: 'inner', speaker: '内心', text: '我应该说点什么的。可每一句话都像钉子，钉在嗓子里吐不出来。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '他没说话。低头吃菜。像什么都没发生。' },
          { type: 'inner', speaker: '内心', text: '就像四年前一样。他永远选择沉默。永远。' },
          { type: 'narration', text: '我对陈静说了句"我去洗手间"，起身离开了桌子。' },
          { type: 'narration', text: '靠在走廊墙上狠狠吸了一口气。没有哭。眼眶红了，但没让眼泪掉下来。' },
        ],
      },
    },
    nextNode: 'ch2_reunion_end',
  },

  // ====== 道歉后独有：聚会后同行 ======
  ch2_reunion_walk: {
    type: 'dialogue',
    scene: { id: 'road', name: '餐厅门口的街道', time: '第四周 · 周六深夜' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '聚会散场，十一点多了。陈静先走了，苏晚站在路灯下准备叫车。' },
          { speaker: '林屿', text: '「……我送你吧。顺路。」' },
          { speaker: '苏晚', text: '「不用，我叫车就行。」' },
          { speaker: '林屿', text: '「这个点叫车要等很久。我们住隔壁站，确实顺路。」' },
          { type: 'narration', text: '她犹豫了一下，收起手机。' },
          { type: 'narration', text: '我们沿着街道慢慢走，谁都没先开口。路灯把影子拉得很长。' },
          { speaker: '苏晚', text: '「刚才……你为什么说对不起？」' },
          { speaker: '林屿', text: '「因为……当年有些事，我应该跟你说清楚的。但我没有。」' },
          { speaker: '林屿', text: '「我以为不说就会过去。结果不说，就真的回不去了。」' },
          { type: 'narration', text: '她低着头走了很久。' },
          { speaker: '苏晚', text: '「……我也有做得不好的地方。」' },
          { type: 'narration', text: '然后谁都没再说话。' },
          { type: 'narration', text: '但那种沉默，和之前所有的沉默都不一样了。' },
          { type: 'narration', text: '像冰面下面，有水开始流动。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '陈静走了之后，林屿走过来了。' },
          { speaker: '林屿', text: '「……我送你吧。顺路。」' },
          { type: 'narration', text: '"不用"两个字到了嘴边又咽回去了。我收起手机。' },
          { type: 'narration', text: '两个人走在空旷的街道上，隔了半臂的距离。路灯把影子投在地上，忽远忽近。' },
          { speaker: '苏晚', text: '「刚才……你为什么说对不起？」' },
          { speaker: '林屿', text: '「因为……当年有些事，我应该说清楚的。但我没有。」' },
          { speaker: '林屿', text: '「我以为不说就会过去。结果不说，就真的回不去了。」' },
          { type: 'narration', text: '我听到这句话的时候，脚步顿了一下。' },
          { type: 'narration', text: '四年了。他第一次主动提起"当年的事"。' },
          { speaker: '苏晚', text: '「……我也有做得不好的地方。」' },
          { type: 'narration', text: '这是四年来，我们离真相最近的一个夜晚。' },
          { type: 'narration', text: '虽然谁都没有再说下去。但那扇门，已经被推开了一条缝。' },
        ],
      },
    },
    unlockClues: ['clue_reunion_walk'],
    nextNode: 'ch2_reunion_end',
  },

  // ====== 聚会散场 & 章节收束 ======
  ch2_reunion_end: {
    type: 'dialogue',
    scene: { id: 'road', name: '出租屋', time: '第四周 · 周六深夜' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '回到出租屋，已经是凌晨了。' },
          { type: 'narration', text: '我坐在床边，手机屏幕亮着，停在和苏晚的微信对话框。' },
          { type: 'narration', text: '最后一条消息还是上周五她发的需求文档。' },
          { type: 'narration', text: '我打了几行字，删了。又打了几行，又删了。' },
          { type: 'inner', speaker: '内心', text: '想说的话太多了。' },
          { type: 'inner', speaker: '内心', text: '可哪一句都不适合出现在这个对话框里。' },
          { type: 'narration', text: '最后我锁了屏幕，躺在床上看着天花板。' },
          { type: 'narration', text: '窗外有风，吹着窗帘，像海边的晚风。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '回到出租屋，我站在窗前看着外面的夜色发呆。' },
          { type: 'narration', text: '手机里有三十多条未读消息，全是聚会群里的。' },
          { type: 'narration', text: '我一条都没看，只是点开了和林屿的聊天窗口。' },
          { type: 'narration', text: '那些公式化的工作消息之间，好像藏着很多没有说出口的话。' },
          { type: 'inner', speaker: '内心', text: '今晚发生的一切，像一场梦。' },
          { type: 'inner', speaker: '内心', text: '可那些心跳加速的瞬间，都是真实的。' },
          { type: 'narration', text: '我把手机扣在枕头旁边，闭上眼。' },
          { type: 'narration', text: '很久很久，才睡着。' },
        ],
      },
    },
    nextNode: 'ch2_chapter_end',
  },

  // ====== 章节结束 ======
  ch2_chapter_end: {
    type: 'chapter_end',
    scene: { id: 'road', name: '出租屋', time: '第四周 · 周日' },
    dialogues: [
      { type: 'narration', text: '就这样，实习的第二周到第四周过去了。' },
      { type: 'narration', text: '茶水间从最初的尴尬沉默，变成了下午三点的默契。' },
      { type: 'narration', text: '便利店里一模一样的饭团和乌龙茶。地铁上相隔一站路的距离。' },
      { type: 'narration', text: '深夜加班时那碗热粥的温度，和"注意安全"三个字的重量。' },
      { type: 'narration', text: '还有同学聚会上那些悬在半空中的话——' },
      { type: 'narration', text: '说出口的和没说出口的，都在夜色里留下了痕迹。' },
      { type: 'inner', speaker: '内心', text: '我们之间的冰，开始裂了。' },
      { type: 'inner', speaker: '内心', text: '裂缝里有光，也有旧伤。' },
      { type: 'narration', text: '第二卷 · 完' },
    ],
    nextChapter: 'chapter3',
    nextNodeId: 'ch3_start',
  },

  // ====================================================================
  //  回忆碎片1：高中晚自习胃疼 + 罚站
  // ====================================================================
  memory_stomachache: {
    type: 'dialogue',
    scene: { id: 'classroom', name: '高二教室 · 晚自习', time: '2019年3月' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '高二下学期，三月。' },
          { type: 'narration', text: '晚自习第二节，教室里安静得只有笔尖划纸的声音。' },
          { type: 'narration', text: '前桌突然传来一阵轻微的呻吟。' },
          { type: 'narration', text: '苏晚侧着身子趴在桌上，手捂着胃，脸色苍白。' },
          { type: 'inner', speaker: '内心', text: '她又没吃晚饭。' },
          { type: 'narration', text: '我从书包里掏出胃药和保温杯——里面是早上灌好的热水，还有余温。' },
          { type: 'narration', text: '我拍了拍她的肩膀，把东西递过去。' },
          { speaker: '林屿', text: '「喝点热水，把药吃了。」' },
          { type: 'narration', text: '她接过去的时候手在抖，看了我一眼，眼睛红红的。' },
          { speaker: '班主任', text: '「林屿！苏晚！晚自习传什么东西！出去站着！」' },
          { type: 'narration', text: '走廊里，三月的晚风还有些凉。' },
          { type: 'narration', text: '我们并排站着，她还在捂着胃，嘴唇有点发白。' },
          { type: 'narration', text: '我偷偷侧过头，在她耳边轻声说：' },
          { speaker: '林屿', text: '「以后我天天给你带早餐，就不会胃疼了。」' },
          { type: 'narration', text: '她没说话，但嘴角弯了一下。' },
          { type: 'narration', text: '后来的每一天早上，我的书包里都会多一份早餐。' },
          { type: 'inner', speaker: '内心', text: '从那天起，给她带早餐成了比交作业还重要的事。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '高二那年三月，晚自习。' },
          { type: 'narration', text: '胃疼得直冒冷汗。中午只吃了几口饭，晚饭没吃就赶来自习了。' },
          { type: 'narration', text: '有人拍了拍我的肩膀。' },
          { type: 'narration', text: '一抬头，林屿递过来一个保温杯和一盒胃药。' },
          { speaker: '林屿', text: '「喝点热水，把药吃了。」' },
          { type: 'narration', text: '我接过保温杯，杯壁还是温的。他书包里居然一直放着胃药。' },
          { type: 'inner', speaker: '内心', text: '他什么时候准备的……' },
          { speaker: '班主任', text: '「林屿！苏晚！出去站着！」' },
          { type: 'narration', text: '走廊里风有点凉。我们肩并肩站着，他比我高半个头。' },
          { type: 'narration', text: '他突然凑近我，声音很轻。' },
          { speaker: '林屿', text: '「以后我天天给你带早餐，就不会胃疼了。」' },
          { type: 'narration', text: '我低下头，拼命忍住嘴角的笑。' },
          { type: 'narration', text: '后来他真的每天带。从来没有忘记过一次。' },
          { type: 'inner', speaker: '内心', text: '那是我高中时代最甜的日子。' },
          { type: 'inner', speaker: '内心', text: '每天早上打开书包，看到那份早餐，就觉得整个世界都亮了。' },
        ],
      },
    },
    unlockClues: ['clue_stomachache_memory'],
    nextNode: '_memory_exit',
  },

  // ====================================================================
  //  回忆碎片2：毕业旅行海边散步
  // ====================================================================
  memory_beach_walk: {
    type: 'dialogue',
    scene: { id: 'road', name: '海边沙滩', time: '2020年6月 · 毕业旅行' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '高中毕业旅行，全班去了海边。' },
          { type: 'narration', text: '晚上大家在民宿打牌，我偷偷溜了出去。' },
          { type: 'narration', text: '沿着沙滩走了没多远，发现苏晚也在。' },
          { type: 'narration', text: '她光着脚踩在沙滩上，海风把她的头发吹得到处飞。' },
          { speaker: '苏晚', text: '「你怎么也出来了？」' },
          { speaker: '林屿', text: '「太吵了。出来走走。」' },
          { type: 'narration', text: '我们沿着海岸线慢慢走，浪花一波一波地拍上来，打湿了鞋边。' },
          { speaker: '苏晚', text: '「林屿，我们考同一所大学好不好？」' },
          { speaker: '林屿', text: '「好。」' },
          { speaker: '苏晚', text: '「说好了不许反悔。」' },
          { speaker: '林屿', text: '「不反悔。」' },
          { type: 'narration', text: '月光把海面照得发亮，她回头冲我笑的时候，眼睛里全是星星。' },
          { type: 'inner', speaker: '内心', text: '那是我十七岁那年最美好的夜晚。' },
          { type: 'inner', speaker: '内心', text: '后来的很多年，我无数次梦到那片海。' },
          { type: 'inner', speaker: '内心', text: '梦里她永远在笑，永远说着"不许反悔"。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '毕业旅行那天晚上，大家都在打牌，我一个人偷偷溜到了沙滩上。' },
          { type: 'narration', text: '海风很大，吹得头发到处飞。' },
          { type: 'narration', text: '身后传来脚步声——是林屿。' },
          { speaker: '苏晚', text: '「你怎么也出来了？」' },
          { speaker: '林屿', text: '「太吵了。出来走走。」' },
          { type: 'narration', text: '我们光着脚走在沙滩上，浪花打湿了脚踝。' },
          { type: 'narration', text: '月光很好，把海面照得像碎银子。' },
          { speaker: '苏晚', text: '「林屿，我们考同一所大学好不好？」' },
          { speaker: '林屿', text: '「好。」' },
          { speaker: '苏晚', text: '「说好了不许反悔。」' },
          { speaker: '林屿', text: '「不反悔。」' },
          { type: 'narration', text: '他说"不反悔"的时候，语气特别认真。' },
          { type: 'narration', text: '我回头看他，月光落在他脸上，他也在看我。' },
          { type: 'inner', speaker: '内心', text: '那个晚上，我觉得全世界最好的事，就是和他一起看海。' },
          { type: 'inner', speaker: '内心', text: '后来我把微信头像换成了那片海。四年了，一直没换过。' },
        ],
      },
    },
    unlockClues: ['clue_beach_walk_memory'],
    nextNode: '_memory_exit',
  },

  // ====================================================================
  //  回忆碎片3：第一次牵手
  // ====================================================================
  memory_first_handhold: {
    type: 'dialogue',
    scene: { id: 'road', name: '放学的林荫道', time: '2020年4月 · 高三' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '高三那年四月，放学。' },
          { type: 'narration', text: '我们走在学校后门的林荫道上，身边没有别人。' },
          { type: 'narration', text: '晚风很软，法国梧桐的叶子哗哗地响。' },
          { type: 'narration', text: '她走在我左边，手在身侧晃着。' },
          { type: 'narration', text: '我也在晃。' },
          { type: 'narration', text: '两只手离得越来越近。指尖碰了一下，又弹开了。' },
          { type: 'narration', text: '我深吸一口气——伸手握住了她的手。' },
          { type: 'narration', text: '她的手很小很凉。她没有甩开。' },
          { type: 'narration', text: '两个人都没说话，都红了脸，走了一路都没松开。' },
          { type: 'inner', speaker: '内心', text: '那是我第一次牵她的手。' },
          { type: 'inner', speaker: '内心', text: '心跳快得像要从胸腔里跳出来。' },
          { type: 'inner', speaker: '内心', text: '从那天起，每次放学走那条路，我们都会牵着手走完全程。' },
          { type: 'inner', speaker: '内心', text: '后来想想，那大概是我人生中最勇敢的一刻。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '高三四月的某个傍晚，放学。' },
          { type: 'narration', text: '我们走在学校后门的林荫道上，梧桐叶子被风吹得哗哗响。' },
          { type: 'narration', text: '他走在我右边。我们的手离得很近，时不时碰一下。' },
          { type: 'narration', text: '每碰一次，我心脏就跳一下。' },
          { type: 'narration', text: '然后——他握住了我的手。' },
          { type: 'narration', text: '他的手掌很大很温暖，把我的手整个包在里面。' },
          { type: 'narration', text: '我没有甩开。' },
          { type: 'narration', text: '两个人都没说话。脸红得像烧起来了一样，走了一路都没松开。' },
          { type: 'inner', speaker: '内心', text: '那是我们第一次牵手。' },
          { type: 'inner', speaker: '内心', text: '那条林荫道只有五百米。但那天走了好久好久。' },
          { type: 'inner', speaker: '内心', text: '我希望那条路永远走不到头。' },
        ],
      },
    },
    unlockClues: ['clue_first_handhold'],
    nextNode: '_memory_exit',
  },

  // ====================================================================
  //  回忆碎片4：高考散伙饭的沉默
  // ====================================================================
  memory_farewell_dinner: {
    type: 'dialogue',
    scene: { id: 'road', name: '学校附近的餐厅', time: '2020年7月 · 高考结束' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '高考结束后的散伙饭。全班最后一次聚在一起。' },
          { type: 'narration', text: '她坐在桌子的那一端，我坐在这一端。' },
          { type: 'narration', text: '中间隔了十几个人的喧闹。' },
          { type: 'narration', text: '但我只能看到她。' },
          { type: 'narration', text: '她一直在笑，跟旁边的同学说着话。但她的眼睛没有笑。' },
          { type: 'narration', text: '整场散伙饭，我们没有说过一句话。' },
          { type: 'narration', text: '不是不想说。是不知道还能说什么。' },
          { type: 'inner', speaker: '内心', text: '那个时候我们已经冷战了一个月。' },
          { type: 'inner', speaker: '内心', text: '她不接我电话，不回我消息。我不知道她为什么突然变了。' },
          { type: 'inner', speaker: '内心', text: '散伙饭结束后，她是第一个走的。' },
          { type: 'inner', speaker: '内心', text: '我看着她的背影消失在人群里，攥着手机，想追出去。' },
          { type: 'inner', speaker: '内心', text: '……但最终没有。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '散伙饭。我坐在最远的角落，他坐在对面那一端。' },
          { type: 'narration', text: '全场都在笑，都在闹，都在拍照。' },
          { type: 'narration', text: '我也在笑。笑得脸都僵了。' },
          { type: 'narration', text: '我们隔着一整张桌子，一整个青春的距离，全程没有说过一句话。' },
          { type: 'inner', speaker: '内心', text: '我以为他会来找我。' },
          { type: 'inner', speaker: '内心', text: '会解释那张照片。会说那个女孩不是他说的那样。' },
          { type: 'inner', speaker: '内心', text: '可他什么都没说。从冷战到散伙饭，他一句解释都没有。' },
          { type: 'narration', text: '散伙饭结束后，我第一个离开了。' },
          { type: 'narration', text: '走出餐厅的时候没有回头。' },
          { type: 'narration', text: '因为我知道，一回头就会哭。' },
          { type: 'inner', speaker: '内心', text: '那是我和林屿的最后一面。' },
          { type: 'inner', speaker: '内心', text: '直到四年后，在星芒互娱的走廊里重逢。' },
        ],
      },
    },
    unlockClues: ['clue_farewell_dinner'],
    nextNode: '_memory_exit',
  },

  // ====== 回忆退出标记 ======
  _memory_exit: {
    type: 'memory_exit',
    dialogues: [
      { type: 'narration', text: '……' },
      { type: 'narration', text: '回忆的画面渐渐褪去，我回到了现在。' },
    ],
  },
}

export default chapter2
