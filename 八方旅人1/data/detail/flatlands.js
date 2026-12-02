OT2.addDetail("flatlands", {
  "atlasdam": {
    "theme": "city",
    "size": [120, 84],
    "note": "从东门进入城下町，穿过广场向北换区到王城前。王城前左边是图书馆，右边上坡是学院，右边低路通地下研究室。王城大门在北端；进门分左右两翼，左边并排三箱，右边一箱。",
    "zones": [
      { "kind": "building", "rect": [32, 2, 57, 19], "label": "王城" },
      { "kind": "building", "rect": [10, 24, 21, 14], "label": "王立图书馆" },
      { "kind": "building", "rect": [82, 23, 22, 14], "label": "王立学院" },
      { "kind": "building", "rect": [37, 57, 12, 8], "label": "酒馆" },
      { "kind": "building", "rect": [15, 61, 12, 8], "label": "武器防具店" },
      { "kind": "building", "rect": [95, 58, 12, 8], "label": "旅店" }
    ],
    "paths": [
      { "kind": "main", "pts": [[116, 74], [106, 73], [98, 73], [81, 72], [60, 71], [46, 71], [21, 72], [8, 72]], "smooth": false, "label": "城下町主街",
        "route": { "from": "东门", "to": "城下町西端",
          "steps": ["从东门沿街向西，经过道具店路口和中央广场，到武器防具店一带。"],
          "sources": [{ "label": "Hrs-Game · 阿特拉斯达姆城下町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0700.html" }]
        }
      },
      { "kind": "stairs", "pts": [[60, 71], [60, 62], [60, 55], [60, 48]], "smooth": false, "label": "去王城前的北口",
        "route": { "from": "城下町中央广场", "to": "王城前",
          "steps": ["走城下町北口的台阶，过换区口进入王城前，走中央大道到王城入口路口。"],
          "sources": [{ "label": "Hrs-Game · 王城前、王立学院及图书馆", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0701.html" }]
        }
      },
      { "kind": "main", "pts": [[28, 37], [37, 45], [60, 48], [75, 46], [85, 39], [91, 35]], "smooth": false, "label": "王城前东西两侧",
        "route": { "from": "王立图书馆", "to": "王立学院",
          "steps": ["由左侧图书馆出来，穿过王城前中央路，上右侧坡到学院。"],
          "sources": [{ "label": "Hrs-Game · 王城前、王立学院及图书馆", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0701.html" }]
        }
      },
      { "kind": "main", "pts": [[60, 48], [60, 36], [61, 26], [61, 16]], "smooth": false, "label": "进王城正门",
        "route": { "from": "王城前", "to": "王城门内大厅",
          "steps": ["走北面的正门换区，进门来到左右两翼的分岔。"],
          "sources": [{ "label": "Hrs-Game · 王城前、王立学院及图书馆", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0701.html" }, { "label": "Hrs-Game · 阿特拉斯达姆王城", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0702.html" }]
        }
      },
      { "kind": "minor", "pts": [[61, 16], [47, 15], [39, 15], [34, 15], [32, 15]], "smooth": false, "label": "王城西翼",
        "route": { "from": "王城门内大厅", "to": "西翼三只宝箱",
          "steps": ["进王城后沿地面左侧走，将并排的三只宝箱一起取走。"],
          "sources": [{ "label": "Hrs-Game · 阿特拉斯达姆王城", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0702.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[61, 16], [74, 15], [87, 16], [88, 12]], "smooth": false, "label": "王城东翼",
        "route": { "from": "王城门内大厅", "to": "东翼宝箱",
          "steps": ["进王城后沿地面右侧绕到右侧卫兵旁，取该侧唯一宝箱。"],
          "sources": [{ "label": "Hrs-Game · 阿特拉斯达姆王城", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0702.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[60, 55], [77, 55], [91, 54], [103, 52]], "smooth": false, "label": "王城前右侧低路",
        "route": { "from": "王城前南口", "to": "地下研究室入口",
          "steps": ["从城下町上来后，沿右手低路走到尽头；赛拉斯第1章开放。"],
          "sources": [{ "label": "Hrs-Game · 王城前、王立学院及图书馆", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0701.html" }]
        }
      },
      { "kind": "minor", "pts": [[46, 71], [43, 66]], "smooth": false, "label": "酒馆",
        "route": { "from": "城下町中部", "to": "酒馆",
          "steps": ["从中央广场沿左上侧短街走进酒馆。"],
          "sources": [{ "label": "Hrs-Game · 阿特拉斯达姆城下町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0700.html" }]
        }
      },
      { "kind": "minor", "pts": [[98, 73], [101, 67]], "smooth": false, "label": "旅店",
        "route": { "from": "城下町东段", "to": "旅店",
          "steps": ["从东门进城后先沿靠北短路到旅店。"],
          "sources": [{ "label": "Hrs-Game · 阿特拉斯达姆城下町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0700.html" }]
        }
      },
      { "kind": "minor", "pts": [[21, 72], [21, 67]], "smooth": false, "label": "武器防具店",
        "route": { "from": "城下町西段", "to": "武器防具店",
          "steps": ["沿主街西行，在酒馆以西走到武器防具店门口。"],
          "sources": [{ "label": "Hrs-Game · 阿特拉斯达姆城下町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0700.html" }]
        }
      },
      { "kind": "minor", "pts": [[81, 72], [76, 68]], "smooth": false, "label": "道具店",
        "route": { "from": "城下町中央广场", "to": "道具店",
          "steps": ["朝东走到道具店门前的短路尽头。"],
          "sources": [{ "label": "Hrs-Game · 阿特拉斯达姆城下町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0700.html" }]
        }
      },
      { "kind": "minor", "pts": [[106, 73], [108, 81]], "smooth": false, "label": "东南巷",
        "route": { "from": "东门内侧", "to": "东南巷民居",
          "steps": ["沿入口内侧向南到底，到可疑的放贷人所在的巷口。"],
          "sources": [{ "label": "Hrs-Game · 阿特拉斯达姆城下町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0700.html" }]
        }
      },
      { "kind": "minor", "pts": [[106, 73], [109, 67]], "smooth": false, "label": "东门守卫",
        "route": { "from": "东门内侧", "to": "城门守卫",
          "steps": ["沿城门内侧绕上街角，找到守卫。"],
          "sources": [{ "label": "Hrs-Game · 阿特拉斯达姆城下町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0700.html" }]
        }
      },
      { "kind": "minor", "pts": [[28, 37], [22, 35], [17, 31]], "smooth": false, "label": "图书馆内",
        "route": { "from": "图书馆入口", "to": "馆内梅赛德斯",
          "steps": ["过图书馆门槛，进馆与梅赛德斯交谈。"],
          "sources": [{ "label": "Hrs-Game · 王城前、王立学院及图书馆", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0701.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [116, 74], "to": "east_atlasdam_flats", "label": "东门", "lp": "t" },
      { "kind": "exit", "at": [103, 52], "to": "subterranean_study", "label": "地下研究室入口", "lp": "r", "note": "赛拉斯第1章开始前入口被木板封住。" },
      { "kind": "chest", "at": [32, 15], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [34, 15], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [39, 15], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [87, 16], "tr": [3], "lp": "b" },
      { "kind": "npc", "at": [73, 15], "label": "王城卫兵", "npc": [2], "lp": "t" },
      { "kind": "npc", "at": [88, 12], "label": "小偷男孩", "npc": [4], "lp": "r" },
      { "kind": "npc", "at": [57, 27], "label": "王城前卫兵", "npc": [3], "lp": "l" },
      { "kind": "npc", "at": [17, 31], "label": "梅赛德斯（图书馆）", "npc": [6], "lp": "b" },
      { "kind": "guild", "at": [91, 35], "label": "王立学院", "lp": "b" },
      { "kind": "tavern", "at": [43, 66], "label": "酒馆", "npc": [0], "lp": "t" },
      { "kind": "npc", "at": [29, 72], "label": "带徽章的醉汉", "npc": [5], "lp": "b" },
      { "kind": "inn", "at": [101, 67], "label": "旅店", "lp": "l" },
      { "kind": "weapon", "at": [21, 67], "label": "武器防具店", "lp": "t" },
      { "kind": "item", "at": [76, 68], "label": "道具店", "lp": "l" },
      { "kind": "save", "at": [112, 74], "label": "入口存档点", "lp": "b" },
      { "kind": "npc", "at": [109, 67], "label": "城门守卫", "npc": [7], "lp": "t" },
      { "kind": "npc", "at": [108, 81], "label": "可疑的放贷人", "npc": [1], "lp": "l", "note": "旁边是教师提拉奇亚（支线「教师提拉奇亚（1）」）。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 阿特拉斯达姆城下町", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0700.html" },
      { "label": "Hrs-Game · 王城前、王立学院及图书馆", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0701.html" },
      { "label": "Hrs-Game · 阿特拉斯达姆王城", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0702.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "分别对照城下町、王城前和王城三张图。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [60, 48], "roads": [1, 2, 3], "note": "北去王城，西去图书馆，东沿坡去学院。" },
      { "label": "B", "at": [61, 16], "roads": [3, 4, 5], "note": "进王城后分左右两翼，左三箱，右一箱。" }
    ]
  },
  "subterranean_study": {
    "theme": "cave",
    "size": [112, 75],
    "note": "入口南侧岔路向左可拿HP恢复的葡萄，向右上坡后可拿沉默治疗药草。洞中分清挂灯岔口、斜坡后暗径与商人旁楼梯。罗素、旧硬币与光之精灵石都从上层存档点一带前往。",
    "zones": [
      { "kind": "room", "rect": [50, 3, 25, 11], "label": "罗素的研究室" }
    ],
    "paths": [
      { "kind": "main", "pts": [[55, 70], [55, 64], [70, 62], [82, 60], [86, 55], [83, 50], [70, 52], [52, 52], [39, 49], [31, 45], [27, 41], [28, 35]], "smooth": false, "label": "洞口至挂灯岔路",
        "route": { "from": "学院下方洞口", "to": "挂灯岔路",
          "steps": ["进洞在南岔口往东，沿路上坡到第一个火把附近的岔口", "从上坡岔口往西，贴通道继续向北到挂灯的分岔"],
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[55, 64], [44, 64], [35, 64], [27, 61], [22, 56], [15, 59]], "smooth": false, "label": "入口左侧死路",
        "route": { "from": "洞口南岔口", "to": "HP恢复的葡萄",
          "steps": ["入洞不久向左沿短道走到底开箱。"],
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[83, 50], [86, 46], [88, 42]], "smooth": false, "label": "第一斜坡北端",
        "route": { "from": "第一斜坡上方岔口", "to": "沉默治疗药草",
          "steps": ["入口向右上坡，见挂在头顶的灯串继续走直线，到通道尽头取箱。"],
          "sources": [{ "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[28, 35], [27, 29], [27, 26], [22, 24], [18, 22], [18, 19], [22, 17], [28, 18], [30, 21], [25, 24]], "smooth": false, "label": "北洞石柱回弯",
        "route": { "from": "挂灯岔路", "to": "SP恢复的李子",
          "steps": ["在挂灯岔路继续向北，绕过洞内岩柱，在绕回来的通道尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[27, 29], [34, 29], [44, 30], [51, 32], [57, 32], [58, 36]], "smooth": false, "label": "上坡背面的岩缝",
        "route": { "from": "挂灯岔路北侧", "to": "疾风之服暗径转弯",
          "steps": ["从挂灯岔路稍向北，沿斜坡背面向右找出入口，穿入右侧岩缝。"],
          "sources": [{ "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[58, 36], [58, 43]], "smooth": false, "label": "疾风之服藏箱台",
        "route": { "from": "斜坡后岩缝尽头", "to": "疾风之服",
          "steps": ["沿岩缝继续向南进入小平台，打开红箱取得疾风之服。"],
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[28, 35], [38, 34], [49, 36], [58, 36], [66, 34], [75, 31]], "smooth": false, "label": "灯笼东路",
        "route": { "from": "挂灯岔路", "to": "商人楼梯前",
          "steps": ["由挂灯岔路向右走到楼梯脚。"],
          "caution": "中央暗径经过主廊附近，仍沿各自通道走。",
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[75, 31], [84, 33], [93, 33], [104, 33]], "smooth": false, "label": "楼梯前东侧死路",
        "route": { "from": "商人楼梯脚", "to": "黑暗治疗药草",
          "steps": ["到楼梯脚后继续朝东，短道尽头有黑暗治疗药草。"],
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[75, 31], [73, 25], [68, 23], [58, 26], [48, 25], [39, 26]], "smooth": false, "label": "商人前楼梯",
        "route": { "from": "东路楼梯脚", "to": "旅行商人",
          "steps": ["由岔口上楼，沿回弯通道向西走到旅行商人处。"],
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[39, 26], [40, 21], [44, 18], [54, 18]], "smooth": false, "label": "存档点前通道",
        "route": { "from": "旅行商人", "to": "上层岔口",
          "steps": ["从旅行商人继续向前，到存档点后朝东走至岔口。"],
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[44, 18], [41, 16], [39, 13], [36, 9], [29, 8]], "smooth": false, "label": "旧硬币弯道",
        "route": { "from": "上层存档点", "to": "旧硬币",
          "steps": ["到存档点附近后走左上方弯道，尽头是旧硬币。"],
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[64, 14], [73, 15], [82, 16], [87, 16]], "smooth": false, "label": "研究室东侧缓坡",
        "route": { "from": "研究室下方岔口", "to": "东侧缓坡脚",
          "steps": ["从岔口绕过通往罗素的北路，向东走后下短坡。"],
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[87, 16], [93, 17]], "smooth": false, "label": "光之精灵石平台",
        "route": { "from": "东侧缓坡脚", "to": "光之精灵石",
          "steps": ["下坡到东侧小平台开箱。"],
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[54, 18], [64, 14], [64, 8]], "smooth": false, "label": "罗素的研究室",
        "route": { "from": "上层岔口", "to": "罗素",
          "steps": ["从存档点一侧向东北走，在岔口转上北道，与罗素交谈进入战斗。"],
          "sources": [{ "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [55, 70], "to": "atlasdam", "label": "往阿特拉斯达姆（学院）", "lp": "r", "dir": "南" },
      { "kind": "chest", "at": [15, 59], "tr": [0], "lp": "t" },
      { "kind": "chest", "at": [88, 42], "tr": [1], "lp": "t" },
      { "kind": "chest", "at": [25, 24], "tr": [2], "lp": "b" },
      { "kind": "chest_red", "at": [58, 43], "tr": [3], "lp": "b", "note": "从挂灯岔路北侧绕进斜坡后方的岩缝。" },
      { "kind": "chest", "at": [104, 33], "tr": [4], "lp": "t" },
      { "kind": "chest_red", "at": [29, 8], "tr": [5], "lp": "t" },
      { "kind": "chest", "at": [93, 17], "tr": [6], "lp": "t" },
      { "kind": "landmark", "at": [28, 35], "label": "灯笼岔路", "lp": "l" },
      { "kind": "save", "at": [44, 18], "label": "存档点", "lp": "t" },
      { "kind": "peddler", "at": [39, 26], "label": "旅行商人", "npc": [0], "lp": "t" },
      { "kind": "boss", "at": [64, 8], "label": "罗素", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 地下研究室攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0703.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "TrueAchievements · 赛拉斯第一章实走", "url": "https://www.trueachievements.com/game/Octopath-Traveler/walkthrough/3" }
    ],
    "reviewNote": "已对照洞窟攻略图和逐箱实走，包括疾风之服的暗径和上层三条走向。道路和图点坐标为相对示意。",
    "junctions": [],
    "crossings": [
      { "at": [58, 36], "over": 7, "under": 6, "note": "暗径与主廊上下错开", "labelAt": [66, 42] }
    ]
  },
  "east_atlasdam_flats": {
    "theme": "field",
    "size": [112, 68],
    "note": "从城门向东到存档点附近的分岔，北侧窄道接北平原。下方山路沿几个回头弯到北利布尔泰德海道；SP恢复的李子在存档点下，500 叶在东侧回弯尽头。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[5, 19], [31, 19], [47, 19], [55, 21], [61, 21]], "smooth": false, "label": "阿特拉斯达姆城门到存档点",
        "route": { "from": "阿特拉斯达姆出口", "to": "存档点岔路 A",
          "steps": ["出城后沿笔直的道路向东，在山壁折弯处到存档点。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "main", "pts": [[61, 21], [66, 14], [67, 6]], "smooth": false, "label": "存档点以北通北平原",
        "route": { "from": "存档点岔路 A", "to": "北阿特拉斯达姆平原出口",
          "steps": ["从岔路往北沿窄道直上。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "main", "pts": [[61, 21], [68, 23], [77, 26], [96, 30], [100, 34], [93, 36], [80, 38], [74, 43], [81, 45], [71, 49]], "smooth": false, "label": "东侧山路回绕往海道",
        "route": { "from": "存档点岔路 A", "to": "南侧回弯 B",
          "steps": ["从存档点往右，沿坡折返，再循回弯走到地图南侧。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "minor", "pts": [[81, 45], [93, 41], [104, 43]], "smooth": false, "label": "东侧回弯的 500 叶",
        "route": { "from": "东侧回弯", "to": "500 叶宝箱",
          "steps": ["从东侧回弯走延伸到最右边的短枝。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "minor", "pts": [[61, 21], [60, 27]], "smooth": false, "label": "存档点南侧的SP恢复的李子",
        "route": { "from": "存档点岔路 A", "to": "SP恢复的李子",
          "steps": ["存档点向南走几步，开靠在路边的箱子。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "main", "pts": [[71, 49], [61, 51], [54, 52], [61, 56], [76, 54], [80, 56], [79, 61], [68, 64]], "smooth": false, "label": "南侧回弯下到海道出口",
        "route": { "from": "南侧回弯 B", "to": "北利布尔泰德海道出口",
          "steps": ["从小弯向西绕过坡脚，再向东南折返，沿出口一侧向南出图。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [5, 19], "to": "atlasdam", "label": "往阿特拉斯达姆", "lp": "t", "dir": "西" },
      { "kind": "exit", "at": [67, 6], "to": "north_atlasdam_flats", "label": "往北阿特拉斯达姆平原", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [68, 64], "to": "coastlands/north_rippletide_coast", "label": "往北利布尔泰德海道", "lp": "r", "dir": "南" },
      { "kind": "chest", "at": [104, 43], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [60, 27], "tr": [1], "lp": "r" },
      { "kind": "npc", "at": [54, 21], "label": "受伤的旅行青年", "npc": [0], "lp": "b" },
      { "kind": "landmark", "at": [61, 21], "label": "主路岔口", "lp": "l" },
      { "kind": "landmark", "at": [79, 61], "label": "南侧回弯", "lp": "l" },
      { "kind": "save", "at": [59, 17], "label": "存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对两段平原的出口与本图两个宝箱。克里斯只在对应主角开局出现，点位按存档点附近示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [61, 21], "roads": [0, 1, 2, 4], "note": "向北进北平原，向东接下坡路，SP恢复的李子就在南边。" },
      { "label": "B", "at": [71, 49], "roads": [2, 5], "note": "回头经过东侧岔路可取 500 叶，沿回弯向南通海道。" }
    ]
  },
  "north_atlasdam_flats": {
    "theme": "field",
    "size": [112, 68],
    "note": "从东平原向西北走，上来的第一处林间岔路往西通夜啼之森。向北到存档岔路后，向西走雪道，向东北可去诺布尔寇德；两个宝箱分别靠近北侧两条出口路。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[93, 64], [90, 57], [82, 56], [76, 52], [71, 46], [68, 39]], "smooth": false, "label": "东平原北上至林间岔路",
        "route": { "from": "东阿特拉斯达姆平原出口", "to": "林间岔路 A",
          "steps": ["从南端进图，沿山壁蜿蜒向西北到林间路口。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "main", "pts": [[66, 21], [68, 15], [80, 13], [83, 7]], "smooth": false, "label": "上方存档点去西诺布尔寇德平原",
        "route": { "from": "上方岔路 B", "to": "西诺布尔寇德平原出口",
          "steps": ["从存档点向东北走，沿窄道上至北端出口。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "main", "pts": [[66, 21], [58, 23], [40, 22], [23, 20], [11, 18], [8, 13], [4, 12]], "smooth": false, "label": "上方存档点往北弗雷姆葛雷斯雪道",
        "route": { "from": "上方岔路 B", "to": "北弗雷姆葛雷斯雪道出口",
          "steps": ["从存档点向西走横道，看见橄榄箱所在的短岔后继续向西出图。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "minor", "pts": [[68, 39], [54, 39], [48, 35], [39, 37], [29, 40], [22, 45], [16, 45]], "smooth": false, "label": "林间岔路往夜啼之森",
        "route": { "from": "林间岔路 A", "to": "夜啼之森入口",
          "steps": ["取下方岔路向西，沿林木南缘绕过石块，走到左端入口。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "minor", "pts": [[23, 20], [18, 22], [14, 23]], "smooth": false, "label": "雪道口东南的复活的橄榄（大）",
        "route": { "from": "北侧横道西段", "to": "复活的橄榄（大）",
          "steps": ["去雪道的横路西端有一条向左下的小枝，走到箱子即可。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "minor", "pts": [[68, 15], [86, 16], [99, 20], [104, 24], [93, 27], [84, 25], [89, 20]], "smooth": false, "label": "北出口旁回绕去雷之精灵石",
        "route": { "from": "北出口前", "to": "雷之精灵石",
          "steps": ["从北出口前往右走小环，沿回弯到雷之精灵石宝箱。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "main", "pts": [[68, 39], [62, 32], [61, 27], [66, 21]], "smooth": false, "label": "林间岔路北上到存档点",
        "route": { "from": "林间岔路 A", "to": "上方岔路 B",
          "steps": ["从下方路口沿中间的窄道上去，即到存档点。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 35], [42, 28], [53, 27], [61, 27]], "smooth": false, "label": "林中两处岩块之间的小回路",
        "route": { "from": "夜啼之森支路中段", "to": "通存档点的上行路",
          "steps": ["贴着岩块折向北，再沿树间小路走回上行主路。"],
          "sources": [{ "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [4, 12], "to": "frostlands/n_flamesgrace_wilds", "label": "往北弗雷姆葛雷斯雪道", "lp": "t", "dir": "西" },
      { "kind": "exit", "at": [93, 64], "to": "east_atlasdam_flats", "label": "往东阿特拉斯达姆平原", "lp": "l", "dir": "南" },
      { "kind": "exit", "at": [16, 45], "to": "whistlewood", "label": "夜啼之森", "lp": "r", "dir": "西" },
      { "kind": "exit", "at": [83, 7], "to": "western_noblecourt_flats", "label": "往西诺布尔寇德平原", "lp": "l", "dir": "北" },
      { "kind": "chest", "at": [14, 23], "tr": [0], "lp": "b" },
      { "kind": "chest", "at": [89, 20], "tr": [1], "lp": "l" },
      { "kind": "landmark", "at": [66, 21], "label": "存档点附近岔路", "lp": "b" },
      { "kind": "save", "at": [63, 19], "label": "存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 东／北阿特拉斯达姆平原图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0704.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对北侧树林回路、四个出口和本图已有两个宝箱。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [68, 39], "roads": [0, 3, 6], "note": "左侧林道进夜啼之森，沿窄道向北到存档点。" },
      { "label": "B", "at": [66, 21], "roads": [1, 2, 6], "note": "北去诺布尔寇德方向，西去雪道。" }
    ]
  },
  "whistlewood": {
    "theme": "forest",
    "size": [112, 74],
    "note": "入口在东南。到东岸岔口后可绕池塘南岸或北岸，两路在西端相接。北岸的遗迹支路取银剑，西侧分别有三处宝箱。存档点北端是章节后古斯塔夫所在的空地。",
    "zones": [
      { "kind": "water", "poly": [[48, 37], [59, 33], [71, 35], [76, 41], [75, 48], [69, 54], [59, 57], [50, 54], [47, 48], [46, 42]], "label": "池塘" }
    ],
    "paths": [
      { "kind": "main", "pts": [[104, 61], [97, 61], [92, 57], [87, 48], [85, 43]], "smooth": false, "label": "东南入口到池塘东岸",
        "route": { "from": "北阿特拉斯达姆平原入口", "to": "东岸岔路 A",
          "steps": ["从东南入口向西，沿山壁绕向北，到池塘东岸。"],
          "sources": [{ "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" }]
        }
      },
      { "kind": "main", "pts": [[85, 43], [82, 36], [77, 33], [70, 33], [64, 29], [55, 29], [49, 29], [42, 32], [37, 34]], "smooth": false, "label": "池塘北岸通遗迹和西岸",
        "route": { "from": "东岸岔路 A", "to": "西岸岔路 B",
          "steps": ["朝左上走北岸，经过遗迹岔口，继续贴北岸向西到分岔。"],
          "sources": [{ "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" }]
        }
      },
      { "kind": "main", "pts": [[85, 43], [81, 47], [79, 55], [70, 60], [60, 62], [45, 63], [42, 56], [40, 47], [36, 42], [37, 34]], "smooth": false, "label": "池塘南岸绕到西侧分岔",
        "route": { "from": "东岸岔路 A", "to": "西岸岔路 B",
          "steps": ["从东岸转向南，沿池塘外沿绕行，经过BP恢复的石榴附近后回到西侧。"],
          "sources": [{ "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" }]
        }
      },
      { "kind": "main", "pts": [[37, 34], [28, 34], [20, 36], [17, 31], [17, 22], [21, 17], [17, 13], [15, 9]], "smooth": false, "label": "西岸经存档点去古斯塔夫空地",
        "route": { "from": "西岸岔路 B", "to": "西北空地",
          "steps": ["西行顺着外侧道路折向北，过存档点后在空地找古斯塔夫。"],
          "caution": "欧尔贝克第 4 章完成后古斯塔夫才会出现。",
          "sources": [{ "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" }]
        }
      },
      { "kind": "minor", "pts": [[85, 43], [87, 37], [95, 35], [102, 35]], "smooth": false, "label": "池塘东面的 1,500 叶",
        "route": { "from": "东岸岔路 A", "to": "1,500 叶宝箱",
          "steps": ["东岸岔路走右上短路，取最东端的宝箱。"],
          "sources": [{ "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" }]
        }
      },
      { "kind": "minor", "pts": [[55, 29], [57, 25], [59, 22]], "smooth": false, "label": "池塘北侧通遗迹入口",
        "route": { "from": "北岸岔口", "to": "火把与藤蔓旁",
          "steps": ["从北岸朝上进遗迹支路。"],
          "sources": [{ "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" }]
        }
      },
      { "kind": "minor", "pts": [[59, 22], [68, 22], [77, 20], [87, 23]], "smooth": false, "label": "遗迹右端的银剑",
        "route": { "from": "火把与藤蔓旁", "to": "银剑",
          "steps": ["进遗迹支路后沿右侧走到底，开箱取银剑。"],
          "sources": [{ "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" }]
        }
      },
      { "kind": "minor", "pts": [[59, 22], [49, 22], [41, 25], [38, 29], [37, 34]], "smooth": false, "label": "遗迹左侧的增强属防的坚果",
        "route": { "from": "火把与藤蔓旁", "to": "西岸岔路 B",
          "steps": ["从遗迹支路向左，经过增强属防的坚果箱，再回到西岸路口。"],
          "sources": [{ "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" }]
        }
      },
      { "kind": "minor", "pts": [[20, 36], [15, 43], [16, 50], [20, 55], [25, 64]], "smooth": false, "label": "西侧小回绕与HP全体恢复的葡萄",
        "route": { "from": "存档点南侧岔路", "to": "HP全体恢复的葡萄",
          "steps": ["从存档点原路向南，经西侧回绕，再向东南到下方开箱。"],
          "sources": [{ "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" }]
        }
      },
      { "kind": "minor", "pts": [[45, 63], [43, 56], [44, 54]], "smooth": false, "label": "池塘西南的BP恢复的石榴",
        "route": { "from": "南岸西侧折弯", "to": "BP恢复的石榴",
          "steps": ["从池塘南岸往其西南角内侧走几步，取路边宝箱。"],
          "sources": [{ "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" }]
        }
      },
      { "kind": "minor", "pts": [[36, 42], [29, 48], [20, 55]], "smooth": false, "label": "西岸短路回到葡萄串岔口",
        "route": { "from": "西岸内弯", "to": "葡萄串短路",
          "steps": ["沿西岸较内侧的小径绕过岩块，可接回取葡萄串的南行短路。"],
          "sources": [{ "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [104, 61], "to": "north_atlasdam_flats", "label": "往北阿特拉斯达姆平原", "lp": "l", "dir": "东" },
      { "kind": "chest", "at": [44, 54], "tr": [0], "lp": "r", "note": "池塘西南岸边。" },
      { "kind": "chest_red", "at": [102, 35], "tr": [1], "lp": "t", "note": "东岸岔路走右上短路。" },
      { "kind": "chest_red", "at": [87, 23], "tr": [2], "lp": "r", "note": "池塘北边遗迹支路的东端。" },
      { "kind": "chest", "at": [25, 64], "tr": [3], "lp": "r", "note": "存档点往南沿西侧回绕。" },
      { "kind": "chest_red", "at": [38, 29], "tr": [4], "lp": "b", "note": "遗迹支路往西、靠近西岸岔路。" },
      { "kind": "save", "at": [17, 22], "label": "存档点", "lp": "l" },
      { "kind": "landmark", "at": [59, 22], "label": "遗迹入口（火把与藤蔓）", "lp": "t" },
      { "kind": "landmark", "at": [36, 42], "label": "池塘西岸转弯", "lp": "l" },
      { "kind": "npc", "at": [15, 9], "label": "古斯塔夫", "npc": [0], "lp": "r", "note": "欧尔贝克第4章完成后出现。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 夜啼之森池塘、宝箱与古斯塔夫", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0715.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对池塘范围与环路，池塘两岸均为陆路。古斯塔夫图点按章节触发。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [85, 43], "roads": [0, 1, 2, 4], "note": "北岸经遗迹，南岸绕池塘，两路都到西侧。右上短路取钱箱。" },
      { "label": "B", "at": [37, 34], "roads": [1, 2, 3, 7], "note": "北出到古斯塔夫，南经池塘，东北遗迹支路通银剑。" }
    ]
  }
});

OT2.addDetail("flatlands", {
  "western_noblecourt_flats": {
    "theme": "field",
    "size": [132, 72],
    "note": "从南侧进开阔平原，向东上缓坡找笨拙的少年，再往右绕到风之避邪符和硕学王的祠堂。向西经西缘树后红箱可到虚无的王座。中部以存档点定位，东路经剧团帐篷进诺布尔寇德，北口通西维斯帕米尔平原。",
    "zones": [
      { "kind": "grass", "rect": [36, 27, 65, 31], "label": "开阔平原" }
    ],
    "paths": [
      { "kind": "main", "pts": [[75, 66], [75, 61], [72, 56], [68, 53], [66, 48], [65, 44], [65, 40], [70, 36]], "smooth": false, "label": "南口到田野中央",
        "route": { "from": "北阿特拉斯达姆平原入口", "to": "中部交汇处",
          "steps": ["由南口过一段狭道进入宽广的平原中央；西行可去存档点，东边就是少年所在的坡。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "main", "pts": [[70, 36], [80, 34], [87, 32], [94, 30], [97, 28], [106, 28], [114, 26], [124, 26]], "smooth": false, "label": "剧团帐篷旁东路",
        "route": { "from": "中部交汇处", "to": "诺布尔寇德",
          "steps": ["横穿平原向东，经剧团团长扎营的帐篷，沿东出口进诺布尔寇德。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "main", "pts": [[70, 36], [66, 32], [66, 27], [64, 22], [65, 16], [68, 13], [68, 8]], "smooth": false, "label": "平原中央通北口",
        "route": { "from": "中部交汇处", "to": "西维斯帕米尔平原",
          "steps": ["从南口进入后横穿田野向北，绕开中央的岩脊去西维斯帕米尔平原。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 38], [42, 35], [35, 31], [26, 28], [21, 28], [15, 24], [15, 18]], "smooth": false, "label": "存档点西北至虚无的王座",
        "route": { "from": "中部存档点", "to": "虚无的王座",
          "steps": ["从存档点向西北沿坡找山壁，绕过西侧突出岩块，继续向北进虚无的王座。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[65, 44], [73, 44], [79, 45], [88, 45]], "smooth": false, "label": "南口右侧缓坡",
        "route": { "from": "南口上方平原", "to": "笨拙的少年",
          "steps": ["从北阿特拉斯达姆平原入图，在南口东侧走上缓坡，找到笨拙的少年。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[88, 45], [91, 50], [99, 54], [106, 56], [112, 55], [116, 51], [116, 48]], "smooth": false, "label": "少年右手坡到祠堂",
        "route": { "from": "笨拙的少年", "to": "硕学王的祠堂",
          "steps": ["在少年右边沿较陡的坡绕过岩脊，经过风之避邪符所在的岔口到祠堂门前。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "hidden", "pts": [[22, 54], [16, 52], [14, 48], [15, 45], [18, 46]], "smooth": false, "label": "西缘树后红箱",
        "route": { "from": "平原西侧低坡", "to": "5,000 叶",
          "steps": ["从南口沿西边岩坡走到折向北的位置，查看岩凹里被树半挡的红箱。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[26, 28], [30, 23], [35, 15]], "smooth": false, "label": "西北岩沿的石榴",
        "route": { "from": "虚无的王座外斜坡", "to": "BP恢复的石榴",
          "steps": ["从西北坡走向岩沿，在开阔草地北缘取箱。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[94, 30], [90, 27], [86, 26], [84, 24]], "smooth": false, "label": "帐篷西后方短岔",
        "route": { "from": "剧团帐篷附近", "to": "HP恢复的葡萄（大）",
          "steps": ["从帐篷后绕向左，在道路北侧的草地开箱。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[68, 13], [77, 14], [85, 13], [92, 13], [96, 11]], "smooth": false, "label": "平原东北角石沿",
        "route": { "from": "北口外岔路", "to": "光之精灵石（大）",
          "steps": ["到北口前向右转，贴东北侧浅坡和石沿走，在东北角取箱。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[116, 48], [112, 48], [111, 46], [110, 44]], "smooth": false, "label": "祠堂外陡坡宝箱",
        "route": { "from": "硕学王祠堂门外", "to": "风之避邪符",
          "steps": ["由少年右侧坡上去后，在祠堂外岩脊边走短岔，开风之避邪符箱。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[65, 40], [58, 43], [52, 42], [48, 38]], "smooth": false, "label": "南口至中部存档点",
        "route": { "from": "平原中央", "to": "中部存档点",
          "steps": ["从南口往田野中央，再往左绕过岩脊来到存档点。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 38], [44, 44], [39, 49], [30, 53], [22, 54], [14, 54], [11, 49], [11, 41], [16, 35], [21, 32], [21, 28]], "smooth": false, "label": "平原西侧回环",
        "route": { "from": "中部存档点", "to": "虚无的王座西缘斜坡",
          "steps": ["从存档点绕去西侧低坡，经过树后红箱岔路，再沿西缘北上接回通虚无的王座的西北坡。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [75, 66], "to": "north_atlasdam_flats", "label": "往北阿特拉斯达姆平原", "lp": "r", "dir": "南" },
      { "kind": "exit", "at": [124, 26], "to": "noblecourt", "label": "诺布尔寇德", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [68, 8], "to": "western_wispermill_flats", "label": "往西维斯帕米尔平原", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [15, 18], "to": "hollow_throne", "label": "虚无的王座", "lp": "t", "dir": "北" },
      { "kind": "exit", "at": [116, 48], "to": "shrine_of_the_sage", "label": "硕学王的祠堂", "lp": "t", "dir": "东南" },
      { "kind": "chest_red", "at": [18, 46], "tr": [0], "lp": "b" },
      { "kind": "chest", "at": [35, 15], "tr": [1], "lp": "t" },
      { "kind": "chest", "at": [84, 24], "tr": [2], "lp": "t" },
      { "kind": "chest", "at": [96, 11], "tr": [3], "lp": "t" },
      { "kind": "chest_red", "at": [110, 44], "tr": [4], "lp": "t" },
      { "kind": "npc", "at": [88, 45], "label": "笨拙的少年（盗墓贼）", "npc": [0], "lp": "l" },
      { "kind": "camp", "at": [94, 30], "label": "剧团帐篷", "npc": [1], "lp": "t", "note": "完成「旅行青年」后剧团团长在此扎营。" },
      { "kind": "save", "at": [48, 38], "label": "中部存档点", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 西诺布尔寇德平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" },
      { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "已核对平原的五处出口、存档点、两名支线人物及五个宝箱。开阔地的线条用于指路。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "shrine_of_the_sage": {
    "theme": "shrine",
    "size": [105, 64],
    "note": "从西诺布尔寇德平原东南坡进入，沿祠堂向内调查硕学王石像，立即解锁学者。",
    "zones": [
      { "kind": "room", "rect": [31, 24, 43, 32], "label": "祠堂内部（示意）" }
    ],
    "paths": [
      { "kind": "main", "pts": [[28, 8], [37, 15], [46, 16]], "smooth": false, "label": "祠堂外坡参道",
        "route": { "from": "西诺布尔寇德平原来路", "to": "祠堂大门外",
          "steps": ["从平原上陡坡，绕过岩壁，沿参道朝祠堂门口走。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原及硕学王祠堂位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "stairs", "pts": [[46, 16], [51, 19], [51, 23]], "smooth": false, "label": "祠堂门外石阶",
        "route": { "from": "参道末端", "to": "祠堂大门",
          "steps": ["走到坡上祠堂门前，再沿参道入内。入口阶梯在图上示意。"],
          "sources": [{ "label": "Hrs-Game · 西诺布尔寇德平原及硕学王祠堂位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" }, { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "main", "pts": [[51, 23], [52, 30], [52, 37], [52, 45]], "smooth": false, "label": "祠内正廊",
        "route": { "from": "祠堂大门", "to": "石像前",
          "steps": ["进门沿正廊向深处走，找到硕学王的石像。"],
          "sources": [{ "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[52, 37], [44, 38], [37, 39]], "smooth": false, "label": "正廊西侧壁龛",
        "route": { "from": "祠内正廊", "to": "示意西侧壁龛",
          "steps": ["沿正廊左侧可辨识图中西侧壁龛；取职业直接往石像走。"],
          "caution": "壁龛具体位置为示意。",
          "sources": [{ "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[52, 37], [60, 38], [67, 39]], "smooth": false, "label": "正廊东侧壁龛",
        "route": { "from": "祠内正廊", "to": "示意东侧壁龛",
          "steps": ["沿正廊右侧可辨识图中东侧壁龛；取职业直接往石像走。"],
          "caution": "壁龛具体位置为示意。",
          "sources": [{ "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      },
      { "kind": "main", "pts": [[52, 45], [52, 53]], "smooth": false, "label": "石像前通道",
        "route": { "from": "正廊深处", "to": "硕学王石像",
          "steps": ["走到深处调查石像，解锁学者副职业。"],
          "sources": [{ "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [28, 8], "to": "western_noblecourt_flats", "label": "往西诺布尔寇德平原", "lp": "t", "dir": "北" },
      { "kind": "landmark", "at": [37, 15], "label": "参道", "lp": "r" },
      { "kind": "gate", "at": [51, 23], "label": "祠堂大门", "lp": "r" },
      { "kind": "landmark", "at": [37, 39], "label": "西侧壁龛（示意）", "lp": "l" },
      { "kind": "landmark", "at": [67, 39], "label": "东侧壁龛（示意）", "lp": "r" },
      { "kind": "shrine", "at": [52, 53], "label": "硕学王的石像（获得学者）", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 西诺布尔寇德平原及硕学王祠堂位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0705.html" },
      { "label": "ArrPeeGeeZ · 西诺布尔寇德平原实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western_19.html" }
    ],
    "reviewNote": "已核对祠堂所在的平原坡道和解锁交互；内部石阶、侧壁与石像的具体坐标采用示意。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "hollow_throne": {
    "theme": "ruins",
    "size": [111, 78],
    "note": "从下方入口上短阶到存档点附近。右壁暗径有猛毒耐性石，西面长廊接石拱和下层宝箱。由石拱北上进遗迹，右阶接 4,000 叶和银斧两条支路，左阶接王座。",
    "zones": [
      { "kind": "room", "rect": [40, 49, 53, 14], "label": "洞窟下层" },
      { "kind": "room", "rect": [29, 4, 26, 14], "label": "王座之间" }
    ],
    "paths": [
      { "kind": "main", "pts": [[75, 69], [75, 62], [78, 61], [75, 56], [61, 56], [52, 56], [39, 55]], "smooth": false, "label": "入口阶上西廊",
        "route": { "from": "西诺布尔寇德平原来路", "to": "第一层石拱",
          "steps": ["进门走上短阶，经过存档点后沿石铺走廊向西到石拱。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }]
        }
      },
      { "kind": "stairs", "pts": [[39, 55], [39, 49], [39, 42]], "smooth": false, "label": "石拱后的左阶",
        "route": { "from": "第一层石拱", "to": "上层过场廊西端",
          "steps": ["穿过第一层的石拱，沿左边楼梯向北上去。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[39, 42], [31, 41], [31, 36], [41, 32], [46, 32]], "smooth": false, "label": "上层西回廊",
        "route": { "from": "过场廊西端", "to": "王座下层岔口",
          "steps": ["在楼梯上端向左回转，沿西侧石廊绕到王座下方。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[46, 32], [46, 25], [44, 20]], "smooth": false, "label": "王座前最后楼梯",
        "route": { "from": "王座下层岔口", "to": "王座前平台",
          "steps": ["沿最后一段石阶北上，到通往王座之间的平台。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }]
        }
      },
      { "kind": "minor", "pts": [[44, 12], [47, 10], [50, 8]], "smooth": false, "label": "月之刃宝箱",
        "route": { "from": "王座守护者", "to": "月之刃",
          "steps": ["击败守护者后进王座之间，在王座右侧开宝箱。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }]
        }
      },
      { "kind": "hidden", "pts": [[44, 20], [39, 19], [37, 17]], "smooth": false, "label": "王座前的阴影小径",
        "route": { "from": "最后一段楼梯上方", "to": "HP恢复的葡萄（大）",
          "steps": ["上最后一段楼梯后查看西侧阴影，沿短道取HP恢复的葡萄。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[46, 25], [50, 25], [55, 27]], "smooth": false, "label": "王座下层折返",
        "route": { "from": "王座下层岔口", "to": "复活的橄榄（大）",
          "steps": ["走到最后楼梯附近，从途中沿窄拱下的通道向东折回，开下端宝箱。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[75, 56], [86, 56], [101, 56], [101, 66]], "smooth": false, "label": "入口右墙暗径",
        "route": { "from": "存档点上方", "to": "猛毒耐性石",
          "steps": ["入口存档点旁上楼后马上沿右墙穿过隐蔽段，再折向南端开箱。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[39, 55], [39, 60], [33, 60], [23, 65], [17, 69]], "smooth": false, "label": "下层石拱西南坡",
        "route": { "from": "第一层石拱", "to": "BP恢复的石榴（特大）",
          "steps": ["石拱前往西南走下短坡，进洞窟左下角取箱。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }]
        }
      },
      { "kind": "minor", "pts": [[33, 60], [27, 57], [18, 53], [15, 49], [22, 49], [29, 49]], "smooth": false, "label": "石拱左侧折坡",
        "route": { "from": "石拱西南坡岔口", "to": "HP/SP/BP恢复的果酱",
          "steps": ["在石拱前朝西，再沿向上折返的坡道进左侧小室开箱。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[57, 46], [57, 41], [66, 41], [74, 38], [74, 31], [62, 31]], "smooth": false, "label": "右阶上层银斧回廊",
        "route": { "from": "过场廊东阶口", "to": "银斧",
          "steps": ["从上层过场廊走右侧楼梯向上，再沿上方通道回转到紫箱。"],
          "caution": "需要泰里翁开锁。",
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[39, 42], [45, 42], [45, 46], [57, 46]], "smooth": false, "label": "遗迹层横廊",
        "route": { "from": "过场廊西端", "to": "过场廊东阶口",
          "steps": ["从石拱后的楼梯上端绕过石壁，沿下凹的横廊到另一侧楼梯。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[57, 46], [62, 47], [62, 52], [51, 52], [51, 49]], "smooth": false, "label": "右阶下的壁龛",
        "route": { "from": "过场廊东阶口", "to": "4,000 叶",
          "steps": ["从遗迹层到右阶口后走下行楼梯，绕进两处阶梯之间的壁龛开 4,000 叶宝箱。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[44, 20], [44, 12]], "smooth": false, "label": "王座前厅",
        "route": { "from": "王座前平台", "to": "王座守护者",
          "steps": ["走完阶梯从前厅向上进入王座之间，王座守护者就在前方。"],
          "sources": [{ "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" }, { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [75, 69], "to": "western_noblecourt_flats", "label": "往西诺布尔寇德平原", "lp": "r", "dir": "南" },
      { "kind": "chest_red", "at": [101, 66], "tr": [0], "lp": "t" },
      { "kind": "chest", "at": [17, 69], "tr": [1], "lp": "t" },
      { "kind": "chest_red", "at": [29, 49], "tr": [2], "lp": "t" },
      { "kind": "chest_red", "at": [51, 49], "tr": [3], "lp": "t" },
      { "kind": "save", "at": [78, 61], "label": "存档点", "lp": "r" },
      { "kind": "chest_purple", "at": [62, 31], "tr": [4], "lp": "t", "note": "由过场廊走右侧楼梯，沿上层回头通道到紫箱；需泰里翁开锁。" },
      { "kind": "chest", "at": [55, 27], "tr": [5], "lp": "r" },
      { "kind": "chest", "at": [37, 17], "tr": [6], "lp": "l" },
      { "kind": "chest_red", "at": [50, 8], "tr": [7], "lp": "t", "note": "击败王座守护者后才能开启。" },
      { "kind": "boss", "at": [44, 12], "label": "王座守护者", "lp": "r" },
      { "kind": "landmark", "at": [39, 55], "label": "第一层石拱", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 虚无的王座攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0716.html" },
      { "label": "ArrPeeGeeZ · 虚无的王座实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-hollow.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "宝箱位置、两侧楼梯的去向及王座走法已对照攻略地图和实走。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "western_wispermill_flats": {
    "theme": "field",
    "size": [112, 67],
    "note": "由西南入口走到路标，向西通净化之森。往东沿主路经猫眼石和发抖的商人，绕到北侧存档点。存档点右手红旗旁有草径通占星师的祠堂，向东经过牧羊人到村口。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[14, 55], [17, 50], [25, 44], [27, 39], [35, 36], [37, 31], [34, 25], [33, 17]], "smooth": false, "label": "西南来路至路标",
        "route": { "from": "西诺布尔寇德平原", "to": "第一处路标",
          "steps": ["进入平原后沿弯路向北走，到标有村子和来路方向的路标。"],
          "sources": [{ "label": "Hrs-Game · 西维斯帕米尔平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0710.html" }, { "label": "ArrPeeGeeZ · 西维斯帕米尔平原实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "main", "pts": [[93, 28], [85, 24], [77, 24], [73, 20], [73, 16], [76, 13], [79, 10], [88, 12], [95, 8], [104, 8]], "smooth": false, "label": "存档点和村口",
        "route": { "from": "复活的橄榄岔口", "to": "维斯帕米尔",
          "steps": ["从东侧弯道沿主路往北回转到村外存档点", "沿东向道路经过红旗和牧羊人，到维斯帕米尔村口。"],
          "sources": [{ "label": "Hrs-Game · 西维斯帕米尔平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0710.html" }, { "label": "ArrPeeGeeZ · 西维斯帕米尔平原实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "hidden", "pts": [[79, 10], [76, 8], [69, 9], [59, 9]], "smooth": false, "label": "红旗草径",
        "route": { "from": "存档点右侧的红旗", "to": "占星师的祠堂",
          "steps": ["越过红旗旁木栅栏之间的两朵花，沿草径绕过岩石向西到祠堂。"],
          "sources": [{ "label": "Hrs-Game · 西维斯帕米尔平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0710.html" }, { "label": "ArrPeeGeeZ · 西维斯帕米尔平原实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "hidden", "pts": [[33, 17], [25, 15], [16, 16], [5, 17]], "smooth": false, "label": "路标西侧林道",
        "route": { "from": "第一处路标", "to": "净化之森",
          "steps": ["在路标处向西，走到画面边缘后镜头会继续向西移动，沿露出的林道进去。"],
          "sources": [{ "label": "Hrs-Game · 西维斯帕米尔平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0710.html" }, { "label": "ArrPeeGeeZ · 西维斯帕米尔平原实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "minor", "pts": [[93, 28], [98, 31], [102, 32], [105, 36], [105, 40], [103, 43]], "smooth": false, "label": "断墙东侧宝箱",
        "route": { "from": "东侧回弯上端", "to": "复活的橄榄（大）",
          "steps": ["从发抖的商人一带向东走，主路开始北拐时朝右靠近断墙和矮石沿，在支路末开箱。"],
          "sources": [{ "label": "Hrs-Game · 西维斯帕米尔平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0710.html" }, { "label": "ArrPeeGeeZ · 西维斯帕米尔平原实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-western.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[66, 38], [66, 45], [64, 48], [61, 47], [60, 43]], "smooth": false, "label": "折返矮坡藏箱",
        "route": { "from": "发抖的商人西侧岔口", "to": "猫眼石",
          "steps": ["从宝箱石榴所在的北弯沿主路向南，在商人西侧岔口沿矮坡折回，开猫眼石宝箱。"],
          "sources": [{ "label": "Hrs-Game · 西维斯帕米尔平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0710.html" }, { "label": "ArrPeeGeeZ · 西维斯帕米尔平原实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-western.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[60, 21], [65, 21]], "smooth": false, "label": "北弯路边石榴",
        "route": { "from": "路标东段北弯", "to": "BP恢复的石榴（大）",
          "steps": ["由路标向东，主路将转向南时，打开北弯靠右的小宝箱。"],
          "sources": [{ "label": "Hrs-Game · 西维斯帕米尔平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0710.html" }, { "label": "ArrPeeGeeZ · 西维斯帕米尔平原实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "main", "pts": [[33, 17], [46, 17], [52, 18], [57, 17], [60, 21], [62, 28], [64, 33], [66, 38]], "smooth": false, "label": "路标东侧回弯",
        "route": { "from": "第一处路标", "to": "商人西侧岔口",
          "steps": ["由路标向东行，经过石榴箱的岔口后沿主道南下，到猫眼石和商人一带。"],
          "sources": [{ "label": "Hrs-Game · 西维斯帕米尔平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0710.html" }, { "label": "ArrPeeGeeZ · 西维斯帕米尔平原实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "main", "pts": [[66, 38], [76, 40], [84, 42], [90, 40], [93, 35], [93, 28]], "smooth": false, "label": "商人所在的东向路",
        "route": { "from": "商人西侧岔口", "to": "复活的橄榄岔口",
          "steps": ["沿主路向东经过发抖的商人，再从东北方向折上弯道。"],
          "sources": [{ "label": "Hrs-Game · 西维斯帕米尔平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0710.html" }, { "label": "ArrPeeGeeZ · 西维斯帕米尔平原实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-western.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [14, 55], "to": "western_noblecourt_flats", "label": "往西诺布尔寇德平原", "lp": "r", "dir": "南" },
      { "kind": "exit", "at": [104, 8], "to": "wispermill", "label": "维斯帕米尔", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [5, 17], "to": "forest_of_purgation", "label": "净化之森", "lp": "b", "dir": "西" },
      { "kind": "exit", "at": [59, 9], "to": "shrine_of_the_starseer", "label": "占星师的祠堂", "lp": "t", "dir": "西" },
      { "kind": "save", "at": [76, 13], "label": "存档点", "lp": "b" },
      { "kind": "landmark", "at": [79, 10], "label": "红旗与两朵花", "lp": "t" },
      { "kind": "chest", "at": [103, 43], "tr": [0], "lp": "b" },
      { "kind": "chest_red", "at": [60, 43], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [65, 21], "tr": [2], "lp": "t" },
      { "kind": "npc", "at": [88, 12], "label": "悠闲的牧羊人", "npc": [0], "lp": "b" },
      { "kind": "npc", "at": [76, 40], "label": "发抖的商人", "npc": [1], "lp": "b" },
      { "kind": "danger", "at": [52, 18], "label": "首战必遇平原飞龙×2", "lp": "b", "note": "首战事件沿主路触发，本标记用于提示。" },
      { "kind": "landmark", "at": [33, 17], "label": "路标（村子与来路）", "lp": "t", "navigation": "signpost" }
    ],
    "sources": [
      { "label": "Hrs-Game · 西维斯帕米尔平原攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0710.html" },
      { "label": "ArrPeeGeeZ · 西维斯帕米尔平原实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-western.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "攻略图确认道路与三处宝箱。红旗、存档点和路标按实走顺序补绘。道路和图点坐标为相对示意。",
    "junctions": []
  }
});

OT2.addDetail("flatlands", {
  "noblecourt": {
    "theme": "town",
    "size": [100, 70],
    "note": "西门进来先走低街，旅店在入口偏西。上街向西到奥立克宅邸，向东去东区。道具店在上街，酒馆一侧接中央居民区，巴勒姆住在东南角低处。",
    "zones": [
      { "kind": "building", "rect": [13, 4, 24, 11], "label": "奥立克宅邸" },
      { "kind": "building", "rect": [21, 35, 12, 8], "label": "旅店" },
      { "kind": "building", "rect": [63, 12, 15, 8], "label": "道具店" },
      { "kind": "building", "rect": [70, 44, 10, 8], "label": "有紫箱的民宅" },
      { "kind": "building", "rect": [85, 54, 13, 12], "label": "巴勒姆家" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 45], [16, 45], [26, 44], [36, 44], [50, 40], [62, 40], [67, 36]], "smooth": false, "label": "西门低街",
        "route": { "from": "西门", "to": "西区中央低街",
          "steps": ["由西门经旅店外继续往东，到中央居民区的街口。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }]
        }
      },
      { "kind": "bridge", "pts": [[86, 25], [94, 25]], "smooth": false, "label": "东区连接桥",
        "route": { "from": "东区连接处", "to": "桥对面",
          "steps": ["沿上街东端过桥，去两街区的连接口。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }]
        }
      },
      { "kind": "main", "pts": [[94, 25], [98, 25]], "smooth": false, "label": "东区入口",
        "route": { "from": "桥东端", "to": "诺布尔寇德东区",
          "steps": ["从桥东的短路换区进入东区。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }]
        }
      },
      { "kind": "stairs", "pts": [[36, 44], [40, 34], [38, 25], [29, 24], [22, 20], [24, 9]], "smooth": false, "label": "上街往奥立克宅邸",
        "route": { "from": "西侧街道岔口", "to": "奥立克宅邸",
          "steps": ["上到高街后向西，经过两名看门人，向北到宅邸正门取箱或推进泰里翁第2章。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 40], [49, 35]], "smooth": false, "label": "酒馆",
        "route": { "from": "中央低街", "to": "酒馆",
          "steps": ["沿广场靠北的短街走到酒馆入口。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }]
        }
      },
      { "kind": "minor", "pts": [[26, 44], [26, 40]], "smooth": false, "label": "旅店",
        "route": { "from": "西门内侧", "to": "旅店",
          "steps": ["沿西门进城后的低街到旅店门前。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }]
        }
      },
      { "kind": "minor", "pts": [[62, 40], [65, 32], [67, 25], [70, 21]], "smooth": false, "label": "上街道具店",
        "route": { "from": "中央街口", "to": "道具店",
          "steps": ["从中央低街走北面的接道回高街，到道具店门前。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 40], [50, 47], [42, 49], [36, 53]], "smooth": false, "label": "中央下街",
        "route": { "from": "中央街口", "to": "古董商一带",
          "steps": ["沿下街南侧走，在住民常停留的位置找沙漠商人或古董商。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }]
        }
      },
      { "kind": "stairs", "pts": [[67, 36], [69, 48]], "smooth": false, "label": "巴勒姆家前阶梯",
        "route": { "from": "中央街东侧", "to": "前往巴勒姆家的下层",
          "steps": ["沿东南阶梯下到民居一侧。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }]
        }
      },
      { "kind": "minor", "pts": [[69, 48], [76, 49], [82, 54], [88, 58], [91, 63]], "smooth": false, "label": "东南民居",
        "route": { "from": "下层民居路口", "to": "巴勒姆家",
          "steps": ["向东南绕进低处民宅；支路先经过挡门老妇人的房子。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }]
        }
      },
      { "kind": "minor", "pts": [[38, 25], [53, 25], [67, 25], [80, 25], [86, 25]], "smooth": false, "label": "上街往东区",
        "route": { "from": "上街东段", "to": "东端过桥处",
          "steps": ["接到上层，向东经过克里斯附近走向连接桥。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }]
        }
      },
      { "kind": "minor", "pts": [[76, 49], [76, 46]], "smooth": false, "label": "民家紫箱",
        "route": { "from": "东南民居", "to": "10,000叶",
          "steps": ["从中央街下台阶，向东走到门口有老妇人的民家；击败守门的老妇人才可进屋，用泰里翁开箱。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 45], "to": "western_noblecourt_flats", "label": "西门", "lp": "t" },
      { "kind": "exit", "at": [24, 9], "to": "orlicks_manse", "label": "奥立克的宅邸", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [98, 25], "to": "east_noblecourt", "label": "东区", "lp": "b" },
      { "kind": "npc", "at": [21, 18], "label": "看门人（左）", "npc": [0], "lp": "l" },
      { "kind": "npc", "at": [27, 19], "label": "看门人（右）", "npc": [1], "lp": "r" },
      { "kind": "tavern", "at": [49, 35], "label": "酒馆", "lp": "l" },
      { "kind": "inn", "at": [26, 40], "label": "旅店", "lp": "r" },
      { "kind": "npc", "at": [73, 51], "label": "老妇人（民家门口）", "npc": [2], "lp": "l" },
      { "kind": "npc", "at": [36, 44], "label": "镇民", "npc": [3], "lp": "b" },
      { "kind": "npc", "at": [62, 40], "label": "男孩", "npc": [8], "lp": "t" },
      { "kind": "npc", "at": [44, 49], "label": "沙漠商人", "npc": [9], "lp": "t" },
      { "kind": "npc", "at": [36, 53], "label": "古董商", "npc": [7], "lp": "b" },
      { "kind": "item", "at": [70, 21], "label": "道具店", "lp": "b" },
      { "kind": "npc", "at": [64, 44], "label": "白胡子老人", "npc": [6], "lp": "l" },
      { "kind": "npc", "at": [91, 63], "label": "巴勒姆", "npc": [5], "lp": "t" },
      { "kind": "npc", "at": [88, 58], "label": "奥立克（剧情后）", "npc": [4], "lp": "l" },
      { "kind": "chest", "at": [22, 20], "tr": [0], "lp": "l", "note": "奥立克宅邸正门前。" },
      { "kind": "chest_purple", "at": [76, 46], "tr": [1], "lp": "t", "note": "中央广场右下的民家内，需先击败门口的老婆婆（位置按攻略描述示意）。" },
      { "kind": "landmark", "at": [90, 25], "label": "桥（克里斯）", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 诺布尔寇德西区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0706.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "对照西区道路分层、宅邸和民宅；门前 NPC 随剧情变化。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [38, 25], "roads": [3, 10], "note": "沿上街向西去奥立克宅邸，向东过桥进东区。" }
    ]
  },
  "east_noblecourt": {
    "theme": "manor",
    "size": [100, 70],
    "note": "从西区入东区后，沿主街到酒馆一带的岔口。西北支路通黑曜会之馆侧门；中央北路上到阿泽尔哈特宅邸，南坡下墓地；武器防具店及东侧民居沿东街排列。",
    "zones": [
      { "kind": "building", "rect": [41, 6, 27, 15], "label": "阿泽尔哈特宅邸" },
      { "kind": "building", "rect": [27, 24, 11, 8], "label": "酒馆" },
      { "kind": "building", "rect": [61, 27, 12, 9], "label": "武器防具店" },
      { "kind": "garden", "rect": [23, 52, 46, 15], "label": "墓地" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 36], [14, 36], [26, 36], [38, 37], [51, 38], [65, 40], [77, 43], [92, 43]], "smooth": false, "label": "东区主街",
        "route": { "from": "西区换景口", "to": "东街栏杆",
          "steps": ["从最左边的入口沿街东行，经过酒馆所在岔口，再沿东街到栏杆与民居。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德东区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0707.html" }]
        }
      },
      { "kind": "minor", "pts": [[26, 36], [25, 29], [18, 25], [20, 18], [21, 10]], "smooth": false, "label": "黑曜会侧门",
        "route": { "from": "酒馆西侧岔口", "to": "黑曜会之馆侧门",
          "steps": ["由主街靠西的岔口向北折进巷子，绕过民宅到侧门。"],
          "caution": "普里姆萝洁第3章推进后可进入。",
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德东区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0707.html" }]
        }
      },
      { "kind": "minor", "pts": [[51, 38], [51, 28], [48, 21], [55, 17]], "smooth": false, "label": "宅邸庭院",
        "route": { "from": "中央三岔", "to": "阿泽尔哈特宅邸",
          "steps": ["从中央路口向北，走酒馆背后的宽路到宅邸庭院。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德东区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0707.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 21], [44, 15], [42, 10]], "smooth": false, "label": "宅邸左侧宝箱",
        "route": { "from": "庭院岔口", "to": "宅邸左侧的普通箱",
          "steps": ["转向宅邸门左的小路，在屋外尽头取箱。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德东区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0707.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[65, 40], [66, 35]], "smooth": false, "label": "武器防具店",
        "route": { "from": "东段路口", "to": "武器防具店",
          "steps": ["在东街中段走北侧店门，与武具商交易。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德东区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0707.html" }]
        }
      },
      { "kind": "minor", "pts": [[38, 37], [34, 31]], "smooth": false, "label": "酒馆",
        "route": { "from": "西段路口", "to": "酒馆",
          "steps": ["从主街沿北侧入口进入酒馆。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德东区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0707.html" }]
        }
      },
      { "kind": "stairs", "pts": [[38, 37], [32, 46], [25, 53]], "smooth": false, "label": "下墓地",
        "route": { "from": "酒馆下方岔口", "to": "墓地入口",
          "steps": ["从酒馆前的路口转南，下台阶到雷维洛所在的墓地入口。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德东区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0707.html" }]
        }
      },
      { "kind": "minor", "pts": [[25, 53], [30, 61], [46, 62], [61, 63], [65, 59]], "smooth": false, "label": "墓地尽头",
        "route": { "from": "墓地入口", "to": "罗莉之墓及普通箱",
          "steps": ["沿墓园路径向东，右下角可取普通箱，支线指定的墓碑在墓地东侧。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德东区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0707.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[14, 36], [15, 28], [12, 23]], "smooth": false, "label": "西北民居",
        "route": { "from": "西口内侧", "to": "西北居民区",
          "steps": ["从最西侧路口上坡，绕到北边屋檐一带。"],
          "sources": [{ "label": "Hrs-Game · 诺布尔寇德东区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0707.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 36], "to": "noblecourt", "label": "往西区", "lp": "t" },
      { "kind": "exit", "at": [21, 10], "to": "obsidian_manse", "label": "黑曜会之馆（侧门）", "lp": "r", "dir": "北", "note": "正门永不开启，剧情中经侧门进入。" },
      { "kind": "npc", "at": [8, 38], "label": "入口镇民", "npc": [4], "lp": "b" },
      { "kind": "weapon", "at": [66, 35], "label": "武器防具店", "lp": "l" },
      { "kind": "tavern", "at": [34, 31], "label": "酒馆", "npc": [3], "lp": "l" },
      { "kind": "npc", "at": [51, 38], "label": "康拉德", "npc": [0], "lp": "b" },
      { "kind": "npc", "at": [86, 44], "label": "扬", "npc": [1], "lp": "b" },
      { "kind": "npc", "at": [47, 16], "label": "拾荒者", "npc": [5], "lp": "l" },
      { "kind": "npc", "at": [55, 17], "label": "庭院的商人", "npc": [7], "lp": "r" },
      { "kind": "npc", "at": [92, 43], "label": "提拉奇亚（倚栏杆）", "lp": "b" },
      { "kind": "npc", "at": [25, 53], "label": "雷维洛", "npc": [2], "lp": "l" },
      { "kind": "npc", "at": [42, 62], "label": "老守墓人", "npc": [6], "lp": "b" },
      { "kind": "landmark", "at": [65, 59], "label": "罗莉之墓", "lp": "l" },
      { "kind": "chest", "at": [61, 63], "tr": [0], "lp": "b", "note": "墓地右下角。" },
      { "kind": "chest", "at": [42, 10], "tr": [1], "lp": "t", "note": "阿泽尔哈特宅邸门口左侧。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 诺布尔寇德东区", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0707.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "设施、宅邸及墓地通路按东区图摆放。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [38, 37], "roads": [0, 5, 6], "note": "北边进入酒馆，南边下楼去墓地。" }
    ]
  },
  "orlicks_manse": {
    "theme": "manor",
    "size": [126, 82],
    "note": "由正门进入前半，旋即上楼。前半楼上走廊分别连接后半的一楼门和二楼门，走两扇门才能取齐宝箱。后半南侧转入实验室前的存档点，用水晶钥匙开门后挑战奥立克。",
    "zones": [
      { "kind": "building", "rect": [8, 48, 101, 29], "label": "前半" },
      { "kind": "building", "rect": [8, 6, 110, 31], "label": "后半" },
      { "kind": "building", "rect": [100, 43, 22, 19], "label": "实验室" }
    ],
    "paths": [
      { "kind": "main", "pts": [[55, 78], [55, 68]], "smooth": false, "label": "进大厅存档",
        "route": { "from": "诺布尔寇德", "to": "入口大厅存档点",
          "steps": ["和看门人说出口令进入，从正厅门前走到存档点。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }]
        }
      },
      { "kind": "minor", "pts": [[31, 62], [24, 59], [20, 55]], "smooth": false, "label": "前半最左房间",
        "route": { "from": "前半上楼平台", "to": "复活的橄榄",
          "steps": ["进入二楼最左一间，在后墙取箱。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[45, 33], [31, 30], [22, 17], [17, 11]], "smooth": false, "label": "后半左楼上长房",
        "route": { "from": "后半一楼门", "to": "光之精灵石（大）",
          "steps": ["由一楼门进入后半，再上该区左侧楼梯，到二层长房尽头。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[55, 68], [43, 66], [31, 62]], "smooth": false, "label": "前半上楼",
        "route": { "from": "入口存档点", "to": "前半二楼走廊",
          "steps": ["从入口大厅走主阶梯到二楼，可在走廊分岔去各房间。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }]
        }
      },
      { "kind": "minor", "pts": [[31, 62], [23, 63], [14, 67], [9, 73]], "smooth": false, "label": "前半二楼向南折返",
        "route": { "from": "前半上楼平台", "to": "3,000叶",
          "steps": ["上楼掉头，沿朝南的走廊绕到最左侧末端，开红箱。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[31, 62], [50, 57], [68, 58], [79, 53], [79, 38], [73, 31], [89, 26], [104, 26]], "smooth": false, "label": "从前半走二楼门",
        "route": { "from": "前半二楼走廊", "to": "后半二楼门",
          "steps": ["沿二楼横向走廊到右端的换区口；该门通后半二楼。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 57], [53, 51]], "smooth": false, "label": "第二间的壁炉",
        "route": { "from": "前半二楼走廊", "to": "SP恢复的李子",
          "steps": ["从左数第二间进入，在壁炉右侧取箱。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[45, 33], [34, 33], [27, 29]], "smooth": false, "label": "后半一楼梯下",
        "route": { "from": "后半一楼门", "to": "HP全体恢复的葡萄",
          "steps": ["进后半一楼门，走到左边，箱子在楼梯下方贴墙。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[104, 26], [106, 20], [99, 14], [88, 12]], "smooth": false, "label": "最右房间的左墙门",
        "route": { "from": "后半二楼", "to": "隐藏房间的雷之避邪符",
          "steps": ["走到最右房间，再穿左墙门进隐藏间，紫箱需泰里翁。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[104, 26], [103, 33], [98, 36], [97, 42]], "smooth": false, "label": "后半二楼下大厅",
        "route": { "from": "后半二楼区", "to": "后半大桌大厅",
          "steps": ["从后半二楼沿台阶下到有大桌的大厅。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }]
        }
      },
      { "kind": "main", "pts": [[97, 42], [108, 46], [112, 52], [115, 55]], "smooth": false, "label": "最后存档点到实验室",
        "route": { "from": "后半大厅", "to": "实验室与奥立克",
          "steps": ["沿通道经最后存档点到水晶钥匙门，开门进入实验室。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }]
        }
      },
      { "kind": "minor", "pts": [[97, 42], [87, 38], [83, 34]], "smooth": false, "label": "大桌边HP/SP恢复的果酱",
        "route": { "from": "大桌大厅接点", "to": "HP/SP恢复的果酱",
          "steps": ["在走下后半楼梯后绕到大厅中央桌边，打开红箱。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[68, 58], [59, 47], [50, 41], [45, 33]], "smooth": false, "label": "前半通后半一楼门",
        "route": { "from": "前半二楼走廊", "to": "后半一楼门",
          "steps": ["从二楼走廊转去另一扇门，换区后到后半的左区。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }]
        }
      },
      { "kind": "main", "pts": [[45, 33], [53, 28], [66, 28], [73, 31]], "smooth": false, "label": "后半两路会合",
        "route": { "from": "后半一楼门", "to": "后半中央",
          "steps": ["从左区回到后半中央通路，可接二楼到右区的走法。"],
          "sources": [{ "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [55, 78], "to": "noblecourt", "label": "正门", "lp": "r", "note": "对看门人说出口令「万物之真理」进入。" },
      { "kind": "save", "at": [55, 68], "label": "入口存档点", "lp": "t" },
      { "kind": "chest_red", "at": [27, 29], "tr": [3], "lp": "b" },
      { "kind": "chest", "at": [17, 11], "tr": [4], "lp": "r" },
      { "kind": "stairs", "at": [43, 66], "label": "上 2F", "lp": "t" },
      { "kind": "chest_red", "at": [9, 73], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [20, 55], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [53, 51], "tr": [2], "lp": "l" },
      { "kind": "chest_purple", "at": [88, 12], "tr": [5], "lp": "r" },
      { "kind": "stairs", "at": [98, 36], "label": "下到大厅", "lp": "t" },
      { "kind": "landmark", "at": [88, 42], "label": "大桌子", "lp": "t" },
      { "kind": "chest_red", "at": [83, 34], "tr": [6], "lp": "r" },
      { "kind": "save", "at": [108, 46], "label": "存档点（实验室门前）", "lp": "r" },
      { "kind": "gate", "at": [112, 52], "label": "实验室门（水晶钥匙）", "lp": "r" },
      { "kind": "boss", "at": [115, 55], "label": "奥立克", "lp": "r" },
      { "kind": "landmark", "at": [45, 33], "label": "后半一楼门", "lp": "b" },
      { "kind": "landmark", "at": [79, 38], "label": "后半二楼门", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 奥立克宅邸分区图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0708.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "依据宅邸图将前半和后半拉开，以楼梯和换区点标明连接。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [68, 58], "roads": [5, 12], "note": "这里分去后半一楼门、二楼门，宝物分在两条路上。" }
    ]
  },
  "obsidian_manse": {
    "theme": "manor",
    "size": [128, 84],
    "note": "侧门进馆。前半经楼梯进入房间、走廊和酒桶旁暗门，取得元素帽等宝物后，从左端换区口进入后半。后半经过吧台、回头楼梯和最终门前存档，深处为阿尔巴斯。",
    "zones": [
      { "kind": "building", "rect": [8, 47, 113, 31], "label": "前半" },
      { "kind": "building", "rect": [8, 7, 113, 31], "label": "后半" }
    ],
    "paths": [
      { "kind": "main", "pts": [[116, 79], [112, 72], [94, 70], [81, 70], [72, 68]], "smooth": false, "label": "前半下层",
        "route": { "from": "诺布尔寇德东区侧门", "to": "入口楼梯一带",
          "steps": ["经侧门进入前半，从东侧沿下层走到首个楼梯口。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }]
        }
      },
      { "kind": "minor", "pts": [[95, 30], [107, 32], [115, 32]], "smooth": false, "label": "后半吧台后墙",
        "route": { "from": "后半主通道", "to": "复活的橄榄（特大）",
          "steps": ["走到后半吧台，在吧台后的最右墙旁取普通箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[72, 68], [73, 62], [75, 55]], "smooth": false, "label": "首段楼梯",
        "route": { "from": "第一段楼梯", "to": "前半楼上房间",
          "steps": ["上台阶到有数扇门的楼上走廊。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }]
        }
      },
      { "kind": "hidden", "pts": [[60, 51], [53, 49], [49, 46]], "smooth": false, "label": "酒桶暗门",
        "route": { "from": "前半楼上走廊", "to": "酒桶旁的隐蔽储藏室",
          "steps": ["查看酒桶堆左侧墙面的暗门，过门后在暗处开放了银块的皮袋红箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[75, 55], [70, 52], [60, 51]], "smooth": false, "label": "楼上房间回廊",
        "route": { "from": "第一处楼上房间", "to": "逃离正面走廊",
          "steps": ["从楼上房门继续往里走，接前半西部的走廊。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }]
        }
      },
      { "kind": "minor", "pts": [[60, 51], [48, 54], [32, 55], [21, 52], [17, 46], [16, 39]], "smooth": false, "label": "前半通后半换区",
        "route": { "from": "上楼走廊", "to": "前半至后半换区口",
          "steps": ["回到前半的公共走廊，沿西边通道至最左换区口。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }]
        }
      },
      { "kind": "minor", "pts": [[75, 55], [84, 56], [91, 57]], "smooth": false, "label": "第一间房",
        "route": { "from": "前半楼上走廊", "to": "元素帽暗门的门槛",
          "steps": ["进上楼后的第一间房，在右墙找另一个入口。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }]
        }
      },
      { "kind": "hidden", "pts": [[91, 57], [101, 57], [108, 52], [115, 50]], "smooth": false, "label": "两房后的元素帽",
        "route": { "from": "元素帽暗门的门槛", "to": "元素帽紫箱",
          "steps": ["穿右侧暗门，连续通过两间房，在最里打开紫箱。"],
          "caution": "需带泰里翁。",
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[48, 54], [42, 50], [34, 49]], "smooth": false, "label": "第二间桌后的红箱",
        "route": { "from": "前半走廊", "to": "5,000叶",
          "steps": ["进入从入口数第二间房，往左上角桌子后开红箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[32, 55], [25, 61], [22, 68], [14, 69]], "smooth": false, "label": "西南楼梯下到一层",
        "route": { "from": "前半西南楼梯", "to": "SP全体恢复的李子",
          "steps": ["从楼梯下去后经一楼门左转，靠后墙取红箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[72, 68], [64, 72], [55, 74]], "smooth": false, "label": "第一楼梯左侧箱",
        "route": { "from": "第一处楼梯底", "to": "HP全体恢复的葡萄",
          "steps": ["进门后沿首个楼梯左侧，在入口斜对面靠墙开红箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[95, 30], [103, 24], [104, 17]], "smooth": false, "label": "后半右侧楼梯",
        "route": { "from": "后半走廊", "to": "后半东侧上层",
          "steps": ["沿后半右侧楼梯先上去，再绕到后面的下行阶梯。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }]
        }
      },
      { "kind": "stairs", "pts": [[104, 17], [97, 14], [87, 15], [82, 19]], "smooth": false, "label": "后半回头下阶梯",
        "route": { "from": "后半东侧回头楼梯", "to": "BP恢复的石榴（大）",
          "steps": ["沿后方阶梯下去，光照到的后墙处是宝箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[16, 39], [16, 31], [30, 31], [44, 29], [58, 23], [64, 18]], "smooth": false, "label": "后半往存档点",
        "route": { "from": "后半换区口", "to": "最终门前存档点",
          "steps": ["从后半入口经通路回折上楼，走到门前存档。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }]
        }
      },
      { "kind": "main", "pts": [[64, 18], [64, 14], [57, 11], [52, 8]], "smooth": false, "label": "最终门与阿尔巴斯",
        "route": { "from": "门前存档点", "to": "阿尔巴斯",
          "steps": ["存档后进大门，沿里面的短路到会战房间。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }]
        }
      },
      { "kind": "hidden", "pts": [[64, 14], [70, 11], [75, 9]], "smooth": false, "label": "大门右侧隐藏室",
        "route": { "from": "最终门旁岔口", "to": "猛毒耐性石",
          "steps": ["找大门右侧的隐藏门，从门缝穿入小间取箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[44, 29], [56, 31], [79, 30], [95, 30]], "smooth": false, "label": "后半横向走廊",
        "route": { "from": "后半中央", "to": "吧台一带",
          "steps": ["沿后半下层的长廊向东，通吧台及楼梯。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }]
        }
      },
      { "kind": "minor", "pts": [[64, 18], [58, 17], [51, 19], [45, 17]], "smooth": false, "label": "存档点左侧阳台",
        "route": { "from": "门前存档点", "to": "SP恢复的李子（大）",
          "steps": ["从存档点往左，穿门到小阳台上取箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [116, 79], "to": "east_noblecourt", "label": "侧门", "lp": "r" },
      { "kind": "chest", "at": [115, 32], "tr": [5], "lp": "b" },
      { "kind": "chest_red", "at": [49, 46], "tr": [6], "lp": "t" },
      { "kind": "chest", "at": [45, 17], "tr": [7], "lp": "t" },
      { "kind": "chest_purple", "at": [115, 50], "tr": [0], "lp": "l" },
      { "kind": "chest_red", "at": [34, 49], "tr": [1], "lp": "r" },
      { "kind": "chest_red", "at": [14, 69], "tr": [2], "lp": "r" },
      { "kind": "chest_red", "at": [55, 74], "tr": [8], "lp": "l" },
      { "kind": "chest", "at": [82, 19], "tr": [4], "lp": "l" },
      { "kind": "save", "at": [64, 18], "label": "存档点", "lp": "l" },
      { "kind": "gate", "at": [64, 14], "label": "大门", "lp": "l" },
      { "kind": "chest", "at": [75, 9], "tr": [3], "lp": "b" },
      { "kind": "boss", "at": [52, 8], "label": "阿尔巴斯", "lp": "r" },
      { "kind": "landmark", "at": [16, 39], "label": "后半换区口", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 黑曜会之馆前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0709.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "以资料图分开前后半，并用逐箱资料区分走廊、隐门和楼梯。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [75, 55], "roads": [2, 4, 6], "note": "第一段楼梯到顶，去第一房的隐藏紫箱或继续找西侧走廊。" }
    ]
  }
});

OT2.addDetail("flatlands", {
  "forest_of_purgation": {
    "theme": "forest",
    "size": [115, 73],
    "note": "从东口进净化之森，先路过入口存档点。北上再往东可到玛纳加尔姆；西向火把路线跨过第一座桥，绕到第二个存档点，继续上坡到遗党首领。六个宝箱从各自的火把或桥头取。",
    "zones": [
      { "kind": "room", "rect": [6, 12, 16, 12], "label": "遗迹祭坛" }
    ],
    "paths": [
      { "kind": "main", "pts": [[103, 45], [96, 45], [91, 43], [89, 41]], "smooth": false, "label": "东口到入口存档点",
        "route": { "from": "西维斯帕米尔平原", "to": "入口存档点",
          "steps": ["由东侧林道进入净化之森，走到第一个存档点。"],
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "ArrPeeGeeZ · 害怕的羊支线实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_11.html" }]
        }
      },
      { "kind": "main", "pts": [[89, 41], [89, 36], [87, 33], [84, 30], [83, 26], [87, 23], [94, 26], [99, 25], [105, 20]], "smooth": false, "label": "玛纳加尔姆的东北坡",
        "route": { "from": "入口存档点", "to": "玛纳加尔姆",
          "steps": ["在入口存档点向北走，沿坡再向东，进入魔狼所在的空地。"],
          "caution": "需向发抖的商人取得情报「魔狼出没之处」。",
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "ArrPeeGeeZ · 害怕的羊支线实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_11.html" }]
        }
      },
      { "kind": "main", "pts": [[89, 41], [91, 48], [88, 53], [83, 54], [76, 51], [72, 47], [70, 41], [70, 35], [67, 31], [63, 29]], "smooth": false, "label": "西向火把路线",
        "route": { "from": "入口存档点", "to": "第一座桥东端",
          "steps": ["从入口存档点循主路往西，在南侧回弯后转向西北，走到第一座桥。"],
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "ArrPeeGeeZ · 莉安娜和爱丽莎，在那之后的支线实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_10.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[89, 41], [85, 38], [80, 36]], "smooth": false, "label": "入口存档点北侧箱",
        "route": { "from": "入口存档点", "to": "光之精灵石（特大）",
          "steps": ["从入口存档点到稍偏北的短路，沿石边找光之精灵石宝箱。"],
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[83, 26], [80, 24], [77, 24], [75, 24]], "smooth": false, "label": "第一火把左侧岩隙",
        "route": { "from": "入口东北坡第一火把附近", "to": "龙卷风避邪符",
          "steps": ["从第一处火把往上走，在坡上穿过左边隐藏的石壁缺口取红箱。"],
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[53, 29], [48, 29], [44, 27]], "smooth": false, "label": "第一桥西口上坡",
        "route": { "from": "第一座桥西端", "to": "禁忌短剑",
          "steps": ["跨过第一座桥之后往左走，沿坡找到紫箱。"],
          "caution": "需要泰里翁开锁。",
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[61, 49], [66, 54], [69, 58]], "smooth": false, "label": "第五火把松树旁",
        "route": { "from": "森林南回环", "to": "20,000 叶",
          "steps": ["到第五个火把附近往右，沿回环内侧找松树旁的红箱。"],
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[39, 22], [34, 22], [31, 24], [28, 28], [28, 31]], "smooth": false, "label": "第九火把左壁下坡",
        "route": { "from": "森林西段回弯", "to": "雷之精灵石（特大）",
          "steps": ["在第九个火把附近走左侧岩隙，沿坡向下，在暗处开箱。"],
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[29, 48], [28, 52], [32, 55], [37, 58]], "smooth": false, "label": "祭坛以前的南侧草径",
        "route": { "from": "第十火把与第二存档点之间", "to": "复活的橄榄（特大）",
          "steps": ["第十个火把与第二存档点之间往下离开主路，再右转到南侧草径尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[63, 29], [58, 29], [53, 29]], "smooth": false, "label": "森林中段第一座桥",
        "route": { "from": "林间桥东端", "to": "林间桥西端",
          "steps": ["沿西行火把线步行过桥，到对岸后可登坡找禁忌短剑。"],
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[53, 29], [57, 24], [53, 21], [46, 21], [39, 22], [36, 27], [35, 33], [34, 40], [29, 48], [22, 41], [14, 45], [12, 39], [14, 27], [14, 18]], "smooth": false, "label": "西端存档点与祭坛",
        "route": { "from": "第一座桥西端", "to": "遗党首领",
          "steps": ["过桥沿坡绕进西段树林，走到第二个存档点，继续上到祭坛。"],
          "caution": "遗党首领只在「莉安娜和爱丽莎，在那之后」进行中出现。",
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "ArrPeeGeeZ · 莉安娜和爱丽莎，在那之后的支线实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_10.html" }]
        }
      },
      { "kind": "minor", "pts": [[53, 29], [50, 34], [48, 39], [49, 44], [51, 48], [49, 53], [48, 61], [54, 64], [59, 62], [60, 56], [61, 49], [60, 43], [61, 36], [63, 29]], "smooth": false, "label": "第五火把南回环",
        "route": { "from": "第一座桥西端", "to": "第一座桥东端旁北坡",
          "steps": ["两侧林路在南方形成回环，第五个火把右侧可走松树旁的短岔。"],
          "sources": [{ "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [103, 45], "to": "western_wispermill_flats", "label": "往西维斯帕米尔平原", "lp": "t", "dir": "东" },
      { "kind": "save", "at": [89, 41], "label": "入口存档点", "lp": "b" },
      { "kind": "boss", "at": [105, 20], "label": "玛纳加尔姆", "lp": "t" },
      { "kind": "npc", "at": [14, 18], "label": "遗党首领", "npc": [0], "lp": "r" },
      { "kind": "chest", "at": [80, 36], "tr": [0], "lp": "l" },
      { "kind": "chest_red", "at": [75, 24], "tr": [1], "lp": "t" },
      { "kind": "chest_purple", "at": [44, 27], "tr": [2], "lp": "t" },
      { "kind": "chest_red", "at": [69, 58], "tr": [3], "lp": "r" },
      { "kind": "chest", "at": [28, 31], "tr": [4], "lp": "l" },
      { "kind": "chest", "at": [37, 58], "tr": [5], "lp": "b" },
      { "kind": "save", "at": [22, 41], "label": "祭坛方向存档点", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 净化之森攻略地图及两条支线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0714.html" },
      { "label": "ArrPeeGeeZ · 害怕的羊支线实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_11.html" },
      { "label": "ArrPeeGeeZ · 莉安娜和爱丽莎，在那之后的支线实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_10.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "已核对两个存档点、六个宝箱，以及两条支线目标的不同走向。第一座桥按已知跨越位置示意。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "shrine_of_the_starseer": {
    "theme": "cave",
    "size": [112, 68],
    "note": "从东口沿坡向西进入洞窟。第四个火把附近，向右折返找SP恢复的李子，沿左手回弯可拿光之精灵石。再北上到第六个火把附近的岔口，向左取HP/SP恢复的果酱，向北取猛毒耐性石，向东经存档点去祭坛。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[105, 54], [97, 54], [85, 57], [73, 61], [62, 63], [53, 63], [47, 60], [41, 55], [41, 50]], "smooth": false, "label": "东口下坡与第四火把",
        "route": { "from": "西维斯帕米尔平原入口", "to": "下层三岔口",
          "steps": ["从平原进洞向西走，先下一个坡再上坡，在第四个火把附近到下层三岔口。"],
          "sources": [{ "label": "Hrs-Game · 占星师祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0711.html" }, { "label": "ArrPeeGeeZ · 占星师祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of.html" }]
        }
      },
      { "kind": "main", "pts": [[41, 50], [42, 43], [43, 40], [48, 39], [48, 34], [48, 29], [57, 28], [65, 25], [75, 25], [81, 24], [85, 23], [84, 17]], "smooth": false, "label": "中段坡道至存档点",
        "route": { "from": "下层三岔口", "to": "祭坛前存档点上方",
          "steps": ["从第四个火把附近沿坡道北上到第二处岔口，再向东沿上层通道到存档点。"],
          "sources": [{ "label": "Hrs-Game · 占星师祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0711.html" }, { "label": "ArrPeeGeeZ · 占星师祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of.html" }]
        }
      },
      { "kind": "minor", "pts": [[41, 50], [35, 51], [27, 52], [21, 51], [16, 49], [13, 45], [14, 40], [19, 40], [24, 40], [29, 39]], "smooth": false, "label": "西侧斜坡回头路",
        "route": { "from": "第四个火把附近", "to": "光之精灵石（特大）",
          "steps": ["由第四个火把向左，绕到上坡回弯的尽头，就能走到入口来路上方看到的箱子。"],
          "sources": [{ "label": "Hrs-Game · 占星师祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0711.html" }, { "label": "ArrPeeGeeZ · 占星师祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[48, 29], [40, 29], [32, 31], [26, 32], [21, 30], [18, 27], [18, 21]], "smooth": false, "label": "第六火把西路",
        "route": { "from": "中段岔口", "to": "HP/SP恢复的果酱",
          "steps": ["由第六个火把左转，沿西边的回弯通道走到末端开红箱。"],
          "sources": [{ "label": "Hrs-Game · 占星师祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0711.html" }, { "label": "ArrPeeGeeZ · 占星师祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[48, 29], [45, 25], [45, 20], [49, 16], [54, 16], [57, 20]], "smooth": false, "label": "第六火把北侧狭路",
        "route": { "from": "中段岔口", "to": "猛毒耐性石",
          "steps": ["由中段岔口向北进入狭路，绕一小段弯，在最内侧开猛毒耐性石红箱。"],
          "sources": [{ "label": "Hrs-Game · 占星师祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0711.html" }, { "label": "ArrPeeGeeZ · 占星师祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of.html" }]
        }
      },
      { "kind": "minor", "pts": [[41, 50], [50, 52], [58, 52], [65, 52], [70, 50], [75, 49]], "smooth": false, "label": "第四火把右侧折返",
        "route": { "from": "第四个火把附近", "to": "SP恢复的李子（大）",
          "steps": ["通过第四个火把后向右折返，沿上方步道回到之前经过的位置开箱。"],
          "sources": [{ "label": "Hrs-Game · 占星师祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0711.html" }, { "label": "ArrPeeGeeZ · 占星师祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[84, 17], [84, 12], [84, 6]], "smooth": false, "label": "存档点北侧祭坛",
        "route": { "from": "祭坛前存档点上方", "to": "占星师史黛欧拉",
          "steps": ["存档后沿北道继续，调查祠坛开始占星师试炼。"],
          "sources": [{ "label": "Hrs-Game · 占星师祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0711.html" }, { "label": "ArrPeeGeeZ · 占星师祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [105, 54], "to": "western_wispermill_flats", "label": "往西维斯帕米尔平原", "lp": "t", "dir": "东" },
      { "kind": "chest", "at": [75, 49], "tr": [0], "lp": "t" },
      { "kind": "chest", "at": [29, 39], "tr": [1], "lp": "t" },
      { "kind": "chest_red", "at": [18, 21], "tr": [2], "lp": "t" },
      { "kind": "chest_red", "at": [57, 20], "tr": [3], "lp": "t" },
      { "kind": "boss", "at": [84, 6], "label": "占星师 史黛欧拉", "lp": "r" },
      { "kind": "shrine", "at": [84, 12], "label": "占星师祠坛", "lp": "l" },
      { "kind": "save", "at": [85, 23], "label": "祭坛前存档点", "lp": "b" },
      { "kind": "landmark", "at": [41, 50], "label": "第四个火把附近", "lp": "b" },
      { "kind": "landmark", "at": [48, 29], "label": "第六个火把附近", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 占星师祠堂攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0711.html" },
      { "label": "ArrPeeGeeZ · 占星师祠堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-shrine-of.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "已核对洞内两处岔口、存档点和四个宝箱。地图按资料绘出坡道及回弯。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "wispermill": {
    "theme": "village",
    "size": [100, 70],
    "note": "西口经旅店进入村内。村口右下的道具店旁有雷之精灵石箱。由村中向北绕到上层存档点与风车一带，再沿东侧短路向南，出村进入漆黑洞窟。",
    "zones": [
      { "kind": "building", "rect": [17, 23, 12, 11], "label": "旅店" },
      { "kind": "building", "rect": [45, 48, 13, 11], "label": "杂货店" },
      { "kind": "building", "rect": [80, 5, 14, 11], "label": "东侧民居" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 49], [16, 49], [24, 47], [37, 48], [39, 39], [51, 32], [65, 32], [69, 22], [75, 18]], "smooth": false, "label": "西口到上街",
        "route": { "from": "西口", "to": "东北上街存档点",
          "steps": ["经过村口旅店后沿村中街向北，再向东穿过高处通路到存档点。"],
          "sources": [{ "label": "Hrs-Game · 维斯帕米尔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0712.html" }]
        }
      },
      { "kind": "minor", "pts": [[75, 18], [85, 18], [89, 18], [92, 12]], "smooth": false, "label": "东侧风车方向",
        "route": { "from": "东北存档点", "to": "东侧风车一带",
          "steps": ["沿上街过存档点向东，走至最东端民居和风车附近。"],
          "sources": [{ "label": "Hrs-Game · 维斯帕米尔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0712.html" }]
        }
      },
      { "kind": "minor", "pts": [[24, 47], [24, 35]], "smooth": false, "label": "西侧旅店",
        "route": { "from": "村口", "to": "西侧旅店",
          "steps": ["从村西口进来，靠北进第一间旅店。"],
          "sources": [{ "label": "Hrs-Game · 维斯帕米尔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0712.html" }]
        }
      },
      { "kind": "minor", "pts": [[37, 48], [46, 52], [52, 53]], "smooth": false, "label": "杂货店",
        "route": { "from": "村中南街", "to": "道具店",
          "steps": ["由中央路口向南到道具店门前，与商人交互。"],
          "sources": [{ "label": "Hrs-Game · 维斯帕米尔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0712.html" }]
        }
      },
      { "kind": "minor", "pts": [[46, 52], [45, 47], [44, 44]], "smooth": false, "label": "道具店旁的普通箱",
        "route": { "from": "杂货店旁", "to": "雷之精灵石（大）",
          "steps": ["从道具店西北侧绕到房墙旁，在低街拿箱。"],
          "sources": [{ "label": "Hrs-Game · 维斯帕米尔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0712.html" }]
        }
      },
      { "kind": "minor", "pts": [[89, 18], [88, 31], [88, 46], [94, 48], [98, 48]], "smooth": false, "label": "沿东侧出村至洞窟",
        "route": { "from": "东北上街", "to": "漆黑洞窟",
          "steps": ["沿上街最东侧转南，到东南出口；欧菲莉亚第4章剧情后进入。"],
          "sources": [{ "label": "Hrs-Game · 维斯帕米尔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0712.html" }]
        }
      },
      { "kind": "minor", "pts": [[24, 35], [24, 30], [20, 28]], "smooth": false, "label": "西侧屋檐",
        "route": { "from": "西侧旅店外", "to": "村西民居与风车",
          "steps": ["在旅店门前向北沿西侧屋檐走一小段。"],
          "sources": [{ "label": "Hrs-Game · 维斯帕米尔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0712.html" }]
        }
      },
      { "kind": "minor", "pts": [[37, 48], [39, 53], [43, 60]], "smooth": false, "label": "低处居民路",
        "route": { "from": "中央岔路", "to": "下街民居",
          "steps": ["在村中沿阶梯南下，走低街到居民活动位置。"],
          "sources": [{ "label": "Hrs-Game · 维斯帕米尔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0712.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 49], "to": "western_wispermill_flats", "label": "西口", "lp": "t" },
      { "kind": "exit", "at": [98, 48], "to": "ebony_grotto", "label": "漆黑洞窟", "lp": "t", "dir": "东" },
      { "kind": "npc", "at": [9, 49], "label": "村口村民", "npc": [5], "lp": "b" },
      { "kind": "npc", "at": [32, 40], "label": "村民（精灵石）", "npc": [6], "lp": "l" },
      { "kind": "inn", "at": [24, 35], "label": "旅店", "lp": "l" },
      { "kind": "npc", "at": [35, 47], "label": "苦恼的村民", "npc": [0], "lp": "b" },
      { "kind": "save", "at": [75, 18], "label": "存档点", "lp": "t" },
      { "kind": "npc", "at": [69, 22], "label": "莉安娜", "npc": [1], "lp": "l" },
      { "kind": "npc", "at": [53, 33], "label": "村民", "npc": [3], "lp": "b" },
      { "kind": "shop", "at": [52, 53], "label": "杂货店", "lp": "l" },
      { "kind": "npc", "at": [65, 32], "label": "提拉奇亚", "lp": "r" },
      { "kind": "npc", "at": [84, 18], "label": "苗条的农妇", "npc": [4], "lp": "r" },
      { "kind": "npc", "at": [43, 60], "label": "老妇人", "npc": [2], "lp": "r" },
      { "kind": "chest", "at": [44, 44], "tr": [0], "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 维斯帕米尔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0712.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "对照村庄图区分上下两条街与东侧洞口；牢房位置仅作剧情参照。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [89, 18], "roads": [1, 5], "note": "从东北上街折向南，下到漆黑洞窟方向的出口。" }
    ]
  },
  "ebony_grotto": {
    "theme": "cave",
    "size": [146, 77],
    "note": "外段从维斯帕米尔进入，沿两条绕岩通路汇合，经第五支火把附近进入内段。内段火把与存档点用于定位多条隐坡，最后从右侧回环上到马提亚斯所在地；金钢合金帽在第八、九支火把之间的高台。",
    "zones": [
      { "kind": "room", "rect": [4, 7, 60, 63], "label": "外段" },
      { "kind": "room", "rect": [76, 7, 68, 63], "label": "内段" }
    ],
    "paths": [
      { "kind": "main", "pts": [[4, 54], [12, 52]], "smooth": false, "label": "洞口至存档",
        "route": { "from": "维斯帕米尔", "to": "入口存档点",
          "steps": ["过洞口不远沿通路到第一处存档点。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }]
        }
      },
      { "kind": "minor", "pts": [[12, 52], [11, 45], [13, 30], [15, 20]], "smooth": false, "label": "入口北端宝箱",
        "route": { "from": "外段入口存档点", "to": "复活的橄榄（大）",
          "steps": ["由存档点上去后坚持走左侧，沿岩壁上行到顶。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[17, 44], [25, 43], [28, 39], [26, 33]], "smooth": false, "label": "石笋后的巨人棍棒",
        "route": { "from": "外段第一个岔口", "to": "巨人棍棒",
          "steps": ["从入口存档点上去，岔口往右后立刻再右，从两根大石笋间通过。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[12, 52], [17, 44], [31, 32], [40, 29], [49, 32]], "smooth": false, "label": "外段上路",
        "route": { "from": "入口存档点", "to": "外段中段岔口",
          "steps": ["由入口向东绕过岩台，走到第三支火把前的岔口。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }]
        }
      },
      { "kind": "minor", "pts": [[40, 29], [40, 38], [49, 39]], "smooth": false, "label": "第三支火把岩缝",
        "route": { "from": "第三支火把", "to": "外段BP恢复的石榴",
          "steps": ["顺第三支火把的斜坡向上，往右穿过岩洞到宝箱。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[49, 32], [54, 39], [50, 51], [56, 56]], "smooth": false, "label": "外段中部回绕",
        "route": { "from": "外段中段岔口", "to": "第五支火把下方",
          "steps": ["接主路向东，经回绕向内段的通路。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }]
        }
      },
      { "kind": "hidden", "pts": [[56, 56], [48, 59], [43, 55], [43, 50]], "smooth": false, "label": "第五支火把左墙暗坡",
        "route": { "from": "外段第五支火把", "to": "HP/SP恢复的果酱",
          "steps": ["火把左边的岩壁内有隐藏斜坡，上去开箱。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[56, 56], [63, 46], [68, 44], [75, 44], [80, 43]], "smooth": false, "label": "内段换区",
        "route": { "from": "外段第五支火把", "to": "内段换区入口",
          "steps": ["循主通路向东到洞中换区门槛。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 43], [86, 44], [89, 39]], "smooth": false, "label": "内段入口红箱",
        "route": { "from": "内段换景口", "to": "HP全体恢复的葡萄",
          "steps": ["过换区口立即查看右手边，打开靠近入口的红箱。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[80, 43], [90, 48], [96, 46]], "smooth": false, "label": "内段第一个存档点",
        "route": { "from": "内段换景口", "to": "内段第一个存档点",
          "steps": ["沿进入内段后的廊道走到存档点。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }]
        }
      },
      { "kind": "minor", "pts": [[96, 46], [103, 50], [104, 58], [95, 62]], "smooth": false, "label": "内段存档点下坡回转",
        "route": { "from": "内段第一个存档点", "to": "内段BP恢复的石榴",
          "steps": ["从存档点右走，下小坡后回绕到宝箱。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[99, 31], [90, 28], [83, 26]], "smooth": false, "label": "第三支火把往左下坡",
        "route": { "from": "内段第三支火把", "to": "SP恢复的李子（大）",
          "steps": ["在内段第三支火把处走左侧下坡。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[96, 46], [102, 42], [99, 31], [104, 24], [113, 34], [113, 46], [121, 46]], "smooth": false, "label": "内段中路",
        "route": { "from": "内段存档点", "to": "内段中部回环",
          "steps": ["由存档点绕向第五、六支火把，再行至靠右侧的第八支火把一带。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }]
        }
      },
      { "kind": "stairs", "pts": [[104, 24], [104, 16], [97, 12], [88, 14]], "smooth": false, "label": "火把旁斜坡至护符",
        "route": { "from": "内段第五支火把", "to": "雷电避邪符",
          "steps": ["在第五支火把旁沿坡上去，再循上方通道向左。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[121, 46], [119, 38], [122, 32], [125, 35]], "smooth": false, "label": "第八、九火把之间上高台",
        "route": { "from": "第八至第九支火把间", "to": "金钢合金帽",
          "steps": ["沿两火把之间的左侧斜坡上高台，走到铺石路后向左掉头；紫箱需泰里翁。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[104, 24], [108, 29], [110, 31]], "smooth": false, "label": "第五支火把下方暗坡",
        "route": { "from": "内段第五支火把", "to": "猛毒耐性石",
          "steps": ["从火把向下偏右，在岩缝里找隐藏斜坡，坡尽头取箱。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[113, 34], [116, 26], [121, 22], [124, 17]], "smooth": false, "label": "第五、六支火把间的右侧隐藏坡",
        "route": { "from": "内段第五至第六支火把间", "to": "复活的橄榄（大）",
          "steps": ["贴右侧岩壁，在较靠近第六支火把处进入隐藏斜坡。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[121, 46], [130, 43], [135, 47], [138, 43], [137, 33], [132, 28]], "smooth": false, "label": "终盘回环与存档点",
        "route": { "from": "内段高台路口", "to": "第十支火把与最终存档点",
          "steps": ["绕过右侧岩柱，沿主路接至最终存档点；去下方箱子从第十支火把的岔道走。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }]
        }
      },
      { "kind": "minor", "pts": [[135, 47], [135, 54], [129, 61]], "smooth": false, "label": "第十支火把下行",
        "route": { "from": "内段第十支火把", "to": "30,000叶",
          "steps": ["在第十支火把向下走，遇岔口继续向下到红箱。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[132, 28], [135, 21], [139, 15], [139, 8]], "smooth": false, "label": "最终存档通往Boss",
        "route": { "from": "Boss前存档点", "to": "马提亚斯",
          "steps": ["走存档点北侧的上行路，到洞穴终点。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }]
        }
      },
      { "kind": "main", "pts": [[17, 44], [21, 53], [27, 57], [37, 57], [43, 63], [53, 63], [56, 56]], "smooth": false, "label": "外段绕岩的南路",
        "route": { "from": "入口第一处分岔", "to": "外段换区前",
          "steps": ["沿南侧绕过大岩块后回到外段主路。"],
          "sources": [{ "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [4, 54], "to": "wispermill", "label": "往维斯帕米尔", "lp": "t" },
      { "kind": "save", "at": [12, 52], "label": "入口存档点", "lp": "b" },
      { "kind": "chest", "at": [15, 20], "tr": [0], "lp": "r" },
      { "kind": "chest_red", "at": [26, 33], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [49, 39], "tr": [2], "lp": "b" },
      { "kind": "landmark", "at": [56, 56], "label": "火盆", "lp": "t" },
      { "kind": "chest_red", "at": [43, 50], "tr": [3], "lp": "b" },
      { "kind": "chest_red", "at": [89, 39], "tr": [4], "lp": "t" },
      { "kind": "save", "at": [96, 46], "label": "内层存档点", "lp": "l" },
      { "kind": "chest", "at": [95, 62], "tr": [5], "lp": "r" },
      { "kind": "chest", "at": [83, 26], "tr": [6], "lp": "r" },
      { "kind": "landmark", "at": [104, 24], "label": "火盆", "lp": "r" },
      { "kind": "landmark", "at": [113, 34], "label": "火盆", "lp": "b" },
      { "kind": "chest_red", "at": [88, 14], "tr": [7], "lp": "r" },
      { "kind": "chest_purple", "at": [125, 35], "tr": [10], "lp": "l" },
      { "kind": "chest_red", "at": [110, 31], "tr": [8], "lp": "l" },
      { "kind": "chest", "at": [124, 17], "tr": [9], "lp": "l" },
      { "kind": "save", "at": [132, 28], "label": "Boss前存档点", "lp": "r" },
      { "kind": "chest_red", "at": [129, 61], "tr": [11], "lp": "l" },
      { "kind": "boss", "at": [139, 8], "label": "马提亚斯", "lp": "l" },
      { "kind": "landmark", "at": [74, 44], "label": "进入内段", "lp": "t" },
      { "kind": "landmark", "at": [99, 31], "label": "火把③（内段）", "lp": "t" },
      { "kind": "landmark", "at": [135, 47], "label": "火把⑩（内段）", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 漆黑洞窟前后半", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0713.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "宝箱与路线根据分区图及逐箱记录核对，火把序号作为指路参照。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [121, 46], "roads": [12, 14, 17], "note": "这里分去金钢合金帽高台和最终存档点方向。" }
    ]
  }
});
