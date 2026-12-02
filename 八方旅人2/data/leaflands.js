OT2.addRegion({
  "id": "leaflands",
  "name": "叶之地",
  "en": "Leaflands",
  "continent": "west",
  "levelRange": "1-50",
  "starter": "阿格妮娅（舞娘）",
  "intro": "叶之地位于西大陆西部，是被茂密森林覆盖的田园地带，也是舞者阿格妮娅的故乡。北部有出产覆盆子与桃子的乡村库罗普提尔，南部是曾经繁荣、如今经济萧条的韦尔格罗夫，西北则是湖畔王国汀巴雷因及其王城。本地区横跨序盘（库罗普提尔一带1~11级）到终盘（汀巴雷因一带45~50级），承载了多位主角的第3、4章以及卡丝蒂与奥修特的交汇篇。",
  "highlights": [
    "汀巴雷因城广场的老兵可偷窃/购买终盘强弓「驱魔之弓（Exorcising Bow）」，其把守的仓库内宝箱有武器大师神器「生锈的长枪」",
    "韦尔格罗夫的舞娘公会可获得舞娘职业证；北韦尔格罗夫森道隐藏的舞踏姬祭坛可解锁阿格妮娅EX技能",
    "星落之泉（从东库罗普提尔森道划船，南库罗普提尔森道南端上岸后步行入洞）击败君王后获得高阶神官护符（神官追加职业证用）",
    "帕尔提提欧第3章完成后开放的韦尔格罗夫百货商店：夜晚可强夺/恳求大量强力装备，以及发明家素材「铁皮玩具」",
    "汀巴雷因法院三部曲支线（无罪/有罪/正义的证明）合计奖励丰厚，含多颗L级果实",
    "韦罗兹家宅邸是全系列首座鬼屋，宝箱有诅咒铠甲、禁忌之斧等特殊装备"
  ],
  "locations": [
    {
      "id": "cropdale",
      "name": "库罗普提尔",
      "en": "Cropdale",
      "type": "town",
      "pos": [78, 36.4],
      "level": "1",
      "desc": "阿格妮娅的故乡，盛产覆盆子与桃子的宁静小村，阿格妮娅第1章及卡丝蒂&奥修特交汇篇的起点。",
      "story": ["阿格妮娅 第1章", "卡丝蒂&奥修特 交汇篇 第1部", "卡丝蒂&奥修特 交汇篇 第2部"],
      "boss": [],
      "treasures": [
        { "item": "治愈葡萄（Healing Grape）", "how": "从村子南侧码头向东划船，到对岸有路灯的木码头，上岸后向北取宝箱" },
        { "item": "还魂橄榄（Olive of Life）", "how": "从村子南侧码头乘独木舟向西入河，转北从三座桥下划过，到村子远端的码头上岸，爬梯取宝箱" },
        { "item": "树果（Tree Nut）", "how": "向中央石桥西端左边的孩子探听，在西桥头花草旁拾取。" },
        { "item": "祭典花环（Festival Garland）", "how": "向中央石桥西端右边的孩子探听，在东街酒馆门右侧的花园拾取。" },
        { "item": "稀有石（Rare Stone）", "how": "向北桥上的老人探听，去最南石桥东端，在南侧码头旁的水车屋左前方拾取。" },
        { "item": "会心果实M（Critical Nut (M)）", "how": "向西岸靠近爱格妮娅家的村民探听，去东北养猪户门左边、靠石桥与梯子的墙脚拾取。" }
      ],
      "npcs": [
        { "name": "织工（Weaver）", "item": "风之精灵石（Wind Soulstone）", "method": "偷窃", "note": "存档点旁，也是支线「库罗普织物复兴」委托人；另持刺激耳环（Stimulating Earring）" },
        { "name": "屋外的妇人", "item": "刺激耳环（Stimulating Earring）/旅店打折情报", "method": "偷窃/探听", "note": "存档点左侧屋外" },
        { "name": "村民（阿格妮娅家右侧）", "item": "强韧果实（Tough Nut）、清爽果酱（Refreshing Jam）", "method": "偷窃", "note": "过桥后可见；探听可得东北屋外隐藏物品" },
        { "name": "加鲁德（Garud）", "item": "优质背心（Quality Vest）", "method": "偷窃", "note": "阿格妮娅的父亲，在自家里屋" },
        { "name": "桥上的女子", "item": "坚韧之弓（Tenacious Bow）", "method": "恳求/强夺", "note": "仅夜晚出现在中央桥上；收买可得「更丰富的商品」情报" },
        { "name": "道具店外的男子", "item": "情报「无法抗拒的魅力」（Undeniable Allure）", "method": "探听", "note": "在西北杂货店门外。杂货店和旅店附近的博古通今的村民掌握支线「无用的果实」需要的情报。" },
        { "name": "兽人（Beastling）", "item": "清爽果酱（Refreshing Jam）", "method": "偷窃", "note": "东北养猪户家中，需先打昏门口守卫进入" },
        { "name": "吟游诗人（Minstrel）", "item": "情报「更容易探听」", "method": "收买", "note": "夜晚在入口右侧桥上；传言是汀巴雷因国王派来的密探" }
      ],
      "shops": ["杂货店：治愈葡萄、橄榄、醒神李子、祭典花环、旅人斗篷、灵魂弯刀、青金石杖等，序盘装备补充点"],
      "tips": "阿格妮娅第1章完成后才能接本村两个支线。夜晚酒馆内有醉酒贵族（支线「醉酒的贵族」）。村庄修复声望需2250叶。"
    },
    {
      "id": "festival_grounds",
      "name": "祭典会场",
      "en": "Festival Grounds",
      "type": "field",
      "pos": [81.9, 15.1],
      "level": "1",
      "desc": "库罗普提尔丰收祭的会场。阿格妮娅第1章把招募的帮手领回这里，最后在舞台上献舞。",
      "story": ["阿格妮娅 第1章"],
      "boss": [],
      "treasures": [{ "item": "500叶", "how": "从森林小道进会场，穿过摊位，沿舞台右侧台阶外的地面走到小棚旁开箱。" }],
      "npcs": [],
      "shops": [],
      "tips": "少数没有随机遇敌的野外地图之一。"
    },
    {
      "id": "forest_path",
      "name": "森林小道",
      "en": "Forest Path",
      "type": "field",
      "pos": [81.9, 21.1],
      "level": "1",
      "desc": "库罗普提尔北侧的林间小路，连接祭典会场（北）、薄暗之森（西）与兽道（东，需乘独木舟）。",
      "story": ["阿格妮娅 第1章"],
      "boss": [],
      "treasures": [
        { "item": "治愈葡萄（Healing Grape）", "how": "存档点处沿左侧岔路向北的宝箱" },
        { "item": "风之精灵石（Wind Soulstone）", "how": "从存档点往西南过石拱桥，在桥西的岔口向南绕，再折东到桥南低处的水边开箱" },
        { "item": "毛皮铠甲（Fur Armor）", "how": "到存档点西北的对岸，乘独木舟靠岸后进水车小屋取宝箱（支线「库罗普织物复兴」的织物图样也在此屋）" }
      ],
      "npcs": [
        { "name": "老妇人之子（Elderly Woman's Son）", "item": "库罗普织物图样相关情报", "method": "探听", "note": "支线「库罗普织物复兴」的关键人物" }
      ],
      "shops": [],
      "tips": "前往兽道需从本图乘独木舟向东；老妇人之子站在存档点附近（昼夜都在）。薄暗之森主路从陆路进入；从水车小屋左侧划船只到独立的小码头，可取敏捷戒指，再原路返回。"
    },
    {
      "id": "veil_of_trees",
      "name": "薄暗之森",
      "en": "Veil of Trees",
      "type": "dungeon",
      "pos": [72.8, 21.7],
      "level": "5",
      "desc": "长满覆盆子的阴暗森林，阿格妮娅第1章的迷宫，深处有巨大野猪杜欧尔杜欧尔。",
      "story": ["阿格妮娅 第1章"],
      "boss": [
        { "name": "杜欧尔杜欧尔", "en": "Duorduor", "level": "1~5", "weakness": ["短剑", "斧", "风"], "tips": "HP约3600、5盾。会召唤2只森林土拨鼠，并会「采浆果」回复少量HP。出现「看起来很激动」时进入蓄力，下回合用「野猪冲撞」造成极大单体伤害，务必在其行动前击破。阿格妮娅可在村中诱惑NPC带入战斗补足弱点。" }
      ],
      "treasures": [
        { "item": "敏捷戒指（Sprightly Ring）", "how": "从森林小道的水车小屋左侧乘独木舟进入，在有灯的独立木码头靠岸，宝箱就在码头左上方，开箱后原路划回森林小道" },
        { "item": "治愈葡萄（Healing Grape）", "how": "陆口上台阶到横道，沿东侧岔路向北绕过倒木，再向东开箱" },
        { "item": "醒神李子（Inspiriting Plum）", "how": "从横道西段的岔路向南下台阶，再折西走到尽头" },
        { "item": "滑溜果实（Slippery Nut）", "how": "从横道西端向北绕树根，到上方岔口向南沿斜倒木下行，再从横道下穿过，到火把旁开箱" },
        { "item": "还魂橄榄（Olive of Life）", "how": "存档点东侧大树后的隐藏小路（路向左弯时选右边）尽头" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "敌人等级2~7。Boss掉落醒神李子篮（Inspiriting Plum Basket）。"
    },
    {
      "id": "animal_trail",
      "name": "兽道",
      "en": "Animal Trail",
      "type": "dungeon",
      "pos": [91.4, 23.1],
      "level": "16",
      "desc": "鹿与杜欧尔杜欧尔栖息的森林兽径，卡丝蒂&奥修特交汇篇两部的舞台。",
      "story": ["卡丝蒂&奥修特 交汇篇 第1部", "卡丝蒂&奥修特 交汇篇 第2部"],
      "boss": [
        { "name": "狂暴杜欧尔杜欧尔", "en": "Dire Duorduor", "level": "16", "weakness": ["剑", "弓", "杖", "火"], "tips": "交汇篇第1部。HP约5800、5盾，可全队参战。最强招式「倒木」全体伤害但命中不稳，「极限冲撞」单体高伤并晕眩。难度很低。" },
        { "name": "怪异的影子", "en": "Strange Shadow（Wriggling Shadow）", "level": "45", "weakness": ["剑", "短剑", "弓", "风", "光"], "tips": "交汇篇第2部。需由奥修特「挑衅」开战，由她的伙伴魔物代为战斗。" },
        { "name": "潜伏之影", "en": "Creeping Shadow", "level": "45", "weakness": ["枪", "斧", "弓", "冰", "光"], "tips": "交汇篇第2部最终战，HP约50000、6盾。招式多为暗属性（单体「压迫之影」、全体「邀入黑暗」「暗之波动」），装备暗抗饰品或降低其属性攻击即可轻松应对；暗属性攻击对它效果差。掉落强化血清。" }
      ],
      "treasures": [{ "item": "宁静药草（Herb of Serenity）", "how": "第1部击败狂暴杜欧尔杜欧尔后继续向东，取岔口的南支，沿小路绕到东南侧的宝箱" }],
      "npcs": [],
      "shops": [],
      "tips": "从森林小道乘独木舟向东抵达。进图后沿直道向东，途经狂暴杜欧尔杜欧尔（第1部）或怪异的影子（第2部）。南支通宝箱，北支折上长着什卡巴果的空地，乌利乌利与存档点在此。潜伏之影在空地东端。"
    },
    {
      "id": "east_cropdale_trail",
      "name": "东库罗普提尔森道",
      "en": "Eastern Cropdale Trail",
      "type": "field",
      "pos": [87.9, 36.6],
      "level": "5/8/11",
      "desc": "库罗普提尔东侧森道，北通荒野之地克拉克里奇港停泊所，南接南库罗普提尔森道。前往星落之泉可沿河划到南库罗普提尔森道的木码头，上岸后步行进洞。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "圆盾（Round Shield）", "how": "沿存档点南侧的陆路到下游岔口，转西到码头；乘独木舟向北穿过桥下，在瀑布边靠岸后向西开箱" },
        { "item": "活力荔枝（Empowering Lychee）", "how": "存档点南侧空地的东面，半隐蔽的宝箱" },
        { "item": "1600叶", "how": "库罗普提尔东侧岔路继续向东，第二个岔路口朝南（克拉克里奇港出口南侧）" },
        { "item": "安眠鼠尾草（Slumber Sage）", "how": "库罗普提尔出口过桥前、南侧栅门内（存档点西侧）" }
      ],
      "npcs": [
        { "name": "阿尔（Al）", "item": "支线「旅人的包袱」", "method": "挑战", "note": "仅当阿格妮娅为初始主角时出现在此，击败后得滑溜果实与治愈葡萄x3" }
      ],
      "shops": [],
      "tips": "危险度随游戏进度在5/8/11间变化。由本图下河划往南库罗普提尔森道，穿过该图石拱桥后在有灯的木码头上岸，向南步行进星落之泉。"
    },
    {
      "id": "south_cropdale_trail",
      "name": "南库罗普提尔森道",
      "en": "Southern Cropdale Trail",
      "type": "field",
      "pos": [83.4, 46.9],
      "level": "5/8/11",
      "desc": "交通枢纽：北接东库罗普提尔森道，东通荒野之地南欧兹拉修荒道，西接北韦尔格罗夫森道，从东森道下游码头乘独木舟南下，经水口进图，再从石拱桥下划到有灯的木码头。上岸后向南步行进洞到星落之泉。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "风之护符（Wind Amulet）", "how": "由北侧水口乘独木舟穿过石拱桥，向西靠带灯的木码头，上岸后开左侧宝箱；沿岸上短路向南可进星落之泉" },
        { "item": "祭典花环（Festival Garland）", "how": "通往北韦尔格罗夫森道的出口北侧" },
        { "item": "治愈葡萄M（Healing Grape (M)）", "how": "从东北陆口折向西，到三角岔路走北段，继续向西开箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "前往韦尔格罗夫、汀巴雷因或荒野之地欧兹拉修都要经过这里。"
    },
    {
      "id": "starfall_spring",
      "name": "星落之泉",
      "en": "Starfall Spring",
      "type": "dungeon",
      "pos": [82.7, 58.4],
      "level": "15",
      "desc": "从南库罗普提尔森道沿河划到木码头，上岸步行入洞，沿入口石阶下到存档点。深处有魔物君王守护着高阶神官护符。",
      "story": [],
      "boss": [
        { "name": "君王", "en": "Monarch", "level": "15~20", "weakness": ["枪", "短剑", "弓", "暗"], "tips": "HP约13000、5盾；无法被偷窃。HP≤75%时召唤豪猪与威严土拨鼠，HP≤50%时每回合行动2次。开场带有3层物理攻击必定闪避，用猎人「精准射击」等多段攻击一次消掉后再正常输出。会使用全体风属性「狂风」，并以「魅惑鳞粉」召唤土拨鼠与豪猪。掉落睡眠之枪（Spear of Sleep）。击败后约3%几率在此作为随机遇敌出现。" }
      ],
      "treasures": [
        { "item": "高阶神官护符（High Priest's Amulet）", "how": "从下层通道中途向北穿过石拱门，上短石阶到高台，击败君王后向西开箱。用于神官追加职业证" },
        { "item": "清醒之石（Wakeful Stone）", "how": "从瀑布岔口向北上台阶，穿过天然岩洞口进入凹室开箱" },
        { "item": "暗之精灵石（Shadow Soulstone）", "how": "从第一个岔口走西南楼梯，在中间平台转向西北取宝箱" },
        { "item": "睡眠粉瓶（Bottle of Sleeping Dust）", "how": "过存档点向东，沿弧形石阶向南下到岔口。向东穿过狭窄岩口，沿岩台转向东南走到底" },
        { "item": "6000叶", "how": "从瀑布岔口下弧形石阶，沿下层通道向西绕过石笋，到西端再向北开箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "入口：在东库罗普提尔森道下河乘独木舟，经南库罗普提尔森道一路向南，在风之护符宝箱旁上岸后步行进洞。"
    },
    {
      "id": "north_wellgrove_trail",
      "name": "北韦尔格罗夫森道",
      "en": "Northern Wellgrove Trail",
      "type": "field",
      "pos": [63.6, 51.4],
      "level": "14/22/28/34",
      "desc": "终年下雨的森道，东接南库罗普提尔森道，南接东韦尔格罗夫森道，西北通南汀巴雷因森道。东段路标旁下短木阶，能到藏着舞踏姬祭坛的树洞。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "风之精灵石M（Wind Soulstone (M)）", "how": "从库罗普提尔一侧下坡接到横道后，沿横道向东走进隐蔽支路。" },
        { "item": "卫兵之盾（Guard's Shield）", "how": "存档点向西，从第一段向南的台阶下去。" },
        { "item": "活力石榴L（Energizing Pomegranate (L)）", "how": "继续往西，在靠近南口的岔路向北进大树旁的凹地。" },
        { "item": "还魂橄榄M（Olive of Life (M)）", "how": "从存档点走东北坡，沿北部回环下支绕到纵路南端。" },
        { "item": "魔力吞噬者（Magic Eater）", "how": "北部回环分岔后向北走，沿最高处的折返路走到西端。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "找舞踏姬祭坛时，从存档点向东到路标，向南下短木阶，在阶脚转西绕到树根前，从被树冠挡住的洞口进入。"
    },
    {
      "id": "altar_lady_of_grace",
      "name": "舞踏姬祭坛",
      "en": "Altar of the Lady of Grace",
      "type": "shrine",
      "pos": [60.4, 42.4],
      "level": "14/22/28/34",
      "desc": "供奉舞踏姬希尔蒂杰（Sealticge）的守护神祭坛，阿格妮娅在队时调查神像可解锁EX技能。",
      "story": [],
      "boss": [],
      "treasures": [],
      "npcs": [],
      "shops": [],
      "tips": "从北韦尔格罗夫森道存档点向东，到路标向南下短木阶，转西找树洞。进洞后沿长石阶直达柱廊平台。阿格妮娅在队时，调查神像获得EX技能「Windy Refrain」（让我方全员下回合最先行动）。"
    },
    {
      "id": "east_wellgrove_trail",
      "name": "东韦尔格罗夫森道",
      "en": "Eastern Wellgrove Trail",
      "type": "field",
      "pos": [59.7, 67.7],
      "level": "14/22/28/34",
      "desc": "韦尔格罗夫东侧森道，北接北韦尔格罗夫森道，南通日之野西赛砂原。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "魔术师短剑（Magus Knife）", "how": "北口南下折西，进破损栅门后。" },
        { "item": "清爽果酱（Refreshing Jam）", "how": "从北向南走过镇口石拱桥的桥洞，从桥脚东侧灯旁走暗道进低处空地。" },
        { "item": "火之精灵石M（Fire Soulstone (M)）", "how": "沿上层横道向东，在木架左侧上石阶，再绕到木架里的宝箱。" },
        { "item": "7200叶", "how": "从西赛砂原进入森道后，在南口内侧第一个短岔右转向东，宝箱在短岔尽头的岩石边。" },
        { "item": "活力荔枝L（Empowering Lychee (L)）", "how": "过镇口石拱桥后，在木推车平台转南下阶，再向西折入花坛高台下的拱洞。" }
      ],
      "npcs": [
        { "name": "盗马贼", "item": "日之野支线「逃跑的马」解决手段之一", "method": "挑战", "note": "从镇口西侧木推车旁下阶，在阶脚西南的矮墙边找带马男子。打昏后可完成库城下町马匹出租人的委托（也可找欧兹拉修的驯马师）。" }
      ],
      "shops": [],
      "tips": "从日之野进图后，可先往南口内侧东岔取7200叶。回主路沿沙地上到三岔口，向北可从下层连续穿过两座石拱桥前往北口，向东绕过坡脚上阶可到存档点，从存档点向西走上层桥面进镇。"
    },
    {
      "id": "wellgrove",
      "name": "韦尔格罗夫",
      "en": "Wellgrove",
      "type": "town",
      "pos": [47.3, 69.4],
      "level": "26",
      "desc": "曾靠与南方沙漠贸易致富、如今萧条的城镇，富豪阿尔隆德居住于此；光、索洛奈、帕尔提提欧的第3章都在这里展开，并设有舞娘公会。",
      "story": ["光 第3章", "索洛奈 第3章（母亲篇）", "帕尔提提欧 第3章"],
      "boss": [],
      "treasures": [
        { "item": "士兵之弓（Soldier's Bow）", "how": "从镇西绿棚摊旁上弧形石阶，沿砖拱墙下的道路往东。宝箱在舞娘公会正门右侧的白篱笆内，也是发明家技能「加速之锤」素材。" },
        { "item": "刺激果实L（Invigorating Nut (L)）", "how": "隐藏物品：夜晚收买酒馆后方的「神秘商人」(1000叶)后出现在入口附近" },
        { "item": "活力荔枝（Empowering Lychee）", "how": "隐藏物品：探听旅店内的店主后出现在酒馆北侧台阶底部" },
        { "item": "强化血清（Strengthening Serum）", "how": "隐藏物品：探听舞娘公会南侧的「女孩的继父」后出现在镇东侧空摊位旁" },
        { "item": "滑溜果实（Slippery Nut）", "how": "隐藏物品：探听舞娘公会舞台左侧的见习舞娘后出现在旅店北侧" },
        { "item": "风之精灵石（Wind Soulstone）", "how": "隐藏物品：探听秘密之森入口旁的商人后出现在通往阿尔隆德宅邸的路上" },
        { "item": "玻璃弹珠（Glass Marble）", "how": "隐藏物品：夜晚探听镇西侧的年轻男子后出现在酒馆外" },
        { "item": "隼之外套（Falcon Coat）", "how": "隐藏物品：探听酒馆北侧大建筑外的行商后出现在旅店内" },
        { "item": "重骨长枪（Heavy Bone Spear）", "how": "隐藏物品：探听百货商店2楼唱片店前的商人后出现在2楼中央休息区北侧花坛旁（帕尔提提欧第3章后）" }
      ],
      "npcs": [
        { "name": "入口右侧的男子（商人）", "item": "醒神李子篮（Inspiriting Plum Basket）、刺激果实（Invigorating Nut）", "method": "偷窃", "note": "白天，站在入口旁" },
        { "name": "行商（Peddler）", "item": "皮革小圆盾（Leather Buckler）、魅力长袍（Charm Robe）、骑士头盔（Knight's Helm）", "method": "偷窃", "note": "白天，旅店与酒馆北侧大建筑外；探听可得旅店内隐藏物品（较难）" },
        { "name": "士兵（2名）", "item": "骑士巨弓（Knight's Greatbow）、角盔（Horned Helm）、破灭者（Doombreaker）", "method": "强夺/恳求", "note": "仅夜晚出现在入口；其一收买5000叶得「偷窃技巧」情报（提升本镇偷窃成功率）" },
        { "name": "旅店内的男子", "item": "清爽果酱（Refreshing Jam）、锐利果实L（Sharp Nut (L)）、扩散血清（Diffusing Serum）", "method": "偷窃", "note": "白天；探听可得酒馆北侧台阶下的隐藏活力荔枝" },
        { "name": "神秘商人（Mysterious Merchant）", "item": "滋养果实L、抵抗果实L、魔力果实L", "method": "恳求", "note": "夜晚在酒馆后方，阿格妮娅约20级可恳求；收买1000叶告知刺激果实L位置" },
        { "name": "见习舞娘（舞娘公会内）", "item": "刺激项链（Stimulating Necklace，SP+80）", "method": "偷窃/购买", "note": "非常推荐，适合法系角色" },
        { "name": "舞娘（舞娘公会台阶上）", "item": "敏捷手镯（Sprightly Bracelet，速度+50）", "method": "偷窃/购买", "note": "适合索洛奈等速度型角色" },
        { "name": "百货商店2楼商人", "item": "铁皮玩具（Tin Toy）", "method": "强夺/恳求", "note": "帕尔提提欧第3章后、仅夜晚；发明家技能「铁皮号角」素材" },
        { "name": "百货商店入口柱旁的人", "item": "石英长袍（Quartz Robe）、钻石盾（Diamond Shield）", "method": "强夺/恳求", "note": "帕尔提提欧第3章后、夜晚" },
        { "name": "百货商店入口另一人", "item": "噬魂剑（Soulsucker）、吸血刃（Bloodsucker）、火之护符（Fire Amulet）", "method": "强夺/恳求", "note": "帕尔提提欧第3章后、夜晚" },
        { "name": "百货商店圣堂骑士", "item": "重型巨盾（Heavy Greatshield）、圣骑士之枪（Paladin's Lance）、骑士头盔（Knight's Helm）", "method": "强夺/恳求", "note": "帕尔提提欧第3章后、夜晚，站在百货商店入口；实力很强，建议用阿格妮娅「恳求」而非奥斯瓦尔德「强夺」" },
        { "name": "百货商店右上角店外的女子", "item": "白金手斧（Platinum Hatchet）", "method": "偷窃/购买", "note": "帕尔提提欧第3章后、白天" },
        { "name": "老卫兵（Elderly Guard）", "item": "支线「米拉与老卫兵的后续」", "method": "引导", "note": "索洛奈全篇完成后出现在道具店东侧" }
      ],
      "shops": [
        "入口处武器/防具摊：精炼之剑、破灭者、角盔、元素长袍等",
        "百货商店（帕尔提提欧第3章后开放）：武器店（巨人之刃、雷光长柄刀、狙击之弓、兽王弓、世界树之杖等）、防具店（白金盾、白金盔、白金铠、星光帽、杂技斗篷、龙之围巾等）、全种类状态回复药草、药师调合素材、唱片18~24号"
      ],
      "tips": "三条第3章推荐等级为光26/索洛奈31/帕尔提提欧35，可按此顺序推进。南出口通往母亲花园，西出口通往秘密之森，西北侧楼梯通往阿尔隆德宅邸。声望恢复需6000叶。"
    },
    {
      "id": "alrond_estate",
      "name": "威尔格罗布-阿尔伦多宅邸-",
      "en": "Wellgrove: Alrond's Estate",
      "type": "town",
      "pos": [50.5, 66],
      "level": "35",
      "desc": "韦尔格罗夫领主、富豪阿尔隆德的宅邸，帕尔提提欧第3章最终战在此迷雾中进行。",
      "story": ["帕尔提提欧 第3章"],
      "boss": [
        { "name": "雾中之敌（萨斯顿）", "en": "Enemy in the Mist（Thurston）", "level": "35", "weakness": ["剑", "斧", "弓", "冰", "风"], "tips": "HP约35000、4盾。开场「浓雾中看不见目标」：锁定弱点且闪避一切攻击，须先摧毁后排蒸汽机（弱点：枪、短剑、火、雷）。萨斯顿会用「紧急维修」解除蒸汽机的击破状态、「修理」让其复活，因此最好在他行动顺序靠后时击破蒸汽机并一口气摧毁。HP降到约一半（约2万）以下时召唤9盾的新型蒸汽机（弱点：短剑、杖、风、暗），战术相同。可在此偷取（Collect）约17000叶；帕尔提提欧的「雇佣帮手：老兵」配合潜在力爆发很有效。" }
      ],
      "treasures": [
        { "item": "活力荔枝L（Empowering Lychee (L)）", "how": "过桥后第一处岔口向东，折向北取箱。" },
        { "item": "灵巧斗篷（Nimble Mantle）", "how": "接近正门时向西，再转北取箱。" }
      ],
      "npcs": [
        { "name": "管家米沙（Misha）", "item": "支线「米沙的后续」", "method": "探听", "note": "帕尔提提欧全篇完成后可接" }
      ],
      "shops": [],
      "tips": "宅邸是韦尔格罗夫的子区域，建筑内没有商店、旅店，也没有可拿的宝箱（两只宝箱都在过桥后的前庭）。完成「米沙的后续」后，可用路径技能招募阿尔隆德作同伴（社区常用于提升经验获取效率练级）。"
    },
    {
      "id": "secret_forest",
      "name": "秘密之森",
      "en": "Secret Forest",
      "type": "dungeon",
      "pos": [35.3, 67.3],
      "level": "26",
      "desc": "韦尔格罗夫西侧的森林，非法军火交易的地点，光第3章的迷宫。",
      "story": ["光 第3章"],
      "boss": [
        { "name": "罗将军", "en": "General Rou", "level": "26", "weakness": ["枪", "弓", "雷"], "tips": "需在白天由光「挑战」进行一对一决斗（之前先与全队击败3名库国士兵，弱点：枪、斧、冰、光）。4盾，攻击单调：半血后「蓄力架势」永久提升攻击，「神威双刃」连斩两次。带好回复道具，光装备剑士被动「复仇之刃」可在被攻击时削盾；也可让光副职业为药师叠加防御与持续回复。击败后可学会其技能，掉落强防果实L。" }
      ],
      "treasures": [
        { "item": "光之护符（Light Amulet）", "how": "进入后靠近韦尔格罗夫出口、路北侧的宝箱" },
        { "item": "小乌鸦（Little Crow）", "how": "沿火把环路的短支路上隐藏横道，从横道中央向北走到底。" },
        { "item": "10000叶", "how": "从火把环路回到西路，转南连过两座小桥，在第二座桥后右转绕到宝箱。" },
        { "item": "清爽果酱（Refreshing Jam）", "how": "存档点西南方台阶上的宝箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "存档点在深处交易现场前，Boss战前务必回复。"
    },
    {
      "id": "road_to_mothers_garden",
      "name": "通往母亲花园之路",
      "en": "Road to Mother's Garden",
      "type": "field",
      "pos": [46.1, 80.8],
      "level": "30",
      "desc": "韦尔格罗夫南侧通往孤儿院的道路。",
      "story": ["索洛奈 第3章（母亲篇）"],
      "boss": [],
      "treasures": [
        { "item": "勇气药草（Herb of Valor）", "how": "从韦尔格罗夫入口沿路向南，走横道东端的弯木阶下去，在灌木旁开箱" },
        { "item": "刺痛短剑（Stinging Dagger）", "how": "主路向西再折南，在坡脚朝东绕过高树，沿被树遮住的小路开箱" },
        { "item": "醒神李子M（Inspiriting Plum (M)）", "how": "从东岸木码头乘独木舟去河心小岛，靠岛上的木码头，宝箱在灯旁" },
        { "item": "沉默头巾（Silent Bandana）", "how": "从小岛旁乘独木舟向北，穿过石拱桥的桥洞，再划进岩壁洞口，靠灯旁的小码头上岸开红宝箱" },
        { "item": "活力荔枝L（Empowering Lychee (L)）", "how": "在孤儿院正门外沿墙向西，绕到院墙西端开箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "务必拿到沉默头巾，与母亲花园的镇静之石一起装备在主力输出身上。"
    },
    {
      "id": "mothers_garden_orphanage",
      "name": "母亲花园孤儿院",
      "en": "Mother's Garden: Orphanage",
      "type": "town",
      "pos": [39.5, 92.5],
      "level": "31",
      "desc": "表面受修道院支持的孤儿院，实为黑蛇母亲培养孩子做盗贼的据点。",
      "story": ["索洛奈 第3章（母亲篇）"],
      "boss": [],
      "treasures": [],
      "npcs": [
        { "name": "莫罗佐夫（Morozov）", "item": "母亲花园的钥匙", "method": "偷窃", "note": "索洛奈第3章剧情必需" }
      ],
      "shops": [],
      "tips": "穿修女服从正门进一楼主厅。上西侧楼梯，沿回廊进右手卧室见米拉。东侧楼梯到另外两间卧室，一楼餐厅在东楼梯脚再向东的拱门内。见过米拉后回主厅登中央弧形台阶，白天从红毯旁的莫罗佐夫身上偷钥匙，沿红毯直走，从尽头的门换景到母亲花园。院内没有商店、旅店和宝箱，院外的来路和后门通往的花园各有5只宝箱。剧情结束后孤儿院摆脱黑蛇控制，音乐与NPC对话都会改变。"
    },
    {
      "id": "mothers_garden",
      "name": "母亲花园",
      "en": "Mother's Garden",
      "type": "dungeon",
      "pos": [37.8, 81.7],
      "level": "31",
      "desc": "孤儿院后方的修剪庭园，尽头的黑钟塔是惩罚孩子的地方，索洛奈第3章母亲篇的迷宫。",
      "story": ["索洛奈 第3章（母亲篇）"],
      "boss": [
        { "name": "母亲", "en": "Mother", "level": "31", "weakness": ["短剑", "弓", "冰", "光"], "tips": "HP约42000、6盾，可偷醒神李子篮。会用「母亲最懂」施加恐惧（无法积蓄/使用BP），以及「束缚」使人昏迷；装备镇静之石与沉默头巾防恐惧。HP降低后鞭子附带恐惧并强化自身：盾数提升、每回合行动两次。" },
        { "name": "母亲的副手", "en": "Mother's Aide", "level": "31", "weakness": ["剑", "杖", "火", "雷"], "tips": "HP约21000、4盾，不会被再召唤，优先击倒。「挖眼」致盲、「肩撞」降物防；母亲对其使用「爱之鞭」后会蓄力放出高伤「不祥颤动」，需及时击破。" }
      ],
      "treasures": [
        { "item": "治愈葡萄串（Healing Grape Bunch）", "how": "沿入口花坛间的石道北行，在花台处转左开箱" },
        { "item": "镇静之石（Calming Stone）", "how": "从入口花台右侧上短阶，沿拱门外的横道往左，顺花墙走到红宝箱；可防恐惧" },
        { "item": "角盔（Horned Helm）", "how": "穿过玫瑰拱门，在石雕间第一条岔路向右，沿树篱开箱（HP+100）" },
        { "item": "13000叶", "how": "绕到树篱迷宫的东北角，沿北侧横道向西到红宝箱" },
        { "item": "清爽果酱（Refreshing Jam）", "how": "从迷宫西口出来，沿烛台横道走到通钟塔的玫瑰拱门，在右侧绕过树篱开箱" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "拱门内向左可沿西侧树篱回到迷宫中路。出了迷宫西口，沿横道到钟塔拱门。向西走到花坛尽头可原路折返，穿过拱门上台阶可去存档点。花园无论昼夜均为满月夜景。进入最终钟楼战前做好补给与装备调整。"
    },
    {
      "id": "south_timberain_trail",
      "name": "南汀巴雷因森道",
      "en": "Southern Timberain Trail",
      "type": "field",
      "pos": [45.6, 52.3],
      "level": "45",
      "desc": "汀巴雷因南侧的湖畔森道，东接北韦尔格罗夫森道，西南通往韦罗兹家宅邸。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "3000叶", "how": "汀巴雷因南口下台阶后向左，进入第一条北岔路，在石墙后开启宝箱" },
        { "item": "活力石榴M（Energizing Pomegranate (M)）", "how": "存档点南侧：沿主路向东后拐回左侧，隐藏小路尽头" },
        { "item": "催眠之剑（Hypno Sword）", "how": "从南岸码头乘船到东北码头，上岸爬梯后向东到第二处码头。再次乘船穿过瀑布，在洞内木码头上岸再走到宝箱。" },
        { "item": "清爽果酱（Refreshing Jam）", "how": "从北韦尔格罗夫森道入口先向北，再向左到彩虹下方" },
        { "item": "被盗之剑（Stolen Sword）", "how": "隐藏物品：支线「正义的证明」进行中，从南岸码头乘船到东北码头，登岸后在梯脚右侧拾取" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "完成纹之地支线「神秘的盒子」前，夜晚湖心凉亭旁会出现幽灵少女；完成后凉亭出现「破旧的日记」，需乘船抵达。携带神秘盒子靠近宅邸方向会听到「还给我」。"
    },
    {
      "id": "house_wellows_manor",
      "name": "韦罗兹家宅邸",
      "en": "House Wellows Manor",
      "type": "dungeon",
      "pos": [38.6, 54],
      "level": "50",
      "desc": "韦罗兹一家惨遭杀害后荒废的闹鬼宅邸，可选高难度迷宫，系列首座鬼屋。",
      "story": [],
      "boss": [],
      "treasures": [
        { "item": "诅咒铠甲（Cursed Armor）", "how": "从东翼存档点沿楼梯下到一楼大厅，再沿下层走廊向东绕进东翼右侧房间" },
        { "item": "还魂橄榄（特大）（Olive of Life (L)）", "how": "从二楼东翼存档点旁并排的两扇门任选其一进入餐厅，在右侧长桌旁开箱" },
        { "item": "禁忌之斧（Forbidden Axe）", "how": "从二楼西翼大房间的地板梯下到一楼，沿蓝绿色地毯穿门，再进左手房间开红宝箱" },
        { "item": "治愈葡萄串（Healing Grape Bunch）", "how": "1F两段楼梯之间、壁炉和钢琴旁的平台" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "没有背景音乐，战斗也无战斗曲。出现的恶魔鹿HP约15000、7盾，远强于普通个体，掉落/可偷原始鹿角药剂（药师追加职业证相关素材）。纹之地支线「神秘的盒子」需在夜晚把盒子交给2楼被划破肖像画房间里出现的幽灵女子。"
    },
    {
      "id": "timberain",
      "name": "汀巴雷因",
      "en": "Timberain",
      "type": "town",
      "pos": [42.2, 40.5],
      "level": "45",
      "desc": "被森林环绕的湖畔王国首都，贵族势力强大，法院审理西大陆各地案件；卡丝蒂第4章的舞台。",
      "story": ["卡丝蒂 第4章"],
      "boss": [],
      "treasures": [
        { "item": "守护项链（Protective Necklace）", "how": "从法院东侧下梯，从近岸木码头乘独木舟到小岛，上木台阶后沿草坡折西。" },
        { "item": "醒神李子篮（Inspiriting Plum Basket）", "how": "隐藏物品：探听入口处的男孩，位于北侧旅店外" },
        { "item": "星光帽（Starlight Hat）", "how": "隐藏物品：探听道具店内老人，位于东南角酒馆旁民宅内" },
        { "item": "光之果实（Light Nut）", "how": "隐藏物品：探听法院门外左侧男子，位于法院入口附近" },
        { "item": "蔚蓝太阳之剑（Azure Sun Sword）", "how": "隐藏物品（关键道具）：支线「有罪的证明」中探听酒馆附近老人后出现在旅店旁" }
      ],
      "npcs": [
        { "name": "入口处的男孩", "item": "刺激果实L（Invigorating Nut (L)）", "method": "偷窃", "note": "白天；旁边女子可探听「更容易探听」" },
        { "name": "道具店内老人", "item": "抵抗果实M（Resistant Nut (M)）", "method": "偷窃", "note": "白天" },
        { "name": "武器店内士兵", "item": "重型巨盾（Heavy Greatshield）", "method": "强夺/恳求", "note": "夜晚；收买得「新装备上架」情报" },
        { "name": "北侧女子", "item": "锐利果实（Sharp Nut）/旅店打折情报", "method": "偷窃/探听", "note": "白天" },
        { "name": "桥东南侧的士兵", "item": "英雄之斧（Hero's Axe，物攻+340）、活力项链（Empowering Necklace，HP+1000）", "method": "偷窃/购买", "note": "白天；部分攻略记为法官持有，以游戏内为准" },
        { "name": "法官（法院前）", "item": "祝福法衣（Blessed Vestments，属攻+74/物防+130/属防+215）、神盾锤（Aegis Mace）", "method": "偷窃/购买", "note": "祝福法衣偷窃率很低，帕尔提提欧购买不到3万叶，强烈推荐给法系角色" },
        { "name": "士兵（酒馆附近）", "item": "穿刺短剑（Piercing Dagger）", "method": "强夺/恳求", "note": "夜晚；收买得「偷窃技巧」情报" },
        { "name": "酒馆内士兵", "item": "巨盔（Great Helm）、会心项链（Critical Necklace）", "method": "强夺", "note": "夜晚，两件都很强" },
        { "name": "梅兰（Meylan）", "item": "支线「无罪的证明」「有罪的证明」", "method": "引导/探听", "note": "法院外的卫兵" }
      ],
      "shops": ["武器防具店：银剑、帝国之斧、近卫手斧、神盾、帝国头盔/铠甲、近卫头盔/铠甲、活力手镯等", "道具店：扩散血清、强化血清、各类M级回复品与药草"],
      "tips": "声望恢复需15000叶。奥斯瓦尔德第1章的审判场景就发生在本地法院。偷窃前建议先收买夜晚士兵获得「偷窃技巧」。"
    },
    {
      "id": "timberain_castle_square",
      "name": "汀巴雷因城广场",
      "en": "Timberain Castle: Town Square",
      "type": "town",
      "pos": [45.6, 37],
      "level": "45",
      "desc": "汀巴雷因王城前的广场，守卫着秘密通道的老兵身上有传说中的驱魔之弓。",
      "story": ["卡丝蒂 第4章"],
      "boss": [],
      "treasures": [
        { "item": "生锈的长枪（Rusty Polearm）", "how": "沿喷泉西侧下长阶，到塔门让老兵失去意识。进塔后贴右侧进入暗道，沿长廊走到底开箱。" },
        { "item": "风之精灵石L（Wind Soulstone (L)）", "how": "城门左侧的宝箱" },
        { "item": "魔力果实M（Magic Nut (M)）", "how": "向中央喷泉旁的少女打听，去广场右侧楼梯旁拾取。" },
        { "item": "奇特的古董（Curious Antique）", "how": "向中央喷泉旁的商人打听，去广场西侧花池拾取。" },
        { "item": "金块（Gold Nugget）", "how": "向东侧栏杆旁的老人打听，去城门右侧的城墙边，在小屋旁的箱堆处拾取。" }
      ],
      "npcs": [
        { "name": "老兵（Elderly Soldier）", "item": "驱魔之弓（Exorcising Bow）、敏捷项链（Sprightly Necklace）", "method": "偷窃/购买", "note": "驱魔之弓物攻+339、速度+110，购买价61750叶，也可强夺或阿格妮娅约73级恳求；他会挡住仓库入口，需挑战/伏击打昏" },
        { "name": "王室园丁（Royal Gardener）", "item": "恩典药草芽（Herb-of-Grace Bud）", "method": "偷窃", "note": "进广场后右侧第二人；据Neoseeker为药师追加职业证所需" },
        { "name": "蒂芙尼（Tiffany）", "item": "古代头冠（Ancient Circlet）", "method": "偷窃", "note": "支线「被迫的婚约」委托人，头冠适合法系角色" },
        { "name": "右侧楼梯下的老人", "item": "会心果实L（Critical Nut (L)）", "method": "偷窃", "note": "白天。也可向他打听城门右侧隐藏的金块。" },
        { "name": "右侧建筑内士兵", "item": "情报「挑衅高手」（Provoke Like a Pro）", "method": "收买", "note": "提升挑衅/挑战相关成功率" }
      ],
      "shops": [],
      "tips": "广场没有商店和旅店，买卖在汀巴雷因城内。卡丝蒂第4章前城门被铁栅封住；她的故事完成后改由守卫把守，需打昏守卫才能进城。"
    },
    {
      "id": "timberain_castle",
      "name": "汀巴雷因城（含屋顶）",
      "en": "Timberain Castle / Timberain Castle: Roof",
      "type": "dungeon",
      "pos": [44.5, 32.9],
      "level": "45",
      "desc": "汀巴雷因王族的巨大城堡，卡丝蒂第4章中特鲁索在屋顶降下毒雨。",
      "story": ["卡丝蒂 第4章"],
      "boss": [
        { "name": "药师特鲁索", "en": "Trousseau", "level": "45", "weakness": ["阶段1：枪/斧/冰/暗", "阶段2：剑/枪/斧/杖/冰/雷/暗"], "tips": "HP约95000，盾8→12，开场每回合行动2次。「雨开始下了」后每回合开始全员最大HP-75；HP≤50%时「雨势变强」：盾上限升至12，并追加剑、杖、雷弱点，此后每回合我方与他自己最大HP各-150，必须速战速决。会施加毒、盲、沉默、混乱、睡眠，「扩散感染」把一名角色的异常传给全员；「开始调合」蓄力后放全体多重异常，HP≤25%时蓄力「贪婪饥饿」削减全员50%SP与5点BP。带足异常回复与防异常饰品，在蓄力回合内击破。掉落还魂橄榄（特大）。" }
      ],
      "treasures": [
        { "item": "破灭之刃（Cleaver of Destruction）", "how": "沿上层北厅绿毯向北登上长阶，取最北端拱窗阳台上的宝箱。" },
        { "item": "扩散血清（Diffusing Serum）", "how": "从城门内右侧存档点上东侧折返楼梯，取上层平台北端靠墙的宝箱。" },
        { "item": "药草精华（Herb Elixir）", "how": "从进门岔口走西边石阶，上第三段后在左侧拱窗外取箱。" },
        { "item": "梦幻花（Dreamy Flower）", "how": "从北厅东侧下两段楼梯，进入三扇门的中门，在小阳台取箱。" },
        { "item": "魔导士长袍（Mage's Robe）", "how": "由屋顶入口绕外墙回廊，上第一段宽阶，沿护墙之间的窄阶取箱。" },
        { "item": "23000叶", "how": "进喷汽平台东北尽头的拱廊，贴右走隐蔽阶梯，下到塔外小阳台取箱。" },
        { "item": "龙之头盔（Dragon's Helm）", "how": "在木梯南侧沿石板路转进池边廊亭，步行到睡莲水池之间的圆台取箱。" },
        { "item": "活力石榴L（Energizing Pomegranate (L)）", "how": "从水池分岔折南下宽阶，再从城墙外沿转西下窄阶，沿外阳台走到宝箱。" },
        { "item": "强化血清（Strengthening Serum）", "how": "从木梯下层入口向西，走短阶进拱廊，沿栏杆取箱。" }
      ],
      "npcs": [],
      "shops": [],
      "tips": "城内敌人约45~50级（冰系守卫机械、火元素、林鸟王等）。卡丝蒂第4章期间屋顶完全无音乐。"
    }
  ],
  "roads": [
    ["timberain", "timberain_castle_square"],
    ["timberain_castle_square", "timberain_castle"],
    ["timberain", "south_timberain_trail"],
    ["south_timberain_trail", "house_wellows_manor"],
    ["south_timberain_trail", "north_wellgrove_trail"],
    ["north_wellgrove_trail", "altar_lady_of_grace"],
    ["north_wellgrove_trail", "south_cropdale_trail"],
    ["north_wellgrove_trail", "east_wellgrove_trail"],
    ["east_wellgrove_trail", "wellgrove"],
    ["wellgrove", "alrond_estate"],
    ["wellgrove", "secret_forest"],
    ["wellgrove", "road_to_mothers_garden"],
    ["road_to_mothers_garden", "mothers_garden_orphanage"],
    ["mothers_garden_orphanage", "mothers_garden"],
    ["south_cropdale_trail", "starfall_spring"],
    ["south_cropdale_trail", "east_cropdale_trail"],
    ["east_cropdale_trail", "cropdale"],
    ["cropdale", "forest_path"],
    ["forest_path", "festival_grounds"],
    ["forest_path", "veil_of_trees"],
    ["forest_path", "animal_trail"]
  ],
  "links": [
    {"from": "east_cropdale_trail", "region": "wildlands", "to": "crackridge_anchorage"},
    {"from": "south_cropdale_trail", "region": "wildlands", "to": "south_oresrush_wilds"},
    {"from": "east_wellgrove_trail", "region": "hinoeuma", "to": "western_sai_sands"}
  ],
  "story": [
    {
      "title": "阿格妮娅 第1章：舞者的启程",
      "character": "阿格妮娅",
      "location": "cropdale",
      "level": "1",
      "summary": "阿格妮娅在库罗普提尔的酒馆跳舞攒够了1万叶旅费，准备前往明之地新德尔斯塔追逐明星梦。出发前夜帮忙筹备丰收祭时，妹妹帕拉到森林摘覆盆子失踪，森林中还出现了巨大野猪杜欧尔杜欧尔的蹄印。",
      "steps": [
        "在酒馆收取客人的小费，之后回家",
        "前往祭典会场帮忙，用「诱惑」带帮手去见村民",
        "进入薄暗之森寻找帕拉",
        "向父亲加鲁德「恳求」取得道具",
        "击败杜欧尔杜欧尔后在祭典献舞，翌日前往村口出发"
      ],
      "boss": "杜欧尔杜欧尔（弱点：短剑、斧、风）",
      "tips": "Boss召唤的森林土拨鼠弱火与枪，可在村中诱惑持有对应技能的NPC。在「看起来很激动」的蓄力回合内击破以阻止「野猪冲撞」。"
    },
    {
      "title": "卡丝蒂&奥修特 交汇篇 第1部：森林的异变",
      "character": "卡丝蒂、奥修特",
      "location": "animal_trail",
      "level": "16",
      "summary": "两人路过库罗普提尔，发现肉质变差、狩猎不顺，于是深入兽道调查，遭遇失控的杜欧尔杜欧尔。击败后卡丝蒂为它治疗，奥修特与森林动物对话，得知异变的端倪。",
      "steps": [
        "卡丝蒂与奥修特都完成第2章后，两人同时在队伍中前往库罗普提尔触发",
        "从村北的森林小道乘独木舟往东进入兽道",
        "击败狂暴杜欧尔杜欧尔",
        "继续往东与动物交谈，结束本篇"
      ],
      "boss": "狂暴杜欧尔杜欧尔（弱点：剑、弓、杖、火）",
      "tips": "交汇篇战斗可全队参战，奥修特用弓即可快速破盾。剧情后岔路南侧宝箱有宁静药草。"
    },
    {
      "title": "卡丝蒂&奥修特 交汇篇 第2部：黑暗中的身影",
      "character": "卡丝蒂、奥修特",
      "location": "animal_trail",
      "level": "45",
      "summary": "两人再访库罗普提尔，想去探望上次救下的杜欧尔杜欧尔「乌利乌利」。兽道变得一片死寂，怪异的影子挡在路上，最终与潜伏之影决战，背后暗示着更大的黑暗。",
      "steps": [
        "完成第1部，且卡丝蒂第4章、奥修特第3章（全篇）结束后，在库罗普提尔酒馆与店主交谈触发",
        "经森林小道前往兽道",
        "由奥修特「挑衅」怪异的影子，用伙伴魔物击败",
        "治疗乌利乌利后在旁存档，继续向东",
        "击败潜伏之影"
      ],
      "boss": "怪异的影子（弱点：剑、短剑、弓、风、光）；潜伏之影（弱点：枪、斧、弓、冰、光）",
      "tips": "潜伏之影招式以暗属性为主，提高暗抗或降低其属性攻击即可轻松取胜；不要用暗属性攻击它。"
    },
    {
      "title": "光 第3章：秘密之森的军火交易",
      "character": "光",
      "location": "secret_forest",
      "level": "26",
      "summary": "光听从卡赞的建议来到韦尔格罗夫，要阻止运往库国的武器。商人阿兹玛收钱后透露交易将在西边森林深处进行。光在秘密之森现身阻止，与先王最信任的将军「野牛」罗决斗。",
      "steps": [
        "在韦尔格罗夫找到商人阿兹玛并「收买」（夜晚）",
        "从西出口进入秘密之森",
        "与全队击败3名库国士兵",
        "白天由光「挑战」罗将军进行单挑"
      ],
      "boss": "罗将军（弱点：枪、弓、雷）",
      "tips": "单挑战只有光一人，提前准备回复道具；剑士被动「复仇之刃」很好用。战后武器被运往琉，光的下一站是冬之地斯托姆黑尔。"
    },
    {
      "title": "索洛奈 第3章（母亲篇）：母亲花园",
      "character": "索洛奈",
      "location": "mothers_garden",
      "level": "31",
      "summary": "根据奴隶商人的情报，索洛奈追踪「母亲」来到韦尔格罗夫郊外的孤儿院母亲花园。她偷来修女服混入其中，看到母亲给少女米拉戴上项圈，并得知惩罚孩子的门钥匙在莫罗佐夫手上，最终在黑钟塔与母亲对决。",
      "steps": [
        "在韦尔格罗夫偷取修女服（Steal a habit）",
        "经通往母亲花园之路进入孤儿院并四处查看",
        "向莫罗佐夫偷取母亲花园的钥匙",
        "穿过母亲花园，在尽头钟塔与母亲决战"
      ],
      "boss": "母亲（弱点：短剑、弓、冰、光）＋母亲的副手（弱点：剑、杖、火、雷）",
      "tips": "先击倒副手；在通往母亲花园之路拿沉默头巾、母亲花园拿镇静之石防恐惧。两把钥匙都无法打开项圈，下一步前往新德尔斯塔寻找答案。"
    },
    {
      "title": "帕尔提提欧 第3章：韦尔格罗夫百货商店",
      "character": "帕尔提提欧",
      "location": "alrond_estate",
      "level": "35",
      "summary": "为了凑齐向罗克购买蒸汽机的800亿叶，帕尔提提欧来韦尔格罗夫拜访富豪阿尔隆德。阿尔隆德要求他振兴萧条的城镇作为条件，帕尔提提欧想出把所有商家集中到一处——世界第一家百货商店。商店大获成功后，宅邸却被迷雾笼罩，罗克的前秘书萨斯顿前来行刺。",
      "steps": [
        "逛城镇，帮差点被骗的年轻人（实为阿尔隆德本人）完成一笔漂亮的生意",
        "前往阿尔隆德宅邸，接受振兴城镇的条件",
        "找到空建筑，夜晚「雇佣」3名商人",
        "请记者奥莉宣传，并「购买」3种商品（咖啡豆、怀表、银器；也可能是特制小麦粉、优质纸张等替代品，视已完成的「商业气息」而定），至少需先完成1个「商业气息」",
        "回宅邸报告，进入迷雾前往阿尔隆德的房间迎战"
      ],
      "boss": "雾中之敌／萨斯顿（弱点：剑、斧、弓、冰、风），伴随蒸汽机（枪、短剑、火、雷）与新型蒸汽机（短剑、杖、风、暗）",
      "tips": "必须先摧毁蒸汽机才能打到萨斯顿，并留足行动在他修好蒸汽机前集中输出。完成后获得800亿叶支票，前往港湾之地罗克岛。"
    },
    {
      "title": "卡丝蒂 第4章：紫色之雨",
      "character": "卡丝蒂",
      "location": "timberain_castle",
      "level": "45",
      "summary": "恢复全部记忆的卡丝蒂赶到汀巴雷因，要阻止昔日同伴特鲁索在加冕典礼上降下剧毒紫雨。她与埃德蒙重逢，在格里夫指挥官的支持下让士兵疏散居民，随后独自登上城顶与特鲁索决战，并调合解药救治所有中毒者。",
      "steps": [
        "在城中打听情报，与埃德蒙重逢",
        "到酒馆说服士兵，得到格里夫指挥官的支持",
        "疏散居民后前往汀巴雷因城",
        "穿过城内登上屋顶，与特鲁索决战"
      ],
      "boss": "药师特鲁索（阶段1：枪、斧、冰、暗，8盾；阶段2：剑、枪、斧、杖、冰、雷、暗，12盾）",
      "tips": "战斗中最大HP会每回合被削减，拖得越久越危险；备好异常状态回复与防护饰品，集中在其蓄力回合击破。"
    }
  ],
  "sidequests": [
    {
      "name": "库罗普织物复兴",
      "en": "Crop Revival",
      "location": "cropdale",
      "trigger": "阿格妮娅第1章完成后，与存档点旁的织工交谈",
      "giver": { "label": "织工（存档点旁）", "location": "cropdale", "poi": 9 },
      "prerequisites": ["完成阿格妮娅第1章"],
      "steps": [
        {
          "text": "从库罗普提尔北口进入森林小道，在存档点附近对「老妇人之子」使用探查或探听",
          "location": "forest_path",
          "poi": 8,
          "caution": "必须先取得他的情报，水车小屋内才会出现任务道具。"
        },
        {
          "text": "从独木舟渡口划到存档点西北的对岸，在水车小屋旁上岸",
          "location": "forest_path",
          "path": 7
        },
        {
          "text": "进入水车小屋，拾取显现的隐藏物品「库罗普织物图样」",
          "location": "forest_path",
          "poi": 10
        },
        {
          "text": "回库罗普提尔，把图样交给存档点旁的织工",
          "location": "cropdale",
          "poi": 9
        }
      ],
      "reward": "3,000 叶币、增强SP的坚果 ×1、醒神李子M ×1",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html" },
        { "label": "Game8 · 叶之地", "url": "https://game8.co/games/Octopath-Traveler-2/archives/405324" }
      ]
    },
    {
      "name": "醉酒的贵族",
      "en": "The Soused Nobleman",
      "location": "cropdale",
      "trigger": "阿格妮娅第1章完成后，夜晚在东街与「酒馆的女孩」交谈",
      "giver": { "label": "酒馆的女孩（夜晚）", "location": "cropdale", "poi": 15 },
      "prerequisites": ["完成阿格妮娅第1章"],
      "time": "夜晚",
      "steps": [
        {
          "text": "从北口进村时沿西岸南行，经中央石桥到东街。由东口进村可直接沿东街到存档点旁有酒杯招牌的酒馆。入内与「酒馆的女孩」交谈。",
          "location": "cropdale",
          "path": 5
        },
        {
          "text": "对酒馆内醉醺醺的贵族使用「偷袭」「进入梦乡」等地图指令，使他昏倒并观看后续剧情。",
          "location": "cropdale",
          "poi": 15
        }
      ],
      "reward": "4,000 叶币、繁荣护符 ×1",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html" },
        { "label": "Game8 · 叶之地", "url": "https://game8.co/games/Octopath-Traveler-2/archives/405324" }
      ]
    },
    {
      "name": "无用的果实",
      "en": "Useless Fruit",
      "location": "wellgrove",
      "trigger": "韦尔格罗夫舞娘公会外的体贴青年",
      "giver": { "label": "体贴青年（舞娘公会外）", "location": "wellgrove", "poi": 19 },
      "steps": [
        {
          "text": "前往库罗普提尔，在西北杂货店与旅店附近找到博古通今的村民，使用探查或探听取得「维尔艾丽斯果实物尽其用的方法」。",
          "location": "cropdale",
          "poi": 5
        },
        {
          "text": "回韦尔格罗夫舞娘公会外，把维尔艾丽斯果实的用途告诉青年。",
          "location": "wellgrove",
          "poi": 19
        }
      ],
      "reward": "6000叶、染色衣物（Dyed Clothes）、野兽围巾（Beastly Scarf）",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html" },
        { "label": "Game8 · 叶之地", "url": "https://game8.co/games/Octopath-Traveler-2/archives/405324" }
      ]
    },
    {
      "name": "孩子的心愿",
      "en": "Through a Child's Eyes",
      "location": "wellgrove",
      "trigger": "韦尔格罗夫西侧、酒馆附近的忧郁女孩",
      "giver": { "label": "忧郁女孩（酒馆附近）", "location": "wellgrove", "poi": 28 },
      "steps": [
        {
          "text": "在旅店与武器店之间找到女孩的母亲，用「引导／诱惑／雇佣／结交」让她同行",
          "location": "wellgrove",
          "poi": 29
        },
        {
          "text": "沿中央上坡路到舞娘公会外，再用一种带人路径技能让女孩的继父同行",
          "location": "wellgrove",
          "poi": 19,
          "caution": "母亲与继父必须同时随行；若队伍只能带一人，需搭配不同角色的带人技能。"
        },
        {
          "text": "带母亲与继父一起回到忧郁女孩处，触发一家人的对话",
          "location": "wellgrove",
          "poi": 28
        }
      ],
      "reward": "5000叶、慈悲护符（Charm of Compassion）",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html" },
        { "label": "Game8 · 叶之地", "url": "https://game8.co/games/Octopath-Traveler-2/archives/405324" }
      ]
    },
    {
      "name": "米沙的后续",
      "en": "Misha's Next Chapter",
      "location": "alrond_estate",
      "trigger": "帕尔提提欧全篇完成后，与宅邸下层右侧房间的管家米沙交谈",
      "giver": { "label": "管家米沙（宅邸下层右侧房间）", "location": "alrond_estate", "poi": 5 },
      "prerequisites": ["完成帕尔提提欧全篇剧情"],
      "time": "两条目击情报分别在夜晚与白天取得",
      "steps": [
        {
          "text": "夜晚离开宅邸，在通往宅邸的阶梯下方对大晚上散步的市民用「收买」，取得「穿棕色外套的年轻人的情报」",
          "location": "wellgrove",
          "poi": 30
        },
        {
          "text": "切换到白天，到百货商店前对积极的市民使用「探查」或「打听」，取得「捡垃圾的巡逻人的情报」",
          "location": "wellgrove",
          "poi": 31
        },
        {
          "text": "两条情报都取得后，回阿尔隆德宅邸向米沙汇报",
          "location": "alrond_estate",
          "poi": 5
        }
      ],
      "reward": "15000叶、管家燕尾服（Butler's Tailcoat）；之后可招募阿尔隆德",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html" },
        { "label": "Game8 · 叶之地", "url": "https://game8.co/games/Octopath-Traveler-2/archives/405324" }
      ]
    },
    {
      "name": "米拉与老卫兵的后续",
      "en": "Mira and the Elderly Guard's Next Chapter",
      "location": "wellgrove",
      "trigger": "索洛奈全篇完成后，与道具店东侧的老卫兵交谈",
      "giver": { "label": "老卫兵（道具店东侧）", "location": "wellgrove", "poi": 12 },
      "prerequisites": ["完成索洛奈全篇剧情"],
      "steps": [
        {
          "text": "用「引导／诱惑／雇佣／结交」让老卫兵同行",
          "location": "wellgrove",
          "poi": 12
        },
        {
          "text": "带他到明之地废弃街道的缆车站，先与缆车向导交谈，再乘缆车前往洛斯特席德",
          "location": "brightlands/deserted_highroad",
          "poi": 5,
          "caution": "不要直接传送到洛斯特席德；需先找缆车向导，再按指引乘缆车。"
        },
        {
          "text": "抵达洛斯特席德后向西进入镇内，触发后续剧情并完成支线",
          "location": "brightlands/lostseed",
          "poi": 0
        }
      ],
      "reward": "9000叶、复仇之刃（Vengeful Knife）",
      "difficulty": "中",
      "sources": [
        { "label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html" },
        { "label": "Game8 · 叶之地", "url": "https://game8.co/games/Octopath-Traveler-2/archives/405324" }
      ]
    },
    {
      "name": "无罪的证明",
      "en": "Proof of Innocence",
      "location": "timberain",
      "trigger": "汀巴雷因法院外与卫兵梅兰交谈",
      "giver": { "label": "梅兰（法院外）", "location": "timberain", "poi": 10 },
      "steps": [
        {
          "text": "到法院西侧的桥，在北侧桥上找到病弱女子，用「引导／诱惑／雇佣／结交」让她同行",
          "location": "timberain",
          "poi": 18
        },
        {
          "text": "带病弱女子回法院外见梅兰，以她的证词证明被告不在场",
          "location": "timberain",
          "poi": 10
        }
      ],
      "reward": "11000叶、滋养果实L（Nourishing Nut (L)）、还魂橄榄M",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html" },
        { "label": "ArrPeeGeeZ · 汀巴雷因", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_19.html" },
        { "label": "Game8 · 叶之地", "url": "https://game8.co/games/Octopath-Traveler-2/archives/405324" }
      ]
    },
    {
      "name": "有罪的证明",
      "en": "Proof of Guilt",
      "location": "timberain",
      "trigger": "完成「无罪的证明」后，夜晚再与法院外的梅兰交谈",
      "giver": { "label": "梅兰（夜晚法院外）", "location": "timberain", "poi": 10 },
      "prerequisites": ["完成支线「无罪的证明」"],
      "time": "夜晚接取并交付",
      "steps": [
        {
          "text": "夜晚在法院外再次与梅兰交谈，随后到酒馆西南侧的阳台找悔恨的老人",
          "location": "timberain",
          "poi": 12
        },
        {
          "text": "对悔恨的老人使用探查或探听，使旅店旁小巷中的「蔚蓝太阳之剑」显现",
          "location": "timberain",
          "poi": 12
        },
        {
          "text": "在旅店旁的小巷拾取「蔚蓝太阳之剑」",
          "location": "timberain",
          "poi": 17
        },
        {
          "text": "保持夜晚，把蔚蓝太阳之剑交给法院外的梅兰",
          "location": "timberain",
          "poi": 10
        }
      ],
      "reward": "12000叶、会心果实L（Critical Nut (L)）",
      "difficulty": "易",
      "sources": [
        { "label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html" },
        { "label": "Game8 · 叶之地", "url": "https://game8.co/games/Octopath-Traveler-2/archives/405324" }
      ]
    },
    {
      "name": "正义的证明",
      "en": "Proof of Justice",
      "location": "timberain",
      "trigger": "完成「有罪的证明」后切换昼夜，梅兰离开法院外的岗位；进入法院与旁听者交谈",
      "giver": { "label": "旁听者（法院内）", "location": "timberain", "poi": 19 },
      "prerequisites": ["完成支线「无罪的证明」", "完成支线「有罪的证明」后切换一次昼夜"],
      "steps": [
        {
          "text": "从汀巴雷因南口进入南汀巴雷因森道，向南经过存档点并下两段台阶。沿主路向东，上湖畔台阶后向左到南岸码头，乘独木舟到东北码头。上岸后在梯脚右侧拾取「被盗之剑」。",
          "location": "south_timberain_trail",
          "path": 4,
          "poi": 3,
          "caution": "需要接取本支线后证物才会出现。"
        },
        {
          "text": "到明之地新德尔斯塔后街，沿通往游戏厅的道路找到阴郁的老妇人，使用探查或探听取得「杀手的动机」",
          "location": "brightlands/new_delsta",
          "poi": 37
        },
        {
          "text": "带着被盗之剑与杀手的动机回汀巴雷因法院，交给旁听者",
          "location": "timberain",
          "poi": 19
        }
      ],
      "reward": "30000叶、强防果实L（Fortifying Nut (L)）、魔力果实L（Magic Nut (L)）",
      "difficulty": "中",
      "sources": [
        { "label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html" },
        { "label": "Game8 · 叶之地", "url": "https://game8.co/games/Octopath-Traveler-2/archives/405324" }
      ]
    },
    {
      "name": "被迫的婚约",
      "en": "A Forced Hand",
      "location": "timberain_castle_square",
      "trigger": "在汀巴雷因城广场东侧上层的栏杆旁与千金蒂芙尼交谈",
      "giver": { "label": "千金蒂芙尼（广场东侧上层）", "location": "timberain_castle_square", "poi": 10 },
      "steps": [
        {
          "text": "前往蒙特维斯-大图书馆-，越过中央咨询台到北端。可向马鲁杰罗的侍者打听「马鲁杰罗的人品」，也可用「引导／诱惑／雇佣／收服」邀请马鲁杰罗本人同行。",
          "location": "crestlands/montwise_library",
          "poi": 18
        },
        {
          "text": "回城前广场找蒂芙尼，告诉她「马鲁杰罗的人品」，或带马鲁杰罗本人和她见面。",
          "location": "timberain_castle_square",
          "poi": 10,
          "alternatives": ["交付「马鲁杰罗的人品」", "带马鲁杰罗见蒂芙尼"],
          "caution": "交付情报和安排见面的剧情不同，奖励相同。"
        }
      ],
      "reward": "15000叶、精神腰带（Mental Belt）",
      "difficulty": "中",
      "sources": [
        { "label": "实录 · 从侍者处取得情报，再回广场报告", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=131&t=28" },
        { "label": "Siliconera · 带马鲁杰罗同行的解法", "url": "https://www.siliconera.com/how-to-complete-a-forced-hand-in-octopath-traveler-2/" }
      ]
    }
  ],
  "items": [
    { "name": "驱魔之弓", "en": "Exorcising Bow", "type": "武器", "location": "timberain_castle_square", "how": "城广场西侧老兵：偷窃、购买（61750叶）、强夺，或阿格妮娅约73级恳求", "effect": "物攻+339、速度+110，攻击时小几率降低目标属性攻击" },
    { "name": "生锈的长枪", "en": "Rusty Polearm", "type": "武器", "location": "timberain_castle_square", "how": "让老兵失去意识后进入西侧塔楼，从塔内右侧进暗道，到长廊尽头开箱。", "effect": "交给荒野之地格拉维尔的波尔塔可解锁武器大师并重铸为神器长枪" },
    { "name": "英雄之斧", "en": "Hero's Axe", "type": "武器", "location": "timberain", "how": "白天向汀巴雷因过桥后东南侧士兵偷窃/购买（Game8记为法官持有）", "effect": "物攻+340、速度+102" },
    { "name": "祝福法衣", "en": "Blessed Vestments", "type": "防具", "location": "timberain", "how": "向法院前的法官偷窃（成功率低）或购买（约3万叶以内）", "effect": "属攻+74、物防+130、属防+215" },
    { "name": "活力项链", "en": "Empowering Necklace", "type": "饰品", "location": "timberain", "how": "与英雄之斧为同一NPC持有，偷窃/购买", "effect": "最大HP+1000" },
    { "name": "巨盔 / 会心项链", "en": "Great Helm / Critical Necklace", "type": "防具", "location": "timberain", "how": "夜晚强夺酒馆内士兵", "effect": "巨盔：物防/属防+59、速度+49" },
    { "name": "刺激果实L", "en": "Invigorating Nut (L)", "type": "道具", "location": "timberain", "how": "偷窃汀巴雷因入口处的男孩；韦尔格罗夫另有一颗为隐藏物品", "effect": "大幅提升最大SP" },
    { "name": "会心果实L", "en": "Critical Nut (L)", "type": "道具", "location": "timberain_castle_square", "how": "偷窃城广场右侧楼梯下的老人；支线「有罪的证明」奖励也有一颗", "effect": "大幅提升会心" },
    { "name": "恩典药草芽", "en": "Herb-of-Grace Bud", "type": "其他", "location": "timberain_castle_square", "how": "偷窃城广场的王室园丁", "effect": "据Neoseeker为药师追加职业证所需素材" },
    { "name": "破灭之刃", "en": "Cleaver of Destruction", "type": "武器", "location": "timberain_castle", "how": "汀巴雷因城内宝箱（卡丝蒂第4章期间或之后打昏守卫进城）" },
    { "name": "龙之头盔 / 魔导士长袍", "en": "Dragon's Helm / Mage's Robe", "type": "防具", "location": "timberain_castle", "how": "汀巴雷因城屋顶宝箱" },
    { "name": "禁忌之斧 / 诅咒铠甲", "en": "Forbidden Axe / Cursed Armor", "type": "武器", "location": "house_wellows_manor", "how": "韦罗兹家宅邸宝箱（危险度50）" },
    { "name": "灵巧斗篷", "en": "Nimble Mantle", "type": "防具", "location": "alrond_estate", "how": "阿尔隆德宅邸前院北行，临近宅邸正门走西支路，转北取箱", "effect": "中期非常优秀的身体防具" },
    { "name": "刺激项链", "en": "Stimulating Necklace", "type": "饰品", "location": "wellgrove", "how": "偷窃/购买舞娘公会内左侧的见习舞娘", "effect": "最大SP+80" },
    { "name": "敏捷手镯", "en": "Sprightly Bracelet", "type": "饰品", "location": "wellgrove", "how": "偷窃/购买舞娘公会台阶上的舞娘", "effect": "速度+50" },
    { "name": "铁皮玩具", "en": "Tin Toy", "type": "其他", "location": "wellgrove", "how": "帕尔提提欧第3章后，夜晚在百货商店2楼中央商人处强夺/恳求", "effect": "发明家技能「铁皮号角」素材（另需活力荔枝、神话之角）" },
    { "name": "士兵之弓", "en": "Soldier's Bow", "type": "武器", "location": "wellgrove", "how": "舞娘公会正门右侧，进门外白篱笆开宝箱", "effect": "发明家技能「加速之锤」素材之一" },
    { "name": "管家燕尾服", "en": "Butler's Tailcoat", "type": "防具", "location": "alrond_estate", "how": "支线「米沙的后续」奖励" },
    { "name": "复仇之刃", "en": "Vengeful Knife", "type": "武器", "location": "wellgrove", "how": "支线「米拉与老卫兵的后续」奖励" },
    { "name": "精神腰带", "en": "Mental Belt", "type": "饰品", "location": "timberain_castle_square", "how": "支线「被迫的婚约」奖励" },
    { "name": "高阶神官护符", "en": "High Priest's Amulet", "type": "其他", "location": "starfall_spring", "how": "从南侧通道向北再折西，击败君王后开启它身后的宝箱", "effect": "神官追加职业证用" },
    { "name": "睡眠之枪", "en": "Spear of Sleep", "type": "武器", "location": "starfall_spring", "how": "君王必定掉落" },
    { "name": "小乌鸦", "en": "Little Crow", "type": "武器", "location": "secret_forest", "how": "从秘密之森火把环路上隐藏横道，往北走到底开箱（剑）" },
    { "name": "镇静之石 / 沉默头巾", "en": "Calming Stone / Silent Bandana", "type": "饰品", "location": "mothers_garden", "how": "镇静之石在母亲花园左侧尽头宝箱；沉默头巾在通往母亲花园之路宝箱", "effect": "防恐惧，母亲战必备" },
    { "name": "坚韧之弓", "en": "Tenacious Bow", "type": "武器", "location": "cropdale", "how": "夜晚库罗普提尔中央桥上的女子：恳求/强夺" },
    { "name": "优质背心", "en": "Quality Vest", "type": "防具", "location": "cropdale", "how": "偷窃阿格妮娅的父亲加鲁德" },
    { "name": "繁荣护符", "en": "Prosperity Charm", "type": "饰品", "location": "cropdale", "how": "支线「醉酒的贵族」奖励" }
  ],
  "jobs": [
    { "name": "舞娘", "en": "Dancer", "location": "wellgrove", "how": "韦尔格罗夫北侧上坡顶端的建筑即舞娘公会，与红衣会长交谈直接获得第1张职业证。追加证：1名角色学会舞娘的神技能→第2张；2名角色学会→第3张。" },
    { "name": "神官（追加职业证素材）", "en": "Cleric (extra license)", "location": "starfall_spring", "how": "星落之泉击败君王后宝箱中的高阶神官护符，用于神官公会的追加职业证（神官公会本身位于纹之地边境）。" },
    { "name": "武器大师（神器：生锈的长枪）", "en": "Armsmaster (Rusty Polearm)", "location": "timberain_castle_square", "how": "取得生锈的长枪后带到荒野之地格拉维尔交给铁匠波尔塔，即可解锁武器大师（任意一把生锈武器均可解锁）并重铸为神器。" }
  ],
  "tips": [
    "地区连通：东库罗普提尔森道北通荒野之地克拉克里奇港停泊所；南库罗普提尔森道东通荒野之地南欧兹拉修荒道；东韦尔格罗夫森道南通日之野西赛砂原。",
    "前往星落之泉，从东库罗普提尔森道下河乘独木舟向南，在南库罗普提尔森道有灯的木码头上岸后步行进洞。15级左右即可挑战君王拿高阶神官护符。",
    "韦尔格罗夫的三个第3章推荐等级分别为光26、索洛奈31、帕尔提提欧35；帕尔提提欧第3章完成后百货商店开放，夜晚强夺/恳求可拿到大量终盘前的强力装备与发明家素材。",
    "汀巴雷因与韦尔格罗夫的夜间士兵可收买获得「偷窃技巧」，提升本镇偷窃成功率；偷窃失败会降低声望，偷窃前先存档。",
    "汀巴雷因城广场老兵的驱魔之弓是终盘顶级弓之一，61750叶可直接用帕尔提提欧购买；拿完后打昏他进入仓库取生锈的长枪。",
    "跨地区支线关联：日之野「米卡的后续」需引导库罗普提尔阿格妮娅家中的帕拉；日之野「逃跑的马」可在东韦尔格罗夫森道打昏盗马贼；纹之地「神秘的盒子」需把盒子送到韦罗兹家宅邸。",
    "完成「米沙的后续」后可招募富豪阿尔隆德，社区常用他来提升经验获取效率进行练级。",
    "北韦尔格罗夫森道的舞踏姬祭坛入口藏在路标南边短木阶旁的树洞里，阿格妮娅在队时调查神像获得EX技能。"
  ]
});
