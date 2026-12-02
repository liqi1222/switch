OT2.addDetail("hinoeuma", {
  "northern_ryu_sands": {
    "theme": "desert",
    "size": [100, 70],
    "note": "琉驿北面沙道连接卡纳尔布莱恩大桥的陆口和水口。由琉驿北行过存档点，在桥南码头下水。向东可到混乱粉末瓶岸边或出地图；向西从桥下到对岸，靠岸走短路取骨枪。过桥后陆路向北通南欧兹拉修荒道，另可在东北绿洲乘独木舟，登上对岸取扩散血清。",
    "zones": [
      {"kind": "cliff", "poly": [[20, 0], [32, 0], [30, 12], [24, 18], [0, 20], [0, 8]]},
      {"kind": "water", "poly": [[0, 32], [30, 31], [50, 34], [75, 35], [100, 36], [100, 46], [75, 46], [50, 42], [30, 40], [0, 40]]},
      {"kind": "water", "poly": [[47, 1], [72, 1], [75, 8], [68, 15], [56, 17], [46, 12]], "label": "瀑布绿洲"},
      {"kind": "sand", "circle": [84, 41, 5]},
      {"kind": "cliff", "poly": [[0, 52], [20, 50], [36, 58], [40, 70], [0, 70]]},
      {"kind": "rock", "rect": [62, 6, 12, 8]}
    ],
    "paths": [
      {"kind": "main", "pts": [[94, 66], [84, 60], [72, 54], [60, 50], [54, 46], [50, 44]]},
      {"kind": "bridge", "pts": [[50, 44], [50, 32]], "label": "大桥"},
      {"kind": "main", "pts": [[50, 32], [50, 24], [62, 22], [78, 24], [90, 27]]},
      {"kind": "main", "pts": [[78, 24], [84, 14], [88, 3]], "label": "东北上坡"},
      {"kind": "minor", "pts": [[62, 22], [59, 19], [56, 17]], "label": "过桥后往东北瀑布绿洲的码头"},
      {"kind": "minor", "pts": [[62, 22], [66, 18]], "label": "桥北偏东的篝火"},
      {"kind": "minor", "pts": [[60, 50], [66, 45]], "label": "存档点旁码头"},
      {"kind": "boat", "pts": [[66, 45], [76, 42], [81, 43]], "label": "独木舟向东到小岛"},
      {"kind": "boat", "pts": [[66, 45], [56, 40], [50, 38], [30, 36], [6, 35], [7, 33]], "label": "独木舟从桥下一直往西", "route": {"to": "骸骨长枪宝箱", "steps": ["从南北向小桥边下水，往西穿过桥下。", "在水道尽头北岸带灯的木码头下船，上岸走到岩壁下开箱。"], "sources": [{"label": "水子哥 · P7 桥下向西与靠岸取箱 5:16–5:35", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=316"}], "from": "桥边码头"}},
      {"kind": "boat", "pts": [[56, 17], [57, 10], [62, 3], [63, 3]], "label": "在绿洲另乘独木舟到瀑布对岸", "route": {"from": "瀑布绿洲近岸码头", "to": "绿洲对岸的扩散剂宝箱", "steps": ["过桥后沿陆路前往东北的瀑布绿洲。", "在绿洲岸边另乘独木舟，渡到对岸上岸，在瀑布旁的岩台开箱。"], "sources": [{"label": "水子哥 · P7 绿洲码头、瀑布与扩散剂 4:55–5:12", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=295"}]}},
      {"kind": "main", "pts": [[60, 50], [76, 50], [89, 50], [98, 50]], "label": "卡纳尔布莱恩大桥陆路出口", "smooth": false},
      {"kind": "boat", "pts": [[76, 42], [90, 41], [97, 41]], "label": "卡纳尔布莱恩大桥水路出口", "smooth": false},
      {"kind": "minor", "pts": [[81, 43], [84, 41]], "label": "东侧靠岸取混乱粉末瓶", "smooth": false},
      {"kind": "minor", "pts": [[7, 33], [7, 29], [6, 29]], "label": "西侧靠岸取骨枪", "smooth": false},
      {"kind": "minor", "pts": [[63, 3], [64, 1]], "label": "绿洲对岸上岸取扩散血清", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [94, 66], "to": "ryu", "label": "往琉驿", "lp": "l"},
      {"kind": "exit", "at": [98, 50], "to": "harborlands/canalbrine_bridge", "label": "往卡纳尔布莱恩大桥（陆路）", "lp": "l"},
      {"kind": "exit", "at": [88, 3], "to": "wildlands/south_oresrush_wilds", "label": "往南欧兹拉修荒道", "lp": "l"},
      {"kind": "npc", "at": [86, 58], "label": "冒险者 艾尔", "npc": [0], "lp": "l", "note": "仅光为初始角色时出现，支线「旅人的行囊」"},
      {"kind": "save", "at": [60, 50], "label": "存档点", "lp": "b"},
      {"kind": "ship", "at": [66, 45], "label": "独木舟码头", "lp": "r"},
      {"kind": "chest", "at": [84, 41], "tr": [0], "lp": "l", "note": "从桥边码头向东乘船，在小岛靠岸再取箱"},
      {"kind": "chest", "at": [6, 29], "tr": [1], "lp": "r", "note": "水域最西端北岸"},
      {"kind": "chest", "at": [64, 1], "tr": [2], "lp": "r", "note": "瀑布绿洲对岸；从绿洲边另乘独木舟"},
      {"kind": "camp", "at": [66, 18], "label": "盗贼的篝火（夜）", "lp": "r", "note": "夜间盗贼出现在此，夺回艾尔的行囊"},
      {"kind": "ship", "at": [56, 17], "label": "瀑布绿洲码头", "lp": "l"},
      {"kind": "exit", "at": [97, 41], "label": "往卡纳尔布莱恩大桥（水路）", "to": "harborlands/canalbrine_bridge", "dir": "东", "lp": "l"},
      {"kind": "ship", "at": [81, 43], "label": "东侧靠岸点", "lp": "b"},
      {"kind": "ship", "at": [7, 33], "label": "桥西靠岸点", "lp": "b"},
      {"kind": "ship", "at": [63, 3], "label": "绿洲对岸", "lp": "b"}
    ],
    "crossings": [
      {"at": [50, 38], "labelAt": [43, 47], "over": 1, "under": 8, "note": "大桥桥面与桥下独木舟路线分层，不在此换乘。"}
    ],
    "sources": [
      {"label": "水子哥 · P7 瀑布绿洲、桥下水路与西岸宝箱 4:46–5:36", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=286"},
      {"label": "Shy夏夏 · 三个宝箱简中名与实景", "url": "https://www.gamersky.com/handbook/202302/1570550_33.shtml"},
      {"label": "桀呐 · 北沙粒大道", "url": "https://www.bilibili.com/opus/788598902476505095"}
    ]
  },
  "ryu": {
    "theme": "village",
    "size": [100, 70],
    "note": "从西北口进入沿营地道走向篝火，酒馆在篝火西面，旅店在酒馆北边，武器店与道具店在东边。向旅行商人问到情报后，在北岸码头旁找稀奇的石头。从北岸乘船经过池塘里的少年，到南岸码头上岸后沿石阶登上赏月山丘，也可在坡顶找到少年告知的坚果。",
    "zones": [
      {"kind": "cliff", "poly": [[22, 0], [100, 0], [100, 8], [70, 10], [44, 9], [26, 6]]},
      {"kind": "building", "rect": [20, 22, 9, 7]},
      {"kind": "building", "rect": [22, 8, 10, 6]},
      {"kind": "building", "rect": [62, 27, 9, 6]},
      {"kind": "building", "rect": [73, 27, 9, 6]},
      {"kind": "house", "rect": [86, 22, 9, 6], "label": "马车"},
      {"kind": "house", "rect": [4, 30, 10, 7], "label": "长老帐篷"},
      {"kind": "plaza", "circle": [50, 34, 6]},
      {"kind": "water", "poly": [[38, 50], [47, 49], [56, 50], [56, 58], [53, 63], [46, 65], [39, 64], [38, 58]], "label": "南侧池塘"},
      {"kind": "cliff", "poly": [[53, 65], [57, 56], [74, 52], [83, 56], [84, 70], [53, 70]], "label": "南岸山坡"}
    ],
    "paths": [
      {"kind": "main", "pts": [[3, 5], [16, 16], [30, 26], [44, 32], [50, 34], [58, 36], [68, 37], [70, 38], [80, 38], [88, 36]]},
      {"kind": "minor", "pts": [[30, 26], [30, 29], [25, 30]], "label": "往酒馆"},
      {"kind": "minor", "pts": [[50, 46], [44, 46], [43, 48]], "label": "北岸码头旁的稀奇的石头"},
      {"kind": "minor", "pts": [[30, 26], [31, 21], [28, 15]], "label": "酒馆北侧往旅店"},
      {"kind": "minor", "pts": [[30, 26], [22, 34], [15, 38]], "label": "营地西侧"},
      {"kind": "minor", "pts": [[80, 38], [81, 33]], "label": "摊位和马车之间的阔剑"},
      {"kind": "minor", "pts": [[88, 36], [88, 31]], "label": "帐篷东侧马车旁"},
      {"kind": "minor", "pts": [[58, 36], [62, 42]]},
      {"kind": "minor", "pts": [[50, 34], [44, 38]]},
      {"kind": "minor", "pts": [[50, 34], [54, 40]]},
      {"kind": "minor", "pts": [[70, 38], [74, 45]]},
      {"kind": "minor", "pts": [[80, 38], [84, 44]]},
      {"kind": "minor", "pts": [[50, 34], [50, 46], [50, 50]], "label": "从篝火南下到池塘码头"},
      {"kind": "minor", "pts": [[67, 58], [72, 57], [74, 58]], "label": "山丘顶靠岩壁的坚果"},
      {"kind": "boat", "pts": [[50, 50], [48, 55], [44, 58], [45, 62], [46, 65]], "label": "乘舟到南岸码头", "route": {"from": "琉驿南池塘的北岸码头", "to": "赏月山丘下的南岸码头", "steps": ["从篝火南下到池塘，乘独木舟向南。", "靠上最近的南岸码头，沿绕坡的石阶上赏月山丘。"], "mode": "乘独木舟", "sources": [{"label": "水子哥 · 乘舟、靠岸与登坡 6:53–7:03", "url": "https://www.bilibili.com/video/BV11c411e7TG/?t=413"}]}},
      {"kind": "stairs", "pts": [[46, 65], [54, 67], [65, 67], [68, 64], [60, 62], [67, 58]], "label": "码头上岸后沿石阶登赏月山丘"},
      {"kind": "minor", "pts": [[88, 36], [93, 36], [96, 34]], "label": "马车以东的树下"},
      {"kind": "minor", "pts": [[28, 15], [23, 16], [18, 16]], "label": "旅店西侧的荔枝"}
    ],
    "pois": [
      {"kind": "exit", "at": [3, 5], "to": "northern_ryu_sands", "label": "往北琉砂道（西北口）", "lp": "r"},
      {"kind": "tavern", "at": [25, 30], "label": "酒馆", "lp": "b"},
      {"kind": "hidden", "at": [43, 48], "tr": [1], "lp": "l", "note": "打听旅行商人的情报后出现在北岸码头旁的灯柱边"},
      {"kind": "inn", "at": [28, 15], "label": "旅店", "lp": "r"},
      {"kind": "npc", "at": [15, 38], "label": "长老", "npc": [0], "lp": "b"},
      {"kind": "landmark", "at": [50, 34], "label": "篝火", "lp": "r"},
      {"kind": "npc", "at": [50, 28], "label": "尤米（篝火旁）", "npc": [7], "lp": "l"},
      {"kind": "npc", "at": [44, 38], "label": "佣兵（篝火左）", "npc": [4], "lp": "l"},
      {"kind": "npc", "at": [54, 40], "label": "佣兵（篝火右）", "npc": [5], "lp": "b"},
      {"kind": "weapon", "at": [68, 37], "label": "武器店", "lp": "b"},
      {"kind": "item", "at": [80, 38], "label": "道具店", "lp": "t"},
      {"kind": "hidden", "at": [81, 33], "tr": [3], "lp": "l", "note": "向佣兵打听后出现在营地东北角、摊位和马车之间"},
      {"kind": "peddler", "at": [62, 42], "label": "行商（夜）", "npc": [6], "lp": "b"},
      {"kind": "npc", "at": [74, 45], "label": "女性商人", "npc": [2], "lp": "b"},
      {"kind": "npc", "at": [84, 44], "label": "男性商人（骆驼旁）", "npc": [1], "lp": "b"},
      {"kind": "chest", "at": [88, 31], "tr": [0], "lp": "t"},
      {"kind": "ship", "at": [50, 50], "label": "独木舟码头", "lp": "l"},
      {"kind": "npc", "at": [44, 58], "label": "池塘里的男孩", "npc": [3], "lp": "l"},
      {"kind": "hidden", "at": [74, 58], "tr": [2], "lp": "r", "note": "乘船向池塘里的少年打听后，到最近的南岸码头上岸，登顶沿岩壁拾取"},
      {"kind": "ship", "at": [46, 65], "label": "南岸码头", "lp": "l"},
      {"kind": "landmark", "at": [67, 58], "label": "赏月山丘", "lp": "t"},
      {"kind": "hidden", "at": [96, 34], "tr": [4], "lp": "t", "note": "向女性商人打听后出现在马车以东的树下"},
      {"kind": "hidden", "at": [18, 16], "tr": [5], "lp": "t", "note": "向男性商人打听后出现在西北侧旅店的左手边"}
    ],
    "sources": [
      {"label": "水子哥 · P7 驿站载入地名与入口 5:43", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=343"},
      {"label": "水子哥 · 篝火、南池塘与赏月山丘 6:53–7:03", "url": "https://www.bilibili.com/video/BV11c411e7TG/?t=413"},
      {"label": "Shy夏夏 · 驿站五处隐藏道具及马车旁宝箱", "url": "https://www.gamersky.com/handbook/202302/1570590_8.shtml"}
    ]
  },
  "sai": {
    "theme": "city",
    "size": [100, 70],
    "note": "南口进城后，沿下层横街往西可到医疗帐篷下方，继续往西进砂流之道；去帐篷则沿木栏之间的石阶上平台，进大白帐篷正面左侧的门。往北沿井旁石板路登阶可到剑士公会。横街东端通东区，从酒馆一带沿崖边向右上石阶可到马苏德家，宝箱在房子左边。马苏德之女夜间站在井边。",
    "zones": [
      {"kind": "building", "rect": [38, 1, 24, 8], "label": "道场（剑士公会）"},
      {"kind": "building", "rect": [4, 8, 20, 9], "label": "医疗帐篷"},
      {"kind": "building", "rect": [33, 48, 10, 7], "label": "武器店"},
      {"kind": "building", "rect": [60, 52, 12, 7], "label": "旅店"},
      {"kind": "building", "rect": [61, 36, 11, 8], "label": "酒馆"},
      {"kind": "house", "rect": [78, 18, 12, 9], "label": "马苏德家"},
      {"kind": "house", "rect": [36, 25, 9, 6], "label": "井边房屋"},
      {"kind": "plaza", "circle": [43, 35, 3], "label": "井", "labelAt": [43, 38]},
      {"kind": "wall", "rect": [36, 59, 12, 2]},
      {"kind": "house", "rect": [82, 52, 10, 6]},
      {"kind": "house", "rect": [66, 10, 10, 7]},
      {"kind": "sand", "rect": [2, 54, 30, 14]}
    ],
    "paths": [
      {"kind": "main", "pts": [[50, 68], [50, 62], [50, 56], [50, 49], [54, 42], [52, 35], [48, 29], [47, 22], [47, 16]], "smooth": false, "label": "南口沿街北上，经井边到道场石阶"},
      {"kind": "main", "pts": [[50, 49], [67, 49], [80, 49], [98, 49]], "smooth": false, "label": "通往东区的道路"},
      {"kind": "hidden", "pts": [[50, 62], [42, 62], [34, 63], [26, 63]], "label": "钻过南口左边路障，沿低处砂地向西取箱", "smooth": false, "route": {"from": "南口城门内", "to": "醒神李子（大）宝箱", "steps": ["进城后从左边拒马的缝隙下到低处砂地。", "向西走到倒木和岩壁前，开砂地里的宝箱。"], "sources": [{"label": "幻幻OvO实机 · P45 6:39–6:55（路障缝与低处宝箱）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=45&t=399"}, {"label": "ArrPeeGeeZ · 塞伊宝箱", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_25.html"}]}},
      {"kind": "minor", "pts": [[50, 56], [58, 56]]},
      {"kind": "minor", "pts": [[50, 62], [56, 64]]},
      {"kind": "minor", "pts": [[67, 49], [66, 46]]},
      {"kind": "minor", "pts": [[67, 49], [65, 44]], "label": "横街上酒馆前短阶"},
      {"kind": "stairs", "pts": [[72, 44], [78, 42], [91, 37], [91, 29], [83, 28]], "label": "酒馆右侧沿崖边石阶上马苏德家", "smooth": false, "route": {"from": "酒馆前", "to": "马苏德家", "steps": ["从酒馆前的石灯笼沿崖边向右走，沿弯折的石阶上到高台。", "到台顶再向左走到带商人标记的房门。风精灵石（大）的宝箱在房屋左边。"], "sources": [{"label": "幻幻OvO实机 · P47 14:25–14:34、17:11–17:23（沿崖上阶、门口和宝箱）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=47&t=865"}]}},
      {"kind": "minor", "pts": [[50, 56], [43, 56], [39, 55]], "label": "往入口旁的武器店", "smooth": false},
      {"kind": "minor", "pts": [[52, 35], [46, 35], [40, 35], [40, 31]], "label": "井旁石板路到房屋"},
      {"kind": "main", "pts": [[2, 49], [17, 49], [34, 49], [46, 49], [50, 49]], "label": "横街西口往砂流之道", "smooth": false},
      {"kind": "stairs", "pts": [[17, 49], [17, 38], [17, 27]], "label": "从横街登木栏间的石阶", "route": {"to": "医疗帐篷", "steps": ["由赛之街西侧横街转向北，在石灯笼旁登木栏间的石阶。", "上平台后沿大白帐篷正面走，从朝外一面左侧的门进帐篷。", "去砂流之道时，沿原石阶回下层横街，再从西口出城。"], "sources": [{"label": "幻幻OvO实机 · P46 13:04–13:24（上阶与帐门）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=46&t=784"}, {"label": "幻幻OvO实机 · P46 21:18–21:36（帐篷下方的西出口）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=46&t=1278"}], "from": "赛之街西侧横街"}, "smooth": false},
      {"kind": "minor", "pts": [[17, 27], [22, 23], [14, 17]], "label": "帐前平台到大帐篷左侧门", "smooth": false},
      {"kind": "minor", "pts": [[47, 9], [41, 9], [36, 9], [36, 6]], "label": "道场平台左侧木箱旁", "smooth": false},
      {"kind": "main", "pts": [[17, 38], [29, 37], [40, 35], [46, 35], [52, 35]], "label": "西侧横路与井旁石板路相接", "smooth": false},
      {"kind": "minor", "pts": [[83, 28], [76, 28], [73, 29]], "label": "沿高台往马苏德家左边取箱", "smooth": false},
      {"kind": "stairs", "pts": [[47, 16], [47, 9]], "label": "登石阶到剑士公会大门"},
      {"kind": "minor", "pts": [[65, 44], [72, 44]], "label": "沿酒馆前石灯笼走到崖边阶脚"}
    ],
    "pois": [
      {"kind": "exit", "at": [50, 68], "to": "southern_sai_sands", "label": "南口（往南赛砂道）", "lp": "r"},
      {"kind": "exit", "at": [98, 49], "to": "sai_east", "label": "往东区", "lp": "t"},
      {"kind": "exit", "at": [2, 49], "to": "sandflow_pass", "label": "往砂流之道", "lp": "b"},
      {"kind": "npc", "at": [56, 64], "label": "入口处的居民", "npc": [0], "lp": "r"},
      {"kind": "chest", "at": [26, 63], "tr": [0], "lp": "t", "note": "从南口左边拒马缝穿出，沿较低的砂地向西走到倒木旁。"},
      {"kind": "inn", "at": [58, 56], "label": "旅店", "lp": "b"},
      {"kind": "tavern", "at": [65, 44], "label": "酒馆", "lp": "t"},
      {"kind": "npc", "at": [66, 46], "label": "酒馆前的商人", "npc": [7], "lp": "b"},
      {"kind": "hidden", "at": [88, 38], "tr": [2], "lp": "l", "note": "打听通往东区路上的士兵后，在马苏德家的上坡路出现。"},
      {"kind": "chest", "at": [73, 29], "tr": [1], "lp": "l", "note": "从酒馆旁沿崖边石阶上高台，在马苏德家左边取箱。"},
      {"kind": "weapon", "at": [39, 55], "label": "武器店", "lp": "l"},
      {"kind": "npc", "at": [80, 49], "label": "道路上两名士兵（夜）", "npc": [6], "lp": "b"},
      {"kind": "house", "at": [40, 31], "label": "井边房屋", "lp": "t", "note": "屋内居民可打听到道场旁的隐藏强力斧。"},
      {"kind": "npc", "at": [22, 23], "label": "医疗帐篷前的士兵", "npc": [1], "lp": "r"},
      {"kind": "npc", "at": [15, 27], "label": "年轻战士", "npc": [2], "lp": "l"},
      {"kind": "npc", "at": [14, 17], "label": "医师 Mao（帐内）", "npc": [9], "lp": "r"},
      {"kind": "guild", "at": [47, 9], "label": "剑士公会（师范）", "npc": [4, 5], "lp": "l"},
      {"kind": "npc", "at": [51, 11], "label": "道场前的弟子", "npc": [3], "lp": "r"},
      {"kind": "hidden", "at": [36, 6], "tr": [3], "lp": "b", "note": "打听井边房屋内的居民后，登道场台阶，在门左侧堆叠的木箱旁取强力斧。"},
      {"kind": "npc", "at": [83, 28], "label": "马苏德", "npc": [8], "lp": "b", "note": "在崖边石阶顶向左找带商人标记的房门。支线中先带女儿来，再在夜晚雇佣马苏德本人。"},
      {"kind": "npc", "at": [39, 35], "label": "马苏德之女（井边）", "lp": "b", "note": "她站在井的左侧。支线中夜晚用帕尔提提欧花1000叶雇佣，沿酒馆右侧石阶带她去见马苏德。"},
      {"kind": "save", "at": [46, 49], "label": "横街存档点", "lp": "b"}
    ],
    "sources": [
      {"label": "桀呐 · 塞伊", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 塞伊", "url": "https://game8.jp/octopathtraveler2/515339"},
      {"label": "ArrPeeGeeZ · 塞伊和东区宝箱", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_25.html"},
      {"label": "幻幻OvO实机 · P45 9:45–9:53（井边房屋到道场台阶）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=45&t=585"},
      {"label": "幻幻OvO实机 · P47 13:33–14:07（井边女儿及雇佣）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=47&t=813"}
    ]
  },
  "sai_east": {
    "theme": "town",
    "size": [100, 70],
    "note": "西口接赛之街主区。沿街走到遮阳摊，再登摊左侧石阶到雕像广场。孤儿院面向广场，门右的直梯通屋顶，孤儿院和道具店之间的小巷通有人看守的屋子。道具店右侧的木阶上到木匠平台，广场最东侧的宽石阶通龙望之丘。",
    "zones": [
      {"kind": "building", "rect": [31, 24, 15, 11], "label": "孤儿院"},
      {"kind": "plaza", "circle": [44, 40, 7]},
      {"kind": "building", "rect": [55, 24, 12, 8], "label": "道具店"},
      {"kind": "house", "rect": [45, 16, 10, 7], "label": "窄巷里的屋子"},
      {"kind": "building", "rect": [70, 8, 20, 14], "label": "破损建筑（可修复）"},
      {"kind": "house", "rect": [42, 47, 10, 7], "label": "遮阳摊"},
      {"kind": "house", "rect": [68, 47, 10, 7]},
      {"kind": "house", "rect": [80, 44, 9, 6]},
      {"kind": "cliff", "poly": [[86, 0], [100, 0], [100, 20], [92, 24], [84, 12]]}
    ],
    "paths": [
      {"kind": "main", "pts": [[2, 57], [13, 57], [25, 57], [34, 55], [39, 51]], "label": "沿下层街道到遮阳摊前", "smooth": false},
      {"kind": "stairs", "pts": [[80, 39], [90, 34], [98, 27]], "label": "广场东侧宽石阶往龙望之丘", "smooth": false, "route": {"from": "东区雕像广场", "to": "龙望之丘", "steps": ["沿广场向右，经过道具店前的石栏，从广场最东侧的宽石阶上行。"], "sources": [{"label": "幻幻OvO实机 · P72 40:36–40:42（广场东侧宽石阶）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=72&t=2436"}]}},
      {"kind": "minor", "pts": [[39, 44], [36, 41], [38, 35]], "label": "从广场走孤儿院正门", "smooth": false},
      {"kind": "minor", "pts": [[13, 57], [8, 59]], "smooth": false},
      {"kind": "ladder", "pts": [[45, 37], [45, 30]], "label": "孤儿院正门右边的直梯", "smooth": false},
      {"kind": "minor", "pts": [[49, 39], [49, 30], [49, 26], [49, 19]], "label": "从孤儿院和道具店之间进入窄巷", "smooth": false, "route": {"from": "雕像广场", "to": "看守身后的两只宝箱", "steps": ["往北进入孤儿院右墙和道具店左侧之间的窄巷。", "用地图指令让门前看守昏倒后进小屋。屋内有两只宝箱和舞娘日记。"], "sources": [{"label": "幻幻OvO实机 · P45 46:00–46:15、47:37–47:48（窄巷入口、箱与日记）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=45&t=2760"}]}},
      {"kind": "stairs", "pts": [[73, 39], [73, 32], [77, 28], [80, 20]], "label": "道具店右侧木阶上到木匠平台", "smooth": false},
      {"kind": "stairs", "pts": [[80, 20], [73, 20], [67, 23], [61, 22]], "label": "从师傅左侧下短木阶取战斧", "smooth": false},
      {"kind": "ladder", "pts": [[80, 20], [89, 20], [89, 10], [83, 10]], "label": "师傅右侧梯子", "route": {"to": "梯顶宝箱", "steps": ["把古代设计图交给东区北部的木匠师傅。", "从师傅右侧的梯子向上取精制之剑；左侧下阶另有战斧。"], "sources": [{"label": "ArrPeeGeeZ · 梯顶宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_29.html"}], "from": "修复后的建筑"}, "smooth": false},
      {"kind": "minor", "pts": [[83, 10], [78, 9]], "label": "修好后的屋顶短路", "smooth": false},
      {"kind": "stairs", "pts": [[60, 39], [62, 36], [62, 32]], "label": "登石阶到道具店门前", "smooth": false},
      {"kind": "minor", "pts": [[73, 39], [74, 45]], "smooth": false},
      {"kind": "minor", "pts": [[49, 39], [45, 37]], "smooth": false},
      {"kind": "minor", "pts": [[45, 30], [41, 28], [34, 26]], "label": "过孤儿院屋顶到后侧宝箱", "smooth": false},
      {"kind": "stairs", "pts": [[39, 51], [39, 44]], "label": "遮阳摊左侧石阶", "smooth": false},
      {"kind": "main", "pts": [[39, 44], [49, 39], [60, 39], [73, 39], [80, 39]], "label": "横穿雕像广场", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [2, 57], "to": "sai", "label": "往赛之街", "lp": "t"},
      {"kind": "exit", "at": [98, 27], "to": "dragonridge", "label": "往龙望之丘", "lp": "l"},
      {"kind": "npc", "at": [8, 59], "label": "东区入口的两人", "npc": [0], "lp": "b"},
      {"kind": "npc", "at": [38, 35], "label": "普拉特夫妇（孤儿院内）", "npc": [6], "lp": "l", "note": "阿格妮娅第4章完成后在孤儿院内"},
      {"kind": "chest", "at": [34, 26], "tr": [0], "lp": "l", "note": "从孤儿院正门右边的直梯爬上去，再往屋顶后侧取复苏草。"},
      {"kind": "npc", "at": [25, 57], "label": "木匠（街道中段）", "npc": [1], "lp": "t"},
      {"kind": "landmark", "at": [49, 39], "label": "库阿妮雕像", "lp": "r"},
      {"kind": "npc", "at": [45, 37], "label": "广场上的孩子们", "npc": [3], "lp": "l"},
      {"kind": "item", "at": [62, 32], "label": "道具店", "lp": "r"},
      {"kind": "npc", "at": [65, 34], "label": "道具店门口的木匠", "npc": [2], "lp": "r"},
      {"kind": "npc", "at": [74, 45], "label": "摊位旁的女性居民（夜）", "npc": [5], "lp": "b"},
      {"kind": "danger", "at": [49, 26], "label": "窄巷守门人", "lp": "b", "note": "用偷袭、挑衅、挑战等让他昏倒后进屋。"},
      {"kind": "chest", "at": [49, 19], "tr": [1], "label": "破旧的裙子、鞋子", "lp": "t", "note": "屋内有两只宝箱和一本舞娘日记。"},
      {"kind": "npc", "at": [80, 20], "label": "木匠师傅", "npc": [4], "lp": "b", "note": "支线「亡国的设计图」委托人"},
      {"kind": "chest", "at": [61, 22], "tr": [2], "lp": "t", "note": "完成「亡国的设计图」后，从木匠师傅左侧下短木阶，到有木栏的平台取战斧。"},
      {"kind": "chest", "at": [83, 10], "tr": [3], "lp": "r", "note": "完成「亡国的设计图」后爬梯子上去"},
      {"kind": "hidden", "at": [78, 9], "tr": [4], "lp": "t", "note": "夜间打听东区入口的居民后，出现在修好的建筑顶上"}
    ],
    "sources": [
      {"label": "桀呐 · 塞伊东区", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 塞伊东区", "url": "https://game8.jp/octopathtraveler2/515339"},
      {"label": "幻幻OvO实机 · P72 2:42–3:20、40:17–40:42（入东区、上广场与往龙望之丘）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=72&t=162"},
      {"label": "幻幻OvO实机 · P45 34:13–34:39、45:30–45:52（修复后右梯与左下短阶）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=45&t=2053"},
      {"label": "ArrPeeGeeZ · 塞伊和东区宝箱", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_25.html"}
    ]
  },
  "dragonridge": {
    "theme": "desert",
    "size": [100, 70],
    "note": "从赛之街东区进丘，沿几段短石阶向东到崖顶。东侧转南，在岩壁后绕上棕榈旁的高台可取底力荔枝。回主路下弧形石阶，转西前到右侧崖边取醒神李子篮。再向西上阶到存档点，右侧钻过岩壁下的低道取暴风护符，往左上阶到穹顶凉亭见贝萝妮卡。入口第一组弧形石阶处，两盏石灯之间有缺口，沿岩壁小坡下去并向左绕到崖台下，可取风之低语。",
    "zones": [
      {"kind": "cliff", "poly": [[37, 31], [71, 31], [81, 32], [77, 40], [69, 54], [53, 56], [40, 54], [33, 39]], "label": "中央断崖"},
      {"kind": "sand", "rect": [11, 30, 17, 15]}
    ],
    "paths": [
      {"kind": "main", "pts": [[2, 17], [19, 17], [32, 17]], "smooth": false, "label": "从塞伊东区沿崖顶向东"},
      {"kind": "stairs", "pts": [[32, 17], [37, 26], [43, 29]], "label": "入口东行上台阶", "smooth": false},
      {"kind": "hidden", "pts": [[43, 29], [42, 25], [38, 23], [30, 24]], "label": "从两盏石灯之间下坡，向左绕到崖台下", "route": {"from": "入口第一组弧形石阶", "to": "崖台下的风之低语宝箱", "steps": ["从赛之街东区进入后向东，到第一组弧形石阶。", "从最先经过的两盏石灯之间贴岩壁下隐蔽小坡，再向左绕到崖台下的红箱。", "开箱后沿原路回到石阶，继续向东。"], "sources": [{"label": "水子哥的综合游戏室 · 舞娘第4章 25:50–26:04", "url": "https://www.bilibili.com/video/BV1aa4y187zX/?t=1550"}]}, "smooth": false},
      {"kind": "main", "pts": [[43, 29], [52, 29], [72, 29], [83, 29], [83, 42]], "label": "沿崖顶向东到南转的岔路", "smooth": false},
      {"kind": "hidden", "pts": [[83, 42], [94, 42], [94, 35], [89, 35]], "label": "绕岩壁背后往上，抵达棕榈旁高台", "smooth": false},
      {"kind": "main", "pts": [[71, 57], [55, 57], [37, 57]], "label": "沿下段道路向西走", "smooth": false},
      {"kind": "minor", "pts": [[71, 57], [80, 57]], "label": "从弧形石阶脚下向右到崖边", "smooth": false},
      {"kind": "hidden", "pts": [[32, 42], [39, 42], [48, 46]], "label": "沿存档点右侧、岩壁下的隐路取暴风护符", "smooth": false},
      {"kind": "main", "pts": [[32, 42], [17, 42]], "label": "从存档点向左走到凉亭下方", "smooth": false},
      {"kind": "stairs", "pts": [[83, 42], [78, 42], [71, 57]], "label": "回主路连续走下几段弧形石阶", "smooth": false},
      {"kind": "stairs", "pts": [[37, 57], [32, 46], [32, 42]], "label": "从下段上阶到存档点", "smooth": false},
      {"kind": "stairs", "pts": [[17, 42], [17, 32]], "label": "上凉亭前的台阶去见贝萝妮卡", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [2, 17], "to": "sai_east", "label": "往赛之街东区", "lp": "b"},
      {"kind": "landmark", "at": [37, 27], "label": "第一盏石灯", "lp": "t"},
      {"kind": "landmark", "at": [49, 27], "label": "第二盏石灯", "lp": "t"},
      {"kind": "chest_red", "at": [30, 24], "tr": [0], "lp": "l", "note": "从第一组弧形石阶的两盏石灯之间下坡，向左绕到崖台下。"},
      {"kind": "danger", "at": [71, 29], "label": "沙漠虫・杀手虫出没", "lp": "b"},
      {"kind": "chest", "at": [89, 35], "tr": [1], "lp": "l", "note": "主路南转处靠右，绕岩壁背后上到棕榈旁的高台。"},
      {"kind": "chest", "at": [80, 57], "tr": [2], "lp": "t", "note": "沿弧形石阶下到下段，转向西以前向右走到崖边。"},
      {"kind": "save", "at": [32, 42], "label": "Boss 前存档点", "lp": "t"},
      {"kind": "chest", "at": [48, 46], "tr": [3], "lp": "r", "note": "从存档点右侧钻过岩壁下的低道。"},
      {"kind": "boss", "at": [17, 32], "label": "贝萝妮卡", "lp": "t", "note": "上台阶到有蓝色穹顶的凉亭。"}
    ],
    "sources": [
      {"label": "水子哥的综合游戏室 · 舞娘第4章 25:50–26:04", "url": "https://www.bilibili.com/video/BV1aa4y187zX/?t=1550"},
      {"label": "幻幻OvO · P72 实录 40:39–40:45、42:08–42:16", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=72&t=2439"},
      {"label": "幻幻OvO · P72 实录 44:20–44:30、45:36–45:42、46:34–46:45", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=72&t=2660"},
      {"label": "幻幻OvO · P72 实录 47:52–47:57、48:38–48:42", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=72&t=2872"},
      {"label": "桀呐 · 龙望之丘", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 龙望之丘", "url": "https://game8.jp/octopathtraveler2/515335"}
    ]
  }
});

OT2.addDetail("hinoeuma", {
  "sandflow_pass": {
    "theme": "desert",
    "size": [100, 70],
    "note": "从赛之街西口进来，入口边的红瓦屋有士兵守门，屋内三箱沿后墙和左墙摆放。向西经存档点到木栏石门，荔枝箱在门前平台西端。穿门上阶，沿弧阶右侧穿过岩隙取手镯。救起伤兵后向西下弧阶，绕到大岩柱后面的高台取强化血清，再回低处主路向北前往野营地遗迹。",
    "zones": [
      {"kind": "building", "rect": [72, 23, 23, 17], "label": "守卫的红瓦屋", "labelAt": [89, 25]},
      {"kind": "rock", "poly": [[49, 23], [57, 23], [59, 29], [55, 33], [48, 31]], "label": "弧阶右侧岩石"},
      {"kind": "rock", "poly": [[10, 28], [16, 23], [22, 26], [24, 32], [20, 37], [13, 36]], "label": "大岩柱"},
      {"kind": "sand", "poly": [[52, 58], [80, 58], [86, 66], [56, 68]], "label": "流沙"},
      {"kind": "sand", "poly": [[28, 30], [36, 30], [36, 40], [26, 42]]},
      {"kind": "cliff", "poly": [[34, 0], [100, 0], [100, 20], [76, 24], [60, 18], [46, 16], [34, 10]]},
      {"kind": "cliff", "poly": [[0, 0], [18, 0], [16, 14], [6, 20], [0, 20]]}
    ],
    "paths": [
      {"kind": "main", "pts": [[98, 50], [89, 50], [76, 52], [63, 51], [51, 51], [40, 50], [40, 46]], "smooth": false},
      {"kind": "minor", "pts": [[89, 50], [86, 44], [87, 39], [87, 35]], "label": "由红瓦屋正门进入", "route": {"from": "赛之街一侧入口", "to": "红瓦屋的三个红金箱", "steps": ["到入口边北侧的红瓦屋，先让挡门士兵离开。", "进屋后上右侧木地板，先开后墙右箱取石英之刃。再向左开长桌后面的箱子取钢铁骑枪，最后开左前角的箱子取骸骨锁子甲。"], "sources": [{"label": "幻幻OvO · P46 绕开守门士兵及屋内三箱 25:58–26:23", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=46&t=1558"}]}, "smooth": false},
      {"kind": "minor", "pts": [[76, 35], [81, 35], [87, 35], [90, 35], [90, 30]], "label": "屋内木地板通后墙右箱与左前箱", "smooth": false},
      {"kind": "minor", "pts": [[81, 35], [81, 29]], "label": "贴后墙到长桌旁的箱子", "smooth": false},
      {"kind": "minor", "pts": [[40, 50], [34, 50], [30, 49]], "label": "木栏石门前往西取荔枝", "route": {"from": "木栏石门前平台", "to": "底力荔枝宝箱", "steps": ["经存档点向西，走到北侧木栏石门。", "上阶前沿平台继续向左，在树和岩壁之间取箱。"], "sources": [{"label": "123注销 · P25 门前平台开荔枝箱 10:32–10:43", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=25&t=632"}]}, "smooth": false},
      {"kind": "stairs", "pts": [[40, 46], [40, 42], [42, 38], [43, 34], [46, 30], [46, 23]], "label": "穿木栏石门后上弧形石阶", "smooth": false},
      {"kind": "hidden", "pts": [[43, 34], [48, 34], [55, 35], [60, 32]], "label": "从弧阶右侧岩隙绕到精神手环红金箱", "route": {"from": "弧形台阶转弯处", "to": "精神手环红金箱", "steps": ["穿过木栏石门，登上弯曲的石阶。", "走到弧阶中段，折向右侧岩隙，绕过遮住去路的大岩石，在岩壁根开红金箱。"], "sources": [{"label": "游民星空 · 实机标出弧阶右侧入口和红金箱", "url": "https://www.gamersky.com/handbook/202302/1570550_95.shtml"}, {"label": "ArrPeeGeeZ · 岩石后的隐藏宝箱", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_25.html"}]}, "smooth": false},
      {"kind": "main", "pts": [[46, 23], [38, 23], [34, 27], [29, 35]], "label": "从伤兵处往西到下一组石阶", "smooth": false},
      {"kind": "hidden", "pts": [[21, 40], [20, 34], [20, 27], [23, 22], [24, 19]], "label": "从岩柱后的小道折上高台", "route": {"from": "西侧弧阶脚下", "to": "强化血清宝箱", "steps": ["救起伤兵后朝西走，下弧形石阶到大岩柱前。", "从柱旁隐蔽小路绕到岩柱背后的高台，取箱后返回。"], "sources": [{"label": "123注销 · P25 下弧阶绕岩柱取强化血清 15:40–16:03", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=25&t=940"}]}, "smooth": false},
      {"kind": "main", "pts": [[21, 40], [13, 40], [8, 34], [8, 24], [9, 14], [9, 4]], "label": "低处主路转北往营地", "smooth": false},
      {"kind": "stairs", "pts": [[29, 35], [26, 39], [21, 40]], "label": "伤兵西侧下弧形石阶", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [98, 50], "to": "sai", "label": "往赛之街", "lp": "l"},
      {"kind": "exit", "at": [9, 4], "to": "old_campsite", "label": "往野营地遗迹", "dir": "西北", "lp": "r"},
      {"kind": "npc", "at": [86, 44], "label": "守门士兵", "npc": [0], "lp": "l", "note": "引导/诱惑/偷袭使其离开后可进屋。"},
      {"kind": "chest_red", "at": [90, 30], "tr": [0], "label": "石英之刃", "lp": "r"},
      {"kind": "chest_red", "at": [81, 29], "tr": [0], "label": "钢铁骑枪", "lp": "t"},
      {"kind": "chest_red", "at": [76, 35], "tr": [0], "label": "骸骨锁子甲", "lp": "l"},
      {"kind": "save", "at": [63, 51], "label": "存档点", "lp": "b"},
      {"kind": "chest", "at": [30, 49], "tr": [1], "lp": "l"},
      {"kind": "chest_red", "at": [60, 32], "tr": [2], "label": "精神手环", "lp": "r", "note": "弧阶中段右侧的岩隙可步行通过，红金箱在前景大岩石后面。"},
      {"kind": "danger", "at": [46, 23], "label": "救助伤兵", "lp": "t", "note": "卡丝蒂第二章，救助被流沙掩埋的士兵。"},
      {"kind": "chest", "at": [24, 19], "tr": [3], "lp": "r"},
      {"kind": "danger", "at": [8, 34], "label": "前线通路", "lp": "l"},
      {"kind": "landmark", "at": [40, 46], "label": "木栏石门", "lp": "r"}
    ],
    "sources": [
      {"label": "123注销 · P25 石门前取荔枝、上弧阶 10:32–11:04", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=25&t=632"},
      {"label": "DY-Sunflower · P26 入口红瓦屋一带存档并向西走 41:50–42:03", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=26&t=2510"},
      {"label": "123注销 · P25 从伤兵处继续往西、支路取强化血清 15:36–16:05", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=25&t=936"},
      {"label": "游民星空 · 木屋、岩隙和宝箱实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_95.shtml"},
      {"label": "幻幻OvO · P46 进流沙之路与弧阶 27:50–28:13", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=46&t=1670"},
      {"label": "桀呐 · 砂流之道", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 砂流之道", "url": "https://game8.jp/octopathtraveler2/513555"},
      {"label": "ArrPeeGeeZ · 卡丝蒂第 2 章·塞伊线", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_25.html"}
    ]
  },
  "old_campsite": {
    "theme": "desert",
    "size": [100, 70],
    "note": "从砂流之道进入后，沿营地残骸间的沙路到营地中央。要取双生花，先朝南退回岔口，再沿右边绕上堆着残骸的平台。营地北侧、岩缝入口坡脚的右侧有存档点。存档后沿岩壁收窄的沙路进沙狮巢穴。",
    "zones": [
      {"kind": "cliff", "poly": [[40, 0], [100, 0], [100, 14], [92, 10], [84, 4], [70, 10], [56, 12], [44, 8]]},
      {"kind": "deck", "rect": [58, 23, 22, 11], "label": "营地残台"},
      {"kind": "house", "rect": [20, 36, 10, 6]},
      {"kind": "house", "rect": [38, 26, 8, 5]},
      {"kind": "sand", "poly": [[58, 52], [80, 50], [88, 62], [62, 66]], "label": "流沙"},
      {"kind": "sand", "poly": [[4, 50], [26, 52], [30, 66], [6, 68]]}
    ],
    "paths": [
      {"kind": "main", "pts": [[52, 68], [45, 59], [45, 50], [43, 38], [37, 30], [39, 22], [43, 13], [45, 5]], "route": {"from": "砂流之道", "to": "沙狮巢穴洞口", "steps": ["沿营地残骸间的沙路到营地中央。", "朝北走到岩缝坡脚，右侧有存档点。返回沙路，沿逐渐收窄的岩壁走进洞。"], "sources": [{"label": "幻幻OvO · P46 进入营地到洞口 34:50–35:48", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=46&t=2090"}, {"label": "阿扰 · P56 岩缝坡脚回身、到右侧存档 28:32–28:44", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=56&t=1712"}]}, "smooth": false},
      {"kind": "minor", "pts": [[45, 50], [54, 55], [72, 51], [77, 41]], "label": "从中央南面绕向东侧坡脚", "route": {"from": "营地中央南面的岔口", "to": "双生花宝箱", "steps": ["剧情后从营地中央向下走，沿残骸外侧向右绕行。", "上右侧斜坡，沿残台到宝箱，再由原路返回。"], "sources": [{"label": "阿扰 · P56 沿东侧上坡取双生花 29:34–29:42", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=56&t=1774"}, {"label": "游民星空 · 营地东侧平台与宝箱实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_95.shtml"}]}, "smooth": false},
      {"kind": "minor", "pts": [[45, 59], [35, 56], [27, 55]], "label": "倒塌的帐篷", "smooth": false},
      {"kind": "minor", "pts": [[45, 50], [37, 47], [32, 43]], "label": "流沙边缘", "smooth": false},
      {"kind": "stairs", "pts": [[77, 41], [73, 33], [67, 28]], "label": "沿东侧坡道上残台取箱", "smooth": false},
      {"kind": "minor", "pts": [[37, 30], [41, 29], [48, 29]], "label": "岩缝坡脚往右侧存档点", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [52, 68], "to": "sandflow_pass", "label": "往砂流之道", "lp": "r"},
      {"kind": "exit", "at": [45, 5], "to": "sand_lions_den", "label": "沙狮巢穴洞口", "lp": "l"},
      {"kind": "camp", "at": [43, 38], "label": "营地废墟", "lp": "r"},
      {"kind": "save", "at": [48, 29], "label": "岩缝坡脚存档点", "lp": "t"},
      {"kind": "chest", "at": [67, 28], "tr": [0], "lp": "t", "note": "从营地中央折向南侧岔口，再向右绕上残台。"},
      {"kind": "landmark", "at": [27, 55], "label": "倒塌的帐篷", "lp": "b"},
      {"kind": "danger", "at": [32, 43], "label": "流沙", "lp": "r"}
    ],
    "sources": [
      {"label": "123注销 · P25 营地北侧洞口与入洞 17:08–17:18", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=25&t=1028"},
      {"label": "阿扰 · P56 岩缝坡脚存档及双生花开箱", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=56&t=1712"},
      {"label": "游民星空 · 双生花所在平台实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_95.shtml"},
      {"label": "桀呐 · 野营地遗迹", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 野营地遗迹", "url": "https://game8.jp/octopathtraveler2/513555"},
      {"label": "ArrPeeGeeZ · 卡丝蒂第 2 章·塞伊线", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_25.html"}
    ]
  },
  "sand_lions_den": {
    "theme": "cave",
    "size": [100, 70],
    "note": "进洞向北，再沿火把夹着的上层通道走。弯道左侧绕岩背可先取橄榄。过石桥后从东端下坡，再折向桥下的低处窄路取葡萄。到宽石阶顶的火把岔口，向东沿宽路到底再从岩缝折回取毒斧。下宽阶去埃德蒙所在的低处空地，先向西绕到岩壁后的扩散剂箱，回空地后经石拱和存档点进入沙狮洞室。",
    "zones": [
      {"kind": "room", "rect": [3, 49, 17, 18], "label": "入口洞道"},
      {"kind": "pit", "poly": [[45, 18], [65, 17], [67, 25], [64, 31], [60, 36], [52, 37], [46, 31]], "label": "石桥下方沟谷", "labelAt": [51, 19]},
      {"kind": "room", "rect": [37, 3, 10, 13], "label": "沙狮洞室"}
    ],
    "paths": [
      {"kind": "main", "pts": [[4, 66], [4, 55], [17, 55], [17, 47], [28, 43], [30, 41], [26, 36], [22, 36]], "label": "由洞口沿火把北行再折向上层", "smooth": false},
      {"kind": "hidden", "pts": [[22, 36], [18, 33], [10, 33], [10, 25]], "label": "左侧绕火把后的岩壁", "route": {"from": "入口上层的火把弯道", "to": "还魂橄榄宝箱", "steps": ["沿火把走到上层转弯处，取左侧窄道绕过突出岩壁。", "在岩壁末端取箱，原路返回。"], "sources": [{"label": "123注销 · P25 沿火把绕岩壁开箱 17:22–17:38", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=25&t=1042"}]}, "smooth": false},
      {"kind": "main", "pts": [[22, 36], [22, 24], [40, 24], [54, 24]], "label": "沿上层通道向东往石桥", "smooth": false},
      {"kind": "bridge", "pts": [[54, 24], [56, 24], [68, 24]], "label": "横跨沟谷的石桥", "smooth": false},
      {"kind": "minor", "pts": [[62, 40], [56, 36], [56, 24], [56, 19], [61, 15]], "label": "过桥下坡，从低处折回取葡萄", "route": {"from": "石桥东端下坡后的岔口", "to": "治愈葡萄串宝箱", "steps": ["过上层石桥，从东端转下斜坡。", "到低处随岩壁折回，穿过桥下窄路，取下层尽头的葡萄箱。"], "sources": [{"label": "幻幻OvO · P46 过桥后折入下层窄路取箱 36:35–36:53", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=46&t=2195"}, {"label": "游民星空 · 下坡折回宝箱的实机路线图", "url": "https://www.gamersky.com/handbook/202302/1570550_95.shtml"}]}, "smooth": false},
      {"kind": "minor", "pts": [[62, 46], [76, 46], [91, 46], [91, 38]], "label": "宽石阶顶的右侧横路", "smooth": false},
      {"kind": "hidden", "pts": [[91, 38], [88, 35], [79, 35], [78, 39], [78, 41]], "label": "右侧横路尽头从岩缝折返", "route": {"from": "下宽阶前的火把岔路", "to": "毒斧宝箱", "steps": ["在岔口向东，沿下方宽通道一直走到右端。", "从尽头绕进岩缝，折向左走，到火把旁的箱台。"], "sources": [{"label": "123注销 · P25 沿右侧岩缝折回开毒斧箱 20:12–20:25", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=25&t=1212"}, {"label": "游民星空 · 折返路线实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_95.shtml"}]}, "smooth": false},
      {"kind": "main", "pts": [[62, 55], [56, 59], [45, 59], [44, 48], [40, 39], [40, 34], [40, 24], [38, 16], [40, 5]], "label": "经过埃德蒙、石拱和存档点去洞室", "route": {"from": "南侧宽阶脚下", "to": "沙狮洞室", "steps": ["下宽阶后往西进入埃德蒙所在的低处空地。", "从空地北侧绕过石拱，在火把和存档点旁经过。", "沿两侧岩壁之间的砂路进最深处的沙狮洞室。"], "sources": [{"label": "123注销 · P25 宽阶、低处空地和存档至沙狮洞室 20:43–21:12", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=25&t=1243"}]}, "smooth": false},
      {"kind": "hidden", "pts": [[45, 59], [37, 59], [31, 56], [27, 54]], "label": "埃德蒙处向西穿近景岩壁后取扩散剂", "route": {"from": "埃德蒙所在的低处空地", "to": "扩散剂宝箱", "steps": ["从埃德蒙身边向西，沿地面绕过近景岩壁，从被遮挡的通道进入火把旁低台。", "开箱后返回空地。"], "sources": [{"label": "123注销 · P25 埃德蒙处向西开扩散剂箱 19:48–19:59", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=25&t=1188"}]}, "smooth": false},
      {"kind": "main", "pts": [[62, 40], [62, 46]], "label": "下坡后到南侧火把分岔", "smooth": false},
      {"kind": "stairs", "pts": [[68, 24], [68, 29], [65, 35], [62, 40]], "label": "石桥东端沿右坡下到低层", "smooth": false},
      {"kind": "stairs", "pts": [[62, 46], [62, 55]], "label": "下宽石阶去埃德蒙", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [4, 66], "to": "old_campsite", "label": "洞口（往野营地遗迹）", "lp": "r"},
      {"kind": "landmark", "at": [22, 36], "label": "火把", "lp": "l"},
      {"kind": "chest", "at": [10, 25], "tr": [0], "lp": "r"},
      {"kind": "chest", "at": [61, 15], "tr": [1], "lp": "r", "note": "越过石桥，再从桥东下坡，绕到桥下取箱。"},
      {"kind": "landmark", "at": [62, 46], "label": "宽阶前火把", "lp": "b"},
      {"kind": "chest", "at": [78, 41], "tr": [2], "lp": "l"},
      {"kind": "landmark", "at": [45, 59], "label": "埃德蒙", "lp": "b"},
      {"kind": "chest", "at": [27, 54], "tr": [3], "lp": "b", "note": "从埃德蒙所在空地穿过西侧挡住视线的岩壁。"},
      {"kind": "save", "at": [40, 34], "label": "石拱旁存档点", "lp": "r"},
      {"kind": "boss", "at": [40, 5], "label": "沙狮（Boss 房）", "lp": "b"}
    ],
    "crossings": [
      {"at": [56, 24], "over": 3, "under": 4, "labelAt": [73, 20], "drawBelow": true, "note": "过桥后下坡再走桥底。"},
      {"at": [40, 24], "over": 2, "under": 7, "labelAt": [27, 15], "drawBelow": true, "note": "高处往石桥，低处往洞室。"}
    ],
    "sources": [
      {"label": "123注销 · P25 洞口、橄榄及南侧地形 17:13–18:00", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=25&t=1033"},
      {"label": "幻幻OvO · P46 石桥与下层葡萄 36:35–36:53", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=46&t=2195"},
      {"label": "123注销 · P25 扩散剂、毒斧及沙狮洞室 19:48–21:12", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=25&t=1188"},
      {"label": "桀呐 · 沙狮巢穴", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 沙狮巢穴", "url": "https://game8.jp/octopathtraveler2/513555"},
      {"label": "ArrPeeGeeZ · 卡丝蒂第 2 章·塞伊线", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_25.html"}
    ]
  },
  "southern_sai_sands": {
    "theme": "desert",
    "size": [100, 70],
    "note": "从东赛砂道进图，先往西到北侧空地的光明草宝箱。继续往西，经岔口后再往西一小段，往南绕进残屋取6200叶。回到下层路，向北到拱门前的小石阶可取活力石榴；到拱门前左侧上弧形阶，经过存档点便到北去赛之街的石板路。赛之街长阶脚下向东绕到拱门后方可见瘦弱的商人。要去西赛砂道，从石板路南头的路牌向西，过废墟南侧的短阶和石板路，再沿残屋前的沙路出图。醒神李子篮在这段石板路北侧瓦砾中的短支路上。",
    "zones": [
      {"kind": "house", "rect": [23, 27, 9, 5]},
      {"kind": "house", "rect": [64, 58, 9, 8], "label": "残屋", "labelAt": [75, 63]},
      {"kind": "rock", "rect": [59, 32, 8, 4], "label": "石拱门", "labelAt": [67, 36]},
      {"kind": "house", "rect": [43, 24, 9, 5]},
      {"kind": "cliff", "poly": [[0, 54], [24, 52], [26, 70], [0, 70]]},
      {"kind": "cliff", "poly": [[70, 0], [100, 0], [100, 30], [80, 28], [72, 12]]},
      {"kind": "sand", "poly": [[2, 2], [31, 2], [31, 20], [14, 26], [2, 22]]},
      {"kind": "rock", "rect": [68, 20, 9, 5], "label": "废墟"}
    ],
    "paths": [
      {"kind": "main", "pts": [[98, 53], [84, 53], [74, 55], [65, 55], [57, 54], [56, 49]], "label": "东出口与弧形阶脚下之间的沙道", "route": {"from": "赛之街南口", "to": "东赛砂道", "steps": ["从赛之街南口下长阶，在存档点附近走向右下方，下弧形石阶。", "从拱门前的小石阶下方经过，沿下层砂道向东，过北侧宝箱的空地后继续走到出口。"], "sources": [{"label": "鎖屏怪 · P64 06:44–06:53、07:55–08:08", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=64&t=404"}]}, "smooth": false},
      {"kind": "main", "pts": [[38, 42], [38, 32], [38, 21]], "label": "路牌沿石板道北行到赛之街长阶脚下", "smooth": false},
      {"kind": "minor", "pts": [[84, 53], [84, 46]], "label": "从东段沙道转北进空地取光明草", "route": {"from": "东端砂道", "to": "光明草宝箱", "steps": ["从东赛砂道入口往西，在棕榈和残墙下方转向北侧空地。", "开箱后向南回到东西向砂道。"], "sources": [{"label": "123注销 · P24 03:28–03:38", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=208"}]}, "smooth": false},
      {"kind": "minor", "pts": [[65, 55], [60, 55], [58, 60], [59, 64], [64, 64]], "label": "过岔口再向西，绕进南侧残屋", "route": {"to": "6200叶宝箱", "steps": ["从东赛砂道向西到岔口，沿下层砂道再往西走一小段。", "转南绕进残墙围出的低地，在残屋旁取6200叶。取完回到砂道再往北。"], "sources": [{"label": "123注销 · P24 03:40–03:55", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=220"}, {"label": "ArrPeeGeeZ · 西南支路宝箱", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_71.html"}], "from": "从东口来的岔口"}, "smooth": false},
      {"kind": "minor", "pts": [[43, 38], [46, 36]], "label": "赛之街石板路东侧的存档点", "smooth": false},
      {"kind": "stairs", "pts": [[63, 46], [63, 40]], "label": "拱门正南的小台阶，顶上取活力石榴", "route": {"from": "下层砂道北侧", "to": "活力石榴宝箱", "steps": ["从下层砂道向北，到大石拱门正前方。", "沿短石阶向北上到平台，在拱门前开箱。回到石阶脚下再向左走，可登弧形阶去存档点。"], "sources": [{"label": "123注销 · P24 03:55–04:04", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=235"}, {"label": "阿扰 · P54 01:22–01:31", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=54&t=82"}]}, "smooth": false},
      {"kind": "minor", "pts": [[30, 42], [29, 36], [23, 36]], "label": "路牌西侧绕进瓦砾取醒神李子篮", "route": {"from": "赛之街石板路南侧路牌", "to": "醒神李子篮宝箱", "steps": ["由路牌向西，沿道路北缘绕进残墙旁的空地。", "开箱后回到石板道。"], "sources": [{"label": "123注销 · P24 04:12–04:18", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=252"}]}, "smooth": false},
      {"kind": "minor", "pts": [[38, 32], [49, 32], [56, 30], [65, 30], [73, 27]], "label": "赛之街长阶脚下向东，绕去拱门后方的商人", "route": {"from": "赛之街长阶脚下的石板岔口", "to": "瘦弱的商人", "steps": ["在长阶脚下的石板路转东，经过废木和残墙。", "绕到大石拱的后侧，在破拱和枯树旁找到瘦弱的商人。"], "sources": [{"label": "123注销 · P24 04:18–04:28", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=258"}, {"label": "阿扰 · P54 02:25–02:31", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=54&t=145"}]}, "smooth": false},
      {"kind": "stairs", "pts": [[56, 49], [53, 44], [48, 39]], "label": "拱门左侧的弧形阶，通上层存档点", "smooth": false},
      {"kind": "main", "pts": [[48, 39], [43, 38], [43, 42], [38, 42]], "label": "从弧形阶经存档点往路牌旁的石板路", "smooth": false},
      {"kind": "stairs", "pts": [[38, 21], [38, 12]], "label": "上赛之街南口的长石阶", "smooth": false},
      {"kind": "main", "pts": [[38, 12], [38, 8], [38, 3]], "label": "沿门前石板路北行换景", "smooth": false},
      {"kind": "main", "pts": [[38, 42], [30, 42], [26, 47]], "label": "从路牌向西接废墟南边的石板路", "route": {"from": "赛之街石板路南头的路牌", "to": "西赛砂道", "steps": ["朝西走，经过醒神李子篮岔路，走过废墟南侧短阶。", "沿石板路直行，在残屋前从沙路西端换景。"], "sources": [{"label": "幻幻OvO · P64 07:14–07:24", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=64&t=434"}]}, "smooth": false},
      {"kind": "minor", "pts": [[56, 49], [60, 48], [63, 46]], "label": "拱门前下层空地，接短阶和弧形阶", "smooth": false},
      {"kind": "stairs", "pts": [[26, 47], [21, 47]], "label": "废墟南侧石板路上的短阶", "smooth": false},
      {"kind": "main", "pts": [[21, 47], [13, 47], [7, 45], [2, 45]], "label": "走过残屋前的沙路，从西端换景", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [98, 53], "to": "eastern_sai_sands", "label": "往东赛砂道", "lp": "l"},
      {"kind": "exit", "at": [38, 3], "to": "sai", "label": "往赛之街", "lp": "r"},
      {"kind": "exit", "at": [2, 45], "to": "western_sai_sands", "label": "往西赛砂道", "lp": "t"},
      {"kind": "chest", "at": [84, 46], "tr": [0], "lp": "r"},
      {"kind": "landmark", "at": [65, 55], "label": "砂道岔口", "lp": "r"},
      {"kind": "chest_red", "at": [64, 64], "tr": [1], "lp": "l"},
      {"kind": "chest", "at": [63, 40], "tr": [2], "lp": "r"},
      {"kind": "save", "at": [46, 36], "label": "存档点", "lp": "t"},
      {"kind": "chest", "at": [23, 36], "tr": [3], "lp": "t"},
      {"kind": "npc", "at": [73, 27], "label": "瘦弱的商人", "npc": [0], "lp": "r", "note": "实力较强，建议白天花钱购买。"},
      {"kind": "landmark", "at": [38, 42], "label": "路牌", "lp": "b"}
    ],
    "sources": [
      {"label": "123注销 · P24 03:28–04:58，南赛砂道宝箱、商人与赛之街入口", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=208"},
      {"label": "阿扰 · P54 00:35–03:24，从东赛砂道经南赛砂道到赛之街", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=54&t=35"},
      {"label": "桀呐 · 南塞伊沙路", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 南塞伊沙路", "url": "https://game8.jp/octopathtraveler2/515339"}
    ]
  },
  "eastern_sai_sands": {
    "theme": "desert",
    "size": [100, 70],
    "note": "从西康宁湾海道进入，沿南侧横道向西。北侧短路可拿葡萄串，继续向西的坡道可上山崖。从西侧存档点沿主路稍向东，在瓦砾间转南，穿过残破屋檐后沿石阶下到祭坛。从朽寺第一段石阶脚下向右绕过岩石，可在低处取战戟。去朽寺时，从中央岩石区旁上第一段石阶，沿崖边铺石路向东，再上门前的长阶。",
    "zones": [
      {"kind": "cliff", "poly": [[0, 8], [22, 8], [24, 30], [14, 40], [0, 38]], "label": "左侧山崖"},
      {"kind": "rock", "rect": [46, 30, 16, 9], "label": "中央大岩石区"},
      {"kind": "cliff", "poly": [[70, 0], [100, 0], [100, 30], [92, 34], [82, 14], [72, 8]]},
      {"kind": "rock", "rect": [31, 45, 6, 7], "label": "瓦砾"},
      {"kind": "cliff", "poly": [[40, 52], [100, 54], [100, 70], [36, 70]]},
      {"kind": "sand", "poly": [[36, 0], [56, 0], [54, 22], [40, 24]]},
      {"kind": "rock", "rect": [17, 37, 7, 7], "label": "祭坛外瓦砾"}
    ],
    "paths": [
      {"kind": "main", "pts": [[98, 57], [88, 57], [75, 57], [66, 57], [54, 57], [42, 57], [33, 57], [33, 40], [28, 40], [28, 27], [17, 24], [2, 23]], "smooth": false, "label": "接西康宁湾海道与南赛砂道"},
      {"kind": "minor", "pts": [[88, 57], [88, 43], [88, 40]], "label": "进入后往北", "smooth": false},
      {"kind": "stairs", "pts": [[43, 40], [43, 32]], "label": "从中央岩石区旁上第一段石阶", "smooth": false,
        "route": {"from": "中央岩石区旁", "to": "朽寺", "steps": ["从南赛砂道进入后沿沙路向东，走过倒塌的木架和岩块。", "绕过棕榈旁的岩壁，上第一段石阶。", "沿崖边的铺石路向东，上门前的长阶。朽寺要求队伍只有一人，也不能带随行 NPC。"], "sources": [{"label": "幻幻OvO · P114 实录 13:32–13:48", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=114&t=812"}, {"label": "幻幻OvO · P114 实录 14:11–14:21", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=114&t=851"}]}},
      {"kind": "hidden", "pts": [[43, 40], [48, 41], [53, 43], [58, 43], [61, 41]], "label": "从第一段石阶脚下向右绕岩，进入崖下凹地", "route": {"from": "朽寺第一段石阶脚下", "to": "战戟宝箱", "steps": ["到中央岩石区旁的第一段石阶脚下，顺石阶右侧的沙地继续向右。", "绕过挡住视线的岩柱，向里走到棕榈旁的崖下宝箱。"], "sources": [{"label": "水子哥的综合游戏室 · 药师塞伊篇 00:45–00:55", "url": "https://www.bilibili.com/video/BV1re411n73F/?t=45"}]}, "smooth": false},
      {"kind": "stairs", "pts": [[43, 32], [39, 32], [39, 21], [28, 14], [20, 14]], "label": "通往西北高坡的宝箱", "smooth": false},
      {"kind": "minor", "pts": [[28, 27], [28, 36], [27, 42], [27, 47]], "label": "从存档点稍向东后转南，穿过残破屋檐", "smooth": false},
      {"kind": "stairs", "pts": [[27, 47], [27, 53]], "label": "沿屋檐后的石阶下到祭坛入口", "route": {"from": "东赛砂道存档点附近", "to": "雷剑将祭坛", "steps": ["从存档点沿铺石路稍向东，再向南穿过瓦砾间的残破屋檐。", "穿过屋檐后沿石板路向前，走下正前方的石阶进祭坛。"], "sources": [{"label": "雷剑将祭坛位置实录 00:14–00:23", "url": "https://www.bilibili.com/video/BV1cx4y1F7Bf/?t=14"}, {"label": "水子哥的综合游戏室 · 药师塞伊篇 01:20–01:36", "url": "https://www.bilibili.com/video/BV1re411n73F/?t=80"}]}, "smooth": false},
      {"kind": "minor", "pts": [[42, 57], [42, 54], [51, 50], [61, 49]], "label": "从中央岩石区南侧沿沙坡上独立岩台", "route": {"from": "中央岩石区南侧沙路", "to": "火精灵石宝箱", "steps": ["沿中央岩石区南侧的沙路找到通往独立岩台的坡道。", "上坡后沿台面走到宝箱，取完原路下坡。"], "sources": [{"label": "水子哥的综合游戏室 · 药师塞伊篇 00:38–00:45", "url": "https://www.bilibili.com/video/BV1re411n73F/?t=38"}]}, "smooth": false},
      {"kind": "minor", "pts": [[66, 57], [66, 43], [88, 43]], "label": "南横道东段的北侧回路", "smooth": false},
      {"kind": "main", "pts": [[33, 40], [43, 40]], "label": "从主路绕过岩壁，走到石阶脚下", "smooth": false},
      {"kind": "main", "pts": [[43, 32], [53, 32], [53, 25], [72, 25], [75, 16], [90, 16]], "label": "沿上段的铺石路向东到门前长阶", "smooth": false},
      {"kind": "stairs", "pts": [[90, 16], [90, 5]], "label": "上朽寺门前的长阶", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [98, 57], "to": "harborlands/western_conning_creek_coast", "label": "往西康宁湾海道", "lp": "l"},
      {"kind": "exit", "at": [2, 23], "to": "southern_sai_sands", "label": "往南赛砂道", "lp": "t"},
      {"kind": "exit", "at": [90, 5], "to": "decaying_temple", "label": "朽寺（仅限1人）", "lp": "r"},
      {"kind": "exit", "at": [27, 53], "to": "altar_thunderblade", "label": "往雷剑将祭坛", "lp": "l"},
      {"kind": "chest", "at": [88, 40], "tr": [0], "lp": "l"},
      {"kind": "chest", "at": [61, 49], "tr": [1], "lp": "l", "note": "沿中央岩石区南侧的沙坡上到独立岩台。"},
      {"kind": "chest", "at": [61, 41], "tr": [2], "lp": "t", "note": "从朽寺第一段石阶的脚下向右绕过岩柱，到棕榈旁的低处开箱。"},
      {"kind": "chest", "at": [20, 14], "tr": [3], "lp": "r"},
      {"kind": "save", "at": [17, 24], "label": "存档点", "lp": "b"},
      {"kind": "landmark", "at": [27, 42], "label": "残破屋檐", "lp": "l"}
    ],
    "sources": [
      {"label": "雷剑将祭坛位置实录 00:14–00:23（外部入口）", "url": "https://www.bilibili.com/video/BV1cx4y1F7Bf/?t=14"},
      {"label": "水子哥的综合游戏室 · 药师塞伊篇 00:45–00:55（战戟）", "url": "https://www.bilibili.com/video/BV1re411n73F/?t=45"},
      {"label": "幻幻OvO · P114 实录 13:32–13:48、14:11–14:21", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=114&t=812"},
      {"label": "桀呐 · 东塞伊沙路", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 东塞伊沙路", "url": "https://game8.jp/octopathtraveler2/517246"}
    ]
  }
});

OT2.addDetail("hinoeuma", {
  "decaying_temple": {
    "theme": "ruins",
    "size": [100, 70],
    "note": "南门限一人进入。进门先从右侧绕到中央瓦砾旁，可取睡眠粉末瓶；沿大厅东侧柱廊北行，在东北小室内取活力石榴。回到中轴，先上第一段石阶，通过柱间直廊，再上第二段石阶到存档台。站在存档台向左沿栏杆走，到最西端向北上阶，平台右边是20000叶宝箱，后墙挂轴通往炎龙之矛密室。存档台右侧绕柱通狙击之弓，正北沿地毯通卡鲁马房间。",
    "zones": [
      {"kind": "room", "rect": [35, 45, 45, 19], "label": "第一大厅", "labelAt": [40, 51]},
      {"kind": "room", "rect": [32, 22, 41, 8]},
      {"kind": "room", "rect": [45, 3, 20, 11]},
      {"kind": "room", "rect": [14, 12, 19, 8], "label": "西侧上层", "labelAt": [15, 10]},
      {"kind": "room", "rect": [21, 2, 12, 7]},
      {"kind": "room", "rect": [75, 23, 16, 9]},
      {"kind": "rock", "rect": [48, 54, 9, 5], "label": "瓦砾", "labelAt": [49, 59]},
      {"kind": "room", "rect": [69, 38, 13, 7], "label": "东北小室", "labelAt": [83, 43]},
      {"kind": "room", "rect": [49, 34, 12, 7], "label": "柱间直廊", "labelAt": [61, 36]}
    ],
    "paths": [
      {"kind": "main", "pts": [[55, 68], [55, 62], [55, 60], [61, 59], [62, 51], [62, 47], [55, 47], [55, 44]], "label": "进南门，绕过大厅中央瓦砾", "route": {"to": "第一道石阶脚下", "steps": ["在赛之街酒馆把队伍减到一人、解散随行NPC，从东赛砂道进朽寺。", "进门向北，从中央瓦砾右侧绕过，再回到大厅中轴，走到第一道石阶脚下。"], "sources": [{"label": "鎖屏怪 · P64 09:00–09:08", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=64&t=540"}, {"label": "阿扰 · P164 08:03–08:11", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=164&t=483"}], "from": "东赛砂道"}, "smooth": false},
      {"kind": "main", "pts": [[55, 40], [55, 34], [55, 31]], "label": "石阶之间的柱间直廊", "smooth": false},
      {"kind": "main", "pts": [[55, 25], [55, 18], [55, 14], [55, 7]], "label": "存档台沿地毯向北去卡鲁马房间", "route": {"from": "第二大厅存档台", "to": "试刀杀人的卡鲁马", "steps": ["在中轴的存档台存档，沿正北的地毯穿过柱间。", "直走到祭座前进入卡鲁马的剧情。"], "sources": [{"label": "阿扰 · P164 10:20–10:36", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=164&t=620"}]}, "smooth": false},
      {"kind": "hidden", "pts": [[26, 16], [26, 11], [26, 5]], "label": "从西侧上层穿过后墙挂轴", "route": {"from": "西侧上层的20000叶宝箱旁", "to": "炎龙之矛", "steps": ["从存档台沿左侧回廊走到尽头，向北上楼梯，在平台右侧取20000叶。", "沿宝箱附近地毯向北穿过后墙挂轴，在密室开箱，再从挂轴原路返回。"], "sources": [{"label": "VULKK · 20000叶与挂轴密室实景", "url": "https://vulkk.com/2023/03/05/how-to-complete-sword-hunter-in-the-decaying-temple-side-story-in-octopath-traveler-2/"}, {"label": "Neoseeker · 朽寺宝箱实走", "url": "https://www.neoseeker.com/octopath-traveler-ii/sidequest/Sword_Hunter_in_the_Decaying_Temple"}]}, "smooth": false},
      {"kind": "minor", "pts": [[62, 51], [57, 51], [52, 52]], "label": "从瓦砾东侧折回取睡眠粉末瓶", "route": {"from": "第一大厅中央瓦砾东侧", "to": "睡眠粉末瓶", "steps": ["从南门直走到瓦砾前，从右边绕过，到瓦砾内侧开箱。", "取完向右退出瓦砾，继续北行。"], "sources": [{"label": "鎖屏怪 · P64 09:02–09:08", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=64&t=542"}]}, "smooth": false},
      {"kind": "minor", "pts": [[55, 44], [64, 44], [74, 44], [76, 41]], "label": "主阶前向东转进东北小室", "route": {"from": "第一道石阶脚下", "to": "活力石榴宝箱", "steps": ["在第一道石阶脚下向右，沿东边走到小室门前。", "转北进小室，在碎石旁开箱。也可以从入口沿大厅东侧柱廊到达同一个门前。"], "sources": [{"label": "古老游戏玩家 · P94 05:19–05:32", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=94&t=319"}, {"label": "鎖屏怪 · P64 10:20–10:25", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=64&t=620"}]}, "smooth": false},
      {"kind": "stairs", "pts": [[17, 26], [17, 21], [17, 16]], "label": "西回廊尽头向北上阶", "smooth": false},
      {"kind": "minor", "pts": [[69, 25], [74, 25], [76, 28], [86, 28], [89, 26]], "label": "从存档台往右绕柱，到碎石旁开箱", "route": {"from": "第二大厅存档台", "to": "狙击之弓", "steps": ["从存档台右行，贴着柱子外缘绕过石台。", "继续向东，在尽头光束下的碎石旁开箱，沿原路回存档台。"], "sources": [{"label": "鎖屏怪 · P64 11:12–11:17", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=64&t=672"}, {"label": "古老游戏玩家 · P94 15:25–15:30", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=94&t=925"}]}, "smooth": false},
      {"kind": "minor", "pts": [[55, 60], [38, 60], [38, 47], [55, 47]], "label": "第一大厅西侧柱廊", "smooth": false},
      {"kind": "minor", "pts": [[55, 60], [74, 60], [74, 51], [74, 44]], "label": "第一大厅东侧柱廊", "smooth": false},
      {"kind": "main", "pts": [[17, 26], [33, 26], [36, 25], [55, 25], [69, 25]], "label": "从存档台沿栏杆去左右侧厅", "smooth": false},
      {"kind": "stairs", "pts": [[55, 44], [55, 40]], "label": "第一大厅北端上第一道石阶", "smooth": false},
      {"kind": "stairs", "pts": [[55, 31], [55, 25]], "label": "直廊北端再上石阶到存档台", "route": {"from": "第一大厅北端", "to": "第二大厅存档台", "steps": ["回到第一大厅的中轴，向北上第一道石阶。", "穿过两排柱子之间的直廊，再沿同一轴线上第二道石阶，到上方亮处的存档台。"], "sources": [{"label": "鎖屏怪 · P64 10:23–10:30", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=64&t=623"}]}, "smooth": false},
      {"kind": "minor", "pts": [[17, 16], [26, 16], [29, 18]], "label": "楼梯登顶后右行取20000叶", "route": {"from": "第二大厅存档台", "to": "20000叶宝箱", "steps": ["沿存档台左侧的回廊走到最西边，向北上阶。", "转右横过上层平台，到右侧栏杆旁开箱。"], "sources": [{"label": "鎖屏怪 · P64 11:01–11:06、11:08–11:12", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=64&t=661"}]}, "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [55, 68], "to": "eastern_sai_sands", "label": "往东赛砂道", "lp": "r"},
      {"kind": "gate", "at": [55, 62], "label": "仅限1人进入", "lp": "r"},
      {"kind": "chest", "at": [52, 52], "tr": [0], "lp": "t"},
      {"kind": "chest", "at": [76, 41], "tr": [1], "lp": "t"},
      {"kind": "save", "at": [55, 25], "label": "存档点", "lp": "b"},
      {"kind": "chest_red", "at": [29, 18], "tr": [2], "lp": "r", "note": "从存档台向左走到尽头上楼，箱子在上层平台右侧。"},
      {"kind": "chest_red", "at": [89, 26], "tr": [3], "lp": "t", "note": "从存档台向右绕过柱子，宝箱在回廊东端的碎石旁。"},
      {"kind": "landmark", "at": [55, 18], "label": "第二大厅", "lp": "r"},
      {"kind": "landmark", "at": [55, 14], "label": "Boss 房入口", "lp": "r"},
      {"kind": "chest_red", "at": [26, 5], "tr": [4], "lp": "r", "note": "从20000叶宝箱所在平台穿过北墙挂轴，到密室开箱。"},
      {"kind": "boss", "at": [55, 7], "label": "试刀杀人的卡鲁马", "lp": "r"},
      {"kind": "landmark", "at": [26, 11], "label": "挂轴入口", "lp": "r"}
    ],
    "sources": [
      {"label": "鎖屏怪 · P64 09:00–11:17，入口藏箱、石阶和左右回廊", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=64&t=540"},
      {"label": "古老游戏玩家 · P94 05:19–09:06，东北小室、存档台和侧厅", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=94&t=319"},
      {"label": "桀呐 · 朽寺", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 朽寺", "url": "https://game8.jp/octopathtraveler2/517246"},
      {"label": "VULKK · 挂轴密室与狙击之弓实景", "url": "https://vulkk.com/2023/03/05/how-to-complete-sword-hunter-in-the-decaying-temple-side-story-in-octopath-traveler-2/"},
      {"label": "Neoseeker · 朽寺宝箱实走", "url": "https://www.neoseeker.com/octopath-traveler-ii/sidequest/Sword_Hunter_in_the_Decaying_Temple"}
    ]
  },
  "altar_thunderblade": {
    "theme": "shrine",
    "size": [100, 70],
    "note": "进祭坛后沿直石阶下到带石柱的祭台。绕到中央布兰德雕像正前方，光在队时调查雕像习得EX技能。",
    "zones": [
      {"kind": "room", "rect": [44, 5, 12, 30], "label": "入口长阶"},
      {"kind": "room", "poly": [[34, 37], [66, 37], [73, 45], [73, 56], [62, 64], [38, 64], [27, 56], [27, 45]], "label": "雕像祭台", "labelAt": [50, 66]},
      {"kind": "wall", "rect": [32, 39, 3, 3]},
      {"kind": "wall", "rect": [65, 39, 3, 3]},
      {"kind": "wall", "rect": [32, 57, 3, 3]},
      {"kind": "wall", "rect": [65, 57, 3, 3]}
    ],
    "paths": [
      {"kind": "stairs", "pts": [[50, 4], [50, 14]], "label": "入口长阶上段", "smooth": false},
      {"kind": "stairs", "pts": [[50, 14], [50, 25], [50, 36]], "label": "沿直石阶下行", "route": {"from": "祭坛入口", "to": "布兰德雕像", "steps": ["进入祭坛后沿面前的长石阶一路走到底。", "到祭台后沿雕像右侧绕到正前方，光在队时调查雕像。"], "sources": [{"label": "雷剑将祭坛位置实录 00:25–00:33", "url": "https://www.bilibili.com/video/BV1cx4y1F7Bf/?t=25"}]}, "smooth": false},
      {"kind": "main", "pts": [[50, 36], [50, 41]], "label": "从阶脚进入祭台", "smooth": false},
      {"kind": "minor", "pts": [[50, 41], [60, 43], [61, 51], [55, 55], [50, 55]], "label": "从雕像右侧绕到正前方", "smooth": false},
      {"kind": "minor", "pts": [[50, 41], [40, 43], [39, 51], [45, 55], [50, 55]], "label": "祭台左侧", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [50, 4], "to": "eastern_sai_sands", "label": "往东赛砂道", "lp": "r"},
      {"kind": "landmark", "at": [50, 14], "label": "长阶上段", "lp": "l"},
      {"kind": "stairs", "at": [50, 25], "label": "下行长阶", "lp": "l"},
      {"kind": "landmark", "at": [50, 36], "label": "长阶脚下", "lp": "l"},
      {"kind": "landmark", "at": [66, 41], "label": "石柱", "lp": "r"},
      {"kind": "shrine", "at": [50, 55], "label": "布兰德雕像", "lp": "b", "note": "光在队时调查，习得EX技能 Ultimate Stance"}
    ],
    "sources": [
      {"label": "雷剑将祭坛位置实录 00:25–00:33（长阶与雕像）", "url": "https://www.bilibili.com/video/BV1cx4y1F7Bf/?t=25"},
      {"label": "剑士公会与雷剑将祭坛 · P6 03:03–03:16（原路离开）", "url": "https://www.bilibili.com/video/BV1ny4y1f76t/?p=6&t=183"},
      {"label": "Game8 · altar_thunderblade", "url": "https://game8.jp/octopathtraveler2/513621"}
    ]
  },
  "western_sai_sands": {
    "theme": "desert",
    "size": [100, 70],
    "note": "从南赛砂道沿东侧铺石路进入。存档点在石板路东侧，靠湖的木码头在西侧。沿石板路向北，先经过向东绕残墙、穿残拱去取铁盾的岔路。到宽石阶脚下，向西经窄石阶进流沙牢狱。沿宽阶上行，左岔取还魂橄榄，右侧林路接东韦尔格罗夫森道。从存档点沿石板路向南，穿南墙门洞下阶，再向南去东库砂道，或在门外向东爬梯登瞭望塔。乘船可分别到湖西货摊和小屋的木码头。",
    "zones": [
      {"kind": "grass", "poly": [[12, 31], [35, 27], [47, 29], [54, 36], [55, 50], [40, 51], [19, 50], [10, 43]]},
      {"kind": "water", "poly": [[17, 38], [21, 33], [30, 31], [39, 31], [48, 33], [54, 39], [53, 43], [48, 46], [37, 49], [25, 48], [18, 44]], "label": "绿洲湖", "labelAt": [37, 47]},
      {"kind": "building", "rect": [14, 26, 8, 5]},
      {"kind": "wall", "rect": [26, 56, 22, 3]},
      {"kind": "building", "rect": [69, 48, 8, 7], "label": "瞭望塔", "labelAt": [83, 53]},
      {"kind": "cliff", "poly": [[0, 21], [9, 21], [13, 36], [10, 51], [23, 58], [31, 70], [0, 70]]},
      {"kind": "cliff", "poly": [[60, 0], [100, 0], [100, 18], [89, 20], [73, 14]]},
      {"kind": "wall", "rect": [56, 56, 28, 3]},
      {"kind": "rock", "rect": [77, 30, 4, 4]},
      {"kind": "rock", "rect": [87, 30, 3, 4], "label": "残拱", "labelAt": [92, 31]},
      {"kind": "deck", "rect": [45, 41, 9, 2]},
      {"kind": "deck", "rect": [15, 40, 6, 2]},
      {"kind": "deck", "rect": [21, 31, 2, 5]}
    ],
    "paths": [
      {"kind": "main", "pts": [[98, 41], [84, 41], [75, 42], [64, 42], [64, 30], [64, 26], [47, 26]], "label": "东口沿铺石路西行，再向北到宽阶脚下", "route": {"from": "南赛砂道", "to": "流沙牢狱", "steps": ["从东口沿铺石路向西，在存档点附近沿石板主路向北。", "到北面宽阶脚下后沿湖的北缘继续向左，走棕榈旁的窄石阶，绕到岩壁内的洞口。"], "sources": [{"label": "幻幻OvO · P64 07:20–07:36、15:50–16:08", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=64&t=440"}, {"label": "123注销 · P24 13:48–14:08", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=828"}]}, "smooth": false},
      {"kind": "main", "pts": [[64, 42], [64, 46], [63, 50], [52, 52], [52, 56]], "label": "沿主石板路南行，经过摊列转到南门", "route": {"from": "绿洲东侧存档点", "to": "东库砂道", "steps": ["沿石板主路向南，走到城墙前的摊列。", "穿过红旗之间的南门并下阶，继续沿沙路向南换景。"], "sources": [{"label": "123注销 · P24 12:34–12:48、13:03–13:12", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=754"}]}, "smooth": false},
      {"kind": "stairs", "pts": [[47, 26], [47, 16]], "label": "从北侧石板岔口上宽石阶", "smooth": false},
      {"kind": "minor", "pts": [[47, 16], [40, 16], [33, 14], [32, 9]], "label": "宽阶顶左岔进林缘取还魂橄榄", "route": {"from": "北面宽石阶顶", "to": "还魂橄榄宝箱", "steps": ["上宽阶后先往左，沿木栅和岩壁间的沙路到林缘。", "在木栅旁开箱，取完折回去往右侧林道。"], "sources": [{"label": "123注销 · P24 14:18–14:38", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=858"}]}, "smooth": false},
      {"kind": "minor", "pts": [[64, 30], [70, 27], [82, 25], [85, 28], [83, 35]], "label": "从北面的石板边绕到残拱正南取铁盾", "route": {"from": "绿洲东北侧铺石路", "to": "铁盾宝箱", "steps": ["由东口往西到铺石主路，再向北，绕到残墙北侧。", "转东走沙地，穿过残拱回向南，在拱门下方的红箱取铁盾。"], "sources": [{"label": "123注销 · P24 13:32–13:47", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=812"}]}, "smooth": false},
      {"kind": "minor", "pts": [[64, 42], [56, 42], [48, 42]], "label": "从铺石路向西到湖边木码头", "smooth": false},
      {"kind": "minor", "pts": [[64, 46], [69, 46]], "label": "主石板路东侧的存档点", "smooth": false},
      {"kind": "minor", "pts": [[52, 64], [63, 65], [73, 62], [73, 59]], "label": "穿南门后沿墙向东到塔下", "smooth": false},
      {"kind": "boat", "pts": [[48, 42], [42, 41], [33, 40], [18, 41]], "label": "乘船往西到露天货摊的码头", "route": {"from": "铺石路旁的东岸木码头", "to": "湖西岸露天货摊", "steps": ["从铺石路旁的木码头下水，向西划到露天货摊的码头。", "靠岸后沿短路到货摊。另有一处小屋码头，须从湖中的分岔划过去。"], "sources": [{"label": "LV30流沙牢狱 · P23 04:16–04:37", "url": "https://www.bilibili.com/video/BV1gM411J7LH/?p=23&t=256"}, {"label": "123注销 · P24 12:24–12:35", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=744"}]}, "smooth": false},
      {"kind": "boat", "pts": [[33, 40], [29, 36], [22, 34]], "label": "从湖中转向西北到小屋码头", "smooth": false},
      {"kind": "minor", "pts": [[18, 41], [15, 40], [12, 38]], "label": "从西岸码头上岸到露天货摊", "smooth": false},
      {"kind": "minor", "pts": [[22, 34], [22, 30], [18, 30]], "label": "从西北岸码头上岸到小屋", "smooth": false},
      {"kind": "ladder", "pts": [[73, 59], [73, 52]], "label": "从南墙外爬梯上瞭望塔", "route": {"from": "南墙外", "to": "强化果酱宝箱", "steps": ["出南门后向东，沿墙外沙地绕过土坡。", "爬城墙上的长梯，在塔顶开箱，沿同一架梯子返回。"], "sources": [{"label": "123注销 · P24 12:44–13:00", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=764"}, {"label": "幻幻OvO · P64 09:02–09:11", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=64&t=542"}]}, "smooth": false},
      {"kind": "main", "pts": [[47, 16], [52, 15], [55, 11], [55, 3]], "label": "宽阶顶往右进林缘，北通东韦尔格罗夫森道", "smooth": false},
      {"kind": "main", "pts": [[47, 26], [37, 26], [28, 25]], "label": "宽石阶脚下往西，到棕榈旁的窄阶", "smooth": false},
      {"kind": "stairs", "pts": [[28, 25], [24, 23], [23, 17]], "label": "沿窄石阶向上进入岩缝", "smooth": false},
      {"kind": "minor", "pts": [[23, 17], [17, 14], [11, 14], [4, 14]], "label": "岩缝北侧短路通流沙牢狱", "smooth": false},
      {"kind": "stairs", "pts": [[52, 56], [52, 64]], "label": "穿过南墙门洞下阶", "smooth": false},
      {"kind": "main", "pts": [[52, 64], [52, 68]], "label": "沿南墙外沙道进入东库砂道", "smooth": false},
      {"kind": "minor", "pts": [[52, 52], [43, 52], [31, 52]], "label": "南门内西侧的铺石摊列", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [98, 41], "to": "southern_sai_sands", "label": "往南赛砂道", "lp": "b"},
      {"kind": "exit", "at": [55, 3], "to": "leaflands/east_wellgrove_trail", "label": "往东韦尔格罗夫森道", "lp": "r"},
      {"kind": "exit", "at": [4, 14], "to": "quicksand_gaol", "label": "流沙牢狱", "lp": "t"},
      {"kind": "exit", "at": [52, 68], "to": "eastern_ku_sands", "label": "往东库砂道", "lp": "l"},
      {"kind": "chest_red", "at": [83, 35], "tr": [0], "lp": "r"},
      {"kind": "chest", "at": [32, 9], "tr": [1], "lp": "t"},
      {"kind": "save", "at": [69, 46], "label": "存档点", "lp": "r"},
      {"kind": "chest", "at": [73, 52], "tr": [2], "lp": "t", "note": "从南墙外绕到东侧，爬长梯到瞭望塔上。"},
      {"kind": "landmark", "at": [37, 43], "label": "湖中可遇章鱼旅人", "lp": "b", "note": "属于随机遇敌，途中可能遇见。"},
      {"kind": "ship", "at": [48, 42], "label": "石板路西侧码头", "lp": "b"},
      {"kind": "ship", "at": [18, 41], "label": "湖西岸码头", "lp": "b"},
      {"kind": "ship", "at": [22, 34], "label": "小屋码头", "lp": "r"},
      {"kind": "landmark", "at": [18, 30], "label": "湖畔小屋", "lp": "t", "note": "从西北岸的小屋码头上岸，沿短路进门。"},
      {"kind": "landmark", "at": [12, 38], "label": "湖西货摊", "lp": "l", "note": "从湖西岸码头上岸。实录中商人站在货物旁。"},
      {"kind": "landmark", "at": [31, 52], "label": "南门内摊列", "lp": "b"}
    ],
    "sources": [
      {"label": "123注销 · P24 10:46–14:40（东口、绿洲、瞭望塔、牢狱岔路和三宝箱）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=646"},
      {"label": "幻幻OvO · P64 07:14–07:36（南赛砂道西口与西赛砂道东口）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=64&t=434"},
      {"label": "LV30流沙牢狱 · P23 04:17–04:37（绿洲渡船）", "url": "https://www.bilibili.com/video/BV1gM411J7LH/?p=23&t=257"},
      {"label": "桀呐 · 西塞伊沙路", "url": "https://www.bilibili.com/opus/788598902476505095"}
    ]
  },
  "quicksand_gaol": {
    "theme": "cave",
    "size": [100, 70],
    "note": "从东南进洞，过火把旁的存档点向西，走石阶到流沙坑南缘。由南缘两块石头之间的斜坡下到金箱前，确认挑战流沙之主，胜利后开箱。沿坑南边向西，绕石柱左侧上岩台可取强化果酱。向东上长石阶，左侧岩台有风精灵石。回到石阶上端，绕过石柱后才分岔，一路沿火把旁的隐蔽低路取明亮之石，另一路上宽坡去焦骨之枪宝箱。",
    "zones": [
      {"kind": "pit", "rect": [34, 25, 28, 25], "label": "流沙坑"},
      {"kind": "room", "poly": [[65, 21], [89, 10], [94, 17], [91, 42], [72, 53], [65, 49]], "label": "东侧高台", "labelAt": [88, 27]}
    ],
    "paths": [
      {"kind": "main", "pts": [[96, 66], [80, 66]], "smooth": false},
      {"kind": "main", "pts": [[80, 66], [48, 66], [48, 57]], "label": "从存档点向西转到石阶前", "smooth": false},
      {"kind": "minor", "pts": [[48, 52], [48, 45], [48, 42], [48, 37]], "label": "从南缘斜坡下到金箱前", "smooth": false,
        "route": {"from": "沙坑南缘的火把旁", "to": "中央的生锈斧头宝箱", "steps": ["从存档点向西，走石阶到坑缘。", "从两块石头之间的南坡往下，走到金箱前。", "确认挑战流沙之主，胜利后开箱。"], "sources": [{"label": "幻幻OvO · P64 实录 26:10–26:25", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=64&t=1570"}, {"label": "幻幻OvO · P64 实录 38:23–38:28", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=64&t=2303"}]}},
      {"kind": "stairs", "pts": [[64, 48], [72, 48], [87, 39], [87, 31]], "label": "沿沙坑东边往北上长石阶", "smooth": false},
      {"kind": "minor", "pts": [[87, 39], [74, 39]], "label": "上阶后向左到岩台取风精灵石", "smooth": false},
      {"kind": "hidden", "pts": [[80, 25], [77, 24], [73, 23], [70, 20]], "label": "从石柱后的岔口，经火把旁下到岩壁下的红箱", "route": {"to": "明亮之石宝箱", "steps": ["从风精灵石的岩台折回长石阶上端，绕柱向北，到柱后的岔口。", "从火把旁绕进被岩壁遮住的低路，沿坡到红箱。"], "sources": [{"label": "幻幻OvO · P64 实录 19:09–19:21、20:56–21:02", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=64&t=1149"}, {"label": "ArrPeeGeeZ · 火把旁隐藏通道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_55.html"}], "from": "东侧石柱后的岔口"}, "smooth": false},
      {"kind": "minor", "pts": [[80, 25], [79, 21], [76, 17], [80, 14], [88, 14]], "label": "从较宽的斜坡上到火把前的焦骨之枪宝箱", "route": {"from": "东侧石柱后的岔口", "to": "焦骨之枪宝箱", "steps": ["绕到石柱后，沿较宽的坡道上行。", "从坡顶往右走到平台，在火把旁开红箱。"], "sources": [{"label": "幻幻OvO · P64 实录 21:15–21:26", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=64&t=1275"}]}, "smooth": false},
      {"kind": "minor", "pts": [[32, 29], [15, 40], [8, 40], [8, 30], [18, 30]], "label": "绕石柱左侧上岩台取强化果酱", "smooth": false},
      {"kind": "main", "pts": [[48, 52], [32, 52], [32, 29], [32, 22], [48, 22], [64, 22], [64, 48], [64, 52], [48, 52]], "label": "沿流沙坑外侧绕行", "smooth": false},
      {"kind": "minor", "pts": [[87, 31], [85, 26], [80, 25]], "label": "从东侧长石阶顶绕到石柱后的岔口", "smooth": false},
      {"kind": "stairs", "pts": [[48, 57], [48, 52]], "label": "上短石阶到流沙坑南缘", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [96, 66], "to": "western_sai_sands", "label": "洞口（往西赛砂道）", "lp": "l"},
      {"kind": "chest_red", "at": [48, 37], "tr": [4], "label": "生锈的斧头（金色宝箱）", "lp": "t", "note": "由南缘斜坡下到宝箱前，确认挑战流沙之主并胜利后开箱。"},
      {"kind": "boss", "at": [48, 42], "label": "流沙之主", "lp": "l"},
      {"kind": "landmark", "at": [48, 52], "label": "沙坑边缘", "lp": "b"},
      {"kind": "landmark", "at": [80, 25], "label": "石柱后岔口", "lp": "r"},
      {"kind": "chest", "at": [74, 39], "tr": [0], "lp": "l"},
      {"kind": "landmark", "at": [75, 27], "label": "火把", "lp": "l"},
      {"kind": "chest_red", "at": [70, 20], "tr": [1], "lp": "r", "note": "火把后方的小路尽头，箱子在岩壁下。"},
      {"kind": "chest_red", "at": [88, 14], "tr": [2], "lp": "l", "note": "沿较宽的坡道上到北侧高台，火把旁的红箱。"},
      {"kind": "chest", "at": [18, 30], "tr": [3], "lp": "r", "note": "从坑西边绕石柱左侧上坡，到横岩下方的岩台。"},
      {"kind": "save", "at": [80, 66], "label": "洞口存档点", "lp": "b"}
    ],
    "sources": [
      {"label": "幻幻OvO · P64 实录 16:51–17:05、18:39–18:49", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=64&t=1011"},
      {"label": "幻幻OvO · P64 实录 21:15–21:26", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=64&t=1275"},
      {"label": "幻幻OvO · P64 实录 24:24–24:41", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=64&t=1464"},
      {"label": "桀呐 · 流沙牢狱", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 流沙牢狱", "url": "https://game8.jp/octopathtraveler2/517257"}
    ]
  },
  "eastern_ku_sands": {
    "theme": "desert",
    "size": [100, 70],
    "note": "从西赛砂道南下，先遇入口两侧的宝箱支路，再经过向西通往枯树沙坑和存档点的两处分岔。西口短石阶通南库砂道；继续南走，在东侧立柱下找到静谧洞窟入口。",
    "zones": [
      {"kind": "rock", "rect": [16, 8, 14, 8], "label": "岩层"},
      {"kind": "sand", "circle": [10, 22, 6], "label": "沙地凹陷"},
      {"kind": "rock", "poly": [[19, 23], [27, 21], [36, 23], [36, 26], [25, 28]], "label": "西侧悬岩"},
      {"kind": "room", "poly": [[84, 47], [98, 45], [100, 53], [95, 57], [86, 55]], "label": "石柱遗迹"},
      {"kind": "cliff", "poly": [[50, 50], [70, 54], [70, 70], [44, 70]], "label": "南侧山崖"},
      {"kind": "cliff", "poly": [[60, 16], [84, 18], [86, 40], [64, 38]]}
    ],
    "paths": [
      {"kind": "main", "pts": [[56, 2], [56, 8], [56, 13], [56, 23], [56, 34], [56, 44], [56, 59]], "route": {"from": "西赛砂道", "to": "南端分岔", "steps": ["进场后左侧上石坡取活力石榴，右侧岔路取雷精灵石。", "继续南下，第一条西岔通枯树下的沙坑，第二条西岔经过存档点，到悬岩下的宝箱。", "再往南的西岔经短石阶去南库砂道，顺主路走到底后向东可进静谧洞窟。"], "sources": [{"label": "123注销 · P55 东库砂道实录", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=55&t=9"}]}, "smooth": false},
      {"kind": "minor", "pts": [[56, 8], [47, 8], [42, 12], [42, 15]], "label": "左侧石坡上岩台", "smooth": false},
      {"kind": "minor", "pts": [[56, 23], [46, 23], [31, 19], [24, 17]], "label": "枯树旁的沙坑", "smooth": false},
      {"kind": "minor", "pts": [[56, 13], [73, 13], [87, 13]], "label": "贴右墙到东北角", "smooth": false},
      {"kind": "minor", "pts": [[56, 59], [68, 59], [84, 59]], "label": "向东走到石柱遗迹下方", "smooth": false},
      {"kind": "hidden", "pts": [[84, 59], [90, 60], [98, 60]], "label": "石柱下的洞口", "route": {"from": "东库砂道南端分岔", "to": "静谧洞窟", "steps": ["向东贴着岩壁走到石造遗迹，从立柱下方的暗口进洞。"], "sources": [{"label": "123注销 · P55 实录 00:24–00:34", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=55&t=24"}]}, "smooth": false},
      {"kind": "stairs", "pts": [[56, 59], [56, 66], [36, 66]], "label": "南侧坡道", "smooth": false},
      {"kind": "minor", "pts": [[56, 34], [49, 34], [42, 34], [30, 34], [30, 26]], "label": "经路牌和存档点绕到悬岩下", "smooth": false},
      {"kind": "minor", "pts": [[56, 44], [31, 44], [15, 44]], "label": "向西到出境石阶", "smooth": false},
      {"kind": "stairs", "pts": [[15, 44], [9, 42], [2, 42]], "label": "西口短石阶", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [56, 2], "to": "western_sai_sands", "label": "往西赛砂道", "lp": "r"},
      {"kind": "exit", "at": [98, 60], "to": "tranquil_grotto", "label": "静谧洞窟（隐蔽入口）", "lp": "l"},
      {"kind": "exit", "at": [2, 42], "to": "southern_ku_sands", "label": "往南库砂道", "lp": "t"},
      {"kind": "chest", "at": [42, 15], "tr": [0], "lp": "r"},
      {"kind": "chest_red", "at": [24, 17], "tr": [1], "lp": "b"},
      {"kind": "chest", "at": [87, 13], "tr": [2], "lp": "l"},
      {"kind": "chest", "at": [36, 66], "tr": [3], "lp": "r"},
      {"kind": "save", "at": [42, 34], "label": "存档点", "lp": "b"},
      {"kind": "chest", "at": [30, 26], "tr": [4], "lp": "l", "note": "在存档点西侧往北转入悬岩下。"},
      {"kind": "landmark", "at": [49, 34], "label": "木路牌", "navigation": "signpost", "lp": "t"}
    ],
    "sources": [
      {"label": "123注销 · P55 五处宝箱、洞口与西口实录", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=55&t=9"},
      {"label": "桀呐 · 东库砂道", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 东库砂道", "url": "https://game8.jp/octopathtraveler2/515313"}
    ]
  }
});

OT2.addDetail("hinoeuma", {
  "tranquil_grotto": {
    "theme": "ruins",
    "size": [120, 70],
    "note": "进洞经过存档点和壁画，从平台东侧下阶，再上一段短阶来到南北分岔。南侧下长阶，在阶脚取橄榄并向东转北绕到神秘匕首。取完须回分岔走北线进入遗迹。遗迹中层东岔下到果酱，西侧上到顶层后东尽头是 25000 叶，中央宽阶向北通圣火台。",
    "zones": [
      {"kind": "room", "poly": [[65, 33], [76, 28], [98, 29], [100, 49], [89, 52], [77, 50], [72, 59], [65, 60]], "label": "石造遗迹"},
      {"kind": "room", "poly": [[72, 13], [86, 13], [86, 3], [96, 3], [96, 13], [104, 13], [104, 19], [75, 20]], "label": "上层圣火台"}
    ],
    "paths": [
      {"kind": "main", "pts": [[2, 61], [11, 61], [16, 56], [26, 56], [33, 56], [38, 53], [41, 53]], "smooth": false},
      {"kind": "stairs", "pts": [[47, 58], [50, 52], [54, 48]], "label": "上短阶至南北分岔", "smooth": false},
      {"kind": "stairs", "pts": [[54, 48], [57, 57], [52, 60], [49, 62]], "label": "南边台阶", "smooth": false},
      {"kind": "hidden", "pts": [[52, 60], [64, 60], [64, 45], [64, 36]], "label": "阶脚向东、转北穿墙间窄道", "smooth": false},
      {"kind": "stairs", "pts": [[54, 48], [57, 37], [61, 37], [61, 54], [68, 54], [68, 57], [73, 57]], "label": "北边台阶（进入石造遗迹）", "route": {"from": "南北两处楼梯的分岔", "to": "石造遗迹", "steps": ["南侧下长阶到橄榄宝箱，沿阶脚向东转北走夹墙窄道，取完神秘匕首原路返回分岔。", "走北侧楼梯进入多层遗迹，上到第一层石台后可向东下阶取强化果酱，或沿西侧台阶继续上顶层。"], "sources": [{"label": "123注销 · P58 实录 20:30–22:47", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=58&t=1230"}]}, "smooth": false},
      {"kind": "main", "pts": [[73, 57], [82, 48], [82, 32]], "smooth": false},
      {"kind": "stairs", "pts": [[82, 32], [97, 32], [97, 43], [91, 47], [87, 47]], "label": "1层往东下台阶", "smooth": false},
      {"kind": "stairs", "pts": [[82, 32], [76, 32], [71, 27], [71, 15]], "label": "上到顶层", "smooth": false},
      {"kind": "main", "pts": [[71, 15], [84, 15], [90, 15]], "smooth": false},
      {"kind": "minor", "pts": [[90, 15], [101, 15]], "label": "顶层往东", "smooth": false},
      {"kind": "stairs", "pts": [[90, 15], [90, 9], [90, 5]], "label": "中央宽阶通圣火台", "smooth": false},
      {"kind": "minor", "pts": [[90, 5], [86, 5]], "smooth": false},
      {"kind": "minor", "pts": [[90, 5], [94, 5]], "smooth": false},
      {"kind": "stairs", "pts": [[41, 53], [44, 58]], "label": "壁画平台东侧下阶", "smooth": false},
      {"kind": "main", "pts": [[44, 58], [47, 58]], "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [2, 61], "to": "eastern_ku_sands", "label": "往东库砂道", "lp": "t"},
      {"kind": "save", "at": [26, 56], "label": "存档点", "lp": "b"},
      {"kind": "landmark", "at": [54, 48], "label": "南北两条台阶", "lp": "r"},
      {"kind": "chest", "at": [49, 62], "tr": [0], "lp": "b"},
      {"kind": "chest_red", "at": [64, 36], "tr": [1], "lp": "r"},
      {"kind": "chest", "at": [87, 47], "tr": [2], "lp": "r"},
      {"kind": "chest", "at": [101, 15], "tr": [3], "lp": "r"},
      {"kind": "boss", "at": [86, 5], "label": "尤米（光的挑战）", "lp": "l"},
      {"kind": "shrine", "at": [90, 5], "label": "熄灭的圣火台", "lp": "t", "note": "最终章：阿格妮娅与光在队时使用闪亮之镜"},
      {"kind": "landmark", "at": [94, 5], "label": "圣火台的雕像", "lp": "r"},
      {"kind": "landmark", "at": [33, 56], "label": "壁画平台", "lp": "t"}
    ],
    "crossings": [
      {"at": [64, 54], "over": 4, "under": 3, "labelAt": [79, 65], "note": "遗迹主路跨过南侧窄道。取匕首从橄榄箱前绕入。"}
    ],
    "sources": [
      {"label": "123注销 · P58 分岔、四处宝箱与尤米实录 20:30–22:47", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=58&t=1230"},
      {"label": "阿扰 · P186 圣火台实录 03:10–03:20、07:05", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=186&t=190"},
      {"label": "桀呐 · 静谧洞窟", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 静谧洞窟", "url": "https://game8.jp/octopathtraveler2/517241"}
    ]
  },
  "southern_ku_sands": {
    "theme": "desert",
    "size": [108, 74],
    "note": "从东口向西，第一条北岔上英雄之丘，存档点和李子宝箱在半坡。主路经瞭望塔岔口、霞山营地附近绕到城前。入城桥的南侧分岔向西去火精灵石宝箱，向东下到码头。乘独木舟西行穿桥下，靠岸后取西北角的石榴；水路也可向东进城。",
    "zones": [
      {"kind": "water", "poly": [[22, 13], [37, 13], [62, 14], [79, 15], [96, 14], [96, 10], [105, 10], [105, 21], [96, 23], [89, 24], [82, 22], [62, 21], [37, 20], [22, 20]], "label": "城南水道", "labelAt": [51, 17]},
      {"kind": "house", "rect": [35, 23, 5, 4]},
      {"kind": "house", "rect": [43, 23, 5, 4]},
      {"kind": "grass", "rect": [13, 35, 23, 14]},
      {"kind": "cliff", "poly": [[91, 29], [106, 33], [107, 50], [100, 56], [85, 53], [80, 43]], "label": "英雄之丘", "labelAt": [101, 29]},
      {"kind": "building", "rect": [67, 43, 6, 6]},
      {"kind": "wall", "rect": [47, 0, 25, 4], "label": "库国城墙"}
    ],
    "paths": [
      {"kind": "main", "pts": [[106, 67], [83, 67], [72, 67], [72, 58], [46, 58], [46, 45], [62, 45], [62, 29], [62, 23]], "route": {"from": "东库砂道入口", "to": "入城桥南端", "steps": ["向西走，先到英雄之丘岔口，再沿主路北转经过瞭望塔岔口。", "经霞山营地外的弯道，转向东再沿主路北上。桥南分岔向西到帐篷，向东则通码头。", "从分岔直行，过桥进入库国城下町。"], "sources": [{"label": "桀呐 · 南库国沙路手绘路线", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "123注销 · P58 城前帐篷到东口实录 18:26–18:50", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=58&t=1106"}]}, "smooth": false},
      {"kind": "bridge", "pts": [[62, 23], [62, 11]], "label": "通往库国的桥", "smooth": false},
      {"kind": "main", "pts": [[62, 11], [62, 2]], "smooth": false},
      {"kind": "minor", "pts": [[62, 29], [31, 29], [31, 25], [24, 25]], "label": "城前两座帐篷西侧", "smooth": false},
      {"kind": "minor", "pts": [[46, 45], [26, 45], [26, 40]], "label": "往霞山营地", "smooth": false},
      {"kind": "minor", "pts": [[26, 40], [20, 46]], "smooth": false},
      {"kind": "minor", "pts": [[26, 40], [34, 45]], "smooth": false},
      {"kind": "minor", "pts": [[26, 40], [14, 40]], "smooth": false},
      {"kind": "minor", "pts": [[62, 29], [77, 29], [77, 24], [85, 24], [89, 24]], "label": "桥南沿岸到东侧码头", "smooth": false},
      {"kind": "boat", "pts": [[89, 24], [89, 19], [81, 18], [62, 17.5], [37, 17], [26, 17], [26, 13]], "label": "乘独木舟往西穿过桥下", "route": {"from": "东侧码头", "to": "西北宝箱", "steps": ["从入城桥南的岔路向东到码头下水。", "在入城桥下向西划，到北岸登陆点上岸，再走短路到活力石榴宝箱。"], "sources": [{"label": "桀呐 · 南库国沙路", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 光第1章", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_12.html"}]}, "smooth": false},
      {"kind": "minor", "pts": [[72, 58], [76, 53], [76, 51]], "label": "瞭望塔下的宝箱岔路", "route": {"from": "英雄之丘西侧的砂道", "to": "光明草宝箱", "steps": ["顺岩脚拐入木制瞭望塔旁的凹地，到塔脚取箱。"], "sources": [{"label": "幻幻OvO · P17 瞭望塔下开箱 14:44–14:49", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=17&t=884"}]}, "smooth": false},
      {"kind": "stairs", "pts": [[83, 67], [83, 62], [96, 56], [89, 47], [89, 43], [94, 36]], "label": "沿折返坡道登英雄之丘", "route": {"from": "东口往西的第一处北岔", "to": "英雄之丘", "steps": ["朝红旗旁的坡道上行，沿坡折返到存档点。", "从存档点向东到醒神李子箱，回到存档点再继续向上抵达山顶。"], "sources": [{"label": "幻幻OvO · P99 东口至半坡存档与山顶 14:05–14:32", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=99&t=845"}]}, "smooth": false},
      {"kind": "minor", "pts": [[89, 43], [95, 43], [104, 43]], "label": "存档坡旁的东侧岩台", "smooth": false},
      {"kind": "minor", "pts": [[76, 53], [70, 49]], "smooth": false},
      {"kind": "minor", "pts": [[95, 43], [95, 41]], "smooth": false},
      {"kind": "minor", "pts": [[94, 36], [98, 34]], "smooth": false},
      {"kind": "minor", "pts": [[26, 13], [30, 12], [30, 6]], "label": "北岸上岸取箱", "smooth": false},
      {"kind": "boat", "pts": [[89, 19], [98, 19], [101, 17], [101, 11]], "label": "顺水道由水路进入库国", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [106, 67], "to": "eastern_ku_sands", "label": "往东库砂道", "lp": "t"},
      {"kind": "exit", "at": [62, 2], "to": "ku_castle_town", "label": "往库国城下町（陆路）", "lp": "r"},
      {"kind": "boss", "at": [49, 58], "label": "南军将领（第1章）", "lp": "b"},
      {"kind": "ship", "at": [89, 24], "label": "东侧码头", "lp": "b"},
      {"kind": "chest", "at": [30, 6], "tr": [0], "lp": "r", "note": "从北岸登陆点走到西北角。"},
      {"kind": "chest", "at": [24, 25], "tr": [1], "lp": "b", "note": "第5章时在攻破外围防线后的西北侧。"},
      {"kind": "camp", "at": [26, 40], "label": "霞山营地（第5章）", "lp": "t"},
      {"kind": "tavern", "at": [14, 40], "label": "酒馆", "lp": "l"},
      {"kind": "inn", "at": [20, 46], "label": "旅店", "lp": "b"},
      {"kind": "shop", "at": [34, 45], "label": "商店", "lp": "b"},
      {"kind": "chest", "at": [76, 51], "tr": [2], "lp": "r"},
      {"kind": "landmark", "at": [70, 49], "label": "木制瞭望塔", "lp": "l"},
      {"kind": "boss", "at": [94, 36], "label": "立津·米修约", "lp": "l", "note": "光第1章，在英雄之丘山顶触发。"},
      {"kind": "save", "at": [89, 43], "label": "半坡存档点", "lp": "t"},
      {"kind": "chest", "at": [104, 43], "tr": [3], "lp": "b"},
      {"kind": "peddler", "at": [95, 41], "label": "行商", "npc": [0], "lp": "r", "note": "光第1章，可购买补给品。"},
      {"kind": "npc", "at": [98, 34], "label": "尤米（夜）", "npc": [1], "lp": "r"},
      {"kind": "ship", "at": [26, 13], "label": "西北靠岸处", "lp": "l"},
      {"kind": "exit", "at": [101, 11], "label": "往库国城下町（水路）", "to": "ku_castle_town", "lp": "l", "dir": "东"}
    ],
    "crossings": [
      {"at": [62, 17.5], "labelAt": [79, 10], "over": 1, "under": 9, "note": "桥面进城，桥下划往西北宝箱。"}
    ],
    "sources": [
      {"label": "桀呐 · 南库国沙路手绘路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "幻幻OvO · P17 水路进场、东埠上岸与帐篷西侧宝箱 13:18–14:02", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=17&t=798"},
      {"label": "幻幻OvO · P17 塔下光明草、半坡醒神李子 14:44–14:49、15:39–15:44", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=17&t=884"},
      {"label": "幻幻OvO · P99 东口至英雄之丘、折返至城前帐篷", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=99&t=845"},
      {"label": "123注销 · P58 城前帐篷到东口实录 18:26–18:50", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=58&t=1106"}
    ]
  },
  "ku_castle_town": {
    "theme": "castle",
    "size": [100, 70],
    "note": "从南库砂道过桥进城，桥北的平台可往西去酒馆，或沿主街北上。走水路时在桥西有灯的木码头上岸，登石阶到城南横街。主街经过存档点后通朱玄城前；北门右侧外墙有直梯，爬上去向左越过城门上方，到左侧塔楼取醒神李子。",
    "zones": [
      {"kind": "wall", "rect": [0, 0, 94, 5], "label": "北城墙"},
      {"kind": "wall", "rect": [0, 5, 5, 62]},
      {"kind": "building", "rect": [58, 0, 8, 5]},
      {"kind": "building", "rect": [84, 0, 8, 5]},
      {"kind": "building", "rect": [14, 51, 12, 6], "label": "酒馆"},
      {"kind": "building", "rect": [56, 52, 12, 6], "label": "武器店"},
      {"kind": "house", "rect": [70, 53, 8, 5], "label": "马厩"},
      {"kind": "house", "rect": [57, 43, 7, 5]},
      {"kind": "house", "rect": [67, 43, 7, 5]},
      {"kind": "building", "rect": [32, 42, 10, 6], "label": "道具店"},
      {"kind": "building", "rect": [54, 30, 12, 6], "label": "旅店"},
      {"kind": "building", "rect": [60, 15, 16, 8], "label": "武器库"},
      {"kind": "house", "rect": [80, 17, 12, 8], "label": "东侧高处的房屋"},
      {"kind": "house", "rect": [36, 28, 8, 6]},
      {"kind": "house", "rect": [14, 46, 8, 5]},
      {"kind": "water", "poly": [[13, 64], [13, 60], [27, 58], [41, 59], [56, 60], [71, 60], [97, 61], [100, 61], [100, 67], [71, 67], [56, 66], [41, 65], [27, 64]], "label": "城南水渠", "labelAt": [73, 64]}
    ],
    "paths": [
      {"kind": "main", "pts": [[50, 68], [50, 62], [50, 56], [50, 50], [50, 40], [50, 28], [50, 24], [60, 14], [81, 7]], "label": "过桥沿主街北上至城门"},
      {"kind": "minor", "pts": [[50, 56], [57, 56], [69, 56]], "label": "桥北上岸后往马厩"},
      {"kind": "minor", "pts": [[50, 56], [54, 57]]},
      {"kind": "minor", "pts": [[50, 28], [44, 26]]},
      {"kind": "minor", "pts": [[68, 28], [74, 28]]},
      {"kind": "minor", "pts": [[50, 50], [74, 50]], "label": "武器店北侧小巷"},
      {"kind": "minor", "pts": [[50, 56], [36, 58], [28, 58], [26, 57]], "label": "沿桥北横街往酒馆和码头石阶"},
      {"kind": "minor", "pts": [[36, 58], [37, 54], [34, 51]], "label": "酒馆附近巷子（盾兵与枪兵）"},
      {"kind": "minor", "pts": [[50, 40], [24, 40]], "label": "西街"},
      {"kind": "stairs", "pts": [[24, 40], [12, 34], [10, 24]], "label": "登上西侧城墙"},
      {"kind": "ladder", "pts": [[88, 7], [88, 2]], "label": "北门右侧直梯登墙", "route": {"to": "北城墙塔楼", "steps": ["沿主街上到北门外的石阶顶，在门右侧贴外墙爬直梯。", "登墙后向左，从门洞上方经过，进入左侧塔楼取醒神李子。"], "sources": [{"label": "幻幻OvO实机 · P102 20:43–20:54（门旁直梯与两座塔楼）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=102&t=1243"}], "from": "朱玄城前的门外"}},
      {"kind": "minor", "pts": [[88, 2], [76, 2], [68, 2], [62, 2]], "label": "过北门上方到左侧塔楼"},
      {"kind": "minor", "pts": [[50, 28], [68, 28], [68, 24]], "label": "往武器库"},
      {"kind": "minor", "pts": [[50, 40], [70, 40], [80, 34]], "label": "东街"},
      {"kind": "stairs", "pts": [[80, 34], [86, 26]], "label": "上到东侧高处"},
      {"kind": "stairs", "pts": [[26, 57], [22, 57], [22, 60]], "label": "下石阶到灯旁木码头", "smooth": false},
      {"kind": "boat", "pts": [[22, 60], [34, 62], [50, 63], [70, 64], [85, 64], [98, 64]], "label": "桥下水路往南库砂道", "smooth": false, "route": {"from": "桥西灯旁木码头", "to": "南库砂道", "steps": ["沿桥北的临水横街向西，走下带灯的石阶，在木栈板登船。", "划过城门桥下，从城渠水口进入南库砂道。到城外后沿水向点灯的木码头，靠岸可走到城前帐篷。"], "sources": [{"label": "幻幻OvO实机 · P17 13:13–13:34（石阶登船、过桥、城外靠岸）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=17&t=793"}]}},
      {"kind": "minor", "pts": [[61, 50], [61, 48]], "label": "进西侧民宅取宝箱"},
      {"kind": "minor", "pts": [[81, 7], [88, 7]], "label": "门前沿外墙右转到直梯"}
    ],
    "pois": [
      {"kind": "exit", "at": [50, 68], "to": "southern_ku_sands", "label": "南口（往南库砂道，陆路）", "lp": "r"},
      {"kind": "exit", "at": [81, 7], "to": "castle_ku", "label": "北门（往朱玄城前）", "lp": "b"},
      {"kind": "npc", "at": [69, 56], "label": "马匹出租人", "npc": [3], "lp": "r"},
      {"kind": "weapon", "at": [54, 57], "label": "武器店", "lp": "b"},
      {"kind": "chest", "at": [61, 48], "tr": [0], "lp": "b", "note": "两栋民宅中西侧那栋屋内"},
      {"kind": "tavern", "at": [28, 58], "label": "酒馆", "npc": [5], "lp": "b"},
      {"kind": "npc", "at": [29, 54], "label": "青梅竹马的女孩", "npc": [4], "lp": "t"},
      {"kind": "npc", "at": [40, 55], "label": "屠夫泽托（夜）", "npc": [8], "lp": "t"},
      {"kind": "item", "at": [40, 42], "label": "道具店", "lp": "b"},
      {"kind": "npc", "at": [28, 43], "label": "西侧的居民与库国士兵", "npc": [6], "lp": "b"},
      {"kind": "npc", "at": [10, 26], "label": "尤米（西侧城墙上）", "npc": [1], "lp": "r"},
      {"kind": "save", "at": [50, 24], "label": "北部存档点", "lp": "r"},
      {"kind": "npc", "at": [44, 26], "label": "美香", "npc": [2], "lp": "l"},
      {"kind": "npc", "at": [58, 17], "label": "弁庆（城北）", "npc": [0], "lp": "r"},
      {"kind": "npc", "at": [68, 2], "label": "城墙上的孩子们", "npc": [7], "lp": "b"},
      {"kind": "chest", "at": [62, 2], "tr": [1], "lp": "b", "note": "北门右侧爬直梯，再向左走过门洞上方，到左侧塔楼内取箱。"},
      {"kind": "hidden", "at": [68, 24], "tr": [2], "lp": "l", "note": "打听酒馆西边的药师后出现在北部武器库"},
      {"kind": "npc", "at": [74, 28], "label": "武器库的士兵与军官（夜）", "npc": [9], "lp": "b"},
      {"kind": "inn", "at": [60, 38], "label": "旅店", "lp": "t"},
      {"kind": "hidden", "at": [86, 26], "tr": [3], "lp": "r", "note": "夜间打听酒馆外的神官后，出现在东侧高处的房屋内"},
      {"kind": "npc", "at": [34, 51], "label": "自夸盾兵与骄傲枪兵", "lp": "t", "note": "支线「最强之人」目标；用能使NPC昏倒的地图指令把两人都打倒。相对位置示意。"},
      {"kind": "npc", "at": [58, 26], "label": "偷耳环的盗贼（剧情后）", "lp": "r", "note": "支线「美香的后日谈」：从美香处向东追上盗贼，取回耳环。相对位置示意。"},
      {"kind": "ship", "at": [22, 60], "label": "桥西灯旁木码头", "lp": "l", "note": "临水横街的石阶下有木栈板，可在栈板末端上下船。"},
      {"kind": "exit", "at": [98, 64], "label": "往南库砂道（水路）", "to": "southern_ku_sands", "lp": "t", "dir": "东"}
    ],
    "crossings": [
      {"at": [50, 63], "over": 0, "under": 16, "labelAt": [57, 59], "note": "城南路从桥面过渠，桥下的小船不能在桥面上下船。"}
    ],
    "sources": [
      {"label": "桀呐 · 库国城下町", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "幻幻OvO实机 · P17 1:10–1:34（城南横街与双向水口）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=17&t=70"}
    ]
  },
  "castle_ku": {
    "theme": "castle",
    "size": [120, 70],
    "note": "从城下町登石阶到朱玄城前。广场西侧是财务官所在的宝物库，东侧为五重塔，中央再登台阶进入朱玄城。城内一楼向左是雷精灵石，向右是存档点。沿中央红毯楼梯上二楼，西侧房间有一箱；走东侧楼梯至转角平台，再爬直梯下到屏风旁，可取强韧果实和胧的日记。第5章的立津在王座之间门前。",
    "zones": [
      {"kind": "building", "rect": [4, 30, 20, 16], "label": "西侧建筑（宝物库）"},
      {"kind": "plaza", "circle": [40, 56, 9], "label": "库城入口"},
      {"kind": "room", "rect": [26, 4, 40, 28], "label": "库城 1F"},
      {"kind": "room", "rect": [74, 4, 36, 26], "label": "库城 2F"},
      {"kind": "room", "rect": [88, 0, 16, 9]},
      {"kind": "wall", "rect": [26, 32, 13, 3]},
      {"kind": "wall", "rect": [45, 32, 21, 3]},
      {"kind": "plaza", "rect": [30, 45, 25, 10], "label": "朱玄城外广场", "labelAt": [43, 48]}
    ],
    "paths": [
      {"kind": "main", "pts": [[2, 68], [20, 62], [32, 60], [40, 56], [40, 44]], "label": "登石阶到城前广场"},
      {"kind": "main", "pts": [[40, 44], [42, 36], [42, 32], [44, 26], [46, 18], [46, 10]], "label": "中央石阶进朱玄城，沿红毯向北", "route": {"from": "朱玄城前广场", "to": "朱玄城内", "steps": ["广场左侧进宝物库找财务官，右侧道路通五重塔。", "走中央石阶至上层宫门，进门沿红毯走到大厅。大厅左侧可取雷精灵石，右侧可存档。"], "sources": [{"label": "幻幻OvO实机 · P102 28:06–28:23（宝物库、广场与入城）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=102&t=1686"}]}},
      {"kind": "minor", "pts": [[40, 56], [29, 56], [25, 46], [20, 40]], "label": "跟踪城堡商人进入左侧建筑"},
      {"kind": "minor", "pts": [[20, 40], [12, 42]]},
      {"kind": "minor", "pts": [[44, 26], [30, 24]], "label": "1F 进门左转"},
      {"kind": "minor", "pts": [[30, 24], [27, 30], [19, 30], [12, 34]], "label": "一楼西侧向南进入宝物库上层", "route": {"from": "朱玄城一楼西翼", "to": "暴击戒指宝箱", "steps": ["进朱玄城后，在中央红毯楼梯下向左到一楼西翼。", "沿西翼红柱旁的南侧通道穿门，在宝物库的上层一侧开箱。"], "sources": [{"label": "幻幻OvO实机 · P17 32:28–32:52（进入宝物库上层、开箱、原路返回）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=17&t=1948"}]}},
      {"kind": "minor", "pts": [[44, 26], [54, 26]]},
      {"kind": "minor", "pts": [[46, 18], [52, 18]]},
      {"kind": "minor", "pts": [[40, 44], [34, 44]]},
      {"kind": "stairs", "pts": [[46, 10], [54, 10], [64, 11], [73, 13], [78, 16]], "label": "中央楼梯上 2F"},
      {"kind": "main", "pts": [[78, 16], [90, 16], [96, 16], [96, 12], [96, 6]]},
      {"kind": "minor", "pts": [[78, 16], [80, 13], [80, 8]], "label": "上中央楼梯后沿左侧走廊进西房"},
      {"kind": "ladder", "pts": [[104, 21], [104, 27]], "label": "屏风旁的直梯通下层"},
      {"kind": "minor", "pts": [[104, 27], [107, 27], [109, 25], [107, 22]], "label": "梯脚绕到屏风另一侧取箱和日记"},
      {"kind": "minor", "pts": [[40, 56], [53, 56], [56, 56], [64, 58], [93, 56], [106, 51], [113, 42], [118, 42]], "label": "往五重塔（入口东侧）", "route": {"to": "五重塔", "steps": ["从城下町向北进入库城入口广场，沿东侧道路进塔。"], "sources": [{"label": "ArrPeeGeeZ · 五重塔", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_22.html"}], "from": "库城入口广场"}},
      {"kind": "main", "pts": [[29, 56], [29, 49], [37, 44], [40, 44], [53, 44], [56, 48], [56, 56]], "label": "朱玄城外的环形广场", "smooth": false},
      {"kind": "stairs", "pts": [[96, 16], [100, 18], [104, 21]], "label": "二楼东侧楼梯到转角平台", "route": {"from": "中央楼梯上方", "to": "东侧屏风后的宝箱与日记", "steps": ["从中央楼梯上方往东，沿红毯楼梯下到转角平台，找直梯继续下行。", "在梯脚绕到屏风另一侧。红毯上的宝箱有强韧果实，宝箱左侧矮桌上发光的壶里有胧的日记。"], "sources": [{"label": "幻幻OvO实机 · P102 37:01–37:21（东侧转角、直梯与屏风旁宝箱）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=102&t=2221"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [2, 68], "to": "ku_castle_town", "label": "往城下町", "lp": "r"},
      {"kind": "exit", "at": [118, 42], "to": "five_tiered_tower", "label": "五重塔", "lp": "l"},
      {"kind": "npc", "at": [46, 57], "label": "库城入口的三名女性", "npc": [1], "lp": "r"},
      {"kind": "npc", "at": [34, 44], "label": "受伤的士兵（第1章）", "npc": [0], "lp": "l"},
      {"kind": "npc", "at": [42, 47], "label": "两名卫兵（夜）", "npc": [3], "lp": "r"},
      {"kind": "gate", "at": [42, 36], "label": "城门", "lp": "r"},
      {"kind": "chest", "at": [20, 40], "tr": [0], "lp": "r"},
      {"kind": "npc", "at": [12, 42], "label": "财务官", "npc": [2], "lp": "b"},
      {"kind": "chest", "at": [12, 34], "tr": [1], "lp": "t", "note": "从朱玄城一楼西翼的南侧通道进入宝物库上层。"},
      {"kind": "chest", "at": [30, 24], "tr": [2], "lp": "l"},
      {"kind": "npc", "at": [36, 22], "label": "宰相・库国军官（夜）", "npc": [5, 6], "lp": "t"},
      {"kind": "save", "at": [54, 26], "label": "城内存档点", "lp": "r"},
      {"kind": "npc", "at": [52, 18], "label": "楼梯下的库国士兵", "npc": [4], "lp": "r"},
      {"kind": "stairs", "at": [46, 10], "label": "中央楼梯", "lp": "l"},
      {"kind": "boss", "at": [96, 14], "label": "将军 立津（第5章）", "lp": "r"},
      {"kind": "stairs", "at": [78, 16], "label": "2F", "lp": "b"},
      {"kind": "chest", "at": [80, 8], "tr": [3], "lp": "r"},
      {"kind": "gate", "at": [96, 12], "label": "王座之间大门", "lp": "l"},
      {"kind": "boss", "at": [96, 6], "label": "无间→黑暗之光→魔化无间", "lp": "l"},
      {"kind": "chest", "at": [109, 25], "tr": [4], "lp": "r", "note": "在二楼东侧转角下直梯，绕到屏风右侧的红毯取箱。"},
      {"kind": "hidden", "at": [107, 22], "tr": [5], "label": "胧的日记", "lp": "t", "note": "强韧果实宝箱左侧矮桌上闪光的壶。"},
      {"kind": "save", "at": [53, 56], "label": "朱玄城外存档点", "lp": "b"}
    ],
    "sources": [
      {"label": "桀呐 · 朱玄城外与朱玄城", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 朱玄城外与朱玄城", "url": "https://game8.jp/octopathtraveler2/515313"},
      {"label": "幻幻OvO实机 · P17 32:28–33:24（西翼、二楼西房、右侧直梯及日记）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=17&t=1948"},
      {"label": "幻幻OvO实机 · P102 29:06–29:13（从石阶下到五重塔）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=102&t=1746"},
      {"label": "幻幻OvO实机 · P100 28:03–30:03（立津在王座门前）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=100&t=1683"}
    ]
  },
  "five_tiered_tower": {
    "theme": "tower",
    "size": [120, 70],
    "note": "图上从左下到右上依次表示五层。每层击败守关者后，从其身后的通道上楼。可在两场战斗之间回城补给。顶层战胜祭司丙午神乐后，与塔上的祈祷师交谈，取得咒术师之证、咒术师的祭服和 20000 叶。",
    "zones": [
      {"kind": "room", "rect": [2, 46, 22, 22], "label": "1层"},
      {"kind": "room", "rect": [26, 36, 22, 22], "label": "2层"},
      {"kind": "room", "rect": [50, 26, 22, 22], "label": "3层"},
      {"kind": "room", "rect": [74, 16, 22, 22], "label": "4层"},
      {"kind": "room", "rect": [98, 2, 20, 24], "label": "顶层"}
    ],
    "paths": [
      {"kind": "main", "pts": [[3, 67], [8, 62], [14, 56], [14, 50]], "route": {"to": "五重塔首层", "steps": ["完成光的主线后进入库城，从入口广场的东侧进塔挑战第一层。"], "sources": [{"label": "ArrPeeGeeZ · 五重塔首层", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_39.html"}], "from": "库城入口广场东侧"}, "label": "底层入口至老剑士"},
      {"kind": "stairs", "pts": [[14, 50], [22, 54], [28, 56]], "label": "首层通二层", "smooth": false},
      {"kind": "main", "pts": [[28, 56], [36, 50], [38, 40]], "label": "二层到守关者"},
      {"kind": "stairs", "pts": [[38, 40], [46, 44], [52, 46]], "label": "二层通三层", "smooth": false},
      {"kind": "main", "pts": [[52, 46], [60, 40], [62, 30]], "label": "三层到守关者"},
      {"kind": "stairs", "pts": [[62, 30], [70, 34], [76, 36]], "label": "三层通四层", "smooth": false},
      {"kind": "main", "pts": [[76, 36], [84, 30], [86, 20]], "label": "四层到守关者"},
      {"kind": "stairs", "pts": [[86, 20], [94, 22], [100, 24]], "label": "四层通顶层", "smooth": false},
      {"kind": "main", "pts": [[100, 24], [106, 18], [109, 9]], "label": "顶层到丙午神乐"},
      {"kind": "minor", "pts": [[109, 9], [114, 16]], "label": "顶层挑战奖励", "route": {"from": "顶层守关者", "to": "完成试炼之塔", "steps": ["击败顶层的丙午神乐。", "和塔上的祈祷师对话，领取咒术师之证、咒术师的祭服和 20000 叶。"], "sources": [{"label": "实录 · 0:33–0:55 顶层授证及奖励", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=120&t=33"}, {"label": "首层实录 · 3:20–3:35 获胜后开放上层", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=67&t=200"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [3, 67], "to": "castle_ku", "label": "往库城入口", "lp": "r"},
      {"kind": "boss", "at": [14, 50], "label": "老剑士戈更", "lp": "t"},
      {"kind": "save", "at": [14, 56], "label": "存档点（击败守关者后解锁）", "lp": "l", "note": "每击败一层的守关者，该层就会解锁存档点；位置为示意。"},
      {"kind": "stairs", "at": [22, 54], "label": "楼梯", "lp": "b"},
      {"kind": "boss", "at": [38, 40], "label": "耍蛇人伊查达力", "lp": "t"},
      {"kind": "stairs", "at": [46, 44], "label": "楼梯", "lp": "b"},
      {"kind": "boss", "at": [62, 30], "label": "求道者泰兰", "lp": "t"},
      {"kind": "stairs", "at": [70, 34], "label": "楼梯", "lp": "b"},
      {"kind": "boss", "at": [86, 20], "label": "阿武山座狼", "lp": "t"},
      {"kind": "stairs", "at": [94, 22], "label": "楼梯", "lp": "b"},
      {"kind": "boss", "at": [109, 9], "label": "祭司丙午神乐", "lp": "l"},
      {"kind": "landmark", "at": [114, 16], "label": "咒术师之证", "lp": "b", "note": "同时获得咒术师的祭服与20000叶"},
      {"kind": "gate", "at": [22, 54], "label": "1 层挑战后的通道", "lp": "t", "note": "挑战本层的守关者并获胜后开放。"},
      {"kind": "gate", "at": [46, 44], "label": "2 层挑战后的通道", "lp": "t", "note": "挑战本层的守关者并获胜后开放。"},
      {"kind": "gate", "at": [70, 34], "label": "3 层挑战后的通道", "lp": "t", "note": "挑战本层的守关者并获胜后开放。"},
      {"kind": "gate", "at": [94, 22], "label": "4 层挑战后的通道", "lp": "t", "note": "挑战本层的守关者并获胜后开放。"}
    ],
    "sources": [
      {"label": "Game8 · five_tiered_tower", "url": "https://game8.jp/octopathtraveler2/517239"}
    ]
  }
});
