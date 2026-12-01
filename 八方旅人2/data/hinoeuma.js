OT2.addRegion({
  "id": "hinoeuma",
  "name": "日之野",
  "en": "Hinoeuma",
  "continent": "west",
  "levelRange": "1-55",
  "starter": "光（剑士）",
  "intro": "西大陆东南部的沙漠地带，北接港湾之地、西北接叶之地。战火连年，由好战的库国统治，是剑士光的故乡。区域以赛之街为中枢向四方延伸：北边是开局小驿站琉驿，东西两侧是中期迷宫，最南端的库国城下町与五重塔则要在光的故事通关后才能自由进出，属于终盘内容。",
  "highlights": [
    "赛之街北部道场（剑士公会）领取剑士职业证",
    "东赛砂道地下的雷剑将祭坛：光的EX技能 Ultimate Stance（攻击全体化）",
    "五重塔五连战，击败祭司丙午神乐获得隐藏职业「咒术师」",
    "流沙牢狱：打倒流沙之主可得生锈的斧头（武器大师素材）与猎人第2张职业证的必需品",
    "朽寺：只能单人进入的高难度Boss「试刀杀人的卡鲁马」",
    "光通关后的库国：可用请求或购买拿到身经百战之枪、神圣光辉等终盘装备"
  ],

  "locations": [
    {
      "id": "northern_ryu_sands",
      "name": "北琉砂道",
      "en": "Northern Ryu Sands",
      "type": "field",
      "pos": [93.2, 9.1],
      "level": "前期（光开局区域）",
      "desc": "琉驿北方的砂道。北通荒野之地（南奥雷拉什荒野），东通港湾之地（运河港大桥），是光离开琉驿后的第一片野外。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "混乱粉末瓶（Bottle of Befuddling Dust）", "how": "在存档点旁码头乘独木舟向东，到小岛靠岸后沿短路取箱" },
        { "item": "骨枪（Bone Spear）", "how": "乘独木舟从桥下向西，靠上水域最西端北岸后步行取箱" },
        { "item": "扩散血清（Diffusing Serum）", "how": "过桥后走陆路到东北有瀑布和彩虹的绿洲，在绿洲岸边另乘独木舟，渡到对岸取宝箱（卡丝蒂调药素材）" }
      ],
      "npcs": [
        { "name": "冒险者 艾尔（Al）", "item": "支线「旅人的行囊」", "method": "对话", "note": "仅在光为初始角色时于此触发；盗贼夜间才会出现在桥北偏东的篝火旁" }
      ],
      "shops": [],
      "tips": "东边的陆口和水口都可通往卡纳尔布莱恩大桥，西北方向通荒野之地。桥边码头的东西两条水路各有一个宝箱；东北瀑布绿洲的扩散血清要从绿洲岸边另乘独木舟。"
    },
    {
      "id": "ryu",
      "name": "琉驿",
      "en": "Ryu",
      "type": "town",
      "pos": [91, 16],
      "level": "1",
      "desc": "库国边境的小型宿场，几乎只是个商队营地，却有酒馆、旅店、道具店与武器店，武器店在开局阶段相当强。",
      "story": ["光 第1章（非初始角色时在此触发，章末光逃到琉驿）", "光 第3章（尾声回到琉驿）", "阿格妮娅&光 交汇篇1"],
      "boss": [],
      "treasures": [
        { "item": "底力荔枝（Empowering Lychee）", "how": "武器店与道具店帐篷东侧（马车旁）的普通宝箱" },
        { "item": "稀有矿石（Rare Stone）", "how": "隐藏道具：从骆驼旁的商人处打听后出现在酒馆附近" },
        { "item": "强韧果实（Fortifying Nut）", "how": "隐藏道具：从南侧池塘中的男孩处打听后出现在他右侧坡顶" },
        { "item": "阔剑（Broadsword）", "how": "隐藏道具：夜间收买或调查篝火右侧佣兵后出现在武器店摊位后方" }
      ],
      "npcs": [
        { "name": "长老", "item": "木杖、活力石榴；情报「旅店打折」", "method": "偷窃/购买（白天）；探听/调查", "note": "营地西侧" },
        { "name": "男性商人（营地东侧）", "item": "扩散血清、底力荔枝（大）；情报「新装备上架」", "method": "偷窃/购买（白天）；探听/调查", "note": "取得情报后武器店追加沙暴之枪" },
        { "name": "女性商人", "item": "净化叶、狂风花、黏着花；隐藏道具李叶", "method": "偷窃/购买（白天）", "note": "营地东侧" },
        { "name": "池塘里的男孩", "item": "树之果实、光之果实", "method": "偷窃/购买（白天）", "note": "需乘独木舟到南侧池塘" },
        { "name": "佣兵（篝火左）", "item": "强力斧、赋能戒指", "method": "抢夺/恳求（夜晚）", "note": "对开局阶段而言很强，建议中期再来" },
        { "name": "佣兵（篝火右）", "item": "铁铠、敏捷戒指；可学技能 Steel Defenses", "method": "抢夺/恳求（夜晚）；挑战（白天学技能）", "note": "打听可得隐藏阔剑的位置" },
        { "name": "行商（武器店旁，夜）", "item": "治愈葡萄（大）、醒神李子、安眠草；隐藏底力荔枝在旅店旁", "method": "抢夺/恳求（夜晚）", "note": "可学技能 Heave Sand" },
        { "name": "尤米（Yomi）", "item": "交汇篇1的弹琵琶女子", "method": "收买（夜晚，800叶）", "note": "阿格妮娅与光都完成第2章后出现" }
      ],
      "shops": [
        "武器店：长剑、无名之剑、长枪、战戟（War Glaive）、铁斧、冠纹巨盾等，取得商人情报后追加沙暴之枪（Sandstorm Spear，10000叶）",
        "道具店：治愈葡萄、醒神李子、还魂橄榄、光明草、李叶、狂风花、黏着花等"
      ],
      "tips": "光为初始角色时，第1章在库国结束后就以琉驿为起点，此后直到通关光的故事都无法回到库国。其他角色来招募光时，需在琉驿协助他击退佣兵，再游玩他的第1章。交汇篇上篇从南侧池塘乘独木舟向南划，在南岸码头上岸，再沿坡登上赏月山丘。"
    },
    {
      "id": "sai",
      "name": "赛之街",
      "en": "Sai",
      "type": "town",
      "pos": [70.1, 34.6],
      "level": "17",
      "desc": "沙漠中心的要塞城市，旧称「大蛇要塞」，原属旧乌国，二十年前被库国攻占，现在收容了大批难民。剑士公会（道场）就在这里。",
      "story": ["卡丝蒂 第2章（赛之街路线）", "阿格妮娅 第4章（部分）"],
      "boss": [],
      "treasures": [
        { "item": "醒神李子（大）（Inspiriting Plum (M)）", "how": "从南口城门内左边的拒马缝穿到低处砂地，向西走到倒木旁取箱" },
        { "item": "风精灵石（大）（Wind Soulstone (M)）", "how": "从酒馆前的石灯笼沿崖边向右登石阶，到高台后去马苏德家左侧取箱" },
        { "item": "治愈葡萄（大）（Healing Grape (M)）", "how": "隐藏道具：打听通往东区路上的士兵后，出现在酒馆旁通往房屋的坡道上" },
        { "item": "强力斧（Strong Axe）", "how": "隐藏道具：打听井边房屋内的居民后，登道场台阶，在门左侧堆叠的木箱旁取得" }
      ],
      "npcs": [
        { "name": "入口处的居民", "item": "羽毛斗篷、银盾、还魂橄榄（大）；情报「探听更容易」", "method": "偷窃/购买（白天）；调查", "note": "会用 Ultimate Crescent Sweep，实力极强，不建议挑战" },
        { "name": "医疗帐篷前的士兵", "item": "治疗草、衰弱花、清醒之石", "method": "偷窃/购买（白天）", "note": "实力较强" },
        { "name": "医疗帐篷旁的年轻战士", "item": "治愈葡萄（大）、活力石榴（大）；支线「朽寺的猎剑人」委托人", "method": "偷窃/购买（白天）", "note": "旁边的居民可学 First Aid" },
        { "name": "道场前的弟子", "item": "银剑、道场袴；情报「挑战更容易」", "method": "偷窃/购买（白天）；探听", "note": "可学 Cleave in Two" },
        { "name": "道场内三名弟子", "item": "沙暴之枪、战戟、小鸦（Little Crow）、还魂橄榄、底力荔枝（大）、双生花等", "method": "偷窃/购买（白天）", "note": "可学 Twofold Thrust、Hazy Slash、Slice" },
        { "name": "道场内的前弟子（夜）", "item": "巨人之刃（Giant's Blade，物攻+323）、帝国头盔、活力石榴（特大）", "method": "抢夺/恳求（夜晚）", "note": "可学 Rend Earth。强度远超当地，建议终盘再来" },
        { "name": "道路上两名士兵（夜）", "item": "大刀、冠纹巨盾、冠军之衣、强力斧、骷髅头盔、强韧果实（大）", "method": "抢夺/恳求（夜晚）", "note": "左边的士兵可透露「新装备上架」；两人都很强" },
        { "name": "酒馆前的商人", "item": "古钱币、琵琶（Lute）", "method": "偷窃/购买（白天）", "note": "琵琶是泰米诺斯通关后支线「希尔露特的后日谈」的必需品" },
        { "name": "马苏德与女儿", "item": "马苏德：古钱币、底力荔枝（大/特大）；女儿：手帕、暴击手镯", "method": "偷窃/购买（白天）", "note": "马苏德在酒馆右侧崖边石阶上方，女儿在井左边。完成帕尔提提欧「商机的气息（赛之街）」后可买卖或偷取随身物品。" },
        { "name": "医师 Mao", "item": "净化叶×2、复苏果酱", "method": "偷窃/购买（白天）", "note": "卡丝蒂第2章（赛之街）完成后在医疗帐篷内，可学 Convalescence" }
      ],
      "shops": [
        "剑士公会（北部道场）：首次与师范对话即获得剑士职业证",
        "武器店：海盗之斧、小鸦、大刀、雷光战戟、隐秘之刃、碎岩斧、尖刺盾、战斗头巾、斗士头巾、铁铠、道场袴、赋能戒指等",
        "旅店与酒馆在入口附近；道具店在东区"
      ],
      "tips": "沿下层街道向西，从木栏间石阶上平台可进大白医疗帐篷。去砂流之道则沿下层街道继续向西，在卡丝蒂第2章开放后出城。沿主街从井旁登阶通北面的剑士公会，沿下层横街向东进东区。新德尔斯塔支线「贝萝妮卡的后日谈」需要在东区对普拉特之妻使用探听。"
    },
    {
      "id": "sai_east",
      "name": "赛之街 东区",
      "en": "Sai: East District",
      "type": "town",
      "pos": [73.9, 35.7],
      "level": "17-34",
      "desc": "赛之街的贫民区，有孤儿院、道具店和舞娘库阿妮的雕像，阿格妮娅第4章主要在这里展开。",
      "story": ["阿格妮娅 第4章"],
      "boss": [],
      "treasures": [
        { "item": "复苏草（Herb of Revival）", "how": "登上雕像广场后，从孤儿院正门右边的直梯爬上去，在屋顶后侧取箱" },
        { "item": "破旧的裙子、破旧的鞋子（Tattered Dress / Tattered Shoes）", "how": "沿孤儿院与道具店之间的窄巷向北，用地图指令让看守昏倒。进屋开两只宝箱，屋里还有舞娘日记" },
        { "item": "战斧（Battle Hatchet）", "how": "完成支线「亡国的设计图」修好建筑后，从木匠师傅左侧下短木阶，在木栏旁取箱" },
        { "item": "精炼之剑（Refined Sword）", "how": "完成「亡国的设计图」后，木匠师傅右侧爬梯子上去的宝箱" },
        { "item": "古钱币（Antique Coin）", "how": "隐藏道具：夜间打听东区入口的居民，在修好的建筑顶上" }
      ],
      "npcs": [
        { "name": "东区入口的两人（白天）", "item": "治愈葡萄串、醒神李子篮、活力石榴（特大）、还魂橄榄等", "method": "偷窃/购买（白天）", "note": "" },
        { "name": "木匠（街道中段）", "item": "轻钱袋、天使之戒", "method": "偷窃/购买（白天）", "note": "" },
        { "name": "道具店门口的木匠", "item": "战斧、尖帽、暴击耳环", "method": "偷窃/购买（白天）", "note": "" },
        { "name": "广场上的孩子们", "item": "咒术师之杖、糖果、睡眠粉末瓶、梳子等", "method": "偷窃/购买（白天）", "note": "可打听孤儿院内与北侧台阶上的隐藏道具" },
        { "name": "木匠师傅", "item": "银斧、旧布；支线「亡国的设计图」委托人", "method": "偷窃/购买（白天）", "note": "东区北部破损建筑前" },
        { "name": "东区摊位旁的女性居民（夜）", "item": "禁忌之枪（Forbidden Spear，物攻+320）、元素增幅器（属攻+100）、梦幻花", "method": "抢夺/恳求（夜晚）", "note": "实力极强，终盘再来" },
        { "name": "普拉特夫妇", "item": "勇气草、抵抗果实（大）、糖果×2、治愈葡萄串", "method": "偷窃/购买（白天）", "note": "阿格妮娅第4章完成后在孤儿院内" }
      ],
      "shops": [
        "道具店：治愈葡萄（大）、还魂橄榄（大）、复苏草、暗蒲公英、守护叶、双生花等，是赛之街唯一的道具店"
      ],
      "tips": "由西口沿下层街道到遮阳摊，登摊左的石阶到雕像广场。道具店右边的木阶上到木匠平台，广场东端的宽石阶通龙望之丘（危险等级34）。"
    },
    {
      "id": "dragonridge",
      "name": "龙望之丘",
      "en": "Dragonridge",
      "type": "dungeon",
      "pos": [79.6, 36.6],
      "level": "34",
      "desc": "俯瞰赛之街的沙漠断崖，阿格妮娅第4章的迷宫。",
      "story": ["阿格妮娅 第4章"],
      "boss": [
        { "name": "保镖 贝萝妮卡", "en": "Veronica", "level": "34", "weakness": ["短剑", "斧", "火", "冰", "暗"], "tips": "会自我强化并追加盾值，另有全体风属性攻击。存档点旁的暴风护符给主力装上可大幅减伤。准备两种以上能打弱点的角色，破盾后集中BP输出。" }
      ],
      "treasures": [
        { "item": "风之低语（Wind Whisperer，短剑）", "how": "入口东行至第一组弧形石阶，从两盏石灯之间下坡，向左绕到崖台下开红箱" },
        { "item": "底力荔枝（Empowering Lychee）", "how": "走到崖顶主路南转处，靠右绕过岩壁，上棕榈旁的高台" },
        { "item": "醒神李子篮（Inspiriting Plum Basket）", "how": "从东侧沿几段弧形石阶下到下段，转向西之前走右侧短路到崖边" },
        { "item": "暴风护符（Tempest Amulet）", "how": "沿下层路向西上阶到存档点，再从右侧岩壁下的低道钻进去" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "敌人以沙漠虫、杀手虫为主，等级较高，也可作为30级前后的练级点。风之低语对魔法型阿格妮娅很好用。"
    },
    {
      "id": "sandflow_pass",
      "name": "砂流之道",
      "en": "Sandflow Pass",
      "type": "field",
      "pos": [63.2, 35.1],
      "level": "16",
      "desc": "赛之街西侧的流沙山道，赛之街与敌国交战的前线。卡丝蒂第2章开始后才开放。",
      "story": ["卡丝蒂 第2章（赛之街路线）"],
      "boss": [],
      "treasures": [
        { "item": "石英之刃（Quartz Blade）、钢枪（Steel Lance）、骨铠（Bone Mail）", "how": "入口右手边的房屋，引开或打倒门口士兵后进入，屋内三个宝箱" },
        { "item": "底力荔枝（大）（Empowering Lychee (M)）", "how": "存档后西行，道路转北处" },
        { "item": "激励手镯（Stimulating Bracelet，最大SP+50）", "how": "沿台阶上行，台阶变弧形时调查右侧岩石的隐藏路" },
        { "item": "强化血清（Strengthening Serum）", "how": "剧情后继续西行，道路转南时左前方大岩石背后的隐藏路" }
      ],
      "npcs": [
        { "name": "守门士兵", "item": "治愈葡萄、治愈葡萄（大）、治愈葡萄串", "method": "偷窃/购买（白天）；也可引导/诱惑/偷袭使其离开", "note": "本区唯一可互动的NPC，挡着有三个宝箱的房屋" }
      ],
      "shops": [],
      "tips": "本区敌人：刺客虫、沙漠猿V（仅白天）、巨蝎、沙虫、枯萎流浪草。"
    },
    {
      "id": "old_campsite",
      "name": "野营地遗迹",
      "en": "Old Campsite",
      "type": "field",
      "pos": [63.2, 31.1],
      "level": "16",
      "desc": "沿砂流之道西行抵达的营地废墟，北面的洞口通往沙狮巢穴。",
      "story": ["卡丝蒂 第2章（赛之街路线）"],
      "boss": [],
      "treasures": [
        { "item": "双生花（Dual Flower）", "how": "营地右侧破损的地板上" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "进入北侧洞窟前在这里存档。"
    },
    {
      "id": "sand_lions_den",
      "name": "沙狮巢穴",
      "en": "Sand Lion's Den",
      "type": "dungeon",
      "pos": [65.5, 27],
      "level": "17",
      "desc": "沙狮挖出的地下隧道，卡丝蒂第2章（赛之街路线）的Boss迷宫。",
      "story": ["卡丝蒂 第2章（赛之街路线）"],
      "boss": [
        { "name": "沙狮（蚁狮怪）", "en": "Sand Lion", "level": "17", "weakness": ["枪", "斧", "冰", "光", "暗"], "tips": "盾值5→7→9。会用沙之陷阱把1~2名队员拖入地下并吸血，破盾即可救出；大沙暴会全体致盲。盾值升到9后开始蓄力「浊流」，必须在下回合前破盾。卡丝蒂用光之百合+暗蒲公英调配可同时打光暗弱点；装上本迷宫的毒斧可让它持续中毒。注意别把BP一口气用完。" }
      ],
      "treasures": [
        { "item": "还魂橄榄（特大）（Olive of Life (L)）", "how": "北行至道路左转处，某个火把旁的隐藏路" },
        { "item": "治愈葡萄串（Healing Grape Bunch）", "how": "东侧土桥对面看到的宝箱，需从脚下的通道绕过去" },
        { "item": "毒斧（Poisoned Hatchet）", "how": "南行岔路走右边的宽通道，尽头钻进小路折返" },
        { "item": "扩散剂（把单体效果变为全体）", "how": "在遇到埃德蒙的位置向左（西）走" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "沙狮掉落/偷取：恢复果酱（Refreshing Jam）。"
    },
    {
      "id": "southern_sai_sands",
      "name": "南赛砂道",
      "en": "Southern Sai Sands",
      "type": "field",
      "pos": [71.2, 38.7],
      "level": "16",
      "desc": "布满废墟的蜿蜒砂道，北通赛之街，东西分别接东赛砂道与西赛砂道。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "光明草（Herb of Light）", "how": "从东赛砂道入口沿沙路向西一段，转北到棕榈和残墙下方的空地" },
        { "item": "6200叶", "how": "从东赛砂道入口西行过岔口，再向西一小段后转南，绕进残屋旁的低地" },
        { "item": "活力石榴（大）（Energizing Pomegranate (M)）", "how": "在下层路往北，登上石拱门正南的小台阶，箱子在拱门前" },
        { "item": "醒神李子篮（Inspiriting Plum Basket）", "how": "从去赛之街的石板道南头路牌向西，往北绕进残墙旁的空地" }
      ],
      "npcs": [
        { "name": "瘦弱的商人", "item": "醒神李子篮、赋能手镯、元素长袍", "method": "购买（白天，推荐）/偷窃", "note": "从赛之街长石阶脚下的石板岔口向东，绕到大石拱后方的破拱和枯树旁。会用 Soporific Slash，实力较强，用钱买比偷更稳" }
      ],
      "shops": [],
      "tips": "从东赛砂道沿下层砂道向西，走石拱门左下方的弧形阶，经存档点接上石板道。往北上长石阶到赛之街。去西赛砂道则从石板道南头的路牌向西，过废墟南侧的短阶，沿石板路走到残屋前，从沙路西端换景。"
    },
    {
      "id": "eastern_sai_sands",
      "name": "东赛砂道",
      "en": "Eastern Sai Sands",
      "type": "field",
      "pos": [87.6, 39.9],
      "level": "16",
      "desc": "连接港湾之地（西康宁溪海岸）与南赛砂道的砂道，北有朽寺，南有雷剑将祭坛。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "治愈葡萄串（Healing Grape Bunch）", "how": "从西康宁溪海岸进入后往北" },
        { "item": "火精灵石（大）（Fire Soulstone (M)）", "how": "从中央岩石区南侧沿沙坡上到独立岩台，在台边开箱" },
        { "item": "战戟（War Glaive）", "how": "从中央岩石区旁的第一段石阶脚下向右，绕过岩柱，到棕榈旁的崖下开箱" },
        { "item": "底力荔枝（大）（Empowering Lychee (M)）", "how": "存档点北方坡道一路上到顶" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "从中央岩石区旁上第一段石阶，沿崖边铺石路向东，再上长阶到朽寺（只能单人进入）。从西侧存档点沿主路稍向东，在瓦砾间转南，穿过残破屋檐后下石阶到雷剑将祭坛。"
    },
    {
      "id": "decaying_temple",
      "name": "朽寺",
      "en": "Decaying Temple",
      "type": "dungeon",
      "pos": [88.8, 35.4],
      "level": "40",
      "desc": "位于东赛砂道北端的神秘遗迹，只允许1名旅人进入（雇佣/诱惑的NPC也不行）。",
      "story": [],
      "boss": [
        { "name": "试刀杀人的卡鲁马", "en": "Karma", "level": "40", "weakness": ["阶段1：枪/短剑/斧/杖/冰/雷", "阶段2：剑/短剑/弓/火/冰/雷", "三阶段：无弱点（1盾）", "四阶段：全弱点（15盾）"], "tips": "盾值7/8/1/15。每个姿态有4次攻击的倒数，最后一击「Killer Karma」造成9999伤害几乎必死，必须在此之前破盾（支援技能 Hang Tough 可保1HP）。「虎与狼」姿态下会闪避所有加BP的攻击与潜在能力，且未命中会被反击。「无瑕之构」无弱点，可用剑士的反击架势（Vengeful Blade）、舞娘的 Ruinous Kick、全能精灵石、泰米诺斯/奥修特的潜在能力破盾。最后「不破之构」15盾但全弱点，用剑士多段剑技或武器大师 Sixfold Strike 速破。推荐光（剑士/盗贼副职，用 HP Thief 回血）或索洛奈。" }
      ],
      "treasures": [
        { "item": "睡眠粉末瓶（Bottle of Sleeping Dust）", "how": "进第一大厅，从中央瓦砾的右边绕到瓦砾内侧开箱" },
        { "item": "活力石榴（大）（Energizing Pomegranate (M)）", "how": "沿第一大厅的东侧柱廊向北，转进东北小室，在碎石旁开箱" },
        { "item": "20000叶", "how": "从存档台向左沿栏杆走到尽头，向北上楼梯，再往右到上层平台右侧的宝箱" },
        { "item": "狙击之弓（Sniper's Bow，物攻+186、命中+56）", "how": "从存档台往右绕柱，到回廊东端光束下的碎石旁开箱" },
        { "item": "炎龙之矛（Fire Dragon's Glaive，枪，物攻+318、回避+95，火属性攻击伤害+30%，全游戏唯一入手处）", "how": "从存档台左侧上楼，到20000叶宝箱所在平台，沿地毯穿过北墙挂轴进密室" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "要先在酒馆把队伍减到1人。如果初始角色的故事还没通关，就只能派初始角色进去。卡鲁马掉落「祖传之剑」（Keepsake Sword），交给赛之街的年轻战士完成支线。"
    },
    {
      "id": "altar_thunderblade",
      "name": "雷剑将祭坛",
      "en": "Altar of the Thunderblade",
      "type": "shrine",
      "pos": [85, 44.8],
      "level": "16",
      "desc": "供奉雷剑将布兰德的地下祭坛，光在此习得EX技能。",
      "story": [],
      "boss": [],
      "treasures": [],
      "npcs": [],
      "shops": [],
      "tips": "从东赛砂道西侧存档点沿主路稍向东，在瓦砾间转南。穿过残破屋檐并下石阶后进祭坛，沿里面的直长阶下到祭台，从右侧绕到中央雕像正前方。光在队时调查雕像，习得EX技能 Ultimate Stance（10SP，3/5/7/9回合内普通攻击变为全体攻击），对付多弱点杂兵群极其好用。没有敌人和Boss。"
    },
    {
      "id": "western_sai_sands",
      "name": "西赛砂道",
      "en": "Western Sai Sands",
      "type": "field",
      "pos": [51.8, 35.8],
      "level": "中期",
      "desc": "环绕绿洲的砂道。北通叶之地东韦尔格罗夫森道，南通东库砂道，西北有流沙牢狱。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "铁盾（Iron Shield）", "how": "从东口向西接上石板主路，再往北，从宽石阶前的东岔绕到残墙北面。走过残拱折向南，在拱门下方开红箱" },
        { "item": "还魂橄榄（特大）（Olive of Life (L)）", "how": "上北面宽石阶，在阶顶向左沿岩壁和木栅走到林缘，宝箱在木栅旁" },
        { "item": "强化果酱（Reinforcing Jam）", "how": "从存档点沿石板路向南，穿过南墙门洞下阶。出门后向东沿墙走到长梯，爬上瞭望塔取箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "北面宽石阶脚下向西，经棕榈旁的窄石阶到流沙牢狱。上宽石阶后走右岔可到东韦尔格罗夫森道。沿石板路向南，穿南门下阶后继续向南可到东库砂道。从石板路西侧的码头乘船，可分别到湖西货摊和小屋的码头。湖中偶尔可遇海洋章鱼旅人（Octopuff）。去光第5章时从赛之街经南赛砂道、西赛砂道和东库砂道到南库砂道。"
    },
    {
      "id": "quicksand_gaol",
      "name": "流沙牢狱",
      "en": "Quicksand Gaol",
      "type": "dungeon",
      "pos": [46.8, 32.1],
      "level": "30",
      "desc": "沙虫栖息的流沙洞窟，西赛砂道西北的支路尽头，属于可选迷宫。",
      "story": [],
      "boss": [
        { "name": "流沙之主", "en": "Lord of the Sands", "level": "30", "weakness": ["剑", "短剑", "斧", "冰", "光"], "tips": "7盾，开场召唤2只沙漠虫（各4盾，弱点剑/斧/风/光）锁住本体弱点，先用剑/斧/风/光清掉沙漠虫。单独时每回合行动2次并会蓄力 Sandstorm Slash（全体大伤害+降防），必须破盾打断；吞食会让1人离场直到破盾。血量进入红色后会再召唤沙漠虫。剑士满BP的多段剑技削盾很快，务必带专职治疗。" }
      ],
      "treasures": [
        { "item": "风精灵石（特大）（Wind Soulstone (L)）", "how": "从沙坑南缘往东上长石阶，转左到突出的岩台" },
        { "item": "明亮之石（Bright Stone）", "how": "回到东侧长石阶上端，绕到石柱后的岔口。从火把旁走被岩壁遮住的低路，沿坡到红箱" },
        { "item": "焦骨之枪（Scorched Bone Spear，提升火属性威力）", "how": "绕过东侧石阶顶的石柱，从柱后岔口沿宽坡上到高台，再往右开火把旁的红箱" },
        { "item": "强化果酱（Reinforcing Jam）", "how": "沿沙坑南缘向西，绕到石柱左边上岩台，在横岩下取箱" },
        { "item": "生锈的斧头（Rusty Axe）", "how": "从沙坑南缘两块石头间的斜坡下到金箱前，确认挑战流沙之主，胜利后开箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "流沙之主掉落「流沙魔物之肝」（Quicksand Monster's Liver），交给猎人公会即可换取猎人第2张职业证。击败后流沙之主有约3%概率作为普通遇敌出现，奥修特可以捕获。"
    },
    {
      "id": "eastern_ku_sands",
      "name": "东库砂道",
      "en": "Eastern Ku Sands",
      "type": "field",
      "pos": [48.5, 54.7],
      "level": "45",
      "desc": "通往库国的沙漠砂道。北接西赛砂道，西口短石阶通南库砂道，南端向东可在石柱遗迹下找到静谧洞窟。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "活力石榴（特大）（Energizing Pomegranate (L)）", "how": "从西赛砂道进入后走第一条左岔，沿短石坡上岩台" },
        { "item": "引火者（Firestarter，剑，物攻+195、属攻+298、提升火属性威力）", "how": "入口两侧宝箱过后走第一条西岔，到枯树旁的沙坑" },
        { "item": "雷精灵石（特大）（Thunder Soulstone (L)）", "how": "回到入口贴右墙走，区域东北角" },
        { "item": "安眠草（Slumber Sage）", "how": "主路走到南端，绕岩缘走南侧坡道上岩台" },
        { "item": "治愈葡萄串（Healing Grape Bunch）", "how": "在通往南库砂道的西岔以北走存档点支路，经过木路牌和存档点后转向北，取悬岩下的宝箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "沿主路走到南端再向东，走到石造遗迹，从立柱下的暗口进入静谧洞窟。"
    },
    {
      "id": "tranquil_grotto",
      "name": "静谧洞窟",
      "en": "Tranquil Grotto",
      "type": "dungeon",
      "pos": [60.6, 54.7],
      "level": "45",
      "desc": "库国东方沙丘中的古代遗迹，深处供奉着圣火，是交汇篇与最终章的舞台。",
      "story": ["阿格妮娅&光 交汇篇2", "最终章「黎明之旅」（圣火之一）"],
      "boss": [
        { "name": "尤米（挑战）", "en": "Yomi", "level": "45", "weakness": ["枪", "弓", "光"], "tips": "光1对1的挑战战，4盾，攻击不算痛。用枪类技能或反击架势（Vengeful Blade）削盾，破盾后用满BP的布兰德之剑（Brand's Blade）或真十文字斩收尾。胜利得冰精灵石（特大），光可习得冰属性技能 Forlorn Requiem。" }
      ],
      "treasures": [
        { "item": "还魂橄榄（特大）（Olive of Life (L)）", "how": "过存档点和壁画平台，下阶后再上短阶。从南北分岔走南侧长阶，宝箱在阶脚" },
        { "item": "神秘匕首（Mysterious Dagger，物攻/属攻各+266）", "how": "从橄榄宝箱前的阶脚向东、转北穿过夹墙窄道，取箱后原路回分岔" },
        { "item": "强化果酱（Reinforcing Jam）", "how": "从分岔走北侧台阶进入石造遗迹，上到第一层石台后向东走，下斜阶至低处宝箱" },
        { "item": "25000叶", "how": "回到第一层石台，从西侧继续上顶层，沿横廊走到东端尽头" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "顶层横廊中央的宽阶向北通尤米与圣火台。尤米是剧情挑战，最终章时洞内会出现约51级以上的敌人。"
    },
    {
      "id": "southern_ku_sands",
      "name": "南库砂道",
      "en": "Southern Ku Sands",
      "type": "field",
      "pos": [31.6, 55.4],
      "level": "5（第1章）/45（第5章）",
      "desc": "库国城下的外围战场，东南小丘是「英雄之丘」（Crest of Heroes）。光的故事从这里开始，也在这里迎来最终章。",
      "story": ["光 第1章", "光 第5章（起点营地）"],
      "boss": [
        { "name": "南军将领", "en": "Southern General", "level": "1", "weakness": ["剑", "雷"], "tips": "4盾，随从南军士兵II（2盾，弱点剑、枪、雷）。先用鸣·雷的雷鸣突刺（枪+雷）秒杀随从，再集中攻击将领，小心全体横扫。" },
        { "name": "立津·米修约", "en": "Ritsu Mishuyo", "level": "5", "weakness": ["剑", "弓", "火"], "tips": "5盾，带2名随从（1盾，弱点剑、枪、弓、火）。先清随从，立津蓄力「沙之刃」时用存好的BP破盾打断；战斗中途光会觉醒潜在能力。事先在城下町挑战守卫学会弓技 Piercing Arrow、挑战老人学会火技 Ignition 会轻松很多。" }
      ],
      "treasures": [
        { "item": "活力石榴（Energizing Pomegranate）", "how": "从城桥南边的分岔向东到码头，乘独木舟往西穿桥下，在西北角靠北岸登陆后步行取箱" },
        { "item": "火精灵石（Fire Soulstone）", "how": "城桥南边的分岔向西，到两座帐篷西侧（第5章攻破外围防线后的西北侧）" },
        { "item": "光明草（Herb of Light）", "how": "从东口往西，过英雄之丘岔口后循砂道北转，从木制瞭望塔下的短岔取箱" },
        { "item": "醒神李子（Inspiriting Plum）", "how": "沿折返坡道登英雄之丘，从半坡存档点向东到岩台" }
      ],
      "npcs": [
        { "name": "行商（第1章）", "item": "补给品", "method": "对话购买", "note": "英雄之丘存档点附近的坡道" },
        { "name": "尤米（夜）", "item": "留声机唱片", "method": "抢夺（夜晚）", "note": "交汇篇2完成后夜间出现在英雄之丘" }
      ],
      "shops": [
        "第5章营地：旅店、酒馆与商店，出售治愈葡萄（大）260叶、醒神李子（大）900叶、还魂橄榄（大）3000叶、扩散血清3000叶、强化血清4000叶、勿忘我、勇气草等"
      ],
      "tips": "第1章中可从库国西南码头乘独木舟往东直接到这里。光的故事通关前南库砂道大部分被封锁。"
    },
    {
      "id": "ku_castle_town",
      "name": "库国 城下町",
      "en": "Ku: Castle Town",
      "type": "town",
      "pos": [31.6, 48.5],
      "level": "45",
      "desc": "位于西大陆最西南端的战争之国库国的城下町，光的故乡。光的第1章结束后便无法进入，直到光的故事通关。",
      "story": ["光 第1章", "光 第5章", "阿格妮娅&光 交汇篇2（准备阶段）"],
      "boss": [],
      "treasures": [
        { "item": "治愈葡萄（Healing Grape）", "how": "武器店北侧小巷两栋民宅中左边第二栋（西侧民宅）内" },
        { "item": "醒神李子（Inspiriting Plum）", "how": "沿主街走到北门外，爬门右侧贴墙的直梯，登墙后向左过门洞上方，到左侧塔楼内取箱" },
        { "item": "还魂橄榄（特大）（Olive of Life (L)）", "how": "隐藏道具：打听酒馆西边的药师后，出现在北部武器库" },
        { "item": "保护项链（Protective Necklace）", "how": "隐藏道具：夜间打听酒馆外的神官后，出现在东侧高处的房屋内" }
      ],
      "npcs": [
        { "name": "弁庆（Benkei）", "item": "身经百战之枪（Battle-Tested Spear，物攻+390、暴击+120）、保护手镯、红豆粥", "method": "偷窃/购买（约95000叶）/恳求（约80级）", "note": "光通关后在城北；完成支线「美香的后日谈」后移居库城。全游戏顶级长枪" },
        { "name": "尤米（Yomi）", "item": "守护者法衣（Protector's Vestments，物防+112、属防+208、速度+69）、酒馆唱片「Scarlet Folk Song」", "method": "偷窃/购买（白天）", "note": "白天在西侧城墙上（交汇篇剧情相关）" },
        { "name": "美香（Mikka）", "item": "手作饭团×2、光明草；支线「美香的后日谈」委托人", "method": "偷窃/购买（白天）", "note": "城北存档点附近" },
        { "name": "马匹出租人", "item": "治愈葡萄（大）、醒神李子（大）、烧焦的马蹄铁；支线「逃走的马儿」委托人", "method": "偷窃/购买（白天）", "note": "入口附近" },
        { "name": "青梅竹马的女孩", "item": "支线「最强之人」委托人", "method": "对话", "note": "酒馆外；巷子里的自夸盾兵与骄傲枪兵合计携带红豆粥、梳子、必中手镯及多种果实" },
        { "name": "酒馆里的木匠", "item": "白金斧、活力石榴（大）、坚韧果实（大）", "method": "偷窃/购买（白天）", "note": "" },
        { "name": "西侧的居民与库国士兵", "item": "勇气草、还魂橄榄（大）、士兵之枪、神盾（Aegis Shield）、火精灵石（大）", "method": "偷窃/购买（白天）", "note": "" },
        { "name": "城墙上的孩子们", "item": "沙漠之枪、保护戒指、稀有矿石等", "method": "偷窃/购买（白天）", "note": "女孩知道酒馆内的隐藏抵抗果实（特大）" },
        { "name": "屠夫泽托（Zeto，夜）", "item": "斗士头巾、光之果实（特大）", "method": "抢夺/恳求（夜晚）", "note": "酒馆外；白天会在库城内" },
        { "name": "武器库里的士兵与军官（夜）", "item": "沙漠铠甲、强韧果实（大）、阔剑、暴击手镯", "method": "抢夺/恳求（夜晚）", "note": "军官被调查后可透露「新装备上架」" }
      ],
      "shops": [
        "武器店（后期）：敏捷手镯、大头盔（13000叶）、精金小盾（18000叶）、沙漠板甲（24000叶）等",
        "道具店：治愈葡萄（大）、醒神李子（大）、还魂橄榄（大）、勇气草、双生花、强化血清等"
      ],
      "tips": "从南库砂道过桥入城后，向西沿临水横街可到酒馆及灯旁的石阶码头，沿主街北上可到朱玄城前。船从桥下过，走水路入城时在桥西灯旁的木码头靠岸。第1章白天可用「挑战」学技能：月（酒馆外，投掷小刀/短剑）、酒馆客人和木匠（斧技 Sever）、马匹出租人（杖技 Disciplinary Strike / Brain Bash）、被训斥的守卫（弓技 Piercing Arrow）、药师（First Aid）、老人（火技 Ignition）。光通关后可进入五重塔。"
    },
    {
      "id": "castle_ku",
      "name": "库城（含库城入口）",
      "en": "Castle Ku / Castle Ku: Entrance",
      "type": "dungeon",
      "pos": [33.5, 45.7],
      "level": "45",
      "desc": "库国的王城与城前广场。广场西侧是宝物库，东侧是五重塔，沿中央石阶进入朱玄城。光第1章与第5章的决战在此展开。",
      "story": ["光 第1章", "光 第5章"],
      "boss": [
        { "name": "将军 立津·米修约", "en": "General Ritsu", "level": "45", "weakness": ["枪", "弓", "火", "暗"], "tips": "盾值7→9→11，盾值每提升一次每回合行动次数+1（最多3次）。几乎全是物理攻击，常带全体致盲。用盗贼的减攻、致盲、商人的闪避（Sidestep）大幅降低伤害；猎人的 Precise Shot 可快速削盾。" },
        { "name": "国王 无间·库", "en": "King Mugen", "level": "45", "weakness": ["阶段1：枪/斧/雷/光", "阶段2：剑/冰/风"], "tips": "盾值6→9。频繁施加恐怖（无法使用BP），带卡丝蒂或勇气草及时解除；半血后使用斩首（单体HP变1）并蓄力「地狱之门」。红血后弱点变为剑，光的多段剑技可以连续破盾。" },
        { "name": "黑暗之光（比试）", "en": "Hikari (Shadow)", "level": "45", "weakness": ["剑", "斧", "光"], "tips": "光1对1的剧情挑战战，可先换副职、回复后再战。打到一定血量后会进入剧情，用自动充满的BP收尾。" },
        { "name": "魔化无间（被暗影吞噬的王）", "en": "Enshrouded King", "level": "45", "weakness": ["剑", "枪", "弓", "杖", "雷", "风"], "tips": "10盾，武器弱点会轮流锁定（看发红光的武器），雷/风属性弱点始终开放。行动次数会从2次增到4次，「撕裂斩」会永久减少BP上限。开局就叠减攻、致盲与防御Buff，安排1人专职治疗；破盾时集中输出（光的潜在能力、神官 Mystical Staff、猎人 Precise Shot）。掉落杀戮之弓。" }
      ],
      "treasures": [
        { "item": "1600叶", "how": "库城入口西侧建筑内（第1章跟踪城堡商人时）" },
        { "item": "暴击戒指（Critical Ring）", "how": "进朱玄城后在中央红毯楼梯下向左，从一楼西翼红柱旁的南侧通道进入宝物库上层" },
        { "item": "雷精灵石（Thunder Soulstone）", "how": "库城一楼进门左转，西侧" },
        { "item": "治愈葡萄（Healing Grape）", "how": "从中央红毯楼梯上二楼后左转，沿走廊进左侧房间取箱" },
        { "item": "强韧果实（Fortifying Nut）", "how": "沿二楼东侧楼梯到转角平台，下直梯，再绕到屏风右侧，在红毯上取箱" },
        { "item": "胧的日记（Oboro's Journal，重要道具）", "how": "二楼东侧转角下直梯后，调查强韧果实宝箱左侧矮桌上闪光的壶" }
      ],
      "npcs": [
        { "name": "城门口受伤的士兵（第1章限定）", "item": "底力荔枝", "method": "对话", "note": "第1章返回燃烧的城下町后、进入王城前与他对话，之后不再出现" },
        { "name": "库城入口的三名女性", "item": "鬼斩（Ogre's Bane）、绯红之枪（Crimson Spear）、兽王弓（King of Beasts）、风之护符、醒神李子篮", "method": "偷窃/购买（白天）", "note": "通关光的故事后；左边的商人被调查后可学到「诱惑更容易」" },
        { "name": "宝物库的财务官", "item": "稀有矿石、古董、保护项链；支线「库国的宝物」委托人", "method": "偷窃/购买（白天）", "note": "库城入口西侧建筑内" },
        { "name": "库城入口的两名卫兵（夜）", "item": "碎石刀（Stonesplitter）、大师之盾、光之果实（特大）、士兵之枪等", "method": "抢夺/恳求（夜晚）", "note": "" },
        { "name": "城内楼梯下的库国士兵", "item": "许佩里昂之枪（Hyperion Spear）、斗士头巾、沙漠铠甲", "method": "偷窃/购买（白天）", "note": "" },
        { "name": "宰相", "item": "刺客匕首（Assassin's Dagger）、冰精灵石（特大）、光之百合等（与身旁居民合计）", "method": "偷窃/购买（白天）；探听得「挑战更容易」", "note": "" },
        { "name": "库国军官（夜）", "item": "神圣光辉（Divine Splendor，剑，物攻+345、速度+110）、稀有金属战戟、斗士头巾", "method": "抢夺/恳求（夜晚，恳求需约66级）", "note": "夜间与宰相在一楼左侧" }
      ],
      "shops": [],
      "tips": "第5章中库城敌人：精锐库国士兵、库国弓兵、火之守卫/馆长/哨兵Mk.II。推开王座之间大门后会连续进行无间→黑暗之光→魔化无间三连战，中途不能回复，务必带足道具。"
    },
    {
      "id": "five_tiered_tower",
      "name": "五重塔",
      "en": "Five-Tiered Tower",
      "type": "dungeon",
      "pos": [37.3, 44],
      "level": "终盘（光通关后）",
      "desc": "库城入口东侧的五层试炼之塔，每层一名强敌，登顶击败祭司丙午神乐即可获得隐藏职业「咒术师」。光的故事通关后开放。",
      "story": [],
      "boss": [
        { "name": "一层 老剑士戈更", "en": "Gken", "level": "50", "weakness": ["短剑", "弓", "风"], "tips": "6盾。会用 Fluid Movement 反射魔法，优先用短剑和弓攻击，雷属性全体技 Purple Lightning 威力很大。击败后开启支线「试炼之塔」。" },
        { "name": "二层 耍蛇人伊查达力", "en": "Ichchadhari the Snake Charmer", "level": "50", "weakness": ["枪", "短剑", "弓", "雷"], "tips": "8盾；象牙蛇（4盾，弱点剑、斧、冰、光）在场时本体弱点全被锁住。先集中清蛇，大量异常状态（中毒、混乱、致盲、昏厥）用卡丝蒂或防异常饰品应对。掉落恢复果酱。" },
        { "name": "三层 求道者泰兰", "en": "Tyran the Seeker", "level": "50", "weakness": ["剑", "弓", "火", "暗"], "tips": "盾值8→10，纯物理，半血后附加反射魔法状态。会蓄力六连击，必须破盾打断。致盲、减攻、全体闪避都很有效。掉落 Tonfa。" },
        { "name": "四层 阿武山座狼", "en": "Audnvarg", "level": "50", "weakness": ["阶段1：斧/弓/火/光", "阶段2：剑/杖/雷/风"], "tips": "盾值9→11，开场吞掉1名队员直到破盾。会永久削减最大HP（Slice Off 全体-800），破盾前别浪费BP。一阶段用 Precise Shot，二阶段剑士多段剑技与神官 Mystical Staff 很好用。掉落强韧果实（大）。" },
        { "name": "顶层 祭司丙午神乐", "en": "Priestess Hinoekagura", "level": "50", "weakness": ["阶段1：枪/弓/冰/暗", "阶段2：斧/杖/风/光"], "tips": "HP约20万，盾值7→10→13。普攻会附加火/冰/雷追击，「凶兆」可能清空BP或击倒HP最高者，破盾可阻止；会用「祈雨」回血。关键是在她变身前破盾。推荐奥修特/猎人（Precise Shot）、光、泰米诺斯（潜在能力无视弱点削盾），加商人补BP，并让主力带上突破9999伤害上限的支援技能。" }
      ],
      "treasures": [],
      "npcs": [],
      "shops": [],
      "tips": "五场战斗可以分开打，打完一层可出塔回城休整。登顶后获得咒术师之证、咒术师的祭服与20000叶。"
    }
  ],

  "roads": [
    ["northern_ryu_sands", "ryu"],
    ["sai", "sai_east"],
    ["sai_east", "dragonridge"],
    ["sai", "sandflow_pass"],
    ["sandflow_pass", "old_campsite"],
    ["old_campsite", "sand_lions_den"],
    ["sai", "southern_sai_sands"],
    ["southern_sai_sands", "eastern_sai_sands"],
    ["southern_sai_sands", "western_sai_sands"],
    ["eastern_sai_sands", "decaying_temple"],
    ["eastern_sai_sands", "altar_thunderblade"],
    ["western_sai_sands", "quicksand_gaol"],
    ["western_sai_sands", "eastern_ku_sands"],
    ["eastern_ku_sands", "tranquil_grotto"],
    ["eastern_ku_sands", "southern_ku_sands"],
    ["southern_ku_sands", "ku_castle_town"],
    ["ku_castle_town", "castle_ku"],
    ["castle_ku", "five_tiered_tower"]
  ],

  "links": [
    {"from": "northern_ryu_sands", "region": "wildlands", "to": "south_oresrush_wilds"},
    {"from": "northern_ryu_sands", "region": "harborlands", "to": "canalbrine_bridge"},
    {"from": "eastern_sai_sands", "region": "harborlands", "to": "western_conning_creek_coast"},
    {"from": "western_sai_sands", "region": "leaflands", "to": "east_wellgrove_trail"}
  ],

  "story": [
    {
      "title": "光 第1章：库国的王子",
      "character": "光",
      "location": "ku_castle_town",
      "level": "5",
      "summary": "库国第二王子光在南库砂道战场与好友立津、鸣·雷并肩作战。三年后，兄长无间在城下町图谋篡位，光在夜里收买城堡商人得知密会地点，却在英雄之丘被投靠无间的立津伏击。返回燃烧的王城时国王已遭毒手，光在弁庆掩护下逃往琉驿。",
      "steps": [
        "南库砂道战场：沿路击败南军士兵，第三战为南军将领（弱点剑、雷）",
        "城下町：可先在武器店/道具店购物，开西侧民宅（治愈葡萄）和城墙塔楼（醒神李子）的宝箱",
        "去城西南的酒馆，用「挑战」打倒无间的士兵（习得 Double Slash）",
        "白天挑战城中NPC学技能，至少学到弓技与火技以对付立津，然后去西侧城墙见国王",
        "前往库城入口跟踪城堡商人进入左侧建筑，开宝箱得1600叶，夜间用「收买」（300叶）得知无间在英雄之丘",
        "南库砂道：沿途拿宝箱，东南小丘存档点后与立津战斗",
        "回到燃烧的城下町，先与城门口受伤士兵对话拿底力荔枝（限定一次），进入库城收集宝箱与胧的日记，再前往王座之间"
      ],
      "boss": "南军将领（弱点：剑、雷）；立津·米修约（弱点：剑、弓、火；随从弱点：剑、枪、弓、火）",
      "tips": "立津蓄力「沙之刃」时一定要破盾打断，否则伤害约100以上。战斗中途解锁光的潜在能力，可用无SP消耗的强力技能收尾。章节结束后直到通关光的故事都无法回到库国，城内的宝箱与限定道具务必在本章拿完。"
    },
    {
      "title": "卡丝蒂 第2章（赛之街路线）：赛之街的伤兵",
      "character": "卡丝蒂",
      "location": "sai",
      "level": "17",
      "summary": "卡丝蒂循着诊疗记录来到与邻国交战的赛之街，在医疗帐篷遇见旧识医师 Mao 与冷酷的指挥官埃德蒙。她赶往砂流之道救出被流沙掩埋的士兵，得知元凶是沙狮，于是深入沙狮巢穴将其击败，促成两军暂时休战，并想起了埃尔药师团的一段往事。",
      "steps": [
        "带卡丝蒂进入赛之街触发章节（或在酒馆选择「听故事」开始）",
        "从城西横街登木栏之间的石阶到大白帐篷，走正面左侧门，与医师 Mao 对话并治疗士兵；可向 Mao 探听卡丝蒂过去的地位",
        "到东区道具店补给后，从医疗帐篷以南进入砂流之道",
        "砂流之道：引开入口右手边房屋的守门士兵，拿屋内三个宝箱；沿路收集激励手镯、强化血清等",
        "救出士兵后西行到野营地遗迹，存档后进入北面的沙狮巢穴",
        "沿火把南行找到埃德蒙，存档后击败沙狮",
        "战后对敌军指挥官格里夫使用「探听」，推进剧情"
      ],
      "boss": "沙狮（弱点：枪、斧、冰、光、暗；盾值5/7/9）",
      "tips": "卡丝蒂第2章分为赛之街和冬之地两条路线，两边都完成才算第2章结束。赛之街路线较短、较简单，适合先做。顺路在赛之街道场领取剑士职业证。"
    },
    {
      "title": "阿格妮娅 第4章：沙漠中的希望",
      "character": "阿格妮娅",
      "location": "sai_east",
      "level": "34",
      "summary": "阿格妮娅来到母亲曾经演出过的赛之街，在东区遇见涂鸦舞娘库阿妮雕像的少女莱拉，以及照顾孤儿的普拉特夫妇。她教莱拉跳舞重拾希望，但超级巨星多尔希尼娅为抹去自己贫苦的出身，下令拆毁街区。阿格妮娅追到龙望之丘，击败其保镖贝萝妮卡。",
      "steps": [
        "进入赛之街东区触发剧情，前往北侧老夫妇（普拉特夫妇）的家",
        "回到雕像处找到莱拉",
        "夜间到赛之街主区，对武器店前的老人使用「请求」取得可爱的鞋子（阿格妮娅需25级以上）",
        "把鞋子交给莱拉，之后前往东区中央查看骚动",
        "从东区东侧台阶进入龙望之丘，收集风之低语、暴风护符等宝箱",
        "存档后在西侧空地与贝萝妮卡战斗"
      ],
      "boss": "保镖 贝萝妮卡（弱点：短剑、斧、火、冰、暗）",
      "tips": "贝萝妮卡有全体风属性攻击，给容易倒下的队员装上存档点旁拿到的暴风护符。章节结束后普拉特夫妇会留在孤儿院，可对他们偷窃或购买道具。"
    },
    {
      "title": "光 第5章：王者之路",
      "character": "光",
      "location": "castle_ku",
      "level": "45",
      "summary": "光与霞山、弁庆、获释的剑斗士们在南库砂道集结，利用霞山引发的沙暴摧毁库城城门展开决战。鸣·雷在晓之钟响起时赶来牵制扬羽，光则在王座前斩倒昔日好友立津，再与兄长无间、内心的黑暗以及被暗影吞噬的无间连续决战，最终终结库国的无尽战乱，登上王位。",
      "steps": [
        "从赛之街南口下阶到南赛砂道，在石板道南头的路牌向西进入西赛砂道。再穿过南门去东库砂道，从东库砂道西口到南库砂道。带光进入即可开始，也可先在西侧营地补给",
        "下坡往西找霞山听取作战计划，营地有旅店与商店，准备好后再与霞山对话",
        "沙暴摧毁城门后一路向北冲入城下町，在北侧存档点存档后进入库城",
        "城内存档后沿中央楼梯上行，与将军立津战斗",
        "回到存档点回复、存档，推开王座之间大门，连续进行无间→黑暗之光（单挑）→魔化无间三连战"
      ],
      "boss": "将军立津（弱点：枪、弓、火、暗）；国王无间（弱点：枪、斧、雷、光，红血后变为剑、冰、风）；黑暗之光（弱点：剑、斧、光）；魔化无间（弱点：剑、枪、弓、杖、雷、风，武器弱点轮流锁定）",
      "tips": "立津与无间几乎只用物理攻击，盗贼的减攻、致盲与商人的全体闪避效果极佳；无间的恐怖要及时解除。魔化无间会削减BP上限，战斗越拖越不利，必须准备1名专职治疗。通关后光习得EX技能真十文字斩，并可自由进出库国，解锁4个支线与五重塔。"
    },
    {
      "title": "阿格妮娅&光 交汇篇1：琵琶之音",
      "character": "阿格妮娅、光",
      "location": "ryu",
      "level": "8",
      "summary": "阿格妮娅与光在琉驿被琵琶声吸引，想请弹琴的女子尤米演奏一曲。为了让她演奏，两人收买她、帮她找来修弦用的马尾毛，最后在月光下的山丘上聆听了她的琵琶。",
      "steps": [
        "阿格妮娅与光都完成第2章后，带两人进入琉驿触发",
        "夜间用光的「收买」付给尤米800叶",
        "切换到白天再切回夜晚，与篝火旁的尤米对话（琴弦断了）",
        "对附近牵马的驯马人使用阿格妮娅的「请求」取得马尾毛，交给尤米",
        "再切换一次昼夜，从琉驿南侧乘独木舟往南到小码头，登上能看见月亮的山丘与尤米对话"
      ],
      "boss": "无",
      "tips": "流程很短，没有战斗。昼夜切换用光暗之戒即可。"
    },
    {
      "title": "阿格妮娅&光 交汇篇2：鬼哭之舞",
      "character": "阿格妮娅、光",
      "location": "tranquil_grotto",
      "level": "45",
      "summary": "光登基后，弁庆提议在库国举办祭典。阿格妮娅与光收集祭典用品时，尤米再次出现——她与库国和光之间有一段深仇。两人在静谧洞窟深处与她对决，化解了她的怨恨。",
      "steps": [
        "需完成光的全部故事；在库国城下町触发",
        "对标记的城民使用阿格妮娅的「请求」，收集神木、舞者面具、供奉之酒",
        "经南库砂道到东库砂道，沿主路南下再转东，从遗迹立柱下的暗口进入静谧洞窟",
        "过壁画平台到南北台阶分岔，走北路进入遗迹，上到顶层后从横廊中央的宽阶找到尤米",
        "白天用光的「挑战」与尤米1对1对决"
      ],
      "boss": "尤米（弱点：枪、弓、光；4盾）",
      "tips": "胜利得冰精灵石（特大），光可习得 Forlorn Requiem（冰属性）。之后有大段剧情演出。完成后才能接取「美香的后日谈」。"
    },
    {
      "title": "最终章「黎明之旅」：静谧洞窟的圣火",
      "character": "全员（需阿格妮娅与光在队）",
      "location": "tranquil_grotto",
      "level": "51+",
      "summary": "世界陷入无尽长夜后，八人前往四处圣火所在地重新点燃圣火。在静谧洞窟深处，阿格妮娅与光用闪亮之镜重燃圣火，并看到熄灭圣火之人的真相。",
      "steps": [
        "所有主角故事与交汇篇完成后，从叶之地克洛普戴尔南方的「额外故事」开始最终章",
        "前往静谧洞窟最深处的熄灭的圣火台（两侧有雕像）",
        "让阿格妮娅和光都在队伍中（雕像会发出蓝光）",
        "对圣火台使用重要道具「闪亮之镜」（Shiny Mirror，来自泰米诺斯&索洛奈交汇篇），观看回忆"
      ],
      "boss": "无",
      "tips": "此时洞窟内敌人约51级以上，注意战力。库城里拿到的「胧的日记」与这段剧情的真相有关。"
    }
  ],

  "sidequests": [
    {
      "name": "旅人的行囊",
      "en": "The Traveler's Bag",
      "location": "northern_ryu_sands",
      "trigger": "仅光为初始角色时：第1章结束、首次离开琉驿进入北琉砂道时遇到冒险者艾尔",
      "giver": { "label": "冒险者艾尔", "location": "northern_ryu_sands", "poi": 3 },
      "prerequisites": ["选择光为初始角色并完成第1章"],
      "time": "盗贼只在夜晚出现",
      "steps": [
        { "text": "从艾尔处往北经过存档点和大桥", "location": "northern_ryu_sands", "path": 1 },
        { "text": "过桥后往东到篝火旁，夜晚与盗贼交谈并选择「夺回行囊」，击败盗贼", "location": "northern_ryu_sands", "poi": 9, "time": "夜" },
        { "text": "把艾尔的行囊交还给艾尔", "location": "northern_ryu_sands", "poi": 3 }
      ],
      "reward": "1500叶、滑溜果实、治愈葡萄×3",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 旅人的行囊", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_83.html" },
        { "label": "Neoseeker · 旅人的行囊（光路线）", "url": "https://www.neoseeker.com/octopath-traveler-ii/sidequest/The_Traveler%27s_Bag" }
      ]
    },
    {
      "name": "朽寺的猎剑人",
      "en": "Sword Hunter in the Decaying Temple",
      "location": "sai",
      "trigger": "赛之街西北医疗帐篷旁的年轻战士",
      "giver": { "label": "年轻战士（医疗帐篷旁）", "location": "sai", "poi": 14 },
      "steps": [
        { "text": "在酒馆把出战队伍减到只剩1人，并解散所有随行NPC；朽寺不允许多人或随行NPC进入", "location": "sai", "poi": 6, "caution": "初始角色故事未通关时不能将其移出队伍。" },
        { "text": "从赛之街南口下长阶，在存档点一侧下弧形石阶，沿下层砂道向东进入东赛砂道", "location": "southern_sai_sands", "path": 0 },
        { "text": "从中央岩石区旁上第一段石阶，沿崖边铺石路向东，再上长阶进入仅限1人的朽寺", "location": "eastern_sai_sands", "path": 2 },
        { "text": "绕过中央瓦砾，沿中轴上两段石阶到存档台。沿正北地毯进卡鲁马的房间，击败他取得祖传之剑", "location": "decaying_temple", "poi": 10 },
        { "text": "把祖传之剑交还给赛之街的年轻战士", "location": "sai", "poi": 14 }
      ],
      "reward": "12000叶、恢复果酱",
      "difficulty": "难",
      "sources": [
        { "label": "ArrPeeGeeZ · 日之野支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_29.html" }
      ]
    },
    {
      "name": "亡国的设计图",
      "en": "Plans from a Ruined Nation",
      "location": "sai_east",
      "trigger": "赛之街东区北部，破损建筑前的木匠师傅",
      "giver": { "label": "木匠师傅（破损建筑前）", "location": "sai_east", "poi": 13 },
      "steps": [
        { "text": "前往港湾之地运河港东侧酒馆，在馆内找到前乌国木匠", "location": "harborlands/canalbrine", "poi": 19 },
        { "text": "从前乌国木匠处取得「大蛇要塞设计图」", "location": "harborlands/canalbrine", "poi": 19, "alternatives": ["偷窃", "购买", "强夺", "恳求"] },
        { "text": "回赛之街东区北部，把设计图交给木匠师傅", "location": "sai_east", "poi": 13 }
      ],
      "reward": "6500叶、坚韧果实（中）；建筑修复后可开启战斧与精炼之剑两个宝箱",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 日之野支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_29.html" }
      ]
    },
    {
      "name": "商机的气息（赛之街）",
      "en": "The Scent of Commerce (Sai)",
      "location": "sai",
      "trigger": "帕尔提提欧完成第1章后，带他进入赛之街，走上酒馆旁的坡道触发（帕尔提提欧专属任务）",
      "giver": { "label": "传奇商人马苏德（坡道上的房屋）", "location": "sai", "poi": 19 },
      "prerequisites": ["帕尔提提欧完成第1章", "帕尔提提欧在出战队伍中"],
      "time": "雇佣马苏德之女与马苏德均需切换到夜晚",
      "steps": [
        { "text": "带帕尔提提欧从酒馆前的石灯笼沿崖边向右登阶，到高台左手敲门见马苏德，接受寻找「最珍贵的宝物」的测试", "location": "sai", "path": 7 },
        { "text": "夜晚去通往道场的石板路，在井左侧花1000叶雇佣马苏德之女，再从酒馆右侧登阶带她见马苏德", "location": "sai", "poi": 20, "time": "夜", "alternatives": ["帕尔提提欧：雇佣"] },
        { "text": "夜晚回到坡上，花5000叶雇佣马苏德本人，解开谜底", "location": "sai", "poi": 19, "time": "夜", "alternatives": ["帕尔提提欧：雇佣"] }
      ],
      "reward": "商业手稿书库钥匙（可进入马苏德家旁的书库阅读各种设定资料，其中还提到咒术师的线索）",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 商机的气息", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-scent.html" },
        { "label": "GameSpot · 赛之街商机", "url": "https://www.gamespot.com/articles/octopath-traveler-2-scent-of-commerce-guide/1100-6512053/" }
      ]
    },
    {
      "name": "最强之人",
      "en": "The Strongest",
      "location": "ku_castle_town",
      "trigger": "光的故事通关后，库国城下町酒馆外的青梅竹马女孩",
      "giver": { "label": "青梅竹马的女孩（酒馆外）", "location": "ku_castle_town", "poi": 6 },
      "prerequisites": ["完成光的故事"],
      "steps": [
        { "text": "从酒馆外进入附近小巷，找到争吵的自夸盾兵与骄傲枪兵", "location": "ku_castle_town", "path": 7 },
        { "text": "用能使NPC昏倒的地图指令把盾兵与枪兵两人都打倒", "location": "ku_castle_town", "poi": 20, "alternatives": ["突袭", "挑战", "挑衅", "安抚"] },
        { "text": "回酒馆外回报青梅竹马的女孩", "location": "ku_castle_town", "poi": 6 }
      ],
      "reward": "10000叶、力量之枪（物攻+338，攻击必定暴击）、力量之盾（物防/属防+108）",
      "difficulty": "中",
      "sources": [
        { "label": "ArrPeeGeeZ · 日之野支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_29.html" }
      ]
    },
    {
      "name": "库国的宝物",
      "en": "The Treasures of Ku",
      "location": "castle_ku",
      "trigger": "光的故事通关后，库城入口西侧建筑内的财务官",
      "giver": { "label": "财务官（库城入口西侧建筑）", "location": "castle_ku", "poi": 7 },
      "prerequisites": ["完成光的故事"],
      "steps": [
        { "text": "前往港湾之地运河港，从东南码头船边的可疑行商处取得「龙之壶」", "location": "harborlands/canalbrine", "poi": 5, "alternatives": ["偷窃", "购买", "强夺", "恳求"] },
        { "text": "前往荒野之地克拉克里奇港停泊所，白天从码头可疑男子处取得「凤凰之扇」", "location": "wildlands/crackridge_anchorage", "poi": 6, "time": "白天较易辨认；夜晚码头人群较多", "alternatives": ["偷窃", "购买", "强夺", "恳求"] },
        { "text": "把龙之壶与凤凰之扇带回库城入口西侧建筑，交给财务官", "location": "castle_ku", "poi": 7 }
      ],
      "reward": "15000叶、杀戮之杖（物攻+174、属攻+330、回避+102）",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 日之野支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_29.html" }
      ]
    },
    {
      "name": "逃走的马儿",
      "en": "The Runaways",
      "location": "ku_castle_town",
      "trigger": "光的故事通关后，库国城下町入口附近（武器店前马厩）的马匹出租人",
      "giver": { "label": "马匹出租人（武器店前马厩）", "location": "ku_castle_town", "poi": 2 },
      "prerequisites": ["完成光的故事"],
      "steps": [
        { "text": "方法一：前往叶之地东韦尔格罗夫森道。从进镇石阶旁的木推车平台向南下坡，在阶脚西南的矮墙边找到带马男子。使其昏倒后，马匹会自行返回库国", "location": "leaflands/east_wellgrove_trail", "poi": 3, "alternatives": ["突袭", "挑战", "挑衅", "安抚"] },
        { "text": "方法二：改去荒野之地奥雷拉什东南牧场，把牧场主带到库国介绍给马匹出租人；与方法一任选其一", "location": "wildlands/oresrush", "poi": 18, "alternatives": ["引导", "诱惑", "雇佣", "收服"] },
        { "text": "回库国城下町与马匹出租人交谈，领取奖励", "location": "ku_castle_town", "poi": 2 }
      ],
      "reward": "20000叶、光之果实（中）",
      "difficulty": "易",
      "sources": [
        { "label": "IGN · 逃走的马儿", "url": "https://www.ign.com/wikis/octopath-traveler-2/The_Runaways" },
        { "label": "RPG Site · 全支线攻略", "url": "https://www.rpgsite.net/feature/13868-octopath-traveler-ii-side-quests-guide-walkthrough-for-all-side-stories" }
      ]
    },
    {
      "name": "试炼之塔",
      "en": "A Tower of Trials",
      "location": "five_tiered_tower",
      "trigger": "光的故事通关后进入库城入口东侧的五重塔，与一层的引路人交谈并击败戈更后展开五连试炼",
      "giver": { "label": "一层引路人／老剑士戈更", "location": "five_tiered_tower", "poi": 1 },
      "prerequisites": ["完成光的故事"],
      "steps": [
        { "text": "一层：击败老剑士戈更，解锁存档点并继续上楼", "location": "five_tiered_tower", "poi": 1 },
        { "text": "二层：击败耍蛇人伊查达力", "location": "five_tiered_tower", "poi": 4 },
        { "text": "三层：击败求道者泰兰", "location": "five_tiered_tower", "poi": 6 },
        { "text": "四层：击败阿武山座狼", "location": "five_tiered_tower", "poi": 8 },
        { "text": "顶层：击败祭司丙午神乐，取得咒术师之证与祭服", "location": "five_tiered_tower", "poi": 10 }
      ],
      "reward": "20000叶、咒术师的祭服、咒术师之证（解锁隐藏职业咒术师）",
      "difficulty": "难",
      "sources": [
        { "label": "ArrPeeGeeZ · 日之野支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_29.html" }
      ]
    },
    {
      "name": "美香的后日谈",
      "en": "Mikka's Next Chapter",
      "location": "ku_castle_town",
      "trigger": "光的故事通关且完成阿格妮娅&光交汇篇2后，在库国城下町北部存档点附近与美香对话",
      "giver": { "label": "美香（库城门前）", "location": "ku_castle_town", "poi": 12 },
      "prerequisites": ["完成光的故事", "完成阿格妮娅与光的交汇篇第2章"],
      "steps": [
        { "text": "与附近的弁庆交谈，得知他想请裁缝替美香制作新和服", "location": "ku_castle_town", "poi": 13 },
        { "text": "前往叶之地库罗普提尔西南的阿格妮娅家，观看加鲁德制作和服的剧情", "location": "leaflands/cropdale", "poi": 17 },
        { "text": "在阿格妮娅家用带人同行的地图指令让帕拉加入队伍，带她回库国见美香", "location": "leaflands/cropdale", "poi": 23, "alternatives": ["引导", "诱惑", "雇佣", "收服"] },
        { "text": "次日剧情后美香的耳环被盗贼偷走，向东追上盗贼并取回耳环", "location": "ku_castle_town", "poi": 21, "alternatives": ["偷窃", "购买", "强夺", "恳求"] },
        { "text": "把耳环交还给美香，观看结局", "location": "ku_castle_town", "poi": 12 }
      ],
      "reward": "10000叶、美香的护身符（物防+100、命中+100、速度+100）",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 日之野支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_29.html" }
      ]
    }
  ],

  "items": [
    { "name": "剑士职业证", "en": "Warrior License", "type": "职业证", "location": "sai", "how": "赛之街北部道场（剑士公会）与师范对话直接获得；1人习得剑士神技布兰德之剑后领第2张，2人习得后领第3张", "effect": "可将剑士设为副职业" },
    { "name": "咒术师之证", "en": "Proof of the Conjurer", "type": "职业证", "location": "five_tiered_tower", "how": "击败五重塔顶层的祭司丙午神乐（支线「试炼之塔」）", "effect": "解锁隐藏职业咒术师" },
    { "name": "咒术师的祭服", "en": "Conjurer's Raiment", "type": "防具", "location": "five_tiered_tower", "how": "支线「试炼之塔」奖励", "effect": "" },
    { "name": "生锈的斧头 → 狮心之斧", "en": "Rusty Axe → Lionheart's Axe", "type": "武器", "location": "quicksand_gaol", "how": "从沙坑南缘的斜坡下到金箱前，击败流沙之主后开箱。交给荒野之地格拉维尔的铁匠波尔塔修复", "effect": "修复后物攻+320，战斗中提升最大HP；解锁武器大师技能 On the Hunt" },
    { "name": "流沙魔物之肝", "en": "Quicksand Monster's Liver", "type": "道具", "location": "quicksand_gaol", "how": "Boss流沙之主掉落", "effect": "交给猎人公会换取猎人第2张职业证" },
    { "name": "身经百战之枪", "en": "Battle-Tested Spear", "type": "武器", "location": "ku_castle_town", "how": "光通关后对弁庆偷窃、购买（约95000叶）、请求（约80级）或抢夺", "effect": "物攻+390、暴击+120，低概率致盲" },
    { "name": "神圣光辉", "en": "Divine Splendor", "type": "武器", "location": "castle_ku", "how": "夜间库城一楼左侧的库国军官，抢夺或请求（约66级）", "effect": "剑，物攻+345、速度+110" },
    { "name": "杀戮之弓", "en": "Bow of Carnage", "type": "武器", "location": "castle_ku", "how": "光第5章最终Boss魔化无间掉落", "effect": "物攻+313、速度+70、暴击+70" },
    { "name": "杀戮之杖", "en": "Staff of Carnage", "type": "武器", "location": "castle_ku", "how": "支线「库国的宝物」奖励", "effect": "物攻+174、属攻+330、回避+102" },
    { "name": "力量之枪", "en": "Spear of Strength", "type": "武器", "location": "ku_castle_town", "how": "支线「最强之人」奖励", "effect": "物攻+338，攻击必定暴击" },
    { "name": "力量之盾", "en": "Shield of Strength", "type": "防具", "location": "ku_castle_town", "how": "支线「最强之人」奖励", "effect": "物防/属防+108，受到伤害时必定暴击（原文：Guaranteed critical hit when taking damage）" },
    { "name": "美香的护身符", "en": "Mikka's Amulet", "type": "饰品", "location": "ku_castle_town", "how": "支线「美香的后日谈」奖励", "effect": "物防+100、命中+100、速度+100" },
    { "name": "守护者法衣", "en": "Protector's Vestments", "type": "防具", "location": "ku_castle_town", "how": "白天对西侧城墙上的尤米偷窃或购买", "effect": "物防+112、属防+208、速度+69" },
    { "name": "风之低语", "en": "Wind Whisperer", "type": "武器", "location": "dragonridge", "how": "从龙望之丘入口第一组弧形石阶的两盏石灯之间下坡，向左绕至崖台下开红箱", "effect": "短剑，物攻+172、属攻+163，提升风属性威力" },
    { "name": "暴风护符", "en": "Tempest Amulet", "type": "饰品", "location": "dragonridge", "how": "由存档点右侧钻过岩壁下的低道取宝箱", "effect": "大幅减轻风属性伤害" },
    { "name": "神秘匕首", "en": "Mysterious Dagger", "type": "武器", "location": "tranquil_grotto", "how": "静谧洞窟南侧路线尽头的宝箱", "effect": "物攻+266、属攻+266，低概率降低目标属防" },
    { "name": "引火者", "en": "Firestarter", "type": "武器", "location": "eastern_ku_sands", "how": "东库砂道西北沙地凹陷处的宝箱", "effect": "剑，物攻+195、属攻+298，提升火属性威力" },
    { "name": "狙击之弓", "en": "Sniper's Bow", "type": "武器", "location": "decaying_temple", "how": "朽寺第二大厅存档点东侧宝箱", "effect": "物攻+186、命中+56" },
    { "name": "炎龙之矛", "en": "Fire Dragon's Glaive", "type": "武器", "location": "decaying_temple", "how": "朽寺存档台左侧上楼，在20000叶宝箱所在平台穿过北墙挂轴，进入密室开箱（全游戏唯一入手处）", "effect": "枪，物攻+318、回避+95，火属性攻击伤害+30%" },
    { "name": "焦骨之枪", "en": "Scorched Bone Spear", "type": "武器", "location": "quicksand_gaol", "how": "从沙坑东侧高路沿较宽的斜坡上到北侧高台，开火把旁的红箱", "effect": "物攻+132、命中-60，提升火属性威力" },
    { "name": "禁忌之枪", "en": "Forbidden Spear", "type": "武器", "location": "sai_east", "how": "夜间东区摊位旁的强力女性居民，抢夺或请求", "effect": "物攻+320、速度-120、回避+50" },
    { "name": "元素增幅器", "en": "Elemental Augmentor", "type": "饰品", "location": "sai_east", "how": "同上，夜间东区女性居民", "effect": "属攻+100" },
    { "name": "巨人之刃", "en": "Giant's Blade", "type": "武器", "location": "sai", "how": "夜间道场内的前弟子，抢夺或请求（对手极强）", "effect": "剑，物攻+323、命中-65" },
    { "name": "许佩里昂之枪", "en": "Hyperion Spear", "type": "武器", "location": "castle_ku", "how": "白天库城楼梯下的库国士兵，偷窃或购买", "effect": "物攻+286、速度+88" },
    { "name": "绯红之枪 / 鬼斩 / 兽王弓", "en": "Crimson Spear / Ogre's Bane / King of Beasts", "type": "武器", "location": "castle_ku", "how": "白天库城入口南侧三名女性，偷窃或购买", "effect": "绯红之枪：物攻+288、暴击+90；鬼斩：物攻+294、暴击+88；兽王弓：物攻+282、回避+90" },
    { "name": "刺客匕首", "en": "Assassin's Dagger", "type": "武器", "location": "castle_ku", "how": "白天库城一楼的宰相（与身旁居民），偷窃或购买", "effect": "物攻+278、速度+90" },
    { "name": "石英之刃 / 钢枪 / 骨铠", "en": "Quartz Blade / Steel Lance / Bone Mail", "type": "武器", "location": "sandflow_pass", "how": "砂流之道入口处有士兵把守的房屋内三个宝箱（卡丝蒂第2章期间即可拿）", "effect": "石英之刃：物攻+118、属攻+70；钢枪：物攻+63、暴击+16；骨铠：物防+70、属防+47" },
    { "name": "激励手镯", "en": "Stimulating Bracelet", "type": "饰品", "location": "sandflow_pass", "how": "砂流之道台阶右侧岩石后的隐藏宝箱", "effect": "最大SP+50" },
    { "name": "毒斧", "en": "Poisoned Hatchet", "type": "武器", "location": "sand_lions_den", "how": "沙狮巢穴南行岔路右侧宽通道尽头的宝箱", "effect": "物攻+61、属攻+55，低概率使目标中毒（对沙狮很有用）" },
    { "name": "沙暴之枪", "en": "Sandstorm Spear", "type": "武器", "location": "ryu", "how": "从琉驿东侧男性商人处取得情报「新装备上架」后，在琉驿武器店以10000叶购买；也可从赛之街道场弟子处偷窃/购买", "effect": "物攻+58、速度+17" },
    { "name": "精炼之剑 / 战斧", "en": "Refined Sword / Battle Hatchet", "type": "武器", "location": "sai_east", "how": "完成支线「亡国的设计图」后东区修复建筑旁的两个宝箱", "effect": "" },
    { "name": "暴击戒指", "en": "Critical Ring", "type": "饰品", "location": "castle_ku", "how": "从朱玄城一楼西翼红柱旁的南侧通道进入宝物库上层取箱", "effect": "暴击+20" },
    { "name": "胧的日记", "en": "Oboro's Journal", "type": "其他", "location": "castle_ku", "how": "库城二楼东侧转角下直梯，调查强韧果实宝箱左侧矮桌上闪光的壶（光第1章或第5章均可拿）", "effect": "重要道具，与最终章真相有关" },
    { "name": "商业手稿书库钥匙", "en": "Mercantile Manuscript Archive Key", "type": "其他", "location": "sai", "how": "帕尔提提欧「商机的气息（赛之街）」奖励", "effect": "开启马苏德的书库，可阅读大量设定资料" }
  ],

  "jobs": [
    { "name": "剑士", "en": "Warrior", "location": "sai", "how": "前往赛之街北部的大道场（剑士公会），与师范对话即获得剑士职业证。第2张：1名角色习得剑士神技布兰德之剑（Brand's Blade）；第3张：2名习得神技的角色同时在队伍中再来找师范" },
    { "name": "咒术师（隐藏职业）", "en": "Conjurer", "location": "five_tiered_tower", "how": "光的故事通关后挑战库城入口东侧的五重塔，依次击败五层守关者，登顶打倒祭司丙午神乐后获得咒术师之证" }
  ],

  "tips": [
    "光为初始角色时只能先在琉驿周边活动，北琉砂道北通荒野之地、东通港湾之地；前往赛之街最常见的路线是：运河港→运河港大桥→西康宁溪海岸→东赛砂道→南赛砂道→赛之街。",
    "光第1章结束后，库国（城下町、库城、南库砂道大部分）在光的故事通关前都无法进入，第1章里的宝箱、城门口士兵给的底力荔枝和胧的日记要当场拿到。",
    "雷剑将祭坛就在东赛砂道存档点南侧，危险等级只有16，光加入后应尽早拿到EX技能 Ultimate Stance。",
    "朽寺只能单人进入，Boss卡鲁马有9999伤害的必杀技，建议40级以上，带上保1HP的支援技能 Hang Tough，以及「无弱点」阶段的破盾手段（剑士反击架势、舞娘 Ruinous Kick、全能精灵石等）。",
    "流沙牢狱（危险等级30）一次拿两样好东西：生锈的斧头（格拉维尔铁匠修复后解锁武器大师）和流沙魔物之肝（猎人第2张职业证）。",
    "赛之街与库国夜间有许多强力NPC携带终盘装备（巨人之刃、禁忌之枪、神圣光辉等），等级够了再来抢夺或请求；请求有等级门槛（如神圣光辉约66级、身经百战之枪约80级）。",
    "光在日之野可以通过「挑战」学到很多实用技能：赛之街道场的弟子（Twofold Thrust、Hazy Slash、Slice）、道场前弟子（Cleave in Two）、夜间道场的前弟子（Rend Earth，终盘）。",
    "龙望之丘（34级）与东库砂道（45级）敌人经验多，适合各自阶段练级。",
    "跨区域支线也会来这里：泰米诺斯通关后的「希尔露特的后日谈」需要赛之街酒馆前商人的琵琶；阿格妮娅通关后的「贝萝妮卡的后日谈」需要在赛之街东区对普拉特之妻使用「探听」。",
    "五重塔每一层都可以单独挑战，失败了也能回城下町整备；顶层丙午神乐血量约20万，最好有能突破9999伤害上限的支援技能，并让队伍多带多段攻击。"
  ]
});
