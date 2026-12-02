OT2.addDetail("woodlands", {
  "swarkii": {
    "theme": "village",
    "size": [100, 70],
    "note": "村西出口通往耳语之森，北侧窄口通往北希·沃尔基森道。由西口进入后向东经过中央路口；北叉经过旅店和村长一带，东端酒馆外及旅店旁各有普通箱，石弓在西侧屋内。",
    "zones": [
      { "kind": "forest", "poly": [[0, 0], [40, 0], [36, 8], [20, 12], [0, 16]] },
      { "kind": "forest", "poly": [[76, 0], [100, 0], [100, 16], [90, 12], [80, 8]] },
      { "kind": "forest", "poly": [[72, 70], [80, 62], [100, 64], [100, 70]] },
      { "kind": "building", "rect": [40, 6, 18, 9], "label": "村长家" },
      { "kind": "building", "rect": [8, 26, 14, 8], "label": "旅店" },
      { "kind": "building", "rect": [24, 50, 14, 8], "label": "酒馆" },
      { "kind": "building", "rect": [58, 48, 14, 8], "label": "杂货店" },
      { "kind": "house", "rect": [78, 24, 14, 8], "label": "海茵特家" },
      { "kind": "house", "rect": [64, 26, 8, 6] },
      { "kind": "house", "rect": [26, 30, 8, 6] },
      { "kind": "grass", "rect": [42, 56, 26, 12], "label": "练习场" },
      { "kind": "plaza", "circle": [48, 40, 6], "label": "村中广场" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 44], [16, 44], [32, 42], [48, 40], [64, 38], [80, 38], [86, 36]], "smooth": false, "label": "东端酒馆外",
        "route": { "from": "村西出口", "to": "东端酒馆外",
          "steps": ["由西口向东过中央岔路，沿下方村道到酒馆外。"],
          "sources": [{ "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" }]
        }
      },
      { "kind": "stairs", "pts": [[48, 40], [48, 28], [49, 16]], "smooth": false, "label": "上坡到村长家",
        "route": { "from": "中央路口", "to": "村长家外",
          "steps": ["从村中沿坡向北，抵达村长所在的平台。"],
          "sources": [{ "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 28], [60, 22], [66, 12], [68, 2]], "smooth": false, "label": "北口森道",
        "route": { "from": "北侧平台", "to": "北希·沃尔基森道",
          "steps": ["从旅店西侧沿北口窄路出村。"],
          "sources": [{ "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" }]
        }
      },
      { "kind": "minor", "pts": [[49, 16], [58, 15], [77, 16], [84, 20]], "smooth": false, "label": "旅店旁宝箱",
        "route": { "from": "村长家外", "to": "旅店旁的箱子",
          "steps": ["从村长一侧沿东北的短路过去，在旅店南侧屋角取箱。"],
          "sources": [{ "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" }]
        }
      },
      { "kind": "minor", "pts": [[16, 44], [15, 35], [27, 31], [46, 31], [48, 28], [60, 22], [71, 15], [77, 16], [77, 10]], "smooth": false, "label": "绕上旅店",
        "route": { "from": "西侧村道", "to": "旅店所在平台",
          "steps": ["由西侧主路接北边的短坡，再沿北侧路走到旅店。"],
          "sources": [{ "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" }]
        }
      },
      { "kind": "minor", "pts": [[32, 42], [31, 36], [31, 29]], "smooth": false, "label": "石弓民居门口",
        "route": { "from": "西侧村道", "to": "西侧民居",
          "steps": ["沿门前短路走到石弓屋外。"],
          "sources": [{ "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" }]
        }
      },
      { "kind": "minor", "pts": [[64, 38], [65, 48]], "smooth": false, "label": "杂货店",
        "route": { "from": "主路东段", "to": "杂货店",
          "steps": ["从岔口沿短路走到兼卖武器防具的杂货店。"],
          "sources": [{ "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 38], [84, 33]], "smooth": false, "label": "闪达所在路口",
        "route": { "from": "主路东段", "to": "闪达所在路口",
          "steps": ["在东段靠上方寻找闪达，相关交互受章节进度影响。"],
          "sources": [{ "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 40], [50, 52], [54, 60], [62, 62]], "smooth": false, "label": "往南侧练习场",
        "route": { "from": "中央路口", "to": "见习猎人一带",
          "steps": ["沿村内南侧短路走到练习空地，隐藏点需先打听。"],
          "sources": [{ "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" }]
        }
      },
      { "kind": "minor", "pts": [[31, 29], [31, 22], [38, 22]], "smooth": false, "label": "进西侧屋取石弓",
        "route": { "from": "西侧民居", "to": "石弓",
          "steps": ["挑战或唆使并击败西侧小屋门口的村民（强度1），再进屋打开紫色宝箱。"],
          "caution": "需带泰里翁。",
          "sources": [{ "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[86, 36], [94, 46], [94, 56]], "smooth": false, "label": "村东林边",
        "route": { "from": "酒馆外", "to": "SP恢复的李子",
          "steps": ["沿酒馆墙外的东南侧走到路尽头，在空地末端取箱。"],
          "sources": [{ "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 44], "to": "path_to_whisperwood", "label": "西口", "lp": "t", "dir": "西" },
      { "kind": "exit", "at": [68, 2], "to": "north_swarkii_trail", "label": "北口", "lp": "l", "dir": "北" },
      { "kind": "inn", "at": [77, 10], "label": "旅店", "lp": "r" },
      { "kind": "tavern", "at": [31, 51], "label": "酒馆", "npc": [1], "lp": "r", "note": "第1章后讲述传说的老人在此，可挑战（极低概率掉历战之弓）或打听「魔物操控人的传说」。" },
      { "kind": "shop", "at": [65, 48], "label": "杂货店（兼武器防具）", "lp": "r", "note": "打听狩猎者后追加猎鹰之服；支线阿什兰（1）的阿什兰在武器店旁。" },
      { "kind": "npc", "at": [49, 16], "label": "村长", "npc": [3], "lp": "r" },
      { "kind": "hidden", "at": [46, 24], "tr": [3], "label": "隐藏：复活的橄榄", "lp": "l", "note": "对村长打听/探查后，在小地图「！」处调查。" },
      { "kind": "hidden", "at": [56, 24], "tr": [5], "label": "隐藏：SP李子（大）", "lp": "b", "note": "对贵族基兰的使者打听/探查；使者在第1章击败基萨鲁玛后消失，务必在第1章中获取。" },
      { "kind": "chest_purple", "at": [38, 22], "tr": [2], "lp": "t" },
      { "kind": "npc", "at": [84, 33], "label": "闪达", "npc": [0], "lp": "r", "note": "海茵特第4章通关后出现在海茵特家附近（位置为示意）。" },
      { "kind": "npc", "at": [72, 38], "label": "狩猎者", "npc": [4], "lp": "b" },
      { "kind": "hidden", "at": [90, 41], "tr": [4], "label": "隐藏：1000叶", "lp": "b", "note": "对狩猎者打听/探查（情报Lv10）后出现，位置为示意。" },
      { "kind": "chest", "at": [94, 56], "tr": [1], "lp": "l" },
      { "kind": "npc", "at": [40, 41], "label": "猛兽猎人伯纳德", "npc": [2], "lp": "t", "note": "欧尔贝克第4章通关后出现。" },
      { "kind": "npc", "at": [24, 43], "label": "贵族史研究家", "npc": [6], "lp": "b" },
      { "kind": "npc", "at": [54, 60], "label": "见习猎人", "npc": [5], "lp": "l" },
      { "kind": "hidden", "at": [62, 62], "tr": [6], "label": "隐藏：冰之精灵石", "lp": "r", "note": "对见习猎人打听/探查（情报Lv1）。" },
      { "kind": "chest", "at": [84, 20], "tr": [0], "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 希·沃尔基", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0500.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "村路、设施和三只公开宝箱对照村图，隐藏道具按打听对象标注。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [48, 40], "roads": [0, 1, 8], "note": "在此分去北侧平台或南侧练习场。" }
    ]
  },
  "path_to_whisperwood": {
    "theme": "forest",
    "size": [112, 70],
    "note": "村西进入林道后，沿南侧林径西行。最早向上的长支路通HP恢复的葡萄，随后左进火把旁支路可取暗之精灵石。北端横向回环上有500叶和SP恢复的李子，向下绕到存档点，再过区进耳语之森。",
    "zones": [
      { "kind": "forest", "poly": [[0, 0], [30, 0], [28, 10], [14, 24], [0, 28]] },
      { "kind": "forest", "poly": [[52, 0], [76, 0], [72, 14], [60, 22], [52, 14]] },
      { "kind": "forest", "poly": [[64, 70], [72, 56], [100, 50], [100, 70]] },
      { "kind": "forest", "poly": [[0, 70], [0, 62], [10, 70]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[108, 58], [94, 57], [82, 56], [75, 52], [72, 44], [65, 34], [56, 27], [48, 27], [40, 25], [34, 26], [30, 34], [42, 36], [50, 41], [47, 52], [42, 59], [32, 62], [25, 65], [5, 65]], "smooth": false, "label": "林道主路",
        "route": { "from": "希·沃尔基", "to": "耳语之森入口",
          "steps": ["从右侧入口沿林道绕过第一个岩台，走北侧弯线再折返向西，到存档点与换区口。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 27], [56, 22], [65, 20], [74, 15]], "smooth": false, "label": "北枝的500叶",
        "route": { "from": "第一次向西的弯口", "to": "500叶",
          "steps": ["北侧林径第一次转向西时，沿反方向的上支路走到尽头。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }]
        }
      },
      { "kind": "minor", "pts": [[34, 26], [25, 25], [18, 25], [14, 20]], "smooth": false, "label": "西端SP恢复的李子",
        "route": { "from": "北边林道岔口", "to": "SP恢复的李子",
          "steps": ["向西沿上方横路走到底，在岩边取箱。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }]
        }
      },
      { "kind": "minor", "pts": [[75, 52], [67, 55], [61, 59], [55, 61]], "smooth": false, "label": "火把前支路",
        "route": { "from": "入口西侧第一个路口", "to": "暗之精灵石",
          "steps": ["沿主路到火把一带的分支，朝西下行至箱子。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }]
        }
      },
      { "kind": "minor", "pts": [[82, 56], [89, 48], [93, 39], [94, 32]], "smooth": false, "label": "绕岩台取葡萄",
        "route": { "from": "入口附近岩台", "to": "HP恢复的葡萄",
          "steps": ["从入口走到第一处可上绕的岔口，绕岩台向北，到最上端取箱。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [108, 58], "to": "swarkii", "label": "往希·沃尔基", "lp": "l", "dir": "东" },
      { "kind": "exit", "at": [5, 65], "to": "whisperwood", "label": "往耳语之森", "lp": "r", "dir": "西南" },
      { "kind": "chest_red", "at": [74, 15], "tr": [3], "lp": "l" },
      { "kind": "chest", "at": [14, 20], "tr": [2], "lp": "t" },
      { "kind": "chest", "at": [55, 61], "tr": [0], "lp": "r", "note": "攻略未写明具体位置，示意放在南侧岔路。" },
      { "kind": "chest", "at": [94, 32], "tr": [1], "lp": "r", "note": "攻略未写明具体位置，示意放在北侧岔路。" },
      { "kind": "landmark", "at": [48, 27], "label": "第一个分岔", "lp": "b" },
      { "kind": "save", "at": [32, 62], "label": "外段存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 耳语之森外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "外段以资料图右半与分区门槛为准。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [75, 52], "roads": [0, 3], "note": "往西下行取暗之精灵石，另一条路绕上北侧林径。" }
    ]
  },
  "whisperwood": {
    "theme": "forest",
    "size": [100, 70],
    "note": "进内段先经过南侧回环，再由西边林径一路向北到火把、存档和行商；北岔向东可分别到岩缝山丘及林间空地。长支路的箱子按所在岔路标注，最终在西北空地挑战基萨鲁玛。",
    "zones": [
      { "kind": "forest", "poly": [[62, 0], [80, 0], [78, 12], [70, 20], [62, 10]] },
      { "kind": "forest", "poly": [[64, 64], [76, 48], [100, 44], [100, 70], [64, 70]] },
      { "kind": "forest", "poly": [[0, 0], [20, 0], [16, 14], [0, 20]] },
      { "kind": "forest", "poly": [[14, 42], [30, 46], [26, 54], [12, 52]] },
      { "kind": "grass", "rect": [56, 8, 16, 14], "label": "右侧树丛" },
      { "kind": "room", "rect": [38, 1, 24, 11], "label": "基萨鲁玛" }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 62], [82, 62], [69, 60], [53, 58], [39, 57], [30, 53], [33, 43], [36, 34], [42, 26], [42, 18], [38, 14], [26, 15]], "smooth": false, "label": "西侧林地主路",
        "route": { "from": "外段换区口", "to": "北侧存档点",
          "steps": ["从换区口向西，过南部岔路后沿西侧林道北上，到行商和存档点。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }]
        }
      },
      { "kind": "minor", "pts": [[69, 60], [63, 55], [60, 47], [64, 37], [70, 34]], "smooth": false, "label": "南部回环向北",
        "route": { "from": "南部换区主路", "to": "HP恢复的葡萄",
          "steps": ["由进图口向西走到第一个下接点，沿南侧回绕小径向北，尽头取箱。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }]
        }
      },
      { "kind": "minor", "pts": [[30, 53], [24, 58], [14, 60], [8, 66]], "smooth": false, "label": "西南角",
        "route": { "from": "西侧主路南端", "to": "暗之精灵石",
          "steps": ["在南部主路第一次向北转折处，向西南沿树丛小路到底。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }]
        }
      },
      { "kind": "minor", "pts": [[33, 43], [21, 44], [13, 40], [7, 33]], "smooth": false, "label": "西岔SP恢复的李子",
        "route": { "from": "西侧主路中段", "to": "SP恢复的李子",
          "steps": ["顺主路往北，在西侧分岔转左到SP恢复的李子箱。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }]
        }
      },
      { "kind": "hidden", "pts": [[42, 18], [52, 15], [51, 9], [55, 4]], "smooth": false, "label": "两岩之间上山丘",
        "route": { "from": "存档点东侧岔口", "to": "青铜背心",
          "steps": ["朝东走到北岔后，从两块岩石之间登上北侧丘顶。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[36, 34], [26, 32], [15, 25], [8, 25]], "smooth": false, "label": "火把前死路",
        "route": { "from": "火把南边岔口", "to": "600叶",
          "steps": ["在存档点以南向左离开主路，到火把前的死路尽头。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[42, 18], [51, 18], [64, 15], [76, 8]], "smooth": false, "label": "北岔往空地",
        "route": { "from": "存档点东侧岔口", "to": "BP恢复的石榴",
          "steps": ["从北段主路往东，不上岩缝山丘，沿下方支路到空地。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }]
        }
      },
      { "kind": "minor", "pts": [[26, 15], [20, 13], [15, 9], [15, 5]], "smooth": false, "label": "最后空地",
        "route": { "from": "存档点", "to": "基萨鲁玛",
          "steps": ["过行商与存档点后，走左侧短路向西北到基萨鲁玛。"],
          "sources": [{ "label": "Hrs-Game · 耳语之森内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 62], "to": "path_to_whisperwood", "label": "入口", "lp": "b", "dir": "东北" },
      { "kind": "chest", "at": [70, 34], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [8, 66], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [7, 33], "tr": [2], "lp": "b" },
      { "kind": "chest_red", "at": [8, 25], "tr": [3], "lp": "r", "note": "600叶：存档点南侧（存档点与火把之前）的死路尽头。" },
      { "kind": "chest_red", "at": [55, 4], "tr": [4], "lp": "r", "note": "青铜背心：存档点正东山丘顶，路在两块岩石之间。" },
      { "kind": "chest", "at": [76, 8], "tr": [5], "lp": "r", "note": "BP恢复的石榴：存档点东侧的小空地。" },
      { "kind": "landmark", "at": [69, 60], "label": "进入森林深处", "lp": "t" },
      { "kind": "landmark", "at": [30, 53], "label": "路向北折", "lp": "l" },
      { "kind": "save", "at": [26, 15], "label": "存档点", "lp": "l" },
      { "kind": "peddler", "at": [20, 13], "label": "旅行商人", "lp": "r" },
      { "kind": "boss", "at": [15, 5], "label": "基萨鲁玛", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 耳语之森内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0501.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "内段对照资料图左半；把北侧枝道及前段并行小径画开。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [42, 18], "roads": [0, 4, 6], "note": "往东分两支：岩缝小路登丘取青铜背心，低路到BP恢复的石榴箱。" }
    ]
  },
  "north_swarkii_trail": {
    "theme": "forest",
    "size": [112, 76],
    "note": "南口从希·沃尔基进图。沿东侧上坡到存档点，右上弯路通雪道，北侧山路往西下坡，接西希·沃尔基森道。北端、东侧和西口附近各有取箱支路。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[87, 70], [87, 61], [84, 55], [77, 52], [72, 47], [70, 40], [71, 33]], "smooth": false, "label": "希·沃尔基村口上坡到存档点",
        "route": { "from": "希·沃尔基出口", "to": "存档点岔路 A",
          "steps": ["从南口走右侧大弯向北，上到存档点。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "main", "pts": [[71, 33], [77, 28], [87, 25], [93, 20], [98, 14], [108, 15]], "smooth": false, "label": "存档点接东北雪道",
        "route": { "from": "存档点岔路 A", "to": "西弗雷姆葛雷斯雪道出口",
          "steps": ["顺北路向东走，在弯道尾部向右进入雪道。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "minor", "pts": [[84, 55], [89, 52], [93, 46], [92, 43]], "smooth": false, "label": "东侧岔枝取HP恢复的葡萄",
        "route": { "from": "村口上坡的东侧弯道", "to": "HP恢复的葡萄",
          "steps": ["从村口进图后沿弯路转右，沿右侧的小路上几步到箱子。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "minor", "pts": [[98, 14], [97, 10], [92, 8], [84, 8]], "smooth": false, "label": "雪道前北端取复活的橄榄",
        "route": { "from": "雪道出口外侧弯道", "to": "复活的橄榄",
          "steps": ["进雪道前，在上方岔弯向西走到复活的橄榄箱。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "minor", "pts": [[71, 33], [68, 26], [66, 21], [61, 19]], "smooth": false, "label": "存档点西北取睡眠治疗药草",
        "route": { "from": "存档点岔路 A", "to": "睡眠治疗药草",
          "steps": ["从存档点沿西北方回弯上到高处，宝箱在坡顶旁。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "minor", "pts": [[39, 44], [46, 43], [52, 40], [54, 35]], "smooth": false, "label": "西口旁内凹地取增强回避的坚果",
        "route": { "from": "西口内弯", "to": "增强回避的坚果",
          "steps": ["从通西森道的西口向东，沿弯道边的凹地向上，到红箱。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "main", "pts": [[61, 19], [53, 19], [47, 23], [42, 28], [40, 36], [39, 44]], "smooth": false, "label": "北侧回弯转向西面的桥",
        "route": { "from": "北侧高处", "to": "西端岔路 B",
          "steps": ["从药草箱附近绕到西侧，沿林壁向下到桥前。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "main", "pts": [[39, 44], [25, 48], [14, 49], [4, 49]], "smooth": false, "label": "从桥前向西去西希·沃尔基森道",
        "route": { "from": "西端岔路 B", "to": "西希·沃尔基森道出口",
          "steps": ["沿横向林道向西，从西口进入西森道。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [87, 70], "to": "swarkii", "label": "往希·沃尔基", "lp": "r", "dir": "南" },
      { "kind": "exit", "at": [4, 49], "to": "west_swarkii_trail", "label": "往西希·沃尔基森道", "lp": "b", "dir": "西" },
      { "kind": "exit", "at": [108, 15], "to": "frostlands/w_flamesgrace_wilds", "label": "往西弗雷姆葛雷斯雪道", "lp": "b", "dir": "东" },
      { "kind": "chest", "at": [92, 43], "tr": [0], "lp": "l", "note": "HP恢复的葡萄：靠近希·沃尔基入口、入口右侧的小空地（位置为示意）。" },
      { "kind": "chest", "at": [84, 8], "tr": [1], "lp": "l", "note": "复活的橄榄：靠近往西弗雷姆葛雷斯雪道入口，第一棵积雪树西侧的死路（位置为示意）。" },
      { "kind": "chest", "at": [61, 19], "tr": [2], "lp": "r", "note": "睡眠治疗药草：拱桥状坡道（西侧有栏杆）东侧（位置为示意）。" },
      { "kind": "chest_red", "at": [54, 35], "tr": [3], "lp": "r", "note": "增强回避的坚果：靠近往西希·沃尔基森道入口的小凹处（位置为示意）。" },
      { "kind": "npc", "at": [45, 25], "label": "流浪的学者", "npc": [0], "lp": "l", "note": "海茵特第1章后出现在左侧道路，支线「成人的仪式」解法①。" },
      { "kind": "npc", "at": [98, 17], "label": "行商的猎人", "npc": [1], "lp": "b", "note": "右侧道路，支线「成人的仪式」解法②。" },
      { "kind": "npc", "at": [75, 40], "label": "克里斯", "npc": [2], "lp": "r", "note": "仅选择海茵特为第一主角时出现，图上标在村口至存档点上坡附近。" },
      { "kind": "save", "at": [71, 33], "label": "存档点", "lp": "r", "note": "从村口北上到东西分岔处；西往西希·沃尔基森道，东往雪原地区。相对位置示意。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对出口、存档点、四个宝箱和两名支线 NPC。克里斯的位置按出现区域示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [71, 33], "roads": [0, 1, 4], "note": "向东北通雪道，向西北绕去西森道。" },
      { "label": "B", "at": [39, 44], "roads": [5, 6, 7], "note": "可向西出图，或折向内凹地取增强回避的坚果。" }
    ]
  },
  "west_swarkii_trail": {
    "theme": "forest",
    "size": [112, 86],
    "note": "从北希·沃尔基森道进图，沿横道到中央树丛。西北岔路通东维克塔霍洛森道，西侧回路通团长的营地区域；往南绕过回弯，再分别去兽径和北柏达弗尔崖道。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[108, 28], [96, 28], [88, 32], [86, 38], [77, 43], [70, 45]], "smooth": false, "label": "北森道入口到中央岔路",
        "route": { "from": "北希·沃尔基森道出口", "to": "中央岔路 A",
          "steps": ["从东侧入口向西，顺着树丛绕下到中央交会处。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "main", "pts": [[70, 45], [67, 34], [59, 28], [46, 26], [39, 23], [37, 15], [37, 8]], "smooth": false, "label": "中央岔路上行去东维克塔霍洛森道",
        "route": { "from": "中央岔路 A", "to": "东维克塔霍洛森道出口",
          "steps": ["从中央路口取西北方向，沿窄道折弯向上到出口。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 72], [64, 74], [80, 71], [87, 71]], "smooth": false, "label": "南路转东进兽径",
        "route": { "from": "南侧岔路 C", "to": "兽径入口",
          "steps": ["从南边回弯转向东，走到右下方的林间入口。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "main", "pts": [[70, 45], [82, 45], [84, 50], [78, 54], [68, 58], [76, 62], [68, 67], [57, 70], [50, 72], [46, 77], [44, 83]], "smooth": false, "label": "中央回路向南去北柏达弗尔崖道",
        "route": { "from": "中央岔路 A", "to": "北柏达弗尔崖道出口",
          "steps": ["从中央向东短绕，随后转南，经过兽径岔口后走最南边出口。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "minor", "pts": [[70, 45], [58, 49], [48, 55], [55, 61], [64, 63], [76, 62]], "smooth": false, "label": "西侧回路到团长营地区域",
        "route": { "from": "中央岔路 A", "to": "西侧营地区域 B",
          "steps": ["沿中央树丛西缘绕行，经存档点附近到支线营地一带，再与南路相接。"],
          "caution": "碧眼之虎由支线触发。",
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 38], [80, 36], [76, 35]], "smooth": false, "label": "靠近北森道入口的SP恢复的李子",
        "route": { "from": "东侧横道弯口", "to": "SP恢复的李子",
          "steps": ["从北森道的入口往西，在横道向南拐前沿短枝找到箱子。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 55], [34, 52], [26, 47], [17, 48], [8, 52]], "smooth": false, "label": "西侧绕过草木去复活的橄榄",
        "route": { "from": "西侧回路", "to": "复活的橄榄",
          "steps": ["走西侧回路时沿支路继续向西，找最靠西的箱子。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "minor", "pts": [[68, 58], [70, 53], [73, 51]], "smooth": false, "label": "南侧绕树林取黑暗治疗药草",
        "route": { "from": "南路北侧折弯", "to": "黑暗治疗药草",
          "steps": ["从南侧回路折向北，到树林内侧的短枝上取箱。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      },
      { "kind": "minor", "pts": [[59, 28], [56, 36], [44, 39], [37, 43], [48, 45], [58, 42], [70, 45]], "smooth": false, "label": "西侧第二条树间回路",
        "route": { "from": "北路树旁", "to": "中央岔路 A",
          "steps": ["从北路向南绕树，在西边转回中央路口。"],
          "sources": [{ "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [108, 28], "to": "north_swarkii_trail", "label": "往北希·沃尔基森道", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [37, 8], "to": "east_victors_hollow_trail", "label": "往东维克塔霍洛森道", "lp": "l", "dir": "北" },
      { "kind": "exit", "at": [87, 71], "to": "path_of_beasts", "label": "往兽径", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [44, 83], "to": "cliftlands/north_bolderfall_pass", "label": "往北柏达弗尔崖道", "lp": "r", "dir": "南" },
      { "kind": "camp", "at": [64, 63], "label": "江湖艺人团长", "npc": [0], "lp": "r", "note": "终盘条件达成后出现；真结局支线「团长与阿尔法丝，在那之后」「旅途的最后」起点。" },
      { "kind": "boss", "at": [68, 65], "label": "碧眼之虎", "lp": "l", "note": "营地附近，支线「团长与阿尔法丝，在那之后」触发。" },
      { "kind": "chest", "at": [76, 35], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [8, 52], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [73, 51], "tr": [2], "lp": "l" },
      { "kind": "save", "at": [48, 55], "label": "存档点", "lp": "b", "note": "去北柏达弗尔崖道与北侧路标路口之间的导航参照，位置为示意。" },
      { "kind": "landmark", "navigation": "signpost", "at": [59, 28], "label": "路标（北侧路口）", "lp": "t", "note": "攻略确认的实体路牌：回到存档点后走向北侧路口，东返希·沃尔基方向，北往东维克塔霍洛森道。位置为示意。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 北／西希·沃尔基森道、宝箱与支线人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0502.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对桥头、回路、四个出口和三箱位置。团长和碧眼之虎依支线进度出现。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [70, 45], "roads": [0, 1, 3, 4, 8], "note": "北走东维克塔霍洛，西侧回路接团长区域，南侧通兽径和崖道。" },
      { "label": "B", "at": [76, 62], "roads": [3, 4], "note": "可沿南路离开，或走西侧回路经过营地区域。" },
      { "label": "C", "at": [50, 72], "roads": [2, 3], "note": "向东进兽径，向南出崖道。" }
    ]
  }
});

OT2.addDetail("woodlands", {
  "path_of_beasts": {
    "theme": "forest",
    "size": [116, 74],
    "note": "西口进图后过存档点。第一个岔路向南去增强物防的坚果，绕上坡可走一整圈。北路两侧分别有大李子和 4,000 叶，东侧回路内的岩壁隐路通战枪紫箱。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[4, 42], [12, 42], [19, 39], [25, 45], [35, 46], [43, 49], [49, 47]], "smooth": false, "label": "兽径西口经存档点到回路",
        "route": { "from": "西希·沃尔基森道入口", "to": "首个岔路 A",
          "steps": ["从西边进图，过存档点后顺着林径向东到开阔处。"],
          "sources": [{ "label": "Hrs-Game · 兽径回路、隐路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0504.html" }]
        }
      },
      { "kind": "minor", "pts": [[49, 47], [52, 54], [52, 64], [46, 67], [39, 68], [33, 66]], "smooth": false, "label": "首个岔路向南取增强物防的坚果",
        "route": { "from": "首个岔路 A", "to": "增强物防的坚果",
          "steps": ["从第一个岔路向南，沿坡下到左侧的箱子。"],
          "sources": [{ "label": "Hrs-Game · 兽径回路、隐路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0504.html" }]
        }
      },
      { "kind": "minor", "pts": [[54, 16], [44, 13], [35, 11], [26, 8]], "smooth": false, "label": "西坡绕向北端的SP恢复的李子（大）",
        "route": { "from": "北路岔口 B", "to": "SP恢复的李子（大）",
          "steps": ["绕上西坡到北边后，取向西延伸的短路。"],
          "sources": [{ "label": "Hrs-Game · 兽径回路、隐路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0504.html" }]
        }
      },
      { "kind": "minor", "pts": [[54, 16], [58, 13], [63, 14], [70, 16]], "smooth": false, "label": "北路岔口往右取 4,000 叶",
        "route": { "from": "北路岔口 B", "to": "4,000 叶宝箱",
          "steps": ["沿北段向东，宝箱在上坡末端、转下东路以前。"],
          "sources": [{ "label": "Hrs-Game · 兽径回路、隐路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0504.html" }]
        }
      },
      { "kind": "hidden", "pts": [[72, 38], [67, 37], [60, 36], [57, 34]], "smooth": false, "label": "东坡内侧的战枪隐路",
        "route": { "from": "东坡岔口 C", "to": "战枪紫箱",
          "steps": ["从东段下坡时往西侧岩壁后找路，沿短通道到紫箱。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 兽径回路、隐路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0504.html" }]
        }
      },
      { "kind": "main", "pts": [[49, 47], [46, 42], [44, 36], [43, 29], [46, 22], [50, 18], [54, 16]], "smooth": false, "label": "首个岔路沿西坡上行",
        "route": { "from": "首个岔路 A", "to": "北路岔口 B",
          "steps": ["从岔路沿左侧回路向北，绕过内侧岩壁到顶。"],
          "sources": [{ "label": "Hrs-Game · 兽径回路、隐路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0504.html" }]
        }
      },
      { "kind": "main", "pts": [[70, 16], [77, 17], [75, 23], [74, 30], [72, 38]], "smooth": false, "label": "北路向东转下岩坡",
        "route": { "from": "4,000 叶宝箱旁", "to": "东坡岔口 C",
          "steps": ["沿北段进东坡，沿弯道转南，留意通战枪的内侧岔路。"],
          "sources": [{ "label": "Hrs-Game · 兽径回路、隐路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0504.html" }]
        }
      },
      { "kind": "main", "pts": [[72, 38], [72, 45], [66, 48], [58, 50], [52, 51], [49, 47]], "smooth": false, "label": "东坡南段接回首个岔路",
        "route": { "from": "东坡岔口 C", "to": "首个岔路 A",
          "steps": ["顺下方回路转向西，绕回入口侧的第一岔路。"],
          "sources": [{ "label": "Hrs-Game · 兽径回路、隐路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0504.html" }]
        }
      },
      { "kind": "minor", "pts": [[77, 17], [83, 20], [90, 27], [92, 36], [99, 40], [105, 34], [105, 24], [101, 19], [100, 12], [108, 11]], "smooth": false, "label": "东侧林路到瀑布",
        "route": { "from": "北段东侧分岔", "to": "瀑布",
          "steps": ["从北路偏东的弯道继续右行，走外侧长回弯到瀑布。"],
          "sources": [{ "label": "Hrs-Game · 兽径回路、隐路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0504.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [4, 42], "to": "west_swarkii_trail", "label": "往西希·沃尔基森道", "lp": "l", "dir": "西" },
      { "kind": "chest_red", "at": [33, 66], "tr": [2], "lp": "l", "note": "增强物防的坚果：第一个岔口往下后沿小路向左。" },
      { "kind": "chest", "at": [26, 8], "tr": [0], "lp": "r", "note": "SP恢复的李子（大）：第一个岔口向上、第二个岔口往左。" },
      { "kind": "chest_red", "at": [70, 16], "tr": [1], "lp": "r", "note": "4000叶：第二个岔口往右。" },
      { "kind": "chest_purple", "at": [57, 34], "tr": [3], "lp": "r", "note": "战枪：需盗贼开锁，序盘最强档长枪；第二个岔口向上、沿左侧隐藏小路。" },
      { "kind": "landmark", "at": [49, 47], "label": "第一个岔口", "lp": "t" },
      { "kind": "landmark", "at": [72, 38], "label": "东坡隐路口", "lp": "b" },
      { "kind": "landmark", "at": [108, 11], "label": "尽头：瀑布", "lp": "b" },
      { "kind": "save", "at": [19, 39], "label": "存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 兽径回路、隐路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0504.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对主回路、四个宝箱与隐路。瀑布为最东侧取景位置。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [49, 47], "roads": [0, 1, 5, 7], "note": "南支取坚果，向北或向东都可走回路。" },
      { "label": "B", "at": [54, 16], "roads": [2, 3, 5], "note": "向西取大李子，向东取钱后绕到东坡。" },
      { "label": "C", "at": [72, 38], "roads": [4, 6, 7], "note": "岩壁上有通往战枪紫箱的隐藏小路。" }
    ]
  },
  "east_victors_hollow_trail": {
    "theme": "forest",
    "size": [113, 71],
    "note": "南入口先到路标和存档点。偏东贴树可取SP恢复的李子，东口接雪道。北上到第二处路标，西侧下坡去维克塔霍洛，北去东达斯克瓦罗森道，向东绕过岩石进入狩猎女王祠堂。5000 叶藏在HP恢复的葡萄所在坡道后方。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[65, 66], [65, 61], [65, 54], [63, 48], [65, 43], [65, 37], [66, 32], [63, 27], [60, 23], [56, 22], [52, 21]], "smooth": false, "label": "入口存档点与上坡路标",
        "route": { "from": "西希·沃尔基森道来路", "to": "上坡路标",
          "steps": ["从南边入图，依次过第一处路标和存档点，沿左侧坡道向北接到第二处路标。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[86, 47], [91, 46]], "smooth": false, "label": "路标以东树下短径",
        "route": { "from": "去雪道的东路", "to": "SP恢复的李子",
          "steps": ["从第一处路标沿东路前进，靠树旁取普通宝箱。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[52, 21], [49, 27], [46, 33], [49, 39], [48, 44], [44, 50], [35, 52], [25, 52], [15, 51], [6, 50]], "smooth": false, "label": "西谷城镇来路",
        "route": { "from": "上坡路标", "to": "维克塔霍洛",
          "steps": ["从上坡路标循西侧较宽的道路，从山壁下的弯道回到林道西口。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }]
        }
      },
      { "kind": "main", "pts": [[52, 21], [50, 15], [50, 10]], "smooth": false, "label": "通东达斯克瓦罗森道",
        "route": { "from": "上坡路标", "to": "东达斯克瓦罗森道",
          "steps": ["到上坡路标处直接沿北口离开。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }]
        }
      },
      { "kind": "main", "pts": [[65, 54], [74, 50], [80, 49], [86, 47], [94, 43], [98, 39], [104, 39]], "smooth": false, "label": "通西史迪尔斯诺雪道",
        "route": { "from": "入口路标", "to": "西史迪尔斯诺雪道",
          "steps": ["在入口路标往东，经过树下宝箱的短岔，沿上坡向东出口离开。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[52, 21], [56, 20], [62, 22], [69, 26], [75, 25], [81, 25], [85, 24]], "smooth": false, "label": "沿北缘的祠堂外坡",
        "route": { "from": "上坡路标", "to": "祠堂南侧路尽头",
          "steps": ["从上坡路标向北缘走，经林间弯道，找到北坡岩石遮住的分岔。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[85, 24], [85, 20], [85, 13]], "smooth": false, "label": "草地岩隙入祠",
        "route": { "from": "祠堂南侧路尽头", "to": "狩猎女王祠堂",
          "steps": ["沿小路从岩后穿入草地，再转入北侧祠堂。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[52, 21], [44, 18], [38, 19], [37, 25]], "smooth": false, "label": "西侧斜坡短岔",
        "route": { "from": "上坡路标", "to": "HP恢复的葡萄（大）",
          "steps": ["路标向左上坡，到分岔后沿短路向南下行开箱。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[38, 19], [31, 18], [26, 19], [21, 20], [21, 25], [23, 33], [27, 39], [29, 46], [25, 47], [22, 43], [20, 36], [18, 30]], "smooth": false, "label": "岩石背面曲径",
        "route": { "from": "HP恢复的葡萄岔口上方", "to": "5,000 叶",
          "steps": ["上同一斜坡后保持向左，绕到岩石后的小径，沿狭道折返，开 5,000 叶红箱。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[85, 24], [89, 27], [94, 30], [96, 33]], "smooth": false, "label": "祠堂东侧林坡",
        "route": { "from": "祠堂南侧岔口", "to": "东侧林坡尽头",
          "steps": ["从祠堂南侧岔口继续向东，右弯进林中短路。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }]
        }
      },
      { "kind": "minor", "pts": [[85, 24], [84, 31], [86, 35], [87, 39]], "smooth": false, "label": "高坡南侧狭道",
        "route": { "from": "祠堂南侧岔口", "to": "高坡南端",
          "steps": ["在祠堂南侧岔口向下，沿窄道走到坡边。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [65, 66], "to": "west_swarkii_trail", "label": "往西希·沃尔基森道", "lp": "r", "dir": "南" },
      { "kind": "exit", "at": [6, 50], "to": "victors_hollow", "label": "往维克塔霍洛（南门）", "lp": "b", "dir": "西" },
      { "kind": "exit", "at": [50, 10], "to": "east_duskbarrow_trail", "label": "往东达斯克瓦罗森道", "lp": "t", "dir": "北" },
      { "kind": "exit", "at": [85, 13], "to": "shrine_huntress", "label": "狩猎女王祠堂", "lp": "t", "dir": "北" },
      { "kind": "exit", "at": [104, 39], "to": "frostlands/w_stillsnow_wilds", "label": "往西史迪尔斯诺雪道", "lp": "t", "dir": "东" },
      { "kind": "save", "at": [63, 48], "label": "入口存档点", "lp": "l" },
      { "kind": "chest", "at": [91, 46], "tr": [0], "lp": "b" },
      { "kind": "landmark", "at": [65, 54], "label": "路标（入口）", "lp": "l", "navigation": "signpost" },
      { "kind": "chest", "at": [37, 25], "tr": [1], "lp": "b" },
      { "kind": "chest_red", "at": [18, 30], "tr": [2], "lp": "l" },
      { "kind": "landmark", "at": [52, 21], "label": "路标（上坡与祠堂）", "navigation": "signpost", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 东维克塔霍洛森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "已对照林道出口、存档点和三个宝箱。两处路标按逐箱资料的相对位置补绘。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "shrine_huntress": {
    "theme": "shrine",
    "size": [107, 65],
    "note": "东维克塔霍洛森道的北坡草地通往狩猎女王祠堂。进祠堂向内调查石碑可解锁猎人；复活的橄榄（特大）在祠堂入口一带。",
    "zones": [
      { "kind": "room", "rect": [44, 10, 38, 32], "label": "祠堂内部（示意）" }
    ],
    "paths": [
      { "kind": "hidden", "pts": [[17, 56], [24, 54], [31, 51], [37, 47], [46, 43]], "smooth": false, "label": "岩后草径",
        "route": { "from": "东维克塔霍洛森道来路", "to": "祠堂门口",
          "steps": ["从森道北侧坡地穿过岩石及草木遮挡，走向祠堂门口。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道及狩猎女王祠堂位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }]
        }
      },
      { "kind": "main", "pts": [[46, 43], [50, 39], [56, 35], [60, 29]], "smooth": false, "label": "祠堂内参道",
        "route": { "from": "祠堂门口", "to": "狩猎女王石碑前",
          "steps": ["进祠堂后沿参道向内走，去找取得猎人职业的石碑。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道及狩猎女王祠堂位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }]
        }
      },
      { "kind": "main", "pts": [[60, 29], [61, 23], [61, 16]], "smooth": false, "label": "石碑前通道",
        "route": { "from": "参道北端", "to": "狩猎女王石碑",
          "steps": ["走到参道尽头调查石碑，解锁猎人副职业。"],
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道及狩猎女王祠堂位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }]
        }
      },
      { "kind": "minor", "pts": [[56, 35], [65, 35], [70, 37], [77, 39]], "smooth": false, "label": "祠堂口取箱短路",
        "route": { "from": "祠堂通道", "to": "复活的橄榄（特大）",
          "steps": ["在祠堂门口一带寻找复活的橄榄宝箱。"],
          "caution": "攻略图确认宝箱在祠堂标记近旁，短路朝向为示意。",
          "sources": [{ "label": "Hrs-Game · 东维克塔霍洛森道及狩猎女王祠堂位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [17, 56], "to": "east_victors_hollow_trail", "label": "往东维克塔霍洛森道", "lp": "t", "dir": "南" },
      { "kind": "landmark", "at": [31, 51], "label": "穿过岩石", "lp": "b" },
      { "kind": "gate", "at": [46, 43], "label": "祠堂门口", "lp": "l" },
      { "kind": "landmark", "at": [56, 35], "label": "祠堂通道（示意）", "lp": "l" },
      { "kind": "chest_red", "at": [77, 39], "tr": [0], "lp": "r", "note": "攻略图标在祠堂入口一带。" },
      { "kind": "shrine", "at": [61, 16], "label": "狩猎女王石碑（猎人）", "lp": "t", "note": "调查石碑即可获得副职业「猎人」，无战斗。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 东维克塔霍洛森道及狩猎女王祠堂位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0503.html" }
    ],
    "reviewNote": "攻略图可确认入口与复活的橄榄标记，祠堂内部通道和箱子相对位置为示意。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "victors_hollow": {
    "theme": "town",
    "size": [100, 70],
    "note": "从东维克塔霍洛森道入镇后走高街，向北进入斗技场前广场。沿坡下到镇西可往被遗忘的洞窟；酒馆、道具店在下街，旅店在上街。孤儿院门口需击败拦路者才可进屋。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [54, 0], [50, 8], [40, 12], [20, 16], [0, 20]] },
      { "kind": "cliff", "poly": [[94, 0], [100, 0], [100, 40], [94, 30]] },
      { "kind": "building", "rect": [20, 23, 16, 8], "label": "酒馆" },
      { "kind": "building", "rect": [38, 57, 16, 8], "label": "旅店" },
      { "kind": "building", "rect": [61, 60, 14, 8], "label": "道具店" },
      { "kind": "building", "rect": [55, 10, 14, 8], "label": "武具店" },
      { "kind": "house", "rect": [78, 40, 12, 6] },
      { "kind": "house", "rect": [6, 46, 10, 7], "label": "孤儿院" },
      { "kind": "house", "rect": [76, 22, 10, 7] },
      { "kind": "house", "rect": [40, 28, 10, 6] },
      { "kind": "plaza", "circle": [66, 50, 6], "label": "中央广场" }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 40], [86, 35], [76, 36], [66, 36], [56, 35], [46, 45], [30, 52], [21, 52], [14, 52], [2, 52]], "smooth": false, "label": "上街与下街",
        "route": { "from": "东侧城门", "to": "往被遗忘的洞窟的西口",
          "steps": ["先沿入口高街向西，在中央街处下坡，再沿酒馆前的下街出西口。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0505.html" }]
        }
      },
      { "kind": "stairs", "pts": [[46, 45], [48, 39], [52, 34], [56, 35]], "smooth": false, "label": "上下街台阶",
        "route": { "from": "下街", "to": "往斗技场的上街",
          "steps": ["从下街沿台阶回到靠近旅店的上层路口。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0505.html" }]
        }
      },
      { "kind": "main", "pts": [[56, 35], [63, 29], [62, 19], [62, 4]], "smooth": false, "label": "北口往斗技场",
        "route": { "from": "上街", "to": "斗技场前广场",
          "steps": ["沿旅店东侧北行出街，进入斗技场前。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0505.html" }]
        }
      },
      { "kind": "minor", "pts": [[62, 19], [52, 18], [48, 22]], "smooth": false, "label": "上街旅店",
        "route": { "from": "上层路口", "to": "旅店",
          "steps": ["沿上街靠北进入旅店。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0505.html" }]
        }
      },
      { "kind": "minor", "pts": [[46, 45], [44, 38], [48, 22]], "smooth": false, "label": "下街往旅店",
        "route": { "from": "旅店南侧下街", "to": "旅店门前",
          "steps": ["从下街绕到旅店所在的上方平台。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0505.html" }]
        }
      },
      { "kind": "minor", "pts": [[46, 45], [54, 47], [59, 48]], "smooth": false, "label": "道具店",
        "route": { "from": "下街路口", "to": "道具店",
          "steps": ["沿中央下街往南，进入道具店一侧的支路。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0505.html" }]
        }
      },
      { "kind": "minor", "pts": [[30, 52], [37, 48], [43, 47]], "smooth": false, "label": "酒馆入口",
        "route": { "from": "西侧街口", "to": "酒馆",
          "steps": ["在西口与下街交会处折向东北，走到酒馆门口。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0505.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 35], [86, 30]], "smooth": false, "label": "入口镇民旁",
        "route": { "from": "东门内", "to": "入口镇民与隐藏道具",
          "steps": ["在入口路边向镇民打听或探查；根据场景提示走到近旁隐藏点。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0505.html" }]
        }
      },
      { "kind": "minor", "pts": [[21, 52], [31, 58], [53, 58], [67, 55]], "smooth": false, "label": "南侧民居",
        "route": { "from": "下街南侧", "to": "稳重的父亲",
          "steps": ["沿下方短路走到民居街；支线可在此接取。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0505.html" }]
        }
      },
      { "kind": "minor", "pts": [[21, 52], [21, 42], [22, 34]], "smooth": false, "label": "孤儿院",
        "route": { "from": "西口内侧路口", "to": "孤儿院",
          "steps": ["往西口途中拐进北边小屋；挑战或唆使门口的女性后入内，打开鼓鼓的钱包箱。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0505.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 40], "to": "east_victors_hollow_trail", "label": "城镇入口", "lp": "l", "dir": "东南" },
      { "kind": "exit", "at": [62, 4], "to": "victors_hollow_arena", "label": "往斗技场", "lp": "l", "dir": "东北" },
      { "kind": "exit", "at": [2, 52], "to": "path_to_forgotten_grotto", "label": "西口", "lp": "t", "dir": "西" },
      { "kind": "boss", "at": [86, 36], "label": "傲慢的强者", "lp": "b", "note": "欧尔贝克第2章一对一，位于城镇入口；8%掉落异国之服。" },
      { "kind": "npc", "at": [87, 35], "label": "町人", "npc": [1], "lp": "r" },
      { "kind": "hidden", "at": [86, 30], "tr": [1], "label": "隐藏：HP/SP恢复的果酱", "lp": "l", "note": "对町人打听/探查（情报Lv18），位置为示意。" },
      { "kind": "inn", "at": [48, 22], "label": "旅店", "lp": "r" },
      { "kind": "boss", "at": [46, 27], "label": "不逊的强者", "lp": "l", "note": "欧尔贝克第2章一对一，位于旅馆外；8%掉落显赫盔甲。" },
      { "kind": "item", "at": [59, 48], "label": "道具店", "lp": "r" },
      { "kind": "tavern", "at": [43, 47], "label": "酒馆", "lp": "l", "note": "特蕾莎第3章在此开始；从酒馆西侧出城前往被遗忘的洞窟。" },
      { "kind": "weapon", "at": [59, 3], "label": "武具店方向", "lp": "b", "note": "实际武具店位于斗技场前，沿北口换区。" },
      { "kind": "npc", "at": [69, 35], "label": "商人", "npc": [0], "lp": "t" },
      { "kind": "hidden", "at": [64, 16], "tr": [0], "label": "隐藏：SP李子（大）", "lp": "l", "note": "对商人打听/探查（情报Lv24），位置为示意。" },
      { "kind": "npc", "at": [30, 52], "label": "保镖亚雷克", "npc": [2], "lp": "b" },
      { "kind": "npc", "at": [56, 35], "label": "疲惫的剑斗士", "npc": [3], "lp": "b" },
      { "kind": "npc", "at": [52, 34], "label": "卖花少女", "npc": [4], "lp": "r" },
      { "kind": "npc", "at": [21, 52], "label": "憔悴的商人", "npc": [5], "lp": "b" },
      { "kind": "npc", "at": [53, 58], "label": "稳重的父亲", "lp": "r", "note": "支线「绑架」委托人。" },
      { "kind": "chest_red", "at": [22, 34], "tr": [2], "label": "鼓鼓的钱包", "lp": "r", "note": "孤儿院内；需先挑战/唆使击败门口的孤儿院女性（强度6，盾4，弱剑/短剑/暗），位置为示意。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 维克塔霍洛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0505.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按城镇图调整上街、下街及旅店，部分移动 NPC 的站位为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [56, 35], "roads": [0, 1, 2], "note": "东侧城门、镇中下街及北口斗技场在此分向。" }
    ]
  },
  "victors_hollow_arena": {
    "theme": "town",
    "size": [100, 70],
    "note": "南口从城镇进入广场，西臂通不归之森。场外西侧民宅内是放了银块的皮袋；武具店在广场东侧。北面从大门进入场内候场区，左、右房间各有一箱。",
    "zones": [
      { "kind": "building", "rect": [30, 2, 40, 24], "label": "斗技场" },
      { "kind": "room", "rect": [12, 8, 16, 12], "label": "左侧房间" },
      { "kind": "plaza", "circle": [50, 50, 10], "label": "斗技场前广场" },
      { "kind": "building", "rect": [70, 48, 14, 8], "label": "武具店" },
      { "kind": "house", "rect": [68, 60, 14, 8], "label": "民居（拉客的人守门）" },
      { "kind": "forest", "poly": [[0, 0], [12, 0], [10, 24], [0, 26]] },
      { "kind": "forest", "poly": [[86, 70], [90, 56], [100, 52], [100, 70]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[38, 67], [39, 59], [45, 52], [53, 46]], "smooth": false, "label": "南口进广场",
        "route": { "from": "维克塔霍洛", "to": "斗技场前广场",
          "steps": ["由南口进到开阔的广场；欧尔贝克第2章在这里处理维克托里诺。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛 -斗技场-前及场内", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0506.html" }]
        }
      },
      { "kind": "stairs", "pts": [[53, 46], [62, 40], [65, 31], [65, 23]], "smooth": false, "label": "北上至斗技场",
        "route": { "from": "广场中央", "to": "斗技场大门",
          "steps": ["沿广场北侧台阶上行，到场内外的门槛。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛 -斗技场-前及场内", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0506.html" }]
        }
      },
      { "kind": "main", "pts": [[65, 23], [65, 16], [65, 8]], "smooth": false, "label": "场内候场大厅",
        "route": { "from": "斗技场大门", "to": "擂台入口",
          "steps": ["过门槛沿中央路前进，到候场大厅与赛事入口。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛 -斗技场-前及场内", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0506.html" }]
        }
      },
      { "kind": "minor", "pts": [[65, 16], [55, 15], [49, 10]], "smooth": false, "label": "左侧等候室",
        "route": { "from": "场内中央", "to": "左侧候场室",
          "steps": ["进门转左，经过赛西莉一带进入左侧房间取箱。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛 -斗技场-前及场内", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0506.html" }]
        }
      },
      { "kind": "minor", "pts": [[65, 16], [73, 15], [77, 10]], "smooth": false, "label": "右侧等候室",
        "route": { "from": "场内中央", "to": "右侧候场室",
          "steps": ["进门后向右进等候室，打开暗之避邪符紫箱。"],
          "caution": "需带泰里翁。",
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛 -斗技场-前及场内", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0506.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[53, 46], [67, 47], [79, 47], [85, 45]], "smooth": false, "label": "广场右侧武具店",
        "route": { "from": "广场中央", "to": "武具店",
          "steps": ["从中央偏北绕向东侧，武具店在广场右侧。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛 -斗技场-前及场内", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0506.html" }]
        }
      },
      { "kind": "minor", "pts": [[39, 59], [25, 60], [16, 64], [4, 65]], "smooth": false, "label": "不归之森方向",
        "route": { "from": "南侧广场", "to": "不归之森",
          "steps": ["向西沿低一截的小路绕行，从广场西出口进入森林。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛 -斗技场-前及场内", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0506.html" }]
        }
      },
      { "kind": "minor", "pts": [[45, 52], [32, 51], [27, 44], [21, 39]], "smooth": false, "label": "西侧民居",
        "route": { "from": "南侧广场", "to": "放了银块的皮袋",
          "steps": ["绕上广场西侧民居所在的短路；击败拦门的拉客者后进屋取红箱。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛 -斗技场-前及场内", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0506.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[79, 47], [83, 37], [90, 33]], "smooth": false, "label": "广场东北侧",
        "route": { "from": "武具店前", "to": "东部观众一带",
          "steps": ["沿店旁的外圈继续往东北，到观众与剑斗士聚集的位置。"],
          "sources": [{ "label": "Hrs-Game · 维克塔霍洛 -斗技场-前及场内", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0506.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [38, 67], "to": "victors_hollow", "label": "往维克塔霍洛", "lp": "r", "dir": "西南" },
      { "kind": "exit", "at": [4, 65], "to": "forest_of_no_return", "label": "往不归之森", "lp": "r", "dir": "西" },
      { "kind": "boss", "at": [46, 53], "label": "维克托里诺", "lp": "b", "note": "海盗杀手维克托里诺+2名手下，在斗技场前广场迎战。" },
      { "kind": "save", "at": [66, 31], "label": "存档点", "lp": "r" },
      { "kind": "boss", "at": [65, 8], "label": "锦标赛擂台", "lp": "r", "note": "约书亚 → 阿奇博德 → 黑骑士古斯塔夫（团队战）。" },
      { "kind": "npc", "at": [55, 15], "label": "兴行主赛西莉", "npc": [10], "lp": "b", "note": "与她对话开始每一场比赛。" },
      { "kind": "npc", "at": [77, 8], "label": "古斯塔夫（决赛前）", "npc": [0], "lp": "t" },
      { "kind": "npc", "at": [70, 14], "label": "专打魔物的剑斗士", "npc": [8], "lp": "b" },
      { "kind": "hidden", "at": [80, 14], "tr": [3], "label": "隐藏：冰之精灵石（特大）", "lp": "r", "note": "对斗技场工作人员打听/探查，位置为示意。" },
      { "kind": "weapon", "at": [85, 45], "label": "武具店", "lp": "r" },
      { "kind": "chest_red", "at": [21, 39], "tr": [0], "lp": "r", "note": "放了银块的皮袋：民居内；需先挑战/唆使击败门口的拉客的人（强度6，盾4，弱火/风/暗）。" },
      { "kind": "chest_purple", "at": [77, 10], "tr": [2], "lp": "l", "note": "暗之避邪符：斗技场内大门右侧的等候室，需盗贼。" },
      { "kind": "chest", "at": [49, 10], "tr": [1], "lp": "b", "note": "SP恢复的李子：斗技场内大门左侧的等候室。" },
      { "kind": "npc", "at": [67, 47], "label": "观众（胜利长枪）", "npc": [1], "lp": "t" },
      { "kind": "npc", "at": [70, 48], "label": "艾斯塔达斯", "npc": [5], "lp": "t" },
      { "kind": "npc", "at": [83, 37], "label": "剑斗士内德", "npc": [9], "lp": "r" },
      { "kind": "npc", "at": [58, 34], "label": "蒙德尔", "npc": [6], "lp": "r" },
      { "kind": "npc", "at": [71, 46], "label": "观众（弓）", "npc": [2], "lp": "l" },
      { "kind": "npc", "at": [32, 59], "label": "观众（斧）", "npc": [3], "lp": "l" },
      { "kind": "npc", "at": [76, 50], "label": "观众（短剑）", "npc": [4], "lp": "r" },
      { "kind": "npc", "at": [27, 44], "label": "拉客的人", "npc": [7], "lp": "t" },
      { "kind": "hidden", "at": [32, 56], "tr": [4], "label": "隐藏：BP石榴（大）", "lp": "b", "note": "对观众打听/探查，位置为示意。" },
      { "kind": "hidden", "at": [88, 32], "tr": [5], "label": "隐藏：雷之避邪符", "lp": "b", "note": "对老人打听/探查，位置为示意。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 维克塔霍洛 -斗技场-前及场内", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0506.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "广场和斗技场门槛对照平面图，剧情NPC位置随比赛进度变化。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [53, 46], "roads": [0, 1, 5], "note": "中央广场向北上台阶到场内，往东是武具店。" }
    ]
  }
});

OT2.addDetail("woodlands", {
  "path_to_forgotten_grotto": {
    "theme": "forest",
    "size": [117, 73],
    "note": "由维克塔霍洛西口进林道。先取入口对面的复活的橄榄，第一座桥前沿岸往北取暗之精灵石。走回主路过两座桥，过第二座桥后右手草丛有葡萄，过存档点继续向西到洞口。",
    "zones": [
      { "kind": "water", "poly": [[74, 40], [78, 38], [81, 35], [83, 31], [84, 31], [84, 35], [84, 38], [83, 41], [82, 44], [79, 46], [75, 45], [73, 43]], "label": "第一座桥下水域" },
      { "kind": "water", "poly": [[26, 41], [30, 38], [34, 38], [39, 39], [42, 37], [47, 38], [51, 42], [52, 46], [49, 48], [46, 46], [42, 43], [38, 44], [34, 43], [29, 44]], "label": "第二座桥下水域" }
    ],
    "paths": [
      { "kind": "main", "pts": [[109, 51], [100, 51], [93, 51], [89, 50], [85, 46]], "smooth": false, "label": "城门外林道",
        "route": { "from": "维克塔霍洛西口", "to": "第一座桥前",
          "steps": ["出城往西。经过橄榄箱岔路之后转向北，到第一座桥前找贴河草路。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[85, 46], [81, 40], [78, 34]], "smooth": false, "label": "第一座桥桥面",
        "route": { "from": "第一座桥东南端", "to": "第一座桥西北端",
          "steps": ["顺主道踏上短桥从水上方通过，到对岸继续折弯。"],
          "sources": [{ "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[78, 34], [75, 28], [70, 29], [65, 31], [61, 34], [57, 41], [55, 48], [49, 50], [44, 50], [39, 48]], "smooth": false, "label": "两桥间下坡回弯",
        "route": { "from": "第一座桥西北端", "to": "第二座桥南端",
          "steps": ["过第一座桥继续循林道，经北侧弯道向南下坡，再转向西走到第二座桥。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[89, 50], [85, 53], [79, 56], [73, 55], [67, 59]], "smooth": false, "label": "入口对面草坡",
        "route": { "from": "城门外第一处分岔", "to": "复活的橄榄",
          "steps": ["进林道后先沿朝西的短路，顺草坡走到复活的橄榄箱。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[39, 48], [39, 41], [39, 34]], "smooth": false, "label": "第二座桥桥面",
        "route": { "from": "第二座桥南端", "to": "第二座桥北端",
          "steps": ["从两桥间回弯上桥往北。下桥后可以先走右手草丛里的宝箱支路。"],
          "sources": [{ "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[39, 34], [32, 34], [24, 37], [18, 37], [12, 36], [7, 36]], "smooth": false, "label": "存档点西侧洞口",
        "route": { "from": "第二座桥北端", "to": "被遗忘的洞窟",
          "steps": ["过第二座桥沿主路向西，到存档点后继续走到林道尽头的洞口。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[85, 46], [87, 41], [88, 35], [86, 30], [83, 24], [80, 18], [75, 14], [68, 13], [62, 12], [53, 11]], "smooth": false, "label": "第一桥前的草地河岸",
        "route": { "from": "第一座桥东南端", "to": "暗之精灵石（大）",
          "steps": ["上第一座桥前，沿桥旁的草地顺河向北，走到岸边的宝箱。"],
          "caution": "沿同侧河岸步行。",
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[39, 34], [44, 31], [50, 30], [57, 27]], "smooth": false, "label": "第二桥后右侧草丛",
        "route": { "from": "第二座桥北端", "to": "HP恢复的葡萄（大）",
          "steps": ["过第二座桥，离开主道往右穿过草丛，在岔路尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [109, 51], "to": "victors_hollow", "label": "往维克塔霍洛", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [7, 36], "to": "forgotten_grotto", "label": "洞窟入口", "lp": "t", "dir": "西" },
      { "kind": "chest", "at": [67, 59], "tr": [0], "lp": "b" },
      { "kind": "chest", "at": [53, 11], "tr": [1], "lp": "t" },
      { "kind": "chest", "at": [57, 27], "tr": [2], "lp": "t" },
      { "kind": "save", "at": [24, 37], "label": "存档点", "lp": "t" },
      { "kind": "landmark", "at": [81, 40], "label": "第一座桥", "lp": "b" },
      { "kind": "landmark", "at": [39, 41], "label": "第二座桥", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" },
      { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "两座桥沿主道依次通过，河岸宝箱在过第一座桥前。水面轮廓按桥和已知岸边走法示意。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "forgotten_grotto": {
    "theme": "cave",
    "size": [119, 76],
    "note": "东侧入口下坡，第二个火把上方的两只箱子分左右。过第一存档点后下坡绕过岩堆，走到沉船木台。第十个火把右边过桥穿岩拿 15,000 叶，左下拿橄榄。第二存档点旁的两条北路分别通即死耐性石和猛毒虎。",
    "zones": [
      { "kind": "water", "poly": [[31, 47], [36, 46], [40, 47], [43, 49], [43, 53], [44, 57], [41, 60], [35, 59], [31, 57], [29, 54]], "label": "木栈台旁水域" },
      { "kind": "deck", "rect": [14, 51, 12, 9], "label": "沉船木栈台" },
      { "kind": "room", "rect": [7, 13, 20, 11], "label": "沉船深处" }
    ],
    "paths": [
      { "kind": "main", "pts": [[111, 10], [105, 10], [104, 15], [104, 22], [97, 23], [92, 21], [92, 28], [94, 34], [97, 37], [101, 39], [100, 44], [97, 48], [91, 49], [86, 48], [82, 46], [76, 49], [68, 49], [62, 53], [63, 59], [57, 63], [50, 65], [47, 69], [41, 71], [30, 70], [25, 66], [24, 62], [21, 59], [25, 55], [27, 50], [30, 46], [33, 42]], "smooth": false, "label": "洞口与沉船木台主路",
        "route": { "from": "东侧洞口", "to": "第二存档点的前岔口",
          "steps": ["过第二个火把后向南下坡，沿主路到第一个存档点", "继续沿岩堆西侧绕到底层，向西到第十个火把的木栈台，接第二存档点方向。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }]
        }
      },
      { "kind": "main", "pts": [[33, 42], [30, 38], [27, 37], [22, 36], [18, 36], [16, 33], [16, 26], [16, 18], [11, 18]], "smooth": false, "label": "第二存档点西路",
        "route": { "from": "后段主路分岔", "to": "猛毒虎与艾尔德莱特",
          "steps": ["由木栈台向北走到第二存档点，再走左边向北的通道，进入沉船深处。"],
          "caution": "击败猛毒虎后取得传说宝石和信件。",
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[92, 21], [92, 16], [96, 13]], "smooth": false, "label": "第二火把右箱",
        "route": { "from": "第二个火把的上坡", "to": "黑暗治疗药草",
          "steps": ["在第二个火把上坡，朝右侧短路走到药草宝箱。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[92, 16], [88, 15], [84, 15]], "smooth": false, "label": "第二火把左箱",
        "route": { "from": "第二个火把的上坡", "to": "HP全体恢复的葡萄",
          "steps": ["在第二个火把上同一处坡，沿左侧枝路到末端开红箱。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[76, 49], [70, 50], [65, 47], [65, 44], [68, 41], [72, 40]], "smooth": false, "label": "第六火把西侧回坡",
        "route": { "from": "第一存档点西侧第六火把", "to": "BP恢复的石榴（特大）",
          "steps": ["由第六个火把朝西走下坡，沿短回弯走到BP恢复的石榴箱。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[94, 34], [88, 33], [84, 32], [81, 30], [80, 25]], "smooth": false, "label": "二三火把间的岩缝",
        "route": { "from": "第二、三个火把之间的坡道", "to": "SP全体恢复的李子",
          "steps": ["从第二火把所在上坡回到主道继续下坡，抵达下一火把之前在坡道中段找左壁暗径，穿入取红箱。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[45, 52], [47, 52], [49, 52]], "smooth": false, "label": "跨桥后右壁暗口",
        "route": { "from": "第十火把旁窄桥东端", "to": "15,000 叶",
          "steps": ["从第十个火把往右走过水面上方的桥，然后贴右壁穿过岩石到红箱。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[21, 59], [16, 58], [13, 58], [10, 61]], "smooth": false, "label": "第十火把左下栈台",
        "route": { "from": "第十个火把西侧木栈台", "to": "复活的橄榄（大）",
          "steps": ["在第十个火把左侧走低处，略过上坡，在栈台西侧尽头取箱。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[57, 63], [65, 63], [71, 66], [78, 67], [85, 67]], "smooth": false, "label": "绕过南岩堆的坡道",
        "route": { "from": "第六个火把下方的回弯", "to": "大锤",
          "steps": ["从第六个火把处向下，走右坡绕过岩堆去紫箱。"],
          "caution": "需要泰里翁开锁。",
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[33, 42], [37, 37], [38, 31], [39, 26], [43, 23], [48, 23], [54, 23], [58, 22]], "smooth": false, "label": "第二存档点外北坡",
        "route": { "from": "第十二、十三个火把之间", "to": "即死耐性石",
          "steps": ["沿第二存档点外侧第一条北路上坡，走到最里侧后向右转，打开台上的红箱。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[25, 55], [30, 52], [37, 52], [45, 52]], "smooth": false, "label": "第十火把旁窄桥",
        "route": { "from": "沉船木栈台东侧", "to": "对岸岩壁",
          "steps": ["从第十个火把朝右，从窄桥上方跨过水域，到对岸接穿岩暗口。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }, { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[101, 39], [107, 39]], "smooth": false, "label": "入口迂回路东凹槽",
        "route": { "from": "第一存档点前的回弯", "to": "东侧短道尽头",
          "steps": ["到入口南侧弯道后有一条朝东的短路，沿路可见尽头。"],
          "sources": [{ "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [111, 10], "to": "path_to_forgotten_grotto", "label": "洞口", "lp": "t", "dir": "东" },
      { "kind": "chest", "at": [96, 13], "tr": [0], "lp": "t" },
      { "kind": "chest_red", "at": [84, 15], "tr": [1], "lp": "t" },
      { "kind": "save", "at": [82, 46], "label": "第一存档点", "lp": "b" },
      { "kind": "chest", "at": [72, 40], "tr": [3], "lp": "t" },
      { "kind": "chest_red", "at": [80, 25], "tr": [2], "lp": "l" },
      { "kind": "landmark", "at": [25, 55], "label": "第十个火把", "lp": "l" },
      { "kind": "chest_red", "at": [49, 52], "tr": [5], "lp": "t" },
      { "kind": "chest", "at": [10, 61], "tr": [6], "lp": "l" },
      { "kind": "chest_purple", "at": [85, 67], "tr": [4], "lp": "t", "note": "在第六个火把下方，走绕过岩堆的东侧坡道；需泰里翁开锁。" },
      { "kind": "save", "at": [22, 36], "label": "第二存档点", "lp": "b" },
      { "kind": "chest_red", "at": [58, 22], "tr": [7], "lp": "t" },
      { "kind": "boss", "at": [16, 18], "label": "猛毒虎", "lp": "t" },
      { "kind": "landmark", "at": [11, 18], "label": "艾尔德莱特", "lp": "l", "note": "击败猛毒虎后在沉船处取得传说宝石与巴尔塔扎尔的信。" },
      { "kind": "landmark", "at": [92, 21], "label": "第二个火把", "lp": "r" },
      { "kind": "landmark", "at": [76, 49], "label": "第六个火把", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 被遗忘的洞窟及林道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0507.html" },
      { "label": "ArrPeeGeeZ · 特蕾莎第三章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tressas_16.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "已核对两个存档点、八个宝箱和火把顺序。桥及木台附近水面范围按已确认的过桥位置示意。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "forest_of_no_return": {
    "theme": "forest",
    "size": [113, 70],
    "note": "进斗技场西边的森林后，先取入口对面的葡萄串，再到入口存档点。上坡向左是元素长柄刀，靠右是SP全体恢复的李子。主路分成通盗贼营地与通森林西端两支，「绑架」在西端与食人花战斗后带回爱莉。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[106, 58], [96, 58], [89, 58], [89, 54], [88, 49], [90, 46], [89, 39], [86, 33], [87, 27], [80, 26], [74, 28], [67, 32], [63, 37], [61, 43], [57, 49], [49, 50], [42, 51], [35, 49], [32, 43], [31, 38], [23, 38], [18, 38], [13, 34], [13, 27], [13, 20], [13, 15]], "smooth": false, "label": "从入口穿林去爱莉",
        "route": { "from": "维克塔霍洛 -斗技场-前", "to": "爱莉与食人花",
          "steps": ["先在入口旁存档，沿右侧坡道上行", "从第一个主岔路向左，沿较宽的S形林道向西，过第二个存档点后登坡去爱莉的位置。"],
          "caution": "进行「绑架」时靠近爱莉触发战斗。",
          "sources": [{ "label": "Hrs-Game · 不归之森地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0508.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[87, 27], [91, 25], [94, 21], [92, 17], [92, 14], [93, 10]], "smooth": false, "label": "盗贼营地北路",
        "route": { "from": "第一个主岔路", "to": "盗贼团头目",
          "steps": ["从入口存档点上坡，到第一个大岔口顺右侧路一路向上，进营地找到盗贼团头目。"],
          "caution": "需要带保镖亚雷克同行进行对应支线。",
          "sources": [{ "label": "Hrs-Game · 不归之森地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0508.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[89, 58], [84, 60], [78, 60]], "smooth": false, "label": "入口对面低地",
        "route": { "from": "进林后主路转弯处", "to": "HP全体恢复的葡萄",
          "steps": ["沿入林短道走到正对入口的低处开红箱。"],
          "sources": [{ "label": "Hrs-Game · 不归之森地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0508.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[90, 46], [96, 46]], "smooth": false, "label": "入口坡顶右箱",
        "route": { "from": "入口存档点上方", "to": "SP全体恢复的李子",
          "steps": ["由第一存档点沿坡上去，抵达坡顶立刻朝右开红箱。"],
          "sources": [{ "label": "Hrs-Game · 不归之森地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0508.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[90, 46], [85, 44], [81, 46], [76, 45], [72, 44], [69, 42]], "smooth": false, "label": "入口坡顶西岔",
        "route": { "from": "入口存档点上方", "to": "元素长柄刀",
          "steps": ["上存档点旁的坡道后往左，在断头小路上开紫箱。"],
          "caution": "需要泰里翁开锁。",
          "sources": [{ "label": "Hrs-Game · 不归之森地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0508.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[93, 10], [88, 10], [84, 10]], "smooth": false, "label": "营地左侧补给箱",
        "route": { "from": "盗贼团头目所在营地", "to": "静寂头巾",
          "steps": ["在第一个主岔路走右岔一路上去，进入营地后靠左取红箱。"],
          "sources": [{ "label": "Hrs-Game · 不归之森地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0508.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[61, 43], [64, 46]], "smooth": false, "label": "第六火把旁灌木",
        "route": { "from": "主路中段下坡", "to": "暗之精灵石（特大）",
          "steps": ["在第六个火把处下坡，查看灌木半遮蔽的宝箱。"],
          "sources": [{ "label": "Hrs-Game · 不归之森地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0508.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[57, 49], [56, 44], [50, 42], [46, 40], [42, 40], [40, 35]], "smooth": false, "label": "第七火把上方暗坡",
        "route": { "from": "暗之精灵石西侧", "to": "即死耐性石",
          "steps": ["从暗之精灵石处向左，找到第七个火把上方隐蔽的回头坡，走入小凹地开红箱。"],
          "sources": [{ "label": "Hrs-Game · 不归之森地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0508.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[74, 28], [69, 26], [65, 23], [62, 21]], "smooth": false, "label": "营地外侧枯林岔道",
        "route": { "from": "食人花方向的林路", "to": "枯林短路尽头",
          "steps": ["从营地南侧岔到枯林小径，沿西北的短路走到林缘。"],
          "sources": [{ "label": "Hrs-Game · 不归之森地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0508.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [106, 58], "to": "victors_hollow_arena", "label": "往斗技场前", "lp": "t", "dir": "东" },
      { "kind": "boss", "at": [13, 20], "label": "食人花（最深处）", "lp": "t", "note": "隐藏 Boss，HP约22.5万，伴随2只食人猛菌；支线「绑架」的爱莉在此。" },
      { "kind": "boss", "at": [93, 10], "label": "盗贼团头目", "npc": [0], "lp": "t", "note": "带亚雷克同行进行对应支线时出现。" },
      { "kind": "save", "at": [89, 54], "label": "入口存档点", "lp": "r" },
      { "kind": "chest_red", "at": [78, 60], "tr": [0], "lp": "b" },
      { "kind": "chest_red", "at": [96, 46], "tr": [1], "lp": "t" },
      { "kind": "chest_purple", "at": [69, 42], "tr": [2], "lp": "l" },
      { "kind": "chest_red", "at": [84, 10], "tr": [3], "lp": "t" },
      { "kind": "chest", "at": [64, 46], "tr": [4], "lp": "t" },
      { "kind": "chest_red", "at": [40, 35], "tr": [5], "lp": "t" },
      { "kind": "save", "at": [23, 38], "label": "森林深处存档点", "lp": "t" },
      { "kind": "landmark", "at": [13, 15], "label": "爱莉（绑架支线）", "lp": "l", "note": "靠近爱莉触发食人花战，获胜后可以引导或诱惑带她回城。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 不归之森地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0508.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "两处存档点、两个首领及六个宝箱已对照攻略图和逐箱资料。爱莉图点用于定位西侧剧情。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "east_duskbarrow_trail": {
    "theme": "forest",
    "size": [112, 70],
    "note": "从东南口进来先能下短坡取睡眠治疗药草，窄路向西则有沉默治疗药草。横穿森道要走北侧回环。西侧存档点下方有装铜币的麻袋，沿另一条低处小路折返能进失落的遗迹。北坡通魔大公祠堂，途中有复活的橄榄。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[101, 59], [100, 54], [94, 52], [87, 50], [80, 49], [79, 45], [84, 43], [88, 41], [89, 35], [87, 31], [82, 30], [74, 31], [68, 32], [63, 36], [56, 36], [51, 33], [49, 29], [43, 26], [36, 25], [31, 29], [30, 35], [31, 38], [27, 41], [20, 44], [13, 42], [7, 39]], "smooth": false, "label": "北侧回环与西口",
        "route": { "from": "东维克塔霍洛森道来路", "to": "达斯克瓦罗",
          "steps": ["由南口先往西北到分岔，再沿外侧回环转向北", "在北边沿西侧的弯道到存档点，再由西口进达斯克瓦罗。"],
          "sources": [{ "label": "Hrs-Game · 东达斯克瓦罗森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0509.html" }]
        }
      },
      { "kind": "minor", "pts": [[31, 38], [39, 39], [44, 43], [50, 45], [52, 49], [51, 57], [56, 61], [60, 59], [62, 55]], "smooth": false, "label": "存档点东下弯路",
        "route": { "from": "西侧存档点", "to": "失落的遗迹",
          "steps": ["从存档点出发向东下到低处，沿回头弯向北走到地下遗迹入口。"],
          "sources": [{ "label": "Hrs-Game · 东达斯克瓦罗森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0509.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[68, 32], [68, 26], [66, 22], [61, 19], [56, 18], [49, 14], [41, 13], [34, 13], [29, 12], [29, 9]], "smooth": false, "label": "北坡迷雾绕山路",
        "route": { "from": "主回环北侧路口", "to": "魔大公的祠堂",
          "steps": ["从回环北侧进被迷雾遮住的小路，沿坡绕过山背，到最北端的祠堂入口。"],
          "sources": [{ "label": "Hrs-Game · 东达斯克瓦罗森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0509.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[80, 49], [77, 52], [76, 58]], "smooth": false, "label": "南入口旁的下行短坡",
        "route": { "from": "南口与回环之间", "to": "睡眠治疗药草",
          "steps": ["从东维克塔霍洛森道进图往前，第一处分岔前先下短坡开箱。"],
          "sources": [{ "label": "Hrs-Game · 东达斯克瓦罗森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0509.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[79, 45], [75, 43], [70, 42], [66, 41], [62, 42]], "smooth": false, "label": "南岔左侧窄径",
        "route": { "from": "南口第一岔路", "to": "沉默治疗药草",
          "steps": ["由南口第一处分岔向左，沿窄小的岩边路到尽头取药草。"],
          "sources": [{ "label": "Hrs-Game · 东达斯克瓦罗森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0509.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[27, 41], [26, 46], [29, 48], [32, 47]], "smooth": false, "label": "西口南坡红箱",
        "route": { "from": "达斯克瓦罗与存档点之间", "to": "装铜币的麻袋",
          "steps": ["从达斯克瓦罗出城，在抵达第一个存档点前向南偏下折入小凹地开箱。"],
          "sources": [{ "label": "Hrs-Game · 东达斯克瓦罗森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0509.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[56, 18], [53, 16]], "smooth": false, "label": "祠堂外坡橄榄箱",
        "route": { "from": "北坡迷雾绕山路", "to": "复活的橄榄（大）",
          "steps": ["沿通往魔大公祠堂的北坡走，去入口前先打开坡旁的箱子。"],
          "sources": [{ "label": "Hrs-Game · 东达斯克瓦罗森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0509.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [101, 59], "to": "east_victors_hollow_trail", "label": "往东维克塔霍洛森道", "lp": "r", "dir": "南" },
      { "kind": "exit", "at": [7, 39], "to": "duskbarrow", "label": "往达斯克瓦罗", "lp": "t", "dir": "西" },
      { "kind": "exit", "at": [62, 55], "to": "moldering_ruins", "label": "失落的遗迹", "lp": "t", "dir": "北" },
      { "kind": "exit", "at": [29, 9], "to": "shrine_archmagus", "label": "魔大公的祠堂", "lp": "t", "dir": "北" },
      { "kind": "save", "at": [31, 38], "label": "存档点", "lp": "l" },
      { "kind": "landmark", "at": [66, 22], "label": "迷雾绕山路", "lp": "r" },
      { "kind": "chest", "at": [76, 58], "tr": [0], "lp": "b", "note": "睡眠治疗药草：从东维克塔霍洛森道进入后，第一个分岔之前向下。" },
      { "kind": "chest", "at": [62, 42], "tr": [1], "lp": "t", "note": "沉默治疗药草：第一个分岔往左沿窄路。" },
      { "kind": "chest_red", "at": [32, 47], "tr": [2], "lp": "b", "note": "装铜币的麻袋：从达斯克瓦罗方向，在第一个存档点之前向下。" },
      { "kind": "chest", "at": [53, 16], "tr": [3], "lp": "t", "note": "复活的橄榄（大）：通往魔大公祠堂的路上。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 东达斯克瓦罗森道攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0509.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "已核对森林回环、四个箱子及遗迹入口折回的走法。雾线用于标入口，范围为示意。道路和图点坐标为相对示意。",
    "junctions": []
  }
});

OT2.addDetail("woodlands", {
  "duskbarrow": {
    "theme": "village",
    "size": [100, 70],
    "note": "东侧森道进镇后，穿过东街到石像旁的下街。石门在村北旅店与酒馆之间，通往古代的遗迹。另由下街沿西侧民居上坡，去西北角的红箱。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [68, 0], [66, 8], [40, 12], [0, 14]] },
      { "kind": "cliff", "poly": [[92, 0], [100, 0], [100, 30], [94, 20]] },
      { "kind": "wall", "rect": [72, 6, 6, 4] },
      { "kind": "wall", "rect": [84, 6, 6, 4] },
      { "kind": "building", "rect": [8, 18, 14, 9], "label": "村长家" },
      { "kind": "building", "rect": [42, 24, 14, 8], "label": "酒馆" },
      { "kind": "building", "rect": [26, 47, 12, 8], "label": "杂货店" },
      { "kind": "building", "rect": [82, 50, 12, 8], "label": "旅店" },
      { "kind": "house", "rect": [54, 56, 6, 5] },
      { "kind": "house", "rect": [14, 48, 7, 5] },
      { "kind": "rock", "rect": [60, 18, 7, 5], "label": "古代石柱" },
      { "kind": "plaza", "circle": [60, 44, 6], "label": "广场" }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 44], [80, 46], [60, 44], [40, 40], [22, 36], [16, 28]], "smooth": false, "label": "西侧民居路口",
        "route": { "from": "东侧森道", "to": "西侧民居路口",
          "steps": ["过东口后沿东街进入村内，在旅店下方转向南侧广场，再沿下街往西。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      },
      { "kind": "stairs", "pts": [[60, 44], [64, 32], [72, 20]], "smooth": false, "label": "北坡",
        "route": { "from": "中央广场", "to": "村北高处",
          "steps": ["由广场上坡，在存档点旁接去旅店和石门的路。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      },
      { "kind": "main", "pts": [[72, 20], [80, 10], [80, 2]], "smooth": false, "label": "村北石门",
        "route": { "from": "北侧高处", "to": "古代的遗迹",
          "steps": ["沿酒馆与旅店之间的路走到村北石门，直行进入古代的遗迹。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 46], [85, 35], [76, 27], [71, 20]], "smooth": false, "label": "东街至旅店",
        "route": { "from": "东侧街口", "to": "旅店",
          "steps": ["从东街拐向北侧民居，旅店在村北石门东边。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      },
      { "kind": "minor", "pts": [[40, 40], [48, 32]], "smooth": false, "label": "酒馆",
        "route": { "from": "中央街", "to": "酒馆",
          "steps": ["沿村内坡道上到西北边，在靠近北壁的位置进酒馆。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      },
      { "kind": "minor", "pts": [[22, 36], [27, 48], [45, 54], [56, 55], [68, 53]], "smooth": false, "label": "下街至杂货店",
        "route": { "from": "西侧广场", "to": "杂货店",
          "steps": ["沿广场低处向东绕到杂货店，店口在东南侧。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      },
      { "kind": "minor", "pts": [[22, 36], [12, 46], [8, 56]], "smooth": false, "label": "村西小路",
        "route": { "from": "西侧民居", "to": "村西南边",
          "steps": ["沿下街贴村西边缘绕到下方房屋外。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      },
      { "kind": "minor", "pts": [[22, 36], [15, 30], [15, 17], [8, 13]], "smooth": false, "label": "西北民居后的红箱",
        "route": { "from": "西侧民居路口", "to": "西北角红箱",
          "steps": ["沿村西小路经过有人把守的民居，再走到底取红箱。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[60, 44], [62, 56], [70, 62]], "smooth": false, "label": "东南侧街道",
        "route": { "from": "中央石像旁", "to": "东南侧街道",
          "steps": ["从石像一带沿下街向东，经过杂货店外面。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      },
      { "kind": "minor", "pts": [[60, 44], [57, 50]], "smooth": false, "label": "葡萄箱",
        "route": { "from": "中央石像旁", "to": "葡萄箱",
          "steps": ["在石像南侧偏左，绕灌木与残柱取箱。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[40, 40], [40, 52], [34, 60]], "smooth": false, "label": "隐藏的进化弓",
        "route": { "from": "中央街", "to": "隐藏的进化弓",
          "steps": ["向村人打听或探查后，到下街西侧的隐藏点调查。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 46], [86, 38], [90, 32]], "smooth": false, "label": "背后的隐藏道具",
        "route": { "from": "入镇路口", "to": "背后的隐藏道具",
          "steps": ["沿东街北侧绕旅店外墙，在触发对应打听后调查。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      },
      { "kind": "minor", "pts": [[64, 32], [52, 22]], "smooth": false, "label": "高处的隐藏道具",
        "route": { "from": "北坡", "to": "高处的隐藏道具",
          "steps": ["从北坡路口沿村道绕到墙角；须先向对应居民打听。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 10], [90, 14]], "smooth": false, "label": "隐藏的古老硬币",
        "route": { "from": "村北门前", "to": "隐藏的古老硬币",
          "steps": ["打听可疑商人后，在北侧街道相应隐藏点调查。"],
          "sources": [{ "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 44], "to": "east_duskbarrow_trail", "label": "东口", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [80, 2], "to": "ruins_of_eld", "label": "往古代的遗迹", "lp": "l", "dir": "东北" },
      { "kind": "gate", "at": [80, 10], "label": "村北石门", "lp": "l", "note": "机关：选「不按」→「不拉」→「转动」开门。" },
      { "kind": "inn", "at": [71, 20], "label": "旅店", "lp": "r", "note": "对村长打听可得旅馆折扣。" },
      { "kind": "tavern", "at": [48, 32], "label": "酒馆", "lp": "r", "note": "赛拉斯第4章从这里开始。" },
      { "kind": "shop", "at": [68, 53], "label": "杂货店", "lp": "l", "note": "打听老婆婆后追加力之盾。" },
      { "kind": "npc", "at": [16, 28], "label": "村长", "npc": [5], "lp": "r" },
      { "kind": "landmark", "at": [60, 44], "label": "中央大石像", "lp": "t" },
      { "kind": "chest_purple", "at": [66, 45], "tr": [0], "lp": "b", "note": "30000叶：需盗贼；村中央大石像右侧。" },
      { "kind": "chest", "at": [57, 50], "tr": [1], "lp": "l", "note": "毒瓶：石像南侧偏左，灌木与残柱之间。" },
      { "kind": "chest_red", "at": [8, 13], "tr": [2], "lp": "r", "note": "奇特的古董：村子左上角，沿小路经过有人看守的民居后下行（位置为示意）。" },
      { "kind": "npc", "at": [40, 47], "label": "村人", "npc": [0], "lp": "l" },
      { "kind": "hidden", "at": [34, 60], "tr": [3], "label": "隐藏：进化弓·鹰", "lp": "r", "note": "对村人打听/探查（情报Lv45），位置为示意。" },
      { "kind": "npc", "at": [70, 45], "label": "老婆婆", "npc": [1], "lp": "b" },
      { "kind": "npc", "at": [85, 39], "label": "可疑商人", "npc": [2], "lp": "r", "note": "其他地区支线「复仇代行」进行中出现。" },
      { "kind": "hidden", "at": [90, 32], "tr": [4], "label": "隐藏：装了破烂儿的小袋子小袋", "lp": "l", "note": "对老实的旅行商人（支线「破坏遗迹的盗掘者」委托人）打听/探查。" },
      { "kind": "npc", "at": [58, 27], "label": "窃笑的居民", "npc": [3], "lp": "r" },
      { "kind": "hidden", "at": [52, 22], "tr": [5], "label": "隐藏：冰之精灵石（大）", "lp": "t", "note": "特蕾莎第4章后对窃笑的居民打听/探查。" },
      { "kind": "hidden", "at": [90, 14], "tr": [6], "label": "隐藏：古老的硬币", "lp": "b", "note": "对拿着徽章的可疑商人打听/探查，位置为示意。" },
      { "kind": "npc", "at": [30, 38], "label": "伍多兰多的知识人", "npc": [4], "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 达斯克瓦罗", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0512.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按照村图校对镇口、石门和三个宝箱，移动 NPC 位置为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [60, 44], "roads": [0, 1, 8, 9], "note": "中央石像旁可上坡去石门、沿下街去店铺，或低处取箱。" }
    ]
  },
  "ruins_of_eld": {
    "theme": "ruins",
    "size": [138, 103],
    "note": "从东南石门向西入遗迹，绕上北廊后经过壁画和前半段存档点。早段北墙暗坡通符文弓，两侧另有下层支室。后半段由壁画东侧存档点旁大门进入，经藏书室、下层连廊与内侧存档点，抵达露西亚。",
    "zones": [
      { "kind": "room", "rect": [6, 21, 15, 24], "label": "西侧支室" },
      { "kind": "room", "rect": [115, 26, 16, 18], "label": "东侧支室" },
      { "kind": "room", "rect": [56, 67, 24, 13], "label": "藏书室" },
      { "kind": "room", "rect": [25, 59, 22, 12], "label": "露西亚所在处" }
    ],
    "paths": [
      { "kind": "main", "pts": [[97, 43], [97, 40], [95, 38], [91, 37], [86, 40], [73, 40], [62, 38], [52, 37], [44, 37], [38, 36]], "smooth": false, "label": "入口石门西廊",
        "route": { "from": "达斯克瓦罗来路", "to": "前段北行阶梯脚",
          "steps": ["从石门向西沿下方石廊前进，经过开始的两个空门口后向北。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }]
        }
      },
      { "kind": "stairs", "pts": [[38, 36], [38, 31], [38, 27], [38, 19], [46, 19]], "smooth": false, "label": "前段两处北上阶梯",
        "route": { "from": "西廊尽头", "to": "第二火把附近",
          "steps": ["沿第一段台阶往北，经过左侧果酱房的路口，再登下一段台阶到第二个火把附近。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }]
        }
      },
      { "kind": "hidden", "pts": [[38, 31], [45, 30], [53, 30], [59, 32], [67, 34]], "smooth": false, "label": "藏在入口两室后的暗坡",
        "route": { "from": "首段北行阶梯", "to": "符文弓",
          "steps": ["经过前两间房，开始沿主路上升时贴右侧墙查找暗坡，绕到房间背面取得符文弓。"],
          "caution": "需要泰里翁开锁。",
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[46, 19], [53, 18], [61, 17], [69, 17], [79, 17], [94, 17], [104, 16], [109, 17], [115, 17]], "smooth": false, "label": "壁画回廊",
        "route": { "from": "第二火把北侧", "to": "壁画东侧大门与存档点",
          "steps": ["从第二个火把的东侧阶梯往上，沿上层主廊向东，经过蜥蜴壁画、入内大门与前段存档点。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }]
        }
      },
      { "kind": "minor", "pts": [[38, 27], [33, 26], [33, 23]], "smooth": false, "label": "第一火把左室",
        "route": { "from": "第一处北阶分岔", "to": "HP/SP恢复的果酱",
          "steps": ["在第一处火把左侧进房，到室内红箱前。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[40, 19], [40, 15], [40, 11]], "smooth": false, "label": "强光洒入的残破壁龛",
        "route": { "from": "第二火把北侧", "to": "20,000 叶",
          "steps": ["走到第二个火把北边，靠近强光照进的破损壁龛，找到箱子。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[38, 19], [31, 19], [26, 19], [26, 25], [26, 33], [24, 37], [20, 38], [17, 40], [13, 39], [13, 32], [14, 28]], "smooth": false, "label": "西侧门通下层石柱室",
        "route": { "from": "前段第二火把西侧", "to": "50,000 叶",
          "steps": ["从火把旁向西，在左侧出口下到独立支室，贴后墙找巨石柱旁的紫箱。"],
          "caution": "需要泰里翁开锁。",
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[46, 19], [48, 23], [53, 25], [58, 26]], "smooth": false, "label": "第二火把右墙藏坡",
        "route": { "from": "第二火把附近", "to": "暗之精灵石（特大）",
          "steps": ["在第二个火把向右，先略过通主线的东上阶，继续找藏坡，再下到箱子处。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[88, 79], [88, 73]], "smooth": false, "label": "第三火把上方的书架",
        "route": { "from": "后半段第三火把", "to": "BP恢复的石榴（特大）",
          "steps": ["在后半段进门后走向西，到第三个火把时从上侧靠书架取箱。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[69, 17], [65, 14]], "smooth": false, "label": "壁画西侧倒柱后",
        "route": { "from": "壁画前较亮的回廊", "to": "即死耐性石",
          "steps": ["在蜥蜴壁画左侧贴墙查看倒下的石柱背后，那里藏着红箱。"],
          "sources": [{ "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[115, 17], [117, 22], [115, 29], [115, 37], [121, 38], [125, 34], [125, 29]], "smooth": false, "label": "东端门通下层石室",
        "route": { "from": "前段存档点再向东", "to": "宵暗之避邪符",
          "steps": ["过前段存档点继续向东，从尽头的另一个门下楼进支室，再上室内短阶，在后方红箱取护符。"],
          "sources": [{ "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[109, 79], [109, 75]], "smooth": false, "label": "进后半段正对面的坍塌房",
        "route": { "from": "后半段入口楼梯脚", "to": "HP全体恢复的葡萄",
          "steps": ["从后半段入口下楼，进正对面的坍塌房间，开红箱。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[58, 78], [61, 80], [63, 82]], "smooth": false, "label": "藏书室下层右凹间",
        "route": { "from": "第四个火把旁的下楼路", "to": "冰之精灵石（特大）",
          "steps": ["经第四个火把旁的藏书室门下楼，向右进入冰之精灵石所在的小间。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[53, 89], [57, 91], [59, 91]], "smooth": false, "label": "第五火把东侧断柱",
        "route": { "from": "遗迹与林地交界", "to": "骑士盾",
          "steps": ["下到第五个火把附近，走右侧短路，在石地转入林地处的断柱旁开红箱。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[104, 16], [104, 9], [134, 9], [134, 98], [109, 98], [109, 94]], "smooth": false, "label": "壁画大门换到后半段",
        "route": { "from": "壁画东侧大门", "to": "主线后半段入口",
          "steps": ["在前段存档点附近转入大门，换区至遗迹后半段。"],
          "caution": "外缘折线表示换区，室内实际走廊长度未知。",
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }]
        }
      },
      { "kind": "stairs", "pts": [[109, 94], [109, 89], [109, 84], [109, 79]], "smooth": false, "label": "后半段入门楼梯",
        "route": { "from": "主线后半段入口", "to": "坍塌房入口",
          "steps": ["进入后半段下楼，在第一岔口可以先取正前方的葡萄串。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }]
        }
      },
      { "kind": "main", "pts": [[109, 79], [101, 79], [96, 78], [88, 79], [79, 79], [73, 79], [70, 73], [65, 72], [58, 72], [58, 78]], "smooth": false, "label": "后半段书架与藏书室",
        "route": { "from": "入口楼梯脚", "to": "藏书室下行口",
          "steps": ["由坍塌房前向西走，经过书架边的宝箱，再贴藏书室左上边的石像寻找下行门。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[58, 78], [53, 81], [53, 89]], "smooth": false, "label": "书房下层两段阶梯",
        "route": { "from": "藏书室下行口", "to": "第五火把附近",
          "steps": ["从图书室下阶，经过冰之精灵石岔路，接着下一段阶梯到断柱附近。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[53, 89], [48, 91], [41, 91], [36, 86], [35, 80], [35, 76], [35, 71], [35, 64]], "smooth": false, "label": "露西亚前的西北厅",
        "route": { "from": "第五火把附近", "to": "露西亚",
          "steps": ["过断柱后沿西北向主廊前进，经内侧存档点上到最深处迎战。"],
          "sources": [{ "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [97, 43], "to": "duskbarrow", "label": "往达斯克瓦罗", "lp": "r", "dir": "南" },
      { "kind": "gate", "at": [95, 38], "label": "石门", "lp": "t", "note": "机关：选「不按」→「不拉」→「转动」开门。" },
      { "kind": "chest_red", "at": [33, 23], "tr": [1], "lp": "l" },
      { "kind": "chest_red", "at": [40, 11], "tr": [2], "lp": "t" },
      { "kind": "chest_purple", "at": [14, 28], "tr": [3], "lp": "t", "note": "50000叶：需盗贼；攻略未写明位置，示意。" },
      { "kind": "chest", "at": [88, 73], "tr": [8], "lp": "t", "note": "位置为示意。" },
      { "kind": "stairs", "at": [38, 31], "label": "前段北行阶梯", "lp": "l" },
      { "kind": "chest_purple", "at": [67, 34], "tr": [0], "lp": "t", "note": "符文弓：第二个房间后上楼，贴西墙北行的隐藏通路，需盗贼。" },
      { "kind": "landmark", "at": [79, 17], "label": "不祥壁画", "lp": "t" },
      { "kind": "chest_red", "at": [65, 14], "tr": [5], "lp": "t" },
      { "kind": "chest", "at": [58, 26], "tr": [4], "lp": "b", "note": "位置为示意。" },
      { "kind": "chest_red", "at": [125, 29], "tr": [6], "lp": "t", "note": "位置为示意。" },
      { "kind": "chest_red", "at": [109, 75], "tr": [7], "lp": "t", "note": "位置为示意。" },
      { "kind": "chest", "at": [63, 82], "tr": [9], "lp": "t", "note": "位置为示意。" },
      { "kind": "save", "at": [35, 76], "label": "露西亚前存档点", "lp": "l" },
      { "kind": "chest_red", "at": [59, 91], "tr": [10], "lp": "t" },
      { "kind": "boss", "at": [35, 64], "label": "露西亚", "lp": "r", "note": "战后调查书架与壁画收集情报。" },
      { "kind": "save", "at": [109, 17], "label": "壁画东侧存档点", "lp": "t" },
      { "kind": "gate", "at": [104, 16], "label": "进入后半段的大门", "lp": "t" },
      { "kind": "gate", "at": [109, 94], "label": "主线后半段入口", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 古代的遗迹攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0513.html" },
      { "label": "ArrPeeGeeZ · 赛拉斯第四章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-cyrus.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "前后段的门、两只紫箱和十一份宝箱走法已逐箱核对。壁画箱与东侧下层支室的物品名按两份实走资料标示。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "moldering_ruins": {
    "theme": "ruins",
    "size": [122, 75],
    "note": "从东达斯克瓦罗森道进入地下遗迹。西厅可找到盗掘者。第七个火把上楼后分出三条取箱路线：西尽头是睡神宝冠，东尽头是雷电避邪符，走东侧下层小路才到即死耐性石。被操控的父亲在东厅。",
    "zones": [
      { "kind": "room", "rect": [35, 28, 17, 15], "label": "盗掘者所在西厅" },
      { "kind": "room", "rect": [101, 18, 17, 14], "label": "父亲所在东厅" }
    ],
    "paths": [
      { "kind": "main", "pts": [[8, 54], [9, 49], [13, 45], [15, 39], [18, 34], [22, 33], [28, 34], [34, 37], [37, 42]], "smooth": false, "label": "洞口到入口岔路",
        "route": { "from": "东达斯克瓦罗森道入口", "to": "入口上下行岔路",
          "steps": ["由入口沿西侧弯道上坡，经过存档点后沿宽路走到阶梯岔口。"],
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[37, 42], [37, 47], [37, 49]], "smooth": false, "label": "存档点后的下行台阶",
        "route": { "from": "入口上下行岔路", "to": "下方拱门庭",
          "steps": ["从第一段来路往下走，踏过阶梯进入下层，到火把旁拱门路线。"],
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[37, 49], [42, 49], [47, 55], [52, 57], [58, 56], [64, 53], [64, 47], [68, 41], [73, 39], [79, 40], [83, 36]], "smooth": false, "label": "下层折廊至第七火把",
        "route": { "from": "下方拱门庭", "to": "第七个火把附近",
          "steps": ["走下层折廊，经过第三火把下坡的分岔后绕向东，再向北到第七个火把下的阶口。"],
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[37, 49], [32, 51], [31, 55], [27, 55], [22, 52], [21, 48], [22, 44]], "smooth": false, "label": "下行拱门后西凹道",
        "route": { "from": "下方拱门庭", "to": "SP恢复的李子（大）",
          "steps": ["由存档点走下楼梯后继续往下，在火把处穿拱门向左，再向左到箱子。"],
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[37, 42], [42, 40], [44, 37], [48, 40], [52, 43], [56, 43]], "smooth": false, "label": "存档后上阶支路",
        "route": { "from": "入口上下行岔路", "to": "盗掘者旁暗之精灵石",
          "steps": ["走存档点后第一处上行楼梯，在西厅的入口遇到盗掘者，再沿上阶支路东转到宝箱。"],
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[47, 55], [46, 59], [48, 62], [56, 62], [62, 65], [66, 65]], "smooth": false, "label": "第三火把下坡",
        "route": { "from": "主廊前段岔口", "to": "HP全体恢复的葡萄",
          "steps": ["回到下层主廊，在第三个火把下方找朝南的坡道，折入尽头开红箱。"],
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[83, 22], [93, 22], [99, 20], [104, 14], [110, 13], [114, 13]], "smooth": false, "label": "第七火把阶上东廊",
        "route": { "from": "第七火把上行楼梯顶", "to": "雷电避邪符",
          "steps": ["上第七个火把旁的楼梯后向右走完整条上层回廊，在东端开启红箱。"],
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[83, 22], [68, 22], [56, 22], [47, 22], [42, 27], [32, 27], [24, 23]], "smooth": false, "label": "第七火把阶上西廊",
        "route": { "from": "第七火把上行楼梯顶", "to": "睡神宝冠",
          "steps": ["同一处楼梯上到最上层后一路向左，打开西尽头的紫箱。"],
          "caution": "需要泰里翁开锁。",
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[93, 22], [91, 28], [92, 33], [98, 38], [100, 43], [100, 50], [95, 54], [92, 56], [89, 60]], "smooth": false, "label": "上层东侧下行小道",
        "route": { "from": "上层东廊分岔", "to": "即死耐性石",
          "steps": ["第七火把旁上楼后走向右侧，从途中较低的小路下去，沿底层折入红箱处。"],
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[83, 36], [89, 44], [96, 51], [102, 53], [109, 52], [109, 43], [109, 34], [109, 24]], "smooth": false, "label": "下方东厅主路",
        "route": { "from": "第七火把下方岔路", "to": "被操控的父亲",
          "steps": ["留在下方大回廊，往东南绕过内侧的石墙，再沿东侧通道北上进入人物所在的大厅。"],
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }]
        }
      },
      { "kind": "minor", "pts": [[109, 52], [105, 59], [106, 64], [98, 66], [90, 68], [82, 68], [76, 66]], "smooth": false, "label": "第八火把下方石拱",
        "route": { "from": "东厅之前的低处走廊", "to": "BP恢复的石榴（特大）",
          "steps": ["在第八个火把下方穿过石拱，再沿最底下的支道向左开箱。"],
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[83, 36], [83, 30], [83, 22]], "smooth": false, "label": "第七火把的上行楼梯",
        "route": { "from": "第七个火把附近", "to": "上层回廊",
          "steps": ["从第七个火把旁登上石阶，到上层回廊后分向东西。"],
          "sources": [{ "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [8, 54], "to": "east_duskbarrow_trail", "label": "入口", "lp": "t", "dir": "南" },
      { "kind": "chest", "at": [22, 44], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [56, 43], "tr": [1], "lp": "r" },
      { "kind": "save", "at": [22, 33], "label": "存档点", "lp": "t" },
      { "kind": "chest_red", "at": [66, 65], "tr": [2], "lp": "b" },
      { "kind": "stairs", "at": [37, 47], "label": "入口下行台阶", "lp": "l" },
      { "kind": "boss", "at": [44, 37], "label": "盗掘者", "npc": [0], "lp": "t", "note": "「破坏遗迹的盗掘者」的挑战／唆使对象。" },
      { "kind": "chest_red", "at": [114, 13], "tr": [3], "lp": "t" },
      { "kind": "chest_purple", "at": [24, 23], "tr": [4], "lp": "l" },
      { "kind": "chest_red", "at": [89, 60], "tr": [5], "lp": "b" },
      { "kind": "npc", "at": [109, 24], "label": "被操控的父亲", "npc": [1], "lp": "r", "note": "「魔物操控人的末裔阿什兰（3）」期间，带阿什兰到东厅找父亲。" },
      { "kind": "chest", "at": [76, 66], "tr": [6], "lp": "t" },
      { "kind": "landmark", "at": [83, 36], "label": "第七个火把附近", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 失落的遗迹攻略地图及支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0511.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "已核对七个宝箱及东西两处支线人物。上下廊按火把附近的楼梯连通。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "shrine_archmagus": {
    "theme": "shrine",
    "size": [109, 73],
    "note": "入口向北到第一存档点，左去石榴箱，右过两处分出的宝箱支路。再向北到双路回环，右上支路取果酱，西行可进紫箱坡道及第二存档点，最后从西北通道进祭坛。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[36, 65], [36, 47], [44, 47], [52, 50], [62, 49], [68, 52], [76, 51], [84, 48], [85, 43], [89, 39], [91, 32], [85, 28], [79, 28], [73, 30], [65, 31], [60, 28], [56, 25], [51, 20], [48, 17], [48, 12], [48, 7]], "smooth": false, "label": "地窟至山腹祭坛",
        "route": { "from": "东达斯克瓦罗森道入口", "to": "西北祭坛",
          "steps": ["北上到第一存档点，向右沿下方主路走至东端转北", "在北侧回环走向西侧，经过紫箱岔口与第二存档点后向北到祭坛。"],
          "sources": [{ "label": "Hrs-Game · 魔大公祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0510.html" }, { "label": "ArrPeeGeeZ · 魔大公祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of_28.html" }]
        }
      },
      { "kind": "minor", "pts": [[36, 47], [28, 49], [22, 50], [16, 48]], "smooth": false, "label": "入口存档点左路",
        "route": { "from": "第一存档点", "to": "BP恢复的石榴（特大）",
          "steps": ["在第一存档点向左，走廊尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 魔大公祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0510.html" }, { "label": "ArrPeeGeeZ · 魔大公祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of_28.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[68, 52], [65, 55], [62, 57], [58, 57]], "smooth": false, "label": "第五火把南岔",
        "route": { "from": "第五个火把附近", "to": "暗之精灵石（大）",
          "steps": ["从第五个火把附近向南进岔路，折向左，在尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 魔大公祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0510.html" }, { "label": "ArrPeeGeeZ · 魔大公祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of_28.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[84, 48], [91, 50], [100, 49]], "smooth": false, "label": "第七火把东端",
        "route": { "from": "主路转北处", "to": "20,000 叶",
          "steps": ["沿下方主路经过第七个火把，先保持向右到有阳光的尽头，开 20,000 叶红箱。"],
          "sources": [{ "label": "Hrs-Game · 魔大公祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0510.html" }, { "label": "ArrPeeGeeZ · 魔大公祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of_28.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[91, 32], [92, 28], [94, 25], [97, 25]], "smooth": false, "label": "北端拱门草地",
        "route": { "from": "北回环东端", "to": "HP/SP/BP恢复的果酱",
          "steps": ["到第九个火把上方后穿拱门向右，草地尽头有HP/SP/BP恢复的果酱红箱。"],
          "sources": [{ "label": "Hrs-Game · 魔大公祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0510.html" }, { "label": "ArrPeeGeeZ · 魔大公祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of_28.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[65, 31], [65, 34], [68, 37]], "smooth": false, "label": "第十一火把南凹道",
        "route": { "from": "北回环西端", "to": "SP恢复的李子（大）",
          "steps": ["在第十一个火把一带走南侧短路，尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 魔大公祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0510.html" }, { "label": "ArrPeeGeeZ · 魔大公祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of_28.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[60, 28], [60, 24], [64, 22], [70, 21], [73, 16]], "smooth": false, "label": "第十二火把紫箱坡道",
        "route": { "from": "第二存档点东侧分岔", "to": "巫师法杖",
          "steps": ["在第十二个火把旁走右上坡道，进入草地的阳光处开紫箱。"],
          "caution": "需要泰里翁开锁。",
          "sources": [{ "label": "Hrs-Game · 魔大公祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0510.html" }, { "label": "ArrPeeGeeZ · 魔大公祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of_28.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[91, 32], [87, 34], [82, 34], [77, 32], [73, 30]], "smooth": false, "label": "北回环南侧",
        "route": { "from": "北回环东端", "to": "北回环西侧汇合处",
          "steps": ["北拐后走朝西的下侧短道，绕过中间岩脊回到祭坛方向的主路。"],
          "sources": [{ "label": "Hrs-Game · 魔大公祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0510.html" }, { "label": "ArrPeeGeeZ · 魔大公祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of_28.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [36, 65], "to": "east_duskbarrow_trail", "label": "往东达斯克瓦罗森道", "lp": "r", "dir": "南" },
      { "kind": "chest", "at": [16, 48], "tr": [0], "lp": "t" },
      { "kind": "chest", "at": [58, 57], "tr": [1], "lp": "b" },
      { "kind": "chest_red", "at": [100, 49], "tr": [2], "lp": "t" },
      { "kind": "chest_red", "at": [97, 25], "tr": [3], "lp": "t" },
      { "kind": "chest", "at": [68, 37], "tr": [4], "lp": "b" },
      { "kind": "chest_purple", "at": [73, 16], "tr": [5], "lp": "t" },
      { "kind": "shrine", "at": [48, 12], "label": "祭坛（魔术师）", "lp": "l", "note": "调查祭坛接受试炼，击败后获得隐藏职业「魔术师」。" },
      { "kind": "boss", "at": [48, 7], "label": "魔大公德雷闪克", "lp": "r" },
      { "kind": "save", "at": [36, 47], "label": "入口存档点", "lp": "t" },
      { "kind": "save", "at": [51, 20], "label": "祭坛前存档点", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 魔大公祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0510.html" },
      { "label": "ArrPeeGeeZ · 魔大公祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of_28.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "已核对两个存档点、北侧回环及六个宝箱。逐箱走法保留攻略提供的火把定位。道路和图点坐标为相对示意。",
    "junctions": []
  }
});
