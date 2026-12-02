OT2.addRegion({
  "id": "riverlands",
  "name": "利维兰多地区",
  "en": "Riverlands",
  "alias": "河川地区",
  "continent": "west",
  "levelRange": "1-50",
  "starter": "亚芬（药师）",
  "intro": "奥鲁斯特拉西南部河流纵横、森林与草地相间的温润地区，北邻断崖地区、东邻沙漠地区。东北部的小村库利亚布鲁克是药师亚芬的故乡；中部的圣特布里吉以横跨大河的石桥和圣火教大圣堂闻名；最西端的利维福德被佣兵出身的领主维尔纳以恐怖统治。十年前本地曾爆发大瘟疫，信仰圣火教的风气仅次于雪原地区。",
  "highlights": [
    "东圣特布里吉川道的灵药公祠堂：调查神像即可获得副职业「药师」",
    "北利维福德川道西南的豪武匠祠堂：击败豪武匠温希德获得隐藏职业「武艺家」",
    "圣特布里吉大圣堂：可买/偷禁忌之杖（慈祥的神官）、弓圣的大弓，欧菲莉亚第4章后巴尔特罗主教出售历战之杖",
    "利维福德的守卫、塞万提斯、下层老婆婆等人身上有透明军刀、符文手斧、巨人棍棒等终盘装备",
    "支线「哈洛德，在那之后」奖励顶级法剑「哈洛德之剑」；寻亲三部曲最终奖励名家铠甲",
    "贵族的藏身处遗迹（危险度50）有巨人Boss与禁忌之剑、力之盾等宝箱"
  ],

  "locations": [
    {
      "id": "clearbrook",
      "name": "库利亚布鲁克",
      "en": "Clearbrook",
      "type": "town",
      "wpos": [597, 492],
      "level": "1",
      "desc": "河川地区东北部被小河一分为二的宁静农村，亚芬与好友杰夫的故乡，亚芬第1章起点。",
      "story": ["亚芬 第1章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "治愈葡萄", "item": "HP恢复的葡萄", "how": "从村街到亚芬家南侧的小码头，绕到儿童旁的树后。" },
        { "item": "铁斧（Iron Axe）", "how": "杰夫屋内的红箱，杰夫守门时需挑战或唆使（强度4）。" },
        { "progressLabel": "貌似金矿石（Dubious Gold Ore）", "item": "貌似金矿石的东西（Dubious Gold Ore）", "how": "经墓地后走东岸路，在通往里欧洞窟的道路出口前的台阶旁开紫箱，需盗贼。" },
        { "item": "橄榄花（Olive Bloom）", "how": "隐藏道具：对梅莉儿打听/探查；必须在支线「孤儿梅莉儿（1）」完成前获取，否则永久错过" },
        { "progressLabel": "银斧（Silver Axe）", "item": "银制斧（Silver Axe）", "how": "隐藏道具：对孙女打听/探查（情报Lv10）" },
        { "progressLabel": "增强元素防御的坚果（Resistant Nut）", "item": "增强属防的坚果（Resistant Nut）", "how": "隐藏道具：对盖尔塔斯打听/探查" }
      ],
      "npcs": [
        { "name": "老婆婆（Elderly Woman）", "item": "历战之杖（Battle-tested Staff）", "method": "挑战", "note": "全村最强的隐藏强者：强度10、HP约3.8万，挑战需Lv60（基础成功率5%）。唆使/挑战胜利约2%掉落历战之杖，掉率极低" },
        { "progressLabel": "常客（Regular Patron）:元素轻铠（Elemental Light Armor）", "name": "常客（Regular Patron）", "item": "元素轻甲（Elemental Light Armor）", "method": "探听", "note": "打听/探查得情报「更多商品上架」后，杂货店追加元素轻甲（16,800叶，速度+72）" },
        { "progressLabel": "厨师玛格:酱汁大虾（Saucy Prawns）", "name": "厨师玛格", "item": "小虾酱（Saucy Prawns）", "method": "偷取/购买", "note": "约95叶，支线「消失的鱼」所需；亚芬第1章通关后出现" },
        { "progressLabel": "梅莉尔之母:守护耳环（Protective Earring）", "name": "梅莉儿之母", "item": "守护耳环（Protective Earring）", "method": "偷取/购买", "note": "约342叶，序盘饰品" },
        { "progressLabel": "泽夫:泽夫的信（Letter from Zeph）", "name": "杰夫", "item": "杰夫的信（Letter from Zeph）", "method": "偷取/购买", "note": "亚芬第4章通关后才持有，支线「药师杰夫，在那之后（1）」所需" },
        { "name": "盖尔塔斯（Gertas）", "item": "战斧（Battle Axe）", "method": "偷取/购买", "note": "约1,900叶，序盘斧" },
        { "name": "孙女（Granddaughter）", "item": "银发饰（Silver Hairpiece）", "method": "偷取/购买", "note": "约855叶" }
      ],
      "shops": ["杂货店：奥术短剑、奥术斧、劈刀（8,000叶）、鸢形盾、头巾、青铜背心；打听常客后追加元素轻甲（16,800叶）", "旅店/酒馆；恢复名声需2,000叶"],
      "tips": "亚芬第1章通关后村中才出现梅莉儿、厨师玛格、钓鱼人等支线委托人。村东墓地旁是梅莉儿支线起点。"
    },
    {
      "id": "west_clearbrook_traverse",
      "name": "西库利亚布鲁克川道",
      "en": "West Clearbrook Traverse",
      "type": "field",
      "wpos": [568, 503],
      "level": "1-11",
      "desc": "库利亚布鲁克西南的河边道路，北上经南柏达弗尔小径通往断崖地区，东接南库利亚布鲁克川道。",
      "story": ["亚芬 第1章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "杂物（Odds and Ends）", "item": "装了破烂儿的小袋子（Odds and Ends）", "how": "从南柏达弗尔崖道进图后往南，北桥西端转入河岸短坡。" },
        { "progressLabel": "还魂橄榄", "item": "复活的橄榄", "how": "从存档点向南过桥，再沿短坡绕到桥的南侧。" },
        { "progressLabel": "治愈葡萄", "item": "HP恢复的葡萄", "how": "从村口走向南的河岸路线，过西南短桥后沿外侧向左。" },
        { "progressLabel": "巨蛋（Giant Egg）", "item": "巨大的蛋（Giant Egg）", "how": "对北桥西端短枝上的亲切的农妇打听或探查，再过存档点南桥，往西到鱼贩另一侧岸边拾取巨大的蛋。" }
      ],
      "npcs": [
        { "progressLabel": "鱼贩（Fishmonger）:坚固之盾（Sturdy Shield）", "name": "鱼贩（Fishmonger）", "item": "大盾（Sturdy Shield）", "method": "偷取/购买", "note": "约855叶；也是支线「消失的鱼」的挑战目标（存档点南侧河边）" },
        { "progressLabel": "亲切的农妇:启迪耳环（Enlightening Earring）", "name": "亲切的农妇", "item": "察知耳环（Enlightening Earring）", "method": "偷取/购买", "note": "约266叶" }
      ],
      "shops": [],
      "tips": "危险度随已加入的同伴数在1/4/7/11间变化。"
    },
    {
      "id": "south_clearbrook_traverse",
      "name": "南库利亚布鲁克川道",
      "en": "South Clearbrook Traverse",
      "type": "field",
      "wpos": [622, 548],
      "level": "1-11",
      "desc": "连接西库利亚布鲁克川道、东圣特布里吉川道与沙漠地区南桑谢德沙地的交通枢纽。",
      "story": [],
      "boss": [],
      "treasures": [
        { "progressLabel": "治愈葡萄", "item": "HP恢复的葡萄", "how": "下方长岸道有一条向南的短坡，绕进河湾到葡萄箱。" },
        { "progressLabel": "舒缓种子（Soothing Seed）", "item": "药的素材（Soothing Seed）", "how": "从东圣特布里吉川道进图，在西侧桥头附近沿短坡转南。" },
        { "item": "500叶", "how": "从上方长岸道向南过东桥，到存档点一侧后向左沿岸取红箱。" },
        { "progressLabel": "还魂橄榄", "item": "复活的橄榄", "how": "从西库利亚布鲁克川道进图后向右，下北岸路旁的短坡。" }
      ],
      "npcs": [
        { "progressLabel": "迷路的爷爷:支线「甜蜜的重逢」委托人", "name": "迷路的爷爷", "item": "支线「与孙子重逢」委托人", "method": "引导", "note": "亚芬第1章后出现在南侧道路桥东；引导/诱惑需Lv15（基础35%）" }
      ],
      "shops": [],
      "tips": "东北角岔路通往可选迷宫「双子瀑布」（危险度20），前期勿贸然深入。"
    },
    {
      "id": "path_of_rhiyo",
      "name": "通往里欧洞窟的道路",
      "en": "Path of Rhiyo",
      "type": "field",
      "wpos": [622, 497],
      "level": "1-11",
      "desc": "从库利亚布鲁克东侧通往里欧洞窟的小路。",
      "story": ["亚芬 第1章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "治愈葡萄", "item": "HP恢复的葡萄", "how": "从库利亚布鲁克进图，沿溪边向东后往两树之间的斜坡转入短岔空地。" },
        { "progressLabel": "舒缓粉（Soothing Dust）", "item": "药的素材（扩散）（Soothing Dust）", "how": "两座桥之间的小岛上。到岛东桥头后先向南进空地取箱，再回头过桥。" },
        { "progressLabel": "李子精华（Essence of Plum）", "item": "李子树液（Essence of Plum）", "how": "站在洞口前存档点往西，绕到岩石背后，从隐藏路取箱。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": ""
    },
    {
      "id": "cave_of_rhiyo",
      "name": "里欧洞窟",
      "en": "Cave of Rhiyo",
      "type": "dungeon",
      "wpos": [640, 486],
      "level": "1-11",
      "desc": "盛开水晶花（Waterbloom）、毒蛇横行的浅水洞窟，亚芬第1章迷宫。",
      "story": ["亚芬 第1章"],
      "boss": [
        { "name": "巨蛇", "en": "Blotted Viper", "level": "1-11（随同伴数变化）", "weakness": ["短剑", "斧", "杖", "冰", "暗"], "tips": "亚芬单人时独自出现（HP约2000）；护盾随人数为4/6/7/8。2人以上会带2条斑纹蛇（弱点剑/短剑/弓/杖/冰）。会用毒息全体中毒，蓄力后连放缠绕（昏厥）、横扫、大咬。亚芬用斧+冰柱破防，备好解毒药草，破防时集中BP输出。必掉毒粉瓶。" }
      ],
      "treasures": [
        { "progressLabel": "毁灭种子（Ruinous Seed）", "item": "超含毒的素材（Ruinous Seed）", "how": "进里欧洞窟后走左侧岔道，沿西壁到最外侧的小凹处。" },
        { "item": "500叶", "how": "第一段阶梯下方走南向坡，箱子在低处岩角。" },
        { "progressLabel": "伤害粉（Injurious Dust）", "item": "含毒的素材（扩散）（Injurious Dust）", "how": "上两段阶梯后，火把旁进岩缝回绕到西侧。" },
        { "progressLabel": "舒缓粉", "item": "药的素材（扩散）", "how": "走第一座桥北侧的上坡，到靠洞壁的小平台。" },
        { "progressLabel": "醒神李子", "item": "SP恢复的李子", "how": "过桥后从第一段台阶往下，沿低路绕到水边开木箱。" },
        { "progressLabel": "活力坚果（Invigorating Nut）", "item": "增强SP的坚果（Invigorating Nut）", "how": "临近行商的最后一个分岔取南向坡，瀑布旁低处有红箱。" },
        { "item": "青铜背心", "how": "由行商右侧拱门进入隐藏通道，在东壁短枝开红箱。" },
        { "progressLabel": "净化粉（Purifying Dust）", "item": "秘药的素材（扩散）（Purifying Dust）", "how": "Boss 前存档点的左侧短路上，沿洞壁几步就能看见。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "随机遇敌JP在第一环迷宫中最高，适合前期刷JP。"
    },
    {
      "id": "twin_falls",
      "name": "双子瀑布",
      "en": "Twin Falls",
      "type": "dungeon",
      "wpos": [682, 515],
      "level": "20",
      "desc": "南库利亚布鲁克川道东北角的隐秘瀑布洞窟，可选迷宫。",
      "story": [],
      "boss": [
        { "name": "帝王蛙", "en": "Monarch", "level": "约20", "weakness": ["枪", "弓", "暗"], "tips": "迷宫深处的强敌，HP约9000、护盾10。护盾多，用海茵特骤雨箭/枪类多段技削盾，暗属性（舞娘）辅助；击败后才能拿到最深处2个宝箱。" }
      ],
      "treasures": [
        { "progressLabel": "治愈葡萄（大）", "item": "HP恢复的葡萄（大）", "how": "从首个存档点向北绕到西侧长回路，再沿左墙的隐藏短路取箱。" },
        { "progressLabel": "醒神李子（大）", "item": "SP恢复的李子（大）", "how": "Boss 空地东南侧下坡的小凸台。" },
        { "progressLabel": "念力法杖（Psychic Staff）", "item": "理力之杖（Psychic Staff）", "how": "首个存档点往右，到岔口仍取右侧低路，走到最远端。需盗贼开锁。" },
        { "progressLabel": "醒神李子", "item": "SP恢复的李子", "how": "首个存档点以北，中段岔路左边的钟乳石旁。" },
        { "progressLabel": "还魂橄榄（大）", "item": "复活的橄榄（大）", "how": "Boss 区西南侧的长绕路，走到左缘靠近瀑布的支路。" },
        { "progressLabel": "活力石榴（大）", "item": "BP恢复的石榴（大）", "how": "存档点向北到中央岔口，转右再取低路。" },
        { "progressLabel": "回春果酱", "item": "HP/SP恢复的果酱", "how": "进入帝王蛙所在空地，在里面北侧打开红箱。" },
        { "item": "5000叶", "how": "经过帝王蛙空地，沿右墙找到短隐路，绕到底开红箱。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "危险度20，建议第2章阶段再来。击败Boss后帝王蛙仍会以3%概率作为随机敌人出现，叶子奖励丰厚。"
    },
    {
      "id": "saintsbridge",
      "name": "圣特布里吉",
      "en": "Saintsbridge",
      "type": "town",
      "wpos": [500, 558],
      "level": "21-32",
      "desc": "大河穿城而过的富庶大城，分为平民居住的下游区、富人居住的上游区和圣火教大圣堂；欧菲莉亚第2章、亚芬第3章舞台。",
      "story": ["欧菲莉亚 第2章", "亚芬 第3章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "醒神李子（大）", "item": "SP恢复的李子（大）", "how": "下游入口附近，杂货店旁边的屋子。" },
        { "progressLabel": "活力石榴（大）", "item": "BP恢复的石榴（大）", "how": "下游北侧木屋右手外面，走去上游桥前可顺路取。" },
        { "progressLabel": "睡眠粉瓶（Bottle of Sleeping Dust）", "item": "睡眠瓶（Bottle of Sleeping Dust）", "how": "上游广场南侧的灌木旁。" },
        { "progressLabel": "沉甸甸的钱袋（Heavy Coin Pouch）", "item": "鼓鼓的钱包（Heavy Coin Pouch）", "how": "在上游酒馆北边的较大房屋里。" },
        { "progressLabel": "还魂橄榄", "item": "复活的橄榄", "how": "进大圣堂后在左侧列柱之间。" },
        { "progressLabel": "恐惧治疗药草（Herb of Valor）", "item": "恐怖治疗药草（Herb of Valor）", "how": "进大圣堂后在右侧列柱之间。" },
        { "progressLabel": "回春果酱", "item": "HP/SP恢复的果酱", "how": "隐藏道具：对昔日佣兵打听/探查（梅莉儿支线（一）完成后出现）" },
        { "item": "3000叶", "how": "对圣堂外的圣火骑士阿尔丹特打听/探查，然后在上游酒馆门外拾取。" }
      ],
      "npcs": [
        { "name": "慈祥的神官（大圣堂）", "item": "禁忌之杖（Forbidden Staff）", "method": "偷取/购买", "note": "约74,250叶，属攻极高的终盘法杖，第2章就能看到，是本区最值得的目标之一" },
        { "progressLabel": "巴尔特罗主教（大圣堂）:奇迹之杖（Staff of Wonders）／历战之杖（Battle-tested Staff）", "name": "巴尔特罗主教（大圣堂）", "item": "奇迹手杖（Staff of Wonders）／历战之杖（Battle-tested Staff）", "method": "偷取/购买", "note": "奇迹手杖约12,800叶，欧菲莉亚第2章通关后主教会离开直到第4章通关，宜先拿；历战之杖约90,000叶，需欧菲莉亚第4章通关" },
        { "progressLabel": "町人（大圣堂西北）:神圣长弓（Holy Longbow）、必中项链（Unerring Necklace）", "name": "町人（大圣堂西北）", "item": "弓圣的大弓（Holy Longbow）、必中项链（Unerring Necklace）", "method": "偷取/购买", "note": "弓圣的大弓约52,250叶、狙击项链约15,200叶" },
        { "progressLabel": "神官（大圣堂入口）:醒神李子篮", "name": "神官（大圣堂入口）", "item": "SP全体恢复的李子", "method": "购买", "note": "每个约2,052叶，不可偷；打听可得「引导轻松」情报" },
        { "progressLabel": "老人（下游区西侧）:桥之枪（Bridge Lance）、塔盾（Tower Shield）", "name": "老人（下游区西侧）", "item": "大桥骑枪（Bridge Lance）、塔盾（Tower Shield）", "method": "偷取/购买", "note": "约22,800／13,680叶；打听得「挑战轻松」情报" },
        { "name": "昔日佣兵", "item": "狙击军刀（Snipe Saber）", "method": "偷取/购买", "note": "约22,800叶；也是梅莉儿支线（二）的挑战对象" },
        { "name": "温顺的老奶奶（上游区）", "item": "彩虹长袍（Rainbow Robe）、元素帽", "method": "偷取/购买", "note": "彩虹长袍约17,100叶" },
        { "name": "町人（上游区）", "item": "武具店追加商品", "method": "探听", "note": "打听/探查（Lv35，30%）得「新武器上架」，武具店追加元素手斧（38,000叶）、HP/SP强化手镯" },
        { "progressLabel": "德里尔（上游区）:冰之护符（Ice Amulet）", "name": "德里尔（上游区）", "item": "冰之避邪符（Ice Amulet）", "method": "偷取/购买", "note": "约6,080叶" }
      ],
      "shops": ["武具店：熊之劈刀、战锤、奇迹手杖、元素盾、静寂头巾（回避+111）、魅力长袍；打听后追加元素手斧、强健手镯（HP+500）、刺激手镯（SP+50）", "道具店：复活的橄榄（大）、秘药的素材（扩散）、含毒的素材（扩散）", "恢复名声需8,000叶"],
      "tips": "城镇分为下游区、上游区与大圣堂三部分。西南出口通利维耶拉之森，上游区西侧出口通通往黑暗之森的道路，东侧接东圣特布里吉川道。"
    },
    {
      "id": "east_saintsbridge_traverse",
      "name": "东圣特布里吉川道",
      "en": "East Saintsbridge Traverse",
      "type": "field",
      "wpos": [548, 580],
      "level": "20-29",
      "desc": "圣特布里吉东侧的河边大道，东北通南库利亚布鲁克川道，岔路通往灵药公祠堂与边境河岸。",
      "story": ["欧菲莉亚 第2章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "治愈葡萄（大）", "item": "HP恢复的葡萄（大）", "how": "从存档点向南下坡，过南桥之前，走北端右侧小路到树旁。" },
        { "item": "毒治疗药草（Herb of Healing）", "how": "北桥北端，沿横道向西到尽头开箱。" },
        { "progressLabel": "稀有石（Rare Stone）", "item": "稀奇的石头（Rare Stone）", "how": "过南桥后沿南岸走西侧短路，经过河边居民，在河岸末端开红箱。" },
        { "item": "冰之精灵石（大）", "how": "向南岸的河边居民打听或探查，再根据情报找到相邻的隐藏拾取点。" }
      ],
      "npcs": [
        { "progressLabel": "河边居民:敏捷手镯（Sprightly Bracelet）", "name": "河边居民", "item": "灵敏手环（Sprightly Bracelet）", "method": "偷取/购买", "note": "约5,510叶；也是支线「随着川流而来的遗体」委托人" },
        { "name": "勤奋的学者", "item": "情报「冰雪提早融化」", "method": "探听", "note": "Lv20、60%，支线「爱担心的男子」所需，站在南侧边境河岸入口附近河边" },
        { "progressLabel": "无赖（Ruffian）:古钱币（Old Coin）", "name": "无赖（Ruffian）", "item": "旧硬币（Old Coin）", "method": "偷取/购买", "note": "约4,500叶，可卖钱；也是支线「盯上巡礼者的无耻之人」挑战对象" }
      ],
      "shops": [],
      "tips": "灵药公祠堂：从路标存档点一直向东，绕过岩石即见洞口。危险度随同伴数20/23/26/29变化。"
    },
    {
      "id": "shrine_healer",
      "name": "灵药公的祠堂",
      "en": "Shrine of the Healer",
      "type": "shrine",
      "wpos": [588, 594],
      "level": "20-29",
      "desc": "供奉灵药公德塔的洞窟祠堂，调查神像即可获得药师副职业。",
      "story": [],
      "boss": [],
      "treasures": [],
      "npcs": [],
      "shops": [],
      "tips": "祠堂内无战斗，调查神像即可领取。周边危险度与东圣特布里吉川道相同，随同伴数约20/23/26/29。"
    },
    {
      "id": "farshore",
      "name": "边境河岸",
      "en": "Farshore",
      "type": "dungeon",
      "wpos": [566, 622],
      "level": "30",
      "desc": "东圣特布里吉川道东南尽头的浅水洞窟，遍布骷髅系敌人，可选迷宫。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "30000叶", "how": "从可疑的男人处下东桥，沿窄坡在右壁找隐藏口。紫箱，需盗贼。" },
        { "progressLabel": "清醒之石（Clarity Stone）", "item": "混乱耐性石（Clarity Stone）", "how": "从最深处空地向南过桥，沿右侧短坡到水边。紫箱，需盗贼。" },
        { "progressLabel": "活力石榴（大）", "item": "BP恢复的石榴（大）", "how": "从存档点过北桥，经过火把后走左岔到底。" },
        { "progressLabel": "治愈葡萄串", "item": "HP全体恢复的葡萄", "how": "从存档点过北桥，走过火把后沿短路折回开红箱。" },
        { "item": "冰之精灵石（特大）", "how": "可疑的男人左侧短死路。" },
        { "progressLabel": "醒神李子篮", "item": "SP全体恢复的李子", "how": "从入口过低桥后，不走北桥，沿下方河岸一直向东开红箱。" },
        { "progressLabel": "还魂橄榄（大）", "item": "复活的橄榄（大）", "how": "过北桥后由火把处向右，再直接下到南侧水边。" }
      ],
      "npcs": [
        { "progressLabel": "可疑的男人（Unsavory Man）:雨果的日记（Hugo's Journal）", "name": "可疑的男人（Unsavory Man）", "item": "雨果的记事本（Hugo's Journal）", "method": "偷取/购买", "note": "约4,200叶，支线「随着川流而来的遗体」所需" }
      ],
      "shops": [],
      "tips": "本迷宫不属于任何城镇区域，在此偷取/挑战失败不会降低名声。敌人多为骷髅，光/火属性有效。"
    },
    {
      "id": "murkwood_trail",
      "name": "通往黑暗之森的道路",
      "en": "Murkwood Trail",
      "type": "field",
      "wpos": [470, 543],
      "level": "20",
      "desc": "从圣特布里吉上游区西侧通往黑暗之森的小路。",
      "story": ["欧菲莉亚 第2章"],
      "boss": [],
      "treasures": [
        { "item": "睡眠治疗药草（Herb of Awakening）", "how": "从圣特布里吉进图后沿主路下坡，在路边凹处开箱。" },
        { "progressLabel": "醒神李子篮", "item": "SP全体恢复的李子", "how": "到岩柱遮住斜坡的最低处，转进南边草地小路到底。" },
        { "item": "3500叶", "how": "黑暗之森入口桥前，存档点正左侧的隐藏通路。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": ""
    },
    {
      "id": "murkwood",
      "name": "黑暗之森",
      "en": "The Murkwood",
      "type": "dungeon",
      "wpos": [446, 530],
      "level": "23",
      "desc": "迷雾笼罩、岔路众多的幽暗森林，凶狼赫罗德维特尼尔的巢穴，欧菲莉亚第2章迷宫。",
      "story": ["欧菲莉亚 第2章"],
      "boss": [
        { "name": "赫罗德维特尼尔", "en": "Hróðvitnir", "level": "约23", "weakness": ["剑", "枪", "冰", "雷", "光"], "tips": "开场固定2动，每次破防恢复后护盾+2（最高11），HP半血后3动。磨爪提升物攻，可用盗贼「枷锁」抵消；夜嚎会全体恐惧+物防下降。欧尔贝克剑/枪+雷剑将奥义、学者冰雷魔法输出，欧菲莉亚专职回复。" }
      ],
      "treasures": [
        { "item": "5000叶", "how": "由最终存档点沿左路下坡，到森林暗处的草地死端。" },
        { "progressLabel": "清醒之石（Clarity Stone）", "item": "混乱耐性石（Clarity Stone）", "how": "东南红箱北侧另有短桥，过桥沿东岸向北到紫箱，需盗贼。" },
        { "progressLabel": "活力石榴（大）", "item": "BP恢复的石榴（大）", "how": "从入口左岔贴西溪上溯到底。" },
        { "progressLabel": "治愈葡萄（大）", "item": "HP恢复的葡萄（大）", "how": "沿东溪左岸向北走到河湾北端。" },
        { "progressLabel": "治愈葡萄串", "item": "HP全体恢复的葡萄", "how": "森林右下角过草地桥，沿对岸岩棚走到红箱。" },
        { "progressLabel": "醒神李子", "item": "SP恢复的李子", "how": "刚进图在第一个火把向左，走沿溪的草地短枝。" },
        { "progressLabel": "风筝盾（Kite Shield）", "item": "鸢形盾（Kite Shield）", "how": "北存档点向上，在火把向左沿雾中长路。" },
        { "progressLabel": "念力法杖（Psychic Staff）", "item": "理力之杖（Psychic Staff）", "how": "Boss 空地前往右贴岩拱找隐路。" },
        { "progressLabel": "还魂橄榄（大）", "item": "复活的橄榄（大）", "how": "入口右行穿过岩拱，遇岔路向下。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "植物系敌人弱斧/火，飞行系弱枪/弓/雷，带赛拉斯火魔法很轻松。"
    },
    {
      "id": "rivira_woods",
      "name": "利维耶拉之森",
      "en": "Rivira Woods",
      "type": "dungeon",
      "wpos": [440, 585],
      "level": "32",
      "desc": "沐浴在晚霞般粉色光芒中的迷宫森林，又名「迷途之森」，亚芬第3章迷宫。",
      "story": ["亚芬 第3章"],
      "boss": [
        { "name": "米格尔", "en": "Miguel", "level": "约32", "weakness": ["剑", "弓", "风", "光"], "tips": "每次破防恢复后弱点按顺序轮换：①剑/弓/风/光 → ②枪/短剑/火/光 → ③斧/杖/冰/雷 → ④剑/斧/火/雷。开场2动，「抱歉小子」后最多5动，务必在此前破防；濒死会喝药回复约5000HP。投枪后下回合落下5支枪，十字枪全体2连击，需全体回复。盗贼「枷锁」「腐蚀铠甲」非常有效。必掉米格尔之枪（不可偷）。" }
      ],
      "treasures": [
        { "progressLabel": "活力石榴（特大）", "item": "BP恢复的石榴（特大）", "how": "入口选南路，沿外缘绕到西南角，先沿低路向西取箱。" },
        { "progressLabel": "破狱短剑（Gaolbreaker）", "item": "越狱者（Gaolbreaker）", "how": "入口走上方外路，在北岔取右侧上坡，一直上到尽头。紫箱，需盗贼。" },
        { "progressLabel": "冰之护符（Ice Amulet）", "item": "冰之避邪符（Ice Amulet）", "how": "沿通往最终存档点的火把主路，在最后一段的下坡侧枝找紫箱，需盗贼。" },
        { "progressLabel": "伤害粉", "item": "含毒的素材（扩散）", "how": "从入口走中路，到四岔向左。" },
        { "progressLabel": "净化粉", "item": "秘药的素材（扩散）", "how": "从入口走北路，北坡右侧草地。" },
        { "progressLabel": "净化种子（Purifying Seed）", "item": "秘药的素材（Purifying Seed）", "how": "北路转西接中段时，在向北的短坡尽头。" },
        { "progressLabel": "回春果酱", "item": "HP/SP恢复的果酱", "how": "北面岔路沿靠上通道向左，开北沿红箱。" },
        { "progressLabel": "装满银币的钱袋（Silver-filled Pouch）", "item": "放了银块的皮袋（Silver-filled Pouch）", "how": "从入口走中路，到四岔向右，在岩棚旁的短路末端。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "敌人多弱弓与暗，海茵特很好用；变色龙（Reptalion）只弱斧。"
    },
    {
      "id": "riverford",
      "name": "利维福德",
      "en": "Riverford",
      "type": "town",
      "wpos": [335, 595],
      "level": "45",
      "desc": "河川地区最西端、以吊桥和城墙围起的城镇，被佣兵出身的领主维尔纳以火刑恐怖统治；欧尔贝克第4章舞台。分为上层广场与下层（Lower Riverford）。",
      "story": ["欧尔贝克 第4章"],
      "boss": [
        { "name": "戴红帽子的男人", "en": "The Man with the Red Hat", "level": "挑战（强度7）", "weakness": ["剑", "斧"], "tips": "欧尔贝克第4章的剧情挑战，为取得反抗军信任。实力略弱于一般强度7的NPC，装好物防即可。" }
      ],
      "treasures": [
        { "progressLabel": "复苏果酱（Revitalizing Jam）", "item": "HP/SP/BP恢复的果酱（Revitalizing Jam）", "how": "从上层旅店向东，挑战或唆使挡门町人后进屋开箱。" },
        { "progressLabel": "恐惧治疗药草", "item": "恐怖治疗药草", "how": "从下层入口沿街向东，走朝河边的第一个下坡，在石阶西侧平台找到。" },
        { "progressLabel": "精金之盾（Adamantine Shield）", "item": "金钢合金盾（Adamantine Shield）", "how": "下层存档点旁，移开挡门町人后在屋里开箱。" },
        { "item": "火之精灵石（特大）", "how": "隐藏道具：对入口左侧守卫打听/探查，位于广场火刑台上" },
        { "progressLabel": "装满银币的钱袋", "item": "放了银块的皮袋", "how": "隐藏道具：对酒馆守卫打听/探查，物品在下层被守卫挡住的房屋内" },
        { "progressLabel": "银怀表（Silver Clock）", "item": "擦得亮晶晶的银手表（Silver Clock）", "how": "隐藏道具：对下层躲在房屋后的商人打听/探查" },
        { "progressLabel": "活力石榴（大）", "item": "BP恢复的石榴（大）", "how": "隐藏道具：对下层守门町人打听/探查" }
      ],
      "npcs": [
        { "progressLabel": "守卫（Guard）:隐形军刀（Unseen Saber）", "name": "守卫（Guard）", "item": "透明军刀（Unseen Saber）", "method": "偷取/购买", "note": "约47,500叶，终盘强力剑；另一名守卫有巨大之盾（约22,800叶）" },
        { "progressLabel": "塞万提斯（Cervantes）:符文斧（Rune Hatchet）", "name": "塞万提斯（Cervantes）", "item": "符文手斧（Rune Hatchet）", "method": "偷取/购买", "note": "约67,200叶；需以挑战路线完成支线「梦想家贵族」后才会来到利维福德" },
        { "progressLabel": "老婆婆（下层）:巨人之棍（Giant's Club）", "name": "老婆婆（下层）", "item": "巨人棍棒（Giant's Club）", "method": "偷取/购买", "note": "约47,500叶；打听/探查得「挑战轻松」情报" },
        { "name": "商人（下层，躲在房屋之间）", "item": "杀戮之剑、灾厄之枪、战锤", "method": "偷取/购买", "note": "杀戮之剑约26,600叶、战锤约28,500叶" },
        { "progressLabel": "哈拉尔德（下层）:帝国长枪（Imperial Lance）", "name": "哈洛德（下层）", "item": "帝国骑枪（Imperial Lance）", "method": "偷取/购买", "note": "约32,300叶，欧尔贝克第4章与支线「哈洛德，在那之后」后" },
        { "name": "雷吉（Reggie）", "item": "守护项链（Protective Necklace）", "method": "偷取/购买", "note": "约19,000叶，欧尔贝克第4章通关后" },
        { "name": "少女（下层）", "item": "龙之军刀（Dragon Saber）", "method": "探听", "note": "打听/探查（Lv50）得情报后，杂货店追加龙之军刀（58,000叶，物攻+273）" },
        { "progressLabel": "町人:世界树之杖（Yggdrasil Staff）", "name": "町人", "item": "世界树手杖（Yggdrasil Staff）", "method": "挑战", "note": "强度8、HP约2.6万，约5%掉落" },
        { "name": "守卫（另一名）", "item": "符文弓（Rune Bow）", "method": "挑战", "note": "约8%掉落" }
      ],
      "shops": ["杂货店：白金剑、勇气之刃、翡翠长枪（46,000叶）、骑士盾、白金头盔/铠甲；打听后追加龙之军刀（58,000叶）、灵敏手环；超含毒的素材、毁灭粉", "恢复名声需30,000叶（全游戏第二贵），偷取/挑战前务必存档"],
      "tips": "维尔纳统治期间入城要被守卫勒索通行费，第4章通关后取消并换上明亮的BGM。下层是梅莉儿支线（三）的舞台，密道入口在下层。"
    },
    {
      "id": "hidden_path",
      "name": "通往领主宅邸的密道",
      "en": "Hidden Path",
      "type": "dungeon",
      "wpos": [352, 602],
      "level": "45",
      "desc": "前领主为防备围城修建的地下水道，哈洛德带领反抗军经此潜入领主宅邸。",
      "story": ["欧尔贝克 第4章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "恐惧治疗药草", "item": "恐怖治疗药草", "how": "从入口过第一座桥，下两段短阶，沿水边陆路走到箱。" },
        { "item": "帝国头盔（Imperial Helm）", "how": "第二座桥东端，从火把之间贴右壁进入暗道，通往铁栏后的紫箱，需盗贼。" },
        { "progressLabel": "还魂橄榄（大）", "item": "复活的橄榄（大）", "how": "过第二桥前沿上行主道继续往北，箱在木箱附近。" },
        { "item": "冰之精灵石（特大）", "how": "向西过第二桥，走第一道下行短阶，到碎石堆边。" },
        { "progressLabel": "装满银币的钱袋", "item": "放了银块的皮袋", "how": "第二存档点向右，进墙内的长暗道。" },
        { "progressLabel": "醒神李子篮", "item": "SP全体恢复的李子", "how": "第二存档点向南，再沿左边下短阶。" },
        { "progressLabel": "治愈葡萄（大）", "item": "HP恢复的葡萄（大）", "how": "宅邸入口正南下台阶，半堵墙后。第4章通关后回来取。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "吃剧情后会自动转入领主的宅邸，之后本章内无法返回密道。"
    },
    {
      "id": "lords_manse",
      "name": "领主的宅邸",
      "en": "Lord's Manse",
      "type": "dungeon",
      "wpos": [367, 584],
      "level": "46",
      "desc": "被维尔纳占据的豪华红色宅邸，欧尔贝克第4章最终决战地。",
      "story": ["欧尔贝克 第4章"],
      "boss": [
        { "name": "维尔纳", "en": "Werner", "level": "约45-46", "weakness": ["短剑", "斧", "雷", "风", "光"], "tips": "开场「恐惧笼罩战场」使物理攻击附带恐惧，后期「恐惧支配」会让所有恐惧中的队员直接昏厥（全员恐惧=全灭），务必带恐怖治疗药草/药师「康复」。频繁使用「压迫」降全体物攻物防，盗贼枷锁、商人雇佣佣兵可抵消。破防恢复后护盾5→7→9并封印部分弱点；半血后3动并使用「踢头」（昏厥）。必掉维尔纳之剑（攻击必定暴击，命中大降）。" }
      ],
      "treasures": [
        { "progressLabel": "醒神李子（大）", "item": "SP恢复的李子（大）", "how": "从前栋右楼梯上去后，沿回廊绕过房间，在侧边尽头取箱。" },
        { "progressLabel": "符文斧（Rune Hatchet）", "item": "符文手斧（Rune Hatchet）", "how": "前栋右楼梯上去，穿过东面房间后走左侧门内暗间。紫箱，需盗贼。" },
        { "item": "清醒之石", "how": "前栋正厅左侧楼梯上去，找桌子附近的红箱。" },
        { "progressLabel": "治愈葡萄串", "item": "HP全体恢复的葡萄", "how": "前栋西侧楼梯上去后，走到伸出去的小阳台。" },
        { "progressLabel": "回春果酱", "item": "HP/SP恢复的果酱", "how": "前栋最左墙边，去后栋换栋门的楼梯前。" },
        { "progressLabel": "治愈葡萄（大）", "item": "HP恢复的葡萄（大）", "how": "后栋进门后的第一存档点附近，一楼靠墙。" },
        { "progressLabel": "活力石榴（特大）", "item": "BP恢复的石榴（特大）", "how": "后栋一楼走廊最东侧的房间，靠后墙。" },
        { "progressLabel": "装满银币的钱袋", "item": "放了银块的皮袋", "how": "后栋二楼第一间餐厅，西北角窗边。" },
        { "progressLabel": "暴雪护符（Blizzard Amulet）", "item": "冰冻避邪符（Blizzard Amulet）", "how": "后栋东侧越过过门再登阶，进二楼第二间房。" },
        { "progressLabel": "醒神李子篮", "item": "SP全体恢复的李子", "how": "沿前栋西门回后栋后，最终存档点左侧墙边。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "密道接后栋。可经后栋东门进入前栋，再通过前栋西门折回后栋的维尔纳房外。前栋南门接庭院和利维福德，可中途补给。"
    },
    {
      "id": "north_riverford_traverse",
      "name": "北利维福德川道",
      "en": "North Riverford Traverse",
      "type": "field",
      "wpos": [312, 540],
      "level": "45",
      "desc": "利维福德北侧的川道，西北经南欧亚威尔小径通往断崖地区，岔路通往豪武匠祠堂与贵族的藏身处遗迹；本区唯一通往利维福德的道路。",
      "story": ["欧尔贝克 第4章"],
      "boss": [],
      "treasures": [
        { "progressLabel": "苏醒药草（Herb of Revival）", "item": "昏迷治疗药草（Herb of Revival）", "how": "豪武匠祠堂所在的西侧下坡，入口对面的河岸短枝。" },
        { "progressLabel": "装满银币的钱袋", "item": "放了银块的皮袋", "how": "从城桥南端存档点往南进入小丘隐路，沿低处走到最左边的短路。" },
        { "item": "风之精灵石（特大）", "how": "从利维福德桥前存档点下低路，在南侧长路的内弯向左取箱。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "利维福德与圣特布里吉之间没有直接道路，只能从断崖地区欧亚威尔方向的南欧亚威尔小径南下进入。"
    },
    {
      "id": "refuge_ruins",
      "name": "贵族的藏身处遗迹",
      "en": "Refuge Ruins",
      "type": "dungeon",
      "wpos": [284, 535],
      "level": "50",
      "desc": "没落贵族兰达尔家藏匿财宝的地下瀑布遗迹，可选迷宫。",
      "story": [],
      "boss": [
        { "name": "巨人", "en": "Gigantes", "level": "约50", "weakness": ["短剑", "弓", "冰", "风"], "tips": "HP约2.2万、护盾10，站在瀑布桥上，挡住后半段。弓系多段技和冰、风魔法削盾；普通攻击容易打空，尽量用技能。禁忌之剑在桥前瀑布下，不必先打。击败后仍会以约3%概率作为随机敌人出现。" }
      ],
      "treasures": [
        { "progressLabel": "禁忌之刃（Forbidden Blade）", "item": "禁忌之剑（Forbidden Blade）", "how": "从存档点上行，到瀑布前岔口向右，进瀑布下的暗路。紫箱可在打巨人前开启。" },
        { "progressLabel": "力场之盾（Force Shield）", "item": "力之盾（Force Shield）", "how": "沿后半段内环的北坡进宝物库，在同一平台的箱群中找力之盾。" },
        { "progressLabel": "附魔法杖（Enchanted Rod）", "item": "魔法之杖（Enchanted Rod）", "how": "击败巨人后上桥，在瀑布旁的桥面取红箱。" },
        { "item": "清醒之石", "how": "第二个火把右下的橄榄箱附近，沿左侧岩壁走暗道。" },
        { "progressLabel": "活力石榴（大）", "item": "BP恢复的石榴（大）", "how": "过桥左转，沿岩沿到内侧斜坡，下到小平台。" },
        { "progressLabel": "还魂橄榄（大）", "item": "复活的橄榄（大）", "how": "过桥后沿外缘到第二支火把，向右再下坡。" },
        { "progressLabel": "回春果酱", "item": "HP/SP恢复的果酱", "how": "从存档点向北，到瀑布前从西边绕上去，取回路尽头红箱。" },
        { "progressLabel": "治愈葡萄（大）", "item": "HP恢复的葡萄（大）", "how": "入口斜坡上，第一支火把前拐进左侧短路。" },
        { "item": "光亮的金币、绳头、生锈的杯子、破旧的靴子、布地图", "how": "在最北端宝物平台，多个同处的红箱合用一个图点。" },
        { "progressLabel": "活力石榴（特大）", "item": "BP恢复的石榴（特大）", "how": "过桥左岔继续向北，再走向西的支路到瀑布旁。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "危险度50，与四大隐藏祠堂同级，建议Lv55+。支线「贵族的藏宝」以购买/偷取路线完成后，委托人会以「热情的探险家」身份来到这里。"
    },
    {
      "id": "shrine_warbringer",
      "name": "豪武匠的祠堂",
      "en": "Shrine of the Warbringer",
      "type": "shrine",
      "wpos": [264, 542],
      "level": "50",
      "desc": "无数瀑布环绕的洞窟祠堂，击败豪武匠温希德获得隐藏职业「武艺家」。",
      "story": [],
      "boss": [
        { "name": "豪武匠温希德", "en": "Winnehild, Warbringer", "level": "建议55-60+", "weakness": ["杖", "冰", "风", "暗"], "tips": "全物理攻击Boss，HP约20万。护盾5→8→12；半血后3动并解锁守护狮犬、麒麟角（降物防属防）、狐灵（昏厥）；「获得所有武器」后下回合6动。约半血后弱点改为剑/火/雷/光。残血「获得所有武器」后的6连「战吼」必须在放出来之前破防。「反击架势」期间物理攻击会遭致命反击，只用魔法。推荐学者/魔术师多段魔法削盾，盗贼枷锁+商人雇佣佣兵，符文大师「回避」可完全无效其攻击。" }
      ],
      "treasures": [
        { "progressLabel": "醒神李子篮", "item": "SP全体恢复的李子", "how": "从第3、第4支火把之间沿半遮挡的坡下去，开尽头红箱。" },
        { "progressLabel": "苏醒药草", "item": "睡眠治疗药草", "how": "第6支火把左侧小路尽头。" },
        { "progressLabel": "回春果酱", "item": "HP/SP恢复的果酱", "how": "第7支火把处走右侧短路。" },
        { "item": "30000叶", "how": "第7支火把左岔，再登右侧短坡。紫箱，需盗贼。" },
        { "progressLabel": "复苏果酱", "item": "HP/SP/BP恢复的果酱", "how": "第8支火把坡顶，穿过左壁隐路。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "入口在北利维福德川道西南：过西侧木桥后向南，从小丘间不起眼的窄缝进入。"
    }
  ],

  "story": [
    {
      "progressLabel": "阿芬 第1章：启程 ─为了治疗─",
      "title": "亚芬 第1章：启程 ─为了治疗─",
      "character": "亚芬",
      "location": "clearbrook",
      "level": "1~12",
      "summary": "杰夫的妹妹妮娜与好友莉莉去里欧洞窟采水晶花时被大毒蛇咬伤，危在旦夕。亚芬从莉莉口中确认是巨蛇，前往里欧洞窟取毒液制作血清救回妮娜，并决定像当年救过自己的旅行药师一样踏上旅途。",
      "steps": ["在库利亚布鲁克看完开场，前往杰夫家查看妮娜", "向莉莉询问咬伤妮娜的蛇的特征", "出村东侧，经通往里欧洞窟的道路进入里欧洞窟", "在洞窟深处击败巨蛇取得毒液", "回村制作血清救治妮娜，与杰夫道别出发"],
      "boss": "巨蛇（弱点：短剑、斧、杖、冰、暗）",
      "tips": "危险度随已加入同伴数在1/4/7/11间变化。亚芬独自挑战时Boss无随从；单人可多用斧+冰柱，带足解毒药草。"
    },
    {
      "progressLabel": "奥菲莉亚 第2章：引导孩子们",
      "title": "欧菲莉亚 第2章：引导孩子们",
      "character": "欧菲莉亚",
      "location": "saintsbridge",
      "level": "23",
      "summary": "欧菲莉亚为「圣火交接仪式」来到圣特布里吉，在巴尔特罗主教见证下完成第一处点火。之后她调解孩子们的争吵：德里尔弄丢了母亲的胸针，被野狗叼进森林，埃米尔为找回胸针独自闯入黑暗之森，欧菲莉亚追入森林击败巨狼赫罗德维特尼尔救回孩子。",
      "steps": ["与巴尔特罗主教会面，观看仪式", "到下游广场调解孩子们的争吵，去北侧房屋与德里尔谈话", "对德里尔使用「引导」带他去找埃米尔，得知埃米尔追狗进入森林", "从上游区西侧出口经通往黑暗之森的道路进入黑暗之森", "击败赫罗德维特尼尔，返回大圣堂与主教交谈"],
      "boss": "赫罗德维特尼尔（弱点：剑、枪、冰、雷、光）",
      "tips": "进入森林前可先向巴尔特罗主教买/偷奇迹手杖（通关后主教会暂时消失）。建议引导会致盲弓技的町人同行。黑暗之森有一个紫色宝箱需泰里翁。"
    },
    {
      "progressLabel": "阿芬 第3章：生命的价值",
      "title": "亚芬 第3章：生命的价值",
      "character": "亚芬",
      "location": "saintsbridge",
      "level": "32",
      "summary": "亚芬在圣特布里吉救治了身负重伤、被其他药师拒绝的男人米格尔，却发现他是绑架勒索的恶棍。米格尔伤愈后绑走少年蒂莫西逃入利维耶拉之森，亚芬追入森林与其对决，并在神秘药师欧根的质问下重新思考「救人」的意义。",
      "steps": ["开场后前往上游区酒馆", "对上游区南侧町人打听「老友的消息」", "到下游区旅店对面的房屋，对温顺的老奶奶打听「东南的老婆婆」", "跟到另一户，对固执的老奶奶打听「西北的老婆婆」，之后与欧根交谈", "回到下游区木屋查看米格尔，次日寻找米格尔", "从西南出口进入利维耶拉之森，击败米格尔"],
      "boss": "米格尔（弱点轮换：剑/弓/风/光 → 枪/短剑/火/光 → 斧/杖/冰/雷 → 剑/斧/火/雷）",
      "tips": "推荐等级虽是第3章最低，但Boss被普遍认为是第3章最难。务必在他使用「抱歉小子」进入5动前破防，带全体回复与盗贼的枷锁/腐蚀铠甲。"
    },
    {
      "progressLabel": "欧贝利克 第4章：应守护之物",
      "title": "欧尔贝克 第4章：应守护之物",
      "character": "欧尔贝克",
      "location": "riverford",
      "level": "45",
      "summary": "欧尔贝克追查霍尔恩堡陷落的幕后黑手——佣兵出身、如今以火刑恐怖统治利维福德的领主维尔纳。他通过挑战戴红帽子的男人取得反抗军信任，与前领主之子哈洛德会合，经密道潜入领主宅邸，在艾尔哈特的帮助下击败维尔纳。",
      "steps": ["入城时贿赂守卫进入，到广场火刑台了解情况", "前往下层，在存档点北侧目击反抗军成员被追捕", "下层触发反抗军事件后，回上层火刑台广场挑战戴红帽子的男人（强度7，弱剑/斧）", "与雷吉会合，到下层东侧反抗军据点拜见哈洛德，准备完毕后再次与他对话", "穿过通往领主宅邸的密道，遭遇伏击后艾尔哈特断后", "从宅邸后栋东门进前栋，从前栋西门回后栋，在最终存档点北面的房间击败维尔纳，之后返回鹅卵石村"],
      "boss": "维尔纳（弱点：短剑、斧、雷、风、光）",
      "tips": "带恐怖治疗药草/药师「康复」与镇静之石应对恐惧和「恐惧支配」。通关后可接支线「哈洛德，在那之后」，并可回密道拿剧情中拿不到的宝箱。"
    }
  ],

  "sidequests": [
    {
      "name": "旅行青年",
      "en": "Kit, the Traveler",
      "location": "west_clearbrook_traverse",
      "trigger": "仅以亚芬为初始主角时，第1章通关后在西库利亚布鲁克川道出村口附近与受伤的旅行青年克里斯（Kit）对话",
      "steps": ["交给他1个HP恢复的葡萄"],
      "reward": "1500叶；后续支线「寻找父亲的旅行者克里斯」在诺布尔寇德展开（真结局前置之一）",
      "difficulty": "易"
    },
    {
      "progressLabel": "寻亲的梅莉尔（一）",
      "name": "孤儿梅莉儿（1）",
      "en": "Meryl, Lost then Found (I)",
      "location": "clearbrook",
      "trigger": "亚芬第1章通关后，与库利亚布鲁克墓地的梅莉儿对话（她捡到写着「远方母亲」的漂流瓶信）",
      "steps": ["先对梅莉儿打听/探查拿隐藏道具橄榄花（完成后永久错过）", "对酒馆旁的梅莉儿之父打听/探查（Lv1，60%）得情报「梅莉儿的过去」", "回报梅莉儿"],
      "reward": "1500叶、增强属防的坚果",
      "difficulty": "易"
    },
    {
      "progressLabel": "寻亲的梅莉尔（二）",
      "name": "孤儿梅莉儿（2）",
      "en": "Meryl, Lost then Found (II)",
      "location": "saintsbridge",
      "trigger": "完成（一）后，在圣特布里吉入口附近与被纠缠的梅莉儿对话",
      "steps": ["挑战/唆使昔日佣兵（Lv10，强度5，HP约7800）并击败"],
      "reward": "6600叶、增强属防的坚果（大）",
      "difficulty": "易"
    },
    {
      "progressLabel": "寻亲的梅莉尔（三）",
      "name": "孤儿梅莉儿（3）",
      "en": "Meryl, Lost then Found (III)",
      "location": "riverford",
      "trigger": "完成（二）后，在利维福德下层河边与梅莉儿对话",
      "steps": ["对梅莉儿使用引导/诱惑（Lv1，100%）", "带她进入下层中央、通往河边台阶上方的房屋，见卧病的女人"],
      "reward": "11000叶、名家铠甲（High House's Armor）、增强属防的坚果（特大）",
      "difficulty": "易"
    },
    {
      "progressLabel": "渔获不再",
      "name": "消失的鱼",
      "en": "For Want of Fish",
      "location": "clearbrook",
      "trigger": "亚芬第1章通关后，与库利亚布鲁克码头的钓鱼人对话",
      "steps": ["方法一：向酒馆的厨师玛格购买/偷取「小虾酱」交给钓鱼人", "方法二：到西库利亚布鲁克川道存档点南侧河边，挑战/唆使鱼贩（Lv5，强度3）并击败"],
      "reward": "1500叶、力量腰带（Mighty Belt）",
      "difficulty": "易"
    },
    {
      "progressLabel": "甜蜜的重逢",
      "name": "与孙子重逢",
      "en": "A Sweet Reunion",
      "location": "south_clearbrook_traverse",
      "trigger": "亚芬第1章通关后，与南库利亚布鲁克川道南侧道路桥东的迷路的爷爷对话",
      "steps": ["对爷爷使用引导/诱惑（Lv15，35%）", "带他到库利亚布鲁克见寂寞的孙子"],
      "reward": "2000叶",
      "difficulty": "易"
    },
    {
      "progressLabel": "泽夫与梅赛德斯（一）",
      "name": "药师杰夫，在那之后（1）",
      "en": "Zeph and Mercedes (I)",
      "location": "clearbrook",
      "trigger": "亚芬与赛拉斯第4章均通关后，进入库利亚布鲁克杰夫家与妮娜对话",
      "steps": ["向杰夫购买/偷取「杰夫的信」", "前往平原地区阿特拉斯达姆王宫门前，把信交给梅赛德斯"],
      "reward": "无（直接接续「杰夫与梅赛德斯（二）」，最终奖励纪念之斧）",
      "difficulty": "易"
    },
    {
      "progressLabel": "暗黑之神的女儿（二）",
      "name": "命中注定之人（2）",
      "en": "Daughter of the Dark God (II)",
      "location": "saintsbridge",
      "trigger": "完成断崖地区柏达弗尔的（一）后，与圣特布里吉长木桥上的莉布拉克对话",
      "steps": ["对阿尔法丝打听/探查得「阿尔法丝的诗」", "到上游区大圣堂前，把诗告诉弗洛拉"],
      "reward": "10000叶；真结局支线链的一环（后续「团长与阿尔法丝，在那之后」）",
      "difficulty": "易"
    },
    {
      "progressLabel": "杞人忧天的男人",
      "name": "爱担心的男子",
      "en": "The Worrywart",
      "location": "saintsbridge",
      "trigger": "与圣特布里吉木桥上担心河水上涨的男人对话",
      "steps": ["到东圣特布里吉川道南侧边境河岸入口附近河边，对勤奋的学者打听/探查（Lv20，60%）得「冰雪提早融化」", "回报爱担心的男子"],
      "reward": "6600叶、增强SP的坚果、增强属防的坚果",
      "difficulty": "易"
    },
    {
      "progressLabel": "巡礼者的困境",
      "name": "盯上巡礼者的无耻之人",
      "en": "The Pilgrims' Plight",
      "location": "saintsbridge",
      "trigger": "与圣特布里吉大圣堂内的慈祥的神官对话",
      "steps": ["到东圣特布里吉川道靠近城镇入口处，挑战/唆使无赖（Lv7，强度4）并击败"],
      "reward": "6600叶、HP/SP恢复的果酱",
      "difficulty": "易"
    },
    {
      "progressLabel": "无名的遗体",
      "name": "随着川流而来的遗体",
      "en": "A Corpse with No Name",
      "location": "east_saintsbridge_traverse",
      "trigger": "与东圣特布里吉川道南侧河边的河边居民对话（河中漂来一具无名遗体）",
      "steps": ["方法一：到森林地区维克塔霍洛道具店附近，对不安的女人使用引导/诱惑（Lv5，80%）带回", { "text": "方法二：进入边境河岸，过低桥到入口存档点，再过北桥。在火把岔路向右上到横桥，向桥上的可疑的男人购买或偷取「雨果的记事本」，回川道交给居民。", "location": "farshore", "poi": 6 }],
      "reward": "5000叶、爱妻家的护身符（Gentleman's Charm）",
      "difficulty": "易"
    },
    {
      "progressLabel": "冒险人生",
      "name": "梦想家贵族",
      "en": "The Adventuring Life",
      "location": "riverford",
      "trigger": "与利维福德酒馆前的仆人对话（主人离家去冒险）",
      "steps": ["方法一：到阿特拉斯达姆王宫门前，引导/诱惑热情的青年（Lv10，60%），带到断崖地区南欧亚威尔小径北侧龙之祭坛入口附近的神秘骑士处", "方法二：到南欧亚威尔小径挑战/唆使神秘骑士（Lv5，强度3）并击败"],
      "reward": "11000叶、增强会心的坚果（特大）",
      "difficulty": "易"
    },
    {
      "progressLabel": "隐藏的财宝",
      "name": "贵族的藏宝",
      "en": "The Hidden Hoard",
      "location": "riverford",
      "trigger": "欧菲莉亚第4章通关后，与利维福德广场东侧的热情的青年对话",
      "steps": ["方法一：在阿特拉斯达姆向兰达尔家旧家臣购买/偷取「兰达尔家的记录」交给青年", "方法二：在斯托冈德高地区喷泉东侧，对兰达尔家旧护卫打听/探查（Lv25，40%）得「兰达尔家的没落」"],
      "reward": "15000叶、HP/SP/BP恢复的果酱",
      "difficulty": "中"
    },
    {
      "progressLabel": "重归于好",
      "name": "好友3人组，在那之后",
      "en": "Friends Again",
      "location": "saintsbridge",
      "trigger": "欧菲莉亚第4章通关后，在圣特布里吉上游区与埃米尔对话（内特想向梅兰妮示好）",
      "steps": ["向下游区北侧的坏孩子购买/偷取「河之花（River Blossom）」", "交给内特"],
      "reward": "友情的徽章（Badge of Friendship，无叶子奖励）",
      "difficulty": "易"
    },
    {
      "progressLabel": "再会，哈拉尔德",
      "name": "哈洛德，在那之后",
      "en": "Hello Again, Harald",
      "location": "riverford",
      "trigger": "欧尔贝克第4章通关后，与利维福德的雷吉对话（想赎回哈洛德卖掉的亡母项链）",
      "steps": ["前往沙漠地区威尔斯宾克，挑战/唆使酒馆西侧建筑门口的守卫（Lv30，强度9）", "进入建筑，向最北侧商人购买/偷取「纪念项链」（约27,550叶）", "交给雷吉"],
      "reward": "8000叶、哈洛德之剑（Harald's Sword）",
      "difficulty": "中"
    }
  ],

  "items": [
    { "name": "历战之杖", "en": "Battle-tested Staff", "type": "武器", "location": "saintsbridge", "how": "欧菲莉亚第4章通关后向大圣堂的巴尔特罗主教购买/偷取（约90,000叶）；另：库利亚布鲁克老婆婆挑战约2%掉落", "effect": "历战系列终盘法杖" },
    { "name": "禁忌之杖", "en": "Forbidden Staff", "type": "武器", "location": "saintsbridge", "how": "向大圣堂的慈祥的神官偷取/购买（约74,250叶）", "effect": "属攻极高，魔法职业终盘候选" },
    { "progressLabel": "奇迹之杖", "name": "奇迹手杖", "en": "Staff of Wonders", "type": "武器", "location": "saintsbridge", "how": "向巴尔特罗主教偷取/购买（约12,800叶），或武具店16,000叶购买", "effect": "攻击时有概率降低目标属攻" },
    { "progressLabel": "神圣长弓", "name": "弓圣的大弓", "en": "Holy Longbow", "type": "武器", "location": "saintsbridge", "how": "向大圣堂西北的町人偷取/购买（约52,250叶）" },
    { "progressLabel": "必中项链", "name": "狙击项链", "en": "Unerring Necklace", "type": "饰品", "location": "saintsbridge", "how": "向大圣堂西北的町人偷取/购买（约15,200叶）" },
    { "progressLabel": "元素斧", "name": "元素手斧", "en": "Elemental Hatchet", "type": "武器", "location": "saintsbridge", "how": "对上游区町人打听「新武器上架」后，武具店38,000叶购买", "effect": "物攻+98、属攻+206" },
    { "name": "米格尔之枪", "en": "Miguel's Spear", "type": "武器", "location": "rivira_woods", "how": "亚芬第3章击败米格尔必定掉落（不可偷）" },
    { "progressLabel": "破狱短剑", "name": "越狱者", "en": "Gaolbreaker", "type": "武器", "location": "rivira_woods", "how": "利维耶拉之森紫色宝箱，需盗贼" },
    { "progressLabel": "冰之护符", "name": "冰之避邪符", "en": "Ice Amulet", "type": "饰品", "location": "rivira_woods", "how": "利维耶拉之森紫色宝箱；或向圣特布里吉上游区的德里尔偷取/购买（约6,080叶）" },
    { "progressLabel": "念力法杖", "name": "理力之杖", "en": "Psychic Staff", "type": "武器", "location": "murkwood", "how": "黑暗之森宝箱（双子瀑布也有一根）" },
    { "progressLabel": "清醒之石", "name": "混乱耐性石", "en": "Clarity Stone", "type": "饰品", "location": "murkwood", "how": "黑暗之森紫色宝箱；边境河岸、领主的宅邸、贵族的藏身处遗迹宝箱也各有一个" },
    { "name": "维尔纳之剑", "en": "Werner's Sword", "type": "武器", "location": "lords_manse", "how": "欧尔贝克第4章击败维尔纳必定掉落（不可偷）", "effect": "攻击必定暴击，但命中大幅下降" },
    { "progressLabel": "符文斧", "name": "符文手斧", "en": "Rune Hatchet", "type": "武器", "location": "lords_manse", "how": "领主的宅邸前段紫色宝箱；或支线「梦想家贵族」挑战路线后向利维福德的塞万提斯偷取/购买（约67,200叶）", "effect": "属攻高，适合药师/武艺家施法" },
    { "progressLabel": "暴雪护符", "name": "冰冻避邪符", "en": "Blizzard Amulet", "type": "饰品", "location": "lords_manse", "how": "领主的宅邸后段二楼房间宝箱", "effect": "提升冰属性伤害" },
    { "name": "帝国头盔", "en": "Imperial Helm", "type": "防具", "location": "hidden_path", "how": "通往领主宅邸的密道紫色宝箱（墙内暗道），需盗贼" },
    { "progressLabel": "隐形军刀", "name": "透明军刀", "en": "Unseen Saber", "type": "武器", "location": "riverford", "how": "向利维福德守卫偷取/购买（约47,500叶）" },
    { "name": "龙之军刀", "en": "Dragon Saber", "type": "武器", "location": "riverford", "how": "对下层少女打听/探查（Lv50）后，杂货店58,000叶购买", "effect": "物攻+273、会心+120" },
    { "progressLabel": "巨人之棍", "name": "巨人棍棒", "en": "Giant's Club", "type": "武器", "location": "riverford", "how": "向下层老婆婆偷取/购买（约47,500叶）" },
    { "progressLabel": "帝国长枪", "name": "帝国骑枪", "en": "Imperial Lance", "type": "武器", "location": "riverford", "how": "支线「哈洛德，在那之后」后向哈洛德偷取/购买（约32,300叶）" },
    { "progressLabel": "哈拉尔德之剑", "name": "哈洛德之剑", "en": "Harald's Sword", "type": "武器", "location": "riverford", "how": "支线「哈洛德，在那之后」奖励", "effect": "物攻+380、属攻+120，提升火属性伤害，盗贼/符文大师好用" },
    { "progressLabel": "名门之铠", "name": "名家铠甲", "en": "High House's Armor", "type": "防具", "location": "riverford", "how": "支线「孤儿梅莉儿（3）」奖励" },
    { "progressLabel": "精金之盾", "name": "金钢合金盾", "en": "Adamantine Shield", "type": "防具", "location": "riverford", "how": "利维福德下层宝箱" },
    { "name": "守护项链", "en": "Protective Necklace", "type": "饰品", "location": "riverford", "how": "欧尔贝克第4章后向雷吉偷取/购买（约19,000叶）" },
    { "progressLabel": "禁忌之刃", "name": "禁忌之剑", "en": "Forbidden Blade", "type": "武器", "location": "refuge_ruins", "how": "贵族的藏身处遗迹紫色宝箱：存档点上方瀑布下，击败巨人之前即可开启" },
    { "progressLabel": "力场之盾", "name": "力之盾", "en": "Force Shield", "type": "防具", "location": "refuge_ruins", "how": "贵族的藏身处遗迹宝箱" },
    { "progressLabel": "附魔法杖", "name": "魔法之杖", "en": "Enchanted Rod", "type": "武器", "location": "refuge_ruins", "how": "贵族的藏身处遗迹宝箱" },
    { "progressLabel": "元素轻铠", "name": "元素轻甲", "en": "Elemental Light Armor", "type": "防具", "location": "clearbrook", "how": "对酒馆常客打听/探查后，杂货店16,800叶购买", "effect": "物防+88、属防+108、速度+72，前期极强" },
    { "name": "力量腰带", "en": "Mighty Belt", "type": "饰品", "location": "clearbrook", "how": "支线「消失的鱼」奖励" },
    { "progressLabel": "绅士护符", "name": "爱妻家的护身符", "en": "Gentleman's Charm", "type": "饰品", "location": "east_saintsbridge_traverse", "how": "支线「随着川流而来的遗体」奖励" },
    { "progressLabel": "敏捷手镯", "name": "灵敏手环", "en": "Sprightly Bracelet", "type": "饰品", "location": "east_saintsbridge_traverse", "how": "向河边居民偷取/购买（约5,510叶）；利维福德杂货店情报追加5,800叶", "effect": "速度+50" },
    { "progressLabel": "友情徽章", "name": "友情的徽章", "en": "Badge of Friendship", "type": "饰品", "location": "saintsbridge", "how": "支线「好友3人组，在那之后」奖励" },
    { "name": "药师（副职业）", "en": "Apothecary License", "type": "职业证", "location": "shrine_healer", "how": "调查灵药公祠堂的神像" },
    { "name": "武艺家（隐藏职业）", "en": "Warmaster License", "type": "职业证", "location": "shrine_warbringer", "how": "在豪武匠的祠堂击败豪武匠温希德" }
  ],

  "jobs": [
    { "name": "药师", "en": "Apothecary", "location": "shrine_healer", "how": "从东圣特布里吉川道路标处一直向东，绕过岩石进入灵药公的祠堂，调查神像即可获得（无战斗）" },
    { "name": "武艺家", "en": "Warmaster", "location": "shrine_warbringer", "how": "经断崖地区南欧亚威尔小径到北利维福德川道，从西南隐蔽窄路进入豪武匠的祠堂（危险度50），击败豪武匠温希德（HP约20万，建议Lv60+并先取得魔术师或符文大师）" }
  ],

  "tips": [
    "本区三个城镇分属三个「环」：库利亚布鲁克（第1章级）→ 圣特布里吉（第2~3章级）→ 利维福德（第4章级），越往西南越危险。",
    "利维福德无法从圣特布里吉直接抵达，必须绕道断崖地区欧亚威尔南侧的南欧亚威尔小径进入北利维福德川道。",
    "圣特布里吉大圣堂的慈祥的神官身上有禁忌之杖，有泰里翁时可在中期高等级偷取省下7万多叶；偷取失败会扣名声，恢复需8,000叶。",
    "利维福德恢复名声需30,000叶，偷取/挑战前一定先存档。下层老婆婆和圣特布里吉西侧老人都可打听到「挑战轻松」，降低挑战所需等级。",
    "库利亚布鲁克的老婆婆是超强NPC（强度10），想刷历战之杖需要极高等级与耐心。",
    "梅莉儿支线（一）完成前务必对梅莉儿打听拿隐藏的橄榄花，之后永久错过。",
    "欧菲莉亚第2章开始前后记得向巴尔特罗主教买/偷奇迹手杖，通关后主教会消失到欧菲莉亚第4章结束。",
    "豪武匠祠堂与贵族的藏身处遗迹都在北利维福德川道，建议拿到其他隐藏职业后一并攻略。"
  ],

  "roads": [
    ["clearbrook", "west_clearbrook_traverse"],
    ["clearbrook", "path_of_rhiyo"],
    ["path_of_rhiyo", "cave_of_rhiyo"],
    ["west_clearbrook_traverse", "south_clearbrook_traverse"],
    ["south_clearbrook_traverse", "twin_falls"],
    ["south_clearbrook_traverse", "east_saintsbridge_traverse"],
    ["east_saintsbridge_traverse", "saintsbridge"],
    ["east_saintsbridge_traverse", "shrine_healer"],
    ["east_saintsbridge_traverse", "farshore"],
    ["saintsbridge", "murkwood_trail"],
    ["murkwood_trail", "murkwood"],
    ["saintsbridge", "rivira_woods"],
    ["riverford", "north_riverford_traverse"],
    ["riverford", "hidden_path"],
    ["hidden_path", "lords_manse"],
    ["riverford", "lords_manse"],
    ["north_riverford_traverse", "refuge_ruins"],
    ["north_riverford_traverse", "shrine_warbringer"]
  ],

  "links": [
    { "from": "west_clearbrook_traverse", "region": "cliftlands", "to": "south_bolderfall_pass" },
    { "from": "south_clearbrook_traverse", "region": "sunlands", "to": "southern_sunshade_sands" },
    { "from": "north_riverford_traverse", "region": "cliftlands", "to": "south_orewell_pass" }
  ]
});
