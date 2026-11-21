OT2.addRegion({
  "id": "brightlands",
  "name": "明之地",
  "en": "Brightlands",
  "continent": "east",
  "levelRange": "1-50",
  "starter": "索洛奈（盗贼）",
  "intro": "明之地位于东大陆中西部的平原地带，气候温暖、物产丰饶，是索利斯蒂亚人口最多、最繁华的地区。西部的大都市新德尔斯塔拥有大剧场、游戏厅与盗贼团「黑蛇」的老巢，是索洛奈的出身地；东南的工业城市轮敦（钟岸）由洛克公司掌控，蒸汽机技术领先全大陆。北部有被紫色之雨毁灭的无人村与利菲亚山，南方深处则隐藏着只能乘缆车抵达的废城洛斯特席德。本区从开局（索洛奈第1章）一直到终盘（Lv44~45 的旧钟楼、洛斯特席德城）都有内容，是全游戏最大的地区。",
  "highlights": [
    "隐藏职业「发明家」：东新德尔斯塔街道东北部的阿卡尔之家，进门对话即得职业证，完成支线「天才发明家」解锁全部技能",
    "盗贼公会：轮敦-工厂街西侧箱子后的小门（仅夜晚），可拿到最多3张盗贼职业证",
    "盗公子祭坛（南轮敦街道水路深处）：带索洛奈前往习得 EX 技能「夜之帷幕」",
    "新德尔斯塔游戏厅金库：使金库看守昏厥后可开出禁忌短剑、物理腰带、40000叶",
    "终盘强力装备：明星的长裙（偷多尔西妮娅）、破灭凶刃 / 月蚀短剑（洛斯特席德）、炽天使之枪（旧钟楼）、龙之锁子甲（废弃街道）",
    "新德尔斯塔平原夜间黑市：可买到中级精灵石、扩散剂、噩梦瓶等稀有道具"
  ],

  "locations": [
    {
      "id": "new_delsta",
      "name": "新德尔斯塔",
      "en": "New Delsta",
      "type": "town",
      "pos": [32.1, 59.7],
      "level": "1",
      "desc": "大陆人口最多的「花都」，分为主城区、后街（Backstreets）与游戏厅（Game Parlor，黑蛇盗贼团老巢）三片区域；西北是大剧场，东北是达蒙特宅邸。",
      "story": ["索洛奈 第1章", "阿格妮娅 第2章", "奥斯瓦尔德&帕尔提提欧 交汇篇 上篇", "索洛奈 第4章"],
      "boss": [],
      "treasures": [
        { "item": "治愈葡萄", "how": "主城区西南（下水道出口附近）右侧梯子爬上屋顶" },
        { "item": "活力石榴", "how": "主城区酒馆东侧道路尽头" },
        { "item": "醒神李子", "how": "【后街】酒馆左侧小巷 / 墓地上方尽头" },
        { "item": "匕首", "how": "【后街】旅店左侧被守卫挡住的屋内（先让守卫昏厥，如索洛奈夜间「偷袭」）" },
        { "item": "会心坚果", "how": "【后街】游戏厅大门左侧码头乘船，绕到游戏厅背后（东侧）上岸" },
        { "item": "禁忌短剑", "how": "【游戏厅】金库看守身后（看守强度较高，需让其昏厥）" },
        { "item": "物理腰带", "how": "【游戏厅】金库看守身后" },
        { "item": "40000叶", "how": "【游戏厅】金库看守身后" },
        { "item": "精灵曲剑", "how": "隐藏道具：旅店门外，从青年（夜）处探听/收买情报后出现" },
        { "item": "旅行者斗篷", "how": "隐藏道具：达蒙特宅邸门外，情报来自酒馆内的商人" },
        { "item": "金戒指 / 毒瓶 / 长枪 / 回春果酱 / 忘却之花", "how": "隐藏道具：分别从北侧夫人（夜）、观众（夜）、入口商人、青年（夜）等处获取情报" },
        { "item": "尖锋匕首 / 狙击耳环 / 扩散剂 / 睡眠治疗药草", "how": "【后街】隐藏道具：情报分别来自墓地少年、妓院附近女性（夜）、花贩、中央高楼老人" },
        { "item": "还魂橄榄 / 火之精灵石 / 醒神李子", "how": "【游戏厅】隐藏道具：情报来自客人（夜）与总管" }
      ],
      "npcs": [
        { "name": "武器店内的女性", "item": "尖锋匕首（Needle Dagger）", "method": "偷窃", "note": "白天；开局索洛奈最好的武器升级" },
        { "name": "大剧场门卫", "item": "毛皮铠甲", "method": "偷窃", "note": "大剧场门口，昼夜皆在" },
        { "name": "家庭教师", "item": "皮革头盔", "method": "偷窃", "note": "白天，旅店外与千金小姐同行" },
        { "name": "画家", "item": "冰/风/光之精灵石", "method": "偷窃", "note": "白天，存档点北侧" },
        { "name": "旅店外三人组之一", "item": "俊敏的戒指（Sprightly Ring）", "method": "偷窃", "note": "白天，南侧街道" },
        { "name": "道具店外的女性", "item": "守护耳环", "method": "偷窃", "note": "白天" },
        { "name": "妓女（后街存档点旁）", "item": "妓女的衣服", "method": "偷窃", "note": "索洛奈第1章剧情必需" },
        { "name": "后街守卫", "item": "圆盾（Buckler）", "method": "偷窃", "note": "被偷袭的那名守卫" },
        { "name": "黑蛇团员（后街，夜）", "item": "刺痛匕首 / 赎罪的念珠", "method": "强夺", "note": "夜晚，蒙特雷恩酒馆外；强度7" },
        { "name": "妓院屋内的妓女（后街，夜）", "item": "猎鹰匕首（Falcon Knife）", "method": "强夺/恳求", "note": "夜晚，原守卫把守的屋内" },
        { "name": "青年（夜，旅店外）", "item": "突击弓 / 钉头锤", "method": "强夺/恳求", "note": "夜晚" },
        { "name": "观众（夜，大剧场外）", "item": "魅惑之杖（Charm Rod）", "method": "强夺/恳求", "note": "夜晚，灰发" },
        { "name": "游戏厅客人（夜）", "item": "断手者 / 战斧（Battle Hatchet）/ 毛皮长袍 / 启迪之戒", "method": "强夺/恳求", "note": "夜晚；部分客人在完成支线「流连于游戏厅的男子」后消失，建议先拿" },
        { "name": "酒馆厨师", "item": "水果刀 / 三星肉冻", "method": "偷窃/购买", "note": "支线「招牌菜」委托人" },
        { "name": "可丽饼店主", "item": "特制可丽饼（贵重品）", "method": "偷窃/购买", "note": "大剧场外" },
        { "name": "贝萝妮卡", "item": "历战之盾（Battle-Tested Shield）", "method": "偷窃/强夺", "note": "通关阿格妮娅全部章节后出现在旅店左侧（白天）" },
        { "name": "多尔西妮娅（大剧场）", "item": "明星的长裙（Star's Gown）", "method": "偷窃/强夺", "note": "完成支线「保镖贝萝妮卡的后续」后出现在大剧场；物防+155 属防+180 回避+80" },
        { "name": "拉·马尼（大剧场门口）", "item": "怒号的指挥棒（Bellowing Baton）", "method": "偷窃/强夺", "note": "阿格妮娅故事全部结束后" },
        { "name": "游戏厅荷官", "item": "情报「游戏厅的真相」", "method": "探听/收买", "note": "支线「流连于游戏厅的男子」所需" },
        { "name": "酒馆外女性（夜）", "item": "大剧场门票", "method": "恳求", "note": "阿格妮娅第2章剧情，需阿格妮娅 Lv8 左右" }
      ],
      "shops": [
        "武器防具店：阔剑 7000、突击弓 8500、断手者 9000、光之杖 8000、旅行者斗篷 3100；魔导短剑 20000 与橡木杖 19000 需先从夜间佣兵处获得「武具店商品追加」情报",
        "武器防具店出售狙击耳环（Unerring Earring，280叶），是发明家「必中瞄准镜」的素材",
        "道具店：HP葡萄、SP李子、还魂橄榄、各种治疗药草与叶子",
        "旅店 100 叶/晚；后街蒙特雷恩酒馆（吉尔的酒馆）与主城区酒馆可恢复声望"
      ],
      "tips": "白天先用索洛奈把武器店女性、门卫、家庭教师等人的装备偷一遍，开局战力会大幅提升。后街墓地是黑蛇盗贼团墓地（第4章剧情点）。游戏厅金库看守强度高，可以后期再回来用「偷袭」「挑战」等让其昏厥。"
    },
    {
      "id": "underground_waterway",
      "name": "下水道",
      "en": "Underground Waterway",
      "type": "dungeon",
      "pos": [30.1, 74.3],
      "level": "1-2",
      "desc": "新德尔斯塔地下的下水道，索洛奈故事的开场；深处上锁的门要到第4章才能打开，通往废弃街道。",
      "story": ["索洛奈 第1章", "索洛奈 第4章"],
      "boss": [],
      "treasures": [
        { "item": "守护戒指", "how": "剧情恢复操作后先向右走到道路尽头" },
        { "item": "治愈葡萄", "how": "拿完守护戒指后往左，再向下的岔路" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "第1章需爬梯子绕到看守背后完成「偷袭」教学。第4章用父母处得到的钥匙打开深处的门，前往废弃街道与洛斯特席德。"
    },
    {
      "id": "diamante_estate",
      "name": "达蒙特宅邸",
      "en": "Diamante's Estate",
      "type": "dungeon",
      "pos": [36.6, 46.9],
      "level": "3",
      "desc": "新德尔斯塔东北角的贵族宅邸，索洛奈第1章的潜入目标。",
      "story": ["索洛奈 第1章"],
      "boss": [
        { "name": "皮尔洛", "en": "Pirro", "level": "建议 Lv5", "weakness": ["剑", "光", "暗"], "tips": "护盾5，短剑不是弱点。用剑普攻慢慢削盾，破防后蓄满 BP 放「暗夜」。出现「皮尔洛下定了决心」提示时下回合行动2次，及时回血或破防打断；后期的多段攻击伤害较高，保持满血。掉落 醒神李子篮。" }
      ],
      "treasures": [
        { "item": "1200叶", "how": "大厅主楼梯左侧" },
        { "item": "暗之精灵石", "how": "上楼梯后的房间内" },
        { "item": "长剑", "how": "上层倒地守卫附近的红色宝箱（走下短楼梯）" },
        { "item": "醒神李子", "how": "存档点与商人处继续向右到尽头" }
      ],
      "npcs": [],
      "shops": ["Boss 前有行商可补充 HP 葡萄"],
      "tips": "敌人多弱短剑与暗，「生命窃取匕首」可边打边回血。"
    },
    {
      "id": "theater_backstage",
      "name": "大剧场-后台",
      "en": "New Delsta: Theater Backstage",
      "type": "dungeon",
      "pos": [28.1, 52.7],
      "level": "14",
      "desc": "新德尔斯塔西北的豪华大剧场内部，阿格妮娅第2章怒闯后台找总管拉·马尼。",
      "story": ["阿格妮娅 第2章"],
      "boss": [
        { "name": "总管拉·马尼", "en": "La'mani", "level": "14", "weakness": ["枪", "短剑", "火", "冰", "暗"], "tips": "HP约13000、护盾4。会召唤剧团舞者/乐手，召唤物在场时拉·马尼的弱点会被封锁，应优先清掉小怪再破防。注意全体物理攻击与混乱，准备回复。" }
      ],
      "treasures": [
        { "item": "回春果酱", "how": "进入后一直向左走、不上楼梯，最左侧" },
        { "item": "雷之辟邪符", "how": "走楼梯上到3层后向左的房间" },
        { "item": "朴素的演出服", "how": "再次进入右侧后台，先不下楼，去右侧房间" },
        { "item": "猎鹰匕首", "how": "下楼后的房间内" },
        { "item": "治愈葡萄（大）", "how": "存档点旁的梯子爬上去" }
      ],
      "npcs": [],
      "shops": [],
      "tips": ""
    },
    {
      "id": "eastern_nd_highroad",
      "name": "东新德尔斯塔街道",
      "en": "Eastern New Delsta Highroad",
      "type": "field",
      "pos": [45.7, 53.1],
      "level": "8（随进度11）",
      "desc": "新德尔斯塔东侧的交通要道，北通新德尔斯塔平原/港口，东接西轮敦街道；东北部有发明家阿卡尔之家。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "铁刃", "how": "地图右下角" },
        { "item": "治愈葡萄（大）", "how": "地图左上角" },
        { "item": "700叶", "how": "阿卡尔之家外的河边" }
      ],
      "npcs": [
        { "name": "阿卡尔", "item": "传承之证-发明家", "method": "对话", "note": "进入东北部的房屋与他交谈即可获得，同时接下支线「天才发明家」" },
        { "name": "旅行者阿尔", "item": "支线「旅人的包」", "method": "对话", "note": "仅在以索洛奈开局时于此处出现" }
      ],
      "shops": [],
      "tips": "发明家所有技能不耗 SP、按冷却回合使用，非常强力，建议尽早拿到职业证。"
    },
    {
      "id": "nd_flats",
      "name": "新德尔斯塔平原",
      "en": "New Delsta Flats",
      "type": "field",
      "pos": [36.4, 14.9],
      "level": "8（随进度11）",
      "desc": "新德尔斯塔北方的平原，是明之地与冬之地的边界，可前往港口、无人村与被遗弃的水路；夜间北侧入口处开设黑市。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "鸢形盾", "how": "地图左上角，山洞上方" },
        { "item": "熟睡草", "how": "黑市上方，爬梯子到残垣断壁上" },
        { "item": "活力石榴", "how": "地图右下角路边" }
      ],
      "npcs": [
        { "name": "黑市士兵（夜）", "item": "银之手斧 / 尖刺盾", "method": "强夺/恳求", "note": "夜晚黑市" },
        { "name": "黑市常客（夜）", "item": "鼓鼓的钱包 / 银框单片眼镜 / 金戒指", "method": "强夺/恳求", "note": "夜晚" },
        { "name": "商人", "item": "治愈葡萄串 / 冰之精灵石 / 风之精灵石（大）", "method": "偷窃/购买", "note": "白天" }
      ],
      "shops": [
        "黑市（仅夜晚，商人随机，切换昼夜可刷新）：中级精灵石 1700、扩散剂 3000、噩梦瓶 3000、双面之花、可疑的葡萄/李子等",
        "黑市武具：冠军之剑、石英匕首 18000、连枷 22000、天使之戒 6500、守护纹章 6500、各类 3000 叶的戒指"
      ],
      "tips": "从下方存档点向北走，岔路左转进入阴影处即被遗弃的水路入口。"
    },
    {
      "id": "nd_harbor",
      "name": "新德尔斯塔港-停泊处",
      "en": "New Delsta Harbor: Anchorage",
      "type": "port",
      "pos": [8.1, 17.1],
      "level": "8（随进度11）",
      "desc": "面向分隔之海的港口，可付费乘船前往克拉克雷吉港与兽人之滨等其他大陆停泊处。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "安眠草", "how": "存档点上方的树前" },
        { "item": "毒瓶", "how": "港口左下角" }
      ],
      "npcs": [],
      "shops": ["码头渡船（付费）"],
      "tips": "卡丝蒂第3章前往无人村时，可从卡纳尔布来因坐船到这里再步行。"
    },
    {
      "id": "abandoned_waterway",
      "name": "被遗弃的水路",
      "en": "Abandoned Waterway",
      "type": "dungeon",
      "pos": [27.5, 6.8],
      "level": "20",
      "desc": "新德尔斯塔平原深处被水淹没的遗迹，中级可选迷宫。",
      "story": [],
      "boss": [
        { "name": "蠢动的大花", "en": "Carnivorous Plant", "level": "20", "weakness": ["剑", "火", "冰", "光"], "tips": "护盾9。开场「绑架」会把一名队员抓走，破防后才归还；破防后会进入两次行动并蓄力「恶臭」（全体中毒/黑暗/混乱/睡眠/沉默），蓄力时务必再次破防打断。建议装备异常防护饰品，或让卡丝蒂调合全体解异常。击败后打开其身后宝箱得冰霜之斧。" }
      ],
      "treasures": [
        { "item": "蠕动之根 ×3", "how": "入口北侧斜坡、西侧高架水道上、最底层西码头附近" },
        { "item": "万病治疗药草", "how": "中段先不下楼梯，沿上层水道向西，从朝南的短岔路取箱" },
        { "item": "8000叶", "how": "下楼梯后检查左墙，穿过隐藏通道" },
        { "item": "剧毒耐性石", "how": "从东码头渡水到西岸，经拱道到第三码头，向东穿过遗迹下的暗道，从第一道瀑布背后取箱" },
        { "item": "冰霜之斧", "how": "击败存档点西侧的 Boss 后，到其身后开箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "剧毒耐性石可免疫中毒，在光的「挑战」、奥斯瓦尔德的「强夺」等单挑中非常有用。"
    },
    {
      "id": "abandoned_village",
      "name": "无人村",
      "en": "Abandoned Village (Healeaks)",
      "type": "town",
      "pos": [47, 14.5],
      "level": "31",
      "desc": "明之地北部的荒村，旧名希尔里克（Healeaks），曾是「济世药师团」的据点，因紫色之雨而荒废；卡丝蒂第3章的回忆中会以昔日的希尔里克形态出现。",
      "story": ["卡丝蒂 第3章"],
      "boss": [],
      "treasures": [
        { "item": "守护耳环", "how": "隐藏道具：向白天的旅行者探听后，在最左侧屋内拾取" },
        { "item": "扩散剂", "how": "隐藏道具：广场右侧屋内，情报来自村民" }
      ],
      "npcs": [
        { "name": "村民（东侧放梯凳的屋子；夜晚在屋外）", "item": "尼克斯王室的家谱", "method": "偷窃/购买/恳求/强夺", "note": "支线「王族的后裔」所需；购买 3000 叶，索洛奈约 Lv31 偷窃100%" },
        { "name": "旅行者（白天）", "item": "赎罪的念珠 / 羽毛斗篷 / 羽毛帽", "method": "偷窃/购买", "note": "白天" }
      ],
      "shops": ["杂货店、旅店（村口东侧酒馆老板处也可手动开始卡丝蒂第3章）"],
      "tips": "从冬之地寒岬村向南或从新德尔斯塔平原向东即可到达。"
    },
    {
      "id": "path_to_liphia",
      "name": "通往利菲亚山的路",
      "en": "Path to Mount Liphia",
      "type": "field",
      "pos": [53.4, 11.3],
      "level": "30",
      "desc": "无人村东侧通往利菲亚山的山道。",
      "story": ["卡丝蒂 第3章"],
      "boss": [],
      "treasures": [],
      "npcs": [],
      "shops": [],
      "tips": "山洞门口有存档点。"
    },
    {
      "id": "mount_liphia",
      "name": "利菲亚山",
      "en": "Mount Liphia",
      "type": "dungeon",
      "pos": [60.6, 9.7],
      "level": "31",
      "desc": "俯瞰无人村的高山，山顶是紫色之雨（毒雾）的源头，卡丝蒂第3章追溯记忆的终点。",
      "story": ["卡丝蒂 第3章"],
      "boss": [],
      "treasures": [
        { "item": "扩散剂", "how": "进入山洞不远处" },
        { "item": "还魂橄榄（特大）", "how": "过木桥后从桥南侧下梯子，到码头乘船向西，上岸开启" },
        { "item": "活力石榴", "how": "从西岸码头再乘船向北，在另一梯子处上岸，爬到崖上开启" },
        { "item": "元素守护者", "how": "过木桥后从楼梯下去，再向北走（桥的下方）到尽头" },
        { "item": "12500叶", "how": "向右沿发光的小路走到洞外尽头" },
        { "item": "恢复全体SP的李子", "how": "山顶前最后一个宝箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "本迷宫没有 Boss，线性一路走到山顶即可。洞内没有存档点，存档点在入口前的利菲亚山道（path_to_liphia）。"
    },
    {
      "id": "western_cb_highroad",
      "name": "西轮敦街道",
      "en": "Western Clockbank Highroad",
      "type": "field",
      "pos": [76, 49.2],
      "level": "8（随进度11）",
      "desc": "明之地与纹之地的交界道路，北上通往纹之地（弗拉姆教堂村方向），东南接南轮敦街道；中部码头可乘船南下噬船之口。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "恢复全体SP的李子", "how": "地图左上角" },
        { "item": "羽毛帽", "how": "中央码头乘船到右上对岸码头，穿过山洞" },
        { "item": "混乱治疗药草", "how": "存档点向右，岔路向上" }
      ],
      "npcs": [
        { "name": "微笑的女性（夜）", "item": "绚烂装饰的短剑（Ornate Dagger）", "method": "强夺/恳求", "note": "仅夜晚出现在两座桥之间；强度7；物攻+281 命中+91，另有冰/暗之精灵石（特大）" }
      ],
      "shops": [],
      "tips": "前往噬船之口：在中部码头上船后一直往南穿过桥下。"
    },
    {
      "id": "ships_maw",
      "name": "噬船之口",
      "en": "Sunken Maw",
      "type": "dungeon",
      "pos": [76, 56.5],
      "level": "34",
      "desc": "西轮敦街道河流南端的巨大地下洞窟，传说中的巨鱼「德鲁斯塔鱼」栖息于此。",
      "story": [],
      "boss": [
        { "name": "德鲁斯塔鱼", "en": "Delsta Devil", "level": "34", "weakness": ["枪", "短剑", "弓", "雷"], "tips": "HP约5700、护盾4，强度接近精英怪。需先从洞内小屋的老钓鱼迷身上获得「特制的鱼饵」，从存档点下方码头乘船沿水域向东，找到水面的巨大鱼影使用鱼饵触发战斗。" }
      ],
      "treasures": [
        { "item": "寂静之盾", "how": "又称静寂之盾。金色宝箱：从存档点下方码头乘船穿过下方水域，在对岸（南岸）登陆" },
        { "item": "石英杖", "how": "从存档点下方码头沿水域向东，靠北岸登陆开启金色宝箱" },
        { "item": "13500叶", "how": "存档点旁梯子爬上去后，沿右侧陆路抵达红色宝箱" },
        { "item": "恢复SP的李子（大）", "how": "入口左侧岸边：从西侧码头上岸开启宝箱" }
      ],
      "npcs": [
        { "name": "老钓鱼迷（洞内小屋）", "item": "特制的鱼饵", "method": "偷窃/购买/强夺", "note": "支线「招牌菜」关键道具，身上另有两件道具可顺手拿" }
      ],
      "shops": [],
      "tips": "洞内杂兵较强，建议 Lv30 以上、带好副职业再来。"
    },
    {
      "id": "southern_cb_highroad",
      "name": "南轮敦街道",
      "en": "Southern Clockbank Highroad",
      "type": "field",
      "pos": [88.7, 50.9],
      "level": "16（随进度22）",
      "desc": "连接西轮敦街道与轮敦的道路，河流与瀑布交错，水路深处藏有盗公子祭坛。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "光之精灵石（大）", "how": "入口处第一个岔路向右上楼梯" },
        { "item": "活力石榴（大）", "how": "存档点向左长路尽头的码头旁" },
        { "item": "6300叶", "how": "从码头乘船向左" },
        { "item": "幻象之弓", "how": "乘船向北进入峡谷，右侧小洞内（左上角）" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "从入口向右上方一直走即到轮敦。"
    },
    {
      "id": "altar_thief",
      "name": "盗公子祭坛",
      "en": "Altar of the Prince of Thieves",
      "type": "shrine",
      "pos": [93.8, 50],
      "level": "祭坛",
      "desc": "供奉盗公子艾贝尔（Aeber）的隐秘祭坛，位于南轮敦街道东南水路的隐藏入口。",
      "story": [],
      "boss": [],
      "treasures": [],
      "npcs": [
        { "name": "盗公子艾贝尔像", "item": "索洛奈 EX 技能「夜之帷幕」（Veil of Darkness）", "method": "调查", "note": "需索洛奈在队；消耗25SP，对敌全体造成暗属性伤害，并使下一次针对己方的物理攻击必定落空" }
      ],
      "shops": [],
      "tips": "南轮敦街道存档点右侧码头下水，穿过存档点所在的桥下继续向东南，看到瀑布前一圈粉色莲花处向南（画面下方）即进入。"
    },
    {
      "id": "clockbank",
      "name": "轮敦",
      "en": "Clockbank",
      "type": "town",
      "pos": [88.3, 43.1],
      "level": "18",
      "desc": "又译「钟岸」，东大陆最大的工业都市，以钟楼与蒸汽技术闻名，居民受洛克公司雇佣并承担重税；帕尔提提欧第2章舞台。北侧台阶上方是工厂街。",
      "story": ["帕尔提提欧 第2章"],
      "boss": [],
      "treasures": [
        { "item": "睡眠瓶", "how": "广场左侧房间内" },
        { "item": "尖帽子", "how": "乘船在水中右侧的小岛上" },
        { "item": "醒神李子（大）", "how": "从酒馆下方码头乘船，经入口大桥下，到东侧更远的另一座小岛上岸" },
        { "item": "饰章大盾", "how": "旧钟楼入口旁边爬梯子到上层" },
        { "item": "精神坚果 / 元素长袍 / 恐惧耐性石 / 苏醒药草 / 空空的钱包", "how": "隐藏道具：情报分别来自广场右侧屋内少女、广场左侧警备兵、酒馆内工厂员工等" }
      ],
      "npcs": [
        { "name": "入口处的秃头老人（白天）", "item": "盗贼的宝石（Thieves' Gem）/ 刺痛匕首", "method": "偷窃", "note": "盗贼公会第2张职业证所需" },
        { "name": "入口处的女孩（白天）", "item": "俊敏的戒指", "method": "偷窃/购买", "note": "白天" },
        { "name": "送货员（白天）", "item": "钢铁之弓（Steel Bow）", "method": "偷窃/购买", "note": "物攻+80 命中+22" },
        { "name": "红发镇民", "item": "剧毒耐性石（Antidote Stone）", "method": "偷窃/强夺", "note": "白天在右侧、夜晚在入口" },
        { "name": "酒馆二楼阳台的老人（白天）", "item": "收割者之刃（Reaper's Blade）", "method": "偷窃/购买", "note": "强度9，被守卫挡住的阳台上，需较高等级" },
        { "name": "钟表匠（夜，酒馆）", "item": "雇佣（1000叶）", "method": "雇佣", "note": "帕尔提提欧第2章剧情" },
        { "name": "钟楼技师（断桥旁）", "item": "工人夹克 / 支线「钟楼之钟」", "method": "引导/诱惑/雇佣", "note": "支线委托人" },
        { "name": "憔悴的男性（入口，蓝西装）", "item": "支线「可爱的凯瑟琳」", "method": "引导", "note": "支线委托人" }
      ],
      "shops": ["道具店（Clockbank provisioner）；武具店与旅店在工厂街"],
      "tips": "酒馆前路灯旁有隐藏楼梯通向码头，乘船可到旧钟楼。"
    },
    {
      "id": "clockbank_industrial",
      "name": "轮敦-工厂街",
      "en": "Clockbank: Industrial District",
      "type": "town",
      "pos": [90.9, 39.6],
      "level": "18",
      "desc": "轮敦北部的工厂区，有洛克公司总部与工厂、武具店、旅店，西侧暗处藏着盗贼公会。",
      "story": ["帕尔提提欧 第2章"],
      "boss": [],
      "treasures": [
        { "item": "治愈葡萄串", "how": "工厂街左侧角落" },
        { "item": "猛砍长柄刀", "how": "洛克公司总部右侧小屋内（帕尔提提欧第2章期间可取）" },
        { "item": "暗之精灵石（特大）/ 破剑者 / 鼓鼓的钱包 / 石榴叶 / 黑暗瓶 / 沉默治疗药草 / 黑暗治疗药草", "how": "隐藏道具：情报分别来自左下角屋外少年、武器店外男性、乞丐旁警卫兵、各处工厂员工与市民" }
      ],
      "npcs": [
        { "name": "盗贼公会会长（夜）", "item": "盗贼职业证", "method": "对话", "note": "仅夜晚出现" },
        { "name": "盗贼（男，夜，公会内）", "item": "魔导短剑（Magnus Knife）", "method": "强夺/恳求", "note": "物攻+97 属攻+93" },
        { "name": "盗贼（女，夜，公会内）", "item": "启迪项链", "method": "强夺/恳求", "note": "强度6" },
        { "name": "入口处工厂员工（白天，棕帽）", "item": "水晶短剑 / 贝壳圆盾", "method": "偷窃/购买", "note": "贝壳圆盾 物防+26 属防+22 回避+9" },
        { "name": "入口处红发工厂员工（白天）", "item": "强力腰带（物攻+50）", "method": "偷窃/购买", "note": "夜晚移到旅店" },
        { "name": "武器店内红帽工厂员工", "item": "废铁（Scrap Metal）/ 鸢形盾", "method": "偷窃/购买/强夺/恳求", "note": "废铁是发明家「阿卡尔线圈」素材" },
        { "name": "律师（夜，入口）", "item": "魔导之杖（Magnus Wand）", "method": "强夺/恳求", "note": "强度7" },
        { "name": "某个王族的后裔 / 后裔的恋人", "item": "支线「王族的后裔」", "method": "对话", "note": "工厂右侧" },
        { "name": "孤单的猫", "item": "支线「可爱的凯瑟琳」目标", "method": "带领委托人前来", "note": "工厂街左侧屋外" }
      ],
      "shops": [
        "武具店：士兵之弓 11000（发明家「加速之锤」素材）、断头台之刃 24000、士兵之枪 22000、战斗之弓 21000、尖刺盾 6500、牛仔工作服 9600、迅捷斗篷 8700",
        "旅店"
      ],
      "tips": "盗贼公会入口：从工厂街入口向左，下楼梯穿过建筑拱门，入口被三个箱子半掩着。"
    },
    {
      "id": "roque_factory",
      "name": "洛克公司-工厂",
      "en": "The Roque Company: Factory",
      "type": "dungeon",
      "pos": [88.6, 36],
      "level": "18",
      "desc": "洛克公司生产蒸汽机的工厂，帕尔提提欧第2章后半的迷宫。",
      "story": ["帕尔提提欧 第2章"],
      "boss": [
        { "name": "看门狗加耐特", "en": "Garnet", "level": "18", "weakness": ["枪", "斧", "火", "雷"], "tips": "HP约23000、护盾8，单体 Boss。会挖出火之精灵石全体攻击、召唤「神秘骸骨」（弱剑/斧/弓/光）并啃骨回血；「锁定猎物」后下回合对该目标重击，尽量提前破防。后期「狂暴」每回合行动3次，此时用帕尔提提欧的「雇佣帮手-佣兵」提升全队防御，配神官回复更稳。" }
      ],
      "treasures": [
        { "item": "底力荔枝（大）", "how": "二层门右侧" },
        { "item": "7000叶", "how": "到屋顶后沿主路向西，关注右手边可走下去的侧路" },
        { "item": "繁盛的护身符", "how": "帕尔提提欧第2章通关后，从战斗区域右侧爬梯子到上层房间取箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "进入时先遭遇两名警备员（弱枪/火/雷）。"
    },
    {
      "id": "old_clocktower",
      "name": "旧钟楼",
      "en": "Old Clock Tower",
      "type": "dungeon",
      "pos": [97.3, 37.3],
      "level": "44",
      "desc": "轮敦断桥对面的废弃钟楼，高等级的短迷宫，顶层盘踞着怪鸟。",
      "story": [],
      "boss": [
        { "name": "亚耶罗巴特", "en": "Heavenwing", "level": "44", "weakness": ["剑", "枪", "斧", "弓", "雷"], "tips": "HP约92000、护盾7。会用「飞翔」「加速」封锁5个弱点中的3个，建议带猎人用强化后的「精准射击」（弓）快速破盾，或用咒术师的弓+雷。火属性攻击较痛，可装备本迷宫入口拿到的火焰护符。击败后掉落疾风之羽。" }
      ],
      "treasures": [
        { "item": "火焰护符", "how": "入口爬梯子后，钟的左侧（离入口很近，可开「遇敌减半」低等级速取）" },
        { "item": "炽天使之枪", "how": "存档点左侧楼梯→梯子到钟楼机关顶部，沿齿轮轴向南走到底" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "前往方式：轮敦酒馆前路灯旁的隐藏楼梯下到码头，乘船向南、向东穿过大桥下，再向北穿过小桥即到。"
    },
    {
      "id": "deserted_highroad",
      "name": "废弃街道",
      "en": "Deserted Highroad",
      "type": "field",
      "pos": [34.4, 89],
      "level": "45",
      "desc": "下水道深处上锁之门后的荒废道路，尽头是前往洛斯特席德的缆车站；索洛奈第4章中开门后才能进入。",
      "story": ["索洛奈 第4章"],
      "boss": [],
      "treasures": [
        { "item": "龙之锁子甲", "how": "从存档点旁下梯子，底部向左" },
        { "item": "安眠草", "how": "缆车站右下角" },
        { "item": "活力石榴（大）", "how": "下缆车后向下走" },
        { "item": "还魂橄榄（特大）", "how": "到对岸下缆车后向西上楼梯，途中宝箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "「凶猛的大鼠王」一击可打掉七八成血，护盾仅3（弱短剑/雷/光/暗），遇到优先破防，必要时用「夜之帷幕」挡物理攻击。"
    },
    {
      "id": "lostseed",
      "name": "洛斯特席德",
      "en": "Lostseed",
      "type": "town",
      "pos": [20.6, 92.2],
      "level": "45",
      "desc": "又译「遗种镇」，相传由私奔的敌国王子与公主建立，如今荒废衰败、住着被称为「器」的诡异居民，只能乘缆车抵达；索洛奈第4章目的地。",
      "story": ["索洛奈 第4章"],
      "boss": [],
      "treasures": [
        { "item": "诅咒的头盔", "how": "切换到夜晚并等到天明，挡路的少女会移开" },
        { "item": "BP/潜力回复果酱", "how": "从城镇北侧爬塔，塔顶宝箱" },
        { "item": "古代之杖 / 炫目的美术品 / 破布 / 双面之叶 / 苏醒药草", "how": "隐藏道具：情报分别来自古之器、破碎之器等居民" }
      ],
      "npcs": [
        { "name": "破败之器（入口）", "item": "月蚀短剑（Mooneater）/ 腐朽之斧 / 腐朽之剑", "method": "偷窃/购买/强夺/恳求", "note": "月蚀短剑 物攻+285 属攻+349，提升火/风属性威力" },
        { "name": "古之器（城堡出口旁）", "item": "全体还魂橄榄（Almighty Olive）", "method": "偷窃", "note": "稀有道具，成功率较低" }
      ],
      "shops": [
        "杂货/武具：私生之剑（Bastard Sword）55000（物攻+292 命中+87）、隐遁短剑（Dagger of Seclusion）55000（物攻+279 回避+88），两者需先获得「武具店商品追加」情报；遗忘之帽 13000",
        "旅店、道具店"
      ],
      "tips": "索洛奈故事通关后，叶之地支线「守卫老人&米拉的后续」需要把守卫老人带到这里的缆车站。"
    },
    {
      "id": "lostseed_castle",
      "name": "洛斯特席德城",
      "en": "Lostseed Castle",
      "type": "dungeon",
      "pos": [12.6, 94.4],
      "level": "45",
      "desc": "洛斯特席德深处的古城（分上下两层），黑蛇真正的「父亲」克洛德在此等候。",
      "story": ["索洛奈 第4章"],
      "boss": [
        { "name": "克洛德", "en": "Claude", "level": "45", "weakness": ["短剑", "斧", "杖", "雷", "暗"], "tips": "HP约68000、护盾9，分多阶段：开场「束缚骄傲之锁」封印全员主职业技能，破防才解除，所以必须靠副职业覆盖弱点；之后还会封印「攻击」指令或道具。中途换成蛇之幻影（男，弱剑/光/暗，护盾6），再召唤蛇父幻影（弱枪/短剑/斧/风/光）与蛇母幻影（弱短剑/弓/冰/光，会恐惧/昏厥），最后克洛德带着蛇之赝作（亲：弱短剑/弓/火/雷；子：弱剑/短剑/暗）登场。退场期间克洛德剩余护盾值会保留。长期战，带足 HP/SP 回复；武器大师「六器缭乱」、神官光魔法、索洛奈的短剑都很有效。" }
      ],
      "treasures": [
        { "item": "底力荔枝（大）", "how": "进城向左不远处" },
        { "item": "暗之精灵石（特大）", "how": "三岔口向左尽头" },
        { "item": "破灭凶刃（Ruinous Dagger）", "how": "三岔口向上，爬长梯上去的红色宝箱" },
        { "item": "灵敏项链", "how": "梯子左侧较隐蔽的路尽头" },
        { "item": "万病治疗药草", "how": "大楼梯背后" },
        { "item": "活力石榴（特大）", "how": "上层：瓦砾附近" },
        { "item": "27500叶", "how": "上层：石榴南侧长路尽头的小房间" },
        { "item": "完复苏果酱", "how": "上层：右侧木板区域右上角的梯子上" },
        { "item": "光之精灵石（大）", "how": "上层：存档点最左侧" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "城内怪物「动起来的铠甲」护盾6，「凶猛的大鼠王」攻击极高，注意先破防。可随时回洛斯特席德休整。"
    }
  ],

  "roads": [
    ["new_delsta", "eastern_nd_highroad"],
    ["new_delsta", "underground_waterway"],
    ["new_delsta", "theater_backstage"],
    ["new_delsta", "diamante_estate"],
    ["eastern_nd_highroad", "nd_flats"],
    ["eastern_nd_highroad", "western_cb_highroad"],
    ["nd_flats", "nd_harbor"],
    ["nd_flats", "abandoned_waterway"],
    ["nd_flats", "abandoned_village"],
    ["abandoned_village", "path_to_liphia"],
    ["path_to_liphia", "mount_liphia"],
    ["western_cb_highroad", "ships_maw"],
    ["western_cb_highroad", "southern_cb_highroad"],
    ["southern_cb_highroad", "clockbank"],
    ["southern_cb_highroad", "altar_thief"],
    ["clockbank", "clockbank_industrial"],
    ["clockbank_industrial", "roque_factory"],
    ["clockbank", "old_clocktower"],
    ["underground_waterway", "deserted_highroad"],
    ["deserted_highroad", "lostseed"],
    ["lostseed", "lostseed_castle"]
  ],

  "links": [
    { "from": "nd_flats", "region": "winterlands", "to": "southern_cape_cold_snows" },
    { "from": "western_cb_highroad", "region": "crestlands", "to": "eastern_flamechurch_pass" }
  ],

  "story": [
    {
      "title": "索洛奈 第1章：黑蛇盗贼团",
      "character": "索洛奈",
      "location": "new_delsta",
      "level": "5",
      "summary": "黑蛇盗贼团的索洛奈与皮尔洛、斯基拉奇在下水道被追杀，怀疑团内有叛徒。回到游戏厅老巢后，「蛇父」命她伪装成妓女潜入达蒙特宅邸，除掉叛徒斯基拉奇与达蒙特，却在宅邸中迎来残酷的真相。",
      "steps": [
        "下水道：迎击追兵后改走西侧路线，先向右拿守护戒指、再向下拿HP葡萄",
        "爬梯子绕到看守身后完成「偷袭」，击败出口埋伏的敌人",
        "前往后街北侧的游戏厅（黑蛇老巢）见蛇父，观看蛇母集会剧情",
        "天亮后再进游戏厅，得知叛徒是斯基拉奇，获得「偷窃」指令",
        "偷取后街存档点旁妓女的「妓女的衣服」（顺手偷武器店女性的尖锋匕首、门卫的毛皮铠甲等）",
        "前往城东北的达蒙特宅邸，偷袭门口守卫后探索，宝箱有1200叶、暗之精灵石、长剑、SP李子",
        "击败 Boss 皮尔洛，第1章完成；之后可去荒野之地「奥兹拉修」（蛇母篇）或冬之地「凛芬镇」（蛇父篇）"
      ],
      "boss": "皮尔洛（弱点：剑、光、暗；护盾5，短剑不是弱点）",
      "tips": "开场只有索洛奈一人，打 Boss 前在宅邸行商处买够 HP 葡萄。Boss 出现「下定决心」时下回合会行动2次，提前回满血或破防。"
    },
    {
      "title": "阿格妮娅 第2章：花都的希望之歌",
      "character": "阿格妮娅",
      "location": "new_delsta",
      "level": "14",
      "summary": "阿格妮娅来到花都新德尔斯塔，观看「超级明星」多尔西妮娅的公演后结识了后街蒙特雷恩酒馆的钢琴手吉尔，决定在酒馆跳舞为贫民带来希望，却招来大剧场总管拉·马尼的打压。",
      "steps": [
        "前往城西北的大剧场，发现没有门票",
        "切换到夜晚，在酒馆门口对女性使用「恳求」获得「大剧场的门票」（约需 Lv8）",
        "观看公演后前往后街吉尔的酒馆（蒙特雷恩酒馆）",
        "白天用「诱惑」带人来酒馆，至少3人即可开演；6人全部带来可得底力荔枝（中）：后街楼梯下的万事屋、酒馆东侧楼梯上的女性、旅店前的女性、大剧场旁的妻子、主城区另一酒馆附近的镇民、东新德尔斯塔街道出口附近的商人",
        "外出采买途中遇到拉·马尼，返回发现酒馆被砸",
        "闯入大剧场-后台，拿宝箱后找到拉·马尼并击败",
        "获得「希望之歌」，下一站：托托哈哈岛的特洛甫霍普"
      ],
      "boss": "总管拉·马尼（弱点：枪、短剑、火、冰、暗；护盾4）",
      "tips": "拉·马尼召唤的剧团舞者/乐手在场时会封锁其弱点，优先清小怪。诱惑失败过多会降低声望，可在酒馆花钱恢复。"
    },
    {
      "title": "奥斯瓦尔德&帕尔提提欧 交汇篇 上篇",
      "character": "奥斯瓦尔德、帕尔提提欧",
      "location": "new_delsta",
      "level": "8",
      "summary": "二人在新德尔斯塔遇到饿晕在街头的学者雷古勒斯（奥斯瓦尔德旧识）。他正在制作「天体望远镜」却把钱输光了，帕尔提提欧决定替他收购剩下的零件。",
      "steps": [
        "前置：完成奥斯瓦尔德第2章与帕尔提提欧第2章",
        "到入口附近楼梯上的酒馆听雷古勒斯说明，获得600叶",
        "白天用帕尔提提欧「购买」：酒馆吧台商人的金属加工工具（200叶）、达蒙特宅邸与大剧场之间贵族的镜子（250叶）、武器店与道具店之间女性的精密镜片（300叶）",
        "把零件交给大剧场门前的雷古勒斯，上篇完成"
      ],
      "boss": "无",
      "tips": "下篇在纹之地蒙特维斯，需两人个人故事全部通关后解锁。"
    },
    {
      "title": "帕尔提提欧 第2章：轮敦的蒸汽机",
      "character": "帕尔提提欧",
      "location": "clockbank",
      "level": "18",
      "summary": "帕尔提提欧来到东大陆最大的工业都市轮敦，想见大富豪洛克谈生意，结识了被重税压迫的擦鞋少年维尔、记者欧莉和梦想造出新型蒸汽机的工程师弗洛伊特，并帮他解决锅炉材料问题。",
      "steps": [
        "在城中遇到擦鞋少年维尔、新闻记者欧莉，前往工厂街",
        "在工厂遇到弗洛伊特，去总部被秘书沙斯蒂以「社长不在」打发",
        "工厂中锅炉爆炸后，去工厂东南的武具店，店主给予「轮敦金属（Clockite）×5」，交给弗洛伊特",
        "金属难以加工：切换到夜晚，在轮敦（下城）酒馆「雇佣」钟表匠（1000叶），带到工厂",
        "新型蒸汽机完成，在酒馆庆祝后前往工厂发布会，发现蒸汽机消失、被警备员攻击（弱枪/火/雷）",
        "探索洛克公司工厂（二层荔枝、屋顶7000叶），在深处击败沙斯蒂放出的加耐特",
        "与洛克签下以800亿叶收购蒸汽机所有权的契约；下一站：叶之地威尔格罗布"
      ],
      "boss": "看门狗加耐特（弱点：枪、斧、火、雷；护盾8）",
      "tips": "Boss 单体高输出，后期每回合3动；带神官、用「雇佣帮手-佣兵」提防御，弱点里的斧可用帕尔提提欧雇来的哈利凑数削盾。"
    },
    {
      "title": "卡丝蒂 第3章：紫色之雨的记忆",
      "character": "卡丝蒂",
      "location": "abandoned_village",
      "level": "31",
      "summary": "卡丝蒂来到荒废的无人村——旧日「济世药师团」的据点希尔里克，在同伴玛莱娅的引导下追溯两年前的往事：为救病人上山采药，以及从利菲亚山顶降下、毁灭全村的紫色之雨。",
      "steps": [
        "进村后在存档点右侧找到玛莱娅，白天对她「打听」进入回忆",
        "回忆中对药师团成员「打听」：兰迪与艾尔玛在马厩、安迪在东侧屋内、特鲁索在东侧屋外",
        "跟随回忆与特鲁索登上利菲亚山采药，救回病人",
        "回到现在，去村子广场再次对玛莱娅「打听」，回忆紫色之雨的惨剧",
        "穿过通往利菲亚山的路，攻略利菲亚山迷宫（无 Boss），沿途宝箱见地点信息",
        "山顶揭开毒雾真相，卡丝蒂想起一切；下一站：叶之地汀巴雷因"
      ],
      "boss": "无",
      "tips": "如想先探索，可之后找村口东侧的酒馆老板手动开始章节。"
    },
    {
      "title": "索洛奈 第4章（终章）：偷不走的东西",
      "character": "索洛奈",
      "location": "lostseed",
      "level": "45",
      "summary": "从父母处夺来的两把钥匙打不开项圈。索洛奈回到新德尔斯塔，循着皮尔洛墓碑上「在开始的地方等你」的刻字回到下水道，打开当初那扇门，乘缆车前往「故乡」洛斯特席德，面对一切的元凶克洛德。",
      "steps": [
        "前置：完成索洛奈第3章蛇父篇与蛇母篇",
        "回到新德尔斯塔游戏厅，闻到皮尔洛香烟的气味，前往后街的黑蛇墓地",
        "「偷袭」争夺父母之位的团员后，在皮尔洛墓前发现刻字",
        "进入下水道，用钥匙打开深处的门，经废弃街道到缆车站（龙之锁子甲在存档点旁梯子下方左侧）",
        "乘缆车抵达洛斯特席德，循着婴儿哭声前往洛斯特席德城",
        "攻略城堡上下两层，存档点北侧击败克洛德，偷走项圈钥匙",
        "通关后获得第2个 EX 技能「伪装」（Disguise）"
      ],
      "boss": "克洛德（弱点：短剑、斧、杖、雷、暗；护盾9，会召唤蛇之幻影与赝作）",
      "tips": "主职业技能会被封印直到破防，务必给每人配好副职业（尤其多张神官证）；Boss 战是4阶段长期战，带足回复。"
    }
  ],

  "sidequests": [
    {
      "name": "旅人的包",
      "en": "The Traveler's Bag",
      "location": "eastern_nd_highroad",
      "trigger": "以索洛奈作为开局主角时，离开新德尔斯塔后在东新德尔斯塔街道与旅行者阿尔对话。",
      "giver": { "label": "旅行者阿尔（西侧路旁）", "location": "eastern_nd_highroad", "poi": 8 },
      "prerequisites": ["以索洛奈为开局主角"],
      "time": "夜晚才会出现偷包的盗贼",
      "steps": [
        {
          "text": "从阿尔处向东北到路标，转入北上新德尔斯塔平原的道路；在篝火、货车和箱子旁找到眼神锐利的男子",
          "location": "eastern_nd_highroad",
          "path": 1
        },
        {
          "text": "与男子交谈并选择夺回背包，击败盗贼后取得「旅行者阿尔的包」",
          "location": "eastern_nd_highroad",
          "poi": 9,
          "caution": "盗贼弱短剑；以索洛奈开局时约 5 级即可应对。"
        },
        {
          "text": "沿原路南返，把背包交还阿尔",
          "location": "eastern_nd_highroad",
          "poi": 8
        }
      ],
      "reward": "1500叶、轻身坚果×1、治愈葡萄×3",
      "difficulty": "易",
      "sources": [
        { "label": "Siliconera · 盗贼位置与战斗", "url": "https://www.siliconera.com/how-to-retrieve-the-traveler-als-bag-in-octopath-traveler-2/" },
        { "label": "ArrPeeGeeZ · 东新德尔斯塔街道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area.html" }
      ]
    },
    {
      "name": "任性的富家子弟",
      "en": "The Bourgeois Boy",
      "location": "new_delsta",
      "trigger": "完成开局主角第1章后，与旅店旁住宅内的「任性的富家子弟」对话。",
      "giver": { "label": "任性的富家子弟（旅店旁住宅）", "location": "new_delsta", "poi": 35 },
      "prerequisites": ["完成开局主角第1章"],
      "steps": [
        {
          "text": "前往卡纳尔布莱恩东北教堂，进门后在左侧找到富家子弟的父亲",
          "location": "harborlands/canalbrine",
          "poi": 23
        },
        {
          "text": "用引导、诱惑、雇佣或结交等带人同行指令让父亲跟随",
          "location": "harborlands/canalbrine",
          "poi": 23
        },
        {
          "text": "带父亲返回新德尔斯塔旅店旁的住宅，与富家子弟交谈",
          "location": "new_delsta",
          "poi": 35
        }
      ],
      "reward": "9000叶、鹰眼坚果（大）×1",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 教堂内的父亲", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_13.html" }
      ]
    },
    {
      "name": "心累！",
      "en": "Utterly Exhausted!",
      "location": "new_delsta",
      "trigger": "完成开局主角第1章后，与大剧场对面戴橙色帽子的「精疲力尽的男性」对话。",
      "giver": { "label": "精疲力尽的男性（大剧场对面）", "location": "new_delsta", "poi": 33 },
      "prerequisites": ["完成开局主角第1章"],
      "steps": [
        {
          "text": "解法 A：找到街道另一侧半藏在树后的胡搅蛮缠女性，用偷袭、挑战、挑衅或麻醉等让她昏厥",
          "location": "new_delsta",
          "poi": 34,
          "caution": "这名女性较强，还会令我方睡眠；不宜在前期强行单挑。",
          "alternatives": ["解法 B：前往克拉克雷吉，从道具店西南的可疑商人处取得「奇迹石」，再交给精疲力尽的男性。"]
        },
        {
          "text": "解法 B 的取材点：对克拉克雷吉道具店西南的可疑商人使用偷窃、购买、恳求或强夺",
          "location": "wildlands/crackridge",
          "poi": 16
        },
        {
          "text": "观看女性昏厥后的剧情，或把奇迹石交给男性，完成委托",
          "location": "new_delsta",
          "poi": 33
        }
      ],
      "reward": "6000叶、龙之领巾×1（行动后恢复SP）",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 两种解法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_13.html" }
      ]
    },
    {
      "name": "招牌菜",
      "en": "A Devilishly Delicious Dish",
      "location": "new_delsta",
      "trigger": "完成开局主角第1章后，与新德尔斯塔主城区酒馆里的「酒馆厨师」对话。",
      "giver": { "label": "酒馆厨师（主城区酒馆）", "location": "new_delsta", "poi": 4 },
      "prerequisites": ["完成开局主角第1章"],
      "steps": [
        {
          "text": "到西轮敦街道第一座桥前的中央码头乘船，向南穿过桥下，从南端水面驶出地图进入噬船之口（危险度 34）",
          "location": "western_cb_highroad",
          "path": 11
        },
        {
          "text": "在噬船之口存档点旁爬梯子；沿右侧陆路取13500叶，取鱼饵则前往另一侧码头，穿过中间水池进入小屋",
          "location": "ships_maw",
          "path": 3
        },
        {
          "text": "从梯子上方的北侧码头向北渡水，进入小屋，从老钓鱼迷处取得「特制的鱼饵」",
          "location": "ships_maw",
          "path": 5,
          "alternatives": ["可用偷窃、购买、恳求或强夺取得鱼饵。"]
        },
        {
          "text": "返回存档点下方码头，乘船进入下方水域；支路向南渡水可到对岸拿寂静之盾（静寂之盾），主航线向东通往石英杖附近水域",
          "location": "ships_maw",
          "path": 7
        },
        {
          "text": "调查巨大鱼影并使用鱼饵，击败德鲁斯塔鱼，取得食材「德鲁斯塔鱼」",
          "location": "ships_maw",
          "poi": 9,
          "caution": "4 盾、约 5700 HP，弱枪／短剑／弓／雷；建议接近 40 级再挑战。"
        },
        {
          "text": "回新德尔斯塔主城区酒馆，把德鲁斯塔鱼交给厨师",
          "location": "new_delsta",
          "poi": 4
        }
      ],
      "reward": "5000叶、大物捕获钓竿（剑）×1、厨师的汤勺（杖）×1",
      "difficulty": "中",
      "sources": [
        { "label": "ArrPeeGeeZ · 噬船之口路线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_64.html" },
        { "label": "IGN · 鱼饵与德鲁斯塔鱼", "url": "https://www.ign.com/wikis/octopath-traveler-2/A_Devilishly_Delicious_Dish" }
      ]
    },
    {
      "name": "流连于游戏厅的男子",
      "en": "A Gambling Man",
      "location": "new_delsta",
      "trigger": "完成开局主角第1章后，与后街道路中段穿蓝裙的「担心丈夫的妻子」对话。",
      "giver": { "label": "担心丈夫的妻子（后街道路中段）", "location": "new_delsta", "poi": 36 },
      "prerequisites": ["完成开局主角第1章"],
      "time": "夜晚找游戏厅后方荷官，白天回报妻子",
      "steps": [
        {
          "text": "从后街存档点沿西北小路进入北侧游戏厅",
          "location": "new_delsta",
          "path": 9
        },
        {
          "text": "夜晚到大厅后方赌桌，从丈夫身旁的荷官处探听或收买情报「游戏厅的真相」",
          "location": "new_delsta",
          "poi": 30,
          "caution": "击晕丈夫只能暂时阻止赌博，不能完成支线。"
        },
        {
          "text": "切回白天，到后街把真相告诉担心丈夫的妻子",
          "location": "new_delsta",
          "poi": 36,
          "caution": "完成后部分夜间游戏厅客人会消失；若要拿他们的装备，请先偷取或购买。"
        }
      ],
      "reward": "召唤胜利的戒指×1（物攻+20，战斗开始时获得物攻提升）、活力石榴×1",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 荷官情报与昼夜切换", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_13.html" }
      ]
    },
    {
      "name": "保镖贝萝妮卡的后续",
      "en": "Veronica's Next Chapter",
      "location": "new_delsta",
      "trigger": "阿格妮娅第5章（终章）通关后，与新德尔斯塔旅店西侧锻炼的贝萝妮卡对话。",
      "giver": { "label": "贝萝妮卡（旅店西侧）", "location": "new_delsta", "poi": 18 },
      "prerequisites": ["完成阿格妮娅第5章"],
      "steps": [
        {
          "text": "前往日之野塞伊东区，从西口沿大街走一小段，进入西北侧的孤儿院",
          "location": "hinoeuma/sai_east",
          "path": 2
        },
        {
          "text": "对孤儿院内的普拉特的妻子使用打听或探听，获得情报「多尔西妮娅与礼物」",
          "location": "hinoeuma/sai_east",
          "poi": 3
        },
        {
          "text": "回新德尔斯塔把情报告诉贝萝妮卡，观看她给多尔西妮娅送礼的剧情",
          "location": "new_delsta",
          "poi": 18
        }
      ],
      "reward": "12000叶、保镖的绷带（盾，提升物攻/命中/会心）×1；完成后可在大剧场偷取多尔西妮娅的明星的长裙",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 孤儿院情报与前置", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_13.html" }
      ]
    },
    {
      "name": "天才发明家",
      "en": "A Genius Inventor",
      "location": "eastern_nd_highroad",
      "trigger": "进入东新德尔斯塔街道东北部的阿卡尔之家与他对话，同时获得发明家职业证。",
      "giver": { "label": "阿卡尔（东北部阿卡尔之家）", "location": "eastern_nd_highroad", "poi": 5 },
      "steps": [
        {
          "text": "从路标沿东路向东，在中段向北转入阿卡尔之家；调查屋内展示柜可核对每项发明的素材",
          "location": "eastern_nd_highroad",
          "path": 4
        },
        {
          "text": "必中瞄准镜①：在新德尔斯塔武具店购买「狙击耳环」",
          "location": "new_delsta",
          "poi": 7
        },
        {
          "text": "必中瞄准镜②：在卡纳尔布莱恩武具店购买「会心耳环」",
          "location": "harborlands/canalbrine",
          "poi": 9
        },
        {
          "text": "属性炸弹瓶：准备火、冰、雷之精灵石，并在康宁湾东北海滩西北端宝箱取得「彩虹玻璃瓶」",
          "location": "harborlands/conning_creek",
          "poi": 16
        },
        {
          "text": "锡号角①：准备底力荔枝，并在韦尔格罗夫百货商店二楼夜晚从商人处取得「锡玩具」",
          "location": "leaflands/wellgrove",
          "poi": 8,
          "caution": "完成帕尔提提欧第3章后才会开放百货商店。"
        },
        {
          "text": "锡号角②：在无名之乡入口东侧，让挡路兽人昏厥后开启宝箱取得「神话之角」",
          "location": "totohaha/nameless_village",
          "poi": 4
        },
        {
          "text": "加速之锤①（完成三项发明后出现）：在轮敦工厂街武具店购买「士兵之弓」",
          "location": "clockbank_industrial",
          "poi": 12
        },
        {
          "text": "加速之锤②：在塞伊武具店购买「大刀」；先夜晚探听道路东侧士兵，解锁新商品",
          "location": "hinoeuma/sai",
          "poi": 10
        },
        {
          "text": "加速之锤③：在斯托姆黑尔东侧武具店购买「守护者之斧」",
          "location": "winterlands/stormhail",
          "poi": 15
        },
        {
          "text": "阿卡尔线圈①：从轮敦工厂街武具店内红帽工厂员工处取得「废铁」",
          "location": "clockbank_industrial",
          "poi": 12
        },
        {
          "text": "阿卡尔线圈②：夜晚进入洛克岛酒馆旁民居，从工厂女工处取得「古代齿轮」",
          "location": "harborlands/roque_island",
          "poi": 11
        },
        {
          "text": "阿卡尔线圈③：到未完工隧道旧矿车旁，沿木板坡道下到下层，检查坡底左侧岩壁的隐藏通道并开箱取得「天然磁石」，无需击败 Boss",
          "location": "wildlands/unfinished_tunnel",
          "poi": 2
        },
        {
          "text": "把各项素材带回展示柜完成七项发明，再与阿卡尔交谈，解锁奥义「万能工具」",
          "location": "eastern_nd_highroad",
          "poi": 5
        }
      ],
      "reward": "10000叶、机械礼帽×1（唯一带命中加成的头盔）、发明家奥义「万能工具」",
      "difficulty": "难",
      "sources": [
        { "label": "ArrPeeGeeZ · 全部发明素材", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_28.html" },
        { "label": "ArrPeeGeeZ · 明之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_13.html" }
      ]
    },
    {
      "name": "可爱的凯瑟琳",
      "en": "My Beloved Catharine",
      "location": "clockbank",
      "trigger": "完成开局主角第1章后，与轮敦入口西侧穿蓝西装的「憔悴的男性」对话。",
      "giver": { "label": "憔悴的男性（轮敦入口西侧）", "location": "clockbank", "poi": 4 },
      "prerequisites": ["完成开局主角第1章"],
      "steps": [
        {
          "text": "用引导、诱惑、雇佣或结交等带人同行指令让憔悴的男性跟随",
          "location": "clockbank",
          "poi": 4
        },
        {
          "text": "带他到轮敦工厂街，从旅店一直向西走，与屋外的「孤单的猫」交谈",
          "location": "clockbank_industrial",
          "poi": 4
        }
      ],
      "reward": "12000叶、凯特林的木天蓼×1",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 猫的位置", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_13.html" }
      ]
    },
    {
      "name": "钟楼之钟",
      "en": "For Whom the Clock Tower Tolls",
      "location": "clockbank",
      "trigger": "完成开局主角第1章后，与轮敦断桥旁的「钟楼技师」对话。",
      "giver": { "label": "钟楼技师（断桥旁）", "location": "clockbank", "poi": 13 },
      "prerequisites": ["完成开局主角第1章"],
      "steps": [
        {
          "text": "用引导、诱惑、雇佣或结交等指令让钟楼技师跟随，全程保持他在同行队伍中",
          "location": "clockbank",
          "poi": 13
        },
        {
          "text": "到断桥对面的酒馆前，从路灯旁不显眼的楼梯下到码头",
          "location": "clockbank",
          "path": 9
        },
        {
          "text": "乘船先向南，再向东穿过大桥下，随后向北穿过小桥，抵达西北侧旧钟楼（危险度 44）",
          "location": "clockbank",
          "path": 10,
          "caution": "陆路断桥无法通过，必须绕水路；建议约 45 级并准备弓与雷属性攻击。"
        },
        {
          "text": "入口爬梯到大钟，先拿左侧火焰护符；从右侧两段楼梯到存档点，可再走左侧楼梯和齿轮轴拿炽天使之枪",
          "location": "old_clocktower",
          "path": 3
        },
        {
          "text": "回存档点爬梯到顶层，击败亚耶罗巴特",
          "location": "old_clocktower",
          "poi": 5,
          "caution": "7 盾，完整弱点为剑／枪／斧／弓／雷；开场封锁前三项，先用弓或雷破防，之后还会再次封锁。"
        },
        {
          "text": "带技师到击败亚耶罗巴特的顶层，同一处地面中央的齿轮会触发修钟剧情。不要回取枪途中的齿轮。",
          "location": "old_clocktower",
          "poi": 9
        }
      ],
      "reward": "10000叶、精神坚果（特大）×1",
      "difficulty": "难",
      "sources": [
        { "label": "ArrPeeGeeZ · 旧钟楼道路与 Boss", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_15.html" },
        { "label": "IGN · 钟楼之钟战斗准备", "url": "https://www.ign.com/wikis/octopath-traveler-2/For_Whom_the_Clock_Tower_Tolls" }
      ]
    },
    {
      "name": "王族的后裔",
      "en": "Descended from Royalty",
      "location": "clockbank_industrial",
      "trigger": "完成开局主角第1章后，与轮敦工厂街洛克公司工厂入口东侧的「某个王族的后裔」对话。",
      "giver": { "label": "某个王族的后裔（工厂入口东侧）", "location": "clockbank_industrial", "poi": 9 },
      "prerequisites": ["完成开局主角第1章"],
      "steps": [
        {
          "text": "解法 A：到无人村东侧放梯凳的屋子，从村民处取得「尼克斯王室的家谱」；白天在屋内，夜晚在村中央",
          "location": "abandoned_village",
          "poi": 10,
          "alternatives": ["可用偷窃、购买、恳求或强夺取得家谱。"]
        },
        {
          "text": "解法 B：到蒙特维斯大图书馆，经一楼东侧楼梯下到地下一层，再下最底层，向历史学家探听「尼克斯王室的历史」",
          "location": "crestlands/montwise_library",
          "poi": 15,
          "alternatives": ["也可用收买、打听或揭穿取得情报；家谱与历史情报任选一种即可。"]
        },
        {
          "text": "把家谱或历史情报交给工厂街的后裔，完成委托",
          "location": "clockbank_industrial",
          "poi": 9
        }
      ],
      "reward": "6000叶、抗魔坚果（大）×1",
      "difficulty": "中",
      "sources": [
        { "label": "ArrPeeGeeZ · 家谱与历史两种解法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_13.html" }
      ]
    }
  ],

  "items": [
    { "name": "盗贼职业证", "en": "Thief License", "type": "职业证", "location": "clockbank_industrial", "how": "夜晚在工厂街盗贼公会与会长对话获得第1张；第2张交「盗贼的宝石」（白天偷轮敦入口秃头老人）；第3张交「盗贼王的青色宝玉」（分隔之海「女帝号沉船」宝箱，需船）", "effect": "副职业：盗贼" },
    { "name": "传承之证-发明家", "en": "Inventor License", "type": "职业证", "location": "eastern_nd_highroad", "how": "进入东北部阿卡尔之家与阿卡尔对话即得", "effect": "隐藏职业：发明家，技能不耗SP、按冷却使用" },
    { "name": "盗贼的宝石", "en": "Thieves' Gem", "type": "其他", "location": "clockbank", "how": "白天从轮敦入口处的秃头老人身上偷窃", "effect": "换取第2张盗贼职业证" },
    { "name": "尖锋匕首", "en": "Needle Dagger", "type": "武器", "location": "new_delsta", "how": "白天偷窃新德尔斯塔武器店内的女性；后街墓地少年也有隐藏道具情报", "effect": "物攻+25 速度+6，开局索洛奈的主力武器" },
    { "name": "禁忌短剑", "en": "Forbidden Dagger", "type": "武器", "location": "new_delsta", "how": "游戏厅金库宝箱，需先让金库看守昏厥", "effect": "物攻+305 属攻+295 物防-120" },
    { "name": "物理腰带", "en": "Physical Belt", "type": "饰品", "location": "new_delsta", "how": "游戏厅金库宝箱，需先让金库看守昏厥" },
    { "name": "魔导短剑", "en": "Magnus Knife", "type": "武器", "location": "clockbank_industrial", "how": "夜晚强夺/恳求盗贼公会内的男盗贼；也可在新德尔斯塔武具店以20000叶购买（需先获得商品追加情报）", "effect": "物攻+97 属攻+93" },
    { "name": "明星的长裙", "en": "Star's Gown", "type": "防具", "location": "new_delsta", "how": "完成支线「保镖贝萝妮卡的后续」后，在大剧场偷窃/强夺多尔西妮娅", "effect": "物防+155 属防+180 回避+80" },
    { "name": "历战之盾", "en": "Battle-Tested Shield", "type": "防具", "location": "new_delsta", "how": "阿格妮娅故事通关后，偷窃/强夺旅店左侧（白天）或大剧场的贝萝妮卡" },
    { "name": "保镖的绷带", "en": "Bodyguard's Vantage", "type": "防具", "location": "new_delsta", "how": "支线「保镖贝萝妮卡的后续」奖励", "effect": "盾，提升物攻、命中、会心" },
    { "name": "大物捕获钓竿", "en": "Master Rod", "type": "武器", "location": "new_delsta", "how": "支线「招牌菜」奖励", "effect": "剑，物攻约200并附带额外效果" },
    { "name": "厨师的汤勺", "en": "Chef's Ladle", "type": "武器", "location": "new_delsta", "how": "支线「招牌菜」奖励", "effect": "杖，属攻约200并附带额外效果" },
    { "name": "龙之领巾", "en": "Dragon's Scarf", "type": "饰品", "location": "new_delsta", "how": "支线「心累！」奖励", "effect": "行动后恢复SP" },
    { "name": "召唤胜利的戒指", "en": "Victory Ring", "type": "饰品", "location": "new_delsta", "how": "支线「流连于游戏厅的男子」奖励", "effect": "物攻+20，战斗开始时获得物攻提升" },
    { "name": "机械礼帽", "en": "Mechanical Top Hat", "type": "防具", "location": "eastern_nd_highroad", "how": "完成支线「天才发明家」全部发明", "effect": "唯一带命中加成的头盔" },
    { "name": "冰霜之斧", "en": "Frost Axe", "type": "武器", "location": "abandoned_waterway", "how": "击败蠢动的大花后打开的宝箱", "effect": "物攻+110 速度+30，提升冰属性攻击威力" },
    { "name": "剧毒耐性石", "en": "Antidote Stone", "type": "饰品", "location": "abandoned_waterway", "how": "最底层中央码头东侧瀑布后的宝箱；轮敦红发镇民身上也有", "effect": "防止中毒，单挑（挑战/强夺）利器" },
    { "name": "绚烂装饰的短剑", "en": "Ornate Dagger", "type": "武器", "location": "western_cb_highroad", "how": "夜晚强夺/恳求两座桥之间的「微笑的女性」（强度7）", "effect": "物攻+281 命中+91" },
    { "name": "钢铁之弓", "en": "Steel Bow", "type": "武器", "location": "clockbank", "how": "白天偷窃/购买轮敦右侧戴绿帽的送货员", "effect": "物攻+80 命中+22" },
    { "name": "强力腰带", "en": "Mighty Belt", "type": "饰品", "location": "clockbank_industrial", "how": "白天偷窃/购买工厂街入口的红发工厂员工（夜晚在旅店）", "effect": "物攻+50" },
    { "name": "士兵之弓", "en": "Soldier's Bow", "type": "武器", "location": "clockbank_industrial", "how": "工厂街武具店 11000叶", "effect": "物攻+67 会心+18；发明家「加速之锤」素材" },
    { "name": "废铁", "en": "Scrap Metal", "type": "其他", "location": "clockbank_industrial", "how": "工厂街武具店内戴红帽的工厂员工（昼夜皆在，偷窃/购买/强夺/恳求均可）", "effect": "发明家「阿卡尔线圈」素材" },
    { "name": "尼克斯王室的家谱", "en": "Nyx Royal Family Tree", "type": "其他", "location": "abandoned_village", "how": "无人村东侧屋内村民（偷窃/购买3000叶/恳求/强夺）", "effect": "支线「王族的后裔」所需" },
    { "name": "火焰护符", "en": "Inferno Amulet", "type": "饰品", "location": "old_clocktower", "how": "旧钟楼入口爬梯子后钟的左侧宝箱", "effect": "减轻火属性伤害，对亚耶罗巴特很有用" },
    { "name": "炽天使之枪", "en": "Seraphim Spear", "type": "武器", "location": "old_clocktower", "how": "旧钟楼存档点左侧→机关顶部沿齿轮轴向南的宝箱", "effect": "物攻+296 速度+96，攻击时概率使目标属攻下降2回合；仅此一把" },
    { "name": "寂静之盾", "en": "Shield of Serenity", "type": "防具", "location": "ships_maw", "how": "又称静寂之盾；噬船之口下方水域对岸（南岸）的金色宝箱" },
    { "name": "石英杖", "en": "Quartz Rod", "type": "武器", "location": "ships_maw", "how": "噬船之口存档点下方码头沿水域向东，北岸的金色宝箱" },
    { "name": "幻象之弓", "en": "Mirage Bow", "type": "武器", "location": "southern_cb_highroad", "how": "乘船向北进峡谷，右侧小洞内宝箱" },
    { "name": "龙之锁子甲", "en": "Dragon Mail", "type": "防具", "location": "deserted_highroad", "how": "废弃街道存档点下楼梯左侧宝箱（索洛奈第4章后可进入）", "effect": "物防+195 属防+105，减轻火属性伤害" },
    { "name": "破灭凶刃", "en": "Ruinous Dagger", "type": "武器", "location": "lostseed_castle", "how": "洛斯特席德城三岔口向上爬长梯的红色宝箱", "effect": "物攻+317 命中-75，攻击时低概率即死" },
    { "name": "灵敏项链", "en": "Sprightly Necklace", "type": "饰品", "location": "lostseed_castle", "how": "洛斯特席德城长梯左侧隐蔽小路尽头宝箱" },
    { "name": "月蚀短剑", "en": "Mooneater", "type": "武器", "location": "lostseed", "how": "偷窃/购买/强夺/恳求洛斯特席德入口的「破败之器」", "effect": "物攻+285 属攻+349，提升火/风属性攻击威力" },
    { "name": "私生之剑", "en": "Bastard Sword", "type": "武器", "location": "lostseed", "how": "洛斯特席德武具店 55000叶（需商品追加情报）", "effect": "物攻+292 命中+87" },
    { "name": "隐遁短剑", "en": "Dagger of Seclusion", "type": "武器", "location": "lostseed", "how": "洛斯特席德武具店 55000叶（需商品追加情报）", "effect": "物攻+279 回避+88" }
  ],

  "jobs": [
    { "name": "盗贼", "en": "Thief", "location": "clockbank_industrial", "how": "夜晚前往轮敦-工厂街盗贼公会（入口左侧下楼梯，穿过拱门，被三个箱子挡住的入口），与会长对话得第1张；交「盗贼的宝石」得第2张；交女帝号沉船的「盗贼王的青色宝玉」得第3张" },
    { "name": "发明家", "en": "Inventor", "location": "eastern_nd_highroad", "how": "进入东新德尔斯塔街道东北部的阿卡尔之家与他对话即获得职业证（仅1张）；初始拥有2个技能，其余技能需通过支线「天才发明家」收集素材制作" }
  ],

  "tips": [
    "索洛奈白天「偷窃」、夜晚「偷袭」；开局在新德尔斯塔把可偷的装备（尖锋匕首、毛皮铠甲、皮革头盔、俊敏的戒指、守护耳环、圆盾）全拿一遍，前期非常轻松。偷窃前记得存档，失败多次会降低声望。",
    "新德尔斯塔平原的黑市只在夜晚开放且商品随机，反复切换昼夜即可刷新；中级精灵石、扩散剂、噩梦瓶都很实用。",
    "游戏厅金库看守强度较高，可等等级上来后再用偷袭/挑战/挑衅/麻醉等使其昏厥，拿禁忌短剑、物理腰带、40000叶。部分游戏厅夜间客人在完成「流连于游戏厅的男子」后会消失，想要他们的装备（断手者、战斧、毛皮长袍等）请先拿。",
    "旧钟楼入口的火焰护符离入口极近，可带学者被动「遇敌减半」低等级速取；炽天使之枪是全游戏仅此一把的强力长枪。",
    "带索洛奈去南轮敦街道的盗公子祭坛习得 EX 技能「夜之帷幕」，可让敌人下一次物理攻击落空，对付后期高攻杂兵（如凶猛的大鼠王）很有效。",
    "被遗弃的水路的剧毒耐性石、轮敦红发镇民身上的剧毒耐性石都能防中毒，适合光的「挑战」与奥斯瓦尔德的「强夺」单挑。",
    "终盘可回来收集：明星的长裙（完成贝萝妮卡后续）、月蚀短剑、破灭凶刃、龙之锁子甲、洛斯特席德武具店的55000叶武器。",
    "发明家素材分布在全世界多个地区，建议拿到职业证后随主线推进顺路收集。"
  ]
});
