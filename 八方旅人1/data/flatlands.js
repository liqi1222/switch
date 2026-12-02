OT2.addRegion({
  "id": "flatlands",
  "name": "芙拉特兰多地区",
  "en": "Flatlands",
  "alias": "平原地区",
  "levelRange": "1-58",
  "starter": "赛拉斯（学者）",
  "intro": "平原地区位于奥鲁斯特拉东北部，是学问与农业的中心：南端临内海的王都阿特拉斯达姆是学者赛拉斯的出身地，中部的贵族之城诺布尔寇德是舞娘普里姆萝洁的故乡，东北边境的风车村维斯帕米尔则是神官欧菲莉亚最终章的舞台。从阿特拉斯达姆东侧平原可南下海岸地区、西北可进入雪原地区。区内还藏有硕学王的祠堂（学者）、隐藏职业占星师的祠堂，以及全游戏危险度最高（58）的净化之森。",
  "highlights": [
    "硕学王的祠堂（西诺布尔寇德平原东南侧）：调查石像即可获得副职业「学者」",
    "占星师的祠堂（西维斯帕米尔平原，危险度50）：击败占星师史黛欧拉获得隐藏职业「占星师」",
    "净化之森（危险度58）：支线「害怕的羊」讨伐玛纳加尔姆，紫色宝箱「禁忌短剑」",
    "虚无的王座（危险度25）：可选迷宫，击败王座守护者后开启「月之刃」宝箱，另有紫色宝箱「银斧」",
    "维斯帕米尔在欧菲莉亚第4章后：探听村口村民后杂货店出售世界树手杖（60,000叶）；村民身上可偷/买死亡猛击斧、大主教之杖等终盘装备",
    "诺布尔寇德东区：康拉德持有名手之枪，扬持有睡神宝冠与水晶背心；东区防具店（探听后）出售刺客匕首"
  ],

  "locations": [
    {
      "id": "atlasdam",
      "name": "阿特拉斯达姆",
      "en": "Atlasdam",
      "type": "town",
      "wpos": [847, 378],
      "level": "1",
      "desc": "平原地区最大的城市、沃尔德王国王都，以王立学院和王立图书馆闻名；分为城下町、王城前（学院/图书馆）、王城三个区域。",
      "story": ["赛拉斯 第1章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "觉醒之草（Herb of Awakening）", "item": "睡眠治疗药草（Herb of Awakening）", "how": "王城西侧（普通宝箱）" },
        { "progressLabel": "醒神李子（Inspiriting Plum）", "item": "SP恢复的李子（Inspiriting Plum）", "how": "王城西侧（普通宝箱）" },
        { "progressLabel": "治愈葡萄（Healing Grape）", "item": "HP恢复的葡萄（Healing Grape）", "how": "王城西侧（普通宝箱）" },
        { "item": "雷之精灵石（Thunder Soulstone）", "how": "王城东侧（普通宝箱）" }
      ],
      "npcs": [
        { "name": "酒馆客人（老兵）", "item": "历战之斧（Battle-tested Axe）", "method": "挑战", "note": "城下町酒馆内的10星强者，击败后约2%掉落历战之斧；HP约41,600，弱点仅剑。随身物品为铁甲、复活的橄榄、铁斧" },
        { "progressLabel": "可疑的放贷人（Shifty Moneylender）:魔斧（Enchanted Axe）", "name": "可疑的放贷人（Shifty Moneylender）", "item": "魔力之斧（Enchanted Axe）", "method": "挑战", "note": "支线「教师提拉奇亚（1）」目标，击败约12%掉落" },
        { "progressLabel": "王城卫兵:三位一体之剑（Trinity Sword）", "name": "王城卫兵", "item": "三位一体剑（Trinity Sword）", "method": "挑战", "note": "王城内卫兵，击败约8%掉落" },
        { "progressLabel": "王城前卫兵:灵弓（Spirit Bow）", "name": "王城前卫兵", "item": "精神弓（Spirit Bow）", "method": "挑战", "note": "王城前区域卫兵，击败约8%掉落" },
        { "progressLabel": "王城里的男孩:闪避之盾、银枪、石弓、复合杖", "name": "王城里的男孩", "item": "闪避之盾、银制长枪、石弓、复合杖", "method": "偷取/购买", "note": "王城右翼的小偷男孩，前期就能拿到中期武器" },
        { "progressLabel": "带徽章的醉汉（Crest-bearing Drunk）:佣兵徽章（Mercenary Crest）", "name": "带徽章的醉汉（Crest-bearing Drunk）", "item": "誓约的勋章（Mercenary Crest）", "method": "挑战", "note": "城下町酒馆旁，支线「代为报复」所需，击败必掉" },
        { "progressLabel": "梅赛德斯（图书管理员）:梅赛德斯的信（Letter from Mercedes）", "name": "梅赛德斯（图书管理员）", "item": "图书管理员的信（Letter from Mercedes）", "method": "偷取/购买", "note": "支线「药师杰夫，在那之后（2）」用，交给清河村的杰夫" },
        { "name": "城门守卫", "item": "情报：新武器上架", "method": "探听", "note": "探听后城下町武器店追加法师之杖（Mage's Staff，18,000）等" }
      ],
      "shops": [
        "武器防具店（城下町）：石英杖、奥术长戟、橡木杖、皮草大衣等；探听城门守卫后追加法师之杖、皮草大衣、体力耳环、精神耳环",
        "道具店（城下町）：基础回复道具"
      ],
      "tips": "赛拉斯开局时，第1章需「调查」王城前守卫、图书馆的梅赛德斯与罗素、学院的伊冯校长四人来推理犯人。王城前可进入王立学院，学院下方是地下研究室入口。赛拉斯第1章完成后本城开放「教师提拉奇亚（1）」「献给国王的珍品」「黄金的世外桃源」「绝佳的画作」等支线。"
    },
    {
      "id": "subterranean_study",
      "name": "地下研究室",
      "en": "Subterranean Study",
      "type": "dungeon",
      "wpos": [841, 371],
      "level": "1/4/7/11",
      "desc": "王立学院地下的洞窟，被学者罗素改造成挂满灯笼的私人研究室，赛拉斯第1章迷宫。危险度随已完成的第1章数量变化。",
      "story": ["赛拉斯 第1章"],
      "boss": [
        { "name": "罗素", "en": "Russell", "level": "1（护盾随队伍人数4/6/7/8）", "weakness": ["剑", "短剑", "杖", "冰", "风"], "tips": "带两只水之鬼火（弱点：枪、斧、火、雷）。单人赛拉斯时先用火球术群体削盾、BP全开火球清掉鬼火，再用杖普攻破罗素的盾并以加强版冰风收尾。罗素「念诵咒文」后下回合会放强力火系大招（多人时为龙息），务必在其行动前破防。威吓会附加沉默。掉落HP/SP恢复的果酱（Refreshing Jam）。" }
      ],
      "treasures": [
        { "progressLabel": "治愈葡萄", "item": "HP恢复的葡萄", "how": "进洞后立刻向左，走到入口西侧短道的尽头。" },
        { "item": "沉默治疗药草（Herb of Clamor）", "how": "入口向右走上第一道斜坡，到火把附近的分口后继续直走，从灯串下方通过，取北端宝箱。" },
        { "progressLabel": "醒神李子", "item": "SP恢复的李子", "how": "到挂灯岔路后继续向北，绕过洞内岩柱，在通道尽头取得。" },
        { "item": "疾风之服（Wind Attire）", "how": "在挂灯岔路稍向北，从斜坡背后钻进右侧暗径，沿暗径向南到独立的小平台开红箱。" },
        { "progressLabel": "光明之草（Herb of Light）", "item": "黑暗治疗药草（Herb of Light）", "how": "从挂灯岔路沿东路去楼梯，抵达楼梯脚后保持向东，开死路尽头的箱子。" },
        { "item": "旧硬币（Old Coin）", "how": "到上层旅行商人一带的存档点，从左上方弯道前进，开尽头红箱。" },
        { "item": "光之精灵石（Light Soulstone）", "how": "从旅行商人旁的存档点往岔口，绕过通往罗素的北路向东，在小坡下的宝箱取得。" }
      ],
      "npcs": [
        { "progressLabel": "旅行商人:治愈葡萄、醒神李子等", "name": "旅行商人", "item": "HP恢复的葡萄、SP恢复的李子等", "method": "商店", "note": "Boss前存档点旁，打罗素前补给" }
      ],
      "shops": [],
      "tips": "入口在王城前区域的王立学院脚下，章节开始前用木板封住。两个紫色宝箱需要泰里翁（盗贼）后期回来开。"
    },
    {
      "id": "east_atlasdam_flats",
      "name": "东阿特拉斯达姆平原",
      "en": "East Atlasdam Flats",
      "type": "field",
      "wpos": [884, 372],
      "level": "1/4/7/11",
      "desc": "阿特拉斯达姆东门外的平原，北接北阿特拉斯达姆平原，南下经海岸地区的北利布尔泰德海道可到利布尔泰德。",
      "story": [],
      "boss": [],
      "treasures": [
        {"item":"500叶","how":"从存档点走东侧下坡路，在回弯处取最右侧短路。"},
        {"progressLabel": "醒神李子", "item":"SP恢复的李子","how":"出城到存档点，箱子在存档点南侧的路边。"}
      ],
      "npcs": [
        { "progressLabel": "受伤的旅人（基特）:支线「旅人基特」", "name": "受伤的旅人（克里斯）", "item": "支线「旅行青年」", "method": "对话/交付", "note": "仅当赛拉斯为首发角色时出现在此，给他一颗HP恢复的葡萄即可完成" }
      ],
      "shops": [],
      "tips": "前往海岸地区利布尔泰德（特蕾莎出身地）的必经之路。"
    },
    {
      "id": "north_atlasdam_flats",
      "name": "北阿特拉斯达姆平原",
      "en": "North Atlasdam Flats",
      "type": "field",
      "wpos": [866, 336],
      "level": "1/4/7/11",
      "desc": "阿特拉斯达姆北侧的岔路平原，西接雪原地区的北弗雷姆葛雷斯荒野，北通西诺布尔寇德平原，西侧林中有夜啼之森。",
      "story": [],
      "boss": [],
      "treasures": [
        {"progressLabel": "还魂橄榄（大）（Olive of Life (M)）", "item":"复活的橄榄（大）（Olive of Life (M)）","how":"从上方存档点往西，走向雪道出口的横路西端，宝箱在向左下折的短枝上。"},
        {"item":"雷之精灵石","how":"去西诺布尔寇德平原的北口前，转入路右边的小回路取箱。"}
      ],
      "npcs": [],
      "shops": [],
      "tips": "连接平原与雪原（欧菲莉亚的出身地弗雷姆葛雷斯）的交通要道。"
    },
    {
      "id": "whistlewood",
      "name": "夜啼之森",
      "en": "The Whistlewood",
      "type": "dungeon",
      "wpos": [843, 346],
      "level": "15",
      "desc": "北阿特拉斯达姆平原西侧的小型可选迷宫，萤火虫飞舞的夜之森林，中央有一片静谧的池塘，没有Boss。",
      "story": [],
      "boss": [],
      "treasures": [
        {"progressLabel": "活力石榴（Energizing Pomegranate）", "item":"BP恢复的石榴（Energizing Pomegranate）","how":"走池塘南岸到西南角，从外侧弯道走到水边的短枝。"},
        {"item":"1,500叶","how":"入口向西到池塘东岸，走右上支路至尽头。"},
        {"progressLabel": "银剑（Silver Sword）", "item":"银制剑（Silver Sword）","how":"池塘北侧火把与藤蔓旁转进遗迹支路，向东走到底。"},
        {"progressLabel": "治愈葡萄串（Healing Grape Bunch）", "item":"HP全体恢复的葡萄（Healing Grape Bunch）","how":"从存档点往南，走西侧外缘的回绕支路到最南端。"},
        {"progressLabel": "抗魔坚果（Resistant Nut）", "item":"增强属防的坚果（Resistant Nut）","how":"在池塘北侧进入遗迹支路后向西，走到靠近西岸岔路的短坡。"}
      ],
      "npcs": [
        { "progressLabel": "古斯塔夫:古斯塔夫之盾（Gustav's Shield）、装满银币的袋子", "name": "古斯塔夫", "item": "古斯塔夫之盾（Gustav's Shield）、放了银块的皮袋", "method": "偷取/购买/挑战", "note": "欧尔贝克第4章完成后出现在存档点西北；挑战要求Lv20、HP约28,300，弱点枪/斧/弓/火/暗；约10%掉落力量腰带" }
      ],
      "shops": [],
      "tips": "危险度15，适合在第1章后去拿银剑；欧尔贝克全章节通关后可回来找古斯塔夫偷盾。"
    },
    {
      "id": "western_noblecourt_flats",
      "name": "西诺布尔寇德平原",
      "en": "Western Noblecourt Flats",
      "type": "field",
      "wpos": [893, 301],
      "level": "17/20/23/26",
      "desc": "诺布尔寇德西侧的大型交汇平原，连接阿特拉斯达姆、诺布尔寇德与维斯帕米尔，旁边有硕学王的祠堂与虚无的王座。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "5,000叶", "how": "从南口向西沿岩坡绕到平原西缘，在折向北之前进入凹地，在树后开红箱。" },
        { "progressLabel": "活力石榴", "item": "BP恢复的石榴", "how": "往虚无的王座的西北斜坡走，在北端岩沿旁取箱。" },
        { "progressLabel": "治愈葡萄（大）", "item": "HP恢复的葡萄（大）", "how": "在东边去诺布尔寇德的道路找到剧团帐篷，绕到帐篷西北侧取箱。" },
        { "item": "光之精灵石（大）", "how": "从平原北端岔往东北侧的石沿，在东北角取箱。" },
        { "progressLabel": "风之护符（Wind Amulet）", "item": "风之避邪符（Wind Amulet）", "how": "从南口东侧找到笨拙的少年，走其右侧陡坡，在祠堂外走短岔去宝箱。" }
      ],
      "npcs": [
        { "progressLabel": "笨拙的少年（Awkward Boy）:支线「守墓人的悲伤」解法之一", "name": "笨拙的少年（Awkward Boy）", "item": "支线「守墓的工作」解法之一", "method": "挑战", "note": "由南口往东侧走上缓坡，在石脊前找到少年；他就是盗墓贼。" },
        { "progressLabel": "剧团团长（Impresario）:还魂橄榄、玻璃弹珠、绿洲帽", "name": "剧团团长（Impresario）", "item": "复活的橄榄、玻璃弹珠、绿洲帽", "method": "（剧情NPC）", "note": "完成「旅行青年」后带着帐篷出现在此" }
      ],
      "shops": [],
      "tips": "南口东侧缓坡上是笨拙的少年，右侧坡道接风之避邪符和硕学王的祠堂。虚无的王座从西缘北上进入。"
    },
    {
      "id": "shrine_of_the_sage",
      "name": "硕学王的祠堂",
      "en": "Shrine of the Sage",
      "type": "shrine",
      "wpos": [897, 314],
      "level": "17~26（平原危险度）",
      "desc": "供奉硕学王阿雷芬的祠堂，调查石像即可获得副职业「学者」。",
      "story": [],
      "boss": [],
      "treasures": [],
      "npcs": [],
      "shops": [],
      "tips": "从西诺布尔寇德平原往东南（↘）进入。学者副职业可让任何角色使用火/冰/雷群体魔法与「分析」，前期给剑士、盗贼等配上很有用。"
    },
    {
      "id": "hollow_throne",
      "name": "虚无的王座",
      "en": "The Hollow Throne",
      "type": "dungeon",
      "wpos": [871, 294],
      "level": "25",
      "desc": "西诺布尔寇德平原西南部的可选迷宫，半洞窟半遗迹，顶端有一张被遗弃的王座。",
      "story": [],
      "boss": [
        { "name": "王座守护者", "en": "Throne Guardian", "level": "危险度25", "weakness": ["剑", "短剑", "杖", "冰", "风"], "tips": "护盾4，弱点很常见，持续破防压制即可。会用超频（Overclock）强化自身并抢先行动、用护甲提升防御，应尽早破防；HP降到一半以下后会使用攻击力很高的全体「流星雨」（Meteor Storm），注意回复。必掉SP全体恢复的李子；击败后王座守护者房间右上的宝箱可开出月之刃，之后它会作为普通敌人在迷宫中出现（约3%）。" }
      ],
      "treasures": [
        { "progressLabel": "解毒石（Antidote Stone）", "item": "猛毒耐性石（Antidote Stone）", "how": "入口上短阶经过存档点后，沿右墙钻过隐蔽段，再折向南端的红箱。" },
        { "progressLabel": "活力石榴（特大）", "item": "BP恢复的石榴（特大）", "how": "走到第一层石拱前，沿西南下坡至洞窟左下角。" },
        { "progressLabel": "复苏果酱（Revitalizing Jam）", "item": "HP/SP/BP恢复的果酱（Revitalizing Jam）", "how": "石拱前往西，沿BP恢复的石榴岔口的上坡折进小室，开启红箱。" },
        { "item": "4,000叶", "how": "由石拱后的左侧楼梯上遗迹层，绕到右阶口后下行，在两处阶梯之间的壁龛开红箱。" },
        { "item": "银斧（Argent Axe）", "how": "到遗迹层东阶口后走上行楼梯，从上方回廊折到紫箱，需要泰里翁开锁。" },
        { "progressLabel": "还魂橄榄（大）", "item": "复活的橄榄（大）", "how": "走到王座前最后一段楼梯附近，沿窄拱下向东折回的小道去小室取箱。" },
        { "progressLabel": "治愈葡萄（大）", "item": "HP恢复的葡萄（大）", "how": "上王座前最后一段楼梯，查看西侧阴影内的小路。" },
        { "progressLabel": "月光剑（Moonblade）", "item": "月之刃（Moonblade）", "how": "击败王座守护者后进王座之间，在王座右侧开红箱。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "迷宫怪多为骷髅和雷系遗物，带火、光、风、杖攻击效率高。约Lv30以上来较轻松。迷宫内有一个存档点（4,000叶宝箱在其左上方）。"
    },
    {
      "id": "noblecourt",
      "name": "诺布尔寇德",
      "en": "Noblecourt",
      "type": "town",
      "wpos": [950, 288],
      "level": "约22",
      "desc": "曾由阿泽尔哈特家统治的贵族之城，领主遇害后逐渐衰败；分为平民西区与贵族东区，住着奥立克与巴勒姆两位学者。",
      "story": ["泰里翁 第2章", "普里姆萝洁 第3章"],
      "boss": [],
      "treasures": [
        { "item": "沉默治疗药草", "how": "奥立克宅邸正门前的普通宝箱" },
        { "item": "10,000叶", "how": "紫色宝箱（需盗贼开锁）：中央广场右下的民家内，需先挑战击败门口的老婆婆（强度6，弱点枪）才能进屋" }
      ],
      "npcs": [
        { "name": "奥立克宅邸看门人（左）", "item": "厚刃剑（Heavy Blade，约11,400）", "method": "偷取/购买/诱惑/挑战", "note": "可诱惑/引导获得辅助战斗技「攻击强化」；击败约8%掉落元素轻甲；探听得到隐藏道具BP恢复的石榴（大）" },
        { "progressLabel": "奥立克宅邸看门人（右）:月光剑（Moonblade，约22,800）", "name": "奥立克宅邸看门人（右）", "item": "月之刃（Moonblade，约22,800）", "method": "偷取/购买/诱惑/挑战", "note": "可诱惑/引导获得辅助技「防御强化」；普里姆萝洁第3章前诱惑他们很实用" },
        { "progressLabel": "老妇人（看守房屋）:灵魂短剑（Soul Knife）、魔术师长袍（Sorcerer's Robe）", "name": "老妇人（看守房屋）", "item": "灵魂匕首（Soul Knife）、魔术师长袍（Sorcerer's Robe）", "method": "偷取/购买", "note": "挑战强度6（弱点枪），击败后可进屋开紫色宝箱（10,000叶）；击败约8%掉落战锤；探听得隐藏道具鼓鼓的钱包（旅店前）" },
        { "progressLabel": "镇民:灵魂短剑（Soul Knife，约55,500）、觉醒之草", "name": "镇民", "item": "灵魂匕首（Soul Knife，约55,500）、睡眠治疗药草", "method": "偷取/购买", "note": "另一名镇民（40级挑战）击败约8%掉落灾厄之枪" },
        { "name": "奥立克", "item": "魔术师长袍、火之精灵石（特大）", "method": "偷取/购买", "note": "泰里翁故事后住进巴勒姆家" },
        { "name": "巴勒姆", "item": "主教帽、塔盾", "method": "偷取/购买", "note": "西区东南角的破旧房屋" },
        { "progressLabel": "老练的白胡子老人（Accomplished Graybeard）:老人专用弓（Codger-friendly Bow）", "name": "老练的白胡子老人（Accomplished Graybeard）", "item": "老人也能用的短弓（Codger-friendly Bow）", "method": "偷取/购买", "note": "往巴勒姆家方向的阶梯下方；支线「守墓的工作」用" },
        { "progressLabel": "和蔼的古董商（Affable Antiquarian）:罗莉的日记（Lorie's Diary）", "name": "和蔼的古董商（Affable Antiquarian）", "item": "萝拉的记事本（Lorie's Diary）", "method": "偷取/购买", "note": "高原地区支线「永不忘记」的解法之一（交给鹅卵石村的忧郁青年）" },
        { "progressLabel": "男孩:活力石榴、强力手镯（Empowering Bracelet）", "name": "男孩", "item": "BP恢复的石榴、强力手镯（Empowering Bracelet）", "method": "偷取/购买", "note": "" },
        { "name": "沙漠地区来的商人", "item": "绿洲之水（Oasis Water）", "method": "偷取（剧情）", "note": "泰里翁第2章任务道具，中央广场（西区入口）" },
        { "name": "道具店前的商人", "item": "水晶矿石", "method": "偷取（剧情）", "note": "泰里翁第2章任务道具，西区道具店前" }
      ],
      "shops": [
        "道具店：HP恢复的葡萄 50、HP恢复的葡萄（大）260、SP恢复的李子 240、复活的橄榄（大）3,000、沉默/黑暗治疗药草各30、秘药的素材（扩散）（扩散）3,200等；普里姆萝洁第3章前在此多买黑暗治疗药草（黑暗治疗药草）"
      ],
      "tips": "城镇入口桥上可遇到克里斯（支线「寻找父亲的旅行者克里斯（1）」）。巴勒姆家在西区东南角，奥立克宅邸在西北侧（入口由两名看门人把守）。"
    },
    {
      "id": "east_noblecourt",
      "name": "诺布尔寇德 -东地区-",
      "en": "East Noblecourt",
      "type": "town",
      "wpos": [988, 287],
      "level": "约22-40",
      "desc": "被高大城墙围绕的贵族区，有阿泽尔哈特家宅邸、喷泉与墓地（普里姆萝洁之父杰弗里之墓），北侧通往黑曜会之馆。",
      "story": ["泰里翁 第2章", "普里姆萝洁 第3章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "还魂橄榄", "item": "复活的橄榄", "how": "墓地右下角的普通宝箱" },
        { "progressLabel": "光明之草", "item": "黑暗治疗药草", "how": "喷泉广场向北，阿泽尔哈特宅邸门口左侧的普通宝箱" }
      ],
      "npcs": [
        { "progressLabel": "穿刺者康拉德（Conrad the Impaler）:达人之枪（Master's Spear，约61,750）", "name": "穿刺者康拉德（Conrad the Impaler）", "item": "名手之枪（Master's Spear，约61,750）", "method": "偷取/购买", "note": "终盘级长枪；欧尔贝克故事相关NPC，推测在欧尔贝克第4章后出现" },
        { "progressLabel": "扬（Jan）:梦神头冠（Hypnos Crown）、水晶护甲（Crystal Vest）", "name": "扬（Jan）", "item": "睡神宝冠（Hypnos Crown）、水晶护甲（Crystal Vest）", "method": "偷取/购买/挑战", "note": "普里姆萝洁故事相关NPC，推测在普里姆萝洁第4章后出现；挑战约10%掉落力量腰带" },
        { "name": "雷维洛", "item": "法师之杖、闪避之盾", "method": "偷取/购买", "note": "普里姆萝洁第3章的引路人" },
        { "progressLabel": "酒馆客人:帝国护甲（Imperial Vest）", "name": "酒馆客人", "item": "帝国背心（Imperial Vest）", "method": "偷取/购买", "note": "探听可得情报「更多的商品」等；另一名客人持有强盗之枪" },
        { "progressLabel": "镇民（酒馆旁）:活力石榴、元素重甲、充满活力的果实（大）", "name": "镇民（酒馆旁）", "item": "BP恢复的石榴、元素重甲、充满活力的果实（大）", "method": "偷取/购买", "note": "探听可得隐藏道具（墓地内的装钱麻袋）" },
        { "name": "拾荒者（阿泽尔哈特宅邸左侧）", "item": "学习用具（Tools of Learning）", "method": "偷取/购买", "note": "支线「教师提拉奇亚（2）」所需" },
        { "progressLabel": "老守墓人:刺激手镯、活力石榴（大）×2", "name": "老守墓人", "item": "刺激手镯、BP恢复的石榴（大）×2", "method": "偷取/购买", "note": "支线「守墓的工作」委托人" },
        { "progressLabel": "阿泽尔哈特宅邸庭院的商人:飞龙的翼膜（Wyvern Scale）", "name": "阿泽尔哈特宅邸庭院的商人", "item": "飞龙的皮膜（Wyvern Scale）", "method": "偷取（剧情）", "note": "泰里翁第2章任务道具，东区北侧阿泽尔哈特宅邸前的商人" }
      ],
      "shops": [
        "武器防具店：银剑、大剑、精灵之剑、魔导短刀、尖刺盾、金发饰、沉默披风等；探听酒馆客人得「新武器上架」后追加刺客匕首（Assassin's Dagger，40,000）"
      ],
      "tips": "墓地最东侧的墓碑是「罗莉之墓」（支线「永不忘记」的引导解法目的地）。黑曜会之馆的正门永不开启，剧情中普里姆萝洁会经侧门自动进入。"
    },
    {
      "id": "orlicks_manse",
      "name": "奥立克的宅邸",
      "en": "Orlick's Manse",
      "type": "dungeon",
      "wpos": [945, 273],
      "level": "22",
      "desc": "孤僻学者奥立克的迷宫式宅邸，泰里翁第2章的潜入目标。",
      "story": ["泰里翁 第2章"],
      "boss": [
        { "name": "奥立克", "en": "Orlick", "level": "约22", "weakness": ["枪", "短剑", "斧", "风", "光"], "tips": "护盾7。开场有两名奥立克的护卫（护盾4，弱点：剑、杖、冰、暗）遮住他的弱点，必须先击倒护卫。奥立克会用强化（全队攻击上升）、狂暴（全体物理）、魔法飞弹，蓄力后放全体「魔法手榴弹」需及时破防。HP降至一半召唤魔导机兵（奥立克型，护盾8，弱点：短剑、弓、火、风），优先打奥立克本人。掉落SP全体恢复的李子。" }
      ],
      "treasures": [
        { "item": "3,000叶", "how": "从入口上主楼梯后掉头，走朝南的走廊到红箱。" },
        { "progressLabel": "还魂橄榄", "item": "复活的橄榄", "how": "前半二楼最左一间，靠后墙。" },
        { "progressLabel": "醒神李子", "item": "SP恢复的李子", "how": "前半二楼左数第二间，壁炉右侧。" },
        { "progressLabel": "治愈葡萄串", "item": "HP全体恢复的葡萄", "how": "过后半一楼门，在左侧楼梯下靠墙开红箱。" },
        { "item": "光之精灵石（大）", "how": "过后半一楼门再上楼，二层长房尽头靠墙。" },
        { "progressLabel": "雷之护符（Lightning Amulet）", "item": "雷之避邪符（Lightning Amulet）", "how": "过后半二楼门，进最右房间，从左墙的门到隐藏房间开紫箱。" },
        { "progressLabel": "回春果酱（Refreshing Jam）", "item": "HP/SP恢复的果酱（Refreshing Jam）", "how": "过后半二楼门后下楼，绕到中央大桌桌边开红箱。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "宅邸被分隔成多个互不相连的区块，需反复穿行房间。实验室门要用巴勒姆制作的水晶钥匙开启。"
    },
    {
      "id": "obsidian_manse",
      "name": "黑曜会之馆",
      "en": "Obsidian Manse",
      "type": "dungeon",
      "wpos": [991, 276],
      "level": "40",
      "desc": "犯罪组织黑曜会在诺布尔寇德的据点，残破的豪宅，普里姆萝洁第3章迷宫。",
      "story": ["普里姆萝洁 第3章"],
      "boss": [
        { "name": "右臂之男 阿尔巴斯", "en": "Albus, the Right-hand Man", "level": "约40", "weakness": ["剑", "短剑", "弓", "风", "光"], "tips": "护盾8，弱点全程不变。HP降到约60%以下后每回合行动2次；50%以下时用「人肉盾牌」召唤两名黑曜会干部（护盾4，弱点：枪、斧、火、雷）并封住自身弱点。最危险的是「挖眼」致盲与「看不见的人去死吧」（秒杀所有失明角色），蓄力后的「斩目」全体致盲，务必带足黑暗治疗药草或抗盲装备及时治疗。掉落SP全体恢复的李子，干部约30%掉落黑曜会装束。" }
      ],
      "treasures": [
        { "item": "元素帽（Elemental Hat）", "how": "紫色宝箱：楼梯上第一个房间右侧隐藏门，穿过两个房间（需盗贼开锁）" },
        { "item": "5,000叶", "how": "前半从入口数第二间房，左上角桌子后方红箱。" },
        { "progressLabel": "醒神李子篮", "item": "SP全体恢复的李子", "how": "前半西南楼梯下楼后，过一楼门向左，后墙红箱。" },
        { "progressLabel": "解毒石", "item": "猛毒耐性石", "how": "存档点旁大门右侧的隐藏门内" },
        { "progressLabel": "活力石榴（大）", "item": "BP恢复的石榴（大）", "how": "后半沿右侧楼梯上去，再从后方阶梯下到灯旁后墙。" },
        { "progressLabel": "还魂橄榄（特大）", "item": "复活的橄榄（特大）", "how": "后半吧台后面，贴最右墙。" },
        { "progressLabel": "装满银币的袋子（Silver-filled Pouch）", "item": "放了银块的皮袋（Silver-filled Pouch）", "how": "酒桶堆左边墙内的隐门后，储藏室红箱。" },
        { "progressLabel": "醒神李子（大）", "item": "SP恢复的李子（大）", "how": "后半最终门前存档点左侧，穿门往小阳台。" },
        { "progressLabel": "治愈葡萄串", "item": "HP全体恢复的葡萄", "how": "在前半首段楼梯左边，刚进侧门时可在斜对面的墙边看到红箱。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "随机遇敌JP为中环迷宫最高，是第3~4章之间刷JP的好地方。从东区与雷维洛对话后直接进入，可随时退出整备。"
    },
    {
      "id": "western_wispermill_flats",
      "name": "西维斯帕米尔平原",
      "en": "Western Wispermill Flats",
      "type": "field",
      "wpos": [995, 222],
      "level": "45",
      "desc": "维斯帕米尔西侧的田园平原，散布着古老的石造遗迹，西侧通往净化之森与占星师的祠堂。",
      "story": [],
      "boss": [],
      "treasures": [
        { "progressLabel": "还魂橄榄（大）", "item": "复活的橄榄（大）", "how": "从发抖的商人向东走，主路转北时向右绕进断墙旁的小路，开矮石沿边的宝箱。" },
        { "item": "猫眼石（Cat's Eye）", "how": "走到商人西侧的岔口，从主路向南再折向北，在矮坡末端开红箱。" },
        { "progressLabel": "活力石榴（大）", "item": "BP恢复的石榴（大）", "how": "从路标沿主路向东，在道路第一次向南拐弯处走进右边短支路开箱。" }
      ],
      "npcs": [
        { "progressLabel": "悠闲的牧羊人（Carefree Shepherd）:支线「受惊的羊群」；隐藏道具回春果酱（探听）", "name": "悠闲的牧羊人（Carefree Shepherd）", "item": "支线「害怕的羊」；隐藏道具HP/SP恢复的果酱（探听）", "method": "探听", "note": "村口道路旁，欧菲莉亚第4章后开启支线" },
        { "name": "发抖的商人（Trembling Merchant）", "item": "情报「魔狼出没之处」、强力项链（Empowering Necklace）", "method": "探听/偷取/购买", "note": "沿主路向西，跪在地上的商人" }
      ],
      "shops": [],
      "tips": "首次进入时第一场遇敌必定是两只平原飞龙。到村口以西的存档点后，找草丛旁两朵花和一面红旗，从那里进入占星师的祠堂小路。"
    },
    {
      "id": "forest_of_purgation",
      "name": "净化之森",
      "en": "Forest of Purgation",
      "type": "dungeon",
      "wpos": [952, 211],
      "level": "58",
      "desc": "西维斯帕米尔平原最西端被浓雾笼罩的夜之森林，散布着遗迹与黑暗祭坛，全游戏危险度最高的地点。",
      "story": [],
      "boss": [
        { "name": "玛纳加尔姆", "en": "Mánagarmr", "level": "危险度58", "weakness": ["枪", "斧", "雷", "暗"], "tips": "支线「害怕的羊」Boss，护盾6（之后升至9、12）。会召唤魔狼（弱点：剑、短剑、杖）最多三只，魔狼在场时玛纳加尔姆的弱点被遮蔽。「月之咆哮」全体攻击并清除己方增益，「凶猛之爪」全体物理攻击并降低物防，「凶猛之牙」附加恐惧。几乎全是物理攻击：盗贼「束缚」、商人雇佣兵吸收伤害，队伍HP尽量堆高；先清掉魔狼再集中输出，据玩家实测，它HP降到约25%以下且魔狼全灭后不再召唤，枪、暗弱点会外露；双斧（Double Tomahawk）多段攻击削盾效果很好。掉落魔狼之牙。" }
      ],
      "treasures": [
        { "item": "光之精灵石（特大）", "how": "入口第一个存档点稍北，走石边短路。" },
        { "progressLabel": "暴风护符（Tempest Amulet）", "item": "龙卷风避邪符（Tempest Amulet）", "how": "第一火把处向上，从左壁隐蔽缺口进入开红箱。" },
        { "progressLabel": "禁断短剑（Forbidden Dagger）", "item": "禁忌短剑（Forbidden Dagger）", "how": "沿主路步行过第一座桥，继续向左沿坡，到紫箱前，需要泰里翁开锁。" },
        { "item": "20,000叶", "how": "在第五个火把附近转向右边，开松树旁的红箱。" },
        { "item": "雷之精灵石（特大）", "how": "到第九个火把时穿左壁暗口，再沿坡往下取箱。" },
        { "progressLabel": "还魂橄榄（特大）", "item": "复活的橄榄（特大）", "how": "从第十个火把走向第二存档点，中途向下再右转，沿草径走到底。" }
      ],
      "npcs": [
        { "progressLabel": "遗党首领（Remnant Leader）:支线「莉安娜与伊莉莎」目标", "name": "遗党首领（Remnant Leader）", "item": "支线「莉安娜和爱丽莎，在那之后」目标", "method": "挑战", "note": "仅在支线进行中出现于森林西北角遗迹上的祭坛；挑战要求Lv25、HP约26,100，弱点枪/短剑/斧/风/暗；击败约80%掉落雷之精灵石（大）" }
      ],
      "shops": [],
      "tips": "入口要沿西维斯帕米尔平原离开主路一直往西，镜头平移后才会显示。玛纳加尔姆位于入口存档点往北再往东。建议所有角色第4章通关后再来。"
    },
    {
      "id": "shrine_of_the_starseer",
      "name": "占星师的祠堂",
      "en": "Shrine of the Starseer",
      "type": "shrine",
      "wpos": [972, 194],
      "level": "50",
      "desc": "隐藏职业「占星师」的祠堂，内部是环绕地下湖的雾气洞窟，最深处有占星师史黛欧拉镇守。",
      "story": [],
      "boss": [
        { "name": "占星师 史黛欧拉", "en": "Steorra, Starseer", "level": "危险度50（建议高等级挑战）", "weakness": ["剑", "短剑", "火", "冰", "雷"], "tips": "初始弱点剑/短剑/火/冰/雷（盾7）；之后每次破防，弱点与护盾会随机切换，没有固定顺序：暗（盾4）、枪/弓/火/冰（盾12）、剑/短剑/雷/风（盾8），所以要备齐各类手段。会用「物理反射」反击物理攻击（可用盗贼「闪躲」吃掉）、「恢复平衡」清除并封锁增益，还会自我再生；「流星」为全体魔法攻击，需堆足HP。暗弱点阶段需要舞娘或亚芬调合「暗之粉」（伤害种子+石榴精华）、暗之精灵石；弓阶段带猎人多段射击。舞娘「赛尔提格的魅惑」+神官「反射之帘」可反弹其属性魔法。击败后获得占星师职业。" }
      ],
      "treasures": [
        { "progressLabel": "醒神李子（大）", "item": "SP恢复的李子（大）", "how": "通过第四个火把后向右折返，走上方道路到尽头。" },
        { "item": "光之精灵石（特大）", "how": "在第四个火把附近靠左，沿西侧道路绕弯上坡到宝箱处。" },
        { "progressLabel": "回春果酱", "item": "HP/SP恢复的果酱", "how": "到第六个火把附近的岔口后往左，沿回弯走到尽头开红箱。" },
        { "progressLabel": "解毒石", "item": "猛毒耐性石", "how": "在第六个火把附近走北侧狭路，绕到最内侧开红箱。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "迷宫内多为风/光/暗系遗物与动态铠甲，偶遇高盾的亡魂（Revenant）。挑战前务必准备暗属性攻击手段与高额单体治疗。"
    },
    {
      "id": "wispermill",
      "name": "维斯帕米尔",
      "en": "Wispermill",
      "type": "town",
      "wpos": [1060, 216],
      "level": "约45",
      "desc": "平原边境的小风车村，曾遭瘟疫重创，村民被「救世主」蛊惑而敌视圣火教会；欧菲莉亚第4章舞台。",
      "story": ["欧菲莉亚 第4章"],
      "boss": [],
      "treasures": [
        { "item": "雷之精灵石（大）", "how": "入村后沿低街到杂货店北侧，箱子在店西北侧屋墙旁。" }
      ],
      "npcs": [
        { "progressLabel": "苦恼的村民（Troubled Villager）:死神斧（Death Cleaver，约61,750）", "name": "苦恼的村民（Troubled Villager）", "item": "死亡猛击斧（Death Cleaver，约61,750）", "method": "偷取/购买", "note": "欧菲莉亚第4章后才能对村民使用路途指令；探听得隐藏道具SP全体恢复的李子" },
        { "progressLabel": "莉安娜:主教之杖（Bishop's Staff，约84,000）", "name": "莉安娜", "item": "大主教之杖（Bishop's Staff，约84,000）", "method": "偷取/购买", "note": "支线「莉安娜和爱丽莎，在那之后」进行中来到村里；光属性魔法强化的顶级杖" },
        { "progressLabel": "老妇人:大锤（Sledgehammer）、刺激项链", "name": "老妇人", "item": "巨锤（Sledgehammer）、刺激项链", "method": "偷取/购买/挑战", "note": "挑战约5%掉落火焰之袍；探听得情报「引导更容易」" },
        { "name": "村民（存档点附近）", "item": "回避果实（大）、滋养果实（大）", "method": "偷取/购买", "note": "挑战约8%掉落帝王头盔" },
        { "progressLabel": "苗条的农妇（Slender Farmer）:回春果酱、光之果实（大）、火之精灵石（大）", "name": "苗条的农妇（Slender Farmer）", "item": "HP/SP恢复的果酱、光之果实（大）、火之精灵石（大）", "method": "偷取/购买", "note": "支线「村里的风车」委托人" },
        { "name": "村口村民", "item": "情报：新武器上架", "method": "探听", "note": "探听后杂货店追加世界树手杖（60,000）" },
        { "name": "村民", "item": "雷/风/光之精灵石（大）", "method": "偷取/购买", "note": "挑战约80%掉落暗之精灵石（大）" }
      ],
      "shops": [
        "杂货店：晨星锤（42,000）、金刚盾、魔法头冠、古老长袍、守护手镯等；探听村口村民后追加世界树手杖（Yggdrasil Staff，60,000）"
      ],
      "tips": "第4章中被关进牢房时选「静观其变」即可推进；此段剧情锁定队伍、无法快速旅行，直到可以前往漆黑洞窟为止。漆黑洞窟入口在村子东南角（牢房南侧）。"
    },
    {
      "id": "ebony_grotto",
      "name": "漆黑洞窟",
      "en": "Ebony Grotto",
      "type": "dungeon",
      "wpos": [1094, 229],
      "level": "45/46",
      "desc": "维斯帕米尔东侧森林中的禁地洞窟，分外层与内层，深处有供奉邪神加尔戴拉的古老祭坛，欧菲莉亚第4章迷宫。",
      "story": ["欧菲莉亚 第4章"],
      "boss": [
        { "name": "马提亚斯", "en": "Mattias", "level": "约45", "weakness": ["剑", "斧", "冰", "光"], "tips": "先连战马提亚斯的随从（弱点：剑、短剑、斧、光），中间不回复。马提亚斯开场每回合2动，护盾4，每次破防恢复+2盾（上限8）。会依次召唤黑炎教干部（盾7，弱点：短剑、弓、火、光）→黑暗元素（盾5，弱点：杖、雷、风、光）→古代遗物·兽（盾6，弱点：枪、短剑、雷、光），召唤物在场时遮蔽弱点。「地狱之炎」封印我方所有全体魔法（含神官群体回复），需破防解除；舞娘「赛尔提格的魅惑」仍可让单体技变全体。HP低时蓄力放「黑雷」全体大伤害并附加昏厥，务必破防或全员防御，昏厥抗性石很有用。掉落马提亚斯之杖。" }
      ],
      "treasures": [
        { "progressLabel": "还魂橄榄（大）", "item": "复活的橄榄（大）", "how": "入口存档点往北走到顶" },
        { "progressLabel": "巨人之棍（Giant's Club）", "item": "巨人棍棒（Giant's Club）", "how": "入口存档点往上，岔口右转后再立刻右转，从两根大石笋间进去开红箱。" },
        { "progressLabel": "活力石榴（大）", "item": "BP恢复的石榴（大）", "how": "外段第三支火把沿斜坡上去，朝右走进岩洞。" },
        { "progressLabel": "回春果酱", "item": "HP/SP恢复的果酱", "how": "外段第五支火把左侧墙的隐藏斜坡上方。" },
        { "progressLabel": "治愈葡萄串", "item": "HP全体恢复的葡萄", "how": "进入内段马上向右，在入口附近开红箱。" },
        { "progressLabel": "活力石榴（大）", "item": "BP恢复的石榴（大）", "how": "内段首个存档点右侧下小坡再回绕。" },
        { "progressLabel": "醒神李子（大）", "item": "SP恢复的李子（大）", "how": "内段第三支火把向左下坡。" },
        { "progressLabel": "雷暴护符（Thunderstorm Amulet）", "item": "雷电避邪符（Thunderstorm Amulet）", "how": "内段第五支火把旁上坡，然后沿路向左开红箱。" },
        { "progressLabel": "解毒石", "item": "猛毒耐性石", "how": "内段第五支火把下方略偏右的岩缝隐藏坡上。" },
        { "progressLabel": "还魂橄榄（大）", "item": "复活的橄榄（大）", "how": "内段第五和第六支火把之间，靠右侧并接近第六支火把的暗坡。" },
        { "progressLabel": "金刚石帽（Adamantine Hat）", "item": "金钢合金帽（Adamantine Hat）", "how": "内段第八、九支火把之间绕左坡，铺石处向左掉头，开高台紫箱。" },
        { "item": "30,000叶", "how": "内段第十支火把转下坡，岔口继续往下到红箱。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "Boss战推荐带亚芬（药师）提供单体治疗与「复苏」解昏厥，并携带减风/暗伤害的护符。"
    }
  ],

  "story": [
    {
      "progressLabel": "塞拉斯 第1章：消失的禁书",
      "title": "赛拉斯 第1章：消失的禁书",
      "character": "赛拉斯",
      "location": "subterranean_study",
      "level": "1",
      "summary": "王立学院教授赛拉斯发现图书馆特别书库中想查阅的书不翼而飞。他用「调查」逐一问询相关人员，推理出窃书者是学者罗素，并追入学院地下的研究室将其击败、追回书籍。随后他发现另一本禁书《From the Far Reaches of Hell》也已失踪，又被伊冯校长以与玛丽公主的绯闻为由勒令休假，便借机踏上寻找禁书之旅。",
      "steps": [
        "讲课结束后可先拿王城内4个宝箱（西侧3个、东侧1个），到城下町武器店整备",
        "进入图书馆的特别书库发现书不见了，被叫去学院见伊冯校长",
        "回到图书馆，用「调查」对王城前的守卫、图书管理员梅赛德斯、罗素、学院里的伊冯校长四人收集线索",
        "推理出罗素用守卫的钥匙进入书库，追入王立学院下方的地下研究室",
        "可绕入斜坡背面的暗径拿疾风之服，在上层旅行商人处补给，往研究室挑战罗素"
      ],
      "boss": "罗素（弱点：剑、短剑、杖、冰、风；随从水之鬼火弱：枪、斧、火、雷）",
      "tips": "先用火球术清两只鬼火，再用杖普攻破罗素护盾、BP全开冰风输出；看到「念诵咒文」要抢在下回合前破防。"
    },
    {
      "progressLabel": "提里昂 第2章：红宝石龙石",
      "title": "泰里翁 第2章：红宝石龙石",
      "character": "泰里翁",
      "location": "orlicks_manse",
      "level": "约22",
      "summary": "泰里翁为夺回瑞布斯家的红宝石龙石来到诺布尔寇德，得知学者奥立克把石头藏在戒备森严的宅邸里研究。他从酒馆打听到奥立克的前搭档巴勒姆，替巴勒姆偷来三样研究材料，换取进入宅邸的口令与水晶钥匙，最后潜入宅邸击败奥立克。",
      "steps": [
        "经北阿特拉斯达姆平原→西诺布尔寇德平原东侧大路抵达诺布尔寇德",
        "前往西北侧奥立克的宅邸触发剧情，再去酒馆打听情报得知巴勒姆",
        "到西区东南角的破屋找巴勒姆，依次「偷取」：市场附近沙漠商人的绿洲之水、东区阿泽尔哈特宅邸庭院商人的飞龙的皮膜、道具店旁商人的水晶矿石",
        "交齐后获得口令「万物之真理」（The truth of all things）与水晶钥匙",
        "对看门人说出口令进入宅邸，用水晶钥匙打开实验室取得龙石后与奥立克战斗"
      ],
      "boss": "奥立克（弱点：枪、短剑、斧、风、光；护卫弱：剑、杖、冰、暗；魔导机兵弱：短剑、弓、火、风）",
      "tips": "必须先击倒两名护卫才能削奥立克的盾；半血后召唤魔导机兵，仍以奥立克为优先目标。奥立克在泰里翁故事结束后搬进巴勒姆家，可偷魔术师长袍。"
    },
    {
      "title": "普里姆萝洁 第3章：故乡的真相",
      "character": "普里姆萝洁",
      "location": "obsidian_manse",
      "level": "约40",
      "summary": "普里姆萝洁追寻乌鸦刺青之人回到故乡诺布尔寇德，一进城就目睹广场上有人被当众杀害。她在东区重逢儿时旧识雷维洛·福赛斯，得知阿泽尔哈特家没落后黑曜会已掌控全城，在雷维洛带领下潜入黑曜会之馆，向父亲仇人之一「右臂之男」阿尔巴斯复仇。",
      "steps": [
        "到达诺布尔寇德触发剧情，前往东区下楼梯遇见雷维洛",
        "与雷维洛对话即自动经侧门进入黑曜会之馆（可随时退出整备）",
        "建议先诱惑奥立克宅邸两名看门人获取攻击/防御强化，并在道具店大量购买黑暗治疗药草",
        "探索馆内（留意多处隐藏门与紫色宝箱元素帽），在大门前存档后挑战阿尔巴斯"
      ],
      "boss": "右臂之男 阿尔巴斯（弱点：剑、短剑、弓、风、光；黑曜会干部弱：枪、斧、火、雷）",
      "tips": "失明状态必须立即解除，否则「看不见的人去死吧」会秒杀失明角色；全员失明几乎等于全灭。"
    },
    {
      "progressLabel": "奥菲莉亚 第4章：救世主",
      "title": "欧菲莉亚 第4章：救世主",
      "character": "欧菲莉亚",
      "location": "ebony_grotto",
      "level": "约45",
      "summary": "欧菲莉亚追随被带走的莉安娜与圣火来到维斯帕米尔，村民因「救世主」的蛊惑而敌视教会。她揭穿救世主正是马提亚斯，被投入牢房后在他人帮助下脱身，赶往村子东南的漆黑洞窟，在邪神祭坛前阻止马提亚斯的仪式、救回莉安娜。",
      "steps": [
        "进村后往东触发村民求救剧情，得知救世主的真面目",
        "被关入牢房后靠近牢门选择「静观其变」，被人救出（此段队伍锁定、无法快速旅行）",
        "出牢房往西看完剧情后解除锁定，可换人整备",
        "从牢房向南进入漆黑洞窟，拿齐宝箱（紫色宝箱金钢合金帽需盗贼）",
        "Boss前连战随从，随后与马提亚斯决战，之后返回弗雷姆葛雷斯迎来结局"
      ],
      "boss": "马提亚斯（弱点：剑、斧、冰、光；会依次召唤黑炎教干部/黑暗元素/古代遗物·兽）",
      "tips": "带药师提供单体治疗以应对「地狱之炎」封印全体魔法；残血时的蓄力「黑雷」会附加昏厥，务必提前破防。"
    }
  ],

  "sidequests": [
    {
      "progressLabel": "旅人基特",
      "name": "旅行青年",
      "en": "Kit, the Traveler",
      "location": "east_atlasdam_flats",
      "trigger": "仅当赛拉斯为首发角色时，第1章完成后在东阿特拉斯达姆平原遇到受伤的旅人",
      "steps": ["给他一颗HP恢复的葡萄（首发角色初始持有）"],
      "reward": "1,500叶；克里斯移到诺布尔寇德，剧团团长出现在西诺布尔寇德平原，东区出现有志演员",
      "difficulty": "易"
    },
    {
      "progressLabel": "寻父之旅(I)",
      "name": "寻找父亲的旅行者克里斯（1）",
      "en": "In Search of Father (I)",
      "location": "noblecourt",
      "trigger": "完成「旅行青年」后，在通往东区的桥上找到克里斯",
      "steps": ["到东区酒馆旁通往墓地的楼梯下找到有志演员（Aspiring Actor）", "用引导/诱惑把他带到克里斯面前"],
      "reward": "4,500叶（后续「寻父之旅(II)」在海岸地区）",
      "difficulty": "易"
    },
    {
      "progressLabel": "特拉西奥的教导(I)",
      "name": "教师提拉奇亚（1）",
      "en": "Theracio's Tutelage (I)",
      "location": "atlasdam",
      "trigger": "赛拉斯第1章完成后，阿特拉斯达姆入口南侧房屋旁的教师提拉奇亚",
      "steps": ["挑战/打倒他身旁的可疑放贷人（Shifty Moneylender）"],
      "reward": "1,500叶、充满活力的果实",
      "difficulty": "易"
    },
    {
      "progressLabel": "特拉西奥的教导(II)",
      "name": "教师提拉奇亚（2）",
      "en": "Theracio's Tutelage (II)",
      "location": "east_noblecourt",
      "trigger": "完成(I)后，东区最东侧大宅南边倚着栏杆的提拉奇亚",
      "steps": ["到阿泽尔哈特宅邸左侧找拾荒者，偷取/购买「学习用具」", "交给提拉奇亚"],
      "reward": "6,600叶、充满活力的果实（大）",
      "difficulty": "易"
    },
    {
      "progressLabel": "特拉西奥的教导(III)",
      "name": "教师提拉奇亚（3）",
      "en": "Theracio's Tutelage (III)",
      "location": "wispermill",
      "trigger": "完成(II)且欧菲莉亚第4章后，维斯帕米尔杂货店外的提拉奇亚",
      "steps": ["前往河川地区清河村，在墓地下方存档点附近找到巴斯特教授（Professor Bastete）", "用引导/诱惑把她带回维斯帕米尔见提拉奇亚"],
      "reward": "11,000叶、教师的帽子、充满活力的果实（特大）",
      "difficulty": "中"
    },
    {
      "progressLabel": "宫廷料理",
      "name": "献给国王的珍品",
      "en": "Fit for a King",
      "location": "atlasdam",
      "trigger": "赛拉斯第1章完成后，阿特拉斯达姆入口存档点旁的能干厨师",
      "steps": ["偷取/购买旅店门口镇民的「美味牛奶」", "偷取/购买酒馆客人的「帝王蟹」", "偷取/购买广场男孩（酒馆与道具店之间）的「大鹏鸟蛋」", "三样交给厨师"],
      "reward": "1,500叶、HP恢复的葡萄（大）×2",
      "difficulty": "易"
    },
    {
      "progressLabel": "黄金之城",
      "name": "黄金的世外桃源",
      "en": "City of Gold",
      "location": "atlasdam",
      "trigger": "赛拉斯第1章完成后，王城前区域图书馆左侧的热情读者",
      "steps": ["方案一：到沙漠地区马尔沙利姆东侧阶梯上，对博学青年「探听/调查」得到黄金的世外桃源情报后回报", "方案二：到海岸地区西格兰波特海道，用引导/诱惑带回畅销作家"],
      "reward": "9,000叶、魅惑丝带",
      "difficulty": "中"
    },
    {
      "progressLabel": "天才画作",
      "name": "绝佳的画作",
      "en": "The Prodigious Painting",
      "location": "atlasdam",
      "trigger": "赛拉斯第1章完成后，王城一楼左侧的艺术爱好者",
      "steps": ["前往河川地区东圣特布里吉道，存档点往南找到风景画家", "偷取/购买他的「最后的杰作」，或引导/诱惑画家本人带回王城"],
      "reward": "13,000叶",
      "difficulty": "中"
    },
    {
      "progressLabel": "复仇的代价",
      "name": "代为报复",
      "en": "The Price of Vengeance",
      "location": "east_noblecourt",
      "trigger": "诺布尔寇德东区酒馆外的落魄佣兵（Luckless Sellsword）",
      "steps": ["挑战阿特拉斯达姆酒馆旁的带徽章醉汉", "挑战海岸地区葛鲁德修亚南侧海滩上的带徽章流氓", "挑战森林地区达斯克瓦罗旅店外的带徽章骗子", "把三枚誓约的勋章交还委托人"],
      "reward": "6,500叶、老兵的头盔",
      "difficulty": "中"
    },
    {
      "progressLabel": "守墓人的悲伤",
      "name": "守墓的工作",
      "en": "The Gravekeeper's Grief",
      "location": "east_noblecourt",
      "trigger": "东区南侧墓地的老守墓人，苦于盗墓贼",
      "steps": ["方案一：偷取/购买诺布尔寇德西区（往巴勒姆家方向阶梯下）老练白胡子老人的「老人也能用的短弓」，交给守墓人", "方案二：从西诺布尔寇德平原南口向东走缓坡，沿地图道路 05 找笨拙的少年（盗墓贼）并挑战他"],
      "reward": "4,500叶、守墓人徽记",
      "difficulty": "易"
    },
    {
      "progressLabel": "米克与马克的改过自新",
      "name": "米克与马克，在那之后",
      "en": "Mikk and Makk Make Good",
      "location": "noblecourt",
      "trigger": "特蕾莎与泰里翁第4章均完成后，到西区外缘巴勒姆家与巴勒姆或奥立克对话",
      "steps": ["观看巴勒姆、奥立克与米克、马克争执的剧情", "回到诺布尔寇德主区，挑战摊位旁自称「莱昂·巴斯特拉雷？」的男人并击败他"],
      "reward": "11,000叶、米克马克之盾",
      "difficulty": "易"
    },
    {
      "progressLabel": "泽夫与梅赛德斯(II)",
      "name": "药师杰夫，在那之后（2）",
      "en": "Zeph and Mercedes (II)",
      "location": "atlasdam",
      "trigger": "赛拉斯与亚芬第4章完成并完成清河村的「杰夫与梅赛德斯(I)」后，王城前图书馆的梅赛德斯",
      "steps": ["偷取/购买梅赛德斯持有的「图书管理员的信」", "把信交给河川地区清河村的杰夫"],
      "reward": "11,000叶、纪念之斧（Memorial Axe）",
      "difficulty": "易"
    },
    {
      "progressLabel": "挑战风车",
      "name": "村里的风车",
      "en": "Tilting at Windmills",
      "location": "wispermill",
      "trigger": "欧菲莉亚第4章完成后，维斯帕米尔东侧风车旁的苗条农妇，抱怨风车使用费上涨",
      "steps": ["（可向旅店附近苦恼的村民打听，风车主人叫布莱恩）", "方案一：到沙漠地区桑谢德酒馆左下桌挑战布莱恩", "方案二：引导/诱惑阿特拉斯达姆武器店南侧的发明家丹，带到农妇面前"],
      "reward": "22,000叶",
      "difficulty": "中"
    },
    {
      "progressLabel": "受惊的羊群",
      "name": "害怕的羊",
      "en": "Scaredy Sheep",
      "location": "forest_of_purgation",
      "trigger": "欧菲莉亚第4章完成后，西维斯帕米尔平原村口路旁的悠闲牧羊人",
      "steps": ["沿主路往西，对跪地的发抖商人探听得到「魔狼出没之处」", "离开主路一路向西进入净化之森（危险度58）", "在净化之森入口存档点走地图道路 02，先往北再往东，击败玛纳加尔姆获得魔狼之牙", "带回交给牧羊人"],
      "reward": "12,000叶、元素增幅器（Elemental Augmentor）",
      "difficulty": "难"
    },
    {
      "progressLabel": "莉安娜与伊莉莎",
      "name": "莉安娜和爱丽莎，在那之后",
      "en": "Lianna and Eliza",
      "location": "forest_of_purgation",
      "trigger": "欧菲莉亚与海茵特第4章完成后，在雪原地区弗雷姆葛雷斯大教堂与莉安娜对话（之后她移到维斯帕米尔）",
      "steps": ["到维斯帕米尔存档点附近与莉安娜或爱丽莎对话", "进入净化之森，沿西行主路过第一座桥，走地图道路 11 经过第二个存档点到祭坛", "挑战并击败遗党首领"],
      "reward": "11,000叶、大主教之杖",
      "difficulty": "难"
    }
  ],

  "items": [
    { "name": "学者职业证", "en": "Scholar License", "type": "职业证", "location": "shrine_of_the_sage", "how": "调查硕学王的祠堂内的石像即得" },
    { "name": "占星师职业证", "en": "Starseer License", "type": "职业证", "location": "shrine_of_the_starseer", "how": "击败占星师史黛欧拉后获得（隐藏职业）" },
    { "progressLabel": "月光剑", "name": "月之刃", "en": "Moonblade", "type": "武器", "how": "虚无的王座：击败王座守护者后开启王座旁宝箱；也可偷取/购买诺布尔寇德奥立克宅邸右侧看门人", "location": "hollow_throne", "effect": "剑，物攻与速度大幅提升" },
    { "name": "银斧", "en": "Argent Axe", "type": "武器", "location": "hollow_throne", "how": "虚无的王座紫色宝箱（需盗贼开锁）", "effect": "物攻+122、会心+48" },
    { "progressLabel": "禁断短剑", "name": "禁忌短剑", "en": "Forbidden Dagger", "type": "武器", "location": "forest_of_purgation", "how": "净化之森紫色宝箱（需盗贼开锁）", "effect": "物攻+285、属攻+155，降低自身所受火/暗属性伤害" },
    { "progressLabel": "金刚石帽", "name": "金钢合金帽", "en": "Adamantine Hat", "type": "防具", "location": "ebony_grotto", "how": "漆黑洞窟内层紫色宝箱（需盗贼开锁）", "effect": "属攻+88、物防+104、属防+180" },
    { "name": "元素帽", "en": "Elemental Hat", "type": "防具", "location": "obsidian_manse", "how": "黑曜会之馆隐藏门后的紫色宝箱（需盗贼开锁）", "effect": "属攻+61、物防+68、属防+112" },
    { "progressLabel": "雷之护符", "name": "雷之避邪符", "en": "Lightning Amulet", "type": "饰品", "location": "orlicks_manse", "how": "奥立克的宅邸紫色宝箱（需盗贼开锁）", "effect": "减少雷属性伤害" },
    { "name": "疾风之服", "en": "Wind Attire", "type": "防具", "location": "subterranean_study", "how": "地下研究室红箱：从挂灯岔口稍向北，钻进斜坡背后的岩缝", "effect": "前期提升速度的轻甲" },
    { "progressLabel": "巨人之棍", "name": "巨人棍棒", "en": "Giant's Club", "type": "武器", "location": "ebony_grotto", "how": "漆黑洞窟外层宝箱", "effect": "偏物攻的杖" },
    { "progressLabel": "雷暴护符", "name": "雷电避邪符", "en": "Thunderstorm Amulet", "type": "饰品", "location": "ebony_grotto", "how": "漆黑洞窟内层火盆旁斜坡上的宝箱", "effect": "大幅减少雷属性伤害" },
    { "progressLabel": "暴风护符", "name": "龙卷风避邪符", "en": "Tempest Amulet", "type": "饰品", "location": "forest_of_purgation", "how": "净化之森宝箱", "effect": "大幅减少风属性伤害" },
    { "progressLabel": "马蒂亚斯之杖", "name": "马提亚斯之杖", "en": "Mattias's Scepter", "type": "武器", "location": "ebony_grotto", "how": "击败马提亚斯必定掉落（无法偷取）" },
    { "progressLabel": "世界树之杖", "name": "世界树手杖", "en": "Yggdrasil Staff", "type": "武器", "location": "wispermill", "how": "欧菲莉亚第4章后探听维斯帕米尔村口村民，杂货店追加出售，60,000叶", "effect": "物攻+121、属攻+289，商店可买到的属攻最高的杖" },
    { "progressLabel": "刺客短剑", "name": "刺客匕首", "en": "Assassin's Dagger", "type": "武器", "location": "east_noblecourt", "how": "探听东区酒馆客人得「新武器上架」后，东区武器防具店出售，40,000叶", "effect": "物攻+196、回避+119" },
    { "progressLabel": "达人之枪", "name": "名手之枪", "en": "Master's Spear", "type": "武器", "location": "east_noblecourt", "how": "偷取/购买东区的穿刺者康拉德（基础价约61,750）" },
    { "progressLabel": "梦神头冠", "name": "睡神宝冠", "en": "Hypnos Crown", "type": "防具", "location": "east_noblecourt", "how": "偷取/购买东区的扬（基础价约36,480）", "effect": "物防+98、属防+162、SP+88" },
    { "progressLabel": "水晶护甲", "name": "水晶背心", "en": "Crystal Vest", "type": "防具", "location": "east_noblecourt", "how": "偷取/购买东区的扬（基础价约52,440）" },
    { "progressLabel": "灵魂短剑", "name": "灵魂匕首", "en": "Soul Knife", "type": "武器", "location": "noblecourt", "how": "偷取/购买诺布尔寇德西区的镇民或看守房屋的老妇人", "effect": "物攻+98、属攻+188" },
    { "name": "魔术师长袍", "en": "Sorcerer's Robe", "type": "防具", "location": "noblecourt", "how": "偷取/购买诺布尔寇德的老妇人，或泰里翁故事后的奥立克" },
    { "progressLabel": "主教之杖", "name": "大主教之杖", "en": "Bishop's Staff", "type": "武器", "location": "wispermill", "how": "支线「莉安娜和爱丽莎，在那之后」奖励；进行中也可偷取/购买维斯帕米尔的莉安娜（基础价约84,000）", "effect": "高属攻，并强化光属性魔法" },
    { "progressLabel": "死神斧", "name": "死亡猛击斧", "en": "Death Cleaver", "type": "武器", "location": "wispermill", "how": "欧菲莉亚第4章后偷取/购买维斯帕米尔的苦恼的村民（基础价约61,750）" },
    { "name": "古斯塔夫之盾", "en": "Gustav's Shield", "type": "防具", "location": "whistlewood", "how": "欧尔贝克第4章后偷取/购买夜啼之森的古斯塔夫（基础价约19,200）" },
    { "name": "历战之斧", "en": "Battle-tested Axe", "type": "武器", "location": "atlasdam", "how": "挑战阿特拉斯达姆酒馆内的10星老兵，击败后约2%掉落", "effect": "终盘级斧" },
    { "progressLabel": "银剑", "name": "银制剑", "en": "Silver Sword", "type": "武器", "location": "whistlewood", "how": "夜啼之森宝箱（危险度15）", "effect": "物攻+52、速度+30，前中期利器" },
    { "progressLabel": "教师帽", "name": "教师的帽子", "en": "Teacher's Hat", "type": "防具", "location": "wispermill", "how": "支线「教师提拉奇亚（3）」奖励" },
    { "name": "元素增幅器", "en": "Elemental Augmentor", "type": "饰品", "location": "forest_of_purgation", "how": "支线「害怕的羊」奖励（讨伐玛纳加尔姆）" },
    { "progressLabel": "米克与马克之盾", "name": "米克马克之盾", "en": "Mikk and Makk's Shield", "type": "防具", "location": "noblecourt", "how": "支线「米克与马克，在那之后」奖励" },
    { "progressLabel": "老兵头盔", "name": "老兵的头盔", "en": "Veteran's Helm", "type": "防具", "location": "east_noblecourt", "how": "支线「代为报复」奖励" },
    { "name": "纪念之斧", "en": "Memorial Axe", "type": "武器", "location": "atlasdam", "how": "支线「药师杰夫，在那之后（2）」奖励" },
    { "progressLabel": "三位一体之剑", "name": "三位一体剑", "en": "Trinity Sword", "type": "武器", "location": "atlasdam", "how": "挑战阿特拉斯达姆王城内卫兵，约8%掉落" }
  ],

  "jobs": [
    { "name": "学者", "en": "Scholar", "location": "shrine_of_the_sage", "how": "到西诺布尔寇德平原东南侧的硕学王的祠堂调查石像即可获得，无需战斗" },
    { "name": "占星师", "en": "Starseer", "location": "shrine_of_the_starseer", "how": "隐藏职业。进入西维斯帕米尔平原存档点北侧（红旗标记）的占星师的祠堂（危险度50），在最深处击败占星师史黛欧拉后获得" }
  ],

  "tips": [
    "赛拉斯开局时，其第1章完成后才会开放阿特拉斯达姆的各支线；若首发是赛拉斯，东阿特拉斯达姆平原会出现受伤的旅行青年（给HP恢复的葡萄即可）。",
    "前往诺布尔寇德时，奥立克宅邸前两名看门人可被普里姆萝洁诱惑，分别提供「攻击强化」与「防御强化」，是第2~3章最实用的同行者之一；右侧看门人还持有月之刃可偷。",
    "黑曜会之馆随机遇敌JP在中环区域中最高，适合第3~4章之间刷职业点数；夜啼之森（危险度15）则适合第1章后拿银剑。",
    "维斯帕米尔的村民在欧菲莉亚第4章完成前全部无法使用路途指令（教师提拉奇亚除外），终盘装备要等通关该章后再来偷/买。",
    "平原地区有8个紫色宝箱需盗贼开锁：地下研究室（疾风之服、旧硬币）、奥立克的宅邸（雷之避邪符）、虚无的王座（银斧）、黑曜会之馆（元素帽）、漆黑洞窟（金钢合金帽）、净化之森（禁忌短剑），以及诺布尔宫廷中央广场右下民家内的10,000叶（需先击败门口的老婆婆）。",
    "净化之森（58）与占星师的祠堂（50）是全游戏最危险的区域之一，建议所有角色第4章通关、等级充足后再挑战；虚无的王座的王座守护者被击败后会在迷宫中作为普通敌人重生，可反复刷SP全体恢复的李子。",
    "高原地区支线「永不忘记」可在诺布尔寇德偷/买古董商的「萝拉的记事本」解决，或把忧郁青年引导到东区墓地最东侧的罗莉之墓。"
  ],

  "roads": [
    ["atlasdam", "subterranean_study"],
    ["atlasdam", "east_atlasdam_flats"],
    ["east_atlasdam_flats", "north_atlasdam_flats"],
    ["north_atlasdam_flats", "whistlewood"],
    ["north_atlasdam_flats", "western_noblecourt_flats"],
    ["western_noblecourt_flats", "noblecourt"],
    ["western_noblecourt_flats", "shrine_of_the_sage"],
    ["western_noblecourt_flats", "hollow_throne"],
    ["western_noblecourt_flats", "western_wispermill_flats"],
    ["noblecourt", "east_noblecourt"],
    ["noblecourt", "orlicks_manse"],
    ["east_noblecourt", "obsidian_manse"],
    ["western_wispermill_flats", "wispermill"],
    ["western_wispermill_flats", "forest_of_purgation"],
    ["western_wispermill_flats", "shrine_of_the_starseer"],
    ["wispermill", "ebony_grotto"]
  ],
  "links": [
    { "from": "north_atlasdam_flats", "region": "frostlands", "to": "n_flamesgrace_wilds" },
    { "from": "east_atlasdam_flats", "region": "coastlands", "to": "north_rippletide_coast" }
  ]
});
