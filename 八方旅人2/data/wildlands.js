OT2.addRegion({
  "id": "wildlands",
  "name": "荒野之地",
  "en": "Wildlands",
  "continent": "west",
  "levelRange": "1-50",
  "starter": "帕尔提提欧（商人）",
  "intro": "荒野之地位于西大陆东北部，是寸草不生的火山岩荒原，地下埋藏着丰富矿藏，也是商人帕尔提提欧的故乡。南部是银矿小镇欧兹拉修，北部有建在峡谷上、月影教团信徒聚居的克拉克里奇，以及传说大魔导士达克斯特长眠之地附近的偏远村落格拉维尔。地区从序盘（欧兹拉修周边1~11级）延伸到终盘（格拉维尔周边45~50级），并藏有商人公会、武器大师与多个高难度可选迷宫。",
  "highlights": [
    "格拉维尔的退休铁匠波尔塔：带任意一把「生锈的武器」即可解锁隐藏职业武器大师，集齐6把神器奖励贤王之盾",
    "西克拉克里奇荒道悬崖上的商人公会可获得商人职业证；南克拉克里奇荒道隐藏的绅商伯祭坛可解锁帕尔提提欧EX技能",
    "白色幽谷（危险度50）的深渊之物：掉落灾厄之眼，支线奖励姐妹护符",
    "隐藏事件：夜晚在格拉维尔村口等到黎明，对出现的少年使用「胁迫」可打倒「影之少年」并拾取日影之杖",
    "未完成隧道：发明家素材「天然磁石」与削弱护符（万口怪守护）",
    "克拉克里奇NPC可偷到岩石切割斧、守护者之斧、碎石剑等中期强力武器，以及跨区支线关键道具「奇迹之石」"
  ],
  "locations": [
    {
      "id": "oresrush",
      "name": "欧兹拉修",
      "en": "Oresrush",
      "type": "town",
      "pos": [18.6, 79.6],
      "level": "1",
      "desc": "帕普与罗克建立的银矿小镇、帕尔提提欧的故乡；帕尔提提欧第1章与索洛奈第2章（母亲篇）的舞台。",
      "story": ["帕尔提提欧 第1章", "索洛奈 第2章（母亲篇）", "帕尔提提欧 第4章（尾声）"],
      "boss": [],
      "treasures": [
        { "item": "轻钱袋（Light Coin Pouch）", "how": "帕尔提提欧家一楼最里面的房间宝箱" },
        { "item": "速度增强果实（Light Nut）", "how": "走旅店后方楼梯上屋顶，再从道具店屋顶下阶，取柜台后的宝箱。" },
        { "item": "还魂橄榄（Olive of Life）", "how": "隐藏物品：探听入口大水桶下的NPC，位于北侧" },
        { "item": "糖果（Candy）", "how": "隐藏物品：探听北侧小孩，位于旅店外" },
        { "item": "活力戒指（Empowering Ring）", "how": "隐藏物品：夜晚收买酒馆外的男子，位于其南侧" }
      ],
      "npcs": [
        { "name": "帕普（Papp）", "item": "旅人斗篷（Traveler's Mantle）、抵抗果实M（Resistant Nut (M)）", "method": "偷窃/购买", "note": "帕尔提提欧的父亲；探听可得「廉价雇佣」情报" },
        { "name": "道具店南侧的女子", "item": "滋养果实（Nourishing Nut）", "method": "偷窃", "note": "探听可得旅店打折情报" },
        { "name": "牧场主（栅栏另一侧）", "item": "精准耳环（Unerring Earring）、卫兵巨弓（Guard's Greatbow）", "method": "偷窃/购买/引导/诱惑", "note": "精准耳环是发明家技能「会心瞄准镜」素材；引导/诱惑强度6，技能「二段突击」（枪），无可探听情报" },
        { "name": "酒馆店员", "item": "活力耳环（Empowering Earring）、清爽果酱（Refreshing Jam）", "method": "偷窃/购买", "note": "昼夜皆在；强度5，技能「回旋踢」" },
        { "name": "退休矿工（武器店内）", "item": "坚固的十字镐（Sturdy Pickaxe）", "method": "购买", "note": "购买5500叶（偷窃率很低，不可强夺，也可恳求）；冬之地支线「石中剑」取得生锈的剑所需" },
        { "name": "内德/妮基/哈里（Ned/Nikki/Harry）", "item": "支线「征求好笑话」所需情报", "method": "探听/收买", "note": "内德在酒馆，妮基在旅店上方阳台，哈里在旅店左侧楼梯旁、通往铸造厂的路边（昼夜皆在）" },
        { "name": "老人（昼）", "item": "醒神李子M（Inspiriting Plum (M)）、治愈葡萄M（Healing Grape (M)）", "method": "偷窃/探听", "note": "探听可得隐藏的重钱袋（位于铸造厂）" },
        { "name": "男子（昼）", "item": "非力之花、石头、锐利的石头", "method": "偷窃/探听", "note": "探听可得隐藏的短弓（位于铸造厂）" }
      ],
      "shops": [
        "武器店：银剑（速度+13）、库克力弯刀、骨枪、巨弓、青铜盾、羽毛帽、旅人斗篷、银坠饰（属攻+10）等",
        "道具店：治愈葡萄、醒神李子、还魂橄榄、清醒/觉醒药草及调合素材"
      ],
      "tips": "声望恢复需4500叶。帕尔提提欧第1章中小镇会以16年前、8年前、萧条期等多个时代登场。夜晚在旅店与隔壁建筑之间的NPC收买3000叶可得「新装备上架」。"
    },
    {
      "id": "oresrush_foundry",
      "name": "欧兹拉修铸造厂",
      "en": "Oresrush: Foundry",
      "type": "town",
      "pos": [15.5, 77.5],
      "level": "7",
      "desc": "镇北的旧铸造厂，奴隶商人在此开设赌命的「死亡之桌」，索洛奈第2章母亲篇的关键地点。",
      "story": ["索洛奈 第2章（母亲篇）"],
      "boss": [],
      "treasures": [
        { "item": "被偷的货物（Stocked Goods）", "how": "在铸造厂左侧找到带木门廊的住屋，让正门前的粗鲁商人失去行动能力，再进屋开箱；支线「被盗的货物」道具" },
        { "item": "重钱袋（Heavy Coin Pouch）", "how": "隐藏物品：探听欧兹拉修镇内白天的老人后出现在铸造厂" },
        { "item": "短弓（Short Bow）", "how": "隐藏物品：探听欧兹拉修镇内白天的男子后出现在铸造厂" }
      ],
      "npcs": [
        { "name": "粗鲁商人（Boorish Merchant）", "item": "睡眠粉瓶（睡眠の瓶詰）、幻惑之叶（まやかしの葉）", "method": "挑战", "note": "昼夜都在；挡住藏赃物的房屋，打昏后可进入" }
      ],
      "shops": [],
      "tips": "铸造厂内没有商店与旅店（补给回欧兹拉修镇内）。索洛奈第2章前入口封闭，剧情后直到索洛奈全篇完成前再次关闭。"
    },
    {
      "id": "silver_mine",
      "name": "银矿 / 银矿遗址",
      "en": "Silver Mine / Abandoned Silver Mine",
      "type": "field",
      "pos": [25.8, 80.7],
      "level": "1~2",
      "desc": "欧兹拉修东侧的银矿。「银矿」只在帕尔提提欧第1章回忆中（夜晚）出现，现代变为结构扩大的「银矿遗址」，深处通往吉夫宅邸。",
      "story": ["帕尔提提欧 第1章"],
      "boss": [],
      "treasures": [
        { "item": "治愈葡萄（Healing Grape）", "how": "第1章回忆时期，从入口走左侧木坡上第二层，沿平台向右取箱。" },
        { "item": "500叶", "how": "现代遗址入口存档点往右走低层小路，到矿车附近取箱。" },
        { "item": "启迪戒指（Enlightening Ring）", "how": "沿木坡上到自下数第二层，进入最右端破木板的矿口，向右穿过暗道。出洞后过木板，再爬梯开箱。" },
        { "item": "光之精灵石（Light Soulstone）", "how": "沿坡道到顶，先上左侧梯子取箱，再回来过铁轨。" },
        { "item": "醒神李子（Inspiriting Plum）", "how": "沿铁轨跨过峡谷，从东端下木坡，坡脚向右到矿壁凹处。取箱后回到桥头。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "过铁轨桥后，从两支火把之间穿过短隧道，出洞再沿宅邸门前的弯坡上行。"
    },
    {
      "id": "giffs_manse",
      "name": "吉夫宅邸",
      "en": "Giff's Manse",
      "type": "dungeon",
      "pos": [27.3, 74.5],
      "level": "5",
      "desc": "恶棍吉夫的豪宅，帕尔提提欧第1章的迷宫。",
      "story": ["帕尔提提欧 第1章"],
      "boss": [
        { "name": "恶棍头目吉夫", "en": "Giff", "level": "5~6", "weakness": ["枪", "短剑", "斧", "冰"], "tips": "HP约1050、4盾，带两名手下：手下I（弱点：短剑、弓、火、冰，1盾）、手下II（弱点：枪、短剑、斧、冰，2盾）。先用弓/枪/火击倒手下，再集中攻击吉夫。帕尔提提欧本身有枪、弓、火，可在镇上雇佣持斧或短剑的NPC补足；冰弱点需靠宅邸内冰之哨兵掉落的冰之精灵石（掉率约4%）。Boss前有存档点与商人，可买长枪与铜胸甲。掉落银锭。" }
      ],
      "treasures": [
        { "item": "治愈葡萄（Healing Grape）", "how": "玄关右侧的房间" },
        { "item": "小块银矿（Small Silver Ore）", "how": "喷水庭院东北侧双扇门后的房间" },
        { "item": "青铜盾（Bronze Shield）", "how": "进入喷水庭院后贴左侧栏杆走，取西侧靠前的平台上的宝箱" },
        { "item": "皮盔（Leather Helm）", "how": "从庭院东侧上楼，沿走廊往西的第二个房间" }
      ],
      "npcs": [],
      "shops": ["二楼西端门厅左侧有旅行商人，右侧有存档点；从中央门进入楼梯厅，再上中央楼梯到吉夫的房间"],
      "tips": "敌人2~3级：冰之哨兵（弱点：枪、斧、杖、火）、看门犬、蛋雏等。"
    },
    {
      "id": "south_oresrush_wilds",
      "name": "南欧兹拉修荒道",
      "en": "Southern Oresrush Wilds",
      "type": "field",
      "pos": [18.3, 85],
      "level": "5/8/11",
      "desc": "欧兹拉修南侧荒道，南通日之野北琉砂原，西接叶之地南库罗普提尔森道。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "雷之精灵石（Thunder Soulstone）", "how": "北琉砂原出口以北，穿过主路东侧被岩壁遮住的小径" },
        { "item": "无名之剑（Nameless Sword）", "how": "进城坡道西侧与坡道平行的支路尽头" },
        { "item": "勇气药草（Herb of Valor）", "how": "从风车旁的存档点横穿中央空地，走西北侧的崖台小路" },
        { "item": "2000叶", "how": "风车东南的粗石阶旁，从石拱穿进岩壁后方开箱" }
      ],
      "npcs": [
        { "name": "阿尔（Al）", "item": "支线「旅人的包袱」", "method": "对话", "note": "仅在帕特提欧是初始主角时出现在这里。借由对话接取委托，再找拿走包的盗贼。" }
      ],
      "shops": [],
      "tips": "序盘往返叶之地与日之野的通道。"
    },
    {
      "id": "crackridge_anchorage",
      "name": "克拉克里奇港停泊所",
      "en": "Crackridge Harbor: Anchorage",
      "type": "port",
      "pos": [21.9, 61],
      "level": "5/8/11",
      "desc": "荒野之地的港口停泊所，连接叶之地东库罗普提尔森道与南克拉克里奇荒道，取得船后可由此出海。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "库克力弯刀（Kukri）", "how": "从森道侧主路走过北向吊桥岔口，到东端向南绕上能俯瞰港口的崖台。" },
        { "item": "治愈葡萄M（Healing Grape (M)）", "how": "从东库罗普提尔森道进入港口地图，在第一处北岔穿岩口到头。" },
        { "item": "毒粉瓶（Bottle of Poison Dust）", "how": "从港口坡道上端继续北走，向西过大吊桥，再到北侧岔口。向东过短木桥后沿崖到宝箱。" }
      ],
      "npcs": [
        { "name": "可疑的男子（Suspicious Man）", "item": "凤凰扇（Phoenix Fan）", "method": "偷窃/购买", "note": "日之野支线「库国的宝物」所需宝物之一" },
        { "name": "巴雷（Bale）", "item": "—", "method": "—", "note": "奥斯瓦尔德第1、2章完成后作为NPC出现" }
      ],
      "shops": [],
      "tips": "游戏内此处西侧连接东库罗普提尔森道、北侧连接克拉克里奇荒道一带。夜晚有私奔的汀巴雷因贵族女子等可疑人物。"
    },
    {
      "id": "south_crackridge_wilds",
      "name": "南克拉克里奇荒道",
      "en": "Southern Crackridge Wilds",
      "type": "field",
      "pos": [17.5, 52.6],
      "level": "20/28/34",
      "desc": "港口北侧的荒道，西侧有未完成隧道入口，东侧隐藏着绅商伯祭坛，东北通往西克拉克里奇荒道。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "活力荔枝（Empowering Lychee）", "how": "从港口方向进荒道，沿两段弯石阶上平台，爬左侧长木梯，再走上层崖台短路。" },
        { "item": "喧嚣药草（Herb of Clamor）", "how": "沿南口石阶上到工地，从轨道西端折向西南，沿石壁短路开箱。" },
        { "item": "6400叶", "how": "从工地沿轨道桥向东，在桥上从靠南侧的木梯下到架空木平台，在桥柱旁取箱。" },
        { "item": "暗之精灵石M（Shadow Soulstone (M)）", "how": "在铁轨桥东端折向南，下石阶到两座矿洞前，沿崖路进右侧第二座矿洞，宝箱在洞内。" }
      ],
      "npcs": [
        { "name": "监工（Overseer）", "item": "—", "method": "挑战", "note": "挡在未完成隧道入口，需挑战/挑衅/伏击打昏" }
      ],
      "shops": [],
      "tips": "奶油咩咩（Buttermeep）在此出没，可收取较多叶子。"
    },
    {
      "id": "unfinished_tunnel",
      "name": "未完成隧道",
      "en": "Unfinished Tunnel",
      "type": "dungeon",
      "pos": [11.6, 50.7],
      "level": "34",
      "desc": "被怪物入侵而停工的矿道，可选迷宫，支线「洞窟里的怪物」的舞台。",
      "story": [],
      "boss": [
        { "name": "万口怪", "en": "Manymaws", "level": "34~40", "weakness": ["剑", "斧", "杖", "火"], "tips": "HP约47500，盾6→8。第一阶段弱点剑/斧/杖/火；使用「突变」后变为枪、斧、弓、杖、冰。专精状态异常：开场与被击破后用「恶臭」施加毒/盲/睡眠/混乱，还有「毒息」「异变」（沉默），后期蓄力「腐臭」。带足异常回复（卡丝蒂调合、免疫之叶）与防异常饰品，用多段攻击快速击破。掉落复苏果酱；击败后约3%几率作为随机遇敌出现可捕获。" }
      ],
      "treasures": [
        { "item": "天然磁石（Natural Magnetite）", "how": "从旧矿车旁的木板坡道去下层，沿左侧岩壁到短梯，上到主轨下方的平台开红金箱。可在戴特摩尔战前取得，是发明家潜能激发线圈的素材。" },
        { "item": "削弱护符（Enfeebling Amulet）", "how": "万口怪身后" },
        { "item": "复苏果酱（Revitalizing Jam）", "how": "入口铁轨向西到底，上尽头梯子" },
        { "item": "还魂橄榄M（Olive of Life (M)）", "how": "铁轨南下到旧矿车后取右边岔路" },
        { "item": "清醒之石（Clarity Stone）", "how": "继续沿铁轨南下，下台阶后取南侧坡道" },
        { "item": "药草精华（Herb Elixir）", "how": "深处过轨道桥后沿梯子上去" },
        { "item": "2100叶 / 13500叶", "how": "工头北侧上坡取2100叶；深处轨道桥之前往北岔取13500叶" }
      ],
      "npcs": [
        { "name": "工头（Foreman）", "item": "支线「洞窟里的怪物」", "method": "—", "note": "进入隧道后自动接取" }
      ],
      "shops": [],
      "tips": "致敬前作的废弃矿山。敌人为野生鼹鼠王、古代鸟人、血腥公牛等，约30~35级。"
    },
    {
      "id": "altar_of_trader",
      "name": "绅商伯祭坛",
      "en": "Altar of the Trader",
      "type": "shrine",
      "pos": [27.5, 51.2],
      "level": "20/28/34",
      "desc": "供奉绅商伯比菲尔冈（Bifelgan）的守护神祭坛，帕尔提提欧在队时调查神像可解锁EX技能。",
      "story": [],
      "boss": [],
      "treasures": [],
      "npcs": [],
      "shops": [],
      "tips": "在南克拉克里奇荒道的轨道桥东端向南下石阶，进入右侧第二座矿洞。暗之精灵石宝箱旁的暗道通往祭坛。帕尔提提欧可获得EX技能「Negotiate Schedule」（与行动顺序相关的交涉技）。商人公会会长也说祭坛就在这一带。"
    },
    {
      "id": "west_crackridge_wilds",
      "name": "西克拉克里奇荒道",
      "en": "Western Crackridge Wilds",
      "type": "field",
      "pos": [
        24.6,
        41.9
      ],
      "level": "20/28/34",
      "desc": "克拉克里奇西侧荒道，北通西格拉维尔荒道，南接南克拉克里奇荒道；西北悬崖上是商人公会。",
      "story": [],
      "boss": [],
      "treasures": [
        {
          "item": "醒神李子篮（Inspiriting Plum Basket）",
          "how": "沿通往克拉克里奇的楼梯下第一段，检查左侧隐藏通道；不是楼梯最底部的小隧道。"
        },
        {
          "item": "还魂橄榄（Olive of Life）",
          "how": "通往克拉克里奇的楼梯最下方，检查左侧小隧道，穿过后开箱。"
        },
        {
          "item": "头巾（Headgear）",
          "how": "镇口附近存档点北侧有梯子；不下梯，先走梯子右侧岩壁中的隐藏通道。"
        },
        {
          "item": "骨铠（Bone Mail）",
          "how": "沿镇口附近存档点北侧的梯子一直下到最底部；与梯旁头巾宝箱分开。"
        },
        {
          "item": "8500叶",
          "how": "商人公会营地南侧的崖边平台，沿梯子下行到宝箱。"
        },
        {
          "item": "雷之精灵石M（Thunder Soulstone (M)）",
          "how": "商人公会营地左侧的宝箱。"
        }
      ],
      "npcs": [
        {
          "name": "商人公会会长",
          "item": "商人职业证",
          "method": "—",
          "note": "交谈即得第1张；支付10万叶得第2张、30万叶得第3张"
        },
        {
          "name": "幸运宠儿（Fortune's Favorite）",
          "item": "特殊商品",
          "method": "购买",
          "note": "白天在会长旁，只能购买不能偷"
        },
        {
          "name": "商业魔术师（Conjurer of Commerce）",
          "item": "特殊商品",
          "method": "购买",
          "note": "夜晚替换出现"
        }
      ],
      "shops": [
        "商人公会旁的昼/夜商人"
      ],
      "tips": "从克拉克里奇西出口进入，爬上北侧悬崖即达商人公会。"
    },
    {
      "id": "crackridge",
      "name": "克拉克里奇",
      "en": "Crackridge",
      "type": "town",
      "pos": [34.9, 40.6],
      "level": "24",
      "desc": "建在峡谷边、月影教团信徒聚居的小镇，传说之兽泰拉沉睡在镇下；奥修特第2章泰拉篇与泰米诺斯第3章克拉克里奇篇的舞台。",
      "story": ["奥修特 第2章（泰拉篇）", "泰米诺斯 第3章（克拉克里奇篇）"],
      "boss": [],
      "treasures": [
        { "item": "还魂橄榄M（Olive of Life (M)）", "how": "从镇西入口存档点往东南，下楼梯到突出平台取箱。" },
        { "item": "来自地狱尽头（From the Far Reaches of Hell）", "how": "从镇东南沿右侧岩壁的梯子下到民宅外木台，让守门学者昏倒，再进屋开箱。" },
        { "item": "物攻增强果实L（Fortifying Nut (M)）", "how": "向石匠探听后，进入石阶旁的屋子，在室内桌上拾取。石匠白天在道具店外、夜晚在酒馆内。" },
        { "item": "钢之弓（Steel Bow）", "how": "隐藏物品：夜晚在东侧房屋外的三位老人中，探听右边的女子后出现，位于武器店外" },
        { "item": "银盾（Silver Shield）", "how": "向入口的吉他手探听，到存档点东北方的石阶旁，在火把脚下拾取。" },
        { "item": "薄暗之花（薄闇の花）", "how": "向存档点旁的学者探听，进旅店，在里侧靠墙的床边小柜拾取。" },
        { "item": "睡眠粉瓶（睡眠の瓶詰）", "how": "向存档点东侧树旁的老人探听，在上行石阶旁、房屋外的墙脚拾取。" },
        { "item": "石头（石ころ）", "how": "向东侧房屋南面的两名男孩中靠右的那位探听，再到道具店右边的木箱旁拾取。" },
        { "item": "火之精灵石L（火の精霊石（特大））", "how": "向白天酒馆里的商人探听，从东南梯下到守门学者所在的木台，在屋外左侧的木栏杆旁拾取。" }
      ],
      "npcs": [
        { "name": "吉他手（入口）", "item": "丹宁工作服（Denim Work Clothes）", "method": "偷窃", "note": "中期不错的身体防具；探听得隐藏的银盾" },
        { "name": "老人", "item": "潜行短剑（Stealthy Knife）", "method": "偷窃", "note": "适合短剑角色；探听得隐藏的睡眠粉瓶（北侧空房子旁）" },
        { "name": "夜晚中段的男子", "item": "碎石剑（Stonesplitter）", "method": "强夺/恳求", "note": "收买得「新装备上架」情报；中期极强的剑" },
        { "name": "夜晚中段的女子", "item": "橡木杖（Oak Staff）", "method": "强夺", "note": "收买得钢之弓位置" },
        { "name": "武器店内士兵", "item": "尖刺盾（Spiked Shield）、守护者之斧（Guardian's Axe）", "method": "偷窃/购买", "note": "守护者之斧也是发明家素材；可用阿格妮娅诱惑他，跳舞时能提升全队攻防" },
        { "name": "可疑商人（Suspicious Merchant）", "item": "奇迹之石（Miracle Stone）", "method": "偷窃/购买", "note": "明之地支线「筋疲力尽！」的解法之一" },
        { "name": "石匠（道具店外）", "item": "岩石切割斧（Rock Cleaver）", "method": "偷窃/购买", "note": "昼在道具店外、夜在酒馆内；探听得隐藏的物攻增强果实L" },
        { "name": "旅店外的女子", "item": "新月项链（Crescent Moon Necklace）", "method": "偷窃", "note": "探听得「挑衅高手」情报；月影教团信徒的项链只能偷/强夺" },
        { "name": "年轻男子（夜晚）", "item": "禁忌之杖（Forbidden Staff）", "method": "强夺", "note": "挑战难度8；大幅降低物攻但属攻暴增，同时降低属防" },
        { "name": "峡谷边的舞者", "item": "猎鹰外套（Falcon Coat）、火之护符（Fire Amulet）", "method": "偷窃", "note": "探听得「轻松引导」情报" },
        { "name": "学者（南侧梯下）", "item": "—", "method": "挑战", "note": "挡住藏有「来自地狱尽头」的房屋，需打昏" },
        { "name": "学者（存档点旁）", "item": "醒神李子M、精神戒指", "method": "偷窃/探听", "note": "探听得隐藏的薄暗之花（位于旅店内）" },
        { "name": "酒馆内的商人（昼）", "item": "增强药剂、扩散药剂", "method": "偷窃/探听", "note": "探听得隐藏的火之精灵石L（东南角房屋外）" },
        { "name": "男孩（昼，空房子南侧右边）", "item": "手帕、治愈葡萄", "method": "偷窃/探听", "note": "探听得隐藏的石头；左边的男孩可探听得旅店折扣" }
      ],
      "shops": [
        "武器防具店：重力长枪、新月军刀、附魔之刃、骨刃斧、黑曜石短剑、射手之弓、魔导杖、连枷、骷髅盔、元素长袍、守护戒指等",
        "道具店：火之精灵石M与常用回复品"
      ],
      "tips": "声望恢复需4500叶。白天镇民不愿谈论遗迹；夜晚的小女孩会跑向废弃道路后消失。「来自地狱尽头」是纹之地支线「搜集奇书」所需三本书之一，与隐藏Boss相关。"
    },
    {
      "id": "path_to_bed_of_titan",
      "name": "通往地神寝床之路 / 地神寝床",
      "en": "Path to the Bed of the Titan / Bed of the Titan",
      "type": "dungeon",
      "pos": [36.3, 48.5],
      "level": "29",
      "desc": "克拉克里奇南侧沿峭壁搭建的木架小路，尽头的地神寝床沉睡着传说之兽泰拉。",
      "story": ["奥修特 第2章（泰拉篇）"],
      "boss": [
        { "name": "地神泰拉", "en": "Tera", "level": "29", "weakness": ["短剑", "斧", "杖", "冰", "暗"], "tips": "HP约43500、盾数始终为6。随战斗推进会「硬化身体」逐步失去弱点（大致：黄血时剩斧/冰/暗，红血时剩冰/暗）。「践踏」单体约1200、「震动」全体约900、「火星」随机3段，务必让全员HP保持在1200以上并做好复活准备。「喷嚏/大喷嚏」会把1~2名队员吹出战斗数回合，每人都留些BP以便少人也能击破。「盘绕熔岩」期间物理攻击会反伤，改用魔法与增益；「灼热大地」后每回合持续烧伤。推荐神官回复、奥斯瓦尔德冰魔法、盗贼降攻，奥修特可召唤波姆提升防御。掉落守护者巨斧。" }
      ],
      "treasures": [
        { "item": "活力石榴M（Energizing Pomegranate (M)）", "how": "入口梯下去后向东" },
        { "item": "守护手镯（Protective Bracelet）", "how": "下第一架梯子，左转沿火把向西走到双梯平台。从左梯下到下层，再走木架取箱，之后返回双梯平台。" },
        { "item": "骑士巨弓（Knight's Greatbow）", "how": "沿火把向西到双梯平台，先在右梯上方取箱，再从这里下到存档点。" },
        { "item": "火之护符（Fire Amulet）", "how": "从右梯下到存档点，向右取箱；泰拉火属性攻击可用它防护" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "地神寝床本身没有随机遇敌与宝箱。路上敌人约20~33级（野生鼹鼠、吸血蝙蝠、王秃鹫、毛蜘蛛等）。"
    },
    {
      "id": "abandoned_road",
      "name": "废弃道路",
      "en": "Abandoned Road",
      "type": "field",
      "pos": [43.7, 40.7],
      "level": "23",
      "desc": "克拉克里奇东侧通往落日遗迹的荒废道路。",
      "story": ["泰米诺斯 第3章（克拉克里奇篇）"],
      "boss": [],
      "treasures": [
        { "item": "治愈葡萄M（Healing Grape (M)）", "how": "过入口存档点后稍向东，再上北侧短阶，在崖壁前开箱。" },
        { "item": "9200叶", "how": "在双拱旁沿短阶下到低处，从左拱进去，在右拱里开箱。" },
        { "item": "瓶装噩梦（Bottled Nightmares）", "how": "剧情后向西折返，宝箱在两间小屋中的左屋" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "泰米诺斯第3章中在此揭穿蕾萨的月影教团身份。"
    },
    {
      "id": "fellsun_ruins",
      "name": "落日遗迹",
      "en": "Fellsun Ruins",
      "type": "dungeon",
      "pos": [51.9, 40.4],
      "level": "24",
      "desc": "守火之民「卡尔族」的古老圣地，30年前遭月影教团屠杀，遍地白骨；壁画背后藏有圣火。",
      "story": ["泰米诺斯 第3章（克拉克里奇篇）", "最终章相关（为了黎明的旅途）"],
      "boss": [],
      "treasures": [
        { "item": "活力石榴L（Energizing Pomegranate (L)）", "how": "从入口存档点向东下第一段石阶，往右到拱门旁开箱。" },
        { "item": "元素长袍（Elemental Robe）", "how": "从笔记桌西北侧下台阶，沿上层遮住的暗道走到红箱，取箱后原路上阶。" },
        { "item": "翡翠之杖（Jade Staff）", "how": "从笔记桌往北走到底，右转进窄路取箱。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "泰米诺斯第3章克拉克里奇篇没有Boss战。敌人：傀儡骷髅（弱斧/杖/风/光）、光之残骸、吸血蝙蝠等。最终章开始后，遗迹内可收集散落的手记纸片。从被破坏的壁画处进入圣火室，队伍中带上帕特提欧和奥兹巴尔多，在火台前使用闪亮的镜子。"
    },
    {
      "id": "west_gravell_wilds",
      "name": "西格拉维尔荒道",
      "en": "Western Gravell Wilds",
      "type": "field",
      "pos": [45.4, 13.2],
      "level": "45",
      "desc": "通往格拉维尔的高危荒道，西南接西克拉克里奇荒道，桥下深谷通往白色幽谷。",
      "story": [],
      "boss": [
        { "name": "影之少年", "en": "Shadowy Boy", "level": "45+", "weakness": ["杖", "雷", "光"], "tips": "隐藏事件：夜晚在格拉维尔村口外等待到黎明，白天抱着玩偶的少年会出现在村外（格拉维尔区域出口附近），用泰米诺斯「胁迫」揭穿并触发战斗。15盾，弱点杖/雷/光，需要对应的武器或属性手段。击败后附近出现隐藏物品日影之杖（物攻+171、属攻+335，光/暗属性威力提升）。" }
      ],
      "treasures": [
        { "item": "碎星剑（Starsplitter）", "how": "到格拉维尔西侧第二座吊桥的东端，往北穿过拱形岩洞，上梯到岩台开箱。" },
        { "item": "23500叶", "how": "从靠近格拉维尔的吊桥东端走南侧石阶，再沿木架边的梯子下去，向西到树旁开箱。" },
        { "item": "活力石榴L（Energizing Pomegranate (L)）", "how": "从南口存档点往左沿支路绕到梯口，下梯开箱。" },
        { "item": "雷之精灵石L（Thunder Soulstone (L)）", "how": "从通往白色幽谷的南侧小桥东端，沿宽石阶向南下行。阶脚左边临崖的树下有宝箱。" },
        { "item": "宁静药草（Herb of Serenity）", "how": "从南侧小桥西端登宽阶。在第二座吊桥西端往左绕过树，走到岩壁小径尽头。" },
        { "item": "致盲粉瓶（Bottle of Blinding Dust）", "how": "南口存档点向右到岔口，沿下路走到梯子并上梯，再从右侧坡道下到回转支路尽头。" },
        { "item": "日影之杖（Sunshadow Staff）", "how": "隐藏物品：击败影之少年后出现" }
      ],
      "npcs": [
        { "name": "商人（靠近格拉维尔的桥边）", "item": "情报「狩猎委托」", "method": "探听", "note": "支线「阿尔皮欧涅的后续」所需" }
      ],
      "shops": [],
      "tips": "白色幽谷入口：从格拉维尔往西下阶，过第一座吊桥，再下宽石阶过第二座吊桥。到西端下阶，向东过南侧小桥，绕岩壁折回到桥下梯口。下第一段梯，越过木台短阶，再下第二段长梯。纹之地边境神官公会会长也提到过日影之杖的传说。"
    },
    {
      "id": "ivory_ravine",
      "name": "白色幽谷",
      "en": "Ivory Ravine",
      "type": "dungeon",
      "pos": [46.2, 19.5],
      "level": "50",
      "desc": "由木板与梯子构成、深入峡谷的漆黑可选迷宫，谷底水域栖息着深渊之物。",
      "story": [],
      "boss": [
        { "name": "深渊之物", "en": "Deep One", "level": "50+", "weakness": ["剑", "斧", "火", "光"], "tips": "HP约138000，盾10→13，每回合行动2次，HP50%时「突变」：弱点变为枪、短剑、弓、冰，并增加至3次行动。开场宣告「第七灾厄将至」，第一~第六灾厄依次越来越强，「第六灾厄」使全员HP变为1，随后蓄力「大灾厄」造成全体9999伤害，必须在此之前击破或击倒。「绝望一击」致沉默/昏迷、「恐怖一击」致恐惧、「海之呼唤」全体伤害并回血、「慢动作」降速。建议早早致盲它削弱物理攻击，第一阶段用斧剑多段破盾，第二阶段用弓（「箭雨」等）；装备暗属性抗性饰品。掉落灾厄之眼（物攻/属攻+120）。" }
      ],
      "treasures": [
        { "item": "失落部族之斧（Lost Tribe's Axe）", "how": "入口梯脚向西下木阶和梯子，再沿下层木台向东绕到宝箱。" },
        { "item": "混乱粉瓶（Bottle of Befuddling Dust）", "how": "向东过第一座吊桥后连续下阶，到第二座桥东端，从右侧沿两段梯子下去，宝箱在梯底东边。" },
        { "item": "暮霭（Evening Mist）", "how": "向西过第二座吊桥后绕下短阶，再向西过第三座吊桥，北侧木阶顶部有宝箱。" },
        { "item": "巨人之棍（Giant's Club）", "how": "从第三座吊桥西端向南下到存档点，再走其右侧楼梯到底，向左到宝箱。" }
      ],
      "npcs": [
        { "name": "迷路的少女（Lost Girl）", "item": "支线「失踪的少女」", "method": "引导", "note": "位于谷底水中小岛，需先击败深渊之物" }
      ],
      "shops": [],
      "tips": "第三座吊桥西端南侧有存档点。下到谷底后，从东侧码头乘小舟驶向小岛，途中会触发深渊之物战。"
    },
    {
      "id": "gravell",
      "name": "格拉维尔",
      "en": "Gravell",
      "type": "town",
      "pos": [64.7, 12.2],
      "level": "45",
      "desc": "远离文明、饱受瘟疫与灾祸的小村，大魔导士达克斯特长眠的达斯克鲁因灵殿就在附近；奥斯瓦尔德第5章的舞台，也是武器大师职业的所在地。",
      "story": ["奥斯瓦尔德 第5章"],
      "boss": [],
      "treasures": [
        { "item": "石英盾（Quartz Shield）", "how": "上坡后「志向远大的青年」身后的宝箱，性能很好" },
        { "item": "活力荔枝L（Empowering Lychee (L)）", "how": "隐藏物品：探听入口处穿蓝衣的人，位于武器店旁" },
        { "item": "魔力果实M（Magic Nut (M)）", "how": "隐藏物品：探听右侧最右边的小孩，位于南侧酒馆内" }
      ],
      "npcs": [
        { "name": "退休铁匠波尔塔（Porta）", "item": "武器大师职业证/支线「寻找神之武器」", "method": "—", "note": "存档点右侧房屋，需先打昏门口的讨债人；持有任意生锈武器即可解锁武器大师" },
        { "name": "讨债人（Debt Collector）", "item": "—", "method": "挑战", "note": "挑战/挑衅（难度6）、安抚（1个安眠鼠尾草）或伏击（30级）均可" },
        { "name": "入口处老人", "item": "锐利果实L（Sharp Nut (L)）", "method": "偷窃", "note": "白天" },
        { "name": "入口士兵（夜晚）", "item": "石英长袍（Quartz Robe）、神盾（Aegis Shield）", "method": "强夺/恳求", "note": "夜晚" },
        { "name": "武器店内女子（夜晚）", "item": "附魔之刃（Enchanted Edge）、物理腰带（Physical Belt）", "method": "强夺/恳求", "note": "收买得「新装备上架」情报" },
        { "name": "商店外的男子", "item": "炼狱护符（Inferno Amulet）", "method": "偷窃", "note": "探听得「强夺高手」情报" },
        { "name": "阿尔皮欧涅（Alpione）", "item": "强韧果实L（Tough Nut (L)）", "method": "偷窃", "note": "奥修特全篇完成后出现在旅店附近" },
        { "name": "抱玩偶的少年", "item": "「玩偶」（无法取得）", "method": "胁迫", "note": "白天在村内；隐藏事件见西格拉维尔荒道" }
      ],
      "shops": [
        "武器防具店：粗胚短剑、钻石短剑、粗胚杖、钻石杖、精金圆盾、巨盔、迅捷斗篷、刺激手镯等",
        "道具店：火之精灵石L、M级回复品、扩散血清"
      ],
      "tips": "前往格拉维尔：快速移动到克拉克里奇→西出口西克拉克里奇荒道→左上进入西格拉维尔荒道→右上抵达。周边危险度45。"
    },
    {
      "id": "path_to_duskruin",
      "name": "通往达斯克鲁因灵殿之路",
      "en": "Path to the Duskruin Shrine",
      "type": "field",
      "pos": [80.5, 10.9],
      "level": "45",
      "desc": "格拉维尔东侧通往灵殿的道路，奥斯瓦尔德第5章中被诡异黑雾笼罩。",
      "story": ["奥斯瓦尔德 第5章"],
      "boss": [],
      "treasures": [
        { "item": "古代外套（Antique Coat）", "how": "圆形岔口北侧穿过岩缝，到尽头向右找隐藏通路" },
        { "item": "活力石榴M（Energizing Pomegranate (M)）", "how": "上阶后继续向东，灵殿入口前侧路" },
        { "item": "治愈葡萄串（Healing Grape Bunch）", "how": "存档点以东往北上台阶" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "第5章中需在夜晚「强夺」失去神智的村民手中的黑水晶来解救他们。"
    },
    {
      "id": "duskruin_shrine",
      "name": "达斯克鲁因灵殿（含最深处）",
      "en": "Duskruin Shrine / Duskruin Shrine: Depths",
      "type": "dungeon",
      "pos": [88.9, 12.6],
      "level": "45",
      "desc": "安放大魔导士达克斯特遗骸的巨大遗迹，现为月影教团的神殿；奥斯瓦尔德最终章的迷宫。",
      "story": ["奥斯瓦尔德 第5章"],
      "boss": [
        { "name": "哈维教授", "en": "Professor Harvey", "level": "45", "weakness": ["枪", "斧", "火", "冰", "雷"], "tips": "10盾；HP降到约3万以下（奥斯瓦尔德对话后）弱点变为短剑/弓/光/暗，盾仍为10。会召唤两只纯粹元素（护盾3，弱杖/火/冰/雷/风/光），用火/冰/雷魔法打它们还能顺便削哈维的盾；「讲课」会让单体睡眠。物理手不足时可用魂石造成稳定伤害。奥斯瓦尔德本章获得的「究极魔法」无视弱点削盾，建议留到哈维只剩1盾、且奥斯瓦尔德有3BP时配合潜在力「集中魔力」一击。掉落还魂橄榄（特大）。" }
      ],
      "treasures": [
        { "item": "还魂橄榄（特大）（Olive of Life (L)）", "how": "灵殿入口内存档点西南小路" },
        { "item": "会心项链（Critical Necklace）", "how": "光束左侧下梯，北行后绕右侧岩壁" },
        { "item": "冰之精灵石L（Ice Soulstone (L)）", "how": "弧形阶梯中段进左侧圆房间" },
        { "item": "25000叶", "how": "弧形阶梯底部岔路往右" },
        { "item": "深渊之杖（Abyssal Rod）", "how": "过最深处第一座长桥后走右侧小路" },
        { "item": "活力荔枝L（Empowering Lychee (L)）", "how": "最深处第一座长桥前往右" },
        { "item": "治愈葡萄串（Healing Grape Bunch）", "how": "最深处两座桥之间、第二座桥前" },
        { "item": "暗之精灵石L（Shadow Soulstone (L)）", "how": "沿第二座桥靠近北端，在祭坛前台阶之前走右岔，宝箱在门廊前" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "敌人34~50级，包括火/冰残骸、冰之亡魂、狂暴犀牛等，火元素弱冰与暗。奥斯瓦尔德故事结束后仍可回最深处看到受损的祭坛。"
    }
  ],
  "roads": [
    ["west_gravell_wilds", "gravell"],
    ["west_gravell_wilds", "ivory_ravine"],
    ["west_gravell_wilds", "west_crackridge_wilds"],
    ["gravell", "path_to_duskruin"],
    ["path_to_duskruin", "duskruin_shrine"],
    ["west_crackridge_wilds", "crackridge"],
    ["west_crackridge_wilds", "south_crackridge_wilds"],
    ["crackridge", "abandoned_road"],
    ["abandoned_road", "fellsun_ruins"],
    ["crackridge", "path_to_bed_of_titan"],
    ["south_crackridge_wilds", "unfinished_tunnel"],
    ["south_crackridge_wilds", "altar_of_trader"],
    ["south_crackridge_wilds", "crackridge_anchorage"],
    ["oresrush", "oresrush_foundry"],
    ["oresrush", "silver_mine"],
    ["silver_mine", "giffs_manse"],
    ["oresrush", "south_oresrush_wilds"]
  ],
  "links": [
    {"from": "crackridge_anchorage", "region": "leaflands", "to": "east_cropdale_trail"},
    {"from": "crackridge_anchorage", "region": "sundering_sea", "to": "anchorage_crackridge"},
    {"from": "south_oresrush_wilds", "region": "leaflands", "to": "south_cropdale_trail"},
    {"from": "south_oresrush_wilds", "region": "hinoeuma", "to": "northern_ryu_sands"}
  ],
  "story": [
    {
      "title": "帕尔提提欧 第1章：夺回欧兹拉修",
      "character": "帕尔提提欧",
      "location": "giffs_manse",
      "level": "1",
      "summary": "16年前帕普与罗克在荒地上建起银矿小镇欧兹拉修，8年前盛极一时，却因契约中的「致命缺陷」被前地主夺回土地并课以重税，镇民陷入贫困。24岁的帕尔提提欧为病父买药后下定决心，召集伙伴前往恶棍吉夫的宅邸夺回小镇的财富，并得知幕后地主竟是他敬仰的罗克。",
      "steps": [
        "（回忆）寻找持有银矿石的人并「购买」银矿石，向父亲报告",
        "（回忆）报告当日销售额，雇佣帮手前往银矿击退吉夫一伙",
        "（现代）购买药品交给父亲",
        "沿银矿遗址的木坡上到铁轨，过桥后从双火把间穿隧道，再沿弯坡入吉夫宅邸",
        "从玄关左门进入喷水庭院，沿东侧阶梯上楼，向西到旅行商人与存档点所在的平台。从平台中央门进楼梯厅，上长阶挑战吉夫"
      ],
      "boss": "恶棍头目吉夫（弱点：枪、短剑、斧、冰）＋手下I/II",
      "tips": "帕尔提提欧夜晚可「雇佣」镇民参战，持斧或短剑的雇佣兵能补足弱点。冰弱点可用冰之哨兵掉落的冰之精灵石。下一站是明之地钟表银行（Clockbank）。"
    },
    {
      "title": "索洛奈 第2章（母亲篇）：死亡之桌",
      "character": "索洛奈",
      "location": "oresrush_foundry",
      "level": "7",
      "summary": "为了取下项圈，索洛奈必须杀死黑蛇的「父亲」与「母亲」夺取钥匙。她来到欧兹拉修打听母亲的下落，经马具店牵线进入旧铸造厂，在赌命的「死亡之桌」上与奴隶商人对决，得知母亲藏身于韦尔格罗夫的母亲花园。",
      "steps": [
        "前往马具店，被要求带来一匹「马」",
        "跟踪另一名客人，从凶恶男子身上偷到「马」（暗号）",
        "回马具店得知母亲与奴隶商人在旧铸造厂会面",
        "在小巷甩掉跟踪者，偷下面具少年的面具",
        "进入铸造厂，在死亡之桌与奴隶商人对决"
      ],
      "boss": "无（本章没有强制战斗）",
      "tips": "本章没有强制战斗，甩掉跟踪者后直接偷面具即可，参加「死亡之桌」时右边的杯子是正确答案（选左杯会毒死，可从选择前重来）。面具少年长得和皮洛一模一样。完成后前往叶之地韦尔格罗夫（第3章母亲篇）。"
    },
    {
      "title": "奥修特 第2章（泰拉篇）：沉睡的地神",
      "character": "奥修特",
      "location": "path_to_bed_of_titan",
      "level": "29",
      "summary": "为对抗四百年一度的「绯月之夜」，奥修特四处寻找三只传说之兽，其中之一沉睡在克拉克里奇之下。村长装病不肯带路，她用奶油咩咩肉干收买了饥饿少年波姆，由他引路下到谷底唤醒泰拉。",
      "steps": [
        "在克拉克里奇打听泰拉的消息（期间发生地震）",
        "寻找愿意带路的人，与饥饿的少年波姆交好（给他肉干）",
        "与波姆一同沿梯子下到通往地神寝床之路",
        "在地神寝床用喊声与弓箭唤醒泰拉并战斗"
      ],
      "boss": "地神泰拉（弱点：短剑、斧、杖、冰、暗，战斗中逐步减少）",
      "tips": "带上火之护符（同迷宫宝箱）、充足的复活道具。奥修特的三条第2章路线都完成后才能进入第3章。"
    },
    {
      "title": "泰米诺斯 第3章（克拉克里奇篇）：落日遗迹的真相",
      "character": "泰米诺斯",
      "location": "fellsun_ruins",
      "level": "24",
      "summary": "泰米诺斯来到已故审问官卢西安曾研究过的落日遗迹附近的克拉克里奇，想调查「守火之民」。镇民讳莫如深，夜里却在旅店秘密集会。他护送自称要去镇外的女子蕾萨，识破她是月影教团信徒，并由她带往遗迹，发现卡尔族被屠杀的惨烈真相。",
      "steps": [
        "前往旅店，在镇上调查",
        "夜晚之后在旅店外「引导」蕾萨",
        "把蕾萨带到镇外（废弃道路）",
        "前往落日遗迹并深入调查壁画"
      ],
      "boss": "无",
      "tips": "本路线没有Boss战。泰米诺斯第3章另有冬之地斯托姆黑尔路线，两条都要完成才能进入第4章。"
    },
    {
      "title": "奥斯瓦尔德 第5章：究极魔法",
      "character": "奥斯瓦尔德",
      "location": "duskruin_shrine",
      "level": "45",
      "summary": "得知女儿艾莲娜还活着，奥斯瓦尔德赶到大魔导士达克斯特长眠的格拉维尔。黑雾让村民神智失常，他夺下村民手中的黑水晶救人，循线深入达斯克鲁因灵殿最深处，与企图用艾莲娜之血完成「究极魔法」的哈维决战。",
      "steps": [
        "在格拉维尔查看村民情况",
        "夜晚「强夺」失去神智的村民手中的黑水晶（共数人）",
        "从通往达斯克鲁因灵殿之路进入灵殿，沿弧形阶梯下到底，取左岔再下阶换图到最深处。沿入口石阶下行，过两座长桥后登阶到祭坛",
        "击败哈维教授，之后「调查」艾莲娜"
      ],
      "boss": "哈维教授（弱点：枪、斧、火、冰、雷；HP约3万以下变为短剑、弓、光、暗）＋纯粹元素×2",
      "tips": "强夺村民需要等级足够；灵殿敌人等级可达50。保留「究极魔法」在哈维剩1盾时使用。"
    }
  ],
  "sidequests": [
    {
      "name": "被盗的货物",
      "en": "Stolen Goods",
      "location": "oresrush",
      "trigger": "帕尔提提欧第1章完成后（或以其他主角抵达欧兹拉修后），与东侧通往银矿遗址出口旁的小贩交谈",
      "giver": { "label": "小贩（银矿出口旁）", "location": "oresrush", "poi": 17 },
      "steps": [
        {
          "text": "从小贩处沿主街往西返回中央岔口，再沿北路进入欧兹拉修铸造厂。",
          "location": "oresrush",
          "path": 2,
          "caution": "东口通往银矿遗址；铸造厂需从主街的中央岔口向北。"
        },
        {
          "text": "从铸造厂前空地走左侧支路，找到被粗鲁商人挡住的房屋",
          "location": "oresrush_foundry",
          "path": 3
        },
        {
          "text": "用挑战、挑衅、伏击或安抚让粗鲁商人让路",
          "location": "oresrush_foundry",
          "poi": 6,
          "alternatives": ["挑战／挑衅：战斗胜利后击晕", "伏击：夜晚由索洛奈击晕", "安抚：由卡丝蒂消耗安眠鼠尾草"]
        },
        {
          "text": "进入房屋打开宝箱，取得任务道具「被偷的货物」",
          "location": "oresrush_foundry",
          "poi": 7
        },
        {
          "text": "返回欧兹拉修东口，把「被偷的货物」交给小贩",
          "location": "oresrush",
          "poi": 17
        }
      ],
      "reward": "3000叶、速度增强果实（Light Nut）、治愈葡萄M",
      "difficulty": "易",
      "sources": [
        {
          "label": "ArrPeeGeeZ · 被盗的货物完整流程",
          "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_16.html"
        },
        {
          "label": "Neoseeker · 欧兹拉修委托人位置",
          "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Town_Orerush"
        }
      ]
    },
    {
      "name": "征求好笑话",
      "en": "Wanted: A Good Joke",
      "location": "oresrush",
      "trigger": "帕尔提提欧第1章完成后（或以其他主角抵达欧兹拉修后），与道具店前戴红帽的乔（Joe）交谈（乔不能处于被带着同行状态）",
      "giver": { "label": "乔（道具店前红帽男子）", "location": "oresrush", "poi": 14 },
      "steps": [
        {
          "text": "进入酒馆，向内德探听或收买情报「内德的恋爱建议」",
          "location": "oresrush",
          "poi": 11
        },
        {
          "text": "从旅店后方楼梯到上方阳台，向妮基探听或收买「妮基的独门笑话」",
          "location": "oresrush",
          "poi": 9
        },
        {
          "text": "到旅店后方、通往铸造厂的道路旁，向哈里探听或收买「哈里的自嘲笑话」",
          "location": "oresrush",
          "poi": 19
        },
        {
          "text": "集齐三条情报后回到道具店前，与乔交谈交付任务",
          "location": "oresrush",
          "poi": 14,
          "caution": "若乔正被地图指令带着同行，先解除同行状态再交谈。"
        }
      ],
      "reward": "3500叶、刺激果实M（Invigorating Nut (M)）",
      "difficulty": "易",
      "sources": [
        {
          "label": "ArrPeeGeeZ · 三人的笑话情报",
          "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_16.html"
        },
        {
          "label": "Neoseeker · 内德、妮基与哈里位置",
          "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Town_Orerush"
        }
      ]
    },
    {
      "name": "洞窟里的怪物",
      "en": "The Cave Monster",
      "location": "unfinished_tunnel",
      "trigger": "在南克拉克里奇荒道西北打昏未完成隧道入口的监工，进入后工头自动委托",
      "giver": { "label": "工头（进入隧道后自动委托）", "location": "unfinished_tunnel", "poi": 1 },
      "steps": [
        {
          "text": "从南克拉克里奇荒道南口沿石阶上工地，在轨道西端往西北转，前往监工把守的未完成隧道入口",
          "location": "south_crackridge_wilds",
          "path": 1
        },
        {
          "text": "用挑战、挑衅、伏击或安抚打昏入口的监工",
          "location": "south_crackridge_wilds",
          "poi": 4
        },
        {
          "text": "进入未完成隧道，与入口附近的工头交谈并接下委托",
          "location": "unfinished_tunnel",
          "poi": 1
        },
        {
          "text": "从工头沿道路01向西，在北侧回环的西端转入道路02南下到旧矿车。继续沿铁轨道路08下坡，经道路17过轨道桥，再走道路18到深处存档点整备",
          "location": "unfinished_tunnel",
          "path": 7,
          "caution": "去天然磁铁矿时，从矿车处离开铁轨，经木板下到下层，沿左壁走到短梯，上梯开箱。戴特摩尔在深处存档点之后。"
        },
        {
          "text": "从存档点沿火把往深处走，在危险提示中选择确认。击败戴特摩尔后，继续看完剧情即可完成任务。",
          "location": "unfinished_tunnel",
          "poi": 10,
          "caution": "万口怪会施加多种异常状态；突变后弱点由剑／斧／杖／火变为枪／斧／弓／杖／冰。"
        }
      ],
      "reward": "5000叶、抵抗果实L（Resistant Nut (L)）",
      "difficulty": "难",
      "sources": [
        {
          "label": "ArrPeeGeeZ · 洞窟里的怪物流程",
          "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_16.html"
        },
        {
          "label": "Neoseeker · 未完成隧道主路与完成方式",
          "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Unfinished_Tunnel"
        }
      ]
    },
    {
      "name": "失踪的少女",
      "en": "The Missing Girl",
      "location": "gravell",
      "trigger": "与格拉维尔波尔塔家南侧的担忧的母亲交谈",
      "giver": { "label": "担忧的母亲（波尔塔家南侧）", "location": "gravell", "poi": 6 },
      "prerequisites": [
        "建议全队约55～60级再挑战白色幽谷的深渊之物",
        "交付手镯后，队伍需能用引导、诱惑、雇佣或收服让少女同行"
      ],
      "steps": [
        {
          "text": "从格拉维尔西口进入西格拉维尔荒道，下阶向西过第一座吊桥，再沿宽石阶向西过第二座吊桥",
          "location": "west_gravell_wilds",
          "path": 1
        },
        {
          "text": "从第二座吊桥西端下阶，沿南侧小桥向东折返，绕过岩壁回到桥下梯口",
          "location": "west_gravell_wilds",
          "path": 5,
          "caution": "过小桥后沿东端平台绕岩壁，再向西到梯口。"
        },
        {
          "text": "沿第一段梯降到木台，走过短阶，再沿第二段长梯下到白色幽谷",
          "location": "west_gravell_wilds",
          "path": 7
        },
        {
          "text": "在白色幽谷先向东过第一座吊桥，再依次向西过第二、第三座吊桥。从桥西平台下到存档点，走其右侧楼梯到底，再向东到码头",
          "location": "ivory_ravine",
          "path": 10,
          "caution": "在谷底南岸码头乘舟，到北边小岛的木码头靠岸。"
        },
        {
          "text": "乘小舟向北驶向小岛，击败途中出现的深渊之物，取得「浑浊水晶手镯」",
          "location": "ivory_ravine",
          "poi": 8,
          "caution": "第一阶段弱点为剑／斧／火／光，第二阶段变为枪／短剑／弓／冰；第六灾厄后必须尽快击破或击倒。"
        },
        {
          "text": "到北侧小岛，把手镯交给迷路的少女，再使用带人同行的地图指令",
          "location": "ivory_ravine",
          "poi": 9
        },
        {
          "text": "护送少女回到格拉维尔，与担忧的母亲交谈完成任务",
          "location": "gravell",
          "poi": 6
        }
      ],
      "reward": "15000叶、姐妹护符（Sisters' Amulet，速度+100、会心+100）",
      "difficulty": "难",
      "sources": [
        {
          "label": "实况 · 从格拉维尔进谷、乘舟登岛",
          "url": "https://www.bilibili.com/video/BV1sY411B7Wd/?t=22"
        },
        {
          "label": "ArrPeeGeeZ · 失踪的少女完整流程",
          "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_16.html"
        },
        {
          "label": "ArrPeeGeeZ · 白色幽谷道路与Boss",
          "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html"
        },
        {
          "label": "IGN · 深渊之物等级与弱点",
          "url": "https://www.ign.com/wikis/octopath-traveler-2/Deep_One_and_The_Missing_Girl"
        }
      ]
    },
    {
      "name": "伸手摘星",
      "en": "Reaching for the Stars",
      "location": "gravell",
      "trigger": "与格拉维尔旅店旁梯子上方平台的志向远大的青年交谈",
      "giver": { "label": "志向远大的青年（上层平台）", "location": "gravell", "poi": 13 },
      "time": "夜晚击晕拦路者",
      "steps": [
        {
          "text": "从村道走旅店旁梯子上坡，到平台与志向远大的青年交谈",
          "location": "gravell",
          "path": 7
        },
        {
          "text": "切换到夜晚，打昏旅店南侧的两名村民",
          "location": "gravell",
          "poi": 18,
          "alternatives": ["索洛奈「伏击」可直接击晕", "也可使用挑战／挑衅或卡丝蒂「安抚」"]
        },
        {
          "text": "再打昏村口存档点附近、夜晚出现的士兵",
          "location": "gravell",
          "poi": 2,
          "caution": "目标是室外的两名村民与一名士兵；不要漏掉夜晚才出现的士兵。"
        },
        {
          "text": "三人都倒下后自动播放后续剧情并完成任务"
        }
      ],
      "reward": "15000叶、华丽帽子（Gaudy Hat）",
      "difficulty": "易",
      "sources": [
        {
          "label": "ArrPeeGeeZ · 伸手摘星击晕目标",
          "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_16.html"
        }
      ]
    },
    {
      "name": "寻找神之武器",
      "en": "In Search of the Divine Weapons",
      "location": "gravell",
      "trigger": "移开格拉维尔存档点右侧房屋前的讨债人，与屋内退休铁匠波尔塔交谈",
      "giver": { "label": "退休铁匠波尔塔", "location": "gravell", "poi": 4 },
      "prerequisites": ["任意一把生锈武器即可解锁武器大师；完成本支线需集齐并重铸六把"],
      "steps": [
        {
          "text": "用挑战、挑衅、伏击或安抚移开波尔塔家门前的讨债人",
          "location": "gravell",
          "poi": 5
        },
        {
          "text": "进入房屋与波尔塔交谈，交出任意一把生锈武器，解锁武器大师并重铸该武器",
          "location": "gravell",
          "poi": 4
        },
        {
          "text": "生锈的剑：完成冬之地温特布鲁姆支线「剑与石」；坚固十字镐可在欧兹拉修武器店向退休矿工取得",
          "location": "winterlands/winterbloom"
        },
        {
          "text": "生锈的长枪：从汀巴雷因城广场沿喷泉西侧下阶，让塔门前的老兵失去意识。进塔后贴右侧进暗道，在长廊尽头开箱。",
          "location": "leaflands/timberain_castle_square"
        },
        {
          "text": "生锈的短剑：前往分隔之海女帝的船骸，在最西侧上层船长室、船长遗骸身后开箱",
          "location": "sundering_sea/shipwreck_empress"
        },
        {
          "text": "生锈的斧头：前往日之野流沙牢狱，击败中央沙坑的流沙之主后开启金色宝箱",
          "location": "hinoeuma/quicksand_gaol"
        },
        {
          "text": "生锈的弓：前往托托哈哈岛沉没遗迹，击败最深处贝希摩斯后开启宝箱",
          "location": "totohaha/sinking_ruins"
        },
        {
          "text": "生锈的杖：前往纹之地水灵之座，下梯后到路尽头中央圆形平台开箱；此处无需 Boss 战",
          "location": "crestlands/seat_of_the_water_sprite"
        },
        {
          "text": "把其余五把生锈武器也交给波尔塔；六把全部重铸后完成任务",
          "location": "gravell",
          "poi": 4
        }
      ],
      "reward": "20000叶、贤王之盾（Wise King's Shield，物防/属防+110，战斗开始时提升物防）",
      "difficulty": "难",
      "sources": [
        {
          "label": "ArrPeeGeeZ · 六把生锈武器与波尔塔",
          "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_16.html"
        }
      ]
    },
    {
      "name": "阿尔皮欧涅的后续",
      "en": "Alpione's Next Chapter",
      "location": "gravell",
      "trigger": "奥修特全篇（第3章）完成后，与格拉维尔旅店附近的阿尔皮欧涅交谈",
      "giver": { "label": "阿尔皮欧涅（旅店附近）", "location": "gravell", "poi": 12 },
      "prerequisites": ["完成奥修特全篇"],
      "steps": [
        {
          "text": "与阿尔皮欧涅交谈，得知她想寻找需要猎人的工作",
          "location": "gravell",
          "poi": 12
        },
        {
          "text": "前往西格拉维尔荒道，在最靠近格拉维尔的桥边找到商人",
          "location": "west_gravell_wilds",
          "poi": 3
        },
        {
          "text": "用探听或收买取得情报「狩猎委托」",
          "location": "west_gravell_wilds",
          "poi": 3
        },
        {
          "text": "返回格拉维尔，把「狩猎委托」告诉阿尔皮欧涅完成任务",
          "location": "gravell",
          "poi": 12
        }
      ],
      "reward": "10000叶、阿尔皮欧涅护符（Alpione's Amulet）",
      "difficulty": "易",
      "sources": [
        {
          "label": "ArrPeeGeeZ · 阿尔皮欧涅的后续流程",
          "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_16.html"
        }
      ]
    }
  ],
  "items": [
    { "name": "日影之杖", "en": "Sunshadow Staff", "type": "武器", "location": "west_gravell_wilds", "how": "夜晚在格拉维尔村口外等到黎明，对出现的少年用泰米诺斯「胁迫」，击败影之少年后拾取隐藏物品" },
    { "name": "贤王之盾", "en": "Wise King's Shield", "type": "防具", "location": "gravell", "how": "支线「寻找神之武器」集齐6把神器后的奖励", "effect": "物防/属防+110，战斗开始时提升物防" },
    { "name": "姐妹护符", "en": "Sisters' Amulet", "type": "饰品", "location": "gravell", "how": "支线「失踪的少女」奖励", "effect": "速度+100、会心+100" },
    { "name": "灾厄之眼", "en": "Eye of Calamity", "type": "饰品", "location": "ivory_ravine", "how": "深渊之物必定掉落", "effect": "物攻+120、属攻+120，战斗开始时降低敌方物攻与属攻" },
    { "name": "暮霭", "en": "Evening Mist", "type": "武器", "location": "ivory_ravine", "how": "白色幽谷第三座吊桥西端，向北上木阶取箱", "effect": "适合法系角色的强力弓" },
    { "name": "失落部族之斧", "en": "Lost Tribe's Axe", "type": "武器", "location": "ivory_ravine", "how": "白色幽谷入口梯脚向西下阶、下梯，再折向东取箱" },
    { "name": "碎星剑", "en": "Starsplitter", "type": "武器", "location": "west_gravell_wilds", "how": "西格拉维尔荒道宝箱" },
    { "name": "深渊之杖", "en": "Abyssal Rod", "type": "武器", "location": "duskruin_shrine", "how": "达斯克鲁因灵殿最深处宝箱" },
    { "name": "会心项链", "en": "Critical Necklace", "type": "饰品", "location": "duskruin_shrine", "how": "达斯克鲁因灵殿宝箱" },
    { "name": "石英盾", "en": "Quartz Shield", "type": "防具", "location": "gravell", "how": "格拉维尔上坡处志向远大的青年身后宝箱" },
    { "name": "附魔之刃 / 物理腰带", "en": "Enchanted Edge / Physical Belt", "type": "武器", "location": "gravell", "how": "夜晚格拉维尔武器店内女子：强夺/恳求" },
    { "name": "强韧果实L", "en": "Tough Nut (L)", "type": "道具", "location": "gravell", "how": "奥修特全篇后偷窃格拉维尔的阿尔皮欧涅", "effect": "大幅提升物防" },
    { "name": "守护者巨斧", "en": "Guardian's Great Axe", "type": "武器", "location": "path_to_bed_of_titan", "how": "奥修特第2章泰拉必定掉落" },
    { "name": "火之护符 / 骑士巨弓", "en": "Fire Amulet / Knight's Greatbow", "type": "饰品", "location": "path_to_bed_of_titan", "how": "通往地神寝床之路宝箱" },
    { "name": "翡翠之杖", "en": "Jade Staff", "type": "武器", "location": "fellsun_ruins", "how": "落日遗迹宝箱" },
    { "name": "天然磁石", "en": "Natural Magnetite", "type": "其他", "location": "unfinished_tunnel", "how": "未完成隧道内宝箱（无需击败Boss）", "effect": "发明家技能「阿卡的线圈」素材（另需废铁、古代齿轮）" },
    { "name": "削弱护符", "en": "Enfeebling Amulet", "type": "饰品", "location": "unfinished_tunnel", "how": "万口怪守护的宝箱" },
    { "name": "碎石剑", "en": "Stonesplitter", "type": "武器", "location": "crackridge", "how": "夜晚克拉克里奇中段男子：强夺/恳求" },
    { "name": "守护者之斧 / 尖刺盾", "en": "Guardian's Axe / Spiked Shield", "type": "武器", "location": "crackridge", "how": "偷窃/购买克拉克里奇武器店内士兵", "effect": "守护者之斧也是发明家技能「加速之锤」素材" },
    { "name": "岩石切割斧", "en": "Rock Cleaver", "type": "武器", "location": "crackridge", "how": "偷窃/购买道具店外的石匠" },
    { "name": "禁忌之杖", "en": "Forbidden Staff", "type": "武器", "location": "crackridge", "how": "夜晚强夺旅店附近的年轻男子（挑战难度8）", "effect": "大幅降低物攻、大幅提升属攻，并降低属防" },
    { "name": "奇迹之石", "en": "Miracle Stone", "type": "其他", "location": "crackridge", "how": "偷窃/购买克拉克里奇的可疑商人", "effect": "明之地支线「筋疲力尽！」的解法之一" },
    { "name": "来自地狱尽头", "en": "From the Far Reaches of Hell", "type": "其他", "location": "crackridge", "how": "打昏南侧梯下的学者，进屋开宝箱", "effect": "纹之地支线「搜集奇书」所需，关联隐藏Boss" },
    { "name": "凤凰扇", "en": "Phoenix Fan", "type": "其他", "location": "crackridge_anchorage", "how": "偷窃/购买港口停泊所的可疑男子", "effect": "日之野支线「库国的宝物」所需" },
    { "name": "坚固的十字镐", "en": "Sturdy Pickaxe", "type": "其他", "location": "oresrush", "how": "向欧兹拉修武器店内退休矿工购买（5500叶）", "effect": "冬之地支线「石中剑」→生锈的剑（武器大师）" },
    { "name": "旅人斗篷", "en": "Traveler's Mantle", "type": "防具", "location": "oresrush", "how": "偷窃/购买帕普，也可在武器店购买（3100叶）" },
    { "name": "精准耳环", "en": "Unerring Earring", "type": "饰品", "location": "oresrush", "how": "偷窃/购买欧兹拉修栅栏另一侧的NPC", "effect": "发明家技能「会心瞄准镜」素材" },
    { "name": "启迪戒指", "en": "Enlightening Ring", "type": "饰品", "location": "silver_mine", "how": "沿木坡上到自下数第二层，进入最右端破木板的矿口。向右穿过暗道，出洞后过木板，再爬梯开箱。" },
    { "name": "阿尔皮欧涅护符", "en": "Alpione's Amulet", "type": "饰品", "location": "gravell", "how": "支线「阿尔皮欧涅的后续」奖励" },
    { "name": "华丽帽子", "en": "Gaudy Hat", "type": "防具", "location": "gravell", "how": "支线「伸手摘星」奖励" },
    { "name": "抵抗果实L", "en": "Resistant Nut (L)", "type": "道具", "location": "unfinished_tunnel", "how": "支线「洞窟里的怪物」奖励", "effect": "大幅提升属防" }
  ],
  "jobs": [
    { "name": "商人", "en": "Merchant", "location": "west_crackridge_wilds", "how": "从克拉克里奇西出口进入西克拉克里奇荒道，爬上北侧（西北）悬崖找到商人公会，与会长交谈获得第1张职业证。追加证：支付10万叶→第2张；支付30万叶→第3张。" },
    { "name": "武器大师（隐藏职业）", "en": "Armsmaster", "location": "gravell", "how": "打昏格拉维尔存档点右侧房屋前的讨债人，进屋与退休铁匠波尔塔交谈；持有任意一把生锈武器（如叶之地汀巴雷因城广场的生锈的长枪）即可获得职业证。初始技能为「六连击」「坚壁」及所交神器对应的技能，其余技能需集齐对应神器解锁。" }
  ],
  "tips": [
    "地区连通：南欧兹拉修荒道西接叶之地南库罗普提尔森道、南通日之野北琉砂原；克拉克里奇港停泊所连接叶之地东库罗普提尔森道。",
    "危险度分层：欧兹拉修与港口一带5~11级，克拉克里奇周边20~34级，格拉维尔一带45级，白色幽谷50级，可选迷宫难度跳跃较大。",
    "商人追加职业证只需花钱（10万/30万叶），帕尔提提欧的收取（Collect）与南/西克拉克里奇荒道的奶油咩咩都是赚钱好手段。",
    "武器大师只需一把生锈武器即可解锁，最方便的是叶之地汀巴雷因城广场的生锈的长枪，或用欧兹拉修的坚固十字镐换冬之地的生锈的剑。",
    "跨地区关键道具：克拉克里奇可疑商人的奇迹之石（明之地「筋疲力尽！」）、港口可疑男子的凤凰扇（日之野「库国的宝物」）、克拉克里奇的「来自地狱尽头」（纹之地「搜集奇书」→隐藏Boss）。",
    "格拉维尔隐藏事件：夜晚在村口外等到天亮，用泰米诺斯胁迫出现的少年，打倒影之少年可得日影之杖。",
    "月影教团信徒佩戴的新月项链只能偷窃或强夺获得。",
    "帕尔提提欧第4章尾声中，罗克与帕普一起在欧兹拉修铺设铁路。"
  ]
});
