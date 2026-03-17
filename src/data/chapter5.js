/**
 * 第五卷：实习期终章的最终抉择
 * 时间：实习最后一天，转正结果公布
 * 根据第四卷选择的 endingRoute flag 分流进入四条独立结局线
 */

const chapter5 = {
  // ====== 通用入口（从第四卷 ch4_chapter_end 跳转） ======
  ch5_start: {
    type: 'dialogue',
    showChapterTitle: true,
    chapterTitle: '实习期终章的最终抉择',
    chapterSubtitle: '第五卷 · 实习最后一天',
    perspectives: {
      male: { nextNode: 'ch5_male_start' },
      female: { nextNode: 'ch5_female_start' },
    },
    nextNode: 'ch5_male_start',
  },

  ch5_male_start: {
    type: 'dialogue',
    showChapterTitle: true,
    chapterTitle: '实习期终章的最终抉择',
    chapterSubtitle: '第五卷 · 实习最后一天',
    nextNode: 'ch5_route_dispatch',
  },

  ch5_female_start: {
    type: 'dialogue',
    showChapterTitle: true,
    chapterTitle: '实习期终章的最终抉择',
    chapterSubtitle: '第五卷 · 实习最后一天',
    nextNode: 'ch5_route_dispatch',
  },

  // ====== 路由分发：根据 endingRoute flag 跳转对应结局线 ======
  ch5_route_dispatch: {
    type: 'choice',
    scene: { id: 'office', name: '星芒互娱 · 开放办公区', time: '实习最后一天 · 周五上午 9:00' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '三个月的实习，走到了最后一天。' },
          { type: 'narration', text: '手机震了一下——是HR群发的邮件，标题是"转正结果公布"。' },
          { type: 'narration', text: '深吸一口气，点开邮件。' },
          { type: 'narration', text: '"恭喜你通过转正考核，正式成为星芒互娱的一员。"' },
          { type: 'narration', text: '指尖微微颤了一下。三个月，值了。' },
          { type: 'narration', text: '下意识地抬头看了一眼——苏晚的工位方向。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '三个月的实习，走到了最后一天。' },
          { type: 'narration', text: '手机震了一下——是HR群发的邮件，标题是"转正结果公布"。' },
          { type: 'narration', text: '点开邮件之前，手指在屏幕上悬了一秒。' },
          { type: 'narration', text: '"恭喜你通过转正考核，正式成为星芒互娱的一员。"' },
          { type: 'narration', text: '心跳漏了一拍。然后长长地吐了一口气。' },
          { type: 'narration', text: '下意识地……往林屿的方向瞥了一眼。' },
        ],
      },
    },
    choices: [
      {
        id: 'route_true',
        text: '（继续）',
        condition: { requireFlag: 'endingRoute_true_ending' },
        nextNode: 'ch5_true_morning',
      },
      {
        id: 'route_good',
        text: '（继续）',
        condition: { requireFlag: 'endingRoute_good_ending' },
        nextNode: 'ch5_good_morning',
      },
      {
        id: 'route_bad',
        text: '（继续）',
        condition: { requireFlag: 'endingRoute_bad_ending' },
        nextNode: 'ch5_bad_morning',
      },
      {
        id: 'route_open',
        text: '（继续）',
        condition: { requireFlag: 'endingRoute_open_ending' },
        nextNode: 'ch5_open_morning',
      },
      {
        id: 'route_default',
        text: '（继续）',
        nextNode: 'ch5_true_morning',
      },
    ],
  },

  // ══════════════════════════════════════════════
  // ██  真结局线：夏风重来（破镜重圆）
  // ══════════════════════════════════════════════

  // ====== 真结局 · 场景1：早晨——重逢后的日常 ======
  ch5_true_morning: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 开放办公区', time: '实习最后一天 · 周五上午 9:10' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '邮件里还有一句话："感谢你的付出，期待你正式入职后的表现。"' },
          { type: 'narration', text: '关掉邮件，抬起头。' },
          { type: 'narration', text: '她正好也看过来了，手里攥着手机，嘴角弯了一下。' },
          { type: 'narration', text: '我朝她竖了个大拇指。' },
          { type: 'narration', text: '她翻了个白眼——然后笑了出来。' },
          { type: 'inner', text: '那晚之后，我们没有做什么惊天动地的事。' },
          { type: 'inner', text: '只是中午一起去楼下吃了碗拉面。晚上加班的时候，她会给我带一杯咖啡。' },
          { type: 'inner', text: '同事们可能看出了什么，但谁也没问。' },
          { type: 'inner', text: '今天是最后一天了。该正式一点了吧。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '邮件点开了。"恭喜"两个字映入眼帘的那一刻，悬了一早上的心终于放下了。' },
          { type: 'narration', text: '一抬头，对面有个人在看自己，还竖了个大拇指。' },
          { type: 'narration', text: '……幼稚。' },
          { type: 'narration', text: '忍不住翻了个白眼，但嘴角还是弯了。' },
          { type: 'inner', text: '那晚之后，我们之间好像有什么东西变了。' },
          { type: 'inner', text: '没有刻意亲近，但距离缩短了。他会帮我接水，我会帮他拿快递。' },
          { type: 'inner', text: '大家心照不宣的那种，嗯。' },
          { type: 'inner', text: '不过他还没有正式说过什么。今天是最后一天了……' },
          { type: 'inner', text: '要等到什么时候啊，林屿。' },
        ],
      },
    },
    nextNode: 'ch5_true_packing',
  },

  // ====== 真结局 · 场景2：收拾工位 ======
  ch5_true_packing: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 工位', time: '实习最后一天 · 周五下午 16:00' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '下午四点，同事们陆续来告别。' },
          { type: 'narration', text: '老周拍了拍我的肩膀，说："小林不错，以后好好干。"' },
          { type: 'narration', text: '我开始收拾工位上的东西。马克杯、耳机、那盒开了一半的润喉糖。' },
          { type: 'narration', text: '抽屉最里面，有一个小盒子。' },
          { type: 'narration', text: '打开来看——是一条项链，吊坠是一颗小小的星星。' },
          { type: 'inner', text: '这是高考后买的。本来打算当毕业礼物送给她。' },
          { type: 'inner', text: '后来……没有机会了。就一直放在身边，从高中搬到大学，从大学带到了这里。' },
          { type: 'inner', text: '迟到了四年。但今天，应该可以了吧。' },
          { type: 'narration', text: '把盒子揣进口袋里。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '工位上的东西不多。几支笔、一个小台历、一个抱枕。' },
          { type: 'narration', text: '整理到最后，从文件夹的夹层里翻出了一个信封。' },
          { type: 'narration', text: '是那封信。' },
          { type: 'inner', text: '当年写了又撕、撕了又写的道歉信。' },
          { type: 'inner', text: '最终的版本被我塞在日记本里，带去了大学，又带到了这座城市。' },
          { type: 'inner', text: '一直没有发出去。因为不知道该发给谁——那个消失的人，还是眼前的这个人？' },
          { type: 'inner', text: '现在知道了。是同一个人。' },
          { type: 'narration', text: '把信封放进包里。' },
          { type: 'narration', text: '今天，该给它一个交代了。' },
        ],
      },
    },
    nextNode: 'ch5_true_downstairs',
  },

  // ====== 真结局 · 场景3：公司楼下 ======
  ch5_true_downstairs: {
    type: 'dialogue',
    scene: { id: 'company_entrance', name: '星芒互娱 · 公司楼下', time: '实习最后一天 · 周五傍晚 17:30' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '推开玻璃门走出来，傍晚的风刚好吹过来。' },
          { type: 'narration', text: '暖的。带着盛夏的味道。' },
          { type: 'narration', text: '她已经站在公司楼下了，背对着我，仰头看天。' },
          { type: 'narration', text: '夕阳把她的影子拉得很长。' },
          { speaker: '林屿', text: '「等很久了？」' },
          { speaker: '苏晚', text: '「没有。就几分钟。」' },
          { type: 'narration', text: '她转过身来，夕阳的光落在她的脸上，眼睛亮亮的。' },
          { type: 'narration', text: '像极了高二那年，学校天台上，她给我指北极星的那个下午。' },
          { speaker: '苏晚', text: '「转正邮件收到了？」' },
          { speaker: '林屿', text: '「收到了。你呢？」' },
          { speaker: '苏晚', text: '「嗯，收到了。」' },
          { type: 'narration', text: '两个人笑了笑。' },
          { type: 'narration', text: '然后同时沉默了。' },
          { type: 'inner', text: '口袋里的盒子硌着大腿。该拿出来了。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '站在公司楼下等他。' },
          { type: 'narration', text: '傍晚的风很舒服，带着夏天的温度。' },
          { type: 'narration', text: '身后传来玻璃门推开的声音。不用回头也知道是谁。' },
          { speaker: '林屿', text: '「等很久了？」' },
          { speaker: '苏晚', text: '「没有。就几分钟。」' },
          { type: 'narration', text: '转过身，夕阳正好打在他身上。衬衫领口微微敞开，很好看。' },
          { type: 'inner', text: '好看什么啊。冷静一点，苏晚。' },
          { speaker: '苏晚', text: '「转正邮件收到了？」' },
          { speaker: '林屿', text: '「收到了。你呢？」' },
          { speaker: '苏晚', text: '「嗯，收到了。」' },
          { type: 'narration', text: '笑了笑。然后同时安静了。' },
          { type: 'narration', text: '他好像在犹豫什么，手一直插在口袋里，手指捏着什么东西。' },
          { type: 'inner', text: '你在紧张什么呀……' },
        ],
      },
    },
    nextNode: 'ch5_true_gift_exchange',
  },

  // ====== 真结局 · 场景4：礼物交换 ======
  ch5_true_gift_exchange: {
    type: 'dialogue',
    scene: { id: 'company_entrance', name: '星芒互娱 · 公司楼下', time: '实习最后一天 · 周五傍晚 17:35' },
    perspectives: {
      male: {
        dialogues: [
          { speaker: '林屿', text: '「苏晚。」' },
          { speaker: '苏晚', text: '「嗯？」' },
          { type: 'narration', text: '从口袋里掏出那个小盒子。手指微微发抖。' },
          { speaker: '林屿', text: '「这个……本来是高考后准备送你的毕业礼物。」' },
          { speaker: '林屿', text: '「迟到了四年。但是……我不想让它再等了。」' },
          { type: 'narration', text: '打开盒子。一条银色的项链，吊坠是一颗小小的星星，在夕阳下闪了一下。' },
          { type: 'narration', text: '她愣住了。' },
          { type: 'narration', text: '然后——她从包里掏出了一个信封。' },
          { speaker: '苏晚', text: '「我也有东西给你。」' },
          { speaker: '苏晚', text: '「这是当年我写了很多次都没敢发出去的信。道歉信。本来想高考后给你的。」' },
          { type: 'narration', text: '信封有点旧了，角上磨出了毛边。' },
          { type: 'narration', text: '我接过来，看到信封上用很工整的字写着：' },
          { type: 'narration', text: '"林屿 收"。' },
          { type: 'inner', text: '原来我们都在等一个机会。等了四年。' },
          { type: 'narration', text: '眼眶有点热。但忍住了。' },
        ],
      },
      female: {
        dialogues: [
          { speaker: '林屿', text: '「苏晚。」' },
          { speaker: '苏晚', text: '「嗯？」' },
          { type: 'narration', text: '他从口袋里掏出一个小盒子。手在抖。' },
          { speaker: '林屿', text: '「这个……本来是高考后准备送你的毕业礼物。」' },
          { speaker: '林屿', text: '「迟到了四年。但是……我不想让它再等了。」' },
          { type: 'narration', text: '盒子打开。一颗小小的星星吊坠，在夕阳下一闪一闪。' },
          { type: 'inner', text: '……星星。' },
          { type: 'inner', text: '他记得。天台上看星星那次，我说北极星不会移动。然后他说——' },
          { type: 'narration', text: '眼眶一下子就红了。' },
          { type: 'narration', text: '然后赶紧从包里翻出那个信封。' },
          { speaker: '苏晚', text: '「我也有东西给你。」' },
          { speaker: '苏晚', text: '「这是当年我写了很多次都没敢发出去的信。道歉信。本来想高考后给你的。」' },
          { type: 'narration', text: '他接过去，看到信封上的字。手指沿着"林屿 收"三个字慢慢划过。' },
          { type: 'narration', text: '他没说话。但我看到他使劲眨了两下眼睛。' },
          { type: 'inner', text: '林屿。你是不是也忍着不哭啊。' },
        ],
      },
    },
    nextNode: 'ch5_true_confession',
  },

  // ====== 真结局 · 场景5：告白 ======
  ch5_true_confession: {
    type: 'dialogue',
    scene: { id: 'company_entrance', name: '星芒互娱 · 公司楼下', time: '实习最后一天 · 周五傍晚 17:40' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '把信封收好，深吸了一口气。' },
          { speaker: '林屿', text: '「苏晚同学。」' },
          { type: 'narration', text: '她抬起头。眼里有泪光，但在笑。' },
          { speaker: '林屿', text: '「当年的毕业礼物迟到了四年。当年该说的话也迟到了四年。」' },
          { speaker: '林屿', text: '「所以——」' },
          { speaker: '林屿', text: '「愿意给我一个补过的机会，重新和我在一起吗？」' },
          { type: 'narration', text: '说完这句话，心跳快得像要从胸口蹦出来。' },
          { type: 'narration', text: '她低下头。肩膀在抖。' },
          { type: 'inner', text: '她在哭？还是在笑？' },
          { type: 'narration', text: '过了几秒钟——她抬起头，眼泪流了下来，但嘴角弯成了一个弧度。' },
          { speaker: '苏晚', text: '「好啊，林屿同学。」' },
          { speaker: '苏晚', text: '「这一次——不许再不告而别了。」' },
          { type: 'narration', text: '笑了。眼泪也跟着流了。' },
          { speaker: '林屿', text: '「不会了。这次说什么都不会了。」' },
          { type: 'narration', text: '伸出手。她把手放了上来。' },
          { type: 'narration', text: '十指交扣。掌心的温度，暖得要命。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '他把信封小心翼翼地放进口袋里，然后看着我。' },
          { speaker: '林屿', text: '「苏晚同学。」' },
          { type: 'narration', text: '叫我"苏晚同学"。这个称呼，高中的时候他也这么叫过。' },
          { speaker: '林屿', text: '「当年的毕业礼物迟到了四年。当年该说的话也迟到了四年。」' },
          { speaker: '林屿', text: '「所以——」' },
          { speaker: '林屿', text: '「愿意给我一个补过的机会，重新和我在一起吗？」' },
          { type: 'narration', text: '心脏像是被人攥住了，然后猛地松开。' },
          { type: 'narration', text: '低下头。眼泪控制不住地流了出来。' },
          { type: 'inner', text: '等了四年。这句话我等了四年。' },
          { type: 'narration', text: '抬起头的时候，已经分不清是哭还是笑了。' },
          { speaker: '苏晚', text: '「好啊，林屿同学。」' },
          { speaker: '苏晚', text: '「这一次——不许再不告而别了。」' },
          { speaker: '林屿', text: '「不会了。这次说什么都不会了。」' },
          { type: 'narration', text: '他伸出手。我把手放上去。' },
          { type: 'narration', text: '十指交扣的那一刻，好像四年的时间被一笔勾销了。' },
          { type: 'inner', text: '原来等待是有意义的。只要最后等到的人，是你。' },
        ],
      },
    },
    nextNode: 'ch5_true_walk_home',
  },

  // ====== 真结局 · 场景6：重走林荫道 ======
  ch5_true_walk_home: {
    type: 'dialogue',
    scene: { id: 'tree_lined_road', name: '城市街道 · 林荫道', time: '实习最后一天 · 周五傍晚 18:00' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '我们并肩走在路上。' },
          { type: 'narration', text: '夏天的风吹过来，把行道树的叶子吹得沙沙响。' },
          { type: 'narration', text: '阳光从树叶的缝隙里洒下来，落在她的头发上，亮晶晶的。' },
          { speaker: '苏晚', text: '「这条路……好像高中放学那条林荫道。」' },
          { speaker: '林屿', text: '「嗯。」' },
          { speaker: '苏晚', text: '「那时候你每天都在校门口等我。」' },
          { speaker: '林屿', text: '「你每次都迟到。」' },
          { speaker: '苏晚', text: '「才不是迟到！是你每次都到得太早！」' },
          { type: 'narration', text: '笑了。' },
          { type: 'narration', text: '手一直牵着。谁也没有松。' },
          { type: 'narration', text: '路过一家冰淇淋店，她的目光飘过去又飘回来。' },
          { speaker: '林屿', text: '「想吃？」' },
          { speaker: '苏晚', text: '「没有。」' },
          { speaker: '林屿', text: '「你每次说没有的时候，意思都是想。」' },
          { speaker: '苏晚', text: '「……你什么时候变得这么了解我了。」' },
          { speaker: '林屿', text: '「一直都很了解。只是以前没机会说。」' },
          { type: 'narration', text: '她的耳朵红了。' },
          { type: 'narration', text: '买了两支冰淇淋。她要了薄荷的，我要了巧克力的。跟高中那时候一样。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '并肩走在路上。手牵着手。' },
          { type: 'narration', text: '像是做梦一样。但掌心的温度告诉自己，这是真的。' },
          { type: 'narration', text: '夏天的风很温柔，吹得行道树沙沙响。阳光从叶子间漏下来，斑驳地落在地上。' },
          { speaker: '苏晚', text: '「这条路……好像高中放学那条林荫道。」' },
          { speaker: '林屿', text: '「嗯。」' },
          { speaker: '苏晚', text: '「那时候你每天都在校门口等我。」' },
          { speaker: '林屿', text: '「你每次都迟到。」' },
          { speaker: '苏晚', text: '「才不是迟到！是你每次都到得太早！」' },
          { type: 'narration', text: '吵着吵着就笑了。像高中那样。' },
          { type: 'narration', text: '路过一家冰淇淋店，余光扫了一下——' },
          { speaker: '林屿', text: '「想吃？」' },
          { speaker: '苏晚', text: '「没有。」' },
          { speaker: '林屿', text: '「你每次说没有的时候，意思都是想。」' },
          { type: 'inner', text: '——！他什么时候这么嘴了？' },
          { type: 'narration', text: '最后还是买了两支冰淇淋。薄荷和巧克力。' },
          { type: 'narration', text: '跟高中那时候一模一样。' },
          { type: 'inner', text: '有些东西变了。但更多的东西，一直没变。' },
        ],
      },
    },
    nextNode: 'ch5_true_ending_final',
  },

  // ====== 真结局 · 终幕：夏风重来 ======
  ch5_true_ending_final: {
    type: 'dialogue',
    scene: { id: 'tree_lined_road', name: '城市街道 · 林荫道', time: '实习最后一天 · 周五傍晚 18:30' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '走着走着，夕阳慢慢沉下去了。' },
          { type: 'narration', text: '天边的云被染成了橘红色，像燃烧的棉花糖。' },
          { type: 'narration', text: '她突然停下来，抬头看天。' },
          { speaker: '苏晚', text: '「林屿，你看。今天的晚霞好好看。」' },
          { type: 'narration', text: '我看着她被晚霞染红的侧脸。' },
          { speaker: '林屿', text: '「嗯。很好看。」' },
          { type: 'inner', text: '但我看的不是晚霞。' },
          { speaker: '苏晚', text: '「你又在看我。」' },
          { speaker: '林屿', text: '「嗯。」' },
          { speaker: '苏晚', text: '「不害臊吗？」' },
          { speaker: '林屿', text: '「不害臊。」' },
          { type: 'narration', text: '她笑着推了我一下，然后重新把手伸过来。' },
          { type: 'narration', text: '十指交扣。这一次，再也不会松开。' },
          { type: 'narration', text: '——' },
          { type: 'narration', text: '那年夏天的风，迟到了四年。' },
          { type: 'narration', text: '但终究还是吹到了身边。' },
          { type: 'narration', text: '而这一次，我牵住了她的手。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '走着走着，夕阳慢慢沉了下去。' },
          { type: 'narration', text: '整个天空被染成了橘红色，好漂亮。' },
          { speaker: '苏晚', text: '「林屿，你看。今天的晚霞好好看。」' },
          { type: 'narration', text: '转过头——他压根没在看天。' },
          { speaker: '苏晚', text: '「你又在看我。」' },
          { speaker: '林屿', text: '「嗯。」' },
          { speaker: '苏晚', text: '「不害臊吗？」' },
          { speaker: '林屿', text: '「不害臊。」' },
          { type: 'narration', text: '……这个人。' },
          { type: 'narration', text: '笑着推了他一下。然后重新把手伸过去。' },
          { type: 'narration', text: '他握住了。很紧，很暖。' },
          { type: 'narration', text: '——' },
          { type: 'narration', text: '那年夏天有一个未接来电。' },
          { type: 'narration', text: '四年后的今天，终于被接通了。' },
          { type: 'narration', text: '电话那头的人说：' },
          { type: 'narration', text: '"这次不会挂了。"' },
        ],
      },
    },
    nextNode: 'ch5_true_ending_card',
  },

  // ====== 真结局 · 结局卡 ======
  ch5_true_ending_card: {
    type: 'chapter_end',
    isGameEnd: true,
    endingId: 'true_ending',
    endingTitle: '真结局：夏风重来',
    endingSubtitle: '破镜重圆',
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '—— 真结局 · 夏风重来 ——' },
          { type: 'narration', text: '迟到了四年的风，终于吹到了身边。' },
          { type: 'narration', text: '这一次，牵住了彼此的手。再也不会松开。' },
          { type: 'narration', text: '—— 全剧终 ——' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '—— 真结局 · 夏风重来 ——' },
          { type: 'narration', text: '那个未接来电，终于被接通了。' },
          { type: 'narration', text: '电话那头的人说："这次不会挂了。"' },
          { type: 'narration', text: '—— 全剧终 ——' },
        ],
      },
    },
  },

  // ══════════════════════════════════════════════
  // ██  好结局线：和解为友（体面告别）
  // ══════════════════════════════════════════════

  // ====== 好结局 · 场景1：散伙饭 ======
  ch5_good_morning: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 开放办公区', time: '实习最后一天 · 周五上午 9:10' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '邮件里那句"恭喜"，让整个人松了一口气。' },
          { type: 'narration', text: '抬起头，看到苏晚也在看手机，表情从紧张变成了微笑。' },
          { type: 'narration', text: '我们对视了一眼，她朝我点了点头。' },
          { type: 'inner', text: '那晚之后，我们变得很坦然。不尴尬，不疏远，也不刻意靠近。' },
          { type: 'inner', text: '就像……老朋友。' },
          { type: 'narration', text: '下午五点，老周在群里发了消息："今晚散伙饭，老地方，不许缺席！"' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '转正邮件收到的那一刻，终于可以放心了。' },
          { type: 'narration', text: '一抬头，对面的他也在笑。我们对视了一眼，我朝他点了点头。' },
          { type: 'inner', text: '那晚之后，我们之间的空气变得干净了很多。' },
          { type: 'inner', text: '没有了未解的心结，没有了欲言又止。取而代之的是一种轻松的默契。' },
          { type: 'inner', text: '该放下的都放下了。剩下的，就好好做同事，做朋友。' },
          { type: 'narration', text: '下午五点，老周在群里喊散伙饭。' },
        ],
      },
    },
    nextNode: 'ch5_good_farewell_dinner',
  },

  // ====== 好结局 · 场景2：散伙饭上 ======
  ch5_good_farewell_dinner: {
    type: 'dialogue',
    scene: { id: 'restaurant', name: '湘菜馆 · 包间', time: '实习最后一天 · 周五晚上 19:00' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '还是上次庆功宴的那家湘菜馆。还是同一个包间。' },
          { type: 'narration', text: '但气氛不一样了。上次是庆祝，这次是告别。' },
          { type: 'narration', text: '她坐在我旁边。碰杯的时候，可乐和啤酒的声音"叮"了一下。' },
          { speaker: '苏晚', text: '「三个月，辛苦了。」' },
          { speaker: '林屿', text: '「你也是。」' },
          { type: 'narration', text: '老周端着酒杯起来讲话，说了一大段煽情的，最后那句是："以后都是正式员工了，别的不说，加班还是跑不掉的。"' },
          { type: 'narration', text: '全桌人都笑了。' },
          { type: 'narration', text: '笑着笑着，眼眶有点酸。不知道是因为酒，还是因为别的。' },
          { speaker: '林屿', text: '「你少喝点。」' },
          { speaker: '苏晚', text: '「我喝的是可乐。你管我。」' },
          { type: 'narration', text: '……确实是可乐。' },
          { type: 'narration', text: '但这种习惯性的关心，好像已经改不掉了。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '散伙饭。还是那家湘菜馆，连座位都差不多。' },
          { type: 'narration', text: '他坐在旁边。碰杯的时候目光交汇了一下，都笑了。' },
          { speaker: '苏晚', text: '「三个月，辛苦了。」' },
          { speaker: '林屿', text: '「你也是。」' },
          { type: 'narration', text: '老周照例站起来讲话，讲了一堆实习生有多不容易，最后话锋一转说加班不能少。' },
          { type: 'narration', text: '大家哄笑。有人开始拍合照，有人开始加微信。' },
          { speaker: '林屿', text: '「你少喝点。」' },
          { speaker: '苏晚', text: '「我喝的是可乐。你管我。」' },
          { type: 'inner', text: '说完才反应过来——这种对话，好像高中也发生过。' },
          { type: 'inner', text: '有些习惯，大概永远都改不掉了。不过……也不需要改。' },
        ],
      },
    },
    nextNode: 'ch5_good_walk_after_dinner',
  },

  // ====== 好结局 · 场景3：散伙饭后并肩走 ======
  ch5_good_walk_after_dinner: {
    type: 'dialogue',
    scene: { id: 'road', name: '城市街道', time: '实习最后一天 · 周五晚上 21:30' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '饭局散场。同事们三三两两地离开。' },
          { type: 'narration', text: '她站在餐厅门口，扎了个马尾，被晚风吹得一晃一晃。' },
          { speaker: '苏晚', text: '「走一段？」' },
          { speaker: '林屿', text: '「好。」' },
          { type: 'narration', text: '并肩走在马路上。路灯把影子拉得很长。' },
          { type: 'narration', text: '跟上次庆功宴之后一样。但心态完全不同了。' },
          { type: 'narration', text: '上次走在路上的时候，心里装了太多没说出口的话。这次，轻松多了。' },
          { speaker: '苏晚', text: '「你还记得第一天上班吗？在电梯里遇到你，我差点没叫出声来。」' },
          { speaker: '林屿', text: '「我也是。还以为自己看错了。」' },
          { speaker: '苏晚', text: '「那时候你脸上的表情可真好笑。」' },
          { speaker: '林屿', text: '「你那时候也没好到哪去。」' },
          { type: 'narration', text: '两个人同时笑了。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '出了餐厅，夜风一吹，酒意散了不少——虽然我喝的是可乐。' },
          { speaker: '苏晚', text: '「走一段？」' },
          { speaker: '林屿', text: '「好。」' },
          { type: 'narration', text: '并肩走着。路灯在两个人之间打下一个温暖的光圈。' },
          { type: 'narration', text: '不像上次走夜路那么沉重了。这次的步子很轻，心也很轻。' },
          { speaker: '苏晚', text: '「你还记得第一天上班吗？在电梯里遇到你，我差点没叫出声来。」' },
          { speaker: '林屿', text: '「我也是。还以为自己看错了。」' },
          { speaker: '苏晚', text: '「那时候你脸上的表情可真好笑。」' },
          { speaker: '林屿', text: '「你那时候也没好到哪去。」' },
          { type: 'narration', text: '笑了。像是在聊一个很远很远的故事。' },
          { type: 'inner', text: '三个月前的自己，大概想不到会有这一天吧。' },
        ],
      },
    },
    nextNode: 'ch5_good_farewell',
  },

  // ====== 好结局 · 场景4：体面告别 ======
  ch5_good_farewell: {
    type: 'dialogue',
    scene: { id: 'road', name: '城市街道 · 路口', time: '实习最后一天 · 周五晚上 22:00' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '走到一个路口，该分开走了。' },
          { type: 'narration', text: '她停下来，转过身。' },
          { speaker: '苏晚', text: '「林屿。」' },
          { speaker: '林屿', text: '「嗯。」' },
          { speaker: '苏晚', text: '「当年的事……对不起。我当年没有问清楚，就自己下了结论。」' },
          { speaker: '林屿', text: '「我也对不起。所有的事都应该说清楚的。」' },
          { type: 'narration', text: '她笑了。不是苦笑，是真的、坦然的笑。' },
          { speaker: '苏晚', text: '「好啦。都过去了。以后我们是同事，也是朋友。」' },
          { speaker: '林屿', text: '「嗯。朋友。」' },
          { speaker: '苏晚', text: '「那——祝前程似锦，林屿同学。」' },
          { speaker: '林屿', text: '「你也是。苏晚同学。」' },
          { type: 'narration', text: '她笑着挥了挥手，转身朝另一个方向走了。' },
          { type: 'narration', text: '马尾一晃一晃的，步伐很轻快。' },
          { type: 'inner', text: '朋友。这个身份，挺好的。' },
          { type: 'inner', text: '过去的喜欢，就留在青春里吧。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '路口到了。两个方向，两条路。' },
          { type: 'narration', text: '停下来，转过身。' },
          { speaker: '苏晚', text: '「林屿。」' },
          { speaker: '林屿', text: '「嗯。」' },
          { speaker: '苏晚', text: '「当年的事……对不起。我当年没有问清楚，就自己下了结论。」' },
          { speaker: '林屿', text: '「我也对不起。所有的事都应该说清楚的。」' },
          { type: 'narration', text: '笑了一下。这次的笑，轻松得像是卸下了一副铠甲。' },
          { speaker: '苏晚', text: '「好啦。都过去了。以后我们是同事，也是朋友。」' },
          { speaker: '林屿', text: '「嗯。朋友。」' },
          { speaker: '苏晚', text: '「那——祝前程似锦，林屿同学。」' },
          { speaker: '林屿', text: '「你也是。苏晚同学。」' },
          { type: 'narration', text: '挥了挥手，转身走了。' },
          { type: 'narration', text: '走了几步之后，忍不住回头看了一眼。他还站在路口。' },
          { type: 'inner', text: '再见了，当年的那个男孩。' },
          { type: 'inner', text: '谢谢你让我知道了真相。也谢谢你，愿意做我的朋友。' },
        ],
      },
    },
    nextNode: 'ch5_good_ending_epilogue',
  },

  // ====== 好结局 · 尾声：茶水间偶遇 ======
  ch5_good_ending_epilogue: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 茶水间', time: '正式入职后 · 某个周三下午' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '正式入职后的第一周。' },
          { type: 'narration', text: '下午三点，去茶水间接了杯水，转身的时候差点撞上一个人。' },
          { speaker: '苏晚', text: '「又在这碰到你。」' },
          { speaker: '林屿', text: '「你也来接水？」' },
          { speaker: '苏晚', text: '「嗯。下午犯困。」' },
          { type: 'narration', text: '她端着杯子，靠在饮水机旁边，看着我笑了一下。' },
          { type: 'narration', text: '很自然的笑。像认识了很多年的老朋友。' },
          { speaker: '苏晚', text: '「你那个需求评审过了吗？」' },
          { speaker: '林屿', text: '「过了。你那个呢？」' },
          { speaker: '苏晚', text: '「还在改。设计稿又被打回来了。」' },
          { speaker: '林屿', text: '「加油。」' },
          { speaker: '苏晚', text: '「谢啦。」' },
          { type: 'narration', text: '她端着杯子走了。路过我身边的时候，拍了一下我的肩膀。' },
          { type: 'narration', text: '很轻，很自然。' },
          { type: 'inner', text: '坦然又自在。这就是最好的状态了吧。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '正式入职的第一周。' },
          { type: 'narration', text: '去茶水间接水，差点跟一个人撞上。' },
          { speaker: '苏晚', text: '「又在这碰到你。」' },
          { speaker: '林屿', text: '「你也来接水？」' },
          { speaker: '苏晚', text: '「嗯。下午犯困。」' },
          { type: 'narration', text: '靠在饮水机旁边，两个人有一搭没一搭地聊工作。' },
          { type: 'narration', text: '很自然。像认识了很多年的朋友。' },
          { speaker: '苏晚', text: '「你那个需求评审过了吗？」' },
          { speaker: '林屿', text: '「过了。你那个呢？」' },
          { speaker: '苏晚', text: '「还在改。设计稿又被打回来了。」' },
          { speaker: '林屿', text: '「加油。」' },
          { speaker: '苏晚', text: '「谢啦。」' },
          { type: 'narration', text: '端着杯子走了。路过他身边的时候，顺手拍了一下他的肩膀。' },
          { type: 'narration', text: '他没躲。笑了一下。' },
          { type: 'inner', text: '过去的喜欢留在青春里。现在的友谊，刚刚好。' },
          { type: 'inner', text: '这就够了。' },
        ],
      },
    },
    nextNode: 'ch5_good_ending_card',
  },

  // ====== 好结局 · 结局卡 ======
  ch5_good_ending_card: {
    type: 'chapter_end',
    isGameEnd: true,
    endingId: 'good_ending',
    endingTitle: '好结局：和解为友',
    endingSubtitle: '体面告别',
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '—— 好结局 · 和解为友 ——' },
          { type: 'narration', text: '解开了心结，放下了遗憾。' },
          { type: 'narration', text: '过去的喜欢留在青春里，未来的路上多了一个好朋友。' },
          { type: 'narration', text: '—— 全剧终 ——' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '—— 好结局 · 和解为友 ——' },
          { type: 'narration', text: '解开了心结，放下了遗憾。' },
          { type: 'narration', text: '再见了，当年的那个男孩。谢谢你，愿意做我的朋友。' },
          { type: 'narration', text: '—— 全剧终 ——' },
        ],
      },
    },
  },

  // ============================
  // ===== 坏结局线：彻底陌路 =====
  // ============================

  // ====== 场景1：苏晚的空工位 ======
  ch5_bad_morning: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 开放办公区', time: '实习最后一天 · 周五上午 9:00' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '实习最后一天。' },
          { type: 'narration', text: '走进办公室，习惯性地扫了一眼苏晚的工位。' },
          { type: 'narration', text: '——空的。' },
          { type: 'narration', text: '电脑关着，桌面收拾得干干净净，像从来没有人坐过一样。' },
          { type: 'narration', text: '那盆她养了两个月的小多肉也不在了。' },
          { type: 'narration', text: '心里咯噔了一下，但又觉得可能是她来得晚。' },
          { type: 'narration', text: '放下背包，打开电脑。手机震了——HR群发的转正邮件。' },
          { type: 'narration', text: '"恭喜你通过转正考核，正式成为星芒互娱的一员。"' },
          { type: 'narration', text: '本该高兴的。可目光又飘回了那个空空的工位。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '行李箱在出租屋的地板上摊开着，衣服、书、杂物堆成一座小山。' },
          { type: 'narration', text: '今天是实习的最后一天。也是在这个城市的最后一天。' },
          { type: 'narration', text: '昨晚给项目经理发了邮件，放弃转正。' },
          { type: 'narration', text: '理由写得很体面——"个人职业规划调整，感谢公司三个月的栽培。"' },
          { type: 'narration', text: '只有自己知道，真正的原因坐在办公室里，离我只有三排工位的距离。' },
          { type: 'narration', text: '手机亮了一下。北京那家公司的HR发来入职确认函。' },
          { type: 'narration', text: '新的城市，新的开始。离他足够远的开始。' },
          { type: 'narration', text: '手指悬在屏幕上方，犹豫了三秒，按下了"确认接受"。' },
        ],
      },
    },
    nextNode: 'ch5_bad_empty_desk',
  },

  // ====== 场景2：空工位的发现 ======
  ch5_bad_empty_desk: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 开放办公区', time: '实习最后一天 · 周五上午 10:30' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '十点半了，苏晚的工位还是空的。' },
          { type: 'narration', text: '微信点开她的头像，输入了一行字——"今天不来上班吗？"' },
          { type: 'narration', text: '盯着那行字看了五秒，又一个个删掉。' },
          { type: 'narration', text: '不知道从什么时候起，连发一条正常的消息都变成了一件需要鼓起勇气的事。' },
          { type: 'dialogue', speaker: '方远', text: '苏晚好像放弃转正了，昨晚给组长发的邮件。', avatar: 'colleague_male' },
          { type: 'narration', text: '手指顿在键盘上，像是被人在胸口推了一把。' },
          { type: 'dialogue', speaker: '林屿', text: '……什么时候的事？' },
          { type: 'dialogue', speaker: '方远', text: '昨晚吧，今早群里传开了。说是去北京那家公司了。', avatar: 'colleague_male' },
          { type: 'narration', text: '北京。' },
          { type: 'narration', text: '离这里一千多公里。' },
          { type: 'narration', text: '啪嗒——钢笔掉在地上，我弯腰去捡，藏住了脸上不知道是什么表情。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '出租屋里只剩最后一个纸箱没封口。' },
          { type: 'narration', text: '翻到了一个旧文件夹——星芒互娱的实习手册，第一页还有入职时签的名。' },
          { type: 'narration', text: '七月十五号，苏晚。' },
          { type: 'narration', text: '名字旁边被自己无意间画了一个小太阳。' },
          { type: 'narration', text: '那天心情真好啊。新城市，新工作，一切都是崭新的。' },
          { type: 'narration', text: '然后走进电梯，看见了一个绝对不应该出现在这里的人。' },
          { type: 'narration', text: '……实习手册丢进了纸箱，和那些不想带走又不忍扔掉的东西堆在一起。' },
          { type: 'narration', text: '胶带封了口，贴上快递单，寄回老家。' },
          { type: 'narration', text: '有些东西就该留在原地。包括回忆。' },
        ],
      },
    },
    nextNode: 'ch5_bad_last_message',
  },

  // ====== 场景3：最后一条微信 ======
  ch5_bad_last_message: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 茶水间', time: '实习最后一天 · 周五下午 2:00' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '下午两点，手机震了。' },
          { type: 'narration', text: '是苏晚。三天来的第一条消息。' },
          { type: 'narration', text: '怔了一下，点开。' },
          { type: 'dialogue', speaker: '苏晚', text: '林屿，我走了。去北京。', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '苏晚', text: '不是因为工作，你知道的。', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '苏晚', text: '我们之间的事，我想了很久。回不去了。', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '苏晚', text: '当年的事我有错，你也有错。谁的错多一点，已经不重要了。', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '苏晚', text: '重要的是，每次看见你，我都会想起那个夏天。不是甜的那些，是后面所有的难过。', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '苏晚', text: '我不想再难过了。', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '苏晚', text: '祝你工作顺利。再也不见。', avatar: 'su_wan' },
          { type: 'narration', text: '长长的消息，像是早就写好存在草稿箱里的。' },
          { type: 'narration', text: '手指悬在屏幕上，打了又删，删了又打。' },
          { type: 'narration', text: '最终什么也没发出去。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '站在出租屋门口，环顾了最后一圈。' },
          { type: 'narration', text: '空荡荡的。就像三个月前刚搬进来时一样。' },
          { type: 'narration', text: '打开微信，找到林屿的头像。' },
          { type: 'narration', text: '那条消息是出发前最后的任性。存了很久，改了很多版。' },
          { type: 'narration', text: '最初写了三千字，后来删到三百，最后只剩几行。' },
          { type: 'narration', text: '该说的都说了。不该说的也说了。' },
          { type: 'narration', text: '按下发送键的那一刻，眼眶有点热。' },
          { type: 'narration', text: '但没哭。忍住了。' },
          { type: 'narration', text: '大人应该体面一点。' },
          { type: 'inner', text: '再见了，林屿。这次是真的再见。' },
        ],
      },
    },
    nextNode: 'ch5_bad_delete',
  },

  // ====== 场景4：删除拉黑 ======
  ch5_bad_delete: {
    type: 'dialogue',
    scene: { id: 'apartment', name: '苏晚的出租屋 / 公司办公区', time: '实习最后一天 · 周五下午 2:15' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '想了十分钟，打了一行字。' },
          { type: 'dialogue', speaker: '林屿', text: '苏晚，我有话想……' },
          { type: 'narration', text: '发送失败。' },
          { type: 'narration', text: '消息旁边多了一个红色感叹号。' },
          { type: 'narration', text: '点开她的头像——"对方已开启好友验证，你还不是对方的好友。"' },
          { type: 'narration', text: '……' },
          { type: 'narration', text: '她把我删了。' },
          { type: 'narration', text: '打电话过去——"您拨打的号码已被设置为拒接所有来电。"' },
          { type: 'narration', text: '拉黑了。电话也拉黑了。' },
          { type: 'narration', text: '手机放在桌上，屏幕暗了，亮了，又暗了。' },
          { type: 'narration', text: '茶水间的人来来往往，没有人注意到角落里那个握着手机发愣的人。' },
          { type: 'inner', text: '……真的不见了。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '消息发出去以后，深吸了一口气。' },
          { type: 'narration', text: '手指点进林屿的头像——' },
          { type: 'narration', text: '"删除联系人"。' },
          { type: 'narration', text: '确认。' },
          { type: 'narration', text: '然后打开手机通讯录，找到那个号码——"加入黑名单"。' },
          { type: 'narration', text: '确认。' },
          { type: 'narration', text: '做完这些，手突然开始抖。' },
          { type: 'narration', text: '扑通——坐在了空荡荡的地板上，把脸埋进膝盖里。' },
          { type: 'narration', text: '没有哭出声。只是肩膀在抖。' },
          { type: 'narration', text: '很久很久之后，站起来，用袖子擦了擦脸。' },
          { type: 'narration', text: '拖着行李箱，关上门，钥匙塞进房东指定的信箱里。' },
          { type: 'inner', text: '走吧。别回头了。' },
        ],
      },
    },
    nextNode: 'ch5_bad_aftermath',
  },

  // ====== 场景5：午后余波 ======
  ch5_bad_aftermath: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 开放办公区', time: '实习最后一天 · 周五下午 4:00' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '下午四点，阳光斜斜地照在苏晚的空工位上。' },
          { type: 'narration', text: '同事们在群里热热闹闹地讨论晚上的散伙饭。' },
          { type: 'narration', text: '谁说了一句"苏晚不来了真可惜"，然后话题就过去了。' },
          { type: 'narration', text: '大人的世界就是这样——离别不需要太多仪式感，几句"可惜"就够了。' },
          { type: 'narration', text: '只有我知道，那个工位空了以后，整个办公室都变得不对劲。' },
          { type: 'narration', text: '光线不对。声音不对。连空气的温度都不对。' },
          { type: 'narration', text: '手伸进口袋——那条星星项链还在，被摸得温热。' },
          { type: 'narration', text: '原本打算今天还给她的。' },
          { type: 'narration', text: '现在……给谁呢？' },
          { type: 'inner', text: '三个月前在电梯里重逢的那一刻，我是真的以为，命运给了我一次补救的机会。' },
          { type: 'inner', text: '结果命运只是让我再确认一遍——有些东西，真的回不来了。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '高铁站的候车厅里，广播在报站。' },
          { type: 'narration', text: '"G1234次列车，开往北京南站，即将开始检票。"' },
          { type: 'narration', text: '行李箱就在脚边，手里攥着手机。' },
          { type: 'narration', text: '微信通讯录里，"L"字母分组下面空了一个位置。' },
          { type: 'narration', text: '以前那里有一个头像。现在没有了。' },
          { type: 'narration', text: '是自己删的。但还是忍不住点进去看了一眼。' },
          { type: 'narration', text: '好蠢啊。' },
          { type: 'narration', text: '检票口开了。排起了长队。' },
          { type: 'narration', text: '随着人流走过闸机，拖着行李箱走上站台。' },
          { type: 'inner', text: '这座城市我待了三个月。最美的风景是第一天的晚霞，最糟的回忆是最后一天的午后。' },
          { type: 'inner', text: '不，最糟的回忆是八年前那个夏天。但我不想再想了。' },
        ],
      },
    },
    nextNode: 'ch5_bad_departure',
  },

  // ====== 场景6：离别 ======
  ch5_bad_departure: {
    type: 'dialogue',
    scene: { id: 'train_station', name: '高铁站 / 公司', time: '实习最后一天 · 周五傍晚 6:30' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '下班了。' },
          { type: 'narration', text: '散伙饭推说不舒服，没去。' },
          { type: 'narration', text: '一个人走出公司大楼。' },
          { type: 'narration', text: '十月的傍晚，风已经有点凉了。' },
          { type: 'narration', text: '掏出手机，微信还停留在那个已经发不出消息的对话框。' },
          { type: 'narration', text: '最后一条消息——她说"再也不见"。' },
          { type: 'narration', text: '我连最后一句话都没来得及说。' },
          { type: 'narration', text: '抬头看天——晚霞很好看。橘红色的，像三个月前她入职那天一样。' },
          { type: 'narration', text: '只是那时候身边有她，现在身边只有风。' },
          { type: 'inner', text: '苏晚，我本来想说——' },
          { type: 'inner', text: '那年夏天的事，不是因为不喜欢你。是因为太喜欢了，所以太害怕了。' },
          { type: 'inner', text: '但这些话……你永远不会听到了吧。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '高铁平稳地驶出站台。' },
          { type: 'narration', text: '窗外的城市在后退——写字楼、立交桥、住宅区，越来越小。' },
          { type: 'narration', text: '有那么一瞬间，觉得那栋熟悉的办公楼好像在窗外一闪而过。' },
          { type: 'narration', text: '当然是错觉。高铁站离星芒互娱很远。' },
          { type: 'narration', text: '但那一瞬间，心还是揪了一下。' },
          { type: 'narration', text: '戴上耳机，播放列表随机到一首老歌。' },
          { type: 'narration', text: '是高中时他推荐给我的那首。' },
          { type: 'narration', text: '手指飞快地按了"下一首"。' },
          { type: 'narration', text: '窗外的天色暗了下来。高铁穿过一片稻田，穿过一座隧道。' },
          { type: 'narration', text: '出了隧道的时候，远处有几颗星星。' },
          { type: 'inner', text: '新的城市，新的工作，新的开始。' },
          { type: 'inner', text: '再也不用看到那个人了。' },
          { type: 'inner', text: '这样……就好了。' },
        ],
      },
    },
    nextNode: 'ch5_bad_epilogue',
  },

  // ====== 场景7：尾声——通讯录里消失的名字 ======
  ch5_bad_epilogue: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 开放办公区', time: '三个月后 · 冬天' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '——三个月后。' },
          { type: 'narration', text: '正式入职已经三个月了。' },
          { type: 'narration', text: '苏晚走后，她的工位很快被新来的实习生坐了。' },
          { type: 'narration', text: '一个很开朗的女孩子，桌上摆满了手办和零食。' },
          { type: 'narration', text: '完全不同的风格。但偶尔经过的时候，还是会下意识地看一眼。' },
          { type: 'narration', text: '然后提醒自己——那已经不是她的位置了。' },
          { type: 'narration', text: '冬天的某个晚上加班，翻通讯录找一个客户的联系方式。' },
          { type: 'narration', text: '划到"S"的分组——空空的。' },
          { type: 'narration', text: '以前那里有一个头像，备注写着"苏晚"。' },
          { type: 'narration', text: '现在什么都没有了。连删除的记录都看不到。' },
          { type: 'narration', text: '窗外下起了雪。今年的第一场雪。' },
          { type: 'narration', text: '北京也在下雪吗？' },
          { type: 'narration', text: '……不关我的事了。' },
          { type: 'narration', text: '关掉手机，继续加班。' },
          { type: 'narration', text: '桌子抽屉最深处，有一条星星项链，再也没有被拿出来过。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '——三个月后。' },
          { type: 'narration', text: '北京的冬天比想象中更冷。' },
          { type: 'narration', text: '新公司的节奏很快，忙起来的时候，确实没空想别的。' },
          { type: 'narration', text: '但闲下来的时候——比如深夜一个人走在地铁站的通道里，比如周末在公寓里煮一个人的方便面。' },
          { type: 'narration', text: '那些不想想的东西就会涌上来。' },
          { type: 'narration', text: '今天也下雪了。同事们都在朋友圈发雪景。' },
          { type: 'narration', text: '刷到一条——有人分享了公司附近银杏叶的照片。' },
          { type: 'narration', text: '照片里的银杏树长得很像星芒互娱门口那棵。' },
          { type: 'narration', text: '手指停了一下，然后很快划过去了。' },
          { type: 'narration', text: '冬天会过去的。春天会来的。' },
          { type: 'narration', text: '那些在心底的人，总有一天也会被雪盖住，慢慢化掉。' },
          { type: 'narration', text: '……大概吧。' },
          { type: 'narration', text: '把手机扣在桌上，裹了裹围巾，走进了北京的雪夜里。' },
        ],
      },
    },
    nextNode: 'ch5_bad_ending_card',
  },

  // ====== 坏结局结局卡 ======
  ch5_bad_ending_card: {
    type: 'chapter_end',
    isGameEnd: true,
    endingId: 'bad_ending',
    endingTitle: '彻底陌路',
    endingSubtitle: '有些人，注定只是生命中的过客。擦肩而过之后，各自天涯。',
    scene: { id: 'ending', name: '结局', time: '' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '—— 坏结局 · 彻底陌路 ——' },
          { type: 'narration', text: '那条星星项链始终没有交出去。' },
          { type: 'narration', text: '那些想说的话始终没有说出口。' },
          { type: 'narration', text: '那个人，从通讯录里消失了，也从生活里消失了。' },
          { type: 'narration', text: '但偶尔路过那棵银杏树的时候，还是会想——' },
          { type: 'narration', text: '如果当年的夏天，我勇敢一点点呢？' },
          { type: 'narration', text: '—— 全剧终 ——' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '—— 坏结局 · 彻底陌路 ——' },
          { type: 'narration', text: '北京的冬天很冷，但习惯了也就不觉得了。' },
          { type: 'narration', text: '就像习惯了通讯录里少一个人，习惯了不再看某条朋友圈，习惯了听到某首歌立刻切掉。' },
          { type: 'narration', text: '人的适应能力，比想象中强得多。' },
          { type: 'narration', text: '只是有时候梦里会回到那个夏天——十七岁，树荫下，他递过来一支冰淇淋。' },
          { type: 'narration', text: '醒来的时候枕头是凉的。' },
          { type: 'narration', text: '—— 全剧终 ——' },
        ],
      },
    },
  },

  // ==============================
  // ===== 开放结局线：未完待续 =====
  // ==============================

  // ====== 场景1：转正后的日常 ======
  ch5_open_morning: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 开放办公区', time: '转正后第一天 · 周一上午 9:00' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '转正邮件同时发到了两个人的信箱里。' },
          { type: 'narration', text: '——"恭喜你通过转正考核，正式成为星芒互娱的一员。"' },
          { type: 'narration', text: '走进办公室的时候，苏晚刚好从茶水间端着杯子出来。' },
          { type: 'narration', text: '四目相对。她微微点了一下头，嘴角有一点弧度。' },
          { type: 'narration', text: '——不是笑，是介于"礼貌"和"不尴尬"之间的某种表情。' },
          { type: 'narration', text: '我也点了一下头。' },
          { type: 'narration', text: '就这样擦肩而过了。像两个普通同事一样。' },
          { type: 'narration', text: '但心跳还是漏了半拍。每次都是。' },
          { type: 'inner', text: '……至少她留下了。这就够了。暂时够了。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '转正了。正式成为星芒互娱的正式员工。' },
          { type: 'narration', text: '走到工位，电脑旁多了一张"欢迎入职"的贺卡，是HR统一放的。' },
          { type: 'narration', text: '旁边还有一杯奶茶。' },
          { type: 'narration', text: '标签上没写名字，但我知道是谁放的——只有他知道我喜欢少糖去冰。' },
          { type: 'narration', text: '抬头望了一眼他的工位方向，他正低着头敲键盘，没看过来。' },
          { type: 'narration', text: '拿起奶茶，喝了一口。' },
          { type: 'narration', text: '……少糖去冰，和高中时他帮忙带的那杯一模一样。' },
          { type: 'inner', text: '林屿啊林屿，你说你这个人，到底想让我怎么办。' },
        ],
      },
    },
    nextNode: 'ch5_open_daily_1',
  },

  // ====== 场景2：暧昧日常（一）——咖啡 ======
  ch5_open_daily_1: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 茶水间', time: '转正后一个月 · 某个周三下午' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '她开始给我带咖啡。' },
          { type: 'narration', text: '不是每天，是随机的。有时候周一，有时候周四。没有规律。' },
          { type: 'narration', text: '杯子放在工位上，便签条写着"加班辛苦了"或者"少喝点冰的"。' },
          { type: 'narration', text: '笔迹很小，像怕被别人看到。' },
          { type: 'narration', text: '我就默默多买一份甜品放在她工位上，也不留字条。' },
          { type: 'narration', text: '同事开始起哄——"你俩什么关系啊？"' },
          { type: 'dialogue', speaker: '林屿', text: '高中同学。' },
          { type: 'narration', text: '回答得很快，快到像是练习过一样。' },
          { type: 'dialogue', speaker: '方远', text: '就高中同学？我高中同学可不会给我带咖啡。', avatar: 'colleague_male' },
          { type: 'narration', text: '低头喝了一口那杯美式，没有回答。' },
          { type: 'inner', text: '是啊，"就高中同学"。只是这四个字，我说出来的时候心里发虚。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '不知道从什么时候开始，路过咖啡店会自动多买一杯。' },
          { type: 'narration', text: '美式，不加糖，少冰。他高中时候的口味。' },
          { type: 'narration', text: '——也不知道他现在口味变没变。但他每次都喝完了，应该没变吧。' },
          { type: 'narration', text: '今天放好咖啡回到工位，发现桌上多了一个小蛋糕。' },
          { type: 'narration', text: '抹茶味的。没有字条，但整个部门只有一个人知道我喜欢抹茶。' },
          { type: 'narration', text: '偷偷笑了一下，然后赶紧收了笑——别被旁边的人看到。' },
          { type: 'dialogue', speaker: '同事', text: '苏晚，谁送你蛋糕呀～', avatar: 'colleague_female' },
          { type: 'dialogue', speaker: '苏晚', text: '不知道，可能是买多了吧。' },
          { type: 'narration', text: '说着偷偷看了他一眼。他刚好也在偷偷看过来。' },
          { type: 'narration', text: '两个人同时移开了视线。' },
          { type: 'inner', text: '……幼不幼稚啊，都是成年人了。' },
        ],
      },
    },
    nextNode: 'ch5_open_daily_2',
  },

  // ====== 场景3：暧昧日常（二）——帮忙解围 ======
  ch5_open_daily_2: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 大会议室', time: '转正后两个月 · 某次项目评审' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '项目评审会上，甲方代表对苏晚负责的方案提出了很多质疑。' },
          { type: 'narration', text: '语气不太好，有点刁难的意思。' },
          { type: 'narration', text: '苏晚解释了两轮，对方还是不满意。' },
          { type: 'narration', text: '她脸上虽然镇定，但指尖在桌子下面微微发颤——这个细节只有坐在她旁边的人才看得到。' },
          { type: 'dialogue', speaker: '林屿', text: '张总，我补充两句。苏晚方案里这个技术路径其实参考了行业头部的做法，我来拉一下数据……' },
          { type: 'narration', text: '用五分钟帮她挡掉了火力。' },
          { type: 'narration', text: '散会之后，走廊里，她追了上来。' },
          { type: 'dialogue', speaker: '苏晚', text: '……谢谢你。', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '林屿', text: '不用谢。你的方案本来就没问题，他就是刁难。' },
          { type: 'dialogue', speaker: '苏晚', text: '嗯。但还是谢谢。', avatar: 'su_wan' },
          { type: 'narration', text: '她低着头，耳朵有一点点红。' },
          { type: 'narration', text: '——高中那会儿她道谢的时候也是这个样子。' },
          { type: 'inner', text: '有些东西真的不会变。八年了，耳朵还是这么容易红。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '评审会差点翻车。甲方那个张总明显在刁难。' },
          { type: 'narration', text: '正紧张得手心冒汗的时候，林屿突然接话了。' },
          { type: 'narration', text: '逻辑清晰、数据详实，把对方堵得哑口无言。' },
          { type: 'narration', text: '明明是不同项目组的人，不知道他怎么准备了这些资料。' },
          { type: 'narration', text: '——还是说，他一直在关注我的项目？' },
          { type: 'narration', text: '散会后追上去道了谢。' },
          { type: 'narration', text: '他说"不用谢"的时候，语气很平淡，好像只是顺手帮了一下。' },
          { type: 'narration', text: '但回到工位后发现——微信上多了一条他发的消息。' },
          { type: 'dialogue', speaker: '林屿', text: '[链接] 这个工具可以一键生成数据图表，下次汇报用得上。' },
          { type: 'narration', text: '没有多余的话。连个表情包都没有。' },
          { type: 'narration', text: '但就是这种不动声色的关心，最让人招架不住。' },
          { type: 'inner', text: '林屿你真的……很过分。' },
        ],
      },
    },
    nextNode: 'ch5_open_daily_3',
  },

  // ====== 场景4：暧昧日常（三）——同学聚会 ======
  ch5_open_daily_3: {
    type: 'dialogue',
    scene: { id: 'restaurant', name: '某餐厅包间 · 高中同学聚会', time: '转正后两个半月 · 某个周末晚上' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '高中同学聚会。到场的人不多，十来个。' },
          { type: 'narration', text: '苏晚也来了。坐在圆桌对面。' },
          { type: 'narration', text: '有人喝多了开始起哄——"哎，你俩现在是同事吧？有没有故事啊？"' },
          { type: 'dialogue', speaker: '苏晚', text: '没有。就普通同事。', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '起哄的人', text: '真的假的？听说你们高中那会儿关系就很好？', avatar: 'classmate_male' },
          { type: 'narration', text: '苏晚的表情有一瞬间不太自然。' },
          { type: 'dialogue', speaker: '林屿', text: '高中的事就别翻了。来来来，喝酒喝酒。' },
          { type: 'narration', text: '主动把话题岔开了。给她解了围。' },
          { type: 'narration', text: '后来散场的时候，她在门口等我。' },
          { type: 'dialogue', speaker: '苏晚', text: '今天……谢谢你帮我挡那些话。', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '林屿', text: '不用。那些八卦确实烦。' },
          { type: 'narration', text: '冬夜的风很冷。她把围巾往上拉了拉。' },
          { type: 'dialogue', speaker: '苏晚', text: '那……回去路上小心。', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '林屿', text: '你也是。到家给我发个消息。' },
          { type: 'narration', text: '说完愣了一下——这句话太自然了，自然得好像我们还是以前那种关系。' },
          { type: 'narration', text: '她也愣了一下，然后小声说了句"好"。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '同学聚会上被起哄的时候，真的很想钻到桌子底下。' },
          { type: 'narration', text: '好在林屿反应快，替我把话题岔开了。' },
          { type: 'narration', text: '散场的时候，不知道为什么在门口等了他一会儿。' },
          { type: 'narration', text: '他出来的时候看到我，有一点惊讶，但很快就恢复了平常的表情。' },
          { type: 'narration', text: '道了谢。他说不用。' },
          { type: 'narration', text: '然后他说——"到家给我发个消息。"' },
          { type: 'narration', text: '心脏猛地跳了一拍。' },
          { type: 'narration', text: '高中的时候，每次分开他都会说这句话。' },
          { type: 'narration', text: '"到家给我发个消息。"' },
          { type: 'narration', text: '好多年没听到了。像是在梦里才会出现的台词，突然变成了现实。' },
          { type: 'narration', text: '回到家，犹豫了五分钟，发了一条消息——"到了。"' },
          { type: 'narration', text: '他秒回——"好，晚安。"' },
          { type: 'narration', text: '把手机贴在胸口，蜷在沙发上笑了好久。' },
          { type: 'inner', text: '——但我们到底算什么关系啊。' },
        ],
      },
    },
    nextNode: 'ch5_open_unspoken',
  },

  // ====== 场景5：没说出口的关系 ======
  ch5_open_unspoken: {
    type: 'dialogue',
    scene: { id: 'office', name: '星芒互娱 · 天台', time: '转正后三个月 · 某个加班夜' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '加班到深夜。项目上线前最后一次通宵。' },
          { type: 'narration', text: '去天台透气的时候，她也在。' },
          { type: 'narration', text: '靠在栏杆上，手里握着一罐汽水，没说话。' },
          { type: 'narration', text: '我走过去，站在旁边。' },
          { type: 'narration', text: '沉默了好一会儿。' },
          { type: 'dialogue', speaker: '苏晚', text: '林屿。', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '林屿', text: '嗯？' },
          { type: 'dialogue', speaker: '苏晚', text: '我们……现在算什么关系？', avatar: 'su_wan' },
          { type: 'narration', text: '风吹过来，带着深秋的凉意。' },
          { type: 'narration', text: '这个问题问得太直接了。但她就是这样，不说则已，一说就直指核心。' },
          { type: 'dialogue', speaker: '林屿', text: '……我也不知道。' },
          { type: 'dialogue', speaker: '苏晚', text: '比同事近一点，比朋友远一点？', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '林屿', text: '……大概吧。' },
          { type: 'narration', text: '她"嗯"了一声，没再说话。' },
          { type: 'narration', text: '两个人就这样并排站着，看城市的灯火，谁也没有往前多走一步。' },
          { type: 'inner', text: '我知道她在等我先开口。但我不敢。因为开了口，就意味着要面对所有那些还没解开的东西。' },
          { type: 'inner', text: '怕说了以后，连"比同事近一点"的关系都保不住。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '那天晚上在天台问了他——"我们算什么关系？"' },
          { type: 'narration', text: '他说"我也不知道"。' },
          { type: 'narration', text: '不知道为什么，听到这个回答反而松了口气。' },
          { type: 'narration', text: '至少他也在纠结。至少不只是我一个人在拉扯。' },
          { type: 'narration', text: '夜风很冷，但身边站着他，好像也没那么冷。' },
          { type: 'narration', text: '我故意把手放在栏杆上——离他的手只有几厘米。' },
          { type: 'narration', text: '他看到了。我感觉到他看到了。' },
          { type: 'narration', text: '但他没有伸过来。我也没有。' },
          { type: 'narration', text: '最后是我先回去的。走的时候说了句"早点回去休息"。' },
          { type: 'narration', text: '他说"你也是"。' },
          { type: 'narration', text: '走进电梯的时候，回头看了一眼——他还站在天台，看着城市的方向。' },
          { type: 'narration', text: '背影有一点孤单。' },
          { type: 'inner', text: '我们就要一直这样吗？不远不近，不冷不热，不说不问。' },
          { type: 'inner', text: '——也许这就是最安全的距离吧。至少不会再受伤。' },
        ],
      },
    },
    nextNode: 'ch5_open_new_year_eve',
  },

  // ====== 场景6：跨年夜——公司团建 ======
  ch5_open_new_year_eve: {
    type: 'dialogue',
    scene: { id: 'office_rooftop', name: '星芒互娱 · 顶楼天台', time: '跨年夜 · 12月31日 23:45' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '跨年夜。公司组织了小型团建。' },
          { type: 'narration', text: '有人在会议室打牌，有人在茶水间喝酒聊天。' },
          { type: 'narration', text: '——苏晚不在。' },
          { type: 'narration', text: '问了一圈，有人说看到她往天台去了。' },
          { type: 'narration', text: '犹豫了一下，推开了天台的门。' },
          { type: 'narration', text: '她裹着一件厚厚的羽绒服，站在栏杆边。' },
          { type: 'narration', text: '远处的夜空下，城市的灯火铺成了一片光海。' },
          { type: 'dialogue', speaker: '苏晚', text: '你怎么上来了？', avatar: 'su_wan' },
          { type: 'dialogue', speaker: '林屿', text: '下面太吵了。你怎么一个人在这？' },
          { type: 'dialogue', speaker: '苏晚', text: '等烟花。听说零点对面商场会放烟花。', avatar: 'su_wan' },
          { type: 'narration', text: '走过去，站在她旁边。' },
          { type: 'narration', text: '风很大，把她的头发吹乱了。' },
          { type: 'narration', text: '想帮她拢一下，但手伸到一半又收了回来。' },
          { type: 'inner', text: '距离。保持距离。别越界。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '跨年夜。一个人跑到天台来透气。' },
          { type: 'narration', text: '其实是想一个人安安静静地看看烟花。' },
          { type: 'narration', text: '但推门声响了。回头一看——是他。' },
          { type: 'narration', text: '说不上来是什么心情。不意外，但心跳还是加快了。' },
          { type: 'narration', text: '他走过来站在旁边。隔了半米的距离。' },
          { type: 'narration', text: '不近不远。一直是这个距离。' },
          { type: 'narration', text: '风很大。头发被吹乱了。' },
          { type: 'narration', text: '余光看到他的手动了一下——好像想帮我拢头发，但又收回去了。' },
          { type: 'narration', text: '……笨蛋。' },
          { type: 'narration', text: '低头看了一眼手机——23:50。还有十分钟。' },
          { type: 'inner', text: '新的一年了。明年的这个时候，我们还会站在同一个天台上吗？' },
        ],
      },
    },
    nextNode: 'ch5_open_countdown',
  },

  // ====== 场景7：跨年倒计时 ======
  ch5_open_countdown: {
    type: 'dialogue',
    scene: { id: 'office_rooftop', name: '星芒互娱 · 顶楼天台', time: '跨年夜 · 12月31日 23:58' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '远处的商场开始倒计时了。声音隐隐约约传过来。' },
          { type: 'narration', text: '"十、九、八——"' },
          { type: 'narration', text: '苏晚抬头看天。我也抬头看天。' },
          { type: 'narration', text: '"七、六、五——"' },
          { type: 'narration', text: '冬天的夜空很清澈。星星比平时多。' },
          { type: 'narration', text: '"四、三——"' },
          { type: 'narration', text: '手心出了汗。' },
          { type: 'narration', text: '"二、一——"' },
          { type: 'narration', text: '砰——' },
          { type: 'narration', text: '烟花在夜空里炸开了。' },
          { type: 'narration', text: '金色的、红色的、紫色的，铺满了半边天。' },
          { type: 'narration', text: '在所有人都在看烟花的时候，我低下了头——看向她。' },
          { type: 'narration', text: '然后发现，她也没在看烟花。' },
          { type: 'narration', text: '她也在看我。' },
          { type: 'narration', text: '四目相对。' },
          { type: 'narration', text: '烟花的光映在她的眼睛里，一闪一闪的。' },
          { type: 'narration', text: '她嘴角慢慢弯了起来。不是礼貌的那种，是真的、很小很小的笑。' },
          { type: 'narration', text: '我也笑了。' },
          { type: 'narration', text: '没有说话。什么都没说。' },
          { type: 'narration', text: '但好像什么都说了。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '倒计时开始了。' },
          { type: 'narration', text: '远处传来模糊的欢呼声——"十、九、八……"' },
          { type: 'narration', text: '心跳得很快。不是因为新年，是因为身边的人。' },
          { type: 'narration', text: '"七、六、五——"' },
          { type: 'narration', text: '想看烟花。但更想看他。' },
          { type: 'narration', text: '"四、三、二、一——"' },
          { type: 'narration', text: '砰。' },
          { type: 'narration', text: '夜空绽开了满天烟火。' },
          { type: 'narration', text: '所有人都在抬头。但我转过了头。' },
          { type: 'narration', text: '——他也在看我。' },
          { type: 'narration', text: '烟花的光一下一下地落在他脸上。' },
          { type: 'narration', text: '明明都二十五岁了，但那个瞬间，他的眼神和十七岁的时候一模一样。' },
          { type: 'narration', text: '——亮亮的，带着一点小心翼翼的温柔。' },
          { type: 'narration', text: '嘴角不受控制地弯了起来。' },
          { type: 'narration', text: '他也笑了。' },
          { type: 'narration', text: '风把烟花的烟味吹散了。新的一年到了。' },
          { type: 'narration', text: '什么都没说。但眼神里好像什么都有了。' },
        ],
      },
    },
    nextNode: 'ch5_open_after_fireworks',
  },

  // ====== 场景8：烟花之后 ======
  ch5_open_after_fireworks: {
    type: 'dialogue',
    scene: { id: 'office_rooftop', name: '星芒互娱 · 顶楼天台', time: '新年第一天 · 1月1日 00:05' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '烟花结束了。天台上安静下来。' },
          { type: 'narration', text: '远处还有零星的鞭炮声。楼下的同事们在欢呼。' },
          { type: 'narration', text: '但天台上只有我们两个人。' },
          { type: 'dialogue', speaker: '林屿', text: '新年快乐，苏晚。' },
          { type: 'dialogue', speaker: '苏晚', text: '新年快乐。', avatar: 'su_wan' },
          { type: 'narration', text: '她把手缩进袖子里，冻得缩了缩脖子。' },
          { type: 'narration', text: '我解下围巾递过去。' },
          { type: 'dialogue', speaker: '林屿', text: '先围着，别冻感冒了。' },
          { type: 'narration', text: '她犹豫了一下，接过去了。' },
          { type: 'narration', text: '围巾上还带着我的体温。她低头的时候，围巾挡住了半张脸。' },
          { type: 'narration', text: '但我看见了——她的眼角好像有一点点亮。' },
          { type: 'narration', text: '是烟花的余光，还是……' },
          { type: 'narration', text: '没问。有些事情不问比问了更好。' },
          { type: 'narration', text: '就这样并排站着，看远处城市的灯一盏一盏地亮着。' },
          { type: 'inner', text: '故事没有结局。但站在这里，好像也不需要结局。' },
          { type: 'inner', text: '至少此刻——她在我身边。这就够了。' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '他把围巾递过来了。' },
          { type: 'narration', text: '温热的。带着他身上那种淡淡的洗衣液味道。' },
          { type: 'narration', text: '很熟悉。像高中时他把外套借给我穿的那种温度。' },
          { type: 'narration', text: '接过来围上。低头的时候，把脸埋进围巾里。' },
          { type: 'narration', text: '……不想让他看到我的表情。因为自己都不知道现在是什么表情。' },
          { type: 'narration', text: '想哭，又想笑。' },
          { type: 'narration', text: '新的一年了。一切都还没有答案。' },
          { type: 'narration', text: '他没有告白。我也没有追问。' },
          { type: 'narration', text: '我们就这样站在天台上，看着城市的灯火，谁也没有往回走。' },
          { type: 'narration', text: '风小了一点。或者是围巾太暖了，感觉不到风了。' },
          { type: 'inner', text: '林屿。' },
          { type: 'inner', text: '我不知道我们以后会怎样。' },
          { type: 'inner', text: '但如果可以的话——我希望明年的这个时候，你还在我身边。' },
          { type: 'inner', text: '不用说什么。站在这里就好了。' },
        ],
      },
    },
    nextNode: 'ch5_open_ending_card',
  },

  // ====== 开放结局结局卡 ======
  ch5_open_ending_card: {
    type: 'chapter_end',
    isGameEnd: true,
    endingId: 'open_ending',
    endingTitle: '未完待续',
    endingSubtitle: '有些故事没有结局，但正因为没有结局，才充满了所有的可能。',
    scene: { id: 'ending', name: '结局', time: '' },
    perspectives: {
      male: {
        dialogues: [
          { type: 'narration', text: '—— 开放结局 · 未完待续 ——' },
          { type: 'narration', text: '我和苏晚之间的故事，没有在那个跨年夜画上句号。' },
          { type: 'narration', text: '也许明天，也许下个月，也许某个不经意的瞬间——' },
          { type: 'narration', text: '会有人先迈出那一步。' },
          { type: 'narration', text: '但即使没有，站在同一片天空下，看同一场烟花，也已经足够好了。' },
          { type: 'narration', text: '——未完待续。' },
          { type: 'narration', text: '—— 全剧终 ——' },
        ],
      },
      female: {
        dialogues: [
          { type: 'narration', text: '—— 开放结局 · 未完待续 ——' },
          { type: 'narration', text: '围巾还在脖子上。他没要回去。我也没还。' },
          { type: 'narration', text: '也许这就是我们之间最舒服的距离——' },
          { type: 'narration', text: '近到能感受到对方的温度，远到不会烫伤彼此。' },
          { type: 'narration', text: '至于未来？' },
          { type: 'narration', text: '——谁知道呢。' },
          { type: 'narration', text: '但至少，新年的第一秒，我们看的是同一场烟花。' },
          { type: 'narration', text: '——未完待续。' },
          { type: 'narration', text: '—— 全剧终 ——' },
        ],
      },
    },
  },
}

export default chapter5
