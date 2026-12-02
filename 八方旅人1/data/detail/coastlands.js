OT2.addDetail("coastlands", {
  "rippletide": {
    "theme": "port",
    "size": [100, 70],
    "note": "东口连接东利布尔泰德海道，西口往麦亚洞窟。三条村街分别通港口、商店与旅店；两个酒馆箱分在酒馆门外及酒保左侧。",
    "zones": [
      { "kind": "sand", "poly": [[0, 44], [10, 38], [18, 40], [28, 48], [20, 60], [0, 62]], "label": "海滩" },
      { "kind": "deck", "rect": [24, 0, 8, 16], "label": "码头" },
      { "kind": "building", "rect": [44, 12, 12, 9], "label": "酒馆" },
      { "kind": "house", "rect": [58, 6, 10, 7], "label": "老婆婆家" },
      { "kind": "building", "rect": [64, 26, 12, 8], "label": "武器防具店" },
      { "kind": "building", "rect": [80, 33, 15, 8], "label": "寇尔佐涅商店" },
      { "kind": "building", "rect": [48, 51, 14, 8], "label": "旅店" },
      { "kind": "house", "rect": [70, 58, 9, 6] },
      { "kind": "house", "rect": [30, 36, 8, 6] },
      { "kind": "house", "rect": [84, 50, 8, 6] },
      { "kind": "plaza", "circle": [56, 40, 5] },
      { "kind": "water", "poly": [[0, 0], [24, 0], [25, 5], [22, 10], [21, 17], [17, 23], [14, 26], [11, 34], [0, 41]], "label": "港湾" }
    ],
    "paths": [
      { "kind": "main", "pts": [[96, 64], [84, 56], [70, 46], [56, 40], [44, 32], [36, 24], [30, 16], [28, 12]], "smooth": false, "label": "码头北侧",
        "route": { "from": "东部镇口", "to": "码头北侧",
          "steps": ["从镇口沿主街经过寇尔佐涅商店一带，经中街绕上西北港口。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[28, 12], [28, 3]], "smooth": false, "label": "码头北端",
        "route": { "from": "码头内侧", "to": "栈桥接点",
          "steps": ["继续沿岸向北，到下码头的栈桥接点。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[56, 40], [44, 46], [30, 50], [16, 52], [2, 54]], "smooth": false, "label": "西出口海滨路",
        "route": { "from": "中央路口", "to": "麦亚洞窟方向西口",
          "steps": ["由中央岔口沿西侧低街出镇，前往通往麦亚洞窟的道路。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[70, 46], [70, 37]], "smooth": false, "label": "武器防具店",
        "route": { "from": "武具店路口", "to": "武器防具店",
          "steps": ["沿北面的短巷到武具店。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[70, 46], [76, 53]], "smooth": false, "label": "武具店对面长椅",
        "route": { "from": "武具店路口", "to": "长椅旁的宝箱",
          "steps": ["过到武具店对面，沿墙看长椅旁可取箱。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[84, 56], [85, 42]], "smooth": false, "label": "寇尔佐涅商店",
        "route": { "from": "东侧镇口", "to": "寇尔佐涅商店",
          "steps": ["入城后沿北边短路到特蕾莎家的商铺。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[56, 40], [57, 44], [59, 47], [56, 50]], "smooth": false, "label": "旅店门前木箱",
        "route": { "from": "中央路口", "to": "旅店外木箱",
          "steps": ["从中央路口往南，在旅店门外两只木箱旁取得SP恢复的李子。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[44, 32], [51, 28], [54, 26]], "smooth": false, "label": "酒馆外",
        "route": { "from": "码头街岔口", "to": "酒馆正门",
          "steps": ["从北侧村街往小坡到酒馆门口。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[54, 26], [60, 21], [62, 14]], "smooth": false, "label": "北侧守门民屋",
        "route": { "from": "酒馆门前", "to": "北侧民居",
          "steps": ["沿酒馆外的街巷上去到有人把门的民家附近。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "hidden", "pts": [[70, 37], [76, 30], [82, 30]], "smooth": false, "label": "店后小巷",
        "route": { "from": "武具店附近", "to": "店后巷",
          "steps": ["绕武具店外墙到店后方的窄路；隐点需相应信息。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[54, 26], [48, 24], [46, 20]], "smooth": false, "label": "酒保左侧红箱",
        "route": { "from": "酒馆门口", "to": "酒保左侧红箱",
          "steps": ["进酒馆，到酒保左手边取500叶。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[46, 20], [52, 19]], "smooth": false, "label": "酒馆内柜台",
        "route": { "from": "酒保左侧", "to": "酒馆内柜台",
          "steps": ["经过红箱所在处，沿室内过道到柜台。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[85, 42], [91, 42]], "smooth": false, "label": "特蕾莎父母",
        "route": { "from": "寇尔佐涅商店", "to": "特蕾莎父母",
          "steps": ["从店门口进屋或与附近的父母交谈。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[56, 50], [55, 54]], "smooth": false, "label": "旅店",
        "route": { "from": "旅店门前", "to": "旅店",
          "steps": ["沿木箱旁短路走到旅店正门。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[56, 40], [60, 37]], "smooth": false, "label": "哈里斯",
        "route": { "from": "中央村街", "to": "哈里斯",
          "steps": ["往中央路口北缘走，寻找哈里斯。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[70, 46], [74, 42]], "smooth": false, "label": "玛蒂尔达",
        "route": { "from": "武具店路口", "to": "玛蒂尔达",
          "steps": ["由主街往店外的小路，到玛蒂尔达所在处。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "bridge", "pts": [[28, 3], [16, 6]], "smooth": false, "label": "栈桥",
        "route": { "from": "码头接点", "to": "雷欧的商船",
          "steps": ["沿港口栈桥步行到船旁；特蕾莎第1章在这里推进剧情。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[30, 16], [33, 14]], "smooth": false, "label": "维克托里诺",
        "route": { "from": "下坡码头路", "to": "维克托里诺",
          "steps": ["从码头边往右转，找相关章节的维克托里诺。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }]
        }
      },
      { "kind": "minor", "pts": [[54, 26], [55, 27]], "smooth": false, "label": "酒馆门外右侧",
        "route": { "from": "酒馆门口", "to": "HP恢复的葡萄",
          "steps": ["留在酒馆外，检查被门边装了破烂儿的小袋子半遮住的右侧。"],
          "sources": [{ "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 54], "to": "path_to_caves_of_maiya", "label": "西出口", "lp": "t" },
      { "kind": "exit", "at": [96, 64], "to": "east_rippletide_coast", "label": "镇口（东南）", "lp": "l" },
      { "kind": "chest", "at": [76, 53], "tr": [0], "lp": "r" },
      { "kind": "chest_red", "at": [46, 20], "tr": [1], "label": "500叶", "lp": "l" },
      { "kind": "chest", "at": [59, 47], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [55, 27], "tr": [3], "lp": "r" },
      { "kind": "tavern", "at": [52, 19], "label": "酒馆", "lp": "t" },
      { "kind": "weapon", "at": [70, 35], "label": "武器防具店", "lp": "t" },
      { "kind": "item", "at": [84, 39], "label": "寇尔佐涅商店（道具）", "lp": "t" },
      { "kind": "npc", "at": [91, 42], "label": "特蕾莎父母", "npc": [3, 4], "lp": "b" },
      { "kind": "inn", "at": [55, 54], "label": "旅店", "lp": "b" },
      { "kind": "save", "at": [36, 49], "label": "存档点", "lp": "b" },
      { "kind": "npc", "at": [42, 44], "label": "旧货商", "npc": [8], "lp": "t" },
      { "kind": "npc", "at": [50, 45], "label": "汤尼的母亲", "npc": [10], "lp": "b" },
      { "kind": "npc", "at": [60, 37], "label": "哈里斯", "npc": [9], "lp": "t" },
      { "kind": "npc", "at": [74, 42], "label": "玛蒂尔达", "npc": [6], "lp": "r" },
      { "kind": "npc", "at": [25, 9], "label": "船长雷欧", "npc": [0], "lp": "l" },
      { "kind": "npc", "at": [30, 3], "label": "商队成员", "npc": [11], "lp": "r" },
      { "kind": "ship", "at": [16, 6], "label": "雷欧的商船", "lp": "t" },
      { "kind": "npc", "at": [33, 14], "label": "维克托里诺", "npc": [2], "lp": "r", "note": "欧尔贝克第4章后出现，位置为示意。" },
      { "kind": "npc", "at": [62, 13], "label": "老婆婆", "npc": [1], "lp": "r" },
      { "kind": "npc", "at": [40, 29], "label": "汤尼", "npc": [5], "lp": "l" },
      { "kind": "npc", "at": [36, 24], "label": "玛莉公主", "npc": [12], "lp": "l" },
      { "kind": "npc", "at": [20, 51], "label": "自信的渔妇", "npc": [7], "lp": "b" },
      { "kind": "hidden", "at": [82, 30], "label": "店后神秘商人", "npc": [13], "lp": "t", "note": "道具店与武器店后方的沉默商人、饮料商等，可打听/探查出隐藏道具。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 利布尔泰德港町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0800.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "岸线及栈桥为相对位置，箱位由镇图与宝箱资料交叉核对。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [56, 40], "roads": [0, 2, 6, 14], "note": "西向麦亚洞窟方向，南侧去旅店，北侧往酒馆。" }
    ]
  },
  "path_to_caves_of_maiya": {
    "theme": "field",
    "size": [100, 70],
    "note": "从利布尔泰德向西沿海绕路。沿前两处下坡分别去沙滩和低处取箱，主路的木桥在中段；洞口阶梯旁还可向上去石凹，或往下绕至洞口对面沙滩。",
    "zones": [
      { "kind": "sand", "rect": [14, 44, 82, 14], "label": "低处沙滩" },
      { "kind": "water", "poly": [[0, 52], [19, 57], [36, 61], [68, 61], [100, 54], [100, 70], [0, 70]], "label": "海岸外侧" },
      { "kind": "water", "poly": [[48, 2], [60, 2], [61, 23], [56, 28], [51, 30], [50, 21], [48, 15]], "label": "木桥下水域" },
      { "kind": "water", "poly": [[51, 31], [57, 29], [59, 36], [57, 42], [53, 43], [51, 39]], "label": "木桥下游" }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 30], [84, 30], [74, 29], [66, 28], [62, 28]], "smooth": false, "label": "镇侧林径",
        "route": { "from": "利布尔泰德西口", "to": "中段木桥东端",
          "steps": ["进图向西，依次经两个下坡岔口，到木桥东端。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[20, 18], [14, 12]], "smooth": false, "label": "通往洞窟的下行阶梯",
        "route": { "from": "洞口阶梯上端", "to": "阶梯下端",
          "steps": ["从高路走下阶梯，沿岩脚接洞口最后一段。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }]
        }
      },
      { "kind": "main", "pts": [[14, 12], [4, 6]], "smooth": false, "label": "麦亚洞窟初段入口",
        "route": { "from": "阶梯下端", "to": "麦亚洞窟初段入口",
          "steps": ["直走下层短道换区，进入洞窟。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }]
        }
      },
      { "kind": "stairs", "pts": [[84, 30], [82, 40], [80, 48]], "smooth": false, "label": "第一道斜坡（下）",
        "route": { "from": "入口附近第一处分支", "to": "HP恢复的葡萄",
          "steps": ["走第一道下坡到沙滩取箱，再从原坡返回。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[74, 29], [69, 39], [62, 45]], "smooth": false, "label": "第二道下坡",
        "route": { "from": "入口附近第二处分支", "to": "第二下坡底端",
          "steps": ["沿第二段坡下到另一支窄路。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }]
        }
      },
      { "kind": "minor", "pts": [[62, 45], [53, 48], [42, 54]], "smooth": false, "label": "低处小路尽头",
        "route": { "from": "第二下坡底端", "to": "SP恢复的李子",
          "steps": ["沿坡底窄路走到底取箱。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[20, 18], [26, 10], [30, 6]], "smooth": false, "label": "阶梯旁向上小路",
        "route": { "from": "洞口阶梯上端", "to": "混乱治疗药草",
          "steps": ["在下行阶梯旁走向上的小路，进岩壁凹处取箱。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[14, 12], [10, 22], [16, 32], [22, 36]], "smooth": false, "label": "绕过阶梯到沙滩",
        "route": { "from": "洞口前阶梯外侧", "to": "洞口对面的葡萄",
          "steps": ["绕过阶梯走到对面的沙滩，留意半埋在沙里的箱。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[62, 28], [54, 28], [47, 28]], "smooth": false, "label": "中段木桥",
        "route": { "from": "镇侧主路", "to": "洞口侧崖道",
          "steps": ["章节开放后沿主路步行过桥，到另一侧岩坡。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }]
        }
      },
      { "kind": "main", "pts": [[47, 28], [38, 24], [31, 23], [20, 18]], "smooth": false, "label": "洞口侧崖道",
        "route": { "from": "桥西端", "to": "洞口阶梯上端",
          "steps": ["过桥后沿弯路向西，在洞口阶梯旁分路。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 30], "to": "rippletide", "label": "往利布尔泰德", "lp": "l" },
      { "kind": "exit", "at": [4, 6], "to": "caves_of_maiya", "label": "麦亚洞窟入口", "lp": "r" },
      { "kind": "chest", "at": [80, 48], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [42, 54], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [30, 6], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [22, 36], "tr": [3], "lp": "r", "note": "洞窟入口对面，半埋在沙中。" },
      { "kind": "landmark", "at": [66, 28], "label": "告示牌（第1章前拦路）", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 麦亚洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "分区、海滨坡道和桥位对照资料，岸线轮廓为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [20, 18], "roads": [1, 6, 9], "note": "向下是洞口，向上支路可取宝箱。" }
    ]
  },
  "caves_of_maiya": {
    "theme": "cave",
    "size": [100, 70],
    "note": "外段换区后沿货物厅绕向存档点。入口对面、存档点的右下和进入最终区域前各有墙后岔道。沿码头短栈可取箱，另由存档点走北侧主路进米克与马克的区域。",
    "zones": [
      { "kind": "room", "rect": [76, 50, 24, 18], "label": "入口洞厅" },
      { "kind": "room", "rect": [44, 44, 30, 14], "label": "货物洞厅" },
      { "kind": "room", "rect": [26, 22, 22, 16], "label": "存档点" },
      { "kind": "room", "rect": [56, 0, 32, 14], "label": "Boss 房" },
      { "kind": "deck", "rect": [53, 56, 6, 10], "label": "小码头" },
      { "kind": "rock", "poly": [[78, 22], [92, 20], [96, 30], [90, 34], [80, 30]] },
      { "kind": "water", "poly": [[30, 70], [40, 65], [47, 63], [52, 60], [58, 60], [64, 64], [66, 70]], "label": "洞厅水面" }
    ],
    "paths": [
      { "kind": "main", "pts": [[96, 66], [86, 58], [72, 58], [60, 52], [48, 48], [40, 40], [36, 30]], "smooth": false, "label": "行商与存档点",
        "route": { "from": "外段换区口", "to": "行商与存档点",
          "steps": ["进洞沿路径通过货物堆和火盆附近，往西北走到行商旁的存档点。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }]
        }
      },
      { "kind": "main", "pts": [[36, 30], [46, 22], [58, 14], [68, 8], [70, 7]], "smooth": false, "label": "去最终区",
        "route": { "from": "存档点", "to": "米克与马克",
          "steps": ["循北向最终区域主路，到对峙处。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }]
        }
      },
      { "kind": "hidden", "pts": [[86, 58], [90, 48], [88, 38], [82, 34]], "smooth": false, "label": "入口对面隐藏小路（向左绕弯）",
        "route": { "from": "洞口内侧", "to": "1,000叶",
          "steps": ["找入口斜对侧的隐路，向左过弯到末端。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[72, 58], [74, 48], [72, 42]], "smooth": false, "label": "第一条向上小路（有火把）",
        "route": { "from": "货物大厅东段", "to": "第一支火把小路",
          "steps": ["从主路上第一条小径，沿火把到途中可见的宝箱。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[60, 52], [56, 58], [56, 63]], "smooth": false, "label": "火盆前的小码头",
        "route": { "from": "洞厅火盆前", "to": "小码头的宝箱",
          "steps": ["从石地转走前方的短栈桥，在桥末端取箱。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[36, 30], [46, 34], [54, 36], [58, 40]], "smooth": false, "label": "存档点右下隐藏小路",
        "route": { "from": "存档点", "to": "右下墙缝宝箱",
          "steps": ["向右下找到岩缝入口，沿暗道到尽头。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[36, 30], [24, 28], [18, 20], [22, 12], [32, 8], [42, 8]], "smooth": false, "label": "存档点左侧小路（最后一路向右）",
        "route": { "from": "存档点左侧", "to": "最终区域前的红箱",
          "steps": ["沿左路绕过后逐步向右，进最终区域前开箱。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[56, 63], [60, 62], [63, 61]], "smooth": false, "label": "小码头至火盆",
        "route": { "from": "栈桥尽头", "to": "火盆平台",
          "steps": ["沿短折路回到火盆旁；此处为洞厅辨认点。"],
          "sources": [{ "label": "Hrs-Game · 麦亚洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [96, 66], "to": "path_to_caves_of_maiya", "label": "洞口", "lp": "l" },
      { "kind": "chest_red", "at": [82, 34], "tr": [0], "label": "1,000叶", "lp": "t" },
      { "kind": "chest", "at": [72, 42], "tr": [1], "lp": "t" },
      { "kind": "chest", "at": [56, 63], "tr": [2], "lp": "l" },
      { "kind": "landmark", "at": [63, 61], "label": "火盆", "lp": "r" },
      { "kind": "chest", "at": [58, 40], "tr": [3], "lp": "b" },
      { "kind": "chest_red", "at": [42, 8], "tr": [4], "lp": "b" },
      { "kind": "save", "at": [36, 30], "label": "存档点", "lp": "l" },
      { "kind": "peddler", "at": [42, 31], "label": "行商", "npc": [0], "lp": "t" },
      { "kind": "boss", "at": [70, 7], "label": "米克与马克", "lp": "b" },
      { "kind": "danger", "at": [60, 49], "label": "沉睡的海盗", "lp": "r", "note": "第1章剧情中海盗喝了掺睡眠草的酒，开局沉睡3回合。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 麦亚洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0801.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "内段以前后顺序和逐箱记录定位，洞厅岸线为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [36, 30], "roads": [0, 1, 5, 6], "note": "存档点附近分主路和两条取箱路线。" }
    ]
  },
  "north_rippletide_coast": {
    "theme": "field",
    "size": [100, 70],
    "note": "主路连接东阿特拉斯达姆平原与东利布尔泰德海道。存档点正南的小斜坡下到沙滩取葡萄；下层沙滩折返处有复活的橄榄，沿同一沙滩向北绕到岩石背后可进入波隐岩窟。岔路 A 是攻略导航参照，非实体路牌。",
    "zones": [
      { "kind": "sand", "poly": [[30, 56], [38, 48], [56, 50], [76, 54], [90, 58], [100, 60], [100, 70], [60, 70], [40, 64]], "label": "沙滩" },
      { "kind": "grass", "rect": [44, 6, 18, 16], "label": "草地" },
      { "kind": "rock", "poly": [[64, 18], [76, 14], [88, 18], [86, 28], [72, 30], [62, 26]], "label": "小山丘" },
      { "kind": "cliff", "poly": [[78, 0], [100, 0], [100, 12], [92, 8], [84, 6]] },
      { "kind": "water", "poly": [[0, 0], [25, 0], [29, 13], [35, 29], [33, 44], [35, 56], [41, 62], [55, 65], [64, 66], [74, 67], [86, 64], [100, 69], [100, 70], [0, 70]], "label": "沙滩外水域" }
    ],
    "paths": [
      { "kind": "main", "pts": [[40, 2], [40, 12], [44, 24], [52, 34], [62, 40], [74, 46], [86, 50], [97, 64]], "smooth": false, "label": "平原至东海道主路",
        "route": { "from": "东阿特拉斯达姆平原", "to": "东利布尔泰德海道",
          "steps": ["从北出口往下经存档点，在右侧分岔继续走主路直到南部换区口。"],
          "sources": [{ "label": "Hrs-Game · 北利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }]
        }
      },
      { "kind": "stairs", "pts": [[52, 34], [48, 44], [46, 54]], "smooth": false, "label": "存档点下坡取葡萄",
        "route": { "from": "存档点", "to": "低处沙滩葡萄箱",
          "steps": ["由存档点南侧的小坡下到沙滩，坡脚取HP恢复的葡萄。"],
          "sources": [{ "label": "Hrs-Game · 北利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[46, 54], [60, 58], [76, 60], [88, 58], [86, 50]], "smooth": false, "label": "沙滩折返取橄榄",
        "route": { "from": "沙滩坡脚", "to": "低路回接处",
          "steps": ["沿沙滩向东，在折返角取复活的橄榄，再沿弯处接回主路。"],
          "sources": [{ "label": "Hrs-Game · 北利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[86, 50], [94, 42], [94, 30]], "smooth": false, "label": "下层沙滩绕岩石",
        "route": { "from": "岔路A", "to": "岩石背面",
          "steps": ["靠下层沙滩绕过岩石，走到背面的隐路起点。"],
          "sources": [{ "label": "Hrs-Game · 北利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }]
        }
      },
      { "kind": "hidden", "pts": [[94, 30], [97, 18], [88, 10], [86, 2]], "smooth": false, "label": "岩壁背面隐藏入口",
        "route": { "from": "岩石背面", "to": "波隐岩窟入口",
          "steps": ["从小丘北侧沿岩壁向内绕，穿过岩石遮住的洞口。"],
          "sources": [{ "label": "Hrs-Game · 北利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }]
        }
      },
      { "kind": "minor", "pts": [[40, 12], [45, 8]], "smooth": false, "label": "平原出口旁宝箱",
        "route": { "from": "北侧平原出入口", "to": "路边红箱",
          "steps": ["从换区口沿主路一小段，走到靠路的坚果红箱。"],
          "sources": [{ "label": "Hrs-Game · 北利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [40, 2], "to": "flatlands/east_atlasdam_flats", "label": "往东阿特拉斯达姆平原", "lp": "l" },
      { "kind": "exit", "at": [86, 2], "to": "undertow_cove", "label": "波隐岩窟入口（隐蔽）", "lp": "l", "dir": "东北" },
      { "kind": "exit", "at": [97, 64], "to": "east_rippletide_coast", "label": "往东利布尔泰德海道", "lp": "l" },
      { "kind": "chest_red", "at": [45, 8], "tr": [0], "lp": "r" },
      { "kind": "save", "at": [52, 34], "label": "存档点", "lp": "l" },
      { "kind": "chest", "at": [46, 54], "tr": [1], "lp": "b" },
      { "kind": "chest", "at": [88, 58], "tr": [2], "lp": "t" },
      { "kind": "landmark", "at": [64, 44], "label": "插旗的斜坡", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 北利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "junctions": [
      { "label": "A", "at": [86, 50], "roads": [0, 2, 3], "note": "海滩小路与主路相接处；向北绕岩石走隐藏入口，另一侧通沙滩折返宝箱。" }
    ],
    "reviewNote": "主路、沙滩低路与背面洞口对照北海道示意；岸线按低路外沿处理。道路和图点坐标为相对示意。"
  },
  "undertow_cove": {
    "theme": "cave",
    "size": [100, 70],
    "note": "洞口在北侧。进门后向左沿上方岩台找发光斜坡与正义破坏者暗径；从右入洞到中央存档点，向左下取SP全体恢复的李子，向右下走大回环到20,000叶空地。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[59, 3], [59, 11], [53, 16]], "smooth": false, "label": "北口入洞",
        "route": { "from": "北利布尔泰德海道", "to": "岩窟入口分岔",
          "steps": ["由北口沿短岩道进洞，到可以向左或绕右的分岔。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }]
        }
      },
      { "kind": "stairs", "pts": [[53, 16], [43, 17], [35, 21]], "smooth": false, "label": "入口左路阶梯",
        "route": { "from": "入口西支", "to": "第一道下行阶梯",
          "steps": ["进洞选左路，沿第一处可见的阶梯向下。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }]
        }
      },
      { "kind": "minor", "pts": [[35, 21], [25, 24], [18, 31], [14, 40]], "smooth": false, "label": "沿左路找墙边岔口",
        "route": { "from": "第一阶梯下", "to": "左墙岔口",
          "steps": ["继续沿左行通路，直到靠墙的岔口。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }]
        }
      },
      { "kind": "hidden", "pts": [[35, 21], [37, 27], [42, 32]], "smooth": false, "label": "火盆左侧石拱下",
        "route": { "from": "第一阶梯底火盆", "to": "HP全体恢复的葡萄",
          "steps": ["在火盆旁找左侧石拱下的隐藏斜坡，到红箱。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[14, 40], [9, 44], [7, 51]], "smooth": false, "label": "左墙向下红箱",
        "route": { "from": "左墙岔口", "to": "HP/SP恢复的果酱",
          "steps": ["碰到左墙后向下走到底，开红箱。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[14, 40], [16, 30], [19, 21], [23, 16], [26, 12]], "smooth": false, "label": "发光斜坡",
        "route": { "from": "左墙岔口", "to": "发光斜坡顶部",
          "steps": ["走北边发亮的斜坡上升，注意右侧岩缝。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }]
        }
      },
      { "kind": "hidden", "pts": [[26, 12], [36, 10], [45, 10]], "smooth": false, "label": "斜坡右侧的正义破坏者",
        "route": { "from": "发光斜坡顶部", "to": "正义破坏者",
          "steps": ["从右手岩缝进隐藏通道，打开紫箱。"],
          "caution": "需带泰里翁。",
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[53, 16], [62, 18], [69, 23], [72, 27]], "smooth": false, "label": "入口右侧绕岩台",
        "route": { "from": "入口分岔", "to": "右侧岩石外缘",
          "steps": ["进洞走右路，往岩台背面绕一圈。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }]
        }
      },
      { "kind": "stairs", "pts": [[72, 27], [73, 35], [70, 38]], "smooth": false, "label": "过阶梯后下坡",
        "route": { "from": "右侧岩石外缘", "to": "SP恢复的李子（大）",
          "steps": ["过楼梯后接着走下坡，到右端岩边的普通箱。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[72, 27], [65, 27], [61, 36], [67, 44], [69, 49], [61, 51], [52, 49], [48, 47]], "smooth": false, "label": "右侧绕到存档点",
        "route": { "from": "右侧折返路", "to": "中央存档点",
          "steps": ["沿右侧回弯回到中部，跟主路下行到存档点。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 47], [46, 53], [35, 57], [29, 56]], "smooth": false, "label": "存档点下方左岔",
        "route": { "from": "中央存档点", "to": "SP全体恢复的李子",
          "steps": ["从存档点先向下，再向左走到红箱。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[48, 47], [42, 42], [34, 41], [27, 38]], "smooth": false, "label": "存档点往左",
        "route": { "from": "中央存档点", "to": "左侧分岔",
          "steps": ["先向左走到几条岩道交会的位置。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }]
        }
      },
      { "kind": "minor", "pts": [[27, 38], [34, 36], [43, 39], [46, 37]], "smooth": false, "label": "右绕去橄榄",
        "route": { "from": "左侧分岔", "to": "复活的橄榄（大）",
          "steps": ["从左侧分岔右转后绕行，在小路尽头拾取。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[27, 38], [20, 42], [18, 48], [21, 52]], "smooth": false, "label": "学者所在支路",
        "route": { "from": "左侧分岔", "to": "学者保罗",
          "steps": ["循朝西南方向的岩洞支路，走到学者所在位置。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }]
        }
      },
      { "kind": "stairs", "pts": [[48, 47], [48, 54], [50, 59], [59, 60]], "smooth": false, "label": "下行至右侧大弯",
        "route": { "from": "中央存档点", "to": "右下阶梯",
          "steps": ["从存档点朝下走，分岔处走右侧大弯。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }]
        }
      },
      { "kind": "minor", "pts": [[59, 60], [70, 65], [83, 64], [89, 57], [87, 50], [87, 43]], "smooth": false, "label": "最深处右侧空地",
        "route": { "from": "右下阶梯", "to": "最深处空地",
          "steps": ["沿右下通道到底，在空地开20,000叶红箱；相关章节可与凡妮莎交互。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[35, 21], [37, 20]], "smooth": false, "label": "火盆附近",
        "route": { "from": "左线岩台上端", "to": "火盆辨认点",
          "steps": ["从阶梯下的接点向火盆附近查看，找左侧拱形石缝。"],
          "sources": [{ "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [59, 3], "to": "north_rippletide_coast", "label": "洞口", "lp": "r", "dir": "西南" },
      { "kind": "chest_purple", "at": [45, 10], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [70, 38], "tr": [1], "lp": "r" },
      { "kind": "chest_red", "at": [7, 51], "tr": [2], "label": "HP/SP恢复的果酱", "lp": "r" },
      { "kind": "chest_red", "at": [42, 32], "tr": [3], "label": "HP全体恢复的葡萄", "lp": "r" },
      { "kind": "landmark", "at": [37, 20], "label": "火盆", "lp": "r" },
      { "kind": "chest_red", "at": [29, 56], "tr": [4], "lp": "b" },
      { "kind": "chest", "at": [46, 37], "tr": [5], "lp": "r" },
      { "kind": "chest_red", "at": [87, 43], "tr": [6], "label": "20,000叶", "lp": "b" },
      { "kind": "save", "at": [48, 47], "label": "存档点", "lp": "t" },
      { "kind": "npc", "at": [92, 48], "label": "凡妮莎", "npc": [0], "lp": "t", "note": "亚芬第4章后住在最深处。" },
      { "kind": "npc", "at": [21, 52], "label": "学者保罗", "npc": [1], "lp": "b", "note": "支线「玛莉公主，在那之后」期间出现在西南侧，位置为示意。" },
      { "kind": "danger", "at": [52, 54], "label": "危险度45强敌", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 波隐岩窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0808.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "方位按俯视资料图，左转和右转以玩家进入时的走法标注。旧图东北角水面缺少可确认范围，洞内低处按岩地画。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [48, 47], "roads": [9, 10, 11, 14], "note": "中央存档点可沿下行分岔取左右两箱，也可向左绕岩洞。" }
    ]
  },
  "east_rippletide_coast": {
    "theme": "field",
    "size": [100, 70],
    "note": "西北角同时连着利布尔泰德镇口与北利布尔泰德海道，主路向东南经存档点过桥，再南下到北鹅卵石村山道。存档点南侧阶梯下到沙滩（桥左），桥右长石坡也通沙滩；主路靠近南口右拐时向左可绕到斜坡另一侧。",
    "zones": [
      { "kind": "sand", "poly": [[0, 46], [30, 42], [44, 46], [48, 44], [38, 52], [30, 54], [0, 58]], "label": "沙滩" },
      { "kind": "sand", "poly": [[58, 46], [66, 48], [68, 58], [58, 58], [54, 52]] },
      { "kind": "cliff", "poly": [[72, 0], [100, 0], [100, 40], [90, 36], [84, 28], [76, 20], [70, 10]] },
      { "kind": "rock", "poly": [[82, 48], [92, 46], [96, 54], [86, 56]], "label": "斜坡" },
      { "kind": "water", "poly": [[5, 0], [11, 0], [12, 12], [11, 18], [12, 23], [14, 27], [13, 34], [8, 35], [5, 30], [7, 22], [7, 15]], "label": "镇口长桥下" },
      { "kind": "water", "poly": [[52, 0], [60, 0], [61, 21], [58, 25], [58, 30], [58, 36], [58, 39], [53, 46], [50, 52], [45, 54], [39, 55], [42, 50], [48, 46], [51, 38], [54, 33], [52, 27]], "label": "第二座桥下" },
      { "kind": "water", "poly": [[0, 59], [27, 57], [44, 54], [50, 52], [56, 58], [50, 70], [0, 70]], "label": "沙滩外缘" }
    ],
    "paths": [
      { "kind": "bridge", "pts": [[2, 26], [10, 22], [18, 18]], "smooth": false, "label": "镇口桥至北侧汇合处",
        "route": { "from": "利布尔泰德镇口", "to": "北侧汇合处",
          "steps": ["从镇口步行过长桥，接到北海道下来的陆路。"],
          "sources": [{ "label": "Hrs-Game · 东利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }]
        }
      },
      { "kind": "main", "pts": [[14, 2], [18, 18]], "smooth": false, "label": "北海道至汇合处",
        "route": { "from": "北利布尔泰德海道", "to": "镇口桥的汇合处",
          "steps": ["从北海道出口走到草坡岔口，向镇口或主路分流。"],
          "sources": [{ "label": "Hrs-Game · 东利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }]
        }
      },
      { "kind": "main", "pts": [[18, 18], [30, 24], [42, 28], [50, 32]], "smooth": false, "label": "汇合处至存档点桥头",
        "route": { "from": "汇合处", "to": "存档点与桥西端",
          "steps": ["沿主路向东南到存档点，再沿右侧草坡去第二座桥。"],
          "sources": [{ "label": "Hrs-Game · 东利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }]
        }
      },
      { "kind": "bridge", "pts": [[50, 32], [62, 32]], "smooth": false, "label": "跨桥主路",
        "route": { "from": "存档点附近桥西端", "to": "桥东端",
          "steps": ["步行过桥，东侧可选南行主路或下到沙滩的长坡。"],
          "sources": [{ "label": "Hrs-Game · 东利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }]
        }
      },
      { "kind": "main", "pts": [[62, 32], [74, 40], [80, 50], [72, 58], [64, 68]], "smooth": false, "label": "桥东至南侧山道出口",
        "route": { "from": "桥东端", "to": "北鹅卵石村山道",
          "steps": ["循桥东坡道继续向东南，在南端回弯后出海道。"],
          "sources": [{ "label": "Hrs-Game · 东利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }]
        }
      },
      { "kind": "stairs", "pts": [[42, 28], [42, 38], [44, 45]], "smooth": false, "label": "桥左下阶梯取坚果",
        "route": { "from": "西侧存档点", "to": "桥左沙滩的坚果",
          "steps": ["沿存档点正南阶梯下到桥左低处，取红箱。"],
          "sources": [{ "label": "Hrs-Game · 东利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[62, 32], [66, 42], [62, 52]], "smooth": false, "label": "桥右长石坡取李子",
        "route": { "from": "桥东端", "to": "桥右沙滩的SP恢复的李子",
          "steps": ["不走南下主路，沿桥右的长石坡下行到沙地。"],
          "sources": [{ "label": "Hrs-Game · 东利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[80, 50], [88, 58], [90, 62]], "smooth": false, "label": "南口斜坡反向小路",
        "route": { "from": "南口上方回弯", "to": "斜坡另一侧的风之精灵石",
          "steps": ["主路向右转下时，走另一侧小径绕坡取箱。"],
          "sources": [{ "label": "Hrs-Game · 东利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[30, 24], [28, 27]], "smooth": false, "label": "镇口附近青年支路",
        "route": { "from": "镇口侧主路", "to": "旅行青年克里斯",
          "steps": ["在入口的草坡附近找克里斯。"],
          "sources": [{ "label": "Hrs-Game · 东利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 26], "to": "rippletide", "label": "往利布尔泰德", "lp": "r", "dir": "西北" },
      { "kind": "exit", "at": [14, 2], "to": "north_rippletide_coast", "label": "往北利布尔泰德海道", "lp": "r", "dir": "西北" },
      { "kind": "exit", "at": [64, 68], "to": "highlands/north_cobbleston_gap", "label": "往北鹅卵石村山道", "lp": "r" },
      { "kind": "save", "at": [42, 28], "label": "存档点", "lp": "t" },
      { "kind": "chest_red", "at": [44, 45], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [62, 52], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [90, 62], "tr": [2], "lp": "l" },
      { "kind": "npc", "at": [28, 27], "label": "旅行青年克里斯", "npc": [0], "lp": "b", "note": "仅以特蕾莎为开局主角时出现。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 东利布尔泰德海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0802.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "junctions": [
      { "label": "A", "at": [18, 18], "roads": [0, 1, 2], "note": "镇口与北海道道路汇合；沿东南主路去存档点和桥。" },
      { "label": "C", "at": [62, 32], "roads": [3, 4, 6], "note": "桥东侧分岔：主路向南去山道，长石坡下到桥右沙滩。" }
    ],
    "reviewNote": "两座桥、两条下层沙滩路线和南口反向坡对照海道图，桥下水面按陆路分界处理。道路和图点坐标为相对示意。"
  }
});

OT2.addDetail("coastlands", {
  "moonstruck_coast": {
    "theme": "field",
    "size": [100, 70],
    "note": "南口接北斯托冈德山道；走过沿海回弯后，在告示牌附近分向祠堂海岸和沙滩。继续北上经过存档点，再向北换区到西葛鲁德修亚海道。",
    "zones": [
      { "kind": "sand", "rect": [9, 36, 21, 9], "label": "祠堂前沙滩" },
      { "kind": "water", "poly": [[0, 0], [16, 0], [15, 8], [10, 12], [11, 18], [7, 22], [8, 31], [3, 40], [4, 48], [0, 55]], "label": "西侧沿岸" },
      { "kind": "water", "poly": [[67, 66], [71, 58], [77, 53], [83, 48], [93, 48], [100, 42], [100, 70], [65, 70]], "label": "东南海面" }
    ],
    "paths": [
      { "kind": "main", "pts": [[35, 67], [48, 64], [58, 65], [67, 60], [63, 54], [59, 51], [57, 42], [50, 36], [44, 32], [51, 28], [62, 26], [68, 21], [74, 14], [73, 5]], "smooth": false, "label": "山道至北侧换区",
        "route": { "from": "北斯托冈德山道", "to": "西葛鲁德修亚海道",
          "steps": ["由南口向西北绕过草坡折回，再往北经过沿海道主岔、存档点与换区口。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 64], [43, 58], [35, 59]], "smooth": false, "label": "入口草坡葡萄箱",
        "route": { "from": "北斯托冈德山道入口内侧", "to": "高草中的HP恢复的葡萄（大）",
          "steps": ["从山道入口进入后向左看高草间，打开半遮住的普通箱。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[57, 42], [66, 42], [76, 40], [80, 42]], "smooth": false, "label": "告示牌东侧沙滩",
        "route": { "from": "告示牌岔口", "to": "沙滩放了铜块的麻袋",
          "steps": ["沿岔口向东南下到沙滩，查看半埋在沙中的红箱。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[44, 32], [31, 34], [22, 36], [13, 31], [12, 25]], "smooth": false, "label": "祠堂方向海岸路",
        "route": { "from": "沿海主岔", "to": "绅商伯的祠堂",
          "steps": ["沿西向岸路到石拱，靠海岩间进入祠堂。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "minor", "pts": [[13, 31], [13, 37], [11, 40]], "smooth": false, "label": "祠堂南侧水线",
        "route": { "from": "祠堂入口下方", "to": "岩后的SP恢复的李子",
          "steps": ["沿石拱南侧下到近岸沙地，在岩石后、靠水线处取箱。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[62, 26], [65, 30], [70, 30]], "smooth": false, "label": "存档点旁的石坡",
        "route": { "from": "海道存档点", "to": "石坡紫箱",
          "steps": ["从存档点往旁边石坡绕上去，开沉默耐性石紫箱。"],
          "caution": "需带泰里翁。",
          "sources": [{ "label": "Hrs-Game · 月隐海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[57, 42], [56, 39]], "smooth": false, "label": "海道告示牌",
        "route": { "from": "中部路口", "to": "告示牌",
          "steps": ["沿主路北缘至告示牌，辨认去祠堂与沙滩的方向。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "minor", "pts": [[67, 60], [70, 61]], "smooth": false, "label": "旅行青年克里斯",
        "route": { "from": "山道入口回弯", "to": "旅行青年克里斯",
          "steps": ["沿近南口的草边找到旅行青年；与旅行支线有关。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [35, 67], "to": "highlands/north_stonegard_pass", "label": "往北斯托冈德山道", "lp": "r" },
      { "kind": "exit", "at": [12, 25], "to": "shrine_of_the_trader", "label": "绅商伯的祠堂", "lp": "r" },
      { "kind": "exit", "at": [73, 5], "to": "west_goldshore_coast", "label": "往西葛鲁德修亚海道", "lp": "l" },
      { "kind": "chest", "at": [35, 59], "tr": [0], "lp": "t" },
      { "kind": "chest_red", "at": [80, 42], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [11, 40], "tr": [2], "lp": "r" },
      { "kind": "chest_purple", "at": [70, 30], "tr": [3], "lp": "l" },
      { "kind": "save", "at": [62, 26], "label": "存档点", "lp": "r" },
      { "kind": "landmark", "at": [56, 39], "label": "告示牌", "lp": "t" },
      { "kind": "npc", "at": [70, 61], "label": "克里斯", "npc": [0], "lp": "b", "note": "完成「寻找父亲的旅行者（1）」后出现在山道入口附近，位置为示意。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 月隐海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "用南部短路、北侧换区及沿岸宝箱校对方位；水域轮廓为沿岸示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [44, 32], "roads": [0, 3], "note": "往西沿海岸去绅商伯祠堂，北上经过存档点去西葛鲁德修亚海道。" }
    ]
  },
  "shrine_of_the_trader": {
    "theme": "shrine",
    "size": [100, 70],
    "note": "由月隐海道走海岸岩石后的入口，穿过石拱进入祠堂，前往比非尔根祭坛调查解锁商人。",
    "zones": [
      { "kind": "rock", "poly": [[72, 18], [100, 16], [100, 32], [86, 34], [74, 30]], "label": "海岸乱石" },
      { "kind": "rock", "poly": [[70, 50], [100, 44], [100, 54], [80, 54]] },
      { "kind": "room", "rect": [26, 26, 48, 22], "label": "石廊" },
      { "kind": "room", "rect": [2, 22, 22, 28], "label": "祭坛" }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 40], [90, 40], [80, 40]], "smooth": false, "label": "石拱入口",
        "route": { "from": "月隐海道", "to": "祠堂石拱",
          "steps": ["从海岸岩石间进祠堂，经过入口石拱。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "main", "pts": [[80, 40], [72, 36], [58, 40], [44, 34], [30, 36]], "smooth": false, "label": "殿内祭坛前",
        "route": { "from": "入口石拱", "to": "殿内祭坛前",
          "steps": ["沿祠堂内主通道往深处走，走到祭坛前的平台。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "stairs", "pts": [[30, 36], [16, 36]], "smooth": false, "label": "通往祭坛的石阶",
        "route": { "from": "祭坛前平台", "to": "祭坛石阶上端",
          "steps": ["沿石阶接近比非尔根祭坛。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "minor", "pts": [[72, 36], [70, 28]], "smooth": false, "label": "小岔（死路）",
        "route": { "from": "石廊外侧", "to": "北侧短路",
          "steps": ["石廊外围的短岔，通到墙侧后原路返回。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "minor", "pts": [[58, 40], [60, 46]], "smooth": false, "label": "小岔（死路）",
        "route": { "from": "石廊内侧", "to": "南侧短路",
          "steps": ["主通道旁向下走一小段，沿原路回主廊。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "minor", "pts": [[16, 36], [12, 36]], "smooth": false, "label": "比非尔根祭坛",
        "route": { "from": "石阶上端", "to": "比非尔根祭坛",
          "steps": ["走到祭坛并调查，解锁商人副职业。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "minor", "pts": [[90, 40], [90, 48]], "smooth": false, "label": "海岸岩台",
        "route": { "from": "外部入口", "to": "海岸岩台",
          "steps": ["入口附近可辨认的岩台，返回主通道由石拱入内。"],
          "sources": [{ "label": "Hrs-Game · 月隐海道祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 40], "to": "moonstruck_coast", "label": "往月隐海道", "lp": "l" },
      { "kind": "gate", "at": [80, 40], "label": "石拱门", "lp": "t" },
      { "kind": "stairs", "at": [30, 36], "label": "石阶", "lp": "t" },
      { "kind": "shrine", "at": [12, 36], "label": "比非尔根祭坛", "lp": "b", "note": "调查祭坛获得比非尔根的祝福，解锁副职业「商人」，无需战斗。" },
      { "kind": "landmark", "at": [70, 27], "label": "死路", "lp": "t" },
      { "kind": "landmark", "at": [60, 47], "label": "死路", "lp": "b" },
      { "kind": "landmark", "at": [90, 48], "label": "海岸乱石间的入口", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 月隐海道祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "资料核实祠堂入口和祭坛用途，内部石廊、短岔和台阶的位置为示意。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "west_goldshore_coast": {
    "theme": "field",
    "size": [100, 70],
    "note": "出葛鲁德修亚先过桥，沿存档点附近的高路向北去西格兰波特海道。前往噬船海穴时从中央路口下坡，过第二段吊桥，再沿北岸经海兽猎人到洞口；南侧低路通月隐海道。",
    "zones": [
      { "kind": "sand", "poly": [[0, 40], [16, 44], [26, 56], [36, 64], [36, 70], [0, 70]], "label": "沙滩" },
      { "kind": "rock", "rect": [58, 46, 12, 8], "label": "岩台" },
      { "kind": "grass", "rect": [50, 6, 24, 18] },
      { "kind": "water", "poly": [[79, 26], [86, 25], [86, 31], [84, 50], [80, 62], [76, 69], [69, 70], [75, 60], [77, 51], [79, 40]], "label": "镇外海湾" },
      { "kind": "water", "poly": [[42, 0], [47, 0], [48, 21], [46, 32], [47, 43], [46, 55], [44, 63], [44, 70], [38, 70], [39, 62], [40, 53], [41, 40], [39, 29], [40, 19]], "label": "南桥水道" },
      { "kind": "water", "poly": [[49, 30], [57, 31], [66, 32], [73, 34], [78, 32], [79, 38], [74, 39], [64, 37], [53, 35], [49, 35]], "label": "中央潮沟" },
      { "kind": "water", "poly": [[0, 17], [14, 18], [19, 21], [16, 27], [11, 32], [4, 33], [0, 30]], "label": "搁浅船外海" }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 40], [88, 40]], "smooth": false, "label": "第一座吊桥东端",
        "route": { "from": "葛鲁德修亚西口", "to": "第一座吊桥东端",
          "steps": ["出镇沿岩坡走向左侧桥头。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "bridge", "pts": [[88, 40], [76, 40]], "smooth": false, "label": "出城第一座吊桥",
        "route": { "from": "第一座吊桥东端", "to": "第一座吊桥西端",
          "steps": ["沿桥面步行穿过海湾狭口，可从对岸再选北路或南坡。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "main", "pts": [[76, 40], [70, 43], [64, 40]], "smooth": false, "label": "中央分岔",
        "route": { "from": "第一座吊桥西端", "to": "海道中央岔口",
          "steps": ["上岸后向西，经过岩台与旅行者的分路。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "minor", "pts": [[76, 40], [72, 48], [64, 50]], "smooth": false, "label": "岩台",
        "route": { "from": "第一座吊桥西端", "to": "恐怖治疗药草",
          "steps": ["沿岩台侧枝下行，在熟门熟路的旅行者西侧取箱。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[64, 40], [64, 28]], "smooth": false, "label": "向北的吊桥",
        "route": { "from": "中央岔口", "to": "北路对岸",
          "steps": ["往北沿桥面通过，北端接去格兰波特的高路。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "main", "pts": [[64, 28], [76, 20], [88, 12], [96, 4]], "smooth": false, "label": "西格兰波特海道",
        "route": { "from": "北路桥头", "to": "西格兰波特海道",
          "steps": ["从北端上高路，继续往东北出图。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "stairs", "pts": [[88, 12], [90, 20]], "smooth": false, "label": "第一段下坡脚",
        "route": { "from": "东北出口边的高路", "to": "第一段下坡脚",
          "steps": ["从格兰波特方向出口前折到下面的短坡。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "stairs", "pts": [[90, 20], [93, 28]], "smooth": false, "label": "两段小斜坡",
        "route": { "from": "第一段下坡脚", "to": "雷之精灵石（大）",
          "steps": ["继续走第二段小斜坡，在海湾外沿的岩地开箱。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[64, 40], [58, 50], [50, 56]], "smooth": false, "label": "第二座吊桥东端",
        "route": { "from": "海道中央分岔", "to": "第二座吊桥东端",
          "steps": ["沿南侧坡下降，与去噬船海穴的低层吊桥相接。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "bridge", "pts": [[50, 56], [36, 56]], "smooth": false, "label": "第二座吊桥",
        "route": { "from": "第二座吊桥东端", "to": "第二座吊桥西端",
          "steps": ["步行跨过南侧水道，落到可通洞口的西岸。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "main", "pts": [[36, 56], [26, 48], [18, 40], [11, 38], [2, 36]], "smooth": false, "label": "西岸至噬船海穴",
        "route": { "from": "第二座吊桥西端", "to": "噬船海穴入口",
          "steps": ["上岸后沿左侧岩壁和北向小路，经过海兽猎人到洞口。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "minor", "pts": [[18, 40], [19, 45], [16, 50]], "smooth": false, "label": "洞口对面的沙地",
        "route": { "from": "海穴外岔路", "to": "对岸视角下的沙滩宝箱",
          "steps": ["从海穴入口绕回南侧日常通行的沙滩，取暗黑瓶。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[36, 56], [22, 60], [15, 61], [2, 62]], "smooth": false, "label": "南口去月隐海道",
        "route": { "from": "第二座吊桥西端", "to": "月隐海道",
          "steps": ["在低路岔口往西南，绕过海边岩石到南侧换区口。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "minor", "pts": [[15, 61], [16, 67]], "smooth": false, "label": "海滩BP恢复的石榴",
        "route": { "from": "月隐海道出口内侧", "to": "海滩BP恢复的石榴",
          "steps": ["从可疑男子附近沿岸往南，到沙滩取箱。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[11, 38], [10, 42]], "smooth": false, "label": "海兽猎人",
        "route": { "from": "海穴外回弯", "to": "海兽猎人",
          "steps": ["沿洞口外短下坡找到海兽猎人；接触后可了解海兽相关支线。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      },
      { "kind": "bridge", "pts": [[11, 38], [10, 30]], "smooth": false, "label": "栈桥",
        "route": { "from": "海穴外岸侧", "to": "搁浅的海盗船",
          "steps": ["沿岸边的短栈走近搁浅船，只走栈桥能到达的位置。"],
          "sources": [{ "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 40], "to": "goldshore", "label": "往葛鲁德修亚", "lp": "l" },
      { "kind": "exit", "at": [2, 36], "to": "captains_bane", "label": "噬船海穴入口", "lp": "r" },
      { "kind": "exit", "at": [2, 62], "to": "moonstruck_coast", "label": "往月隐海道", "lp": "r", "dir": "西南" },
      { "kind": "exit", "at": [96, 4], "to": "west_grandport_coast", "label": "往西格兰波特海道", "lp": "l" },
      { "kind": "chest", "at": [16, 67], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [64, 50], "tr": [1], "lp": "b" },
      { "kind": "chest", "at": [93, 28], "tr": [2], "lp": "l" },
      { "kind": "chest", "at": [16, 50], "tr": [3], "lp": "r" },
      { "kind": "npc", "at": [70, 43], "label": "熟门熟路的旅行者", "npc": [0], "lp": "t" },
      { "kind": "npc", "at": [10, 42], "label": "海兽猎人", "npc": [1], "lp": "b" },
      { "kind": "ship", "at": [10, 30], "label": "搁浅的海盗船", "lp": "t" },
      { "kind": "npc", "at": [14, 58], "label": "可疑男子", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 西葛鲁德修亚海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0803.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "以海穴、城门、北口和南口对照海道总图；水面桥段与干燥坡脚分开绘制，岸线为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [64, 40], "roads": [2, 4, 8], "note": "北桥去西格兰波特，南坡去海穴与月隐海道。" },
      { "label": "B", "at": [36, 56], "roads": [9, 10, 12], "note": "桥西端，向北接海穴，向西南走月隐海道。" }
    ]
  },
  "captains_bane": {
    "theme": "cave",
    "size": [100, 70],
    "note": "从南侧洞口入内，沿回弯从东半绕到西侧。第二、三、五、七支火把分别用于找低路及暗径，最终存档点南侧有刺矛紫箱。海兽在西北空地触发。",
    "zones": [
      { "kind": "water", "poly": [[0, 0], [9, 0], [7, 11], [5, 13], [2, 20], [0, 19]], "label": "西北侧海水" }
    ],
    "paths": [
      { "kind": "main", "pts": [[52, 67], [52, 60], [58, 55], [68, 53], [72, 48], [67, 44], [53, 44], [44, 43], [45, 36], [48, 30], [58, 26], [69, 26], [73, 30], [67, 33], [54, 32], [46, 32], [35, 27], [34, 23], [32, 32], [31, 41], [26, 48], [19, 48], [16, 43], [19, 34], [16, 27], [14, 20]], "smooth": false, "label": "洞厅回弯主路",
        "route": { "from": "西葛鲁德修亚海道", "to": "西北海兽空地",
          "steps": ["从南口经入口存档点，先绕东半环路再往西上行，过最终存档点到海兽空地。"],
          "caution": "需先取得海兽之蛋才触发。",
          "sources": [{ "label": "Hrs-Game · 噬船海穴", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0813.html" }]
        }
      },
      { "kind": "minor", "pts": [[72, 48], [80, 49], [86, 47]], "smooth": false, "label": "第二支火把东侧",
        "route": { "from": "第二支火把", "to": "东侧交岔",
          "steps": ["过第二支火把后向右进入同一组上下分岔。"],
          "sources": [{ "label": "Hrs-Game · 噬船海穴", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0813.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 47], [87, 40], [84, 37]], "smooth": false, "label": "北枝HP全体恢复的葡萄",
        "route": { "from": "东侧交岔", "to": "HP全体恢复的葡萄",
          "steps": ["走较靠北的一支，到岩壁旁的红箱。"],
          "sources": [{ "label": "Hrs-Game · 噬船海穴", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0813.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[86, 47], [88, 52], [94, 53]], "smooth": false, "label": "南枝复活的橄榄",
        "route": { "from": "东侧交岔", "to": "复活的橄榄（大）",
          "steps": ["往下沿洞路走到东端的普通箱。"],
          "sources": [{ "label": "Hrs-Game · 噬船海穴", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0813.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[44, 43], [40, 46], [37, 52]], "smooth": false, "label": "第三支火把西南暗径",
        "route": { "from": "第三支火把", "to": "BP恢复的石榴（特大）",
          "steps": ["从西南侧穿过石壁隐藏通路，沿下方斜坡到底取箱。"],
          "sources": [{ "label": "Hrs-Game · 噬船海穴", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0813.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[69, 26], [74, 21], [83, 19]], "smooth": false, "label": "第五支火把后右墙暗路",
        "route": { "from": "第五支火把", "to": "HP/SP恢复的果酱",
          "steps": ["过火把后进右侧岩壁隐路，箱在雾气中的右上端。"],
          "sources": [{ "label": "Hrs-Game · 噬船海穴", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0813.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[34, 23], [37, 18], [43, 16]], "smooth": false, "label": "第七支火把旁上坡",
        "route": { "from": "第七支火把", "to": "上层暗路入口",
          "steps": ["过火把后沿坡走高，查看右上侧岩缝。"],
          "sources": [{ "label": "Hrs-Game · 噬船海穴", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0813.html" }]
        }
      },
      { "kind": "hidden", "pts": [[43, 16], [49, 17], [55, 16]], "smooth": false, "label": "上坡右侧沉默耐性石",
        "route": { "from": "上层暗路入口", "to": "沉默耐性石",
          "steps": ["经过上坡右侧的岩缝，沿上层走到红箱。"],
          "sources": [{ "label": "Hrs-Game · 噬船海穴", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0813.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[19, 48], [15, 52], [12, 57], [11, 63]], "smooth": false, "label": "末存档点南侧刺矛",
        "route": { "from": "最终存档点", "to": "刺矛",
          "steps": ["从存档点往南走死路，尽头紫箱需带泰里翁。"],
          "sources": [{ "label": "Hrs-Game · 噬船海穴", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0813.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [52, 67], "to": "west_goldshore_coast", "label": "洞口", "lp": "l" },
      { "kind": "landmark", "at": [72, 48], "label": "火把②", "lp": "b" },
      { "kind": "chest", "at": [94, 53], "tr": [0], "lp": "r" },
      { "kind": "chest_red", "at": [84, 37], "tr": [1], "lp": "r" },
      { "kind": "landmark", "at": [44, 43], "label": "火把③", "lp": "t" },
      { "kind": "chest", "at": [37, 52], "tr": [2], "lp": "r" },
      { "kind": "landmark", "at": [69, 26], "label": "火把⑤", "lp": "l" },
      { "kind": "chest_red", "at": [83, 19], "tr": [3], "lp": "r" },
      { "kind": "landmark", "at": [34, 23], "label": "火把⑦", "lp": "l" },
      { "kind": "chest_red", "at": [55, 16], "tr": [4], "lp": "r" },
      { "kind": "save", "at": [19, 48], "label": "最后存档点", "lp": "t" },
      { "kind": "chest_purple", "at": [11, 63], "tr": [5], "lp": "r" },
      { "kind": "boss", "at": [14, 20], "label": "海兽（需海兽之蛋）", "lp": "r" },
      { "kind": "save", "at": [52, 60], "label": "入口存档点", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 噬船海穴", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0813.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "已对照洞窟图和逐箱记录。西北侧近海范围、洞内陆路和图点的位置均为相对示意。",
    "junctions": [
      { "label": "A", "at": [86, 47], "roads": [1, 2, 3], "note": "分向北侧红箱和南侧普通箱。" }
    ]
  },
  "goldshore": {
    "theme": "town",
    "size": [100, 70],
    "note": "西海道从城镇西端接主街，北侧石桥去贵族街，东侧木桥通青碧洞窟；南侧分去海边洞窟与金色沙滩。进酒馆、酒馆左侧树后及艾琳家分别有箱。",
    "zones": [
      { "kind": "sand", "poly": [[0, 50], [30, 52], [60, 54], [100, 56], [100, 62], [40, 64], [30, 70], [0, 70]], "label": "金色沙滩" },
      { "kind": "building", "rect": [12, 20, 12, 8], "label": "旅店" },
      { "kind": "building", "rect": [34, 20, 12, 9], "label": "酒馆" },
      { "kind": "garden", "rect": [27, 19, 5, 6] },
      { "kind": "building", "rect": [56, 22, 10, 8], "label": "道具店" },
      { "kind": "house", "rect": [68, 22, 10, 8], "label": "艾琳家" },
      { "kind": "house", "rect": [36, 38, 10, 7] },
      { "kind": "house", "rect": [56, 38, 10, 7] },
      { "kind": "house", "rect": [8, 38, 10, 7] },
      { "kind": "plaza", "circle": [50, 34, 5] },
      { "kind": "deck", "rect": [64, 58, 6, 10], "label": "栈桥" },
      { "kind": "water", "poly": [[0, 4], [31, 7], [48, 7], [62, 8], [83, 4], [100, 7], [100, 17], [74, 18], [66, 16], [59, 16], [48, 17], [31, 17], [0, 13]], "label": "北侧水道" },
      { "kind": "water", "poly": [[81, 17], [89, 17], [89, 31], [89, 44], [91, 55], [94, 61], [85, 62], [84, 52], [82, 46], [82, 36]], "label": "木桥下水道" },
      { "kind": "water", "poly": [[0, 69], [24, 70], [42, 65], [66, 64], [84, 62], [100, 61], [100, 70]], "label": "沙滩外海" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 30], [16, 32], [30, 34], [50, 34], [62, 34], [70, 34], [78, 40]], "smooth": false, "label": "东部木桥西端",
        "route": { "from": "西葛鲁德修亚海道", "to": "东部木桥西端",
          "steps": ["进镇后沿主街向东，过旅店、贵族街分岔和道具店。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "bridge", "pts": [[78, 40], [92, 46]], "smooth": false, "label": "东侧木桥",
        "route": { "from": "木桥西端", "to": "木桥东端",
          "steps": ["从主街尽头步行过木桥，桥上可以遇到卢·曼。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "main", "pts": [[92, 46], [98, 50]], "smooth": false, "label": "通往青碧洞窟的道路",
        "route": { "from": "木桥东端", "to": "通往青碧洞窟的道路",
          "steps": ["下桥后走东口短路进入野外。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "main", "pts": [[50, 34], [50, 20]], "smooth": false, "label": "贵族街石桥南端",
        "route": { "from": "中央主街", "to": "贵族街石桥南端",
          "steps": ["在城中沿石桥路口向北，走到水边石桥。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "bridge", "pts": [[50, 20], [50, 2]], "smooth": false, "label": "石桥（往贵族街）",
        "route": { "from": "石桥南端", "to": "葛鲁德修亚 -贵族街-",
          "steps": ["走过石桥去对岸，再换区进入贵族街。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "minor", "pts": [[16, 32], [18, 28]], "smooth": false, "label": "旅店",
        "route": { "from": "西街入口后", "to": "旅店",
          "steps": ["靠西侧短路进入旅店。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "minor", "pts": [[30, 34], [30, 28], [31, 23]], "smooth": false, "label": "酒馆外西侧树后",
        "route": { "from": "酒馆西侧分路", "to": "树后的宝箱",
          "steps": ["绕到酒馆外左边，在树背后看半隐藏的箱。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[50, 34], [42, 30]], "smooth": false, "label": "酒馆门口",
        "route": { "from": "中央主街", "to": "酒馆门口",
          "steps": ["沿北边街岔到酒馆门前，门内有普通箱。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "minor", "pts": [[62, 34], [61, 30], [61, 27]], "smooth": false, "label": "道具店",
        "route": { "from": "东街店铺路口", "to": "道具店",
          "steps": ["从主街转入道具店门前。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "minor", "pts": [[70, 34], [73, 30]], "smooth": false, "label": "艾琳家门外",
        "route": { "from": "东街民居岔口", "to": "艾琳家门外",
          "steps": ["由道具店附近绕去艾琳家，可见艾琳或玛琳。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "minor", "pts": [[30, 34], [26, 46], [20, 56], [16, 68]], "smooth": false, "label": "南出口（海边洞窟方向）",
        "route": { "from": "西侧街口", "to": "通往海边洞窟的道路",
          "steps": ["从主街沿南部坡路，绕至通往海边洞窟的换区出口。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 34], [50, 42], [50, 58]], "smooth": false, "label": "去金色沙滩",
        "route": { "from": "中央主街", "to": "沙滩入口",
          "steps": ["由主街向南走下到金色沙滩。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "minor", "pts": [[6, 58], [20, 56], [40, 58], [50, 58], [66, 58]], "smooth": false, "label": "金色沙滩",
        "route": { "from": "海滩西缘", "to": "船长一侧",
          "steps": ["沿金色沙滩行走，经船员和渔夫恋人到船长附近。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 30], [43, 24]], "smooth": false, "label": "酒馆内吧台",
        "route": { "from": "酒馆门口", "to": "酒馆内吧台",
          "steps": ["由正门入内，沿过道走到吧台。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 30], [37, 28]], "smooth": false, "label": "酒馆南墙宝箱",
        "route": { "from": "酒馆门口", "to": "酒馆南墙宝箱",
          "steps": ["进酒馆后转向南墙角落打开普通箱。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[73, 30], [77, 23]], "smooth": false, "label": "艾琳家后墙宝箱",
        "route": { "from": "艾琳家门外", "to": "艾琳家后墙宝箱",
          "steps": ["走进道具店旁的房子，沿室内到后墙。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[50, 42], [44, 42]], "smooth": false, "label": "老婆婆",
        "route": { "from": "沙滩坡", "to": "老婆婆",
          "steps": ["到下坡中段再走西侧街角。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 42], [56, 44]], "smooth": false, "label": "老人",
        "route": { "from": "沙滩坡", "to": "老人",
          "steps": ["从下坡路往东侧居民处。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      },
      { "kind": "minor", "pts": [[28, 41], [24, 40]], "smooth": false, "label": "南坡旁居民",
        "route": { "from": "南出口坡道", "to": "镇民",
          "steps": ["在出城坡道旁的短巷遇镇民。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 30], "to": "west_goldshore_coast", "label": "往西葛鲁德修亚海道", "lp": "r" },
      { "kind": "exit", "at": [50, 2], "to": "goldshore_manor_district", "label": "贵族街（石桥）", "lp": "r" },
      { "kind": "exit", "at": [98, 50], "to": "road_to_caves_of_azure", "label": "往青碧洞窟的道路", "lp": "l", "dir": "东" },
      { "kind": "exit", "at": [16, 68], "to": "road_to_seaside_grotto", "label": "往海边洞窟的道路", "lp": "r", "dir": "西南" },
      { "kind": "inn", "at": [18, 26], "label": "旅店", "lp": "t" },
      { "kind": "tavern", "at": [43, 24], "label": "酒馆", "lp": "t" },
      { "kind": "chest", "at": [37, 28], "tr": [0], "lp": "b" },
      { "kind": "chest", "at": [31, 23], "tr": [2], "lp": "t", "note": "酒馆左侧树后的隐藏宝箱。" },
      { "kind": "item", "at": [61, 27], "label": "道具店", "lp": "t" },
      { "kind": "chest", "at": [77, 23], "tr": [1], "lp": "r" },
      { "kind": "npc", "at": [72, 28], "label": "艾琳/玛琳", "npc": [5, 6], "lp": "b" },
      { "kind": "npc", "at": [85, 43], "label": "卢·曼（木桥上）", "npc": [8], "lp": "t" },
      { "kind": "npc", "at": [44, 42], "label": "老婆婆", "npc": [0], "lp": "l" },
      { "kind": "npc", "at": [56, 44], "label": "老人", "npc": [1], "lp": "r" },
      { "kind": "npc", "at": [24, 40], "label": "镇民（女）", "npc": [9], "lp": "l" },
      { "kind": "npc", "at": [8, 56], "label": "持勋章的凶暴男子", "npc": [3], "lp": "r" },
      { "kind": "npc", "at": [30, 60], "label": "前船员", "npc": [7], "lp": "b" },
      { "kind": "npc", "at": [40, 60], "label": "渔夫的恋人", "npc": [2], "lp": "b" },
      { "kind": "npc", "at": [66, 60], "label": "船长", "npc": [4], "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 葛鲁德修亚沿岸城镇", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0804.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "设施与逐箱位置对照城镇资料，桥头和海岸线为相对绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [50, 34], "roads": [0, 3, 7, 11], "note": "向北过桥去贵族街，也可转去酒馆或下到沙滩。" }
    ]
  },
  "goldshore_manor_district": {
    "theme": "manor",
    "size": [100, 70],
    "note": "步行过南侧石桥上岛。存档点旁分去武器防具店、居民及贵族街上层。大圣堂室外两侧均有箱；进入圣堂后可在左寝室、正厅和圣火旁取其余宝箱。",
    "zones": [
      { "kind": "building", "rect": [30, 2, 40, 22], "label": "大圣堂" },
      { "kind": "room", "rect": [32, 4, 10, 9], "label": "左侧房间" },
      { "kind": "garden", "rect": [18, 2, 9, 9] },
      { "kind": "garden", "rect": [69, 17, 4, 6] },
      { "kind": "house", "rect": [74, 14, 10, 8], "label": "右侧房屋" },
      { "kind": "house", "rect": [54, 30, 10, 8], "label": "被守护的房子" },
      { "kind": "building", "rect": [24, 42, 14, 8], "label": "武器防具店" },
      { "kind": "deck", "rect": [66, 38, 18, 8], "label": "上层平台" },
      { "kind": "plaza", "circle": [50, 50, 6] },
      { "kind": "water", "poly": [[0, 54], [27, 57], [43, 59], [52, 60], [68, 58], [86, 56], [100, 54], [100, 70], [0, 70]], "label": "贵族街南侧海湾" }
    ],
    "paths": [
      { "kind": "bridge", "pts": [[50, 68], [50, 58]], "smooth": false, "label": "石桥",
        "route": { "from": "葛鲁德修亚", "to": "贵族街岸上",
          "steps": ["走过石桥上岛，在桥头接贵族街主路。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "main", "pts": [[50, 58], [50, 50]], "smooth": false, "label": "贵族街存档点",
        "route": { "from": "石桥北端", "to": "贵族街存档点",
          "steps": ["上岸后继续走存档点所在的低处广场。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "stairs", "pts": [[50, 50], [50, 39], [50, 30]], "smooth": false, "label": "贵族街上层台阶",
        "route": { "from": "存档点广场", "to": "贵族街上层",
          "steps": ["沿主阶梯向北；台阶与被守住的房子间有4,500叶红箱。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[50, 30], [50, 27], [50, 24]], "smooth": false, "label": "大圣堂入口",
        "route": { "from": "上层阶梯出口", "to": "大圣堂入口",
          "steps": ["走上街经门前路口，到进入圣堂的换区口。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 24], [50, 16], [50, 14], [50, 8]], "smooth": false, "label": "大圣堂正厅",
        "route": { "from": "大圣堂入口", "to": "圣火",
          "steps": ["进堂沿正厅中央向北，柱间有普通箱。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 14], [38, 10]], "smooth": false, "label": "左侧房间",
        "route": { "from": "正厅中段", "to": "左侧寝室",
          "steps": ["往西走进左侧寝室，通向床后的红箱。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 8], [57, 6]], "smooth": false, "label": "圣火右边",
        "route": { "from": "圣火平台", "to": "圣火右侧的宝箱",
          "steps": ["从平台转右，到圣火旁取复活的橄榄。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[50, 27], [37, 28], [28, 26], [24, 6]], "smooth": false, "label": "绕大圣堂西外墙",
        "route": { "from": "大圣堂外岔路", "to": "西北角普通箱",
          "steps": ["不要进圣堂，沿外墙绕到西北，在树后搜箱。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[50, 27], [72, 26], [78, 22]], "smooth": false, "label": "大圣堂右侧房屋",
        "route": { "from": "大圣堂外岔路", "to": "右侧民居",
          "steps": ["在门外向右走，到圣堂侧面的房屋。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 50], [36, 50], [32, 48]], "smooth": false, "label": "武器防具店",
        "route": { "from": "存档点广场", "to": "武器防具店",
          "steps": ["在广场靠西沿店门前的小路。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "stairs", "pts": [[50, 50], [64, 48], [74, 43], [76, 42]], "smooth": false, "label": "东北上层平台",
        "route": { "from": "存档点广场", "to": "商会主人所在平台",
          "steps": ["由广场向东北走上层台阶，到商会主人站处；可在贵族街的相关人物处取得海兽之蛋。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 50], [58, 54]], "smooth": false, "label": "菜鸟渔夫",
        "route": { "from": "存档点广场", "to": "菜鸟渔夫",
          "steps": ["从低层广场向东看渔夫；支线需对话或路途指令。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 30], [59, 34]], "smooth": false, "label": "被把守的民宅",
        "route": { "from": "上层阶梯出口", "to": "被把守的民宅",
          "steps": ["走到台阶旁的民宅门口，找到老人。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "minor", "pts": [[36, 50], [40, 54]], "smooth": false, "label": "石材商",
        "route": { "from": "武具店街口", "to": "石材商",
          "steps": ["在武器店附近往广场下侧走，与石材商交互。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "minor", "pts": [[38, 10], [34, 7]], "smooth": false, "label": "左床后红箱",
        "route": { "from": "左侧寝室", "to": "左床后红箱",
          "steps": ["进左侧寝室后绕到左床背后靠墙，打开红箱。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[72, 26], [72, 21]], "smooth": false, "label": "房屋左墙树后",
        "route": { "from": "大圣堂右侧民居前", "to": "房屋左墙树后",
          "steps": ["沿屋前到左墙边，在树后取普通箱。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[50, 14], [44, 17]], "smooth": false, "label": "丽莎",
        "route": { "from": "圣堂正厅", "to": "丽莎",
          "steps": ["从正厅向侧边走，按剧情进度与丽莎交谈。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 39], [52, 38]], "smooth": false, "label": "房屋和楼梯间红箱",
        "route": { "from": "贵族街阶梯中段", "to": "4,500叶",
          "steps": ["从存档点北走，沿楼梯与被看守房屋之间的空隙取箱。"],
          "sources": [{ "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [50, 68], "to": "goldshore", "label": "石桥（往葛鲁德修亚）", "lp": "r" },
      { "kind": "save", "at": [50, 50], "label": "存档点", "lp": "l" },
      { "kind": "chest_red", "at": [52, 38], "tr": [0], "label": "4,500叶", "lp": "l", "note": "被守住的房子与台阶之间的缝隙。" },
      { "kind": "npc", "at": [59, 34], "label": "被守护房子的老人", "npc": [2], "lp": "r" },
      { "kind": "npc", "at": [58, 54], "label": "菜鸟渔夫", "npc": [4], "lp": "r" },
      { "kind": "npc", "at": [76, 42], "label": "商会的主人", "npc": [5], "lp": "t" },
      { "kind": "weapon", "at": [32, 48], "label": "武器防具店", "lp": "t" },
      { "kind": "npc", "at": [40, 54], "label": "石材商", "npc": [3], "lp": "b" },
      { "kind": "church", "at": [50, 22], "label": "大圣堂入口", "lp": "l" },
      { "kind": "chest", "at": [50, 16], "tr": [4], "lp": "r" },
      { "kind": "landmark", "at": [50, 7], "label": "圣火", "lp": "l" },
      { "kind": "chest", "at": [57, 6], "tr": [5], "lp": "r" },
      { "kind": "chest_red", "at": [34, 7], "tr": [3], "lp": "b" },
      { "kind": "chest", "at": [24, 6], "tr": [2], "lp": "l" },
      { "kind": "chest", "at": [72, 21], "tr": [1], "lp": "r" },
      { "kind": "npc", "at": [44, 17], "label": "丽莎", "npc": [7], "lp": "l" },
      { "kind": "npc", "at": [44, 28], "label": "贵族女子", "npc": [0], "lp": "l" },
      { "kind": "npc", "at": [56, 28], "label": "圣火骑士", "npc": [1], "lp": "r" },
      { "kind": "npc", "at": [69, 27], "label": "贵族德雷文", "npc": [6], "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 葛鲁德修亚 -贵族街-与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0805.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按贵族街及大圣堂的分图核对室内外；海兽之蛋的购买或偷取仍在贵族街。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [50, 27], "roads": [3, 7, 8], "note": "继续走入圣堂或沿外墙绕去两侧。" }
    ]
  }
});

OT2.addDetail("coastlands", {
  "road_to_caves_of_azure": {
    "theme": "field",
    "size": [100, 70],
    "note": "出葛鲁德修亚东口后，入口岩缝有红箱；接下来的上路要沿桥面通过水道，另一支低路取箱。桥东可继续到洞口，或下坡至第三只箱。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [66, 0], [62, 10], [44, 16], [36, 20], [0, 26]] },
      { "kind": "rock", "rect": [14, 8, 18, 16], "label": "岩缝" },
      { "kind": "grass", "rect": [80, 4, 18, 18] },
      { "kind": "water", "poly": [[66, 0], [74, 0], [74, 10], [72, 20], [74, 30], [73, 40], [74, 49], [73, 61], [76, 70], [64, 70], [64, 61], [66, 54], [66, 38], [67, 29], [65, 19]], "label": "桥下水道" },
      { "kind": "water", "poly": [[0, 63], [23, 59], [39, 60], [52, 63], [64, 61], [64, 70], [0, 70]], "label": "南侧岸线" },
      { "kind": "water", "poly": [[74, 63], [87, 59], [100, 57], [100, 70], [76, 70]], "label": "东岸外侧" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 36], [14, 36], [30, 34]], "smooth": false, "label": "前方双路分岔",
        "route": { "from": "葛鲁德修亚", "to": "前方双路分岔",
          "steps": ["从西口沿岩壁往前，走到高低两支岔路。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }]
        }
      },
      { "kind": "hidden", "pts": [[14, 36], [16, 24], [24, 20], [22, 12], [30, 8]], "smooth": false, "label": "入口沿岩缝向上（蜿蜒隐藏路）",
        "route": { "from": "西口岩壁", "to": "蜿蜒隐路的红箱",
          "steps": ["在入口找往上走的岩缝，走过窄弯到红箱。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[30, 34], [44, 26], [58, 28], [64, 32]], "smooth": false, "label": "上方宽路",
        "route": { "from": "高低岔口", "to": "过河桥西端",
          "steps": ["选较高的宽路，向东走到桥头。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }]
        }
      },
      { "kind": "minor", "pts": [[30, 34], [40, 46], [52, 50]], "smooth": false, "label": "下方宽路",
        "route": { "from": "高低岔口", "to": "下路BP恢复的石榴",
          "steps": ["选较低的宽路，沿之到底后返回岔口。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[64, 32], [76, 32]], "smooth": false, "label": "过河桥东端",
        "route": { "from": "过河桥西端", "to": "过河桥东端",
          "steps": ["沿桥面步行过水道，两侧接陆路。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }]
        }
      },
      { "kind": "main", "pts": [[76, 32], [88, 30], [98, 30]], "smooth": false, "label": "青碧洞窟入口",
        "route": { "from": "桥东端", "to": "青碧洞窟入口",
          "steps": ["沿对岸上路经过换区口附近地面，进洞。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }]
        }
      },
      { "kind": "minor", "pts": [[76, 32], [80, 44], [86, 50]], "smooth": false, "label": "过桥后下方小路",
        "route": { "from": "桥东端", "to": "下方支路宝箱",
          "steps": ["过桥后走下方小路，到低处取箱。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 36], "to": "goldshore", "label": "往葛鲁德修亚", "lp": "r" },
      { "kind": "exit", "at": [98, 30], "to": "caves_of_azure", "label": "青碧洞窟入口", "lp": "l" },
      { "kind": "chest_red", "at": [30, 8], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [52, 50], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [86, 50], "tr": [2], "lp": "r" },
      { "kind": "landmark", "at": [30, 34], "label": "两条宽路分岔", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 青碧洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "桥头与两个坡脚以外段走法校对，水道岸线为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [30, 34], "roads": [0, 2, 3], "note": "上路经桥到洞口；下路取箱后原路返回。" }
    ]
  },
  "caves_of_azure": {
    "theme": "cave",
    "size": [100, 70],
    "note": "西口进洞遇第一个存档点。北支有两只隐藏紫箱，向下回绕取秘药的素材（扩散）；东边高、低两座桥各有桥头，高桥走主路去凡妮莎所在处，低桥通右下角宝箱。",
    "zones": [
      { "kind": "room", "rect": [0, 30, 30, 20], "label": "入口" },
      { "kind": "garden", "rect": [6, 2, 14, 10], "label": "蓝色花丛" },
      { "kind": "room", "rect": [78, 2, 22, 18], "label": "萤光苔采集地" },
      { "kind": "room", "rect": [70, 48, 30, 20], "label": "下层" },
      { "kind": "water", "poly": [[55, 11], [63, 11], [62, 19], [63, 29], [63, 37], [65, 46], [66, 51], [63, 57], [64, 69], [57, 70], [57, 58], [56, 51], [57, 44], [56, 35], [55, 28], [55, 20]], "label": "洞内水域" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 40], [14, 40], [24, 40]], "smooth": false, "label": "第一个存档点",
        "route": { "from": "青碧洞窟外段", "to": "第一个存档点",
          "steps": ["从西边进洞后沿石道走到第一处存档点。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }]
        }
      },
      { "kind": "minor", "pts": [[24, 40], [30, 32], [24, 24], [32, 16], [42, 12]], "smooth": false, "label": "北侧蜿蜒路",
        "route": { "from": "第一个存档点", "to": "北路紫箱和绿色蕨类",
          "steps": ["沿北面的曲路上去，先在转弯处开第一个紫箱，再接近蕨类。"],
          "caution": "需带泰里翁。",
          "sources": [{ "label": "Hrs-Game · 青碧洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[42, 12], [44, 4]], "smooth": false, "label": "蕨类北面隐藏路",
        "route": { "from": "绿色蕨类", "to": "第二个北路紫箱",
          "steps": ["蕨类北边有岩缝，沿隐藏路进去打开紫箱。"],
          "caution": "需带泰里翁。",
          "sources": [{ "label": "Hrs-Game · 青碧洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[24, 40], [24, 52], [16, 58], [10, 62]], "smooth": false, "label": "存档点往下→蜿蜒向左",
        "route": { "from": "第一个存档点", "to": "秘药的素材（扩散）",
          "steps": ["从存档点走下行路，再按小路折向左到普通箱。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[24, 40], [40, 40], [52, 36]], "smooth": false, "label": "高低桥西侧分岔",
        "route": { "from": "第一个存档点", "to": "高低桥西侧分岔",
          "steps": ["沿东去主路走到桥头，直走接上桥；下坡接下桥。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }]
        }
      },
      { "kind": "bridge", "pts": [[52, 36], [66, 32]], "smooth": false, "label": "上层的桥",
        "route": { "from": "上桥西端", "to": "上桥东端",
          "steps": ["沿上层桥面跨过水带，出口接通Boss区域的高路。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }]
        }
      },
      { "kind": "main", "pts": [[66, 32], [80, 28], [86, 22], [90, 12]], "smooth": false, "label": "存档点至萤光苔采集地",
        "route": { "from": "上桥东端", "to": "萤光苔采集地",
          "steps": ["沿东北岩道经过最终存档点，到凡妮莎和佣兵所在处。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }]
        }
      },
      { "kind": "stairs", "pts": [[52, 36], [54, 48]], "smooth": false, "label": "下到下层",
        "route": { "from": "高桥西侧", "to": "低桥西端",
          "steps": ["在高桥前走向下的坡道到低层桥。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }]
        }
      },
      { "kind": "bridge", "pts": [[54, 48], [70, 52]], "smooth": false, "label": "下层的桥",
        "route": { "from": "低桥西端", "to": "低桥东端",
          "steps": ["沿下层桥面到对岸，接洞窟底部小路。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }]
        }
      },
      { "kind": "minor", "pts": [[70, 52], [84, 60], [94, 64]], "smooth": false, "label": "最低处小路",
        "route": { "from": "低桥东端", "to": "右下角普通箱",
          "steps": ["走地图底部的最低一条小路，到右下方宝箱。"],
          "sources": [{ "label": "Hrs-Game · 青碧洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 40], "to": "road_to_caves_of_azure", "label": "洞口", "lp": "r" },
      { "kind": "save", "at": [24, 40], "label": "第一个存档点", "lp": "b" },
      { "kind": "chest_purple", "at": [30, 32], "tr": [1], "lp": "r", "note": "从存档点即可隐约看到。" },
      { "kind": "chest", "at": [10, 62], "tr": [0], "lp": "r" },
      { "kind": "landmark", "at": [42, 12], "label": "绿色蕨类", "lp": "b" },
      { "kind": "chest_purple", "at": [44, 4], "tr": [3], "lp": "r" },
      { "kind": "chest", "at": [94, 64], "tr": [2], "lp": "l" },
      { "kind": "save", "at": [80, 28], "label": "Boss前存档点", "lp": "b" },
      { "kind": "landmark", "at": [86, 22], "label": "萤光苔采集地入口", "lp": "l" },
      { "kind": "boss", "at": [90, 12], "label": "凡妮莎＋佣兵", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 青碧洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0806.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "桥的高低和终点根据走法，洞内水带为相对示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [52, 36], "roads": [4, 5, 7], "note": "直走上桥前往Boss；走西侧下坡去下桥及右下宝箱。" }
    ]
  },
  "road_to_seaside_grotto": {
    "theme": "field",
    "size": [100, 70],
    "note": "从葛鲁德修亚南侧进入，先下坡到存档点。三处坡道可以下到低岸取箱；主路继续向西，翻过狭窄石脊到洞口。石脊西侧下层另有回来时容易看到的一箱。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [60, 0], [56, 10], [40, 16], [24, 22], [0, 26]] },
      { "kind": "sand", "poly": [[20, 56], [36, 50], [56, 50], [70, 52], [86, 44], [100, 44], [100, 54], [70, 62], [40, 64]], "label": "沙滩" },
      { "kind": "rock", "rect": [86, 38, 8, 6], "label": "岩石" },
      { "kind": "rock", "poly": [[46, 46], [54, 46], [54, 54], [46, 54]] },
      { "kind": "pit", "poly": [[27, 31], [34, 30], [33, 42], [28, 42]] },
      { "kind": "water", "poly": [[0, 54], [15, 54], [27, 55], [44, 63], [59, 62], [77, 59], [89, 53], [100, 52], [100, 70], [0, 70]], "label": "沙滩外海" }
    ],
    "paths": [
      { "kind": "main", "pts": [[96, 4], [84, 14], [72, 22]], "smooth": false, "label": "第一个存档点",
        "route": { "from": "葛鲁德修亚", "to": "第一个存档点",
          "steps": ["南口进图下坡，沿右侧岩道到崖上存档点。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "stairs", "pts": [[72, 22], [66, 10], [64, 6]], "smooth": false, "label": "存档点向上斜坡",
        "route": { "from": "第一个存档点", "to": "冰之避邪符",
          "steps": ["在存档点旁朝上攀小斜坡，取路顶红箱。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[72, 22], [78, 34]], "smooth": false, "label": "存档点下方斜坡",
        "route": { "from": "第一个存档点", "to": "东南沙滩上方",
          "steps": ["由存档点沿向下的小斜坡到海岸低路。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "minor", "pts": [[78, 34], [90, 40], [94, 46]], "smooth": false, "label": "沙滩远端岩石后",
        "route": { "from": "东南低岸", "to": "岩石后面的普通箱",
          "steps": ["沿沙滩一直走到远端，查看大岩块背面。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[72, 22], [60, 26]], "smooth": false, "label": "第一道上坡",
        "route": { "from": "第一个存档点", "to": "第一道上坡后岔口",
          "steps": ["沿主路往西，走过存档点后的第一处上坡。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "stairs", "pts": [[60, 26], [58, 38]], "smooth": false, "label": "第一条下行路",
        "route": { "from": "上坡后岔口", "to": "下行坡脚",
          "steps": ["从第一道上坡后的路口转去下坡，坡脚分两路。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "minor", "pts": [[58, 38], [62, 48], [64, 54]], "smooth": false, "label": "沿坡到沙滩",
        "route": { "from": "下行坡脚", "to": "沙滩普通箱",
          "steps": ["沿坡脚接沙滩的支路走到底取箱。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[58, 38], [48, 42], [44, 50], [48, 58]], "smooth": false, "label": "向左拐继续向下绕岩石",
        "route": { "from": "下行坡脚", "to": "绕岩红箱",
          "steps": ["在第一条下行路左弯继续往下，绕过岩石后到红箱。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[60, 26], [48, 24], [36, 28]], "smooth": false, "label": "石脊东端",
        "route": { "from": "第一组岔口", "to": "石脊东端",
          "steps": ["回到崖上主路，向西到石脊上方。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "stairs", "pts": [[36, 28], [31, 26], [24, 30]], "smooth": false, "label": "两段斜坡相接的石脊",
        "route": { "from": "石脊东端", "to": "石脊西端",
          "steps": ["循两道斜坡构成的窄石脊走到西边。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "main", "pts": [[24, 30], [14, 38], [2, 46]], "smooth": false, "label": "海边洞窟",
        "route": { "from": "石脊西端", "to": "海边洞窟",
          "steps": ["沿上坡另一侧的岩道到洞口。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "hidden", "pts": [[24, 30], [22, 40], [26, 48]], "smooth": false, "label": "返回时才看得到的下层斜坡",
        "route": { "from": "石脊西端", "to": "下层斜坡普通箱",
          "steps": ["从洞口侧回望石脊，可看见回头的下层斜坡，沿之走到底捡箱。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[48, 24], [46, 20]], "smooth": false, "label": "馆长魔像群附近",
        "route": { "from": "石脊前高处", "to": "馆长魔像群附近",
          "steps": ["沿高处窄道走到相关剧情的位置。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [96, 4], "to": "goldshore", "label": "往葛鲁德修亚", "lp": "l" },
      { "kind": "exit", "at": [2, 46], "to": "seaside_grotto", "label": "海边洞窟入口", "lp": "r" },
      { "kind": "save", "at": [72, 22], "label": "第一个存档点", "lp": "r" },
      { "kind": "chest", "at": [94, 46], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [64, 54], "tr": [1], "lp": "r" },
      { "kind": "chest_red", "at": [48, 58], "tr": [2], "lp": "r" },
      { "kind": "chest_red", "at": [64, 6], "tr": [3], "lp": "l" },
      { "kind": "chest", "at": [26, 48], "tr": [4], "lp": "r" },
      { "kind": "danger", "at": [46, 20], "label": "馆长魔像群", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 海边洞窟外段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "依据逐箱坡道与外段图核对，沿水边的石脊按高处陆路，海岸水线为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [72, 22], "roads": [0, 1, 2, 4], "note": "在此向上取护符、向下赴海滩，或走西边主路。" }
    ]
  },
  "seaside_grotto": {
    "theme": "cave",
    "size": [100, 70],
    "note": "从东侧进洞，经过三座吊桥。沿中间路可在第二个存档点下坡找紫箱，其他小路以火把与桥头定位。最后从瀑布侧往上至Boss区域。",
    "zones": [
      { "kind": "room", "rect": [82, 44, 18, 24], "label": "入口" },
      { "kind": "pit", "poly": [[70, 40], [78, 40], [78, 64], [70, 64]] },
      { "kind": "pit", "poly": [[28, 28], [36, 28], [36, 40], [28, 40]] },
      { "kind": "pit", "poly": [[0, 16], [22, 16], [22, 22], [0, 22]] },
      { "kind": "room", "rect": [42, 0, 22, 14], "label": "Boss（瀑布前）" },
      { "kind": "water", "poly": [[70, 43], [76, 40], [75, 52], [74, 65], [70, 68], [70, 61], [71, 52]], "label": "第一桥下" },
      { "kind": "water", "poly": [[30, 31], [31, 29], [34, 30], [35, 34], [34, 41], [31, 43], [30, 39]], "label": "第二桥下" },
      { "kind": "water", "poly": [[3, 16], [11, 17], [16, 19], [20, 17], [23, 21], [20, 23], [14, 23], [8, 22], [3, 24]], "label": "最后一座桥下" },
      { "kind": "water", "poly": [[59, 0], [80, 0], [78, 11], [74, 21], [67, 22], [63, 15]], "label": "瀑布" }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 56], [88, 56], [80, 52]], "smooth": false, "label": "第一座吊桥东端",
        "route": { "from": "洞口", "to": "第一座吊桥东端",
          "steps": ["沿洞口通道经过第一支火把，走到第一座吊桥。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "minor", "pts": [[88, 56], [88, 66]], "smooth": false, "label": "第一支火把以南",
        "route": { "from": "第一支火把", "to": "南侧红箱",
          "steps": ["在第一支火把处沿南面下方支路取箱。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[80, 52], [68, 52]], "smooth": false, "label": "第一座桥",
        "route": { "from": "第一座吊桥东端", "to": "第一座吊桥西端",
          "steps": ["步行过旧吊桥，沿对岸主路转向第二个存档点。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "main", "pts": [[68, 52], [64, 42], [56, 38], [46, 40]], "smooth": false, "label": "第二个存档点",
        "route": { "from": "第一座吊桥西端", "to": "第二个存档点",
          "steps": ["过桥后在中间弯道向北绕，最后沿主道到可存档处。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "hidden", "pts": [[64, 42], [58, 30], [60, 22]], "smooth": false, "label": "向上绕行·左墙隐藏路",
        "route": { "from": "第一桥后上行弯", "to": "左墙暗路红箱",
          "steps": ["过桥后上行，贴左侧岩壁找暗路，开红箱。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[46, 40], [38, 46], [34, 54]], "smooth": false, "label": "存档点左侧下坡",
        "route": { "from": "第二个存档点", "to": "下坡暗墙一侧",
          "steps": ["从存档点向左，走下行坡道到低处岩壁旁。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "hidden", "pts": [[34, 54], [42, 60], [46, 64]], "smooth": false, "label": "右墙隐藏路",
        "route": { "from": "下坡暗墙一侧", "to": "右墙内紫箱",
          "steps": ["在坡脚找右侧岩壁暗口，沿单向支路开紫箱。"],
          "caution": "需带泰里翁。",
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[46, 40], [38, 34]], "smooth": false, "label": "第二座吊桥东端",
        "route": { "from": "第二个存档点", "to": "第二座吊桥东端",
          "steps": ["由存档点沿东北短路上到第二座桥。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "bridge", "pts": [[38, 34], [26, 34]], "smooth": false, "label": "第二座桥",
        "route": { "from": "第二座吊桥东端", "to": "第二座吊桥西端",
          "steps": ["沿桥面向西步行，到可分去两箱的岩台。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "minor", "pts": [[26, 34], [32, 26], [38, 22]], "smooth": false, "label": "北侧窄路",
        "route": { "from": "第二座吊桥西端", "to": "北侧窄路普通箱",
          "steps": ["过桥后沿北侧小路绕行，岩壁凹处取箱。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[26, 34], [20, 42]], "smooth": false, "label": "第十支火把旁凹处",
        "route": { "from": "第二座吊桥西端", "to": "第十支火把旁普通箱",
          "steps": ["过桥后转向下方，查火把旁的凹处。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[26, 34], [16, 26]], "smooth": false, "label": "最后一座吊桥前岔口",
        "route": { "from": "第二座吊桥西端", "to": "最后一座吊桥前岔口",
          "steps": ["由第二桥向西北走到最后吊桥旁的坡道入口。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "stairs", "pts": [[16, 26], [8, 32], [6, 42]], "smooth": false, "label": "过最后一座桥前向下坡",
        "route": { "from": "最后一座吊桥前岔口", "to": "下坡普通箱",
          "steps": ["在过最后一座桥前先沿向下的坡，去低层小路最里面。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[16, 26], [16, 12]], "smooth": false, "label": "最后一座桥",
        "route": { "from": "最后一座吊桥南端", "to": "最后一座吊桥北端",
          "steps": ["沿桥面朝北走到对面，上层主道接最后的存档点。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "main", "pts": [[16, 12], [26, 8]], "smooth": false, "label": "最终存档点",
        "route": { "from": "最后吊桥北端", "to": "最终存档点",
          "steps": ["由对岸绕上短路到存档点，旁边有小坡去红箱。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "stairs", "pts": [[26, 8], [28, 16]], "smooth": false, "label": "最终存档点正下方小坡",
        "route": { "from": "最终存档点", "to": "小坡红箱",
          "steps": ["从存档点正下方的短斜坡走到底，在路边开箱。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[26, 8], [40, 6], [54, 6], [56, 6]], "smooth": false, "label": "瀑布旁Boss区域",
        "route": { "from": "最终存档点", "to": "瀑布旁的对峙区域",
          "steps": ["存档后沿临水高路往深处走，进入神秘男子与可疑人物的战斗区域。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      },
      { "kind": "minor", "pts": [[88, 56], [92, 50]], "smooth": false, "label": "第一个存档点",
        "route": { "from": "洞口第一道弯", "to": "第一个存档点",
          "steps": ["从第一支火把附近沿东侧短路找到洞口存档点。"],
          "sources": [{ "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 56], "to": "road_to_seaside_grotto", "label": "洞口", "lp": "l" },
      { "kind": "save", "at": [92, 50], "label": "第一个存档点", "lp": "t" },
      { "kind": "landmark", "at": [88, 56], "label": "火把①", "lp": "b" },
      { "kind": "chest_red", "at": [88, 66], "tr": [0], "lp": "l" },
      { "kind": "chest_red", "at": [60, 22], "tr": [1], "lp": "r" },
      { "kind": "save", "at": [46, 40], "label": "第二个存档点", "lp": "t" },
      { "kind": "chest_purple", "at": [46, 64], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [38, 22], "tr": [3], "lp": "r" },
      { "kind": "chest", "at": [20, 42], "tr": [4], "lp": "b" },
      { "kind": "chest", "at": [6, 42], "tr": [5], "lp": "t" },
      { "kind": "save", "at": [26, 8], "label": "最终存档点", "lp": "l" },
      { "kind": "chest_red", "at": [28, 16], "tr": [6], "lp": "r" },
      { "kind": "boss", "at": [56, 6], "label": "神秘男子＋可疑人物", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 海边洞窟内段", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0807.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "洞内桥、瀑布与暗道分开绘制。吊桥下水域轮廓及墙内遮挡为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [46, 40], "roads": [3, 5, 7], "note": "第二个存档点。走左侧下坡寻紫箱，另一边继续过第二座吊桥。" }
    ]
  },
  "west_grandport_coast": {
    "theme": "field",
    "size": [100, 70],
    "note": "从西葛鲁德修亚海道进入后绕过前两岔，到告示牌、栈桥和存档点附近。由主桥通对岸去格兰波特，或过桥后沿西北岸绕到腐王入江口。",
    "zones": [
      { "kind": "deck", "poly": [[48, 48], [52, 46], [66, 58], [62, 62]], "label": "栈桥" },
      { "kind": "cliff", "poly": [[30, 0], [100, 0], [100, 14], [84, 18], [70, 20], [56, 16], [40, 6]] },
      { "kind": "sand", "poly": [[0, 44], [6, 40], [20, 48], [30, 58], [30, 70], [0, 70]] },
      { "kind": "water", "poly": [[0, 0], [13, 0], [14, 7], [11, 11], [6, 14], [0, 15]], "label": "西侧山坡外" },
      { "kind": "water", "poly": [[0, 69], [26, 70], [46, 66], [53, 56], [61, 56], [69, 57], [84, 49], [100, 49], [100, 70]], "label": "栈桥下海面" },
      { "kind": "water", "poly": [[48, 23], [55, 23], [57, 30], [56, 38], [53, 44], [50, 46], [47, 34]], "label": "主桥下的支水道" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 20], [14, 20], [21, 23], [24, 29]], "smooth": false, "label": "西海道入口",
        "route": { "from": "西葛鲁德修亚海道", "to": "第一个分岔",
          "steps": ["从西端经过岩道第一个转弯，抵达向左取箱的分岔。"],
          "sources": [{ "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" }]
        }
      },
      { "kind": "minor", "pts": [[24, 29], [16, 28], [13, 31]], "smooth": false, "label": "第一岔取风石",
        "route": { "from": "第一个分岔", "to": "风之精灵石（特大）",
          "steps": ["从西葛鲁德修亚方向进来，在第一岔转左走到小路尽头。"],
          "sources": [{ "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[24, 29], [26, 37], [23, 43], [21, 46]], "smooth": false, "label": "向下到第二岔",
        "route": { "from": "第一个分岔", "to": "第二个分岔",
          "steps": ["回到主路，沿右边弯道向前到下一岔。"],
          "sources": [{ "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" }]
        }
      },
      { "kind": "minor", "pts": [[21, 46], [16, 55], [10, 58]], "smooth": false, "label": "20,000叶红箱",
        "route": { "from": "第二个分岔", "to": "20,000叶",
          "steps": ["沿下坡向南，把低处的红箱打开，再返回。"],
          "sources": [{ "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[21, 46], [32, 50], [42, 50], [45, 44], [48, 40]], "smooth": false, "label": "中央告示牌",
        "route": { "from": "第二个分岔", "to": "告示牌与主桥",
          "steps": ["沿中心沿海道到存档点和告示牌前。"],
          "sources": [{ "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 40], [50, 50]], "smooth": false, "label": "告示牌往下",
        "route": { "from": "告示牌路口", "to": "下方栈桥桥头",
          "steps": ["从告示牌向下走到海面的栈桥起点。"],
          "sources": [{ "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" }]
        }
      },
      { "kind": "bridge", "pts": [[50, 50], [62, 60]], "smooth": false, "label": "栈桥",
        "route": { "from": "栈桥桥头", "to": "栈桥尽头的普通箱",
          "steps": ["沿栈桥步行到底，在水面上方的桥端取箱。"],
          "sources": [{ "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[48, 40], [54, 36], [60, 32]], "smooth": false, "label": "跨主桥",
        "route": { "from": "告示牌附近主桥西端", "to": "主桥东端",
          "steps": ["沿木桥步行过水，到对岸分去格兰波特或腐王入江口。"],
          "sources": [{ "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" }]
        }
      },
      { "kind": "minor", "pts": [[60, 32], [66, 25], [72, 25]], "smooth": false, "label": "桥后向右取红箱",
        "route": { "from": "主桥东端", "to": "桥上右侧红箱",
          "steps": ["过桥后走右边短路取箱。"],
          "sources": [{ "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[60, 32], [66, 34], [77, 36], [85, 32], [98, 32]], "smooth": false, "label": "东口去格兰波特",
        "route": { "from": "主桥东端", "to": "格兰波特",
          "steps": ["沿右侧高路通过当红作家附近，从东端换区进城。"],
          "sources": [{ "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" }]
        }
      },
      { "kind": "minor", "pts": [[60, 32], [58, 20], [48, 19], [42, 15], [42, 7]], "smooth": false, "label": "北口去腐王入江口",
        "route": { "from": "主桥东端", "to": "腐王入江口",
          "steps": ["过桥后沿西北侧小道绕到北口，进海湾洞窟。"],
          "sources": [{ "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 20], "to": "west_goldshore_coast", "label": "往西葛鲁德修亚海道", "lp": "r", "dir": "西南" },
      { "kind": "exit", "at": [98, 32], "to": "grandport", "label": "往格兰波特", "lp": "l" },
      { "kind": "exit", "at": [42, 7], "to": "loch_of_the_lost_king", "label": "腐王入江口", "lp": "r", "dir": "西北" },
      { "kind": "chest", "at": [13, 31], "tr": [0], "lp": "t" },
      { "kind": "chest_red", "at": [10, 58], "tr": [1], "label": "20,000叶", "lp": "r" },
      { "kind": "chest", "at": [62, 60], "tr": [2], "lp": "r" },
      { "kind": "chest_red", "at": [72, 25], "tr": [3], "lp": "r" },
      { "kind": "landmark", "at": [48, 40], "label": "告示牌", "lp": "l" },
      { "kind": "npc", "at": [60, 32], "label": "山贼（过桥处）", "npc": [0], "lp": "t", "note": "仅在支线「寇蒂莉亚与诺雅，在那之后」期间出现。" },
      { "kind": "npc", "at": [83, 33], "label": "当红作家", "npc": [1], "lp": "b", "note": "位置为示意。" },
      { "kind": "danger", "at": [21, 23], "label": "首战：大翠鸟×2", "lp": "r" },
      { "kind": "save", "at": [45, 44], "label": "海道存档点", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 西格兰波特海道", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0809.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "城镇和海穴分岔与逐箱走法对照海道图核对。沿岸水面为相对示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [48, 40], "roads": [4, 5, 7], "note": "向下到海上栈桥，向东走主桥。" },
      { "label": "B", "at": [60, 32], "roads": [7, 8, 9, 10], "note": "过桥后分往红箱、格兰波特和腐王入江口。" }
    ]
  }
});

OT2.addDetail("coastlands", {
  "loch_of_the_lost_king": {
    "theme": "cave",
    "size": [100, 70],
    "note": "从南侧洞口到存档点后，分别走左坡紫箱、右侧回头坡与过桥支路。主路越过第二支火把，西侧两条绕岩支路各有一箱；北侧高地另有紫箱和翼蜥重种。",
    "zones": [
      { "kind": "room", "rect": [62, 50, 38, 20], "label": "入口" },
      { "kind": "rock", "rect": [84, 48, 5, 5], "label": "石柱" },
      { "kind": "room", "rect": [0, 0, 30, 16], "label": "翼蜥重种" },
      { "kind": "room", "rect": [18, 28, 30, 18] },
      { "kind": "rock", "poly": [[52, 26], [60, 28], [58, 38], [50, 36]] },
      { "kind": "water", "poly": [[74, 23], [80, 24], [87, 25], [89, 28], [86, 31], [81, 30], [73, 29]], "label": "小桥下水域" },
      { "kind": "water", "poly": [[0, 59], [12, 60], [27, 62], [37, 66], [48, 68], [51, 70], [0, 70]], "label": "低处海湾" }
    ],
    "paths": [
      { "kind": "main", "pts": [[80, 68], [80, 64], [78, 60]], "smooth": false, "label": "南侧洞口",
        "route": { "from": "西格兰波特海道", "to": "入口存档点",
          "steps": ["从南口进洞，沿海湾边的岩道前往首个存档点。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }]
        }
      },
      { "kind": "stairs", "pts": [[78, 60], [72, 64], [70, 66]], "smooth": false, "label": "存档点左侧斜坡",
        "route": { "from": "入口存档点", "to": "左坡紫箱",
          "steps": ["在存档点左侧走短坡，尽头紫箱需带泰里翁。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[78, 60], [90, 56]], "smooth": false, "label": "存档点右侧绕过石柱",
        "route": { "from": "入口存档点", "to": "右侧石柱后",
          "steps": ["从存档点先向右，绕过岩柱才到上坡回头处。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }]
        }
      },
      { "kind": "stairs", "pts": [[90, 56], [92, 46], [86, 40]], "smooth": false, "label": "掉头上坡",
        "route": { "from": "右侧石柱后", "to": "掉头上坡的普通箱",
          "steps": ["绕过石柱后掉头，沿坡上去取宝箱。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[86, 40], [80, 34]], "smooth": false, "label": "下坡",
        "route": { "from": "右侧高坡普通箱", "to": "木桥南端",
          "steps": ["开完箱后从坡后走向下的短坡，去桥头。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }]
        }
      },
      { "kind": "bridge", "pts": [[80, 34], [80, 22]], "smooth": false, "label": "木桥北端",
        "route": { "from": "木桥南端", "to": "木桥北端",
          "steps": ["循木桥步行过狭水道，北端接向右的高路。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 22], [92, 18]], "smooth": false, "label": "上桥后右侧路",
        "route": { "from": "木桥北端", "to": "30,000叶",
          "steps": ["上桥后转向右侧通路，走到北面石壁边的红箱。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[78, 60], [66, 54]], "smooth": false, "label": "第二支火把",
        "route": { "from": "入口存档点", "to": "第二支火把",
          "steps": ["由存档点继续沿内侧主路，到第二支火把旁。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }]
        }
      },
      { "kind": "stairs", "pts": [[66, 54], [70, 44]], "smooth": false, "label": "第二支火把前向右上坡",
        "route": { "from": "第二支火把前", "to": "右坡红箱",
          "steps": ["到火把之前沿右手上坡，到高处取红箱。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[66, 54], [56, 48], [46, 44]], "smooth": false, "label": "中央岔口",
        "route": { "from": "第二支火把", "to": "中央岔口",
          "steps": ["沿洞内主路向较深处走到东西分道。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }]
        }
      },
      { "kind": "minor", "pts": [[46, 44], [30, 52], [6, 52]], "smooth": false, "label": "向西走到底",
        "route": { "from": "中央岔口", "to": "西端普通箱",
          "steps": ["不向北，沿洞的西侧分支走到底。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[46, 44], [46, 32]], "smooth": false, "label": "北侧路口",
        "route": { "from": "中央岔口", "to": "北侧路口",
          "steps": ["从中央往北，进入可向西绕行的第二分岔。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }]
        }
      },
      { "kind": "minor", "pts": [[46, 32], [32, 32], [32, 42], [20, 42]], "smooth": false, "label": "北→西→南→西",
        "route": { "from": "北侧路口", "to": "西部回环箱",
          "steps": ["按西、南、西的顺序绕过岩台，走到箱子。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[32, 32], [24, 24]], "smooth": false, "label": "不通往任何地方的暗道",
        "route": { "from": "西部回环高处", "to": "无出口暗径",
          "steps": ["靠岩壁可走进短暗径，走到底后原路退出。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }]
        }
      },
      { "kind": "main", "pts": [[46, 32], [46, 20]], "smooth": false, "label": "深处上层岔口",
        "route": { "from": "北侧路口", "to": "深处上层岔口",
          "steps": ["向北沿主路进洞穴更深处，右侧可转向上坡的紫箱。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }]
        }
      },
      { "kind": "minor", "pts": [[46, 20], [60, 20]], "smooth": false, "label": "北上再向东",
        "route": { "from": "深处上层岔口", "to": "东侧火把",
          "steps": ["从主路向东绕到火把旁的坡道。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }]
        }
      },
      { "kind": "stairs", "pts": [[60, 20], [64, 12]], "smooth": false, "label": "绕过火把上坡",
        "route": { "from": "东侧火把", "to": "上层紫箱",
          "steps": ["沿火把后的回弯上高处，开紫箱。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[46, 20], [30, 12], [16, 8]], "smooth": false, "label": "翼蜥重种",
        "route": { "from": "深处上层岔口", "to": "翼蜥重种",
          "steps": ["沿通向最深处的石径，进入翼蜥重种所在区域。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }]
        }
      },
      { "kind": "minor", "pts": [[16, 8], [8, 4]], "smooth": false, "label": "怪物身后的紫箱",
        "route": { "from": "翼蜥重种", "to": "怪物身后的紫箱",
          "steps": ["战斗之后从侧后绕到最里侧，打开紫箱。"],
          "sources": [{ "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [80, 68], "to": "west_grandport_coast", "label": "洞口", "lp": "l", "dir": "南" },
      { "kind": "save", "at": [78, 60], "label": "入口存档点", "lp": "t" },
      { "kind": "chest_purple", "at": [70, 66], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [86, 40], "tr": [2], "lp": "l" },
      { "kind": "chest_red", "at": [92, 18], "tr": [3], "label": "30,000叶", "lp": "l" },
      { "kind": "landmark", "at": [66, 54], "label": "火把②", "lp": "b" },
      { "kind": "chest_red", "at": [70, 44], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [6, 52], "tr": [5], "lp": "t" },
      { "kind": "chest", "at": [20, 42], "tr": [4], "lp": "b" },
      { "kind": "landmark", "at": [60, 20], "label": "火把", "lp": "b" },
      { "kind": "chest_purple", "at": [64, 12], "tr": [6], "lp": "r" },
      { "kind": "boss", "at": [16, 8], "label": "翼蜥重种", "lp": "r" },
      { "kind": "chest_purple", "at": [8, 4], "tr": [7], "lp": "r", "note": "首次击败翼蜥重种后才能开启。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 腐王入江口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0814.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "依据海湾地图与逐箱走法核对左右回环。近岸水面与小桥下狭处为相对示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [78, 60], "roads": [0, 1, 2, 7], "note": "存档点左坡去紫箱，右边去过桥支路，北侧通洞穴深处。" }
    ]
  },
  "grandport": {
    "theme": "port",
    "size": [100, 70],
    "note": "西门从海道入城，镇口广场有存档点和上层台阶。由中央主街向北走到摊贩街，酒馆左侧补给品后藏着红箱；码头栈桥从东南岸边走。",
    "zones": [
      { "kind": "deck", "rect": [80, 48, 16, 6], "label": "码头" },
      { "kind": "building", "rect": [40, 18, 12, 9], "label": "酒馆" },
      { "kind": "building", "rect": [56, 12, 12, 8], "label": "武器防具店" },
      { "kind": "building", "rect": [36, 39, 10, 6], "label": "道具店" },
      { "kind": "building", "rect": [12, 54, 12, 8], "label": "旅店" },
      { "kind": "house", "rect": [62, 40, 8, 6] },
      { "kind": "house", "rect": [6, 22, 10, 7] },
      { "kind": "plaza", "circle": [30, 38, 6], "label": "镇口广场" },
      { "kind": "cliff", "poly": [[0, 0], [40, 0], [34, 10], [0, 16]] },
      { "kind": "water", "poly": [[96, 39], [100, 37], [100, 70], [73, 70], [76, 63], [84, 58], [89, 54], [96, 53]], "label": "港口水域" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 40], [16, 40], [23, 39], [30, 38]], "smooth": false, "label": "西镇口主道",
        "route": { "from": "西格兰波特海道", "to": "镇口广场",
          "steps": ["西门进镇后经过城镇存档点，到中央坡与楼梯前。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "stairs", "pts": [[30, 38], [30, 28]], "smooth": false, "label": "镇口楼梯",
        "route": { "from": "镇口广场", "to": "寇蒂莉亚所在楼梯",
          "steps": ["在广场的楼梯上找寇蒂莉亚；剧情结束后可与她对话。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "main", "pts": [[30, 38], [50, 36], [64, 30], [69, 26], [76, 20], [88, 10], [96, 4]], "smooth": false, "label": "主街至摊贩街",
        "route": { "from": "镇口广场", "to": "摊贩街换区口",
          "steps": ["顺城镇主街往东北，沿北侧出口去市场。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 36], [46, 28]], "smooth": false, "label": "酒馆门前",
        "route": { "from": "中央主街", "to": "酒馆门前",
          "steps": ["从主街沿短坡走到酒馆门前。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[46, 28], [37, 28], [37, 22]], "smooth": false, "label": "酒馆左侧补给品后方",
        "route": { "from": "酒馆门前", "to": "补给品后红箱",
          "steps": ["向酒馆左边走，在装货物的木箱后打开红箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[64, 30], [62, 21], [62, 18]], "smooth": false, "label": "武器防具店",
        "route": { "from": "主街北侧", "to": "武器防具店",
          "steps": ["由街边往上走到武器防具铺。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 36], [66, 44], [82, 50]], "smooth": false, "label": "往码头",
        "route": { "from": "中央主街", "to": "港口边",
          "steps": ["向东南绕到临水平台与码头岔路。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[82, 50], [94, 51]], "smooth": false, "label": "栈桥的陆上起点",
        "route": { "from": "港口边", "to": "栈桥的陆上起点",
          "steps": ["沿岸边小路走到码头栈桥入口。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[30, 38], [30, 48], [22, 52]], "smooth": false, "label": "往旅店",
        "route": { "from": "镇口广场", "to": "西部旅店巷",
          "steps": ["从广场往南侧下降到旅店巷。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[30, 48], [40, 48], [41, 45]], "smooth": false, "label": "道具店",
        "route": { "from": "旅店巷口", "to": "道具店",
          "steps": ["从巷口往东短走，转入道具店一侧。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[46, 28], [46, 22]], "smooth": false, "label": "酒馆内侧",
        "route": { "from": "酒馆门前", "to": "酒馆内侧",
          "steps": ["沿门口短路进店。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[22, 52], [18, 56]], "smooth": false, "label": "旅店门口",
        "route": { "from": "旅店巷", "to": "旅店门口",
          "steps": ["沿民居外的短巷走到旅店门口。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[16, 40], [12, 34]], "smooth": false, "label": "镇左行商人",
        "route": { "from": "西侧镇口", "to": "镇左行商人",
          "steps": ["从进城后的坡旁走上方短路，找镇左边行商人。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[37, 28], [36, 32]], "smooth": false, "label": "老婆婆",
        "route": { "from": "酒馆左侧街", "to": "老婆婆",
          "steps": ["从左侧小巷下行，找可打听消息的老婆婆。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[69, 26], [72, 30]], "smooth": false, "label": "武器商人",
        "route": { "from": "商业主街上段", "to": "武器商人",
          "steps": ["在东侧店群旁的小道找可用路途指令的武器商人。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "minor", "pts": [[30, 48], [24, 46]], "smooth": false, "label": "隐藏道具一带",
        "route": { "from": "旅店北侧", "to": "隐藏道具一带",
          "steps": ["从旅店巷转向北侧角落；先打听对应信息再搜查。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      },
      { "kind": "bridge", "pts": [[94, 51], [92, 58]], "smooth": false, "label": "栈桥",
        "route": { "from": "码头陆上起点", "to": "码头船只",
          "steps": ["沿栈桥步行到停船处。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 40], "to": "west_grandport_coast", "label": "往西格兰波特海道", "lp": "r" },
      { "kind": "exit", "at": [96, 4], "to": "grandport_markets", "label": "往摊贩街", "lp": "l" },
      { "kind": "npc", "at": [30, 27], "label": "寇蒂莉亚（楼梯上）", "npc": [5], "lp": "r" },
      { "kind": "tavern", "at": [46, 22], "label": "酒馆", "lp": "t" },
      { "kind": "chest_red", "at": [37, 22], "tr": [0], "lp": "l" },
      { "kind": "weapon", "at": [62, 18], "label": "武器防具店", "lp": "t" },
      { "kind": "item", "at": [41, 45], "label": "道具店", "lp": "b" },
      { "kind": "inn", "at": [18, 56], "label": "旅店", "lp": "b" },
      { "kind": "npc", "at": [12, 34], "label": "行商人（镇子左侧）", "npc": [4], "lp": "t" },
      { "kind": "npc", "at": [56, 40], "label": "饰品杂货商人", "npc": [0], "lp": "b" },
      { "kind": "npc", "at": [36, 32], "label": "老婆婆", "npc": [1], "lp": "r" },
      { "kind": "npc", "at": [72, 30], "label": "武器商人", "npc": [2], "lp": "r" },
      { "kind": "npc", "at": [80, 20], "label": "剑斗用品商人", "npc": [3], "lp": "b" },
      { "kind": "hidden", "at": [24, 46], "label": "神官等（隐藏道具）", "npc": [6], "lp": "l" },
      { "kind": "ship", "at": [92, 58], "label": "码头船只", "lp": "l" },
      { "kind": "save", "at": [23, 39], "label": "镇口存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 格兰波特镇口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0810.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "城镇主街、摊贩街入口和酒馆箱以城镇图及逐箱资料核对；临海码头位置为相对示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [30, 38], "roads": [0, 1, 2, 8], "note": "镇口广场通上街、旅店及寇蒂莉亚站的楼梯。" }
    ]
  },
  "grandport_markets": {
    "theme": "city",
    "size": [126, 74],
    "note": "摊贩街北端换区进入拍卖场。与展台相对的后方有左右两只红箱，左侧出口剧情开放后通格兰波特地下水道。市场西边有海滩和小教堂，东边的货物堆及码头均可步行抵达。",
    "zones": [
      { "kind": "sand", "poly": [[4, 22], [22, 24], [26, 40], [30, 58], [20, 64], [2, 62]], "label": "西侧海滩" },
      { "kind": "deck", "rect": [74, 48, 22, 8], "label": "市场码头" },
      { "kind": "water", "poly": [[0, 22], [3, 21], [5, 28], [4, 36], [4, 42], [3, 53], [4, 62], [0, 68]], "label": "教堂外海" },
      { "kind": "water", "poly": [[84, 60], [91, 55], [100, 50], [100, 70], [66, 70], [75, 64]], "label": "市场码头水面" },
      { "kind": "plaza", "rect": [31, 29, 51, 26], "label": "摊贩街" },
      { "kind": "building", "rect": [86, 5, 36, 23], "label": "大拍卖场" }
    ],
    "paths": [
      { "kind": "main", "pts": [[30, 70], [32, 60], [36, 48], [42, 45], [50, 40]], "smooth": false, "label": "镇口至摊贩街",
        "route": { "from": "格兰波特", "to": "摊贩街中央广场",
          "steps": ["从南边入口进市场，沿主道走到露天商铺的中央。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "main", "pts": [[50, 40], [50, 32], [50, 22]], "smooth": false, "label": "市场北路至拍卖场",
        "route": { "from": "市场中央广场", "to": "拍卖场外门槛",
          "steps": ["沿市场北边主路走到拍卖行的入口。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "main", "pts": [[50, 22], [50, 16], [67, 12], [79, 12], [89, 16], [98, 20], [101, 22]], "smooth": false, "label": "进入拍卖场展示会舞台",
        "route": { "from": "拍卖场换区门槛", "to": "拍卖场展示会舞台",
          "steps": ["进场后沿中央通道走到舞台及主要剧情地点。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[101, 22], [97, 18], [91, 15]], "smooth": false, "label": "展厅左侧",
        "route": { "from": "拍卖场大厅", "to": "展厅左侧",
          "steps": ["从大厅向左离开中央通道，走到左侧出场方向。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "main", "pts": [[91, 15], [88, 12], [84, 9]], "smooth": false, "label": "拍卖场左出口通水道",
        "route": { "from": "展厅左侧", "to": "格兰波特地下水道",
          "steps": ["从拍卖场左边的出口换区进入地下水道，特蕾莎第4章推进后开放。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[91, 15], [94, 10], [101, 9]], "smooth": false, "label": "拍卖场后方左箱",
        "route": { "from": "拍卖场大厅左侧", "to": "25,000叶红箱",
          "steps": ["朝室内后方去，在并排两只红箱的左边开箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[101, 22], [110, 19], [111, 14], [107, 9]], "smooth": false, "label": "拍卖场后方右箱",
        "route": { "from": "拍卖场展台", "to": "后方右侧红箱",
          "steps": ["由展厅内另一条过道到后墙，打开并排两箱中右边的一只。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[36, 48], [22, 46]], "smooth": false, "label": "往西侧海滩",
        "route": { "from": "市场外广场", "to": "西侧海滩坡",
          "steps": ["从市场西部向海滩走，到教堂台阶和海岸的分岔。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "stairs", "pts": [[22, 46], [16, 42], [14, 40]], "smooth": false, "label": "通往教堂的阶梯",
        "route": { "from": "海滩坡岔口", "to": "小教堂台阶顶端普通箱",
          "steps": ["沿教堂前一段阶梯上行，顶端有宝箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[22, 46], [12, 49], [8, 50], [6, 44], [5, 37], [5, 32]], "smooth": false, "label": "教堂外海滩",
        "route": { "from": "海滩坡岔口", "to": "教堂以左海滩红箱",
          "steps": ["沿教堂左侧的干沙绕海岸找红箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[50, 40], [58, 44], [66, 48], [72, 50], [80, 52]], "smooth": false, "label": "市场东南通码头",
        "route": { "from": "中央市场", "to": "东侧码头货区",
          "steps": ["穿过东南商摊，到码头旁货物区。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 52], [93, 52]], "smooth": false, "label": "码头右侧货物堆",
        "route": { "from": "码头货区", "to": "右边货物堆普通箱",
          "steps": ["在市场码头右边的一堆货物里查看宝箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[50, 22], [44, 24]], "smooth": false, "label": "非正规商人",
        "route": { "from": "拍卖场外门槛", "to": "非正规商人",
          "steps": ["在进场前的市场侧边找到可交易的非正规商人。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[101, 22], [100, 25], [96, 24]], "smooth": false, "label": "展示会舞台左侧",
        "route": { "from": "展示会舞台", "to": "管家吉尔",
          "steps": ["到展台左侧，根据剧情找到吉尔。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[101, 22], [106, 25], [111, 24]], "smooth": false, "label": "展示会舞台右侧",
        "route": { "from": "展示会舞台", "to": "温德姆",
          "steps": ["在展台右侧按章节进度与温德姆交谈。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[44, 24], [40, 34]], "smooth": false, "label": "诡异的古董商",
        "route": { "from": "非正规商人附近", "to": "诡异的古董商",
          "steps": ["沿市场墙边回到商人一带，在古董摊附近交互。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 40], [60, 34]], "smooth": false, "label": "宝石匠",
        "route": { "from": "中央市场", "to": "宝石匠",
          "steps": ["从露店中间往东，找出售饰品的宝石匠。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 45], [40, 42]], "smooth": false, "label": "长柄武器摊位",
        "route": { "from": "中央市场西侧", "to": "长柄武器商人",
          "steps": ["从南口主街分到西侧摊位。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 45], [45, 49]], "smooth": false, "label": "弓商人",
        "route": { "from": "中央市场西侧", "to": "弓商人",
          "steps": ["沿中部摊位旁的短道走到弓商人处。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[58, 44], [56, 49]], "smooth": false, "label": "舞娘服商人",
        "route": { "from": "中央市场东侧", "to": "舞娘服商人",
          "steps": ["从东边商业通道转向南侧的服装摊位。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 52], [84, 56]], "smooth": false, "label": "卢·曼所在的栈桥口",
        "route": { "from": "码头货区", "to": "卢·曼所在的栈桥口",
          "steps": ["在东侧岸上沿短路走到码头入口。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "bridge", "pts": [[84, 56], [90, 65]], "smooth": false, "label": "栈桥",
        "route": { "from": "栈桥口", "to": "港口船只",
          "steps": ["沿木栈道步行到停泊处。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[14, 40], [20, 30]], "smooth": false, "label": "卡拉戈沙的女子",
        "route": { "from": "小教堂外侧", "to": "卡拉戈沙的女子",
          "steps": ["从台阶顶端向内侧绕，找到女子进行支线交互。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[8, 50], [12, 54]], "smooth": false, "label": "好狗狗",
        "route": { "from": "西海滩外沿", "to": "好狗狗",
          "steps": ["沿海滩向东找狗，根据支线使用路途指令。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      },
      { "kind": "minor", "pts": [[72, 50], [74, 44]], "smooth": false, "label": "打听后的隐藏道具",
        "route": { "from": "码头商道", "to": "打听后的隐藏道具",
          "steps": ["从码头商道向北，到市场内的隐藏提示位置调查。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [30, 70], "to": "grandport", "label": "往格兰波特（镇口）", "lp": "r", "dir": "西南" },
      { "kind": "exit", "at": [84, 9], "to": "grandport_sewers", "label": "往地下水道", "lp": "r", "dir": "西" },
      { "kind": "chest", "at": [14, 40], "tr": [0], "lp": "r" },
      { "kind": "chest_red", "at": [5, 32], "tr": [1], "lp": "t" },
      { "kind": "chest", "at": [93, 52], "tr": [2], "lp": "l" },
      { "kind": "chest_red", "at": [101, 9], "tr": [3], "label": "25,000叶", "lp": "r" },
      { "kind": "chest_red", "at": [107, 9], "tr": [4], "lp": "r" },
      { "kind": "npc", "at": [53, 24], "label": "拍卖行卫兵", "npc": [0], "lp": "r" },
      { "kind": "npc", "at": [44, 24], "label": "非正规商人", "npc": [5], "lp": "l" },
      { "kind": "npc", "at": [96, 24], "label": "管家吉尔", "npc": [1], "lp": "l" },
      { "kind": "npc", "at": [111, 24], "label": "温德姆", "npc": [2], "lp": "r" },
      { "kind": "npc", "at": [40, 34], "label": "诡异的古董商", "npc": [3], "lp": "l" },
      { "kind": "npc", "at": [60, 34], "label": "宝石匠", "npc": [4], "lp": "r" },
      { "kind": "npc", "at": [40, 42], "label": "长柄武器商人", "npc": [6], "lp": "l" },
      { "kind": "npc", "at": [60, 42], "label": "短剑商人", "npc": [7], "lp": "r" },
      { "kind": "npc", "at": [45, 49], "label": "弓商人", "npc": [8], "lp": "b" },
      { "kind": "npc", "at": [56, 49], "label": "舞娘服商人", "npc": [9], "lp": "b" },
      { "kind": "npc", "at": [50, 30], "label": "镇民（新武器情报）", "npc": [12], "lp": "r" },
      { "kind": "item", "at": [54, 42], "label": "商人摊位（高级回复品/精灵石）", "lp": "b" },
      { "kind": "npc", "at": [72, 12], "label": "日记伯伯英格", "npc": [13], "lp": "r" },
      { "kind": "npc", "at": [84, 56], "label": "卢·曼/港口的盗贼", "npc": [14], "lp": "b" },
      { "kind": "ship", "at": [90, 65], "label": "港口船只", "lp": "l" },
      { "kind": "npc", "at": [20, 30], "label": "卡拉戈沙的女子", "npc": [15], "lp": "r" },
      { "kind": "npc", "at": [12, 54], "label": "好狗狗", "npc": [16], "lp": "r" },
      { "kind": "npc", "at": [26, 56], "label": "海滩边商人", "npc": [10], "lp": "r" },
      { "kind": "npc", "at": [30, 51], "label": "拍卖行客人", "npc": [11], "lp": "l" },
      { "kind": "hidden", "at": [74, 44], "label": "打听隐藏道具", "npc": [17], "lp": "r" },
      { "kind": "landmark", "at": [67, 12], "label": "换区进入拍卖场", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 格兰波特露店街与大拍卖场", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0811.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "市场与拍卖场拆成两块，两个红箱依据室内布局校对；海岸、码头及摊贩位置为相对示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [50, 40], "roads": [0, 1, 10, 16], "note": "北去拍卖场，东南去市场码头。" }
    ]
  },
  "grandport_sewers": {
    "theme": "dungeon",
    "size": [120, 70],
    "note": "从拍卖场进入前半段，走过桥后可下桥底低路或走北边铁栅栏支路。第二个存档点之后，经上、下两个入口进后半段。后半沿火把、阶梯与岩壁暗道取箱，最后走瀑布旁通道进入埃斯梅拉达的平台。",
    "zones": [
      { "kind": "room", "rect": [62, 0, 58, 70], "label": "前半段" },
      { "kind": "room", "rect": [0, 0, 60, 70], "label": "后半段" },
      { "kind": "room", "rect": [0, 54, 22, 16], "label": "瀑布石柱平台" },
      { "kind": "wall", "rect": [60, 0, 2, 70] },
      { "kind": "water", "poly": [[92, 12], [95, 12], [94, 23], [94, 26], [95, 32], [97, 34], [99, 41], [98, 53], [96, 57], [90, 58], [87, 56], [86, 49], [88, 44], [89, 41], [92, 36], [92, 32], [91.5, 29], [91.5, 24], [92, 19]], "label": "桥下与停船水域" },
      { "kind": "water", "poly": [[0, 45], [6, 46], [10, 50], [9, 55], [6, 64], [8, 70], [0, 70]], "label": "后半瀑布下方" }
    ],
    "paths": [
      { "kind": "main", "pts": [[118, 14], [108, 14]], "smooth": false, "label": "入口楼梯顶",
        "route": { "from": "格兰波特拍卖场", "to": "入口楼梯顶",
          "steps": ["经拍卖场左出口到下水道入口，往楼梯口走。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "stairs", "pts": [[108, 14], [104, 26]], "smooth": false, "label": "入口下阶梯",
        "route": { "from": "入口楼梯顶", "to": "入口楼梯底",
          "steps": ["从拍卖场下来，走完整段楼梯，抵达可分去紫箱或主桥的低处。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "minor", "pts": [[104, 26], [114, 30], [116, 38]], "smooth": false, "label": "阶梯底部向东",
        "route": { "from": "入口楼梯底", "to": "万速匕首",
          "steps": ["第四支火把沿楼梯一路下到底，再往右靠墙取紫箱。"],
          "caution": "需带泰里翁。",
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[104, 26], [94, 26]], "smooth": false, "label": "第一座桥东端",
        "route": { "from": "入口楼梯底", "to": "第一座桥东端",
          "steps": ["循主路往西，走到第一座桥的桥头。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "bridge", "pts": [[94, 26], [90, 26], [86, 26]], "smooth": false, "label": "第一座桥上层桥面",
        "route": { "from": "第一座桥东端", "to": "第一座桥西端",
          "steps": ["沿上层桥面过水，过河才到可以沿低处折返的岔道。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "stairs", "pts": [[86, 26], [83, 32], [82, 38], [86, 39], [90, 36], [90, 26], [90, 22]], "smooth": false, "label": "下阶梯回到第一座桥底",
        "route": { "from": "第一座桥西端", "to": "桥底下的BP恢复的石榴（特大）",
          "steps": ["过桥后的第一处分岔向右，下阶梯折返到刚才走过的桥底。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[86, 26], [78, 22], [72, 16]], "smooth": false, "label": "第三支火把",
        "route": { "from": "第一座桥西端", "to": "第三支火把",
          "steps": ["由桥西仍走上方主路，沿岩壁走到有铁栅栏的火把处。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "minor", "pts": [[72, 16], [72, 6]], "smooth": false, "label": "第三支火把北侧",
        "route": { "from": "第三支火把", "to": "铁栅栏旁宝箱",
          "steps": ["从火把往北贴上侧墙走到铁栅栏，开普通箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[72, 6], [64, 4]], "smooth": false, "label": "左墙隐藏路",
        "route": { "from": "铁栅栏旁宝箱", "to": "帝国头盔",
          "steps": ["查看上一只箱左侧的墙，穿过隐藏路开红箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[72, 16], [66, 26], [70, 36]], "smooth": false, "label": "第二个存档点",
        "route": { "from": "第三支火把", "to": "第二个存档点",
          "steps": ["沿主路绕向靠近分区口的第二个存档点。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "stairs", "pts": [[70, 36], [74, 48], [70, 58], [76, 66]], "smooth": false, "label": "第二个存档点往下（阶梯底）",
        "route": { "from": "第二个存档点", "to": "阶梯底的风之精灵石（特大）",
          "steps": ["存档点朝下走，沿几段连续阶梯一直到底取箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[70, 36], [60, 24], [56, 20]], "smooth": false, "label": "后半段（上方入口）",
        "route": { "from": "第二个存档点", "to": "后半上方入口",
          "steps": ["循上面的通道进入后半段，上方连接处有一道短楼梯。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "minor", "pts": [[70, 36], [62, 48], [56, 52]], "smooth": false, "label": "后半段（下方入口）",
        "route": { "from": "第二个存档点", "to": "后半下方入口",
          "steps": ["循下面的通道进入后半段，可以先去下层取力之盾。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "stairs", "pts": [[56, 52], [50, 58]], "smooth": false, "label": "下区阶梯底",
        "route": { "from": "后半下方入口", "to": "下区阶梯底",
          "steps": ["由较低入口进入后，沿阶梯下到低台。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 58], [42, 62]], "smooth": false, "label": "下阶梯向左",
        "route": { "from": "下区阶梯底", "to": "力之盾",
          "steps": ["到阶梯底朝左走，在低台尽头打开红箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[56, 20], [50, 22]], "smooth": false, "label": "上区短阶梯底",
        "route": { "from": "后半上方入口", "to": "上区短阶梯底",
          "steps": ["刚进上方入口就向下，走过那一段短楼梯。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 22], [44, 20]], "smooth": false, "label": "下短阶梯向左",
        "route": { "from": "上区短阶梯底", "to": "雷之精灵石（大）",
          "steps": ["在刚下楼梯处转左，到靠墙的普通箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[56, 20], [48, 28], [38, 38]], "smooth": false, "label": "后半第二支火把",
        "route": { "from": "后半上方入口", "to": "后半第二支火把",
          "steps": ["沿上层主路进入后半，在第二支火把处接中央路线。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "main", "pts": [[56, 52], [46, 46], [38, 38]], "smooth": false, "label": "后半第二支火把的会合处",
        "route": { "from": "后半下方入口", "to": "后半第二支火把的会合处",
          "steps": ["从下方入口沿主路往里走，与上方入口线路在中央处会合。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "stairs", "pts": [[38, 38], [30, 30], [26, 24]], "smooth": false, "label": "第二支火把左侧上阶梯",
        "route": { "from": "后半第二支火把", "to": "拱门后HP/SP恢复的果酱",
          "steps": ["朝火把左侧上阶梯，到了高处向左绕到拱门背后。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[26, 24], [18, 22]], "smooth": false, "label": "左墙隐藏斜坡",
        "route": { "from": "拱门后红箱", "to": "灾厄骑枪",
          "steps": ["在HP/SP恢复的果酱箱旁的左墙找隐藏斜坡，上去再开红箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[38, 38], [30, 46]], "smooth": false, "label": "后半第三支火把",
        "route": { "from": "后半第二支火把", "to": "后半第三支火把",
          "steps": ["沿主路去下一支火把；低处岔路可找壁后宝箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "stairs", "pts": [[30, 46], [26, 52]], "smooth": false, "label": "下行阶梯分口",
        "route": { "from": "后半第三支火把", "to": "下行阶梯分口",
          "steps": ["沿头两段阶梯下行，到第三段前的路口。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "stairs", "pts": [[26, 52], [22, 58]], "smooth": false, "label": "下两段阶梯",
        "route": { "from": "下行阶梯分口", "to": "阶梯下层",
          "steps": ["从第三段继续下降后，可原路折回，在阶梯岔口找墙缝。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "hidden", "pts": [[26, 52], [34, 56], [36, 58]], "smooth": false, "label": "穿过右墙",
        "route": { "from": "第三段阶梯前路口", "to": "龙姬之衣",
          "steps": ["在下过两段阶梯后穿右墙，沿背后的通路开红箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[30, 46], [18, 44]], "smooth": false, "label": "后半第四支火把",
        "route": { "from": "后半第三支火把", "to": "后半第四支火把",
          "steps": ["沿主路西行到通瀑布的岔口，火把左边的货物堆有箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "stairs", "pts": [[18, 44], [10, 40], [8, 34]], "smooth": false, "label": "大路前向左上阶梯",
        "route": { "from": "第四支火把的瀑布岔口", "to": "阶梯顶HP恢复的葡萄（大）",
          "steps": ["到瀑布大路前先向左，翻上阶梯，在高处取普通箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[18, 44], [16, 49], [14, 56], [10, 62]], "smooth": false, "label": "瀑布旁的大路",
        "route": { "from": "瀑布岔口", "to": "埃斯梅拉达白柱平台",
          "steps": ["循临瀑布的主路，经过白色石柱到战斗平台。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "bridge", "pts": [[90, 36], [91, 43], [93, 50]], "smooth": false, "label": "大船栈道",
        "route": { "from": "第一座桥下低路", "to": "停泊的大船",
          "steps": ["从桥下陆路沿岸边通道到栈桥，走栈桥接近大船。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }]
        }
      },
      { "kind": "minor", "pts": [[18, 44], [15, 45], [12, 48]], "smooth": false, "label": "第四支火把左边货物堆",
        "route": { "from": "第四支火把", "to": "货物堆复活的橄榄（特大）",
          "steps": ["看火把偏左的补给品堆，在里面找普通箱。"],
          "sources": [{ "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [118, 14], "to": "grandport_markets", "label": "往拍卖行", "lp": "l" },
      { "kind": "save", "at": [100, 26], "label": "存档点", "lp": "b" },
      { "kind": "chest_purple", "at": [116, 38], "tr": [3], "lp": "l" },
      { "kind": "chest", "at": [90, 22], "tr": [0], "lp": "r" },
      { "kind": "landmark", "at": [72, 16], "label": "第三支火把（铁栅栏）", "lp": "r" },
      { "kind": "chest", "at": [72, 6], "tr": [1], "lp": "r" },
      { "kind": "chest_red", "at": [64, 4], "tr": [2], "lp": "l" },
      { "kind": "save", "at": [70, 36], "label": "第二个存档点", "lp": "r" },
      { "kind": "ship", "at": [93, 50], "label": "停泊的大船", "lp": "r" },
      { "kind": "chest", "at": [76, 66], "tr": [4], "lp": "r" },
      { "kind": "chest_red", "at": [42, 62], "tr": [5], "lp": "l" },
      { "kind": "chest", "at": [44, 20], "tr": [6], "lp": "t" },
      { "kind": "landmark", "at": [38, 38], "label": "火把②（后半）", "lp": "r" },
      { "kind": "chest_red", "at": [26, 24], "tr": [7], "lp": "r" },
      { "kind": "chest_red", "at": [18, 22], "tr": [8], "lp": "l" },
      { "kind": "landmark", "at": [30, 46], "label": "火把③（后半）", "lp": "b" },
      { "kind": "chest_red", "at": [36, 58], "tr": [9], "lp": "r" },
      { "kind": "landmark", "at": [18, 44], "label": "火把④（后半）", "lp": "t" },
      { "kind": "chest", "at": [8, 34], "tr": [10], "lp": "r" },
      { "kind": "chest", "at": [12, 48], "tr": [11], "lp": "l" },
      { "kind": "boss", "at": [10, 62], "label": "埃斯梅拉达", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 格兰波特地下水道前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0812.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "以逐箱资料和分区图核对两个入口、桥上与桥下、瀑布缠绕处；水域与岸线为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [70, 36], "roads": [9, 10, 11, 12], "note": "第二个存档点，向下去阶梯底宝箱，向西走两个后半段入口。" },
      { "label": "B", "at": [38, 38], "roads": [17, 18, 19, 21], "note": "后半区域会合；火把左侧上阶梯去拱门背后，往南继续主路。" }
    ],
    "crossings": [
      { "at": [90, 26], "over": 4, "under": 5, "note": "上层是入洞后过的桥面；下层须从桥西侧下阶梯回绕后才能到。", "labelAt": [96, 20] }
    ]
  }
});
