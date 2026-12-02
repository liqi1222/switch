OT2.addRegion({
  "id": "coastlands",
  "name": "寇斯特兰多地区",
  "en": "Coastlands",
  "alias": "海岸地区",
  "levelRange": "1-50",
  "starter": "特蕾莎（商人）",
  "intro": "海岸地区位于奥鲁斯特拉东部、内海东岸及东部群岛，阳光沙滩与海蚀洞窟遍布，商船与海盗往来频繁，是商人特蕾莎的出身地。区域分为互不直接相连的三段：西端港町利布尔泰德一带（北接平原地区的阿特拉斯达姆、南接高原地区的鹅卵石村）；中部的度假城镇葛鲁德修亚一带，只能从高原地区斯托冈德北上经月隐海道抵达；最东北则是奥鲁斯特拉最大的商港格兰波特。本区发生特蕾莎第1/4章、亚芬第2章、欧菲莉亚第3章，并有商人祠堂、海兽支线与危险度50的腐王入江口。",
  "highlights": [
    "绅商伯的祠堂（月隐海道西侧海岸乱石间）：调查祭坛即可获得副职业「商人」",
    "利布尔泰德码头的船长雷欧持有历战之枪（可买约84,000叶/可偷），波隐岩窟深处的凡妮莎持有历战短剑（约86,400叶）",
    "波隐岩窟（危险度45，紧邻新手区）：紫色宝箱「正义破坏者（Justice Breaker）」，中期即可来拿高级道具与金钱",
    "支线「凶暴的海兽」：在噬船海穴讨伐每回合行动3次的海兽，获得冰伤减半的海兽之盾",
    "格兰波特武器店与摊贩街：炽天使长枪、符文长柄刀、索克拉斯之剑、拜伦的戒指、禁忌之盾等大量终盘装备可买可偷",
    "腐王入江口（危险度50）：击败翼蜥重种后开紫色宝箱得「进化弓·鹰」，另有大蓝宝石杖；场内会出现掉大量金钱的土豪幸运猫"
  ],

  "locations": [
    {
      "id": "rippletide",
      "name": "利布尔泰德",
      "en": "Rippletide",
      "type": "town",
      "wpos": [947, 457],
      "level": "1",
      "desc": "内海东岸的热闹港町，特蕾莎的故乡，一条主街从镇口通往码头，两侧是商摊、酒馆、武器店与道具店，镇口旁是特蕾莎家的寇尔佐涅商店。",
      "story": ["特蕾莎 第1章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "毒之瓶（Bottle of Poison Dust）", "item": "毒瓶（Bottle of Poison Dust）", "how": "武器店对面长椅旁、靠墙处（普通宝箱）" },
        { "item": "500叶", "how": "酒馆内酒保左侧（红宝箱）" },
        { "progressLabel": "醒神李子（Inspiriting Plum）", "item": "SP恢复的李子（Inspiriting Plum）", "how": "旅店门前，被两只木箱半遮住（普通宝箱）" },
        { "progressLabel": "治愈葡萄（Healing Grape）", "item": "HP恢复的葡萄（Healing Grape）", "how": "酒馆门口右侧，半隐藏（普通宝箱）" }
      ],
      "npcs": [
        { "progressLabel": "船长雷欧（Captain Leon / 雷欧·巴斯特拉尔）:历战长枪（Battle-tested Spear，物攻+390、暴击+148）", "name": "船长雷欧（Captain Leon / 雷欧·巴斯特拉尔）", "item": "历战之枪（Battle-tested Spear，物攻+390、暴击+148）", "method": "购买/偷取", "note": "完成特蕾莎与泰里翁第4章并完成平原地区支线「米克与马克洗心革面」（Mikk and Makk Make Good）后出现在码头。可买约84,000叶，偷取成功率很低；比试/唆使（强度9、HP约40,000）约5%掉落符文长柄刀" },
        { "progressLabel": "精力充沛的老婆婆（Elderly Woman）:历战长枪（掉落约2%）；情报：新武器上架", "name": "精力充沛的老婆婆（Elderly Woman）", "item": "历战之枪（掉落约2%）；情报：新武器上架", "method": "比试/唆使、打听/探查", "note": "住在被镇民（强度6）把守的房子里，需先比试击败门口镇民。老婆婆强度10，击败极低概率掉历战之枪；探查/打听可让武器店追加脉轮头带（Chakra Band）" },
        { "progressLabel": "海盗克星维克托里诺（Victorino, the Buccaneer's Bane）:三位一体之剑（Trinity Sword，约41,400叶）、力量腰带（Mighty Belt）", "name": "海盗克星维克托里诺（Victorino, the Buccaneer's Bane）", "item": "三位一体剑（Trinity Sword，约41,400叶）、力量腰带（Mighty Belt）", "method": "购买/偷取", "note": "完成欧尔贝克第4章后出现" },
        { "progressLabel": "特蕾莎之父奥尔尼奥（Olneo）:野兽围巾（Beastly Scarf，约16,500叶）、复苏果酱、轻身坚果(大)", "name": "特蕾莎之父奥尔尼奥（Olneo）", "item": "兽之领巾（Beastly Scarf，约16,500叶）、HP/SP/BP恢复的果酱、增强回避的坚果(大)", "method": "购买/偷取", "note": "特蕾莎第1章完成后可对其使用Path Action；资料显示兽之领巾只能购买、无法偷取" },
        { "progressLabel": "特蕾莎之母玛莉娜（Marina）:龙之围巾（Dragon's Scarf，约16,500叶）、稀有石、增强抗性的坚果(大)", "name": "特蕾莎之母玛莉娜（Marina）", "item": "龙之围巾（Dragon's Scarf，约16,500叶）、稀奇的石头、增强抗性的坚果(大)", "method": "购买/偷取", "note": "龙之围巾据资料只能购买" },
        { "name": "汤尼（Tony）", "item": "重弓（Heavy Bow，约11,400叶）", "method": "购买/偷取", "note": "特蕾莎第1章后在酒馆附近；也是支线「难缠的男子」的关键人物" },
        { "progressLabel": "玛蒂尔达（Mathilda）:板甲盾（Plate Shield）", "name": "玛蒂尔达（Mathilda）", "item": "板盾（Plate Shield）", "method": "购买/偷取", "note": "武器店门口，支线「难缠的男子」委托人" },
        { "progressLabel": "自信的渔妇（镇民）:纪念鱼叉（Memorial Harpoon）、轻身坚果", "name": "自信的渔妇（镇民）", "item": "纪念鱼叉（Memorial Harpoon）、增强回避的坚果", "method": "偷取", "note": "纪念鱼叉不可购买，只能偷" },
        { "name": "旧货商（Antique Dealer）", "item": "冒险家的装备（Adventurer's Attire）；隐藏道具：睡眠草", "method": "购买/偷取、打听/探查", "note": "支线「冒险家卢·曼（1）」所需物品" },
        { "progressLabel": "哈里斯（Harris）:活力石榴、还魂橄榄（大）", "name": "哈里斯（Harris）", "item": "BP恢复的石榴、复活的橄榄（大）", "method": "引导/诱惑", "note": "卢·曼的发小，支线「冒险家卢·曼（2）」需把他带到葛鲁德修亚" },
        { "progressLabel": "汤尼的母亲（Tony's Mother）:隐藏道具：特大雷之精灵石", "name": "汤尼的母亲（Tony's Mother）", "item": "隐藏道具：雷之精灵石（特大）", "method": "打听/探查、引导/诱惑", "note": "旅店附近；带她找汤尼可完成「难缠的男子」" },
        { "progressLabel": "商队成员（Caravan Member）:治愈葡萄（大）、醒神李子（大）、还魂橄榄（大）", "name": "商队成员（Caravan Member）", "item": "HP恢复的葡萄（大）、SP恢复的李子（大）、复活的橄榄（大）", "method": "购买/偷取", "note": "特蕾莎第1章后出现在码头北端；支线「异国的香氛」引导解法的目的地" },
        { "progressLabel": "玛莉公主（Princess Mary）:增强耳环（Empowering Earring）", "name": "玛莉公主（Princess Mary）", "item": "体力耳环（Empowering Earring）", "method": "购买/偷取", "note": "完成赛拉斯第4章后出现，支线「玛莉公主，在那之后」委托人" },
        { "progressLabel": "躲在店后的神秘商人等:隐藏道具：沉默耐性石（Articulate Stone）、葡萄精华、治愈葡萄（大）", "name": "躲在店后的神秘商人等", "item": "隐藏道具：沉默耐性石（Articulate Stone）、葡萄精华、HP恢复的葡萄（大）", "method": "打听/探查", "note": "道具店与武器店后方的沉默商人、饮料商、看门镇民等" }
      ],
      "shops": [
        "武器防具店：铁枪800、沙漠长枪8,000、狼之弓2,600、石英杖2,400、圆盾600、青铜背心1,080、黑装1,800；探查老婆婆后追加脉轮头带2,640",
        "道具店/寇尔佐涅商店：HP恢复的葡萄50、SP恢复的李子240、复活的橄榄500等基础回复品"
      ],
      "tips": "特蕾莎第1章期间可在自家床上免费休息。第1章完成后才会开放「难缠的男子」「冒险家卢·曼（1）」两条支线，并出现汤尼、商队成员等可交互NPC。回复名声需2,000叶。"
    },
    {
      "id": "path_to_caves_of_maiya",
      "name": "通往麦亚洞窟的道路",
      "en": "Path to the Caves of Maiya",
      "type": "field",
      "wpos": [916, 465],
      "level": "1/4/7/11",
      "desc": "利布尔泰德西侧通往海盗巢穴麦亚洞窟的海滨小路，危险度随已完成的第1章数量提高。",
      "story": ["特蕾莎 第1章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "治愈葡萄（Healing Grape）", "item": "HP恢复的葡萄（Healing Grape）", "how": "入口下第一道斜坡，沙滩上（普通宝箱）" },
        { "progressLabel": "醒神李子（Inspiriting Plum）", "item": "SP恢复的李子（Inspiriting Plum）", "how": "入口下第二道斜坡，小路尽头（普通宝箱）" },
        { "progressLabel": "清醒药草（Herb of Clarity）", "item": "混乱治疗药草（Herb of Clarity）", "how": "通往洞窟的下行阶梯旁，沿向上小路进入小凹处（普通宝箱）" },
        { "progressLabel": "治愈葡萄（Healing Grape）", "item": "HP恢复的葡萄（Healing Grape）", "how": "洞窟入口对面，绕过阶梯到沙滩，半埋在沙中（普通宝箱）" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "特蕾莎第1章开始前路中段有告示牌拦路，只能拿到前面的宝箱。敌人为海鸟人、寄居螺、飞鱼等，弱剑/枪/火/雷居多。"
    },
    {
      "id": "caves_of_maiya",
      "name": "麦亚洞窟",
      "en": "Caves of Maiya",
      "type": "dungeon",
      "wpos": [905, 460],
      "level": "1/4/7/11",
      "desc": "利布尔泰德西方的小型海蚀洞，被米克与马克率领的海盗占为巢穴，堆满抢来的货物，特蕾莎第1章迷宫。",
      "story": ["特蕾莎 第1章"],
      "boss": [
        { "name": "米克（Mikk，瘦子）", "en": "Mikk", "level": "1（随危险度4/7/11提升）", "weakness": ["枪", "斧", "雷", "风"], "tips": "与马克同时登场。米克血少但攻击高，先用枪集中破他的盾，破盾后满BP枪技收掉。两人会用「我的伙伴会保护我」互相掩护，此时被掩护者的弱点无效，改用特蕾莎的风魔法「商风」（两人共通弱风）。一人倒下后另一人会强化物攻物防，并在「你们这些旱鸭子」蓄力后放「海盗之傲」，来不及破盾就防御。特蕾莎可花钱用「雇佣兵」速杀。必掉冰之精灵石(大)。" },
        { "name": "马克（Makk，胖子）", "en": "Makk", "level": "1（随危险度4/7/11提升）", "weakness": ["弓", "杖", "火", "风"], "tips": "盾比米克多1点，用弓破盾；米克倒下后同样会强化并蓄力「海盗之傲」。必掉SP恢复的李子（大）。" }
      ],
      "treasures": [
        { "item": "1,000叶", "how": "入口对面隐藏小路，向左绕过弯道（红宝箱）" },
        { "progressLabel": "治愈葡萄（Healing Grape）", "item": "HP恢复的葡萄（Healing Grape）", "how": "沿主路第一条向上小路（有火把），途中可见（普通宝箱）" },
        { "progressLabel": "醒神李子（Inspiriting Plum）", "item": "SP恢复的李子（Inspiriting Plum）", "how": "火盆前的小码头尽头（普通宝箱）" },
        { "item": "雷之精灵石（Thunder Soulstone）", "how": "存档点右下的隐藏小路，走到尽头（普通宝箱）" },
        { "progressLabel": "回春果酱（Refreshing Jam）", "item": "HP/SP恢复的果酱（Refreshing Jam）", "how": "存档点左侧小路，进入最终区域前一路向右（红宝箱）" }
      ],
      "npcs": [
        { "progressLabel": "旅行商人（Traveling Peddler）:治愈葡萄50、醒神李子240、还魂橄榄500", "name": "旅行商人（Traveling Peddler）", "item": "HP恢复的葡萄50、SP恢复的李子240、复活的橄榄500", "method": "购买", "note": "Boss前存档点旁" }
      ],
      "shops": [],
      "tips": "第1章剧情中海盗喝了加了睡眠草的酒，洞内海盗敌人开局会沉睡3回合，可从容积攒BP。海盗弱弓/火。"
    },
    {
      "id": "north_rippletide_coast",
      "name": "北利布尔泰德海道",
      "en": "North Rippletide Coast",
      "type": "field",
      "wpos": [899, 428],
      "level": "1/4/7/11",
      "desc": "沿内海东岸连接平原地区东阿特拉斯达姆平原与东利布尔泰德海道的海滨大道，隐藏入口通往高危洞窟波隐岩窟。",
      "story": [],
      "boss": [],
      "treasures": [
        { "progressLabel": "锋芒坚果（Fortifying Nut）", "item": "增强物攻的坚果（Fortifying Nut）", "how": "紧邻东阿特拉斯达姆平原出入口的路边（红宝箱）" },
        { "progressLabel": "治愈葡萄（Healing Grape）", "item": "HP恢复的葡萄（Healing Grape）", "how": "存档点正南，沿小斜坡下到沙滩（普通宝箱）" },
        { "progressLabel": "还魂橄榄（Olive of Life）", "item": "复活的橄榄（Olive of Life）", "how": "波隐岩窟正南的同一片沙滩，道路折返处（普通宝箱）" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "从阿特拉斯达姆出发的赛拉斯/欧菲莉亚系队伍通常经此南下利布尔泰德。看到插旗的斜坡后向右走，绕到小山丘背后（北侧）向下走进岩壁即是波隐岩窟入口，非常隐蔽。"
    },
    {
      "id": "undertow_cove",
      "name": "波隐岩窟",
      "en": "Undertow Cove",
      "type": "dungeon",
      "wpos": [912, 416],
      "level": "45",
      "desc": "北利布尔泰德海道东北角岩壁后的大型海蚀洞，内环区域中危险度最高（45）的可选迷宫，栖息着本应只在格兰波特附近出没的强敌。",
      "story": [],
      "boss": [],
      "treasures": [
        { "progressLabel": "破公者（Justice Breaker，短剑）", "item": "正义破坏者（Justice Breaker，短剑）", "how": "从入口一路向左到墙边分岔，北上沿发光斜坡后走右侧隐藏路（紫色宝箱，需泰里翁开锁）" },
        { "progressLabel": "醒神李子（大）（Inspiriting Plum (M)）", "item": "SP恢复的李子（大）（Inspiriting Plum (M)）", "how": "入口向右，经过右侧阶梯后再下斜坡。" },
        { "progressLabel": "回春果酱（Refreshing Jam）", "item": "HP/SP恢复的果酱（Refreshing Jam）", "how": "入口左侧尽头分岔处向南（红宝箱）" },
        { "progressLabel": "治愈葡萄串（Healing Grape Bunch）", "item": "HP全体恢复的葡萄（Healing Grape Bunch）", "how": "入口左侧第一道下行阶梯后，火盆左侧石拱下的隐藏斜坡（红宝箱）" },
        { "progressLabel": "SP全体回复梅（Inspiriting Plum Basket）", "item": "SP全体恢复的李子（Inspiriting Plum Basket）", "how": "中央存档点先往下，在下方分岔转左。" },
        { "progressLabel": "还魂橄榄（大）（Olive of Life (M)）", "item": "复活的橄榄（大）（Olive of Life (M)）", "how": "存档点向左，分岔处向右绕行（普通宝箱）" },
        { "item": "20,000叶", "how": "存档点右下阶梯走到底的空地（红宝箱）" }
      ],
      "npcs": [
        { "name": "药师凡妮莎（Vanessa Hysel）", "item": "历战短剑（Battle-tested Dagger，物攻+380、回避+140，约86,400叶）", "method": "购买/偷取", "note": "完成亚芬第4章后住在洞窟最深处（20,000叶宝箱附近）；对她失败不会扣名声" },
        { "name": "学者保罗（Professor Paul）", "item": "支线目标", "method": "引导/诱惑", "note": "开始支线「玛莉公主，在那之后」后出现在洞窟西南侧，带回利布尔泰德码头" }
      ],
      "shops": [],
      "tips": "敌人：风精灵（弱冰雷）、海盗骷髅（弱短剑/杖/雷/光）、戴维骷髅（弱斧/杖/风/光）、黑钳蟹（弱短剑/斧/风）、死神蟹（弱短剑/斧/雷）、巨鲸（Cetus Maximus，弱枪/杖/雷/暗）。掉钱多、有幸运猫（EXP）出没，中期带特蕾莎可在此刷钱刷经验；第2章阶段进入务必装备减少遇敌的技能。"
    },
    {
      "id": "east_rippletide_coast",
      "name": "东利布尔泰德海道",
      "en": "East Rippletide Coast",
      "type": "field",
      "wpos": [993, 479],
      "level": "1/4/7/11",
      "desc": "利布尔泰德镇口所在的海道，北连北利布尔泰德海道，南经北鹅卵石山道通往高原地区的鹅卵石村。",
      "story": [],
      "boss": [],
      "treasures": [
        { "progressLabel": "魔导坚果（Magic Nut）", "item": "增强属攻的坚果（Magic Nut）", "how": "存档点以南下阶梯的沙滩，桥的左侧（红宝箱）" },
        { "progressLabel": "醒神李子（Inspiriting Plum）", "item": "SP恢复的李子（Inspiriting Plum）", "how": "桥右侧沿长石坡下到沙滩（普通宝箱）" },
        { "item": "风之精灵石（Wind Soulstone）", "how": "靠近北鹅卵石山道入口的斜坡另一侧，主路右拐时向左（普通宝箱）" }
      ],
      "npcs": [
        { "name": "旅行青年克里斯（Kit）", "item": "支线「旅行青年」", "method": "对话", "note": "仅在选择特蕾莎为开局主角时出现，交给他一个HP恢复的葡萄即可" }
      ],
      "shops": [],
      "tips": "欧尔贝克/特蕾莎开局的队伍常在鹅卵石村与利布尔泰德之间往返经过这里。"
    },
    {
      "id": "moonstruck_coast",
      "name": "月隐海道",
      "en": "Moonstruck Coast",
      "type": "field",
      "wpos": [1165, 497],
      "level": "23/26/31/34",
      "desc": "葛鲁德修亚一带的南部海道，南接高原地区的北斯托冈德山道，西侧海岸乱石间藏着绅商伯的祠堂。利布尔泰德一带与葛鲁德修亚一带不直接相连，必须经斯托冈德绕行。",
      "story": ["亚芬 第2章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "治愈葡萄（大）（Healing Grape (M)）", "item": "HP恢复的葡萄（大）（Healing Grape (M)）", "how": "北斯托冈德山道入口附近，半藏在高草中（普通宝箱）" },
        { "progressLabel": "铜币袋（Copper-filled Pouch）", "item": "放了铜块的麻袋（Copper-filled Pouch）", "how": "告示牌东侧沙滩，半埋在沙里（红宝箱）" },
        { "progressLabel": "醒神李子（Inspiriting Plum）", "item": "SP恢复的李子（Inspiriting Plum）", "how": "绅商伯的祠堂正南，岩石后靠水线处（普通宝箱）" },
        { "item": "沉默耐性石（Articulate Stone）", "how": "存档点旁的石坡上（紫色宝箱，需泰里翁开锁）" }
      ],
      "npcs": [
        { "name": "克里斯（Kit）", "item": "支线「寻找父亲的旅行者克里斯（2）」", "method": "对话", "note": "完成平原地区的「寻找父亲的旅行者（1）」后，与巡回剧团团长、女演员一起出现在此" }
      ],
      "shops": [],
      "tips": "危险度随进度从23升到34，比亚芬第2章推荐等级高约10级，第2章刚开局时从斯托冈德北上要注意。海鸟人、海盗（Buccaneer）弱枪/弓/雷/光，苔藓龟弱剑/风。"
    },
    {
      "id": "shrine_of_the_trader",
      "name": "绅商伯的祠堂",
      "en": "Shrine of the Trader",
      "type": "shrine",
      "wpos": [1135, 486],
      "level": "23~34（月隐海道危险度）",
      "desc": "供奉商人守护神比非尔根（Bifelgan）的祠堂，位于月隐海道西端海岸乱石间，经石拱门进入。",
      "story": [],
      "boss": [],
      "treasures": [],
      "npcs": [],
      "shops": [],
      "tips": "入口在海岸岩石边，较隐蔽。无需战斗，调查祭坛获得比非尔根的祝福即解锁副职业「商人」（Collect收集、雇佣兵、商风等）。"
    },
    {
      "id": "west_goldshore_coast",
      "name": "西葛鲁德修亚海道",
      "en": "West Goldshore Coast",
      "type": "field",
      "wpos": [1245, 462],
      "level": "23/26/31/34",
      "desc": "葛鲁德修亚西侧的海道，连接葛鲁德修亚、月隐海道、西格兰波特海道，西端搁浅的海盗船旁是噬船海穴入口。",
      "story": ["亚芬 第2章", "特蕾莎 第4章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "活力石榴（Energizing Pomegranate）", "item": "BP恢复的石榴（Energizing Pomegranate）", "how": "月隐海道入口附近的沙滩，可疑男子南侧（普通宝箱）" },
        { "progressLabel": "勇气草药（Herb of Valor）", "item": "恐怖治疗药草（Herb of Valor）", "how": "出城过第一座桥，熟门熟路的旅行者西侧的岩台上（普通宝箱）" },
        { "progressLabel": "大雷之精灵石（Thunder Soulstone (M)）", "item": "雷之精灵石（大）（Thunder Soulstone (M)）", "how": "西格兰波特海道入口正下方，沿两段小斜坡下去（普通宝箱）" },
        { "progressLabel": "暗黑之瓶（Bottle of Blinding Dust）", "item": "暗黑瓶（Bottle of Blinding Dust）", "how": "噬船海穴入口对面的沙滩（普通宝箱）" }
      ],
      "npcs": [
        { "progressLabel": "熟门熟路的旅行者（Knowledgeable Traveler）:情报：安全的路线（A Safe Route）；会心坚果(大)", "name": "熟门熟路的旅行者（Knowledgeable Traveler）", "item": "情报：安全的路线（A Safe Route）；增强会心的坚果(大)", "method": "打听/探查、购买/偷取", "note": "吊桥左侧，支线「商人的道路」解法①所需情报" },
        { "name": "海兽猎人（Leviathan Hunter）", "item": "橄榄花", "method": "购买/偷取", "note": "完成「凶暴的海兽」后出现在噬船海穴入口附近；强度9，不属于城镇，失败不扣名声" }
      ],
      "shops": [],
      "tips": "从葛鲁德修亚向西过吊桥后分岔：往南再过一座吊桥向北是噬船海穴；往北过吊桥再向东是西格兰波特海道。"
    },
    {
      "id": "captains_bane",
      "name": "噬船海穴",
      "en": "Captains' Bane",
      "type": "dungeon",
      "wpos": [1130, 450],
      "level": "35",
      "desc": "西葛鲁德修亚海道西端、搁浅海盗船旁的阴暗海蚀洞，深处临海处栖息着海兽。可选迷宫，支线「凶暴的海兽」舞台。",
      "story": [],
      "boss": [
        { "name": "海兽（Leviathan）", "en": "Leviathan", "level": "建议45+", "weakness": ["枪", "弓", "火", "雷", "风"], "tips": "须持有「海兽之蛋」才会出现。HP约55,929，盾4→6→8，每回合行动3次。开场召唤海胆（Sea Urchin，弱短剑/杖/火/光）与赤锈海胆（Crimson Urchin，弱剑/斧/雷/暗），它们在场时封住中间的弓/火/雷弱点，只能用枪与风破盾，故优先清掉小怪（会再次召唤，并可吞食海胆回5,000HP或获得增益）。「绞杀」会令目标昏迷，务必给治疗角色装防昏迷饰品；中后期「溶解之雾」降物防。商人雇佣兵加防、盗贼降攻、猎人/剑士多段攻击破盾最稳。必掉复活的橄榄（特大）。" }
      ],
      "treasures": [
        { "progressLabel": "还魂橄榄（大）（Olive of Life (M)）", "item": "复活的橄榄（大）（Olive of Life (M)）", "how": "第二支火把右侧，分岔处向下（普通宝箱）" },
        { "progressLabel": "治愈葡萄串（Healing Grape Bunch）", "item": "HP全体恢复的葡萄（Healing Grape Bunch）", "how": "第二支火把右侧，分岔处向上（红宝箱）" },
        { "progressLabel": "活力石榴（特大）（Energizing Pomegranate (L)）", "item": "BP恢复的石榴（特大）（Energizing Pomegranate (L)）", "how": "第三支火把西南，穿过岩壁隐藏路（普通宝箱）" },
        { "progressLabel": "回春果酱（Refreshing Jam）", "item": "HP/SP恢复的果酱（Refreshing Jam）", "how": "第五支火把后，右侧岩壁隐藏路（雾气笼罩的右上角）（红宝箱）" },
        { "item": "沉默耐性石（Articulate Stone）", "how": "第七支火把后上坡，再走右侧隐藏路（红宝箱）" },
        { "progressLabel": "刺矛（Hedgehog Spear）", "item": "刺猬长枪（Hedgehog Spear）", "how": "最后存档点以南的死路尽头（紫色宝箱，需泰里翁开锁）" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "击败海兽后，洞内会以3%概率出现可捕获的「深渊之物（Deep One）」。此洞有幸运猫（EXP）与绅士幸运猫（JP）出没，适合练级。"
    },
    {
      "id": "goldshore",
      "name": "葛鲁德修亚",
      "en": "Goldshore",
      "type": "town",
      "wpos": [1330, 481],
      "level": "24",
      "desc": "以金色沙滩闻名的度假城镇，南部为平民商业区，北侧独立小岛上是贵族街与大圣堂，以石桥相连。亚芬第2章与欧菲莉亚第3章舞台。",
      "story": ["亚芬 第2章", "欧菲莉亚 第3章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "还魂橄榄（Olive of Life）", "item": "复活的橄榄（Olive of Life）", "how": "酒馆内南墙角落（普通宝箱）" },
        { "progressLabel": "醒神李子（Inspiriting Plum）", "item": "SP恢复的李子（Inspiriting Plum）", "how": "道具店旁的房子（亚芬第2章艾琳家）内后墙（普通宝箱）" },
        { "progressLabel": "大雷之精灵石（Thunder Soulstone (M)）", "item": "雷之精灵石（大）（Thunder Soulstone (M)）", "how": "酒馆左侧树后（隐藏宝箱）" }
      ],
      "npcs": [
        { "progressLabel": "老婆婆（Elderly Woman）:禁忌之弓（Forbidden Bow，物攻+282，附带遇敌率上升，约71,300叶）；隐藏道具：铜币袋", "name": "老婆婆（Elderly Woman）", "item": "禁忌之弓（Forbidden Bow，物攻+282，附带遇敌率上升，约71,300叶）；隐藏道具：放了铜块的麻袋", "method": "购买、打听/探查", "note": "禁忌之弓据资料只能购买；比试/唆使（强度5）约10%掉落重弓" },
        { "progressLabel": "老人（Old Man）:龙之背心（Dragon's Vest，约41,040叶）；隐藏道具：特大雷之精灵石", "name": "老人（Old Man）", "item": "龙之背心（Dragon's Vest，约41,040叶）；隐藏道具：雷之精灵石（特大）", "method": "购买/偷取、打听/探查", "note": "" },
        { "progressLabel": "渔夫的恋人（Fisherman's Sweetheart）:星光帽（Starlight Hat）", "name": "渔夫的恋人（Fisherman's Sweetheart）", "item": "星屑帽子（Starlight Hat）", "method": "购买/偷取", "note": "" },
        { "progressLabel": "持有勋章的凶暴男子（Crest-bearing Ruffian）:佣兵徽章（Mercenary Crest）；切肉刀、铁甲、李子精华", "name": "持有勋章的凶暴男子（Crest-bearing Ruffian）", "item": "誓约的勋章（Mercenary Crest）；切肉刀、铁甲、李子精华", "method": "比试/唆使、购买/偷取", "note": "左下沙滩；平原地区支线「代为报复」所需徽章之一。强度6，弱枪/火/光；击败后永久消失，先偷/买他的物品" },
        { "progressLabel": "船长（Ship Captain）:还魂橄榄（大）（掉落约80%）", "name": "船长（Ship Captain）", "item": "复活的橄榄（大）（掉落约80%）", "method": "比试/唆使", "note": "强度7" },
        { "name": "艾琳（Ellen）", "item": "增强体力/耐久类坚果(特大)（Tough Nut (L)、Invigorating Nut (L)）", "method": "偷取/购买", "note": "亚芬第2章相关NPC" },
        { "progressLabel": "玛琳（Marlene）:增强项链（Empowering Necklace）、回春果酱", "name": "玛琳（Marlene）", "item": "体力项链（Empowering Necklace）、回春果酱", "method": "购买/偷取", "note": "艾琳的母亲" },
        { "name": "前船员（Former Sailor）", "item": "支线「被抛弃的男子」", "method": "对话", "note": "西南沙滩" },
        { "name": "卢·曼（Le Mann）", "item": "支线「冒险家卢·曼（2）」；冒险入门书、古币、铜油灯", "method": "对话、偷取/购买", "note": "城镇东侧木桥上，需先完成（1）" },
        { "progressLabel": "镇民（女）:隐藏道具：治愈葡萄串", "name": "镇民（女）", "item": "隐藏道具：HP全体恢复的葡萄", "method": "打听/探查", "note": "" }
      ],
      "shops": [
        "道具店：HP恢复的葡萄（大）260、复活的橄榄（大）3,000、秘药的素材（扩散）3,200、复活草药30等",
        "武器防具店位于贵族街（见葛鲁德修亚 -贵族街-）"
      ],
      "tips": "回复名声需7,000叶。镇上可偷到的龙之背心、禁忌之弓都远超同期装备，但禁忌之弓会提高遇敌率，可配学者「回避遇敌」类支援技能抵消。"
    },
    {
      "id": "goldshore_manor_district",
      "name": "葛鲁德修亚 -贵族街-",
      "en": "Goldshore Manor District",
      "type": "town",
      "wpos": [1337, 459],
      "level": "24",
      "desc": "葛鲁德修亚北侧小岛上的贵族住宅区，最高处是唐纳文主教主持的葛鲁德修亚大圣堂（圣火所在）。",
      "story": ["亚芬 第2章", "欧菲莉亚 第3章"],
      "boss": [],
      "treasures": [
        { "item": "4,500叶", "how": "存档点北侧被守住的房子旁，楼梯与房屋之间的缝隙（红宝箱）" },
        { "progressLabel": "喧哗草药（Herb of Clamor）", "item": "沉默治疗药草（Herb of Clamor）", "how": "大圣堂右侧房屋前，左墙树后（普通宝箱）" },
        { "progressLabel": "活力石榴（大）（Energizing Pomegranate (M)）", "item": "BP恢复的石榴（大）（Energizing Pomegranate (M)）", "how": "大圣堂西北角外侧，被树遮挡（普通宝箱）" },
        { "progressLabel": "SP全体回复梅（Inspiriting Plum Basket）", "item": "SP全体恢复的李子（Inspiriting Plum Basket）", "how": "大圣堂内左侧房间，左床后靠墙（红宝箱）" },
        { "progressLabel": "还魂橄榄（Olive of Life）", "item": "复活的橄榄（Olive of Life）", "how": "大圣堂正厅柱子之间（普通宝箱）" },
        { "progressLabel": "光明草药（Herb of Light）", "item": "黑暗治疗药草（Herb of Light）", "how": "大圣堂深处圣火右侧（普通宝箱）" }
      ],
      "npcs": [
        { "progressLabel": "大圣堂旁的贵族女子（镇民）:魔法师之杖（Wizard's Rod，约61,750叶）、闪避之盾", "name": "大圣堂旁的贵族女子（镇民）", "item": "术士之杖（Wizard's Rod，约61,750叶）、闪避之盾", "method": "购买/偷取", "note": "站在大圣堂门口注视圣火骑士的女子；中后期最强法杖之一，务必拿到" },
        { "progressLabel": "圣火骑士（Knight Ardante）:魂之手斧（Soul Hatchet）、守护手镯、帝国铠甲（Imperial Armor）；隐藏道具：银斧", "name": "圣火骑士（Knight Ardante）", "item": "灵魂手斧（Soul Hatchet）、守护手镯、帝国铠甲（Imperial Armor）；隐藏道具：银斧", "method": "购买/偷取、打听/探查", "note": "比试/唆使（强度6）约8%掉落显赫头盔" },
        { "progressLabel": "被守护房子里的老人（Old Man）:猫眼石×3（每个约38,000叶，可卖钱）；隐藏道具：治愈葡萄（大）", "name": "被守护房子里的老人（Old Man）", "item": "猫眼石×3（每个约38,000叶，可卖钱）；隐藏道具：HP恢复的葡萄（大）", "method": "购买/偷取、打听/探查", "note": "需先比试击败门口镇民（强度2，击败约10%掉灵剑）；老人强度9，击败80%掉SP全体恢复的李子" },
        { "progressLabel": "石材商（Stonemonger）:欧亚威尔磨刀石（Orewell Whetstone，约11,400叶）", "name": "石材商（Stonemonger）", "item": "欧亚威尔产磨刀石（Orewell Whetstone，约11,400叶）", "method": "购买/偷取", "note": "断崖地区库欧利克雷斯特支线「矿工的烦恼」（A Miner Dilemma）所需" },
        { "progressLabel": "菜鸟渔夫（Fledgling Fisherman）:海兽之蛋（Leviathan Egg，约3,895叶）；隐藏道具：杂物", "name": "菜鸟渔夫（Fledgling Fisherman）", "item": "海兽之蛋（Leviathan Egg，约3,895叶）；隐藏道具：装了破烂儿的小袋子", "method": "购买/偷取", "note": "存档点东侧，支线「凶暴的海兽」委托人" },
        { "progressLabel": "商会的主人（Merchantry Master）:支线「商人的道路」；还魂橄榄、守护戒指、净化种子", "name": "商会的主人（Merchantry Master）", "item": "支线「商人的道路」；复活的橄榄、守护戒指、秘药的素材", "method": "对话、购买/偷取", "note": "存档点东北侧上层平台" },
        { "name": "贵族德雷文（Drevon）", "item": "支线「商人的道路」解法②目标", "method": "比试/唆使", "note": "大圣堂南墙边；很弱，弱杖/雷/光" },
        { "progressLabel": "丽莎（Lysa）:魔导坚果(特大)、会心坚果(大)", "name": "丽莎（Lysa）", "item": "增强属攻的坚果(特大)、增强会心的坚果(大)", "method": "购买/偷取", "note": "唐纳文主教之女，欧菲莉亚第3章后可交互" }
      ],
      "shops": [
        "武器防具店：桥枪24,000、维京斧16,000、重力斧34,000、蓝宝石杖32,000、元素之盾7,800、星屑帽子7,200、元素长袍8,160、守护戒指3,000；获得「新武器上架」情报后追加元素重铠19,200（法师用高属防+属攻）"
      ],
      "tips": "打听贵族可得剧情情报「萤光苔的传闻」。大圣堂中神官处可打听到BP恢复的石榴（大）。"
    },
    {
      "id": "road_to_caves_of_azure",
      "name": "通往青碧洞窟的道路",
      "en": "Road to the Caves of Azure",
      "type": "field",
      "wpos": [1385, 476],
      "level": "23",
      "desc": "葛鲁德修亚东南方的半岛小路，尽头是长满萤光苔的青碧洞窟。",
      "story": ["亚芬 第2章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "饱满的钱包（Heavy Coin Pouch）", "item": "鼓鼓的钱包（Heavy Coin Pouch）", "how": "入口沿岩缝向上，穿过蜿蜒隐藏路（红宝箱）" },
        { "progressLabel": "活力石榴（Energizing Pomegranate）", "item": "BP恢复的石榴（Energizing Pomegranate）", "how": "主路分成两条宽路时走下方（普通宝箱）" },
        { "progressLabel": "净化种子（Purifying Seed）", "item": "秘药的素材（Purifying Seed）", "how": "过桥后走下方小路（普通宝箱）" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "敌人以海鸟人VI、海鸟王I、岩石龟、剪刀蟹为主，剪刀蟹弱短剑/斧/风。"
    },
    {
      "id": "caves_of_azure",
      "name": "青碧洞窟",
      "en": "Caves of Azure",
      "type": "dungeon",
      "wpos": [1412, 483],
      "level": "24",
      "desc": "开满蓝色花朵、生长着药材萤光苔的秘密海边洞窟，药师凡妮莎的采药场，亚芬第2章迷宫。",
      "story": ["亚芬 第2章"],
      "boss": [
        { "name": "凡妮莎（Vanessa Hysel）", "en": "Vanessa", "level": "24", "weakness": ["枪", "斧", "火", "风", "暗"], "tips": "HP约27,459、5盾，与佣兵（Sellsword，弱剑/弓/冰/光）同时登场。凡妮莎会给佣兵用药强化并施加中毒等异常，建议先集中击倒佣兵再针对凡妮莎破盾；亚芬负责解状态与回复。必掉复活的橄榄（特大）。" }
      ],
      "treasures": [
        { "progressLabel": "净化粉末（Purifying Dust）", "item": "秘药的素材（扩散）（Purifying Dust）", "how": "第一个存档点往下，再沿蜿蜒小路向左（普通宝箱）" },
        { "progressLabel": "猎鹰装（Falcon Garb）", "item": "猎鹰之服（Falcon Garb）", "how": "第一个存档点北侧蜿蜒路上，从存档点隐约可见（紫色宝箱，需泰里翁开锁）" },
        { "progressLabel": "毁灭粉末（Ruinous Dust）", "item": "超含毒的素材（扩散）（Ruinous Dust）", "how": "走下层的桥，沿最低处小路到右下角（普通宝箱）" },
        { "progressLabel": "尖刺铠甲（Spiked Armor）", "item": "犄角盔甲（Spiked Armor）", "how": "沿北侧蜿蜒路，绿色蕨类植物北面的隐藏路（紫色宝箱，需泰里翁开锁）" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "海盗III/IV弱枪/弓/雷/光，藤壶蟹弱短剑/斧/风，藤壶龟弱剑/斧/风。两个紫色宝箱都需泰里翁，未同行可之后再来。"
    },
    {
      "id": "road_to_seaside_grotto",
      "name": "通往海边洞窟的道路",
      "en": "Road to the Seaside Grotto",
      "type": "field",
      "wpos": [1320, 503],
      "level": "33",
      "desc": "葛鲁德修亚西南方小岛上通往海边洞窟的海岸小路。",
      "story": ["欧菲莉亚 第3章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "大雷之精灵石（Thunder Soulstone (M)）", "item": "雷之精灵石（大）（Thunder Soulstone (M)）", "how": "第一个存档点下方斜坡到沙滩，远端岩石后（普通宝箱）" },
        { "progressLabel": "毒之瓶（Bottle of Poison Dust）", "item": "毒瓶（Bottle of Poison Dust）", "how": "存档点旁第一道上坡后走下行路，沿坡到沙滩（普通宝箱）" },
        { "progressLabel": "治愈葡萄串（Healing Grape Bunch）", "item": "HP全体恢复的葡萄（Healing Grape Bunch）", "how": "第一条下行路向左拐处继续向下绕过岩石（红宝箱）" },
        { "progressLabel": "冰之护符（Ice Amulet）", "item": "冰之避邪符（Ice Amulet）", "how": "从第一个存档点沿斜坡向上（红宝箱）" },
        { "progressLabel": "觉醒草药（Herb of Awakening）", "item": "睡眠治疗药草（Herb of Awakening）", "how": "途中由斜坡组成的石「桥」之后，返回时较隐蔽的下层斜坡（普通宝箱）" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "火焰/暗之馆长（Curator）系魔像成群出现，掉钱不错；苍海胆（Azure Urchin）弱枪/雷/光。"
    },
    {
      "id": "seaside_grotto",
      "name": "海边洞窟",
      "en": "Seaside Grotto",
      "type": "dungeon",
      "wpos": [1298, 510],
      "level": "38",
      "desc": "奥鲁斯特拉最大的海蚀洞，内有破旧吊桥与轰鸣瀑布，绑匪将唐纳文主教之女丽莎带到此处，欧菲莉亚第3章迷宫。",
      "story": ["欧菲莉亚 第3章"],
      "boss": [
        { "name": "神秘男子（Mystery Man）", "en": "Mystery Man", "level": "38", "weakness": ["枪", "斧", "光", "暗"], "tips": "HP约28,172、5盾，与可疑人物（Shady Figure，HP约32,197、4盾，弱点剑/短剑/火/冰/雷，每回合2动并用「治疗」为双方回复约800HP）同时出现。开场会封住双方的属性弱点（只剩物理弱点可用），多带物理职业破盾。先击倒可疑人物后神秘男子暴怒：每回合行动3次、盾升至8，但弱点封锁解除；小心其「魔力之刃」，可让神官施加反射/防护。必掉黑手杖（Black Staff）。" },
        { "name": "可疑人物（Shady Figure）", "en": "Shady Figure", "level": "38", "weakness": ["剑", "短剑", "火", "冰", "雷"], "tips": "每回合行动2次并会使用回复魔法，建议优先击倒以免拖长战斗。" }
      ],
      "treasures": [
        { "progressLabel": "SP全体回复梅（Inspiriting Plum Basket）", "item": "SP全体恢复的李子（Inspiriting Plum Basket）", "how": "入口第一支火把以南的小路（红宝箱）" },
        { "progressLabel": "回春果酱（Refreshing Jam）", "item": "HP/SP恢复的果酱（Refreshing Jam）", "how": "过第一座桥后向上绕行，左墙隐藏路（红宝箱）" },
        { "progressLabel": "宏伟头盔（Grand Helm）", "item": "显赫头盔（Grand Helm）", "how": "第二个存档点左侧下坡，右墙隐藏路（紫色宝箱，需泰里翁开锁）" },
        { "progressLabel": "活力石榴（大）（Energizing Pomegranate (M)）", "item": "BP恢复的石榴（大）（Energizing Pomegranate (M)）", "how": "过第二座桥沿北侧窄路（普通宝箱）" },
        { "progressLabel": "还魂橄榄（Olive of Life）", "item": "复活的橄榄（Olive of Life）", "how": "第二座桥对面第十支火把旁的凹处（普通宝箱）" },
        { "progressLabel": "醒神李子（大）（Inspiriting Plum (M)）", "item": "SP恢复的李子（大）（Inspiriting Plum (M)）", "how": "过最后一座桥前，向下坡到下层小路（普通宝箱）" },
        { "progressLabel": "银袋子（Silver-filled Pouch）", "item": "放了银块的皮袋（Silver-filled Pouch）", "how": "最终存档点正下方小坡的短路（红宝箱）" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "信徒I/II弱剑/短剑/斧/光，火焰/暗哨兵Mk.II弱剑/枪/斧/杖，蓬毛蜘蛛弱短剑/斧/杖/雷/光。光属性（欧菲莉亚）在本迷宫与Boss战都很好用。"
    },
    {
      "id": "west_grandport_coast",
      "name": "西格兰波特海道",
      "en": "West Grandport Coast",
      "type": "field",
      "wpos": [1287, 410],
      "level": "45",
      "desc": "从西葛鲁德修亚海道经吊桥与栈桥北上、东通格兰波特的海道，北侧有可选迷宫腐王入江口。",
      "story": ["特蕾莎 第4章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "特大风之精灵石（Wind Soulstone (L)）", "item": "风之精灵石（特大）（Wind Soulstone (L)）", "how": "从葛鲁德修亚方向进入，第一个分岔向左（普通宝箱）" },
        { "item": "20,000叶", "how": "第一个分岔向右，第二个分岔向下（红宝箱）" },
        { "progressLabel": "特大雷之精灵石（Thunder Soulstone (L)）", "item": "雷之精灵石（特大）（Thunder Soulstone (L)）", "how": "告示牌往下走上栈桥，栈桥尽头（普通宝箱）" },
        { "progressLabel": "治愈葡萄串（Healing Grape Bunch）", "item": "HP全体恢复的葡萄（Healing Grape Bunch）", "how": "告示牌旁上桥后向右（红宝箱）" }
      ],
      "npcs": [
        { "progressLabel": "山贼（Brigand）:来自诺雅的信；可偷治愈葡萄（大）×3", "name": "山贼（Brigand）", "item": "来自诺雅的信；可偷HP恢复的葡萄（大）×3", "method": "比试/唆使、偷取/购买", "note": "仅在支线「寇蒂莉亚与诺雅，在那之后」期间出现在过桥处，强度7，弱剑/短剑/斧/风/光；击败后永久消失" },
        { "progressLabel": "当红作家:平原地区阿特拉斯达姆支线「黄金之城」目标", "name": "当红作家", "item": "平原地区阿特拉斯达姆支线「黄金的世外桃源」目标", "method": "引导/诱惑", "note": "该支线的解法之一" }
      ],
      "shops": [],
      "tips": "进入本区第一场战斗固定为两只大翠鸟（Greater Kingfisher）。敌人：海鸟王II（弱枪/斧/弓/雷）、海鸟王III（弱枪/火/雷）、黑钳蟹、死神蟹、巨鲸等，危险度45，比特蕾莎第4章前的道路高出一截。"
    },
    {
      "id": "loch_of_the_lost_king",
      "name": "腐王入江口",
      "en": "Loch of the Lost King",
      "type": "dungeon",
      "wpos": [1276, 398],
      "level": "50",
      "desc": "西格兰波特海道北侧、被淡蓝冷雾笼罩的古老海湾洞窟，最深处的苔藓巨龙守护着宝箱。可选迷宫。",
      "story": [],
      "boss": [
        { "name": "翼蜥重种（Tyrannodrake）", "en": "Tyrannodrake", "level": "50", "weakness": ["斧", "杖", "冰", "风"], "tips": "HP只有约11,156但有10盾，物理攻击为主，会致盲（Blinding Claw）与恐惧（Horrific Claw），并有全体冲击波。一两回合可解决；海茵特可在之后的随机遇敌中（3%）捕获。首次击败后开启后方紫色宝箱。" }
      ],
      "treasures": [
        { "item": "沉默耐性石（Articulate Stone）", "how": "入口存档点左侧斜坡（紫色宝箱，需泰里翁开锁）" },
        { "progressLabel": "SP全体回复梅（Inspiriting Plum Basket）", "item": "SP全体恢复的李子（Inspiriting Plum Basket）", "how": "第二支火把前向右上坡（红宝箱）" },
        { "progressLabel": "特大风之精灵石（Wind Soulstone (L)）", "item": "风之精灵石（特大）（Wind Soulstone (L)）", "how": "存档点右侧绕过石柱，掉头上坡（普通宝箱）" },
        { "item": "30,000叶", "how": "上一宝箱下坡、上桥后沿右侧路（红宝箱）" },
        { "progressLabel": "活力石榴（特大）（Energizing Pomegranate (L)）", "item": "BP恢复的石榴（特大）（Energizing Pomegranate (L)）", "how": "沿路北→西→南→西的尽头（普通宝箱）" },
        { "progressLabel": "还魂橄榄（特大）（Olive of Life (L)）", "item": "复活的橄榄（特大）（Olive of Life (L)）", "how": "向西走到底（普通宝箱）" },
        { "progressLabel": "坚蓝宝石法杖（Sturdy Sapphire Rod）", "item": "大蓝宝石杖（Sturdy Sapphire Rod）", "how": "北上再向东，绕过火把上坡（紫色宝箱，需泰里翁开锁）" },
        { "item": "进化弓·鹰（Improved Bow of the Eagle）", "how": "击败翼蜥重种后，其身后（紫色宝箱，需泰里翁开锁）" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "务必带泰里翁（三个紫色宝箱）。场内有掉大量金钱的土豪幸运猫，是后期刷钱点。敌人：冰/雷精灵、强盗骷髅（弱斧/杖/雷/光）、黏滑蛞蝓（弱短剑/光）、狂暴蘑菇（弱短剑/杖/雷/暗）。有几处暗道其实不通往任何地方，不必浪费时间。"
    },
    {
      "id": "grandport",
      "name": "格兰波特",
      "en": "Grandport",
      "type": "town",
      "wpos": [1355, 394],
      "level": "45",
      "desc": "海岸地区最大的商港，世界各地货物汇集于此，每年由大富豪温德姆举办奥鲁斯特拉最大的拍卖会「商人祭典」。分为镇口、摊贩街、拍卖行（Bazaar）三部分。",
      "story": ["特蕾莎 第4章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "SP全体回复梅（Inspiriting Plum Basket）", "item": "SP全体恢复的李子（Inspiriting Plum Basket）", "how": "酒馆左侧补给品后方（红宝箱）" }
      ],
      "npcs": [
        { "name": "商人（饰品与杂货）", "item": "天使军刀（Angel Saber，约27,200叶）、帝国头盔（约15,300叶）、暴击手镯", "method": "购买/偷取", "note": "" },
        { "progressLabel": "老婆婆（Elderly Woman）:暴风雪护符（Blizzard Amulet）、增强手镯、命中手镯；情报：偷窃诀窍", "name": "老婆婆（Elderly Woman）", "item": "冰冻避邪符（Blizzard Amulet）、增强手镯、命中手镯；情报：偷取诀窍", "method": "购买/偷取、打听/探查", "note": "" },
        { "progressLabel": "武器商人:精金之盾、山岳切肉刀（Hill Cleaver）、破公者（Justice Breaker，约28,050叶）、胜者之枪", "name": "武器商人", "item": "金钢合金盾、山岳切肉刀（Hill Cleaver）、正义破坏者（Justice Breaker，约28,050叶）、胜者之枪", "method": "购买/偷取", "note": "" },
        { "progressLabel": "剑斗用品商人:骑士剑、重刃、勇气之剑（Blade of Bravery，约32,300叶）、巨人之盾", "name": "剑斗用品商人", "item": "骑士剑、重刃、勇气之刃（Blade of Bravery，约32,300叶）、巨人之盾", "method": "购买/偷取", "note": "" },
        { "name": "行商人（Traveling Merchant）", "item": "青金石（Lapis Lazuli，约29,600叶）", "method": "购买/偷取", "note": "镇子左侧；支线「寻找父亲的旅行者克里斯（2）」所需" },
        { "progressLabel": "寇蒂莉亚（Cordelia Ravus）:暗之精灵石(特大)、银袋子；支线「寇蒂莉亚与诺雅，在那之后」", "name": "寇蒂莉亚（Cordelia Ravus）", "item": "暗之精灵石(特大)、放了银块的皮袋；支线「寇蒂莉亚与诺雅，在那之后」", "method": "购买/偷取、对话", "note": "镇口附近楼梯上，完成特蕾莎与泰里翁第4章后出现" },
        { "progressLabel": "神官 / 镇民 / 商人:隐藏道具：钱包、毒性粉末、复苏果酱", "name": "神官 / 镇民 / 商人", "item": "隐藏道具：钱包、毒性粉末、HP/SP/BP恢复的果酱", "method": "打听/探查", "note": "比试镇民（强度7）约8%掉白金头盔，比试神官约8%掉元素长袍，比试另一商人约10%掉魔力之斧" }
      ],
      "shops": [
        "武器防具店：魔导长柄枪32,000、白金枪38,000、魂之长柄枪50,000、海盗长弓35,000、精金之弓43,000、骑士盾19,200、白金背心21,600、狙击手环5,800",
        "武器防具店在打听/探查摊贩街镇民获得「新武器上架」后追加炽天使长枪（Seraphim Spear，物攻+275、速度+126，58,000）与龙之头盔（33,600）",
        "道具店：HP全体恢复的葡萄720、SP恢复的李子（大）900、复活的橄榄（大）3,000等"
      ],
      "tips": "NPC数量为全游戏城镇之最，盗贼/商人在这里能一次性拿到大量终盘武器。镇口东侧是码头，西侧沙滩有小教堂。"
    },
    {
      "id": "grandport_markets",
      "name": "格兰波特 -摊贩街-",
      "en": "Grandport Markets",
      "type": "town",
      "wpos": [1375, 378],
      "level": "45",
      "desc": "格兰波特中心的大型露天市场，北侧是二层的拍卖行（Grandport Bazaar，内有竞技场与特蕾莎第4章展示会舞台），西侧海滩有小教堂。",
      "story": ["特蕾莎 第4章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "空钱包（Empty Coin Pouch）", "item": "空空的钱包（Empty Coin Pouch）", "how": "通往教堂的阶梯顶端（普通宝箱）" },
        { "progressLabel": "银袋子（Silver-filled Pouch）", "item": "放了银块的皮袋（Silver-filled Pouch）", "how": "教堂左侧，沿海滩前进（红宝箱）" },
        { "progressLabel": "睡眠之瓶（Bottle of Sleeping Dust）", "item": "睡眠瓶（Bottle of Sleeping Dust）", "how": "市场码头右侧堆积的货物中（普通宝箱）" },
        { "item": "25,000叶", "how": "拍卖场内后墙、并排两口红箱的左箱。" },
        { "progressLabel": "耀眼的艺术品（Dazzling Artwork，可卖钱）", "item": "目眩神迷的美术品（Dazzling Artwork，可卖钱）", "how": "拍卖场内后墙、并排两口红箱的右箱。" }
      ],
      "npcs": [
        { "progressLabel": "拍卖行门口卫兵（Guard）:守护项链；皇帝之剑（Emperor's Blade，掉落约5%）", "name": "拍卖行门口卫兵（Guard）", "item": "守护项链；皇帝之刃（Emperor's Blade，掉落约5%）", "method": "购买/偷取、比试/唆使", "note": "强度9" },
        { "progressLabel": "管家吉尔（Gill the Butler）:老兵头盔、尖刺背心；无影军刀（Unseen Saber，掉落约5%）", "name": "管家吉尔（Gill the Butler）", "item": "老兵的头盔、犄角背心；无影军刀（Unseen Saber，掉落约5%）", "method": "购买/偷取、比试/唆使", "note": "强度9" },
        { "progressLabel": "温德姆（Aston Wyndham）:名门之铠（High House's Armor，约38,400叶）", "name": "温德姆（Aston Wyndham）", "item": "名家铠甲（High House's Armor，约38,400叶）", "method": "购买/偷取", "note": "诺雅之父" },
        { "name": "诡异的古董商（Creepy Antiquarian）", "item": "索克拉斯之剑（Sword of Sokrath，约30,400叶）", "method": "购买/偷取", "note": "" },
        { "name": "宝石匠（Master Jeweler）", "item": "拜伦的戒指（Byron's Ring，约20,900叶）", "method": "购买/偷取", "note": "雪原地区诺斯利奇拜伦家的传家宝" },
        { "name": "非正规商人（拍卖行入口左侧）", "item": "禁忌之盾（Forbidden Shield，约53,000叶）", "method": "购买", "note": "禁忌之盾据资料不可偷取" },
        { "progressLabel": "长柄武器商人:符文长柄枪（Rune Glaive，物攻+120、属攻+363，约42,250叶）、灾厄长枪（Scourge Lance）、桥枪、元素长柄枪", "name": "长柄武器商人", "item": "符文长柄刀（Rune Glaive，物攻+120、属攻+363，约42,250叶）、灾厄骑枪（Scourge Lance）、桥枪、元素长柄刀枪", "method": "购买/偷取", "note": "" },
        { "progressLabel": "短剑商人:刺客短剑、深红短剑、破灭者（Doombreaker）、魂之短剑", "name": "短剑商人", "item": "刺客匕首、深红短剑、破灭者（Doombreaker）、魂之短剑", "method": "购买/偷取", "note": "" },
        { "progressLabel": "弓商人:灿烂之弓、大师长弓（Master's Longbow）、终极破坏者、猎鹰帽/猎鹰装", "name": "弓商人", "item": "灿烂之弓、大师长弓（Master's Longbow）、终极破坏者、猎鹰帽/猎鹰之服", "method": "购买/偷取", "note": "" },
        { "name": "舞娘服商人", "item": "绿洲帽、空灵舞娘服（Ethereal Dancer Garb，约26,520叶）", "method": "购买/偷取", "note": "" },
        { "name": "海滩边商人（强度8）", "item": "食人魔大斧（Ogre Cleaver，掉落约5%）", "method": "比试/唆使", "note": "" },
        { "progressLabel": "海滩东北的拍卖行客人（强度8）:魔法师之杖（Wizard's Rod，掉落约5%）", "name": "海滩东北的拍卖行客人（强度8）", "item": "术士之杖（Wizard's Rod，掉落约5%）", "method": "比试/唆使", "note": "" },
        { "progressLabel": "镇民（Townsperson）:神射手长弓、迅捷坚果(特大)；情报：新武器上架", "name": "镇民（Townsperson）", "item": "神射手长弓、增强速度的坚果(特大)；情报：新武器上架", "method": "购买/偷取、打听/探查", "note": "打听/探查后格兰波特武器店追加炽天使长枪、龙之头盔" },
        { "progressLabel": "日记伯伯英格（Ing the Diarist）:刺激项链（Stimulating Necklace）；支线「日记伯伯寻找的东西」", "name": "日记伯伯英格（Ing the Diarist）", "item": "精神项链（Stimulating Necklace）；支线「日记伯伯寻找的东西」", "method": "购买/偷取、对话", "note": "特蕾莎第4章后" },
        { "name": "卢·曼（Le Mann） / 港口的盗贼（Wharf Thug）", "item": "支线「冒险家卢·曼（3）」", "method": "比试/唆使", "note": "港口船边；先偷/买卢·曼的物品，完成（3）后他会永久离开" },
        { "name": "来自卡拉戈沙的女子（Woman from Quaragosa）", "item": "支线「异国的香氛」", "method": "对话、引导/诱惑", "note": "西侧海滩小教堂旁" },
        { "name": "好狗狗（Good Dog）", "item": "项链、脏布团", "method": "偷取", "note": "西侧海滩的看门狗，只能偷不能买" },
        { "progressLabel": "各位商人/客人/船长:隐藏道具：生锈的杯子、饱满的钱包、醒神李子（大）、银发饰、回春果酱", "name": "各位商人/客人/船长", "item": "隐藏道具：生锈的杯子、鼓鼓的钱包、SP恢复的李子（大）、银发饰、HP/SP恢复的果酱", "method": "打听/探查", "note": "" }
      ],
      "shops": [
        "摊贩街商人可直接购买HP/SP/BP恢复的果酱（约10,000叶）、HP/SP恢复的果酱（约7,500叶）等高级回复品",
        "大量商人NPC出售终盘武器：重力斧、精金手斧、白金剑、各属性精灵石(大/特大)等"
      ],
      "tips": "拍卖行左侧出口在特蕾莎第4章剧情推进后开放，通往格兰波特地下水道。偷取前先存档；终盘武器偷取成功率较低，有钱时直接用特蕾莎购买（会随机打折）更省事。"
    },
    {
      "id": "grandport_sewers",
      "name": "格兰波特地下水道",
      "en": "Grandport Sewers",
      "type": "dungeon",
      "wpos": [1340, 364],
      "level": "45/46",
      "desc": "拍卖行地下用来运送拍品的地下水道，停泊着大船，深处有被瀑布环绕的白色石柱平台，特蕾莎第4章迷宫。",
      "story": ["特蕾莎 第4章"],
      "boss": [
        { "name": "埃斯梅拉达（Esmeralda）", "en": "Esmeralda", "level": "45", "weakness": ["枪", "斧", "杖", "风", "光"], "tips": "HP约96,450。会封印战斗指令、施加即死倒计时，破盾后解除。第一次破盾恢复后盾4→6，弱点变为剑、弓、火、雷、风；第二次恢复后再变为枪、短剑、冰、风、暗。攻击以物理为主，用商人雇佣兵/护盾提升全队物防或降低其物攻。可偷到、必掉符文短刀（Rune Knife）。" }
      ],
      "treasures": [
        { "progressLabel": "活力石榴（特大）（Energizing Pomegranate (L)）", "item": "BP恢复的石榴（特大）（Energizing Pomegranate (L)）", "how": "第一个分岔向右，下到刚过的桥底下（普通宝箱）" },
        { "progressLabel": "特大雷之精灵石（Thunder Soulstone (L)）", "item": "雷之精灵石（特大）（Thunder Soulstone (L)）", "how": "第三支火把北侧，铁栅栏旁（普通宝箱）" },
        { "item": "帝国头盔（Imperial Helm）", "how": "上一宝箱左墙隐藏路（红宝箱）" },
        { "progressLabel": "军团短剑（Legion Dagger，物攻+263、回避+129）", "item": "万速匕首（Legion Dagger，物攻+263、回避+129）", "how": "入口下阶梯后在阶梯底部向东（第四支火把一路往下再向右）（紫色宝箱，需泰里翁开锁）" },
        { "progressLabel": "特大风之精灵石（Wind Soulstone (L)）", "item": "风之精灵石（特大）（Wind Soulstone (L)）", "how": "第二个存档点往下，走到所有阶梯底（普通宝箱）" },
        { "progressLabel": "力场之盾（Force Shield）", "item": "力之盾（Force Shield）", "how": "后半段（下方入口）下阶梯向左（红宝箱）" },
        { "progressLabel": "特大雷之精灵石（Thunder Soulstone (L)）", "item": "雷之精灵石（特大）（Thunder Soulstone (L)）", "how": "后半段（上方入口）进门后下短阶梯向左（普通宝箱）" },
        { "progressLabel": "回春果酱（Refreshing Jam）", "item": "HP/SP恢复的果酱（Refreshing Jam）", "how": "后半段第二支火把左侧上阶梯，绕到拱门后（红宝箱）" },
        { "progressLabel": "灾厄长枪（Scourge Lance）", "item": "灾厄骑枪（Scourge Lance）", "how": "上一宝箱旁左墙的隐藏斜坡（红宝箱）" },
        { "progressLabel": "龙公主长袍（Robe of the Dragon Princess）", "item": "龙姬之衣（Robe of the Dragon Princess）", "how": "后半段第三支火把下两段阶梯，第三段前穿过右墙（红宝箱）" },
        { "progressLabel": "治愈葡萄（大）（Healing Grape (M)）", "item": "HP恢复的葡萄（大）（Healing Grape (M)）", "how": "通往瀑布的大路前向左上阶梯（普通宝箱）" },
        { "progressLabel": "还魂橄榄（特大）（Olive of Life (L)）", "item": "复活的橄榄（特大）（Olive of Life (L)）", "how": "后半段第四支火把左侧补给品堆中（普通宝箱）" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "前段敌人为黑曜会干部I/II，后段为雷之馆长/守卫/哨兵Mk.II（共通弱风），黏滑蛞蝓弱短剑/光，海葵弱斧/雷/暗。宝箱多集中在隐藏通路，注意墙壁缝隙。"
    }
  ],

  "story": [
    {
      "title": "特蕾莎 第1章：海盗与商人的心得",
      "character": "特蕾莎",
      "location": "rippletide",
      "level": "1",
      "summary": "利布尔泰德的见习商人特蕾莎目睹海盗抢走镇民货物，她向陌生商船的船员买来睡眠草掺进酒里，把酒桶「送」进海盗巢穴麦亚洞窟，趁海盗熟睡夺回货物。被惊醒的海盗头子米克与马克拦路，危急时商船船长现身——他正是改邪归正的大海盗雷欧。雷欧让特蕾莎挑一件船上的货物作谢礼，她选了一本无名旅人的手记，并决定成为旅行商人。",
      "steps": [
        "与渔夫交谈，向饮料商「购买」酒，学会Path Action「购买」",
        "前往骚动处，向渔夫买鱼、向酒商买酒；新来的商船入港，海盗抢走镇民的货物与特蕾莎的酒",
        "按船长建议向他的三名船员购买物品，其中买到睡眠草；回家后再到酒馆买一桶葡萄酒",
        "从镇西出口经通往麦亚洞窟的道路进入麦亚洞窟，把掺了睡眠草的酒交给门口海盗",
        "潜入洞窟深处夺回货物，击败米克与马克，雷欧赶到解围",
        "登上雷欧的船挑选谢礼（无名手记），回家阅读后从镇东出发踏上旅程"
      ],
      "boss": "米克与马克（米克弱：枪、斧、雷、风；马克弱：弓、杖、火、风）",
      "tips": "洞内海盗开局沉睡3回合，可放心攒BP。Boss战两人互相掩护时改用风魔法「商风」打共通弱点；一人倒下后另一人蓄力放「海盗之傲」时注意防御。特蕾莎的「雇佣兵」在低危险度下可直接秒杀。"
    },
    {
      "progressLabel": "阿芬 第2章：天价灵药的真相",
      "title": "亚芬 第2章：天价灵药的真相",
      "character": "亚芬",
      "location": "goldshore",
      "level": "24",
      "summary": "葛鲁德修亚流行热病，亚芬前往道具店旁艾琳家出诊，却发现病人已被名医凡妮莎治好。之后新的「加博拉百日咳」爆发，贵族高价囤购凡妮莎的药，穷人无药可用；亚芬在为艾琳之弟弗林治疗时识破凡妮莎的骗局，并得知需要萤光苔配药，追到东南方的青碧洞窟与凡妮莎对决。",
      "steps": [
        "从高原地区斯托冈德北上，经月隐海道、西葛鲁德修亚海道抵达葛鲁德修亚（途中可顺路解锁绅商伯的祠堂）",
        "前往道具店旁的艾琳家，之后在镇内探索；到贵族街广场旁观凡妮莎，在海滩遇到捡贝壳的艾琳",
        "回到艾琳家，母亲玛琳买不到药，亚芬自行为弗林治疗并发现凡妮莎的阴谋",
        "在城镇与贵族街向带绿色标记的NPC「打听」萤光苔的去向",
        "从镇子东南出口经通往青碧洞窟的道路进入青碧洞窟，击败凡妮莎与佣兵，取得萤光苔",
        "返回葛鲁德修亚治好弗林，下一站是河川地区的圣特布里吉"
      ],
      "boss": "凡妮莎（弱点：枪、斧、火、风、暗）+ 佣兵（弱点：剑、弓、冰、光）",
      "tips": "月隐海道、西葛鲁德修亚海道危险度最高可达34，比本章高约10级，来时注意等级。先击倒会被凡妮莎强化的佣兵，再集中破凡妮莎的盾。"
    },
    {
      "progressLabel": "奥菲莉亚 第3章：被绑架的主教之女",
      "title": "欧菲莉亚 第3章：被绑架的主教之女",
      "character": "欧菲莉亚",
      "location": "goldshore",
      "level": "38",
      "summary": "奉火之旅的第二站，欧菲莉亚在葛鲁德修亚再遇雷欧尼尔商会的马提亚斯。大圣堂的唐纳文主教神色异常，欧菲莉亚引导从圣堂跑出的少年丹尼尔回去，得知主教之女丽莎被绑架，绑匪要求以圣火火种交换。她前往西南的海边洞窟，击败企图夺取火种的神秘男子二人救出丽莎，完成奉火仪式；当晚却被突然出现的莉安娜夺走火种。",
      "steps": [
        "抵达葛鲁德修亚，与马提亚斯交谈后前往贵族街顶端的大圣堂",
        "与唐纳文主教交谈后，寻找从圣堂跑出的少年丹尼尔，对他使用「引导」",
        "把丹尼尔带回主教身边，得知丽莎被绑架、绑匪约在「海边的洞窟」交易",
        "从镇子南出口经通往海边洞窟的道路进入海边洞窟，途中再遇马提亚斯",
        "在洞窟深处击败神秘男子与可疑人物，救出丽莎并返回大圣堂完成仪式",
        "夜宿旅店时莉安娜出现并抢走火种，欧菲莉亚下一站前往平原地区维斯帕米尔"
      ],
      "boss": "神秘男子（弱点：枪、斧、光、暗）+ 可疑人物（弱点：剑、短剑、火、冰、雷）",
      "tips": "开场两人互相封住一半弱点，物理职业更好破盾；可疑人物每回合2动且会回复，宜先击倒。之后神秘男子3动、8盾但弱点全开，注意「魔力之刃」。"
    },
    {
      "title": "特蕾莎 第4章：真正的宝物",
      "character": "特蕾莎",
      "location": "grandport",
      "level": "45",
      "summary": "特蕾莎终于来到商人祭典所在的大商港格兰波特，结识了体弱的富豪千金诺雅。正当她在手记上记录满街奇珍时，黑衣女子埃斯梅拉达抢走了手记。在劲敌阿里的协助下，特蕾莎从拍卖行追入格兰波特地下水道夺回手记，并在展示会上将这本记录旅程的手记作为「真正的宝物」呈献，温德姆父女选中了它。",
      "steps": [
        "经西葛鲁德修亚海道、西格兰波特海道抵达格兰波特，前往拍卖行",
        "在市场广场扶起跌倒的诺雅（温德姆家千金），随后在摊贩街浏览商品",
        "前往拍卖行途中手记被埃斯梅拉达抢走；与阿里重逢，一起在镇中搜寻",
        "在拍卖行发现埃斯梅拉达与黑衣男子，阿里引开男子；从拍卖行左侧开放的出口进入格兰波特地下水道",
        "在水道深处击败埃斯梅拉达夺回手记",
        "回到展示会舞台展示手记，结局后得知手记作者名为格雷厄姆·克罗斯福德"
      ],
      "boss": "埃斯梅拉达（弱点：枪、斧、杖、风、光；破盾恢复后两次变换弱点）",
      "tips": "水道入口附近就有紫色宝箱（万速匕首），没带泰里翁可之后回来。Boss会封印指令与即死倒计时，破盾即可解除；第二阶段弱点变为剑/弓/火/雷/风，第三阶段为枪/短剑/冰/风/暗，「风」三阶段都有效。"
    }
  ],

  "sidequests": [
    {
      "name": "旅行青年",
      "en": "Kit, the Traveler",
      "location": "east_rippletide_coast",
      "trigger": "仅在以特蕾莎为开局主角时，于东利布尔泰德海道遇到旅行青年克里斯（Kit）",
      "steps": ["与克里斯交谈", "交给他一个HP恢复的葡萄（Healing Grape）即可完成"],
      "reward": "1,500叶；与真结局相关的克里斯系列剧情起点",
      "difficulty": "易"
    },
    {
      "name": "难缠的男子",
      "en": "Love Unrequited",
      "location": "rippletide",
      "trigger": "特蕾莎第1章完成后，与武器店门口的玛蒂尔达交谈",
      "steps": [
        "解法①：在酒馆附近找到汤尼，对他使用比试/唆使，必须故意输掉战斗",
        "解法②：在旅店附近对汤尼的母亲使用引导/诱惑，带她到酒馆找汤尼对话"
      ],
      "reward": "1,500叶、增强会心的坚果(大)（Critical Nut (M)）",
      "difficulty": "易"
    },
    {
      "name": "冒险家卢·曼（1）",
      "en": "Le Mann, Explorer Extraordinaire (I)",
      "location": "rippletide",
      "trigger": "特蕾莎第1章完成后，与码头上的卢·曼交谈",
      "steps": ["对存档点右侧（镇子左侧）的旧货商使用购买/偷取，取得「冒险家的装备」", "交给卢·曼"],
      "reward": "1,500叶、增强物攻的坚果（Fortifying Nut）",
      "difficulty": "易"
    },
    {
      "name": "冒险家卢·曼（2）",
      "en": "Le Mann, Explorer Extraordinaire (II)",
      "location": "goldshore",
      "trigger": "完成（1）后，在葛鲁德修亚城镇东侧木桥上与想家的卢·曼交谈",
      "steps": ["前往利布尔泰德，对旅店/镇中央路口附近的哈里斯使用引导/诱惑", "带哈里斯回葛鲁德修亚找卢·曼"],
      "reward": "6,600叶、增强物攻的坚果(大)（Fortifying Nut (M)）",
      "difficulty": "易"
    },
    {
      "name": "冒险家卢·曼（3）",
      "en": "Le Mann, Explorer Extraordinaire (III)",
      "location": "grandport_markets",
      "trigger": "完成（2）后，在格兰波特 -摊贩街-港口船边与卢·曼交谈",
      "steps": ["对卢·曼右侧的港口的盗贼（Wharf Thug，强度7，弱枪/弓/暗）使用比试/唆使并击败他"],
      "reward": "11,000叶、冒险家的帽子（Adventurer's Hat）、增强物攻的坚果(特大)（Fortifying Nut (L)）",
      "difficulty": "中"
    },
    {
      "name": "玛莉公主，在那之后",
      "en": "Princess Mary, Redux",
      "location": "rippletide",
      "trigger": "完成赛拉斯第4章后，在利布尔泰德酒馆西侧与玛莉公主交谈",
      "giver": { "label": "查看玛莉公主的位置", "location": "rippletide", "poi": 22 },
      "steps": [
        { "text": "到北利布尔泰德海道，从插旗斜坡绕向岩石背面，沿 5 号隐藏路进入波隐岩窟（危险度45）。", "location": "north_rippletide_coast", "path": 4 },
        { "text": "从洞口向左走，到左侧分岔后沿 14 号路下到西南侧，找到学者保罗并使用引导或诱惑。", "location": "undertow_cove", "path": 13, "poi": 11 },
        { "text": "带保罗回利布尔泰德北码头，找玛莉公主交任务。", "location": "rippletide", "path": 0 }
      ],
      "sources": [{ "label": "ArrPeeGeeZ · 玛莉公主支线", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side.html" }, { "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }],
      "reward": "9,000叶、绝对零度之杖（Absolute Zero Staff，冰属性伤害提升）",
      "difficulty": "中"
    },
    {
      "name": "被抛弃的男子",
      "en": "Left Behind",
      "location": "goldshore",
      "trigger": "与葛鲁德修亚西南沙滩上的前船员交谈（其船「蓝浪号」沉没、船长下落不明）",
      "steps": ["前往森林地区维克塔霍洛，在酒馆附近找到失忆的男子", "使用引导/诱惑（引导需Lv40左右）带他回葛鲁德修亚与前船员对话"],
      "reward": "4,500叶、元素守护者（Elemental Ward）",
      "difficulty": "中"
    },
    {
      "name": "商人的道路",
      "en": "The Merchant's Path",
      "location": "goldshore_manor_district",
      "trigger": "与贵族街存档点东北上层平台的商会主人交谈（行商屡遭山贼与海盗袭击）",
      "steps": [
        "解法①：对西葛鲁德修亚海道吊桥左侧的熟门熟路的旅行者打听/探查，获得情报「安全的路线」，回来告诉商会主人",
        "解法②：对大圣堂南墙边的贵族德雷文（幕后黑手）使用比试/唆使并击败他（弱杖/雷/光）"
      ],
      "reward": "11,000叶、增强回避的坚果（Slippery Nut）、增强速度的坚果（Light Nut）",
      "difficulty": "易"
    },
    {
      "name": "凶暴的海兽",
      "en": "Scourge of the Seas",
      "location": "goldshore_manor_district",
      "trigger": "与贵族街存档点东侧的菜鸟渔夫交谈（附近海域有海兽，无法出海）",
      "giver": { "label": "查看菜鸟渔夫的位置", "location": "goldshore_manor_district", "poi": 4 },
      "steps": [
        "向菜鸟渔夫购买或偷取「海兽之蛋」，随身带去洞窟。",
        { "text": "从葛鲁德修亚西口进西葛鲁德修亚海道，过第一座吊桥后从中央岔口下坡，过第二座吊桥后沿西岸北行，从洞口进入噬船海穴。", "location": "west_goldshore_coast", "poi": 1 },
        { "text": "沿洞厅 1 号主路绕行，经过最后一个存档点到西北空地触发海兽战。战后由海兽猎人归还海兽之蛋。", "location": "captains_bane", "poi": 12 }
      ],
      "sources": [{ "label": "ArrPeeGeeZ · 凶暴的海兽支线", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side.html" }, { "label": "Hrs-Game · 噬船海穴", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0813.html" }],
      "reward": "7,000叶、海兽之盾（Leviathan Shield，冰属性伤害减半）",
      "difficulty": "难"
    },
    {
      "name": "寻找父亲的旅行者克里斯（2）",
      "en": "In Search of Father (II)",
      "location": "moonstruck_coast",
      "trigger": "完成平原地区的「寻找父亲的旅行者克里斯（1）」后，在月隐海道（从北斯托冈德山道进入）与克里斯交谈",
      "giver": { "label": "查看克里斯的位置", "location": "moonstruck_coast", "poi": 9 },
      "steps": [
        { "text": "到格兰波特，在通往武器防具店的楼梯前找行商人，购买或偷取「青金石」。", "location": "grandport", "poi": 8 },
        { "text": "沿月隐海道 8 号路回剧团所在的东侧空地，将青金石交给克里斯。", "location": "moonstruck_coast", "poi": 9 }
      ],
      "sources": [{ "label": "ArrPeeGeeZ · 寻找父亲的旅行者（2）", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side.html" }],
      "reward": "9,000叶；真结局相关剧情推进",
      "difficulty": "中"
    },
    {
      "name": "异国的香氛",
      "en": "An Exotic Aroma",
      "location": "grandport_markets",
      "trigger": "与摊贩街西侧海滩小教堂旁、来自卡拉戈沙的女子交谈（思念家乡的四轴花香）",
      "steps": [
        "解法①：前往沙漠地区桑谢德，对左侧的魁伟的行商人使用购买/偷取取得「四轴花」（需普里姆萝洁第1章完成后出现），交给女子",
        "解法②：对女子使用引导/诱惑，带到利布尔泰德码头北端的商队成员处（需特蕾莎第1章完成）"
      ],
      "reward": "11,000叶、HP/SP/BP恢复的果酱（Revitalizing Jam）",
      "difficulty": "易"
    },
    {
      "name": "日记伯伯寻找的东西",
      "en": "The Diarist's Desire",
      "location": "grandport_markets",
      "trigger": "完成特蕾莎第4章后，与摊贩街北侧的日记伯伯英格交谈",
      "steps": [
        "断崖地区柏达弗尔：对旅店北侧骄傲的收藏家购买/偷取「想写在日记上的逸品」",
        "沙漠地区威尔斯宾克：对西南侧满足的商人购买/偷取「想写在日记上的绝品」",
        "森林地区达斯克瓦罗：对武器店外窃笑的居民购买/偷取「想写在日记上的名品」",
        "把三件物品交给英格"
      ],
      "reward": "6,500叶、引诱缎带（Alluring Ribbon）",
      "difficulty": "中"
    },
    {
      "name": "寇蒂莉亚与诺雅，在那之后",
      "en": "Keeping Up with the Wyndhams",
      "location": "grandport",
      "trigger": "完成特蕾莎与泰里翁第4章后，与格兰波特镇口附近楼梯上的寇蒂莉亚交谈（笔友诺雅久未回信）",
      "steps": [
        "前往西格兰波特海道，过桥找到山贼（强度7，弱剑/短剑/斧/风/光；可先偷3个HP恢复的葡萄（大））",
        "比试/唆使击败山贼，获得「来自诺雅的信」",
        "回到格兰波特交给寇蒂莉亚"
      ],
      "reward": "12,000叶、加护的饰章（Blessed Blazon，物防/属防+100）",
      "difficulty": "中"
    }
  ],

  "items": [
    { "progressLabel": "历战长枪", "name": "历战之枪", "en": "Battle-tested Spear", "type": "武器", "location": "rippletide", "how": "完成特蕾莎、泰里翁第4章及「米克与马克洗心革面」后，向码头船长雷欧购买（约84,000叶）或偷取；也可比试被守护房内的老婆婆，约2%掉落", "effect": "物攻+390、暴击+148，极低几率致盲" },
    { "name": "历战短剑", "en": "Battle-tested Dagger", "type": "武器", "location": "undertow_cove", "how": "完成亚芬第4章后，向波隐岩窟深处的凡妮莎购买（约86,400叶）或偷取", "effect": "物攻+380、回避+140，极低几率降低目标命中" },
    { "progressLabel": "符文长柄枪", "name": "符文长柄刀", "en": "Rune Glaive", "type": "武器", "location": "grandport_markets", "how": "向摊贩街长柄武器商人购买（约42,250叶）/偷取；或比试利布尔泰德的船长雷欧约5%掉落", "effect": "物攻+120、属攻+363、回避+48" },
    { "progressLabel": "炽天使之枪", "name": "炽天使长枪", "en": "Seraphim Spear", "type": "武器", "location": "grandport", "how": "对摊贩街镇民打听/探查获得「新武器上架」后，格兰波特武器店58,000叶购买", "effect": "物攻+275、速度+126，攻击有几率混乱" },
    { "name": "禁忌之弓", "en": "Forbidden Bow", "type": "武器", "location": "goldshore", "how": "向葛鲁德修亚城镇的老婆婆购买（约71,300叶）", "effect": "物攻+282、属攻+121，副作用：遇敌率上升" },
    { "progressLabel": "魔法师之杖", "name": "术士之杖", "en": "Wizard's Rod", "type": "武器", "location": "goldshore_manor_district", "how": "向大圣堂门口的贵族女子购买（约61,750叶）或偷取；也可比试格兰波特 -摊贩街-的拍卖行客人约5%掉落", "effect": "高属攻法杖，中后期法师主力" },
    { "name": "绝对零度之杖", "en": "Absolute Zero Staff", "type": "武器", "location": "rippletide", "how": "支线「玛莉公主，在那之后」奖励", "effect": "物攻+132、属攻+293，冰属性伤害+30%" },
    { "progressLabel": "破公者", "name": "正义破坏者", "en": "Justice Breaker", "type": "武器", "location": "undertow_cove", "how": "波隐岩窟紫色宝箱（需泰里翁）；格兰波特镇上武器商人也可购买（约28,050叶）/偷取", "effect": "短剑，物攻+166、速度+98" },
    { "progressLabel": "刺矛", "name": "刺猬长枪", "en": "Hedgehog Spear", "type": "武器", "location": "captains_bane", "how": "噬船海穴最后存档点以南的紫色宝箱（需泰里翁）", "effect": "枪" },
    { "name": "进化弓·鹰", "en": "Improved Bow of the Eagle", "type": "武器", "location": "loch_of_the_lost_king", "how": "腐王入江口击败翼蜥重种后开启紫色宝箱（需泰里翁）", "effect": "物攻+276、属攻+204" },
    { "progressLabel": "坚蓝宝石法杖", "name": "大蓝宝石杖", "en": "Sturdy Sapphire Rod", "type": "武器", "location": "loch_of_the_lost_king", "how": "腐王入江口紫色宝箱（需泰里翁）", "effect": "杖" },
    { "progressLabel": "军团短剑", "name": "万速匕首", "en": "Legion Dagger", "type": "武器", "location": "grandport_sewers", "how": "格兰波特地下水道入口附近紫色宝箱（需泰里翁，特蕾莎第4章开放）", "effect": "物攻+263、回避+129" },
    { "progressLabel": "灾厄长枪", "name": "灾厄骑枪", "en": "Scourge Lance", "type": "武器", "location": "grandport_sewers", "how": "地下水道后半段隐藏斜坡的红宝箱；也可向摊贩街长柄武器商人购买/偷取", "effect": "枪" },
    { "progressLabel": "符文短剑", "name": "符文短刀", "en": "Rune Knife", "type": "武器", "location": "grandport_sewers", "how": "特蕾莎第4章Boss埃斯梅拉达可偷、击败必掉", "effect": "物攻+128、属攻+242" },
    { "progressLabel": "黑色之杖", "name": "黑手杖", "en": "Black Staff", "type": "武器", "location": "seaside_grotto", "how": "欧菲莉亚第3章Boss神秘男子必掉", "effect": "杖" },
    { "name": "索克拉斯之剑", "en": "Sword of Sokrath", "type": "武器", "location": "grandport_markets", "how": "向诡异的古董商购买（约30,400叶）或偷取", "effect": "剑" },
    { "progressLabel": "三位一体之剑", "name": "三位一体剑", "en": "Trinity Sword", "type": "武器", "location": "rippletide", "how": "欧尔贝克第4章后向海盗克星维克托里诺购买（约41,400叶）/偷取", "effect": "剑" },
    { "name": "重弓", "en": "Heavy Bow", "type": "武器", "location": "rippletide", "how": "特蕾莎第1章后向汤尼购买（约11,400叶）/偷取；比试葛鲁德修亚老婆婆约10%掉落", "effect": "前中期好用的弓" },
    { "name": "龙之背心", "en": "Dragon's Vest", "type": "防具", "location": "goldshore", "how": "向葛鲁德修亚城镇的老人购买（约41,040叶）或偷取", "effect": "第2章阶段即可入手的高防御轻甲" },
    { "progressLabel": "名门之铠", "name": "名家铠甲", "en": "High House's Armor", "type": "防具", "location": "grandport_markets", "how": "向温德姆购买（约38,400叶）或偷取", "effect": "重甲" },
    { "progressLabel": "龙公主长袍", "name": "龙姬之衣", "en": "Robe of the Dragon Princess", "type": "防具", "location": "grandport_sewers", "how": "地下水道后半段红宝箱", "effect": "长袍" },
    { "progressLabel": "宏伟头盔", "name": "显赫头盔", "en": "Grand Helm", "type": "防具", "location": "seaside_grotto", "how": "海边洞窟紫色宝箱（需泰里翁）；比试贵族街圣火骑士约8%掉落", "effect": "头盔" },
    { "progressLabel": "尖刺铠甲 / 猎鹰装", "name": "犄角盔甲 / 猎鹰之服", "en": "Spiked Armor / Falcon Garb", "type": "防具", "location": "caves_of_azure", "how": "青碧洞窟两个紫色宝箱（需泰里翁）", "effect": "第2章阶段的强力身体防具" },
    { "name": "海兽之盾", "en": "Leviathan Shield", "type": "防具", "location": "goldshore_manor_district", "how": "支线「凶暴的海兽」奖励", "effect": "冰属性伤害减半" },
    { "name": "禁忌之盾", "en": "Forbidden Shield", "type": "防具", "location": "grandport_markets", "how": "向拍卖行入口左侧的非正规商人购买（约53,000叶）", "effect": "盾（带诅咒类副作用）" },
    { "name": "冒险家的帽子", "en": "Adventurer's Hat", "type": "防具", "location": "grandport_markets", "how": "支线「冒险家卢·曼（3）」奖励", "effect": "头部防具" },
    { "progressLabel": "野兽围巾 / 龙之围巾", "name": "兽之领巾 / 龙之围巾", "en": "Beastly Scarf / Dragon's Scarf", "type": "饰品", "location": "rippletide", "how": "特蕾莎第1章后分别向父亲奥尔尼奥、母亲玛莉娜购买（各约16,500叶）", "effect": "前期强力饰品" },
    { "name": "加护的饰章", "en": "Blessed Blazon", "type": "饰品", "location": "grandport", "how": "支线「寇蒂莉亚与诺雅，在那之后」奖励", "effect": "物防+100、属防+100，最强防御饰品之一" },
    { "name": "拜伦的戒指", "en": "Byron's Ring", "type": "饰品", "location": "grandport_markets", "how": "向宝石匠购买（约20,900叶）或偷取", "effect": "饰品" },
    { "name": "引诱缎带", "en": "Alluring Ribbon", "type": "饰品", "location": "grandport_markets", "how": "支线「日记伯伯寻找的东西」奖励", "effect": "饰品" },
    { "name": "元素守护者", "en": "Elemental Ward", "type": "饰品", "location": "goldshore", "how": "支线「被抛弃的男子」奖励", "effect": "饰品" },
    { "name": "海兽之蛋", "en": "Leviathan Egg", "type": "道具", "location": "goldshore_manor_district", "how": "向菜鸟渔夫购买（约3,895叶）或偷取", "effect": "支线「凶暴的海兽」必需，持有时海兽才会出现" },
    { "name": "青金石", "en": "Lapis Lazuli", "type": "道具", "location": "grandport", "how": "向格兰波特镇子左侧的行商人购买（约29,600叶）或偷取", "effect": "支线「寻找父亲的旅行者克里斯（2）」所需" },
    { "progressLabel": "欧亚威尔磨刀石", "name": "欧亚威尔产磨刀石", "en": "Orewell Whetstone", "type": "道具", "location": "goldshore_manor_district", "how": "向石材商购买（约11,400叶）或偷取", "effect": "断崖地区支线「矿工的烦恼」所需" },
    { "name": "比非尔根的祝福（商人副职业）", "en": "Merchant (Secondary Job)", "type": "职业证", "location": "shrine_of_the_trader", "how": "调查绅商伯的祠堂祭坛", "effect": "可将商人设为副职业" }
  ],

  "jobs": [
    { "name": "商人", "en": "Merchant", "location": "shrine_of_the_trader", "how": "从高原地区斯托冈德北上进入月隐海道，在西端海岸乱石间找到隐蔽入口，进入绅商伯的祠堂调查祭坛（无需战斗），获得比非尔根的祝福即可解锁副职业商人" }
  ],

  "tips": [
    "海岸地区分成三段互不直接相连：利布尔泰德一带（北通平原地区阿特拉斯达姆、南通高原地区鹅卵石村）、葛鲁德修亚一带（只能从高原地区斯托冈德北上经月隐海道进入）、格兰波特（从西葛鲁德修亚海道北上）。",
    "利布尔泰德一带的道路与麦亚洞窟危险度为1/4/7/11，会随已完成第1章的人数提高；月隐海道与西葛鲁德修亚海道为23/26/31/34。",
    "波隐岩窟（45）就在新手区北利布尔泰德海道，入口藏在东北角小山丘背后；中期可来拿紫色宝箱「正义破坏者」、20,000叶等，有幸运猫（EXP），后期也是练级刷钱点。",
    "噬船海穴（35）出现幸运猫（EXP）与绅士幸运猫（JP），腐王入江口（50）出现土豪幸运猫，分别适合刷经验/JP与金钱。",
    "紫色宝箱一览：波隐岩窟（正义破坏者）、月隐海道（沉默耐性石）、噬船海穴（刺矛）、青碧洞窟（猎鹰之服、犄角盔甲）、海边洞窟（显赫头盔）、格兰波特地下水道（万速匕首）、腐王入江口（沉默耐性石、大蓝宝石杖、进化弓·鹰），均需泰里翁同行。",
    "葛鲁德修亚的龙之背心、禁忌之弓，贵族街的术士之杖在第2章就能买/偷到，能大幅提升战力；禁忌之弓会提高遇敌率。",
    "格兰波特（含摊贩街与拍卖行）是全游戏NPC最多的城镇，终盘武器防具集中，带特蕾莎购买时还可能随机打折；偷取前记得存档。",
    "真结局相关：以特蕾莎开局时东利布尔泰德海道的「旅行青年」，以及月隐海道的「寻找父亲的旅行者克里斯（2）」都是克里斯（Kit）系列支线的一环。"
  ],

  "roads": [
    ["rippletide", "path_to_caves_of_maiya"],
    ["path_to_caves_of_maiya", "caves_of_maiya"],
    ["rippletide", "east_rippletide_coast"],
    ["east_rippletide_coast", "north_rippletide_coast"],
    ["north_rippletide_coast", "undertow_cove"],
    ["moonstruck_coast", "shrine_of_the_trader"],
    ["moonstruck_coast", "west_goldshore_coast"],
    ["west_goldshore_coast", "captains_bane"],
    ["west_goldshore_coast", "goldshore"],
    ["goldshore", "goldshore_manor_district"],
    ["goldshore", "road_to_caves_of_azure"],
    ["road_to_caves_of_azure", "caves_of_azure"],
    ["goldshore", "road_to_seaside_grotto"],
    ["road_to_seaside_grotto", "seaside_grotto"],
    ["west_goldshore_coast", "west_grandport_coast"],
    ["west_grandport_coast", "loch_of_the_lost_king"],
    ["west_grandport_coast", "grandport"],
    ["grandport", "grandport_markets"],
    ["grandport_markets", "grandport_sewers"]
  ],
  "links": [
    { "from": "north_rippletide_coast", "region": "flatlands", "to": "east_atlasdam_flats" },
    { "from": "east_rippletide_coast", "region": "highlands", "to": "north_cobbleston_gap" },
    { "from": "moonstruck_coast", "region": "highlands", "to": "north_stonegard_pass" }
  ]
});
