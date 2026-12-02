OT2.addDetail("cliftlands", {
  "bolderfall": {
    "theme": "city",
    "size": [100, 80],
    "note": "中层西北出城、东端通宅邸前、西南通下层。下层另画一栏，可找酒馆、富商和武器店。宅邸大门后是庭院，入室走东侧窗户。",
    "zones": [
      { "kind": "cliff", "poly": [[14, 0], [42, 0], [42, 20], [32, 23], [20, 14]] },
      { "kind": "cliff", "poly": [[44, 20], [88, 20], [90, 24], [44, 24]] },
      { "kind": "cliff", "poly": [[10, 50], [100, 49], [100, 55], [12, 56]] },
      { "kind": "garden", "rect": [44, 2, 16, 7], "label": "上层·宅邸前" },
      { "kind": "building", "rect": [62, 1, 28, 6], "label": "瑞布斯的宅邸" },
      { "kind": "house", "rect": [19, 26, 8, 6] },
      { "kind": "building", "rect": [30, 27, 12, 7] },
      { "kind": "plaza", "rect": [48, 28, 16, 6], "label": "中层" },
      { "kind": "building", "rect": [70, 25, 14, 8], "label": "东北大宅" },
      { "kind": "building", "rect": [18, 41, 10, 6] },
      { "kind": "house", "rect": [56, 42, 9, 6] },
      { "kind": "house", "rect": [70, 41, 8, 6] },
      { "kind": "room", "rect": [5, 57, 90, 20], "label": "下层（崖下区）" },
      { "kind": "house", "rect": [65, 56, 11, 5] },
      { "kind": "house", "rect": [85, 69, 11, 6] }
    ],
    "paths": [
      { "kind": "main", "pts": [[6, 46], [16, 38], [24, 38], [34, 38], [44, 38], [52, 38], [70, 38], [76, 38], [86, 38]], "smooth": false, "label": "中层主街",
        "route": { "from": "下层楼梯顶", "to": "中层东端",
          "steps": ["从西南的下层换景口上来，沿主街前进", "经过旅店一侧和存档点，向东到宅邸前出口"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔中层、设施与两处区间出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0400.html" }]
        }
      },
      { "kind": "stairs", "pts": [[86, 38], [94, 30], [94, 22]], "smooth": false, "label": "中层东端台阶（往宅邸前）",
        "route": { "from": "中层东端", "to": "宅邸前入口",
          "steps": ["沿中层东边的街道上台阶", "换景到宅邸前广场"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔中层、设施与两处区间出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0400.html" }, { "label": "Hrs-Game · 柏达弗尔宅邸前、铁制头盔与阔剑", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0402.html" }, { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" }]
        }
      },
      { "kind": "main", "pts": [[94, 22], [88, 16], [76, 16], [60, 16], [50, 16]], "smooth": false, "label": "庭院外存档点",
        "route": { "from": "宅邸前入口", "to": "庭院外存档点",
          "steps": ["从换景口进广场", "先到庭院外存档点，再向门卫处走"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔宅邸前、铁制头盔与阔剑", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0402.html" }, { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" }]
        }
      },
      { "kind": "minor", "pts": [[76, 16], [76, 8]], "smooth": false, "label": "宅门门卫",
        "route": { "from": "宅邸前广场", "to": "大门内庭院",
          "steps": ["第1章先去下层武器店附近找富商", "用偷到的信用证明进庭院"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔宅邸前、铁制头盔与阔剑", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0402.html" }, { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" }]
        }
      },
      { "kind": "minor", "pts": [[76, 8], [66, 8]], "smooth": false, "label": "阔剑",
        "route": { "from": "庭院内", "to": "阔剑",
          "steps": ["过门后向左", "找靠崖边的宝箱"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔宅邸前、铁制头盔与阔剑", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0402.html" }, { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[76, 8], [86, 8], [90, 8], [97, 4]], "smooth": false, "label": "绕到宅邸东侧窗户",
        "route": { "from": "庭院内", "to": "宅邸东窗",
          "steps": ["沿庭院往右绕到宅邸侧面", "从窗口进宅邸内部"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔宅邸前、铁制头盔与阔剑", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0402.html" }, { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" }]
        }
      },
      { "kind": "minor", "pts": [[60, 16], [54, 11]], "smooth": false, "label": "存档点北侧",
        "route": { "from": "庭院外存档点", "to": "铁制头盔",
          "steps": ["在庭院外存档点找近旁的树", "到树后由泰里翁开紫箱"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔中层、设施与两处区间出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0400.html" }]
        }
      },
      { "kind": "minor", "pts": [[16, 38], [14, 28], [8, 14], [3, 4]], "smooth": false, "label": "中层北出口",
        "route": { "from": "中层西侧", "to": "北柏达弗尔崖道",
          "steps": ["从主街西部转向道具店附近", "沿贴崖西北路出城"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔中层、设施与两处区间出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0400.html" }]
        }
      },
      { "kind": "minor", "pts": [[24, 38], [25, 32]], "smooth": false, "label": "1,000叶",
        "route": { "from": "中层街道", "to": "1,000叶",
          "steps": ["进中层靠北的贵族民居", "在屋里开箱"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔中层、设施与两处区间出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0400.html" }]
        }
      },
      { "kind": "minor", "pts": [[44, 38], [45, 27], [36, 25]], "smooth": false, "label": "旅店后方",
        "route": { "from": "中层旅店侧", "to": "刺击匕首",
          "steps": ["靠旅店右侧外墙找绕行通路", "到旅店后方开紫箱"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔中层、设施与两处区间出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0400.html" }]
        }
      },
      { "kind": "minor", "pts": [[52, 38], [58, 41], [63, 45]], "smooth": false, "label": "存档点东南（老人堵门）",
        "route": { "from": "中层存档点", "to": "隐藏的猎鹰匕首",
          "steps": ["先向老婆婆打听", "在存档点东南挑战或挑衅让守门老人让路，再进屋取匕首"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔中层、设施与两处区间出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0400.html" }]
        }
      },
      { "kind": "minor", "pts": [[76, 38], [77, 29]], "smooth": false, "label": "大宅里的贵族",
        "route": { "from": "严肃的卫兵", "to": "大宅里的贵族",
          "steps": ["到东北大宅门前跟卫兵说话", "进他身后的屋找开明贵族"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔中层、设施与两处区间出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0400.html" }]
        }
      },
      { "kind": "stairs", "pts": [[6, 46], [4, 54], [8, 60]], "smooth": false, "label": "下层西侧楼梯",
        "route": { "from": "中层西南换景口", "to": "下层",
          "steps": ["从中层西南出口下楼", "到崖下区继续沿街找酒馆与武器店"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔中层、设施与两处区间出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0400.html" }, { "label": "Hrs-Game · 柏达弗尔下层、酒馆与武器店", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0401.html" }, { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" }]
        }
      },
      { "kind": "main", "pts": [[8, 60], [10, 69], [23, 75], [37, 70], [52, 64]], "smooth": false, "label": "酒馆前街道",
        "route": { "from": "崖下区北口", "to": "酒馆前街道",
          "steps": ["下层换景后先沿西边走下坡并向东绕回", "到下层左右道路分岔"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔下层、酒馆与武器店", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0401.html" }, { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" }]
        }
      },
      { "kind": "main", "pts": [[52, 64], [61, 64], [68, 61]], "smooth": false, "label": "崖下区木步道",
        "route": { "from": "崖下区路口", "to": "酒馆侧",
          "steps": ["由下层分岔向东沿连接步道", "先到下层酒馆附近"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔下层、酒馆与武器店", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0401.html" }, { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" }]
        }
      },
      { "kind": "main", "pts": [[68, 61], [79, 61], [87, 65], [91, 71]], "smooth": false, "label": "武器店前富商",
        "route": { "from": "酒馆侧", "to": "武器店前富商",
          "steps": ["沿酒馆右边道路继续往东走", "沿台阶下去到武器店门前，完成剧情偷取"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔下层、酒馆与武器店", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0401.html" }, { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" }]
        }
      },
      { "kind": "minor", "pts": [[52, 64], [49, 69], [45, 71]], "smooth": false, "label": "老佣兵所在民居",
        "route": { "from": "崖下区路口", "to": "老佣兵所在民居",
          "steps": ["从下层道路分岔走民居侧路", "走到屋门处进屋"],
          "sources": [{ "label": "Hrs-Game · 柏达弗尔下层、酒馆与武器店", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0401.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [3, 4], "to": "north_bolderfall_pass", "label": "中层北出口（往北柏达弗尔崖道）", "dir": "西北", "lp": "r" },
      { "kind": "exit", "at": [97, 4], "to": "ravus_manor", "label": "东侧窗户（潜入宅邸）", "dir": "东北", "lp": "l" },
      { "kind": "gate", "at": [76, 12], "label": "宅邸大门", "note": "第1章出示信用证明书（介绍信）后才能进门；剧情后大门不再开放。", "lp": "l" },
      { "kind": "chest", "at": [66, 8], "tr": [4], "note": "出示信用证明通过宅门后，从庭院内走左支，沿宅邸外的崖边开箱。", "lp": "l" },
      { "kind": "hidden", "at": [86, 8], "tr": [5], "label": "隐藏：战矛（大门内）", "note": "在宅门前向谈及妻儿的守卫探听，然后到门内庭院拾取。", "lp": "b" },
      { "kind": "chest_purple", "at": [54, 11], "tr": [3], "note": "出中层东口到宅邸前，在庭院外存档点旁的树后用泰里翁开锁。", "lp": "b" },
      { "kind": "save", "at": [60, 16], "label": "存档点", "lp": "b" },
      { "kind": "npc", "at": [70, 17], "label": "警卫队长", "npc": [11], "note": "挑战强度9，前期勿挑战。", "lp": "b" },
      { "kind": "npc", "at": [84, 17], "label": "希斯柯特（第4章后）", "npc": [12], "lp": "b" },
      { "kind": "hidden", "at": [50, 16], "tr": [6], "label": "看门狗处隐藏物", "note": "向庭院周围三条看门狗分别探听，在宅邸前地面拾取；地图合并为一处图点。", "lp": "b" },
      { "kind": "npc", "at": [12, 22], "label": "镇民（新武器情报）", "npc": [4], "note": "泰里翁附近的镇民，探听后商店追加新武器；位置为示意。", "lp": "r" },
      { "kind": "chest_red", "at": [25, 31], "tr": [0], "note": "上到中层，进靠北侧的贵族民居，在屋内取钱箱。", "lp": "l" },
      { "kind": "item", "at": [22, 40], "label": "道具店", "lp": "b" },
      { "kind": "inn", "at": [36, 36], "label": "旅店", "lp": "t" },
      { "kind": "chest_purple", "at": [36, 25], "tr": [1], "note": "从中层旅店右侧沿外墙绕到屋后，用泰里翁开紫箱。", "lp": "t" },
      { "kind": "save", "at": [52, 38], "label": "存档点", "lp": "t" },
      { "kind": "npc", "at": [46, 40], "label": "老婆婆", "npc": [5], "note": "探听得猎鹰匕首的隐藏位置。", "lp": "b" },
      { "kind": "npc", "at": [58, 41], "label": "老人（堵门）", "npc": [6], "note": "需用挑衅/挑战等方式让他让开。", "lp": "r" },
      { "kind": "hidden", "at": [63, 46], "tr": [2], "label": "猎鹰匕首（屋内）", "lp": "r", "note": "先向中层老婆婆探听，再到存档点东南屋前挑战或挑衅挡门老人，进屋拾取。" },
      { "kind": "npc", "at": [66, 36], "label": "骄傲的收藏家", "npc": [2], "lp": "t" },
      { "kind": "npc", "at": [77, 36], "label": "严肃的卫兵", "npc": [1], "note": "东北大宅门口；支线「谋反的火种」委托人。", "lp": "b" },
      { "kind": "npc", "at": [77, 29], "label": "开明的贵族（宅内）", "npc": [10], "lp": "r" },
      { "kind": "npc", "at": [86, 41], "label": "勤劳的丈夫", "npc": [3], "note": "位置为示意。", "lp": "b" },
      { "kind": "tavern", "at": [68, 61], "label": "酒馆（泰里翁起点）", "lp": "b" },
      { "kind": "npc", "at": [52, 64], "label": "老练的盗贼", "npc": [8], "lp": "t" },
      { "kind": "weapon", "at": [91, 71], "label": "武器防具店", "lp": "b" },
      { "kind": "npc", "at": [87, 65], "label": "富商（偷介绍信）", "npc": [0], "note": "武器店前，第1章剧情必偷信用证明书。", "lp": "t" },
      { "kind": "npc", "at": [60, 65], "label": "找蛋的女孩艾蜜莉", "note": "泰里翁第1章后出现；下层木步道附近。", "lp": "t" },
      { "kind": "npc", "at": [45, 71], "label": "老佣兵（屋内）", "npc": [7], "lp": "b" },
      { "kind": "npc", "at": [37, 70], "label": "贫民革命家（第1章后）", "npc": [9], "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 柏达弗尔中层、设施与两处区间出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0400.html" },
      { "label": "Hrs-Game · 柏达弗尔下层、酒馆与武器店", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0401.html" },
      { "label": "Hrs-Game · 柏达弗尔宅邸前、铁制头盔与阔剑", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0402.html" },
      { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "中层、下层和宅邸前为三张游戏画面，合绘。部分支线和屋内图点按资料区域定位。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [16, 38], "roads": [0, 7], "note": "向西北出城，向西南下到崖下区，向东走中层。" },
      { "label": "B", "at": [52, 64], "roads": [13, 14, 16], "note": "去下层酒馆、武器店，或转进民居。" }
    ]
  },
  "ravus_manor": {
    "theme": "manor",
    "size": [120, 70],
    "note": "东侧窗户进入本馆。先走入口楼梯与西侧书房，再由中央楼梯上二楼过西门。后馆从左侧上楼，沿走廊绕到Boss前再下楼。",
    "zones": [
      { "kind": "room", "rect": [2, 38, 56, 30], "label": "本馆 1F" },
      { "kind": "room", "rect": [2, 4, 56, 30], "label": "本馆 2F" },
      { "kind": "room", "rect": [62, 4, 56, 30], "label": "后馆一层（入口段）" },
      { "kind": "room", "rect": [62, 38, 56, 30], "label": "后馆二楼与Boss下层" },
      { "kind": "room", "rect": [104, 54, 14, 13], "label": "Boss层" },
      { "kind": "room", "rect": [106, 14, 10, 10] }
    ],
    "paths": [
      { "kind": "main", "pts": [[12, 68], [20, 62], [28, 60]], "smooth": false, "label": "入口大厅",
        "route": { "from": "东侧窗户", "to": "入口大厅",
          "steps": ["从窗户进到本馆底层", "沿一层连廊入内"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "minor", "pts": [[28, 60], [14, 56], [6, 48]], "smooth": false, "label": "一层一路向西（书架）",
        "route": { "from": "入口大厅", "to": "书房SP恢复的李子",
          "steps": ["留在本馆一层向西走", "进入最左侧书房，靠书架取箱"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }, { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[28, 60], [46, 60], [52, 50]], "smooth": false, "label": "第一段楼梯",
        "route": { "from": "入口大厅", "to": "第一段楼梯",
          "steps": ["转到靠东侧，一直沿一层走廊", "走到入门时附近的向上楼梯"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "stairs", "pts": [[52, 50], [52, 28]], "smooth": false, "label": "入口右侧楼梯",
        "route": { "from": "本馆入口楼梯底", "to": "本馆入口楼梯顶",
          "steps": ["沿第一段楼梯上二楼", "沿楼上回廊走到尽头"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "minor", "pts": [[52, 28], [52, 16], [46, 10]], "smooth": false, "label": "上楼后尽头房间",
        "route": { "from": "本馆入口楼梯顶", "to": "房间内HP恢复的葡萄",
          "steps": ["进入二楼最靠右的房间", "在床旁取箱"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "main", "pts": [[28, 60], [28, 46]], "smooth": false, "label": "本馆中央楼梯",
        "route": { "from": "入口大厅", "to": "本馆中央楼梯",
          "steps": ["从一层书房返回大厅", "走到中央楼梯而非入口旁楼梯"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "stairs", "pts": [[28, 46], [28, 30]], "smooth": false, "label": "中央楼梯",
        "route": { "from": "本馆中央楼梯底", "to": "本馆中央楼梯顶",
          "steps": ["上中央楼梯到本馆二楼", "沿楼上走廊向西"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "main", "pts": [[28, 30], [28, 18], [12, 18]], "smooth": false, "label": "本馆西门",
        "route": { "from": "本馆中央楼梯顶", "to": "本馆西门",
          "steps": ["沿二楼向西穿过连廊", "到连接后馆的门前"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "minor", "pts": [[12, 18], [8, 26]], "smooth": false, "label": "西侧门前左侧死路",
        "route": { "from": "本馆西门外", "to": "800叶",
          "steps": ["在进门前继续向左", "沿阳台边走到尽头，打开红色钱箱"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "main", "pts": [[12, 18], [6, 10], [6, 2], [60, 2], [66, 8]], "smooth": false, "label": "穿过西门",
        "route": { "from": "本馆西门", "to": "后馆一层",
          "steps": ["穿过西门换景", "在后馆一层入口分辨上下两条道路"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "main", "pts": [[66, 8], [76, 12], [100, 12], [111, 19]], "smooth": false, "label": "新区域向东（最东侧小房间）",
        "route": { "from": "后馆一层西端", "to": "疾风之服",
          "steps": ["暂时留在同一层继续向东", "在最右小房间用泰里翁开紫箱"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }, { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[76, 12], [70, 24], [68, 44]], "smooth": false, "label": "新区域左侧上楼",
        "route": { "from": "后馆一层西段", "to": "后馆二层西段",
          "steps": ["从一层紫箱返回靠左的楼梯", "上楼后沿走廊向右"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "main", "pts": [[68, 44], [74, 45], [86, 48], [104, 48]], "smooth": false, "label": "后馆二层东段",
        "route": { "from": "后馆二层西段", "to": "后馆二层东段",
          "steps": ["上楼后沿走廊东行", "看清二段房间和下行楼梯"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "minor", "pts": [[104, 48], [110, 50]], "smooth": false, "label": "第二个房间过拐角",
        "route": { "from": "后馆二层东段", "to": "第二处HP恢复的葡萄",
          "steps": ["沿走廊进有两部分的房间", "绕过拐角找到普通箱"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "minor", "pts": [[74, 45], [78, 41], [114, 41]], "smooth": false, "label": "上方通路走到底",
        "route": { "from": "后馆二层侧门", "to": "增强SP的坚果",
          "steps": ["沿上方阳台一直走到东端", "龙石房上方的紫箱用泰里翁开锁"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "stairs", "pts": [[86, 48], [86, 60]], "smooth": false, "label": "通往存档点的楼梯",
        "route": { "from": "后馆二层东段", "to": "Boss区楼梯下方",
          "steps": ["从东侧楼上走廊下楼", "到后馆低层，先看楼梯底下"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 60], [80, 63]], "smooth": false, "label": "楼梯下方",
        "route": { "from": "Boss段阶梯脚", "to": "混乱瓶",
          "steps": ["保持在下楼后的低层", "向楼梯下方回头开箱"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "main", "pts": [[86, 60], [96, 62], [112, 62]], "smooth": false, "label": "希斯柯特",
        "route": { "from": "后馆主楼梯底", "to": "希斯柯特",
          "steps": ["先到行商和存档点，备好补给", "走进龙石房调查龙石触发战斗"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      },
      { "kind": "minor", "pts": [[96, 62], [96, 68]], "smooth": false, "label": "行商",
        "route": { "from": "后馆存档点", "to": "行商",
          "steps": ["在进龙石房前转入存档点旁木道", "找行商购买补给"],
          "sources": [{ "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [12, 68], "to": "bolderfall", "label": "东侧窗户（往宅邸前）", "dir": "西南", "lp": "r" },
      { "kind": "landmark", "at": [28, 60], "label": "入口大厅", "lp": "b" },
      { "kind": "chest", "at": [6, 48], "tr": [0], "note": "走本馆一层到最左侧书房，箱子在书架旁。", "lp": "r" },
      { "kind": "chest", "at": [46, 10], "tr": [1], "note": "进窗后上第一段楼梯，到本馆二楼靠右尽头的房间，在床边取箱。", "lp": "l" },
      { "kind": "chest_red", "at": [8, 26], "tr": [2], "lp": "r", "note": "上本馆中央楼梯，沿二楼走廊向西。在进入后馆的西门前向左走到阳台尽头，打开红色钱箱。" },
      { "kind": "gate", "at": [12, 18], "label": "西门", "lp": "t" },
      { "kind": "chest_purple", "at": [111, 19], "tr": [3], "note": "从西门进后馆，留在同层走到最右端小房间，需泰里翁开锁。", "lp": "b" },
      { "kind": "chest", "at": [110, 50], "tr": [4], "lp": "b", "note": "从后馆西端上楼，沿右侧走廊到二段房间外，绕过拐角找箱。" },
      { "kind": "chest_purple", "at": [114, 41], "tr": [5], "lp": "l", "note": "在后馆二楼沿上方走廊到最东端阳台，开龙石房上方的紫箱。" },
      { "kind": "chest", "at": [80, 63], "tr": [6], "lp": "l", "note": "由后馆楼上沿通往行商的楼梯下楼，在楼梯下方回头取箱。" },
      { "kind": "save", "at": [96, 62], "label": "存档点", "lp": "t" },
      { "kind": "peddler", "at": [96, 68], "label": "行商", "npc": [0], "lp": "r" },
      { "kind": "boss", "at": [112, 62], "label": "希斯柯特", "note": "调查紫色龙石触发战斗，同时登场瑞布斯的士兵。", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 瑞布斯的宅邸、两部分楼层与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0403.html" },
      { "label": "ArrPeeGeeZ · 泰里翁第1章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "走法按攻略与实走记录核对，分区为方便阅读而展开。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [28, 60], "roads": [0, 1, 2, 5], "note": "西去书房，东侧近窗楼梯去葡萄，主楼梯通二楼西门。" },
      { "label": "B", "at": [76, 12], "roads": [10, 11], "note": "继续向东到后馆一层紫箱，走左侧楼梯上二层。" },
      { "label": "C", "at": [86, 48], "roads": [12, 15], "note": "楼梯下到存档点与龙石房。" }
    ]
  },
  "north_bolderfall_pass": {
    "theme": "mountain",
    "size": [139, 83],
    "note": "从东侧柏达弗尔出城，沿路向西到三岔：向北经存档点去西希·沃尔基森道，向西跨北桥后下坡，再过第二座桥到南柏达弗尔崖道。",
    "zones": [
      { "kind": "pit", "poly": [[77, 27], [101, 25], [91, 48], [78, 47]] },
      { "kind": "pit", "poly": [[54, 54], [62, 52], [62, 59], [54, 61]] },
      { "kind": "cliff", "rect": [33, 38, 14, 28], "label": "西岸崖壁" }
    ],
    "paths": [
      { "kind": "main", "pts": [[128, 56], [123, 45], [116, 37], [110, 37], [104, 23]], "smooth": false, "label": "柏达弗尔出城路",
        "route": { "from": "柏达弗尔出口", "to": "北桥东三岔",
          "steps": ["出城向西沿弯道下行", "经过克里斯后沿岩壁转北到三岔"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "main", "pts": [[104, 23], [99, 19], [91, 17], [87, 7]], "smooth": false, "label": "森林出口路",
        "route": { "from": "北桥东三岔", "to": "西希·沃尔基森道",
          "steps": ["路口沿靠北的坡上行", "经过存档点后继续向北出图"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "main", "pts": [[70, 44], [73, 49], [68, 53], [64, 54]], "smooth": false, "label": "西岸下坡",
        "route": { "from": "北桥西头", "to": "南桥东头",
          "steps": ["沿西侧斜坡向南", "在短桥前找到通往复活的橄榄的崖脚岔路"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "minor", "pts": [[110, 37], [102, 44], [95, 41]], "smooth": false, "label": "城外崖脚葡萄",
        "route": { "from": "克里斯附近主路", "to": "HP恢复的葡萄",
          "steps": ["在城外路折北前向左下坡", "沿崖脚回弯找箱"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[70, 44], [65, 35], [56, 33], [46, 35]], "smooth": false, "label": "贴壁进崖上箱",
        "route": { "from": "北桥西头", "to": "1,000叶",
          "steps": ["过北桥后在西端沿岩壁找左手窄路", "向西走到小台地的箱子"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "minor", "pts": [[64, 54], [70, 57], [78, 65], [75, 68]], "smooth": false, "label": "南桥前崖脚岔道",
        "route": { "from": "南桥东头", "to": "复活的橄榄",
          "steps": ["在南桥东头下短坡", "绕到岩石末端的箱子"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[70, 44], [85, 38], [97, 30], [104, 23]], "smooth": false, "label": "北桥",
        "route": { "from": "北桥西头", "to": "北桥东三岔",
          "steps": ["走长木桥越过断谷", "两岸的出口在不同方向"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "bridge", "pts": [[64, 54], [64, 59], [55, 59]], "smooth": false, "label": "南桥",
        "route": { "from": "南桥东头", "to": "南桥西坡",
          "steps": ["从复活的橄榄岔口过短木桥", "沿西侧坡道走到南柏达弗尔崖道入口"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "main", "pts": [[55, 59], [49, 67], [45, 77]], "smooth": false, "label": "南桥西坡",
        "route": { "from": "南桥西头", "to": "南柏达弗尔崖道",
          "steps": ["从西桥头沿回弯向南下坡", "走到画面南端进南崖道"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [128, 56], "to": "bolderfall", "label": "往柏达弗尔", "dir": "东", "lp": "l" },
      { "kind": "exit", "at": [87, 7], "to": "woodlands/west_swarkii_trail", "label": "往西希·沃尔基森道", "dir": "北", "lp": "l" },
      { "kind": "exit", "at": [45, 77], "to": "south_bolderfall_pass", "label": "往南柏达弗尔崖道", "dir": "南", "lp": "l" },
      { "kind": "landmark", "at": [104, 23], "label": "北桥东侧三岔", "lp": "b" },
      { "kind": "chest", "at": [46, 35], "tr": [0], "note": "从城外三岔向西过北桥，沿西岸岩壁找通往高处木箱的窄路。", "lp": "t" },
      { "kind": "chest", "at": [95, 41], "tr": [1], "note": "从柏达弗尔出城后，在主路向北拐弯前向左下坡，绕崖脚到箱子。", "lp": "r" },
      { "kind": "chest", "at": [75, 68], "tr": [2], "note": "从南柏达弗尔崖道进图后，在第一座短桥对岸走下短坡，沿崖脚找到箱子。", "lp": "l" },
      { "kind": "npc", "at": [112, 32], "label": "受伤的旅行青年", "note": "仅泰里翁开局、第1章完成后出现，支线「旅行青年」；位置为示意。", "lp": "b" },
      { "kind": "landmark", "at": [64, 54], "label": "南桥东侧岔口", "lp": "t" },
      { "kind": "save", "at": [91, 17], "label": "存档点", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" },
      { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "依攻略图和实走顺序绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [104, 23], "roads": [0, 1, 6], "note": "向北到存档点与森林出口，过西桥下坡到南崖道。" },
      { "label": "B", "at": [64, 54], "roads": [2, 5, 7], "note": "过南桥出图，向东下短坡取复活的橄榄。" }
    ]
  },
  "south_bolderfall_pass": {
    "theme": "mountain",
    "size": [124, 87],
    "note": "北口一进图就是存档路口。西路去库欧利克雷斯特，南侧盘山路去西库利亚布鲁克川道。过东侧木桥后可上崖角，也可连续下坡，到河边岩壁的鸟葬洞窟。",
    "zones": [
      { "kind": "pit", "poly": [[55, 13], [71, 13], [74, 23], [57, 30], [50, 31]] },
      { "kind": "water", "poly": [[64, 45], [68, 51], [67, 56], [59, 59], [47, 59], [54, 54], [58, 50]], "label": "谷底水面" },
      { "kind": "cliff", "rect": [38, 47, 16, 8], "label": "下方崖壁" }
    ],
    "paths": [
      { "kind": "main", "pts": [[46, 6], [46, 13], [50, 18]], "smooth": false, "label": "北口至存档点",
        "route": { "from": "北柏达弗尔崖道", "to": "存档路口",
          "steps": ["进图沿短路下行", "到存档点确认三处分支"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "bridge", "pts": [[50, 18], [76, 18]], "smooth": false, "label": "东侧木桥",
        "route": { "from": "存档路口", "to": "桥东岔口",
          "steps": ["沿木桥向东跨过峡谷", "在东端分辨上崖和下谷两个方向"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "main", "pts": [[50, 18], [46, 29], [35, 35], [31, 43]], "smooth": false, "label": "存档点南坡",
        "route": { "from": "存档路口", "to": "盘山长路",
          "steps": ["从存档点朝下离开桥面高度", "顺坡往南到盘曲崖道入口"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "main", "pts": [[50, 18], [24, 18], [7, 18]], "smooth": false, "label": "西侧主道",
        "route": { "from": "存档路口", "to": "南库欧利克雷斯特崖道",
          "steps": ["留在存档点一侧", "沿平路向西至出口"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "main", "pts": [[31, 43], [20, 54], [30, 62], [75, 62], [87, 70], [67, 77], [44, 77], [35, 81]], "smooth": false, "label": "库利亚布鲁克盘山道",
        "route": { "from": "存档点南坡", "to": "西库利亚布鲁克川道",
          "steps": ["一路沿南侧之字山道绕边向下", "走至南端出口"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "stairs", "pts": [[76, 18], [83, 26], [108, 34], [108, 38], [88, 36], [80, 36], [81, 51], [71, 53], [71, 43]], "smooth": false, "label": "东岸连续下坡",
        "route": { "from": "东桥东头", "to": "鸟葬洞窟",
          "steps": ["过桥后从岔口向南", "连续走完回头坡和木步道岔口", "谷底绕岩壁内弯进洞"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "stairs", "pts": [[76, 18], [81, 14], [84, 8]], "smooth": false, "label": "北侧崖顶",
        "route": { "from": "东桥东头", "to": "风之精灵石",
          "steps": ["过桥后走拱门下向上的坡", "转向悬崖边尽头"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[30, 62], [24, 66]], "smooth": false, "label": "贴崖取HP恢复的葡萄",
        "route": { "from": "盘山道路回弯", "to": "HP恢复的葡萄",
          "steps": ["沿南向盘山道走到转东回弯", "沿里侧短岔路到箱"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }]
        }
      },
      { "kind": "minor", "pts": [[88, 36], [91, 44], [100, 51]], "smooth": false, "label": "下坡旁木平台",
        "route": { "from": "东岸下坡中段", "to": "SP恢复的李子（大）",
          "steps": ["去洞窟的途中走南侧木步道", "到平台尽头开箱，再返回斜坡"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[50, 18], [54, 22]], "smooth": false, "label": "存档点旁取药草",
        "route": { "from": "存档路口", "to": "睡眠治疗药草",
          "steps": ["在存档点旁找到桥头", "木箱就在上桥前同一侧"],
          "sources": [{ "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" }, { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [46, 6], "to": "north_bolderfall_pass", "label": "往北柏达弗尔崖道", "dir": "北", "lp": "r" },
      { "kind": "exit", "at": [7, 18], "to": "south_quarrycrest_pass", "label": "往南库欧利克雷斯特崖道", "dir": "西", "lp": "r" },
      { "kind": "exit", "at": [35, 81], "to": "riverlands/west_clearbrook_traverse", "label": "往西库利亚布鲁克川道", "dir": "南", "lp": "r" },
      { "kind": "exit", "at": [71, 43], "to": "carrion_caves", "label": "鸟葬洞窟（谷底岩壁后）", "dir": "东", "lp": "l" },
      { "kind": "landmark", "at": [64, 18], "label": "存档点以东的木桥", "lp": "b" },
      { "kind": "chest", "at": [84, 8], "tr": [3], "note": "由存档点向东过桥，走拱门下的小坡向上，再转向崖边尽头。", "lp": "r" },
      { "kind": "chest", "at": [24, 66], "tr": [0], "note": "从存档点沿南向盘山道去西库利亚布鲁克，过第一个大回弯后沿崖脚短岔取箱。", "lp": "r" },
      { "kind": "chest", "at": [54, 22], "tr": [1], "note": "北口进图到存档点，在往东的桥头旁开箱。", "lp": "l" },
      { "kind": "chest", "at": [100, 51], "tr": [2], "note": "过存档点东桥后向南下坡，沿南侧第一段木步道到尽头的箱子。", "lp": "l" },
      { "kind": "save", "at": [47, 16], "label": "存档点", "lp": "t" },
      { "kind": "landmark", "at": [76, 18], "label": "东桥岔口", "lp": "t" },
      { "kind": "landmark", "at": [88, 36], "label": "下坡木步道岔口", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 南北柏达弗尔崖道、桥梁和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0404.html" },
      { "label": "ArrPeeGeeZ · 南北柏达弗尔崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "北口到盘山路、东桥和谷底走法参考攻略图与实走记录，谷底水边按实走文字示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [50, 18], "roads": [0, 1, 2, 3, 9], "note": "西至库欧利克雷斯特，南至西库利亚布鲁克，过东桥去洞窟。" },
      { "label": "B", "at": [76, 18], "roads": [1, 5, 6], "note": "上坡取精灵石，向南下谷底到洞窟。" }
    ]
  },
  "carrion_caves": {
    "theme": "cave",
    "size": [122, 88],
    "note": "西南洞口进来后可在下层向东绕到紫箱和东端高坡，也可从首个岔口走西侧捷径直达存档点附近。亚耶罗巴特位于存档点西北方。",
    "zones": [
      { "kind": "rock", "poly": [[49, 40], [68, 39], [78, 54], [71, 60], [51, 64], [53, 59]] },
      { "kind": "room", "rect": [23, 12, 13, 16], "label": "Boss空地" }
    ],
    "paths": [
      { "kind": "main", "pts": [[8, 78], [25, 72], [32, 65]], "smooth": false, "label": "洞口上行",
        "route": { "from": "西南洞口", "to": "入口岔口",
          "steps": ["从洞口向东北上行", "到下层主路的第一次分岔"],
          "sources": [{ "label": "Hrs-Game · 鸟葬洞窟、岔路和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0414.html" }, { "label": "ArrPeeGeeZ · 鸟葬洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-carrion.html" }]
        }
      },
      { "kind": "main", "pts": [[32, 65], [46, 70], [61, 68], [76, 67], [87, 59], [88, 53]], "smooth": false, "label": "下层向东回环",
        "route": { "from": "入口岔口", "to": "东侧岔口",
          "steps": ["先沿下路向东绕过岩块", "走到东侧连接紫箱与上层通路的路口"],
          "sources": [{ "label": "Hrs-Game · 鸟葬洞窟、岔路和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0414.html" }, { "label": "ArrPeeGeeZ · 鸟葬洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-carrion.html" }]
        }
      },
      { "kind": "main", "pts": [[88, 53], [79, 43], [65, 35], [49, 33], [45, 24], [31, 22]], "smooth": false, "label": "东路回存档点",
        "route": { "from": "东侧岔口", "to": "亚耶罗巴特",
          "steps": ["紫箱岔口向北后沿横向回路转西", "找存档点，左上进Boss空地"],
          "sources": [{ "label": "Hrs-Game · 鸟葬洞窟、岔路和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0414.html" }, { "label": "ArrPeeGeeZ · 鸟葬洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-carrion.html" }]
        }
      },
      { "kind": "minor", "pts": [[44, 48], [26, 47], [9, 48]], "smooth": false, "label": "岩柱后短岔",
        "route": { "from": "西路岩柱岔口", "to": "复活的橄榄（大）",
          "steps": ["从存档点向南到西侧回路", "留意左手岩柱背后的短路"],
          "sources": [{ "label": "Hrs-Game · 鸟葬洞窟、岔路和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0414.html" }, { "label": "ArrPeeGeeZ · 鸟葬洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-carrion.html" }]
        }
      },
      { "kind": "minor", "pts": [[88, 53], [97, 62], [112, 73]], "smooth": false, "label": "东南紫箱岔路",
        "route": { "from": "东侧岔口", "to": "增强物防的坚果",
          "steps": ["沿洞内下层一路跨到东边", "往东南转入尽头，用泰里翁开紫箱"],
          "sources": [{ "label": "Hrs-Game · 鸟葬洞窟、岔路和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0414.html" }, { "label": "ArrPeeGeeZ · 鸟葬洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-carrion.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[45, 24], [59, 23], [76, 16], [88, 12], [95, 13]], "smooth": false, "label": "存档点右侧上坡",
        "route": { "from": "存档点", "to": "6,000叶",
          "steps": ["从存档点右手爬坡", "沿上沿石道走到最东端的箱"],
          "sources": [{ "label": "Hrs-Game · 鸟葬洞窟、岔路和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0414.html" }, { "label": "ArrPeeGeeZ · 鸟葬洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-carrion.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[65, 35], [78, 31], [83, 26], [100, 29]], "smooth": false, "label": "东北窄路",
        "route": { "from": "东侧上层回路", "to": "SP恢复的李子（大）",
          "steps": ["从东南紫箱路口北上", "到西向回路的岔口后保留向右，在斜坡尽头取箱"],
          "sources": [{ "label": "Hrs-Game · 鸟葬洞窟、岔路和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0414.html" }, { "label": "ArrPeeGeeZ · 鸟葬洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-carrion.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[31, 22], [32, 13]], "smooth": false, "label": "Boss空地深处",
        "route": { "from": "亚耶罗巴特", "to": "魔力之斧",
          "steps": ["远处有危机感提示", "击败Boss后继续到空地尽头开箱"],
          "sources": [{ "label": "Hrs-Game · 鸟葬洞窟、岔路和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0414.html" }, { "label": "ArrPeeGeeZ · 鸟葬洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-carrion.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[32, 65], [49, 58], [44, 48], [49, 33]], "smooth": false, "label": "西侧近路",
        "route": { "from": "入口岔口", "to": "上层回路",
          "steps": ["入口分岔处向北沿岩壁绕行", "经岩柱附近往上层，接回存档点道路"],
          "sources": [{ "label": "Hrs-Game · 鸟葬洞窟、岔路和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0414.html" }, { "label": "ArrPeeGeeZ · 鸟葬洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-carrion.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [8, 78], "to": "south_bolderfall_pass", "label": "洞口（往南柏达弗尔崖道）", "dir": "西南", "lp": "r" },
      { "kind": "chest_purple", "at": [112, 73], "tr": [0], "note": "从西南入口走下层长环路到东侧，转向东南尽头用泰里翁开紫箱。", "lp": "r" },
      { "kind": "chest", "at": [9, 48], "tr": [1], "note": "从存档点向南走至西侧岩柱岔口，沿左边短岔绕到岩柱背后。", "lp": "b" },
      { "kind": "chest_red", "at": [95, 13], "tr": [2], "note": "从存档点右侧沿斜坡上行，走洞穴北缘长道到箱。", "lp": "r" },
      { "kind": "chest", "at": [100, 29], "tr": [3], "note": "从东南紫箱岔口往北，在西向回路的岔口保持向东，沿东北坡道到尽头。", "lp": "r" },
      { "kind": "landmark", "at": [44, 48], "label": "西路岩柱岔口", "lp": "t" },
      { "kind": "danger", "at": [79, 48], "label": "猛禽出没的东侧弯道", "lp": "b" },
      { "kind": "save", "at": [45, 24], "label": "存档点", "lp": "r" },
      { "kind": "boss", "at": [31, 22], "label": "亚耶罗巴特", "lp": "l" },
      { "kind": "chest_red", "at": [32, 13], "tr": [4], "note": "由存档点向西北进入Boss空地，击败亚耶罗巴特后再向深处开箱。", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 鸟葬洞窟、岔路和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0414.html" },
      { "label": "ArrPeeGeeZ · 鸟葬洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-carrion.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "依攻略图和实走顺序绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [32, 65], "roads": [0, 1, 8], "note": "沿下层长路绕去东南紫箱，西侧近路通存档点。" },
      { "label": "B", "at": [65, 35], "roads": [2, 6], "note": "东段沿上方窄路到李子箱，向西回存档点。" }
    ]
  }
});
OT2.addDetail("cliftlands", {
  "quarrycrest": {
    "theme": "town",
    "size": [100, 80],
    "note": "南端是城镇入口；沿低处到街中央存档点，沿西侧主路去莫洛克宅邸，沿旅店后方的坡道上矿区。赛拉斯第2章由旅店旁的北侧口下水道。",
    "zones": [
      { "kind": "building", "rect": [82, 39, 9, 8], "label": "旅店" },
      { "kind": "house", "rect": [41, 37, 8, 8], "label": "看守屋" },
      { "kind": "house", "rect": [57, 8, 9, 7], "label": "奥黛特家" },
      { "kind": "house", "rect": [46, 27, 8, 6] },
      { "kind": "plaza", "rect": [35, 55, 24, 10], "label": "入口广场" }
    ],
    "paths": [
      { "kind": "main", "pts": [[24, 74], [24, 66], [36, 61], [53, 61]], "smooth": false, "label": "入口低坡",
        "route": { "from": "南崖道入口", "to": "镇口广场",
          "steps": ["自画面南端进入后沿坡走进广场", "注意入口附近根迪和镇民"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }]
        }
      },
      { "kind": "main", "pts": [[53, 61], [64, 56], [71, 53], [66, 46], [57, 42]], "smooth": false, "label": "镇中央街道",
        "route": { "from": "镇口广场", "to": "城镇存档点",
          "steps": ["从广场往街道中心走", "确认存档点和前往旅店的岔路"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }]
        }
      },
      { "kind": "main", "pts": [[57, 42], [47, 42], [39, 36], [28, 34], [15, 31], [7, 29]], "smooth": false, "label": "西端出口",
        "route": { "from": "城镇存档点", "to": "莫洛克宅邸山路",
          "steps": ["从存档点向西经过道具店附近的主路", "一直走到城镇西端换景口"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }]
        }
      },
      { "kind": "stairs", "pts": [[57, 42], [66, 36], [64, 28], [75, 28], [78, 28], [83, 25], [97, 25]], "smooth": false, "label": "矿山上坡道",
        "route": { "from": "城镇存档点", "to": "矿山区",
          "steps": ["在镇中央向右上坡", "走过沿坡住家和岔路，从画面东侧进入矿区"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }]
        }
      },
      { "kind": "stairs", "pts": [[64, 28], [60, 22], [61, 13]], "smooth": false, "label": "北屋坡道",
        "route": { "from": "矿山方向岔口", "to": "奥黛特住处",
          "steps": ["沿矿山方向主道走到中段", "找通向北侧奥黛特住处的坡道"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }]
        }
      },
      { "kind": "minor", "pts": [[47, 42], [51, 36], [52, 31]], "smooth": false, "label": "坡上小屋",
        "route": { "from": "道具店后坡口", "to": "风之精灵石（大）",
          "steps": ["从道具店后方沿坡走向小屋", "进屋取宝箱"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第2章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_9.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[71, 53], [78, 51], [87, 48]], "smooth": false, "label": "旅店旁街道",
        "route": { "from": "镇口广场上沿", "to": "旅店",
          "steps": ["在城镇右边沿支路进旅店一侧", "路旁有根迪和镇民"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }]
        }
      },
      { "kind": "minor", "pts": [[87, 48], [96, 46], [97, 42]], "smooth": false, "label": "旅店右侧岩柱",
        "route": { "from": "库欧利克雷斯特旅店", "to": "金矿石般的东西",
          "steps": ["绕到旅店右侧去岩柱旁", "走到柱后找箱"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[87, 48], [92, 43], [94, 33]], "smooth": false, "label": "下水道入口坡",
        "route": { "from": "库欧利克雷斯特旅店", "to": "赛拉斯第2章下水道入口",
          "steps": ["在旅店后靠右找被挡住的入口", "第2章剧情开放后进入"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }]
        }
      },
      { "kind": "minor", "pts": [[57, 42], [51, 45], [48, 49]], "smooth": false, "label": "看守房外侧",
        "route": { "from": "城镇存档点", "to": "貌似金矿石的东西",
          "steps": ["去城镇存档点附近的看守屋", "不必进屋，去靠房屋右侧的箱子"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第2章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_9.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[53, 61], [57, 63], [64, 61]], "smooth": false, "label": "镇口短路",
        "route": { "from": "镇口广场", "to": "入口居民街",
          "steps": ["从入口广场第一处转弯向右", "找能探听讨价还价技巧的镇民"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }]
        }
      },
      { "kind": "minor", "pts": [[51, 45], [47, 45], [44, 42], [40, 42]], "smooth": false, "label": "看守房内",
        "route": { "from": "看守房外", "to": "老婆婆",
          "steps": ["在看守房先挑战或挑衅清开门口", "进屋找老婆婆，获得情报后沿屋外街道取隐藏物"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }]
        }
      },
      { "kind": "minor", "pts": [[53, 61], [56, 57]], "smooth": false, "label": "根迪所在街道",
        "route": { "from": "镇口广场", "to": "根迪",
          "steps": ["在入口坡道旁和织工根迪接任务", "交付时沿同一侧街道找他"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [24, 74], "to": "south_quarrycrest_pass", "label": "城镇入口（往南崖道）", "dir": "南", "lp": "l" },
      { "kind": "exit", "at": [97, 25], "to": "quarrycrest_mines", "label": "往矿山", "dir": "东", "lp": "l" },
      { "kind": "exit", "at": [7, 29], "to": "road_to_morlocks_manse", "label": "西口（往莫洛克宅邸）", "dir": "西", "lp": "r" },
      { "kind": "exit", "at": [94, 33], "to": "quarrycrest_sewers", "label": "下水道入口（赛拉斯第2章开放）", "dir": "东", "lp": "r" },
      { "kind": "inn", "at": [87, 48], "label": "旅店", "lp": "t" },
      { "kind": "chest_red", "at": [97, 42], "tr": [0], "note": "由镇中央向旅店一侧前进，沿旅店右边走到岩柱背后。", "lp": "b" },
      { "kind": "save", "at": [57, 42], "label": "存档点", "lp": "r" },
      { "kind": "npc", "at": [47, 45], "label": "高等级男子（看门）", "lp": "b" },
      { "kind": "npc", "at": [44, 42], "label": "老婆婆（禁忌之枪）", "npc": [0], "note": "屋内，69,000叶购买。", "lp": "t" },
      { "kind": "chest_red", "at": [48, 49], "tr": [1], "note": "在城镇存档点附近找有人守着的房屋，绕到房屋右侧开箱。", "lp": "l" },
      { "kind": "hidden", "at": [40, 42], "tr": [4], "label": "隐藏：火之精灵石（特大）", "note": "向看守屋内的老婆婆探听后，沿原路出来按城镇图中的情报图点拾取。", "lp": "r" },
      { "kind": "item", "at": [47, 42], "label": "道具店", "lp": "b" },
      { "kind": "chest", "at": [52, 31], "tr": [2], "note": "从道具店后面的坡道上行，进入坡上的小屋取箱。", "lp": "r" },
      { "kind": "npc", "at": [61, 13], "label": "奥黛特", "npc": [1], "lp": "b" },
      { "kind": "npc", "at": [39, 36], "label": "镇民（果酱）", "npc": [4], "lp": "b" },
      { "kind": "hidden", "at": [75, 28], "tr": [3], "label": "隐藏：金矿石般的东西", "note": "在城镇向劳工探听后，回到城镇街道内的情报图点拾取。", "lp": "r" },
      { "kind": "npc", "at": [64, 28], "label": "镇民（维京斧）", "npc": [3], "lp": "r" },
      { "kind": "npc", "at": [79, 53], "label": "镇民（暴击手镯）", "npc": [2], "lp": "l" },
      { "kind": "landmark", "at": [53, 61], "label": "特蕾莎摆摊处", "lp": "b" },
      { "kind": "npc", "at": [64, 61], "label": "镇民（讨价还价情报）", "npc": [6], "lp": "b" },
      { "kind": "npc", "at": [56, 57], "label": "根迪（织工）", "npc": [5], "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 库欧利克雷斯特城镇、旅店和矿山出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0410.html" },
      { "label": "ArrPeeGeeZ · 特蕾莎第2章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_9.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "走法按攻略与实走记录核对，分区为方便阅读而展开。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [57, 42], "roads": [1, 2, 3, 9], "note": "西去宅邸，北侧坡通矿区，另可到看守房。" }
    ]
  },
  "quarrycrest_mines": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "矿区入口在底层；先到武器防具店与酒馆。酒馆左侧有短桥，也有通低处靠崖的斜坡。最高处的矿台从右侧主坡绕上去。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [20, 0], [16, 16], [0, 20]] },
      { "kind": "pit", "poly": [[23, 28], [30, 28], [29, 50], [22, 50]] },
      { "kind": "building", "rect": [38, 32, 12, 8] },
      { "kind": "building", "rect": [56, 54, 14, 8] },
      { "kind": "rock", "poly": [[66, 0], [100, 0], [100, 6], [80, 4]] },
      { "kind": "rock", "poly": [[84, 30], [100, 30], [100, 50], [88, 46]], "label": "坑道" },
      { "kind": "sand", "rect": [24, 16, 10, 8] }
    ],
    "paths": [
      { "kind": "main", "pts": [[4, 66], [18, 58], [34, 50], [46, 44]], "smooth": false, "label": "矿区中央酒馆口",
        "route": { "from": "库欧利克雷斯特", "to": "矿区中央酒馆口",
          "steps": ["自城镇进矿区沿底层缓坡上行", "到武器店旁转入中部道路"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特矿山、酒馆与矿台", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0411.html" }]
        }
      },
      { "kind": "main", "pts": [[46, 44], [60, 38]], "smooth": false, "label": "登顶主坡",
        "route": { "from": "矿区中央酒馆口", "to": "登顶主坡",
          "steps": ["经过酒馆后向东继续上行", "在右侧拐角接最高处主坡"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特矿山、酒馆与矿台", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0411.html" }]
        }
      },
      { "kind": "stairs", "pts": [[60, 38], [72, 28], [80, 18], [88, 8]], "smooth": false, "label": "右上阶梯（爬到最顶端）",
        "route": { "from": "登顶主坡", "to": "看起来像金矿石的东西、矿工",
          "steps": ["沿右侧台阶和上方木栈道爬到最高点", "在矿台开箱，矿工也在附近"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特矿山、酒馆与矿台", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0411.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[46, 44], [40, 47], [32, 40]], "smooth": false, "label": "短桥东头",
        "route": { "from": "酒馆左侧", "to": "短桥东头",
          "steps": ["从酒馆出来沿左路到桥口", "留意桥旁的下坡岔口"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特矿山、酒馆与矿台", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0411.html" }]
        }
      },
      { "kind": "bridge", "pts": [[32, 40], [20, 36]], "smooth": false, "label": "酒馆外向左过桥",
        "route": { "from": "短桥东头", "to": "短桥西头",
          "steps": ["离开酒馆向左，过短桥", "到对面崖台继续找箱"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特矿山、酒馆与矿台", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0411.html" }]
        }
      },
      { "kind": "minor", "pts": [[20, 36], [14, 34]], "smooth": false, "label": "恐怖治疗药草",
        "route": { "from": "短桥西头", "to": "恐怖治疗药草",
          "steps": ["过桥留在该台地", "沿左侧最短岔道取箱"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特矿山、酒馆与矿台", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0411.html" }]
        }
      },
      { "kind": "stairs", "pts": [[32, 40], [32, 47], [27, 52]], "smooth": false, "label": "酒馆左侧低坡",
        "route": { "from": "酒馆左侧斜坡", "to": "HP全体恢复的葡萄",
          "steps": ["从酒馆向左下坡，走低处岩壁", "沿山崖后沿找箱"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特矿山、酒馆与矿台", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0411.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[46, 44], [52, 52], [62, 56]], "smooth": false, "label": "矿区武器防具店",
        "route": { "from": "矿区中央酒馆口", "to": "矿区武器防具店",
          "steps": ["从矿区中央低处向右", "找武器防具店门口"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特矿山、酒馆与矿台", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0411.html" }]
        }
      },
      { "kind": "minor", "pts": [[72, 28], [80, 34], [86, 40]], "smooth": false, "label": "坑道口",
        "route": { "from": "登顶主坡", "to": "矿区劳工",
          "steps": ["沿高坡转到靠岩壁的劳工", "可向他们购买或探听"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特矿山、酒馆与矿台", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0411.html" }]
        }
      },
      { "kind": "minor", "pts": [[34, 50], [30, 58]], "smooth": false, "label": "进矿区第一位劳工",
        "route": { "from": "矿区主路弯", "to": "进矿区第一位劳工",
          "steps": ["从入口走到酒馆前的第一个转弯", "看靠南短岔的矿工"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特矿山、酒馆与矿台", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0411.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [4, 66], "to": "quarrycrest", "label": "往库欧利克雷斯特（城镇）", "dir": "西南", "lp": "t" },
      { "kind": "tavern", "at": [44, 43], "label": "酒馆", "lp": "b" },
      { "kind": "weapon", "at": [62, 57], "label": "武器防具店", "lp": "b" },
      { "kind": "chest", "at": [14, 34], "tr": [0], "lp": "t", "note": "由矿区酒馆向左过短桥，在对岸台地沿最短岔路取箱。" },
      { "kind": "chest", "at": [27, 52], "tr": [1], "lp": "r", "note": "从酒馆左侧往下走另一条坡道，在低处靠后方崖壁取箱。" },
      { "kind": "chest", "at": [88, 8], "tr": [2], "lp": "l", "note": "由右侧台阶绕上最高处，在木架矿台上开箱。" },
      { "kind": "npc", "at": [82, 15], "label": "矿工（采掘工人的烦恼）", "npc": [5], "lp": "l" },
      { "kind": "hidden", "at": [80, 34], "tr": [3], "label": "劳工情报隐藏物", "note": "向矿区三名劳工分别探听后，沿酒馆和上方矿台周围寻找三个闪光点。", "lp": "b" },
      { "kind": "npc", "at": [72, 28], "label": "劳工（静寂头巾）", "npc": [2], "lp": "r" },
      { "kind": "npc", "at": [86, 40], "label": "劳工×3（碎石）", "npc": [1], "lp": "l" },
      { "kind": "npc", "at": [30, 58], "label": "外出打工的男人（碎石）", "npc": [0], "note": "特蕾莎第2章剧情，500叶购买；位置为示意。", "lp": "r" },
      { "kind": "npc", "at": [52, 40], "label": "好奇的女士", "npc": [3], "lp": "t" },
      { "kind": "npc", "at": [54, 50], "label": "蛋男（艾蜜莉支线）", "npc": [4], "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 库欧利克雷斯特矿山、酒馆与矿台", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0411.html" },
      { "label": "ArrPeeGeeZ · 特蕾莎第2章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_9.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "走法按攻略与实走记录核对，分区为方便阅读而展开。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [46, 44], "roads": [0, 1, 3, 7], "note": "酒馆左侧分向短桥与低坡，右边去装备店和登顶坡。" },
      { "label": "B", "at": [32, 40], "roads": [3, 4, 6], "note": "过桥拿药草，沿低坡取葡萄串。" }
    ]
  },
  "quarrycrest_sewers": {
    "theme": "dungeon",
    "size": [130, 76],
    "note": "从东南入口向西过第一个存档点，走上方主回廊接中央过水桥道。西端存档点与基甸房间相邻，临近西墙有绕行暗道。",
    "zones": [
      { "kind": "water", "poly": [[58, 29], [67, 29], [68, 54], [60, 54]], "label": "中央水渠" },
      { "kind": "water", "poly": [[47, 27], [49, 28], [48, 46], [44, 46]] },
      { "kind": "water", "poly": [[73, 39], [78, 42], [77, 57], [73, 61]] },
      { "kind": "room", "rect": [20, 32, 16, 16], "label": "基甸研究室" }
    ],
    "paths": [
      { "kind": "ladder", "pts": [[117, 67], [114, 57]], "smooth": false, "label": "城镇下水道梯口",
        "route": { "from": "库欧利克雷斯特", "to": "下水道东侧通道",
          "steps": ["从旅店后方入口进入", "沿梯口降到最东端"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }]
        }
      },
      { "kind": "main", "pts": [[114, 57], [104, 54], [93, 54]], "smooth": false, "label": "东侧存档路",
        "route": { "from": "梯口", "to": "入口存档路口",
          "steps": ["走短阶下到通道", "经过东侧首个存档点"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }]
        }
      },
      { "kind": "minor", "pts": [[93, 54], [94, 64]], "smooth": false, "label": "东侧下行死路",
        "route": { "from": "入口存档路口", "to": "SP全体恢复的李子",
          "steps": ["过第一个存档点后找朝南的第一条支路", "沿下行小道到箱"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }]
        }
      },
      { "kind": "stairs", "pts": [[93, 54], [88, 37], [81, 36]], "smooth": false, "label": "东部主路上行",
        "route": { "from": "入口存档路口", "to": "中央东桥口",
          "steps": ["沿北侧阶道上行", "左转，靠近中央水道"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }]
        }
      },
      { "kind": "bridge", "pts": [[81, 36], [78, 36], [74, 36]], "smooth": false, "label": "中央东桥",
        "route": { "from": "中央东桥口", "to": "中央桥西头",
          "steps": ["沿桥面越过水沟", "到折向西侧主走道的位置"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }]
        }
      },
      { "kind": "stairs", "pts": [[81, 36], [82, 52], [81, 65]], "smooth": false, "label": "瀑布边下阶",
        "route": { "from": "中央东桥口附近", "to": "狙击军刀",
          "steps": ["从瀑布旁下行", "走右手石阶进低处尽头，需泰里翁开锁"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[74, 36], [71, 24], [59, 24], [50, 25]], "smooth": false, "label": "中央上层回廊",
        "route": { "from": "中央桥西头", "to": "小房间门口",
          "steps": ["过桥后沿回廊北绕", "经小房间门口继续往西"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }]
        }
      },
      { "kind": "minor", "pts": [[59, 24], [55, 24]], "smooth": false, "label": "小房间内",
        "route": { "from": "小房间门口", "to": "BP恢复的石榴（特大）",
          "steps": ["走进第一个小房间", "在后方左角取箱"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[50, 25], [45, 25], [42, 26]], "smooth": false, "label": "西侧小桥",
        "route": { "from": "小房间西端", "to": "西侧岔口",
          "steps": ["离开房间沿靠左的小桥", "到西侧绕行通道口"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 26], [42, 17]], "smooth": false, "label": "西桥后靠墙",
        "route": { "from": "西侧岔口", "to": "HP全体恢复的葡萄",
          "steps": ["过房间左侧小桥", "沿后壁向北走到箱"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[42, 17], [25, 17], [18, 17], [14, 26], [13, 47]], "smooth": false, "label": "沿最终房间北墙的暗路",
        "route": { "from": "葡萄串箱", "to": "灵敏戒指",
          "steps": ["从葡萄箱贴上方的墙继续向左", "绕过最终房间外围到隐藏箱"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[42, 26], [40, 42], [42, 52], [31, 57]], "smooth": false, "label": "通Boss房的绕行主路",
        "route": { "from": "西侧岔口", "to": "西端存档岔口",
          "steps": ["沿水道西侧的主回廊折下", "在西端房间的回廊处寻找存档点"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }]
        }
      },
      { "kind": "main", "pts": [[31, 57], [28, 49], [32, 44], [27, 39]], "smooth": false, "label": "研究室斜廊",
        "route": { "from": "西端存档岔口", "to": "基甸",
          "steps": ["经过房内存档点", "贴西侧进入研究设施"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }]
        }
      },
      { "kind": "minor", "pts": [[31, 57], [27, 62]], "smooth": false, "label": "西端窄阶",
        "route": { "from": "西端存档岔口", "to": "混乱瓶",
          "steps": ["到Boss前存档点附近后向下走阶梯", "左侧窄路尽头取箱"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[50, 25], [51, 42], [55, 48]], "smooth": false, "label": "房间下方双火把",
        "route": { "from": "中央小房间西端", "to": "火之精灵石（大）",
          "steps": ["下到第一个房间下方", "查看两支火把之间"],
          "sources": [{ "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [117, 67], "to": "quarrycrest", "label": "入口（往库欧利克雷斯特）", "dir": "东南", "lp": "l" },
      { "kind": "danger", "at": [95, 55], "label": "鬼火与骷髅", "lp": "l" },
      { "kind": "chest_red", "at": [94, 64], "tr": [0], "lp": "l", "note": "从库欧利克雷斯特进下水道，经过第一个存档点后沿第一个南向岔路走到尽头。" },
      { "kind": "chest_purple", "at": [81, 65], "tr": [1], "note": "从东侧主路去中央瀑布边，往下再沿右手楼梯走到底，需泰里翁开锁。", "lp": "r" },
      { "kind": "chest", "at": [55, 48], "tr": [2], "note": "走到第一个小房间，从房间旁的通道下到低处，箱子在两支火把之间。", "lp": "b" },
      { "kind": "chest", "at": [55, 24], "tr": [3], "lp": "r", "note": "进入小房间，在里侧靠左的角落开箱。" },
      { "kind": "chest_red", "at": [42, 17], "tr": [4], "note": "从小房间向西过桥，到对岸向北走，沿后墙取箱。", "lp": "t" },
      { "kind": "chest_red", "at": [13, 47], "tr": [5], "lp": "r", "note": "由葡萄串箱沿上沿墙继续向左，贴墙走暗道绕到最终房间外侧。" },
      { "kind": "save", "at": [32, 44], "label": "基甸房前存档点", "lp": "r" },
      { "kind": "chest", "at": [27, 62], "tr": [6], "lp": "r", "note": "从最后一个存档点附近下楼梯，走左侧窄路到底。" },
      { "kind": "boss", "at": [27, 39], "label": "基甸", "lp": "t" },
      { "kind": "save", "at": [104, 54], "label": "入口存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 库欧利克雷斯特下水道、桥道和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0412.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "下层水渠范围按攻略图的行走区域与实走所述瀑布位置概括。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [93, 54], "roads": [1, 2, 3], "note": "南下去李子篮，向北走主路。" },
      { "label": "B", "at": [81, 36], "roads": [3, 4, 5], "note": "下右阶找紫箱，过桥走中央回廊。" },
      { "label": "C", "at": [42, 26], "roads": [8, 9, 11], "note": "北靠墙找葡萄与暗道，向南进Boss区。" }
    ]
  },
  "road_to_morlocks_manse": {
    "theme": "mountain",
    "size": [131, 89],
    "note": "从东侧库欧利克雷斯特进图，沿山路西行，有上下多层回弯。绕到高处宅邸前存档点，北端进入莫洛克宅邸。",
    "zones": [
      { "kind": "cliff", "rect": [33, 55, 33, 11], "label": "中段高岩" },
      { "kind": "rock", "rect": [38, 42, 18, 4] },
      { "kind": "building", "rect": [34, 3, 15, 8], "label": "宅邸" }
    ],
    "paths": [
      { "kind": "main", "pts": [[124, 51], [108, 47], [99, 49], [88, 56], [72, 56], [56, 51], [41, 48], [24, 42], [18, 45]], "smooth": false, "label": "城镇至西侧回弯",
        "route": { "from": "库欧利克雷斯特", "to": "西侧首弯",
          "steps": ["从城镇出图先沿低层主路向西", "到山脚的回头弯"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "minor", "pts": [[18, 45], [16, 57], [20, 67], [34, 70], [49, 72], [59, 77]], "smooth": false, "label": "低处木道",
        "route": { "from": "西侧首弯", "to": "HP恢复的葡萄（大）",
          "steps": ["山脚主路转北时顺低处小道走下去", "沿木路到东端箱子"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[18, 45], [32, 36], [48, 35], [62, 39], [71, 38], [72, 30]], "smooth": false, "label": "西坡长回弯",
        "route": { "from": "西侧首弯", "to": "上层回头坡",
          "steps": ["沿火把边的西坡折返上行", "上方窄坡转东再朝北"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "stairs", "pts": [[72, 30], [68, 27], [56, 27], [45, 33], [34, 32], [36, 26], [45, 21]], "smooth": false, "label": "宅邸前回头坡",
        "route": { "from": "上层回头坡", "to": "宅邸前存档点",
          "steps": ["顺着向西的连续回弯上高处", "沿岩壁绕到宅邸前存档点"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "minor", "pts": [[45, 21], [56, 18], [63, 17], [69, 20]], "smooth": false, "label": "木阶上方支路",
        "route": { "from": "宅邸前存档点", "to": "SP恢复的李子",
          "steps": ["存档点附近找木阶", "绕到带紫色晶体的平台下方取箱"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[45, 21], [40, 15]], "smooth": false, "label": "宅前路",
        "route": { "from": "宅邸前存档点", "to": "正门前",
          "steps": ["从高处存档点沿北侧短坡", "到宅邸门前"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "main", "pts": [[40, 15], [40, 11]], "smooth": false, "label": "进宅邸",
        "route": { "from": "正门前", "to": "宅邸内",
          "steps": ["在木栅前继续朝北", "穿过门扇进宅邸"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "minor", "pts": [[88, 56], [89, 48], [96, 37]], "smooth": false, "label": "宅邸方向内弯",
        "route": { "from": "城外主路的高坡岔口", "to": "5,000叶",
          "steps": ["沿主路到通往宅邸的盘山岔口", "转入侧面的高处小平台，钱箱在末段"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[24, 42], [32, 41], [49, 43], [69, 46]], "smooth": false, "label": "下层存档岔道",
        "route": { "from": "西坡首弯附近", "to": "回弯存档点",
          "steps": ["留意两条重叠走向的山坡", "沿中段左侧方向的横路去中途存档点"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [124, 51], "to": "quarrycrest", "label": "往库欧利克雷斯特", "dir": "东", "lp": "l" },
      { "kind": "exit", "at": [40, 11], "to": "morlocks_manse", "label": "莫洛克宅邸正门", "dir": "北", "lp": "r" },
      { "kind": "chest", "at": [59, 77], "tr": [0], "lp": "r", "note": "沿宅邸主路走到西侧回弯，主路向北时另走低处道，转到右手木板道路尽头。" },
      { "kind": "chest", "at": [69, 20], "tr": [1], "lp": "r", "note": "沿木阶往宅邸前高处走，找紫色晶体所在木台的下方。" },
      { "kind": "chest_red", "at": [96, 37], "tr": [2], "lp": "b", "note": "从城外向西到盘山路时转进靠宅邸方向的短上坡，走到小平台尽头。" },
      { "kind": "save", "at": [45, 21], "label": "宅邸前存档点", "lp": "l" },
      { "kind": "landmark", "at": [69, 46], "label": "上层回弯", "lp": "t" },
      { "kind": "danger", "at": [80, 54], "label": "大秃鹰/盔甲蜥蜴", "lp": "r" },
      { "kind": "save", "at": [68, 46], "label": "中段存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "攻略图与宝箱文字对中段平台的描述有差异，5,000叶按攻略图所示的岔路绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [18, 45], "roads": [0, 1, 2], "note": "低路向东到葡萄箱，走西坡回头弯到宅前。" }
    ]
  },
  "morlocks_manse": {
    "theme": "manor",
    "size": [120, 70],
    "note": "正门进入后上二楼：左手第一个房间有宝箱，存档点旁房间的西北角藏着本作唯一完全隐藏的房间；向南走廊尽头下楼，再向东北进入第二区域，二楼第二个房间是紫箱；下楼到Boss前存档点，大门内是奥玛尔，越过大门走到底还有宝箱。分栏为示意的楼层排布。",
    "zones": [
      { "kind": "room", "rect": [2, 38, 36, 30], "label": "第一区域 1F" },
      { "kind": "room", "rect": [2, 2, 54, 32], "label": "第一区域 2F" },
      { "kind": "room", "rect": [40, 38, 18, 30], "label": "南侧楼下" },
      { "kind": "room", "rect": [62, 38, 56, 30], "label": "第二区域 1F" },
      { "kind": "room", "rect": [62, 2, 56, 32], "label": "第二区域 2F" },
      { "kind": "room", "rect": [34, 3, 12, 8] },
      { "kind": "room", "rect": [74, 52, 22, 16] },
      { "kind": "room", "rect": [27, 4, 18, 14], "label": "隐藏房间" }
    ],
    "paths": [
      { "kind": "main", "pts": [[20, 68], [20, 50]], "smooth": false, "label": "厅中楼梯",
        "route": { "from": "宅邸门口", "to": "厅中楼梯",
          "steps": ["穿过前门直走", "找大厅向上的楼梯"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "stairs", "pts": [[20, 50], [20, 30]], "smooth": false, "label": "上楼",
        "route": { "from": "大厅楼梯底", "to": "前馆二楼",
          "steps": ["从门厅沿楼梯上二层", "注意左手第一间房"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "minor", "pts": [[20, 30], [10, 28]], "smooth": false, "label": "上楼后左手第一个房间",
        "route": { "from": "前馆二楼楼梯口", "to": "HP恢复的葡萄（大）",
          "steps": ["登上楼梯向左进房", "在靠里的窗边找箱"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "main", "pts": [[20, 30], [20, 22], [36, 22]], "smooth": false, "label": "前馆存档点",
        "route": { "from": "前馆二楼楼梯口", "to": "前馆存档点",
          "steps": ["从左房间返回楼梯口", "向北绕到存档点"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "minor", "pts": [[36, 22], [44, 15]], "smooth": false, "label": "存档点旁的房间",
        "route": { "from": "前馆存档点", "to": "昏迷耐性石",
          "steps": ["进存档点背后的房间", "在房内靠边开箱"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "hidden", "pts": [[44, 15], [40, 7]], "smooth": false, "label": "入墙的暗道",
        "route": { "from": "存档点背后房间", "to": "完全隐藏的内室",
          "steps": ["贴房间西北角走进墙内暗道", "沿窄道向北进入隐室"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "minor", "pts": [[40, 7], [30, 12]], "smooth": false, "label": "向西南出去的房间",
        "route": { "from": "完全隐藏的内室", "to": "6,000叶",
          "steps": ["在隐室内向西南找出路", "穿门到钱箱平台"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "main", "pts": [[36, 22], [50, 22], [50, 30]], "smooth": false, "label": "向南走廊",
        "route": { "from": "前馆存档点", "to": "前馆二楼南走廊",
          "steps": ["出存档点房间", "沿外走廊转向南走到末段"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "stairs", "pts": [[50, 30], [50, 44]], "smooth": false, "label": "走廊尽头下楼",
        "route": { "from": "前馆二楼南走廊", "to": "前馆底层",
          "steps": ["在南端楼梯向下", "到可通后馆的底层"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 44], [44, 50]], "smooth": false, "label": "风之精灵石（大）",
        "route": { "from": "前馆底层楼梯口", "to": "风之精灵石（大）",
          "steps": ["从楼梯下到低处", "沿左侧短道在尽头开箱"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "main", "pts": [[50, 44], [56, 40], [64, 42], [70, 42], [80, 42]], "smooth": false, "label": "东北进入第二区域",
        "route": { "from": "前馆底层楼梯口", "to": "后馆楼梯口",
          "steps": ["从楼梯脚沿朝东北的门道前进", "穿过换景门到后馆"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "minor", "pts": [[70, 42], [68, 53]], "smooth": false, "label": "左侧门内",
        "route": { "from": "后馆过道左门", "to": "BP恢复的石榴（大）",
          "steps": ["先在较低处走左门", "绕到桌后，沿后墙取箱"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "stairs", "pts": [[80, 42], [80, 26]], "smooth": false, "label": "后馆楼上走廊",
        "route": { "from": "后馆楼梯底", "to": "后馆楼上走廊",
          "steps": ["从低处上楼", "到另一侧二层"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "main", "pts": [[80, 26], [88, 22], [92, 22], [100, 22], [110, 22]], "smooth": false, "label": "Boss前下行楼梯",
        "route": { "from": "后馆楼梯顶", "to": "Boss前下行楼梯",
          "steps": ["沿二楼走廊前进", "过两处分支，走到下一段楼梯"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "minor", "pts": [[88, 22], [88, 12]], "smooth": false, "label": "HP/SP恢复的果酱",
        "route": { "from": "后馆二楼第一扇门", "to": "HP/SP恢复的果酱",
          "steps": ["转进第一间房", "沿房间里侧找箱"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "minor", "pts": [[100, 22], [100, 11]], "smooth": false, "label": "二楼第二个房间",
        "route": { "from": "后馆二楼第二扇门", "to": "高速头盔",
          "steps": ["进第二间房", "用泰里翁开紫箱"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "stairs", "pts": [[110, 22], [112, 44]], "smooth": false, "label": "下楼至Boss前",
        "route": { "from": "后馆二楼末段", "to": "Boss前存档点",
          "steps": ["走到二楼走廊尽头下楼", "在大门外存档"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "main", "pts": [[112, 44], [106, 56], [96, 58], [86, 60]], "smooth": false, "label": "奥玛尔",
        "route": { "from": "Boss前存档点", "to": "奥玛尔",
          "steps": ["沿走廊到大门", "进大厅触发奥玛尔战斗"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      },
      { "kind": "minor", "pts": [[106, 56], [114, 66]], "smooth": false, "label": "越过大门继续走到底",
        "route": { "from": "Boss门内侧", "to": "复活的橄榄（大）",
          "steps": ["击败奥玛尔并回到门内短岔", "沿左侧房间尽头取箱"],
          "sources": [{ "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [20, 68], "to": "road_to_morlocks_manse", "label": "正门（往通往莫洛克宅邸的道路）", "dir": "南", "lp": "r" },
      { "kind": "chest", "at": [10, 28], "tr": [0], "lp": "b", "note": "前馆正门进门后上楼，第一间左手房内靠后窗。" },
      { "kind": "save", "at": [36, 22], "label": "存档点", "lp": "b" },
      { "kind": "chest_red", "at": [44, 15], "tr": [2], "lp": "r", "note": "从前馆第一个存档点进正北背后的房间，进门后在房内取箱。" },
      { "kind": "chest_red", "at": [40, 7], "tr": [3], "note": "进前馆存档点旁房间，寻找西北角的隐室；沿暗道进入后向西南离开，走到钱箱。", "lp": "r" },
      { "kind": "chest", "at": [30, 12], "tr": [4], "lp": "t", "note": "走前馆南端楼梯到低处，在进后馆之前走一侧短道取箱。" },
      { "kind": "chest", "at": [44, 50], "tr": [1], "note": "回到底层并进左侧房间，绕过桌子贴后墙取箱。", "lp": "b" },
      { "kind": "chest_red", "at": [68, 53], "tr": [5], "lp": "r", "note": "进入后馆并上二楼，在走廊第一间房找箱。" },
      { "kind": "landmark", "at": [88, 12], "label": "第一个房间", "lp": "t" },
      { "kind": "chest_purple", "at": [100, 11], "tr": [6], "note": "沿后馆二楼走廊进入第二间房，带泰里翁开紫箱。", "lp": "r" },
      { "kind": "save", "at": [112, 44], "label": "Boss前存档点", "lp": "l" },
      { "kind": "gate", "at": [96, 58], "label": "大门", "lp": "t" },
      { "kind": "boss", "at": [86, 60], "label": "奥玛尔", "note": "与两名部下同时登场，莫洛克会用金钱强化部下。", "lp": "b" },
      { "kind": "chest", "at": [114, 66], "tr": [7], "lp": "l", "note": "在Boss前存档点进门击败奥玛尔后，沿大厅侧道走到房间深处。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 莫洛克宅邸道路、两部分室内地图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0413.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "走法按攻略与实走记录核对，分区为方便阅读而展开。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [36, 22], "roads": [3, 4, 7], "note": "北面进存档点后的房间和暗道，向南去底层。" },
      { "label": "B", "at": [110, 22], "roads": [13, 16], "note": "二楼两个房间搜完，由走廊尽头下到Boss前。" }
    ]
  }
});
OT2.addDetail("cliftlands", {
  "south_quarrycrest_pass": {
    "theme": "mountain",
    "size": [135, 91],
    "note": "从东南柏达弗尔方向进来先到南桥，过桥是存档路口。东面去腐朽的开采所，北面上坡去库欧利克雷斯特，西路再分桥上去欧亚威尔和桥下进盗公子祠堂。",
    "zones": [
      { "kind": "pit", "poly": [[39, 51], [83, 47], [90, 65], [68, 61], [39, 68]] },
      { "kind": "pit", "poly": [[15, 39], [27, 38], [34, 42], [30, 51], [20, 50]] },
      { "kind": "cliff", "rect": [94, 14, 24, 13], "label": "北侧山壁" }
    ],
    "paths": [
      { "kind": "main", "pts": [[126, 74], [108, 69], [99, 69], [91, 68]], "smooth": false, "label": "东南入口",
        "route": { "from": "南柏达弗尔崖道", "to": "南桥南头",
          "steps": ["由柏达弗尔方向进图后沿下层向西", "到宽桥的南侧桥头"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }]
        }
      },
      { "kind": "bridge", "pts": [[91, 68], [88, 58], [84, 46], [90, 40]], "smooth": false, "label": "过南桥",
        "route": { "from": "南桥南头", "to": "存档路口",
          "steps": ["沿宽桥上到北部高台", "过桥就在存档路口"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }]
        }
      },
      { "kind": "main", "pts": [[90, 40], [104, 45], [114, 45], [125, 39], [121, 35]], "smooth": false, "label": "开采所东路",
        "route": { "from": "存档路口", "to": "腐朽的开采所",
          "steps": ["过南桥后向右沿高台，连续经过两处转弯", "到岩壁洞口进入开采所"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }]
        }
      },
      { "kind": "main", "pts": [[90, 40], [88, 32], [77, 30], [74, 26]], "smooth": false, "label": "城镇方向上坡",
        "route": { "from": "存档路口", "to": "城镇桥南头",
          "steps": ["从存档路口沿上方山壁回弯", "留意拐弯处的火之避邪符窄道"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }]
        }
      },
      { "kind": "main", "pts": [[90, 40], [73, 44], [62, 38], [44, 39], [36, 43]], "smooth": false, "label": "西侧崖道",
        "route": { "from": "存档路口", "to": "祠堂桥东头",
          "steps": ["从存档路口往左，沿上坡拐向西", "走到西侧的祠堂上方"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }]
        }
      },
      { "kind": "bridge", "pts": [[36, 43], [27, 39], [17, 39]], "smooth": false, "label": "祠堂上方过桥",
        "route": { "from": "祠堂桥东头", "to": "祠堂桥西头",
          "steps": ["走过跨在祠堂入口上方的木桥", "过桥后可往欧亚威尔出口"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }]
        }
      },
      { "kind": "stairs", "pts": [[12, 42], [21, 46], [27, 43], [28, 40], [29, 38], [31, 44]], "smooth": false, "label": "西桥下的岩入口",
        "route": { "from": "祠堂桥西头", "to": "盗公子的祠堂",
          "steps": ["从西桥头转向桥下低处", "沿岩壁回弯到祠堂入口"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }]
        }
      },
      { "kind": "minor", "pts": [[17, 39], [12, 42], [16, 48], [26, 52], [23, 57], [8, 57], [7, 61]], "smooth": false, "label": "西端外路",
        "route": { "from": "祠堂桥西头", "to": "南欧亚威尔崖道",
          "steps": ["从桥西头沿低处绕过岩脚", "往西向出口"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }]
        }
      },
      { "kind": "minor", "pts": [[36, 43], [32, 47]], "smooth": false, "label": "桥边岩石后",
        "route": { "from": "祠堂桥东侧", "to": "BP恢复的石榴",
          "steps": ["靠近祠堂上方木桥时向南找岩石边", "拐入木箱短支路"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[77, 30], [85, 27], [89, 22]], "smooth": false, "label": "山壁隐径",
        "route": { "from": "城镇方向上坡", "to": "火之避邪符",
          "steps": ["从存档处往左上到岩壁拐角", "贴右壁走隐路，请泰里翁开紫箱"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[91, 68], [81, 72], [70, 72], [74, 67]], "smooth": false, "label": "南桥前取药草",
        "route": { "from": "南桥南头", "to": "恐怖治疗药草",
          "steps": ["从柏达弗尔方向进图时先别过桥", "穿过桥南头继续向左，到岩壁短回弯找箱"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[74, 26], [74, 18], [75, 9]], "smooth": false, "label": "进城短桥和缓坡",
        "route": { "from": "城镇桥南头", "to": "库欧利克雷斯特",
          "steps": ["上方山路走到底", "经过短桥，继续向北上坡进城"],
          "sources": [{ "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }, { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [126, 74], "to": "south_bolderfall_pass", "label": "往南柏达弗尔崖道", "dir": "东南", "lp": "l" },
      { "kind": "exit", "at": [121, 35], "to": "derelict_mine", "label": "腐朽的开采所入口", "dir": "东北", "lp": "l" },
      { "kind": "exit", "at": [75, 9], "to": "quarrycrest", "label": "往库欧利克雷斯特", "dir": "北", "lp": "r" },
      { "kind": "exit", "at": [7, 61], "to": "south_orewell_pass", "label": "往南欧亚威尔崖道", "dir": "西", "lp": "r" },
      { "kind": "exit", "at": [31, 44], "to": "shrine_prince_of_thieves", "label": "盗公子的祠堂（桥下）", "dir": "西", "lp": "l" },
      { "kind": "landmark", "at": [90, 40], "label": "存档路口指路牌", "lp": "t" },
      { "kind": "chest", "at": [32, 47], "tr": [0], "note": "从存档路口往西，走到盗公子祠堂上方的木桥；在桥边向南绕过挡视线的岩石取箱。", "lp": "l" },
      { "kind": "chest_purple", "at": [89, 22], "tr": [1], "note": "从存档路口向西上坡，在道路抵达后方岩壁时沿右壁找隐道，尽头需泰里翁开紫箱。", "lp": "r" },
      { "kind": "chest", "at": [74, 67], "tr": [2], "note": "从南柏达弗尔方向进入，走到宽桥南端后不必过桥，沿左边的岩壁短路取箱。", "lp": "r" },
      { "kind": "danger", "at": [103, 47], "label": "危险度随进度提高", "lp": "t" },
      { "kind": "save", "at": [92, 43], "label": "存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 南库欧利克雷斯特崖道、三桥及两处隐藏入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" },
      { "label": "ArrPeeGeeZ · 南库欧利克雷斯特崖道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "依攻略图和实走顺序绘制。道路和图点坐标为相对示意。",
    "crossings": [
      { "at": [28, 39.5], "over": 5, "under": 6, "note": "木桥跨过谷地，祠堂入口在桥下低道。", "labelAt": [18, 32] }
    ],
    "junctions": [
      { "label": "A", "at": [90, 40], "roads": [1, 2, 3, 4], "note": "东去开采所，向北上坡进城，西行到祠堂桥。" },
      { "label": "B", "at": [12, 42], "roads": [6, 7], "note": "下坡折返到桥下祠堂。沿西端外路出图到欧亚威尔方向。" }
    ]
  },
  "shrine_prince_of_thieves": {
    "theme": "shrine",
    "size": [100, 70],
    "note": "从南库欧利克雷斯特崖道西桥下的岩壁入口进入，沿门廊和石阶到祭坛。调查神像即可取得盗贼副职业。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [60, 0], [50, 14], [30, 22], [0, 24]] },
      { "kind": "cliff", "poly": [[60, 70], [100, 70], [100, 30], [82, 40], [70, 56]] },
      { "kind": "room", "rect": [4, 40, 34, 26] },
      { "kind": "wall", "rect": [40, 40, 4, 8] },
      { "kind": "room", "rect": [39, 31, 15, 19], "label": "中央通道" }
    ],
    "paths": [
      { "kind": "main", "pts": [[96, 4], [84, 12], [72, 20]], "smooth": false, "label": "祠堂门廊",
        "route": { "from": "崖道桥下入口", "to": "祠堂门廊",
          "steps": ["从桥下岩壁入口进洞", "顺铺石路进入祠堂"],
          "sources": [{ "label": "Hrs-Game · 盗公子的祠堂入口与副职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }]
        }
      },
      { "kind": "stairs", "pts": [[72, 20], [60, 28]], "smooth": false, "label": "石阶",
        "route": { "from": "祠堂门廊", "to": "石阶底",
          "steps": ["沿前方石阶向内", "走下楼梯至中间过道"],
          "sources": [{ "label": "Hrs-Game · 盗公子的祠堂入口与副职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }]
        }
      },
      { "kind": "main", "pts": [[60, 28], [46, 36], [32, 46]], "smooth": false, "label": "祭坛入口",
        "route": { "from": "石阶底", "to": "祭坛入口",
          "steps": ["继续沿中央通道走", "到石室门前"],
          "sources": [{ "label": "Hrs-Game · 盗公子的祠堂入口与副职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }]
        }
      },
      { "kind": "main", "pts": [[32, 46], [22, 52], [16, 56]], "smooth": false, "label": "盗公子埃伯尔神像",
        "route": { "from": "祭坛入口", "to": "盗公子埃伯尔神像",
          "steps": ["穿过石室门到尽头", "调查神像解锁盗贼副职业"],
          "sources": [{ "label": "Hrs-Game · 盗公子的祠堂入口与副职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }]
        }
      },
      { "kind": "minor", "pts": [[46, 36], [50, 48]], "smooth": false, "label": "南侧祭坛边缘",
        "route": { "from": "中央过道", "to": "南侧烛台",
          "steps": ["沿中央过道靠南边查看烛台", "退回中央石路后继续前往祭坛"],
          "sources": [{ "label": "Hrs-Game · 盗公子的祠堂入口与副职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }]
        }
      },
      { "kind": "minor", "pts": [[46, 36], [40, 28]], "smooth": false, "label": "北侧祭坛边缘",
        "route": { "from": "中央过道", "to": "北侧烛台",
          "steps": ["沿中央过道靠北边查看烛台", "退回中央石路后继续前往祭坛"],
          "sources": [{ "label": "Hrs-Game · 盗公子的祠堂入口与副职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [96, 4], "to": "south_quarrycrest_pass", "label": "祠堂入口（往南库欧利克雷斯特崖道）", "dir": "东北", "lp": "l" },
      { "kind": "landmark", "at": [84, 12], "label": "入口门廊", "lp": "b" },
      { "kind": "landmark", "at": [66, 24], "label": "石阶", "lp": "r" },
      { "kind": "landmark", "at": [50, 48], "label": "烛台", "lp": "r" },
      { "kind": "landmark", "at": [40, 28], "label": "烛台", "lp": "t" },
      { "kind": "landmark", "at": [32, 46], "label": "祭坛之间入口", "lp": "t" },
      { "kind": "shrine", "at": [16, 56], "label": "盗公子埃伯尔神像", "note": "调查即可获得盗贼职业证，无需战斗。", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 盗公子的祠堂入口与副职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0405.html" },
      { "label": "ArrPeeGeeZ · 盗公子的祠堂进入方法", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-south.html" }
    ],
    "reviewNote": "入口与职业解锁经攻略核实。祠堂内部沿一本道表示，旧图烛台位置待验证。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "derelict_mine": {
    "theme": "cave",
    "size": [126, 94],
    "note": "由西南坑口进矿道，存档点在入口附近。沿火把主路向东可取两处支路宝箱，再沿多段回头坡折上高台，尽头是戴特摩尔。",
    "zones": [
      { "kind": "rock", "poly": [[27, 50], [53, 55], [65, 59], [52, 63], [40, 65], [30, 63]] },
      { "kind": "room", "rect": [45, 10, 29, 13], "label": "Boss空地" }
    ],
    "paths": [
      { "kind": "main", "pts": [[8, 84], [18, 80], [27, 73], [39, 76], [41, 74]], "smooth": false, "label": "坑口到存档",
        "route": { "from": "西南坑口", "to": "入口存档点",
          "steps": ["进矿后沿主道绕第一个弯", "存档点前有一条往左的石壁岔路"],
          "sources": [{ "label": "Hrs-Game · 腐朽的开采所、矿道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0415.html" }, { "label": "ArrPeeGeeZ · 腐朽的开采所实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-derelict.html" }]
        }
      },
      { "kind": "main", "pts": [[41, 74], [53, 78], [68, 76], [75, 68], [91, 66], [102, 61]], "smooth": false, "label": "下层矿道",
        "route": { "from": "入口存档点", "to": "东壁火把",
          "steps": ["顺火把沿下层主道向东", "经过通往紫箱的北岔后继续往东壁"],
          "sources": [{ "label": "Hrs-Game · 腐朽的开采所、矿道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0415.html" }, { "label": "ArrPeeGeeZ · 腐朽的开采所实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-derelict.html" }]
        }
      },
      { "kind": "stairs", "pts": [[102, 61], [107, 50], [98, 46], [83, 45], [75, 49], [61, 49], [56, 52]], "smooth": false, "label": "东壁回头坡",
        "route": { "from": "东壁火把", "to": "上层回弯",
          "steps": ["东壁取完钱箱后上坡", "主路折向西，经过李子箱岔口"],
          "sources": [{ "label": "Hrs-Game · 腐朽的开采所、矿道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0415.html" }, { "label": "ArrPeeGeeZ · 腐朽的开采所实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-derelict.html" }]
        }
      },
      { "kind": "stairs", "pts": [[56, 52], [50, 47], [47, 46], [47, 39], [61, 36], [86, 38], [104, 35], [110, 30], [119, 27], [110, 29], [97, 29], [86, 24], [76, 23], [65, 17]], "smooth": false, "label": "上层矿道回头坡",
        "route": { "from": "上层回弯", "to": "戴特摩尔空地",
          "steps": ["沿火把绕上层长坡", "到东端回弯以后向西上到Boss空地"],
          "sources": [{ "label": "Hrs-Game · 腐朽的开采所、矿道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0415.html" }, { "label": "ArrPeeGeeZ · 腐朽的开采所实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-derelict.html" }]
        }
      },
      { "kind": "hidden", "pts": [[102, 61], [111, 60], [114, 66], [113, 74]], "smooth": false, "label": "东壁灯旁暗路",
        "route": { "from": "东壁火把", "to": "10,000叶",
          "steps": ["在紧贴东岩壁的火把旁贴墙找开口", "沿窄路下到看得见的低处钱箱"],
          "sources": [{ "label": "Hrs-Game · 腐朽的开采所、矿道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0415.html" }, { "label": "ArrPeeGeeZ · 腐朽的开采所实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-derelict.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[75, 68], [69, 65], [59, 65], [51, 68]], "smooth": false, "label": "北支路绕箱堆",
        "route": { "from": "下层北岔口", "to": "昏迷耐性石",
          "steps": ["存档后见火把向北进岔道", "越过箱堆往左，使用泰里翁开紫箱"],
          "sources": [{ "label": "Hrs-Game · 腐朽的开采所、矿道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0415.html" }, { "label": "ArrPeeGeeZ · 腐朽的开采所实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-derelict.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[83, 45], [76, 51], [73, 57]], "smooth": false, "label": "上坡处李子箱",
        "route": { "from": "东壁回头坡", "to": "SP恢复的李子（大）",
          "steps": ["离开东壁暗路后沿坡向北", "折西的第一处短岔去李子箱"],
          "sources": [{ "label": "Hrs-Game · 腐朽的开采所、矿道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0415.html" }, { "label": "ArrPeeGeeZ · 腐朽的开采所实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-derelict.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[47, 46], [29, 46], [18, 43], [19, 39], [36, 35]], "smooth": false, "label": "上层西侧长岔",
        "route": { "from": "上层回弯", "to": "复活的橄榄（特大）",
          "steps": ["在李子箱岔路后继续往高处走", "到另外一个西向岔口，沿边路绕到西端箱"],
          "sources": [{ "label": "Hrs-Game · 腐朽的开采所、矿道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0415.html" }, { "label": "ArrPeeGeeZ · 腐朽的开采所实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-derelict.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[27, 73], [22, 64], [12, 59]], "smooth": false, "label": "存档点前西岔",
        "route": { "from": "入口首弯", "to": "风之精灵石（特大）",
          "steps": ["进坑后先寻找存档点西边的支路", "沿岩壁到尽头取石"],
          "sources": [{ "label": "Hrs-Game · 腐朽的开采所、矿道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0415.html" }, { "label": "ArrPeeGeeZ · 腐朽的开采所实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-derelict.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[65, 17], [56, 17]], "smooth": false, "label": "Boss房箱子",
        "route": { "from": "戴特摩尔空地", "to": "暴力之剑",
          "steps": ["击败戴特摩尔后", "走到Boss空地左端开箱"],
          "sources": [{ "label": "Hrs-Game · 腐朽的开采所、矿道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0415.html" }, { "label": "ArrPeeGeeZ · 腐朽的开采所实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-derelict.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [8, 84], "to": "south_quarrycrest_pass", "label": "坑口（往南库欧利克雷斯特崖道）", "dir": "西南", "lp": "r" },
      { "kind": "landmark", "at": [102, 61], "label": "东壁火把", "lp": "b" },
      { "kind": "danger", "at": [39, 76], "label": "入口后第一处火把", "lp": "b" },
      { "kind": "chest_red", "at": [113, 74], "tr": [0], "note": "沿下层主道走到东岩壁，紧挨贴墙火把找隐路，沿内弯下到钱箱。", "lp": "r" },
      { "kind": "chest_purple", "at": [51, 68], "tr": [1], "note": "过入口存档点后沿矿道走到往北的火把岔口，向北再绕到木箱堆左侧，需泰里翁开锁。", "lp": "t" },
      { "kind": "chest", "at": [73, 57], "tr": [2], "note": "从东壁隐路返回主路，向北上坡，在最先出现的向西支路尽头取箱。", "lp": "r" },
      { "kind": "chest", "at": [36, 35], "tr": [3], "note": "取过李子箱后继续沿主路上坡，到下一处西岔后向左走到底。", "lp": "r" },
      { "kind": "chest", "at": [12, 59], "tr": [4], "note": "从入口上坡，在到存档点之前沿左手第一条北向岔路前行到底。", "lp": "l" },
      { "kind": "save", "at": [41, 74], "label": "存档点", "lp": "t" },
      { "kind": "boss", "at": [65, 17], "label": "戴特摩尔", "lp": "b" },
      { "kind": "chest_red", "at": [56, 17], "tr": [5], "note": "穿过上层长段回头坡到最深处，击败戴特摩尔后才能开箱。", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 腐朽的开采所、矿道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0415.html" },
      { "label": "ArrPeeGeeZ · 腐朽的开采所实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-derelict.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "依攻略图和实走顺序绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [102, 61], "roads": [1, 2, 4], "note": "东壁火把旁的暗路去低处钱箱，北上回头坡进上层。" },
      { "label": "B", "at": [47, 46], "roads": [3, 7], "note": "西走取特大复活的橄榄，主路往东绕上Boss台地。" }
    ]
  },
  "orewell": {
    "theme": "village",
    "size": [129, 94],
    "note": "南崖道入口从东南进村；沿下村街向西去杂货店与悲伤的母亲，沿东侧向北转入诊治小屋与中央街道。最西北方岔路往卢贝之森。",
    "zones": [
      { "kind": "building", "rect": [28, 30, 15, 13], "label": "北侧酒馆" },
      { "kind": "building", "rect": [100, 56, 13, 12], "label": "南侧旅店" },
      { "kind": "house", "rect": [82, 24, 14, 11], "label": "东侧病屋" },
      { "kind": "building", "rect": [13, 59, 9, 8], "label": "杂货店" },
      { "kind": "pit", "poly": [[38, 49], [79, 49], [90, 58], [94, 64], [30, 65]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[16, 24], [32, 24], [44, 24], [44, 40]], "smooth": false, "label": "卢贝方向村路",
        "route": { "from": "卢贝之森出口", "to": "上村街西端",
          "steps": ["从村子西北入口沿街向东", "到北边屋前折向南"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      },
      { "kind": "main", "pts": [[44, 40], [60, 42], [76, 42], [87, 43]], "smooth": false, "label": "东西上村街",
        "route": { "from": "上村街西端", "to": "东侧存档岔路",
          "steps": ["沿北侧连廊向东", "走到东侧主街与存档点汇合处"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      },
      { "kind": "main", "pts": [[87, 43], [96, 55], [106, 69], [108, 70], [113, 77], [117, 85]], "smooth": false, "label": "东侧进村路",
        "route": { "from": "东侧存档岔路", "to": "南欧亚威尔崖道",
          "steps": ["由村东存档点往东南", "经过南侧旅店，出村往南崖道"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      },
      { "kind": "minor", "pts": [[106, 69], [105, 65], [108, 54]], "smooth": false, "label": "旅店上方看守民居",
        "route": { "from": "旅店门口", "to": "一段麻绳",
          "steps": ["找到旅店正上方的守门人", "挑战或挑衅守门人，让路后进屋开箱"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[44, 40], [38, 46], [25, 50]], "smooth": false, "label": "酒馆内",
        "route": { "from": "上村街西端", "to": "68叶",
          "steps": ["从上村街找到酒馆入口", "进屋绕桌后面开箱"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[87, 43], [86, 36]], "smooth": false, "label": "东侧存档小路",
        "route": { "from": "中央连廊东端", "to": "东侧小屋存档点",
          "steps": ["连廊东端附近找东侧存档点", "存档点旁边有可进入的房屋"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 36], [87, 30]], "smooth": false, "label": "亚芬章节小屋",
        "route": { "from": "东侧存档点", "to": "东北病人小屋",
          "steps": ["存档点旁进入东北大屋", "继续亚芬第4章剧情"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      },
      { "kind": "minor", "pts": [[87, 30], [89, 35]], "smooth": false, "label": "病屋后墙",
        "route": { "from": "东北病人小屋", "to": "药的素材（扩散）",
          "steps": ["进入存档点旁房屋", "沿后墙向右取箱"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[44, 24], [45, 18], [50, 15]], "smooth": false, "label": "北侧高路",
        "route": { "from": "上村街西北口", "to": "格拉墨之墓一带",
          "steps": ["在村内西北侧沿北边短坡上行", "章节场景在此一带"],
          "caution": "墓地具体落点按剧情位置示意。",
          "sources": [{ "label": "ArrPeeGeeZ · 亚芬第4章与卢贝之森实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_29.html" }]
        }
      },
      { "kind": "minor", "pts": [[44, 24], [45, 18]], "smooth": false, "label": "西北崖边短路",
        "route": { "from": "西北出口内侧", "to": "落魄商人",
          "steps": ["由西北出口沿路向里", "到北缘崖边和落魄商人对话"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      },
      { "kind": "minor", "pts": [[38, 46], [38, 59]], "smooth": false, "label": "西侧房屋外隐物",
        "route": { "from": "酒馆前", "to": "隐藏的山丘猛击斧",
          "steps": ["先找到磨损的鞋子房屋附近的老人探听", "回到西侧街道寻找闪光点"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      },
      { "kind": "minor", "pts": [[29, 43], [30, 35]], "smooth": false, "label": "看守屋内侧",
        "route": { "from": "守门村民", "to": "磨损的鞋子",
          "steps": ["到酒馆至杂货店之间的看守房", "让门口强度7的村民让路，再进屋取箱"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[87, 43], [81, 46]], "smooth": false, "label": "东侧路旁",
        "route": { "from": "东侧存档岔路", "to": "迟钝的镇民",
          "steps": ["靠东侧热闹的村道", "向沿路村民打听折扣或隐藏物"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      },
      { "kind": "minor", "pts": [[38, 46], [31, 42], [29, 43]], "smooth": false, "label": "西街屋门",
        "route": { "from": "酒馆入口", "to": "看守村民",
          "steps": ["从酒馆朝杂货店方向绕过屋外", "先在门口处理守门村民"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      },
      { "kind": "main", "pts": [[108, 70], [93, 70], [74, 68], [52, 68], [32, 70], [20, 66]], "smooth": false, "label": "下村街",
        "route": { "from": "旅店南端", "to": "悲伤的母亲",
          "steps": ["沿下村街向西绕过低处岩壁", "经过杂货店后，找村西南的母亲"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      },
      { "kind": "minor", "pts": [[20, 66], [15, 74]], "smooth": false, "label": "村西南短路",
        "route": { "from": "杂货店前", "to": "村西南民居",
          "steps": ["站在杂货店前", "沿西南短岔走到民居门口"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      },
      { "kind": "main", "pts": [[20, 66], [22, 55], [31, 42]], "smooth": false, "label": "酒馆与杂货店间街道",
        "route": { "from": "杂货店前", "to": "西侧上村街",
          "steps": ["由杂货店前朝北上行", "经过守门房附近回到酒馆一带"],
          "sources": [{ "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [16, 24], "to": "trail_to_forest_of_rubeh", "label": "西北出口（往卢贝之森）", "dir": "西", "lp": "r" },
      { "kind": "exit", "at": [117, 85], "to": "south_orewell_pass", "label": "东南出口（往南欧亚威尔崖道）", "dir": "东南", "lp": "l" },
      { "kind": "tavern", "at": [38, 46], "label": "酒馆", "note": "亚芬第4章在此与欧根交谈。", "lp": "l" },
      { "kind": "inn", "at": [105, 65], "label": "南侧旅店", "lp": "r" },
      { "kind": "shop", "at": [20, 66], "label": "杂货店（含装备）", "note": "不卖药材；探听村民情报后追加食人魔猛击斧。", "lp": "b" },
      { "kind": "house", "at": [87, 30], "label": "东北小屋（病人）", "lp": "b" },
      { "kind": "landmark", "at": [50, 15], "label": "格拉墨之墓", "lp": "r" },
      { "kind": "npc", "at": [45, 18], "label": "落魄商人", "npc": [4], "note": "村西北，支线「无路可退的男子」。", "lp": "r" },
      { "kind": "hidden", "at": [38, 59], "tr": [4], "label": "隐藏：山丘猛击斧", "note": "向村内老人探听后回到西侧村街，寻找闪光点。", "lp": "r" },
      { "kind": "npc", "at": [29, 43], "label": "老人（妻子守门）", "npc": [3], "lp": "r" },
      { "kind": "npc", "at": [81, 46], "label": "迟钝的镇民", "npc": [0], "lp": "t" },
      { "kind": "chest", "at": [108, 54], "tr": [0], "note": "从东南入口上到村南旅店。在旅店正上方找守门民居，挑战或挑衅清开强度6的守门人后进屋取箱。", "lp": "r" },
      { "kind": "chest", "at": [89, 35], "tr": [1], "note": "到村东侧存档点，进入旁边房屋，沿室内后墙向右侧找箱。", "lp": "r" },
      { "kind": "chest", "at": [30, 35], "tr": [2], "note": "从村西侧进入酒馆，在屋内绕过桌子到后面开箱。", "lp": "l" },
      { "kind": "chest", "at": [25, 50], "tr": [3], "note": "沿酒馆和杂货店之间的西街到看守房，挑战或挑衅让强度7的守门人让路，进屋取箱。", "lp": "b" },
      { "kind": "hidden", "at": [32, 70], "tr": [5], "label": "村民情报隐藏物", "note": "分别向村民、悲伤的母亲、迟钝的镇民和懒汉探听；图中情报点为合并标记。", "lp": "t" },
      { "kind": "landmark", "at": [76, 42], "label": "中央村街（欧根病倒处，示意）", "lp": "t" },
      { "kind": "npc", "at": [15, 74], "label": "悲伤的母亲", "npc": [5], "note": "村西南，支线「不成器的儿子」。", "lp": "r" },
      { "kind": "npc", "at": [108, 70], "label": "村民（更丰富的商品）", "npc": [2], "lp": "b" },
      { "kind": "npc", "at": [113, 77], "label": "村民（火之精灵石）", "npc": [1], "lp": "t" },
      { "kind": "save", "at": [86, 36], "label": "东侧存档点", "lp": "b" },
      { "kind": "npc", "at": [115, 82], "label": "艾蜜莉（第三段）", "note": "完成「托付龙蛋的少女艾蜜莉（2）」后在东南村口出现。", "lp": "l" },
      { "kind": "landmark", "at": [44, 24], "label": "西北短岔", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 欧亚威尔城镇、三条村街与居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0408.html" },
      { "label": "ArrPeeGeeZ · 亚芬第4章与卢贝之森实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_29.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "普通宝箱进入方式以文字攻略为准，若干房屋内图点、剧情点和隐藏物位置为区域示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [44, 40], "roads": [0, 1, 4], "note": "西北去卢贝之森，东边进中央村街，左下进酒馆。" },
      { "label": "B", "at": [108, 70], "roads": [2, 14], "note": "往西去杂货店与母亲，东南出村。" }
    ]
  }
});
OT2.addDetail("cliftlands", {
  "trail_to_forest_of_rubeh": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从欧亚威尔出来沿路向左。先在存档点东侧下坡取秘药的素材（扩散），过存档点后从下一处岔口向南拿钱箱。再爬坡过吊桥，桥西可下坡到低处石榴箱。",
    "zones": [
      { "kind": "pit", "poly": [[29, 18], [39, 18], [40, 46], [28, 46]] },
      { "kind": "cliff", "poly": [[0, 0], [40, 0], [30, 10], [14, 16], [0, 14]] },
      { "kind": "cliff", "poly": [[60, 0], [100, 0], [100, 40], [86, 30], [76, 16]] },
      { "kind": "rock", "rect": [4, 44, 18, 14] }
    ],
    "paths": [
      { "kind": "main", "pts": [[96, 64], [82, 60], [70, 58]], "smooth": false, "label": "出村向左",
        "route": { "from": "欧亚威尔出口", "to": "东段第一个岔路",
          "steps": ["出村沿崖道向西", "到存档点之前的第一个岔路"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "stairs", "pts": [[70, 58], [62, 64], [54, 66]], "smooth": false, "label": "先不去存档点，向左下坡",
        "route": { "from": "东段第一个岔路", "to": "秘药的素材（扩散）",
          "steps": ["先别向高处存档点走", "沿朝左的低坡走到第一枚箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }, { "label": "ArrPeeGeeZ · 亚芬第4章与卢贝之森实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_29.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[70, 58], [70, 46]], "smooth": false, "label": "东段存档点",
        "route": { "from": "东段第一个岔路", "to": "东段存档点",
          "steps": ["低坡取箱后回到岔路", "沿北支路到存档点"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "main", "pts": [[70, 46], [52, 44]], "smooth": false, "label": "存档点继续向左",
        "route": { "from": "东段存档点", "to": "中央岔路",
          "steps": ["从存档点向左沿崖走", "到可向下或上吊桥的下一处岔路"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[52, 44], [48, 54], [40, 60], [34, 60]], "smooth": false, "label": "往南绕到死路",
        "route": { "from": "中央岔路", "to": "20,000叶",
          "steps": ["在岔口选择向下的路", "沿南侧回弯走到钱箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }, { "label": "ArrPeeGeeZ · 亚芬第4章与卢贝之森实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_29.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[52, 44], [44, 36]], "smooth": false, "label": "爬坡",
        "route": { "from": "中央岔路", "to": "吊桥东头",
          "steps": ["走主道爬坡到上层", "找横跨峡谷的木桥"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "bridge", "pts": [[44, 36], [24, 32]], "smooth": false, "label": "吊桥西头",
        "route": { "from": "吊桥东头", "to": "吊桥西头",
          "steps": ["从东岸走木桥横跨断面", "到西侧留意南下支路"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "stairs", "pts": [[21, 27.5], [20, 37], [26, 43], [34, 39], [34, 34], [34, 29]], "smooth": false, "label": "过桥后向南下坡（桥下）",
        "route": { "from": "吊桥西端下坡岔口", "to": "BP恢复的石榴（大）",
          "steps": ["过桥后立刻转南沿斜坡向下", "到桥下的低处岔路开箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }, { "label": "ArrPeeGeeZ · 亚芬第4章与卢贝之森实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_29.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[24, 32], [16, 20], [8, 10], [3, 4]], "smooth": false, "label": "卢贝之森入口",
        "route": { "from": "吊桥西头", "to": "卢贝之森入口",
          "steps": ["沿桥后主路朝西北走", "绕上崖口进入卢贝之森"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [96, 64], "to": "orewell", "label": "往欧亚威尔", "dir": "东南", "lp": "l" },
      { "kind": "exit", "at": [3, 4], "to": "forest_of_rubeh", "label": "卢贝之森入口", "dir": "西北", "lp": "r" },
      { "kind": "danger", "at": [84, 60], "label": "诡异的鸟/四丈蜘蛛", "lp": "t" },
      { "kind": "landmark", "at": [70, 58], "label": "第一个岔路", "lp": "b" },
      { "kind": "chest", "at": [54, 66], "tr": [0], "lp": "l", "note": "出欧亚威尔后沿路向西，在第一个存档点之前选左侧下坡，去低处箱。" },
      { "kind": "save", "at": [70, 46], "label": "存档点", "lp": "r" },
      { "kind": "chest_red", "at": [34, 60], "tr": [1], "lp": "l", "note": "经过存档点继续往西，到中央岔路往下走，沿南侧回弯走到底。" },
      { "kind": "landmark", "at": [34, 34], "label": "吊桥", "lp": "t" },
      { "kind": "chest", "at": [34, 29], "tr": [2], "lp": "b", "note": "由主路爬坡并走过吊桥，在对岸立刻向南下坡，沿桥下短路取箱。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" },
      { "label": "ArrPeeGeeZ · 亚芬第4章与卢贝之森实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_29.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "走法按攻略与实走记录核对，分区为方便阅读而展开。道路和图点坐标为相对示意。",
    "crossings": [
      { "at": [34, 34], "over": 6, "under": 7, "note": "吊桥在上面，沿西端绕下的低路通石榴箱。", "labelAt": [39, 27] }
    ],
    "junctions": [
      { "label": "A", "at": [70, 58], "roads": [0, 1, 2], "note": "左边下坡有粉，北侧到存档点。" },
      { "label": "B", "at": [52, 44], "roads": [3, 4, 5], "note": "往下去钱箱，上坡走吊桥。" },
      { "label": "C", "at": [21, 27.5], "roads": [7, 8], "note": "过桥后向南降到低处箱子，主路继续去森林。" }
    ]
  },
  "forest_of_rubeh": {
    "theme": "forest",
    "size": [120, 90],
    "note": "森林分入口外围、西侧支路及内部。内外画面之间通过上方存档口换景；西侧木桥通可选岔路。内部中央长坡通往瀑布旁的Boss，左右与下层走道各有隐藏箱。",
    "zones": [
      { "kind": "room", "rect": [54, 52, 64, 36], "label": "外围区域" },
      { "kind": "room", "rect": [2, 40, 46, 48], "label": "西侧区域" },
      { "kind": "room", "rect": [2, 2, 40, 34], "label": "西侧新画面" },
      { "kind": "room", "rect": [54, 34, 64, 16] },
      { "kind": "room", "rect": [46, 2, 72, 30] },
      { "kind": "grass", "rect": [100, 36, 16, 6], "label": "北部区域" },
      { "kind": "grass", "rect": [100, 2, 16, 6], "label": "内部区域" },
      { "kind": "water", "poly": [[64, 0], [72, 0], [71, 6], [65, 6]] },
      { "kind": "rock", "poly": [[60, 78], [68, 76], [68, 82], [62, 84]] },
      { "kind": "forest", "circle": [50, 12, 4] },
      { "kind": "rock", "circle": [32, 84, 2] },
      { "kind": "pit", "poly": [[5, 33], [20, 33], [22, 39], [15, 42], [6, 41]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[104, 88], [100, 80]], "smooth": false, "label": "外围首岔",
        "route": { "from": "森林入口", "to": "外围首岔",
          "steps": ["进森林沿岩壁走向第二支火把", "看清左右短路"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[100, 80], [114, 84]], "smooth": false, "label": "进入后向右（南侧边缘）",
        "route": { "from": "外围首岔", "to": "火焰避邪符",
          "steps": ["第二支火把附近往右并沿南边墙", "开紫箱需泰里翁"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "main", "pts": [[100, 80], [92, 72]], "smooth": false, "label": "前方火把岔路",
        "route": { "from": "外围首岔", "to": "前方火把岔路",
          "steps": ["由入口主路继续北上", "到可以沿两边石墙探索的路口"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[92, 72], [80, 74], [74, 76]], "smooth": false, "label": "向上时立刻贴左墙的小路",
        "route": { "from": "前方火把岔路", "to": "BP恢复的石榴（大）",
          "steps": ["在上行时贴左墙立即分岔", "沿短路走到底"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "hidden", "pts": [[74, 76], [64, 82], [58, 84]], "smooth": false, "label": "外围西南角（巨石后）",
        "route": { "from": "BP恢复的石榴箱旁", "to": "放了银块的皮袋",
          "steps": ["沿左侧树梢背后往外围西南走", "绕过遮挡视线的岩石找箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[100, 80], [110, 72], [112, 62]], "smooth": false, "label": "首画面右侧被树遮挡的死路",
        "route": { "from": "外围首岔", "to": "另一枚BP恢复的石榴（大）",
          "steps": ["在首画面右手找被树遮住的路", "沿坡到死路北缘"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[92, 72], [100, 64], [104, 56]], "smooth": false, "label": "贴右墙上观景台",
        "route": { "from": "前方火把岔路", "to": "风之精灵石（大）",
          "steps": ["从第二支火把向右贴墙上坡", "到右侧悬崖末端开箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "main", "pts": [[92, 72], [86, 62]], "smooth": false, "label": "外围存档路口",
        "route": { "from": "前方火把岔路", "to": "外围存档路口",
          "steps": ["沿中央主道经过火把", "找到通往更深处的岔路"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 62], [72, 58], [70, 58], [62, 56], [50, 52], [44, 54]], "smooth": false, "label": "贴左侧通往西北（西路）",
        "route": { "from": "外围存档路口", "to": "西路入口",
          "steps": ["沿贴左的长支线绕过箱子", "继续向西北转上西路"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "main", "pts": [[86, 62], [86, 46], [88, 30]], "smooth": false, "label": "内部三岔",
        "route": { "from": "外围存档路口", "to": "内部三岔",
          "steps": ["沿中部火把主路向北", "经过换景前的存档点后进入内部"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 46], [72, 38], [64, 36]], "smooth": false, "label": "北部区域进入后往西北",
        "route": { "from": "北部换景口附近", "to": "昏迷耐性石",
          "steps": ["到内部前的北端路段", "走往西北的支路至箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[88, 30], [74, 26], [56, 22]], "smooth": false, "label": "左路（途中、尽头各一箱）",
        "route": { "from": "内部三岔", "to": "左路双箱",
          "steps": ["从中央三岔走左支且先绕低坡", "稍远处另有隐藏拱门，继续走到尽头取第二箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "main", "pts": [[88, 30], [86, 20]], "smooth": false, "label": "内部北侧横岔",
        "route": { "from": "内部三岔", "to": "内部北侧横岔",
          "steps": ["中央路线向北走到下一处可左右转弯的横道", "记住返程回到高坡口"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 20], [96, 18]], "smooth": false, "label": "先往北，右侧",
        "route": { "from": "内部北侧横岔", "to": "HP恢复的葡萄（大）",
          "steps": ["沿横岔向右绕到岩块旁", "找就近箱子"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 20], [72, 14], [56, 10]], "smooth": false, "label": "向西到最左侧大树",
        "route": { "from": "内部北侧横岔", "to": "帝国盔甲",
          "steps": ["沿向西的支路深入", "绕最左边的大树寻找被树遮住的箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "main", "pts": [[86, 20], [84, 12], [80, 5]], "smooth": false, "label": "中路（瀑布崖顶）",
        "route": { "from": "内部北侧横岔", "to": "瀑布崖顶",
          "steps": ["找Boss前的存档点", "由存档点沿点着火把的坡上到崖顶触发战斗"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[84, 12], [98, 8], [104, 14], [104, 24]], "smooth": false, "label": "存档点向右，坡道下方南侧小路",
        "route": { "from": "Boss前存档点", "to": "毒治疗药草",
          "steps": ["从存档点向右后别上主坡", "顺坡下方偏南的小路找到箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[44, 54], [40, 66], [32, 80], [24, 82]], "smooth": false, "label": "西路南段",
        "route": { "from": "西路入口", "to": "西路南端回弯",
          "steps": ["从内部外围的连接岔口沿左路向南绕", "到西侧回头弯"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "hidden", "pts": [[32, 80], [33, 82], [36, 86]], "smooth": false, "label": "贴右墙绕到断柱后",
        "route": { "from": "西路南端回弯", "to": "超含毒的素材（扩散）",
          "steps": ["在南段转上前贴右墙", "绕进断柱背后的暗道取箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }, { "label": "ArrPeeGeeZ · 亚芬第4章与卢贝之森实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_29.html" }]
        }
      },
      { "kind": "minor", "pts": [[24, 82], [16, 70], [16, 56]], "smooth": false, "label": "转北",
        "route": { "from": "西路南端回弯", "to": "SP恢复的李子（大）",
          "steps": ["继续向北绕到西侧一棵窄树", "树背面的靠路处开箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "stairs", "pts": [[16, 56], [16, 48], [26, 44]], "smooth": false, "label": "树旁向北再向右上坡",
        "route": { "from": "西路窄树旁", "to": "超含毒的素材",
          "steps": ["从窄树边走向北面的火把", "顺对面的台阶向右上到箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[16, 48], [10, 42]], "smooth": false, "label": "可疑木桥南头",
        "route": { "from": "西路上坡岔口", "to": "可疑木桥南头",
          "steps": ["在树旁上坡途中找靠左通道", "沿西端走到木桥前"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "bridge", "pts": [[10, 42], [10, 32]], "smooth": false, "label": "可疑木桥",
        "route": { "from": "可疑木桥南头", "to": "可疑木桥北头",
          "steps": ["走狭窄木桥跨过低谷", "到重新换景的一边"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[10, 42], [6, 50]], "smooth": false, "label": "秘药的素材",
        "route": { "from": "可疑木桥南头", "to": "秘药的素材",
          "steps": ["到桥前走朝南短岔", "在树木附近开箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[10, 32], [14, 24]], "smooth": false, "label": "西侧换景岔路",
        "route": { "from": "可疑木桥北头", "to": "西侧换景岔路",
          "steps": ["走过木桥后进入西侧另一画面", "向前到左右岔路口"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "minor", "pts": [[14, 24], [18, 8]], "smooth": false, "label": "新画面北面",
        "route": { "from": "西侧换景岔路", "to": "强化弓·隼",
          "steps": ["过木桥后沿北侧大路", "到画面靠左上侧一段拿弓"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }]
        }
      },
      { "kind": "hidden", "pts": [[14, 24], [24, 27], [30, 28], [36, 32]], "smooth": false, "label": "地下小路（死路）",
        "route": { "from": "西侧换景岔路", "to": "30,000叶",
          "steps": ["离开桥后沿偏右的墙找地下暗道", "走到隐蔽支路尽头开箱"],
          "sources": [{ "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" }, { "label": "ArrPeeGeeZ · 亚芬第4章与卢贝之森实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_29.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [104, 88], "to": "trail_to_forest_of_rubeh", "label": "森林入口", "dir": "东南", "lp": "l" },
      { "kind": "chest_purple", "at": [114, 84], "tr": [0], "note": "走到入口第二支火把附近，沿右侧南墙的支路走到底开紫箱。", "lp": "l" },
      { "kind": "chest", "at": [74, 76], "tr": [2], "lp": "b", "note": "从入口向上时，立即沿左手墙旁的窄道走到第一个箱。" },
      { "kind": "chest_red", "at": [58, 84], "tr": [8], "note": "沿外围左路到西南角后，绕过遮挡视线的巨石贴边找箱。", "lp": "t" },
      { "kind": "chest", "at": [112, 62], "tr": [11], "note": "在外围首段沿右侧长支路走到被树挡住的死路北缘。", "lp": "l" },
      { "kind": "chest", "at": [104, 56], "tr": [1], "note": "第二支火把处向右走，沿悬崖旁的小路上到观景台。", "lp": "l" },
      { "kind": "chest", "at": [70, 58], "tr": [3], "lp": "b", "note": "沿外围北端通向西路的长支线进林中，在西路岔口前的短道旁取箱。" },
      { "kind": "chest_red", "at": [64, 36], "tr": [4], "lp": "b", "note": "内外画面换景的北端道路附近，沿西北支道至尽头取箱。" },
      { "kind": "landmark", "at": [88, 30], "label": "内部三岔路", "lp": "r" },
      { "kind": "chest", "at": [74, 26], "tr": [13], "label": "HP全体恢复的葡萄（左路途中）", "lp": "b", "note": "进入内部三岔后取左支的低道；先拿途中箱，再穿靠墙的隐蔽拱门走到尽头。" },
      { "kind": "chest", "at": [56, 22], "tr": [13], "label": "HP/SPHP/SP/BP恢复的果酱（左路尽头）", "lp": "b", "note": "进入内部三岔后取左支的低道；先拿途中箱，再穿靠墙的隐蔽拱门走到尽头。" },
      { "kind": "chest", "at": [96, 18], "tr": [14], "lp": "r", "note": "内部中路到第二处横岔后，向右绕到岩块旁找箱。" },
      { "kind": "chest_red", "at": [56, 10], "tr": [15], "note": "内部中路的北侧横岔向西，绕到最左边的大树背后。", "lp": "t" },
      { "kind": "save", "at": [84, 12], "label": "Boss前存档点", "lp": "l" },
      { "kind": "boss", "at": [80, 5], "label": "天狗鹫（瀑布崖顶）", "lp": "r" },
      { "kind": "chest", "at": [104, 24], "tr": [16], "lp": "b", "note": "Boss前存档点向右，沿火把主坡旁的低处小道往南走到箱。" },
      { "kind": "chest", "at": [36, 86], "tr": [7], "note": "在西路南段转北处贴右墙，绕到断柱后的暗道开箱。", "lp": "r" },
      { "kind": "chest", "at": [16, 56], "tr": [6], "note": "沿西侧道路转北，到窄树时绕到树背取箱。", "lp": "r" },
      { "kind": "chest", "at": [26, 44], "tr": [12], "lp": "r", "note": "西路窄树旁向北，过火把后向右沿坡走到箱。" },
      { "kind": "chest", "at": [6, 50], "tr": [5], "note": "走卢贝之森西支路，在可疑木桥南端的短岔走到树边开箱。", "lp": "r" },
      { "kind": "landmark", "at": [10, 37], "label": "可疑木桥", "lp": "r" },
      { "kind": "chest_red", "at": [18, 8], "tr": [9], "lp": "r", "note": "从西路可疑木桥一侧进入新画面，沿岔口向北走到弓箱所在的平台。" },
      { "kind": "chest_red", "at": [36, 32], "tr": [10], "lp": "t", "note": "可疑木桥后进入新画面，贴靠右侧墙沿暗道走到尽头。" },
      { "kind": "save", "at": [86, 46], "label": "换景前存档点", "lp": "r" },
      { "kind": "landmark", "at": [100, 80], "label": "外围岔口", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 卢贝之森道路、内外多个画面与桥道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0409.html" },
      { "label": "ArrPeeGeeZ · 亚芬第4章与卢贝之森实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_29.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "大型地图拆分为外围、西侧与内部几个画面。不同攻略对部分角落普通箱的物品记载不一致，保留原清单措辞，具体方位以实走相对顺序为准。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [100, 80], "roads": [0, 1, 2, 5], "note": "右下和右侧是箱子支路，向北走外围主路。" },
      { "label": "B", "at": [86, 62], "roads": [7, 8, 9], "note": "向左到西支路，向北到内部换景口。" },
      { "label": "C", "at": [88, 30], "roads": [9, 11, 12], "note": "左支有双箱，向北到Boss区。" },
      { "label": "D", "at": [10, 42], "roads": [21, 22, 23], "note": "桥前南岔拿种子，过桥到西侧新画面。" }
    ]
  },
  "south_orewell_pass": {
    "theme": "mountain",
    "size": [150, 98],
    "note": "地图下端接北利维福德川道，东口接南库欧利克雷斯特。中央有南北分段的西桥和东桥。走上层北部三岔后向西绕石壁，经过神秘骑士可进入龙咏神殿。",
    "zones": [
      { "kind": "pit", "poly": [[49, 40], [72, 40], [87, 47], [89, 68], [66, 78], [47, 69], [47, 54]] },
      { "kind": "cliff", "rect": [12, 15, 27, 15], "label": "西侧山壁" }
    ],
    "paths": [
      { "kind": "main", "pts": [[33, 89], [33, 80], [43, 76], [46, 69]], "smooth": false, "label": "川道入口上坡",
        "route": { "from": "北利维福德川道", "to": "西桥南头",
          "steps": ["从南口沿斜坡绕岩脚上行", "到西桥南端"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }]
        }
      },
      { "kind": "main", "pts": [[94, 69], [105, 73], [128, 78], [138, 72], [136, 66], [140, 61]], "smooth": false, "label": "东口下层崖道",
        "route": { "from": "东桥南头", "to": "南库欧利克雷斯特崖道",
          "steps": ["东桥南头向东沿低道绕过大岩块", "经回头弯到右侧出口"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }]
        }
      },
      { "kind": "bridge", "pts": [[44, 54], [47, 47], [51, 38]], "smooth": false, "label": "存档点北上过桥",
        "route": { "from": "西桥存档点", "to": "西桥北头",
          "steps": ["从存档点沿西桥北段上桥", "跨到北侧高处，继续往东可到三岔"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }]
        }
      },
      { "kind": "main", "pts": [[89, 41], [81, 29], [79, 22]], "smooth": false, "label": "北侧高坡",
        "route": { "from": "高处三岔", "to": "神殿路岔口",
          "steps": ["从东西向高路折北", "到分向东北箱子与西北神殿的岔口"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }]
        }
      },
      { "kind": "bridge", "pts": [[46, 69], [45, 60], [44, 54]], "smooth": false, "label": "西桥南段",
        "route": { "from": "西桥南头", "to": "西桥存档点",
          "steps": ["沿西桥南段迈上木桥", "到西侧存档点附近的出口岔口"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }]
        }
      },
      { "kind": "main", "pts": [[44, 54], [32, 51], [21, 49], [11, 44], [8, 32]], "smooth": false, "label": "欧亚威尔入口路",
        "route": { "from": "西桥存档点", "to": "欧亚威尔",
          "steps": ["从西桥存档点沿左边崖路往西", "在西端回弯后向北进村"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }]
        }
      },
      { "kind": "main", "pts": [[79, 22], [72, 20], [65, 20], [56, 19], [48, 16], [48, 11], [61, 10]], "smooth": false, "label": "神殿崖侧回弯",
        "route": { "from": "神殿路岔口", "to": "龙咏神殿",
          "steps": ["走左侧崖道经过神秘骑士", "绕着岩壁回弯，沿北端短路进神殿"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }]
        }
      },
      { "kind": "minor", "pts": [[79, 22], [90, 17], [101, 15], [109, 14], [100, 10], [93, 9]], "smooth": false, "label": "神殿岔口东北尽头",
        "route": { "from": "神殿路岔口", "to": "BP恢复的石榴（特大）",
          "steps": ["接近神殿方向时在三岔往右", "顺石坡走到东北端的箱子"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[89, 41], [100, 41], [112, 47], [106, 52], [102, 59]], "smooth": false, "label": "东桥北端向右",
        "route": { "from": "高处三岔", "to": "火之精灵石（大）",
          "steps": ["过东桥后沿右边贴岩壁支线", "绕过小旗后走到短路尽头"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[44, 54], [32, 57], [24, 58], [29, 62], [31, 66]], "smooth": false, "label": "西侧存档点下坡",
        "route": { "from": "西桥存档点", "to": "HP恢复的葡萄（大）",
          "steps": ["从靠欧亚威尔的存档点回到桥边", "往左下坡并回弯到低处箱"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[94, 69], [91, 80], [96, 87], [113, 89], [134, 90]], "smooth": false, "label": "南侧低道回弯",
        "route": { "from": "东桥南头", "to": "复活的橄榄（大）",
          "steps": ["在东桥南端找低处窄坡", "下去后向右走到最南边的箱"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[89, 41], [94, 50], [94, 69]], "smooth": false, "label": "东桥",
        "route": { "from": "高处三岔", "to": "东桥南头",
          "steps": ["从上层岔道沿右边下至东桥", "走到桥南端可去东出口或南侧取箱"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }]
        }
      },
      { "kind": "main", "pts": [[51, 38], [61, 32], [76, 34], [89, 41]], "smooth": false, "label": "北侧高路",
        "route": { "from": "西桥北头", "to": "高处三岔",
          "steps": ["走桥北高路向东", "到三岔可向北去神殿或转东过桥"],
          "sources": [{ "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [33, 89], "to": "riverlands/north_riverford_traverse", "label": "往北利维福德川道", "dir": "南", "lp": "r" },
      { "kind": "exit", "at": [140, 61], "to": "south_quarrycrest_pass", "label": "往南库欧利克雷斯特崖道", "dir": "东", "lp": "l" },
      { "kind": "exit", "at": [8, 32], "to": "orewell", "label": "往欧亚威尔", "dir": "西北", "lp": "r" },
      { "kind": "exit", "at": [61, 10], "to": "dragonsong_fane", "label": "龙咏神殿入口", "dir": "北", "lp": "r" },
      { "kind": "save", "at": [39, 50], "label": "西桥存档点", "lp": "l" },
      { "kind": "npc", "at": [65, 20], "label": "神秘骑士（符文手斧）", "npc": [0], "note": "位置为示意。", "lp": "b" },
      { "kind": "npc", "at": [72, 20], "label": "骄傲的侍从", "npc": [1], "note": "完成支线「梦想家贵族」（引导/诱惑路线）后出现，位置为示意。", "lp": "t" },
      { "kind": "landmark", "at": [46, 47], "label": "西桥北段", "lp": "r" },
      { "kind": "chest", "at": [93, 9], "tr": [0], "note": "上到往龙咏神殿的北部岔道后，在分岔处走东北小路，沿回弯石坡上行到底。", "lp": "b" },
      { "kind": "chest", "at": [102, 59], "tr": [1], "note": "从东桥北头往右沿岩壁，经过绿旗后在短路尽头取箱。", "lp": "t" },
      { "kind": "chest", "at": [31, 66], "tr": [2], "note": "由靠欧亚威尔一侧的西桥存档点走西南短下坡，到低处回弯取箱。", "lp": "r" },
      { "kind": "chest", "at": [134, 90], "tr": [3], "note": "到东桥南端找窄坡下到南侧最低道路，沿岩壁向右到底。", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 南欧亚威尔崖道、吊桥和龙咏神殿支路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0406.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "依攻略图和实走顺序绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [44, 54], "roads": [2, 4, 5, 9], "note": "西行进村，过北段桥上高路，下坡取葡萄。" },
      { "label": "B", "at": [89, 41], "roads": [3, 8, 11, 12], "note": "向北上神殿岔口，或走东桥接南侧低道。" },
      { "label": "C", "at": [79, 22], "roads": [3, 6, 7], "note": "西绕到神殿，东北去特大石榴。" }
    ]
  },
  "dragonsong_fane": {
    "theme": "ruins",
    "size": [144, 77],
    "note": "从西侧入口到存档点。向上沿左侧窄阶可取紫箱，沿中部拱门去右侧空地。两枚低处宝箱都从存档点右下的楼梯接近。好奇的神官在艾蜜莉支线第三段出现。",
    "zones": [
      { "kind": "room", "rect": [23, 29, 61, 29], "label": "地下回廊" },
      { "kind": "room", "rect": [45, 51, 29, 20], "label": "下层回廊" },
      { "kind": "field", "rect": [112, 42, 23, 22], "label": "露天空地" }
    ],
    "paths": [
      { "kind": "main", "pts": [[9, 53], [29, 53]], "smooth": false, "label": "西侧门廊",
        "route": { "from": "南欧亚威尔崖道", "to": "神殿内门廊",
          "steps": ["从左侧洞口直走", "经过岩门进入第一段回廊"],
          "sources": [{ "label": "Hrs-Game · 龙咏神殿、窄阶、拱门与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0407.html" }]
        }
      },
      { "kind": "main", "pts": [[29, 53], [40, 49]], "smooth": false, "label": "抵达存档点",
        "route": { "from": "内门廊", "to": "存档点",
          "steps": ["沿低处进前厅", "到存档点确认左右两条楼梯"],
          "sources": [{ "label": "Hrs-Game · 龙咏神殿、窄阶、拱门与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0407.html" }]
        }
      },
      { "kind": "main", "pts": [[40, 49], [45, 37], [58, 37], [65, 34]], "smooth": false, "label": "主回廊上行",
        "route": { "from": "存档点", "to": "拱门列",
          "steps": ["从存档点沿右手主路向上", "到拱门回廊入口"],
          "sources": [{ "label": "Hrs-Game · 龙咏神殿、窄阶、拱门与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0407.html" }]
        }
      },
      { "kind": "stairs", "pts": [[40, 49], [46, 55], [51, 62], [60, 69]], "smooth": false, "label": "存档点右侧下楼",
        "route": { "from": "存档点", "to": "BP恢复的石榴（特大）",
          "steps": ["沿右下楼梯降到下层", "到楼梯脚回身，顺台阶边找前景箱"],
          "sources": [{ "label": "Hrs-Game · 龙咏神殿、窄阶、拱门与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0407.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[60, 69], [70, 67], [70, 58], [60, 53]], "smooth": false, "label": "拱门内回头路",
        "route": { "from": "右侧楼梯底层", "to": "水晶头盔",
          "steps": ["从楼梯脚继续穿入右侧拱门", "转左找被楼梯遮住的背景木箱"],
          "sources": [{ "label": "Hrs-Game · 龙咏神殿、窄阶、拱门与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0407.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[29, 53], [34, 35], [54, 21], [68, 21], [53, 10], [43, 8]], "smooth": false, "label": "左侧顶层窄阶",
        "route": { "from": "存档点左侧门厅", "to": "弓圣的大弓",
          "steps": ["回到存档点一侧的门厅", "沿左侧狭长台阶不断上行，顶端需泰里翁开锁"],
          "sources": [{ "label": "Hrs-Game · 龙咏神殿、窄阶、拱门与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0407.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[65, 34], [72, 33]], "smooth": false, "label": "拱门列背后",
        "route": { "from": "拱门列", "to": "HP全体恢复的葡萄",
          "steps": ["进入开始见草地的拱门列", "沿后壁找木箱"],
          "sources": [{ "label": "Hrs-Game · 龙咏神殿、窄阶、拱门与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0407.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[65, 34], [81, 37], [86, 48], [104, 49], [121, 54]], "smooth": false, "label": "通向露天尽头",
        "route": { "from": "拱门列", "to": "神殿露天空地",
          "steps": ["顺拱门回廊折下", "经过通草地低路的岔口，沿长道向东到空地"],
          "sources": [{ "label": "Hrs-Game · 龙咏神殿、窄阶、拱门与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0407.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 48], [88, 57]], "smooth": false, "label": "南侧草地短岔",
        "route": { "from": "露天回廊入口", "to": "复活的橄榄（特大）",
          "steps": ["沿拱门路到往东的长道前", "转入南侧草地短死路取箱"],
          "sources": [{ "label": "Hrs-Game · 龙咏神殿、窄阶、拱门与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0407.html" }]
        }
      },
      { "kind": "minor", "pts": [[121, 54], [127, 44]], "smooth": false, "label": "露天空地靠北",
        "route": { "from": "露天空地", "to": "昏迷耐性石",
          "steps": ["到回廊东端空地", "沿右上角进深处取箱"],
          "sources": [{ "label": "Hrs-Game · 龙咏神殿、窄阶、拱门与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0407.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [9, 53], "to": "south_orewell_pass", "label": "神殿入口（往南欧亚威尔崖道）", "dir": "西", "lp": "r" },
      { "kind": "danger", "at": [24, 52], "label": "Lv50古代遗物/盗贼", "lp": "r" },
      { "kind": "save", "at": [40, 49], "label": "存档点", "lp": "t" },
      { "kind": "landmark", "at": [114, 55], "label": "燃火的石台", "lp": "t", "note": "祭坛在露天区域，位置示意。" },
      { "kind": "chest_purple", "at": [43, 8], "tr": [0], "note": "由存档点一侧退回门厅，走左上方的窄台阶一直爬到顶，需泰里翁开锁。", "lp": "r" },
      { "kind": "chest_red", "at": [60, 53], "tr": [1], "note": "从存档点右边下楼梯，穿过右侧拱门再向左，找楼梯遮挡的里侧箱。", "lp": "t" },
      { "kind": "chest", "at": [60, 69], "tr": [2], "note": "从存档点右边下楼，到楼梯底端回身，开贴着台阶的前景箱。", "lp": "l" },
      { "kind": "chest_red", "at": [72, 33], "tr": [3], "note": "沿右侧主路进入出现草地的拱门列，贴后墙找红色宝箱。", "lp": "r" },
      { "kind": "chest", "at": [88, 57], "tr": [4], "note": "右侧拱门路上，在通最终空地的长道前走向南的草地短岔。", "lp": "r" },
      { "kind": "chest", "at": [127, 44], "tr": [5], "note": "沿东向回廊走入尽头空地，在右上角找箱。", "lp": "l" },
      { "kind": "npc", "at": [121, 54], "label": "好奇的神官（艾蜜莉III）", "npc": [0], "note": "仅支线「托付龙蛋的少女艾蜜莉（3）」进行中出现，强度8，打倒后必得龙蛋。", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 龙咏神殿、窄阶、拱门与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0407.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "依攻略图和实走顺序绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [40, 49], "roads": [1, 2, 3], "note": "右上是拱门主路，右下经楼梯取两枚箱。" },
      { "label": "B", "at": [65, 34], "roads": [2, 6, 7], "note": "贴后墙取葡萄串，向东通露天空地。" }
    ]
  }
});
