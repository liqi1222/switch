OT2.addDetail("riverlands", {
  "clearbrook": {
    "theme": "village",
    "size": [126, 64],
    "note": "沿西口进西岸村街，北面坡地是酒馆和杂货店，杰夫住在村中支路。主路经过旅店、河边木桥和墓地，再向东通通往里欧洞窟的道路。需开锁的金矿石箱贴东段阶梯；HP恢复的葡萄在码头附近树后。",
    "zones": [
      { "kind": "water", "poly": [[76, 26], [82, 24], [86, 26], [87, 31], [84, 36], [83, 42], [85, 47], [89, 50], [89, 58], [83, 58], [79, 54], [77, 49], [77, 43], [78, 38], [78, 33]] },
      { "kind": "water", "poly": [[24, 43], [32, 42], [40, 43], [44, 48], [44, 53], [37, 53], [33, 48], [26, 48]] },
      { "kind": "deck", "rect": [31, 40, 7, 4], "label": "木码头" },
      { "kind": "house", "rect": [30, 25, 12, 7], "label": "杰夫家" },
      { "kind": "building", "rect": [24, 12, 12, 8], "label": "酒馆" },
      { "kind": "building", "rect": [44, 14, 12, 8], "label": "杂货店" },
      { "kind": "building", "rect": [63, 26, 12, 8], "label": "旅店" },
      { "kind": "grass", "rect": [91, 16, 13, 10], "label": "墓地" }
    ],
    "paths": [
      { "kind": "main", "pts": [[6, 39], [17, 39], [23, 37], [31, 36], [43, 34], [48, 35]], "smooth": false, "label": "西口到村街分岔",
        "route": { "from": "西库利亚布鲁克川道入口", "to": "西岸村街 A",
          "steps": ["从西口沿村街走过几处住宅，到村中坡道前。"],
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }]
        }
      },
      { "kind": "bridge", "pts": [[76, 45], [81, 44], [87, 45]], "smooth": false, "label": "村东木桥跨溪",
        "route": { "from": "旅店外岸路", "to": "墓地脚下",
          "steps": ["沿木桥跨过溪流，由旅店一侧到东岸。"],
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }]
        }
      },
      { "kind": "main", "pts": [[87, 45], [92, 41], [101, 42], [111, 44], [121, 44]], "smooth": false, "label": "东岸主路与里欧洞窟口",
        "route": { "from": "东岸岔路 C", "to": "通往里欧洞窟的道路",
          "steps": ["沿东岸主路朝东，经过墓地岔路和村边台阶，到通往里欧洞窟的道路。"],
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }, { "label": "ArrPeeGeeZ · 亚芬第1章与村内宝箱实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns.html" }]
        }
      },
      { "kind": "stairs", "pts": [[48, 35], [47, 29], [49, 23]], "smooth": false, "label": "北坡通杂货店",
        "route": { "from": "西岸村街 A", "to": "杂货店",
          "steps": ["沿村街北坡上行，进高处的杂货店。"],
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }, { "label": "ArrPeeGeeZ · 亚芬第1章与村内宝箱实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns.html" }]
        }
      },
      { "kind": "minor", "pts": [[31, 36], [36, 34], [37, 31], [38, 30]], "smooth": false, "label": "杰夫家的铁斧",
        "route": { "from": "西岸住宅支路", "to": "杰夫家红箱",
          "steps": ["从主路上短坡到杰夫家，红箱在屋内。"],
          "caution": "杰夫守门时需挑战或唆使。",
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[68, 45], [69, 39], [69, 34]], "smooth": false, "label": "通往旅店的短路",
        "route": { "from": "西岸转角 B", "to": "旅店",
          "steps": ["村街转向西岸的桥之前，沿北侧支路到旅店。"],
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }]
        }
      },
      { "kind": "minor", "pts": [[23, 37], [25, 31], [27, 26]], "smooth": false, "label": "西侧靠坡的住宅",
        "route": { "from": "西岸村街", "to": "西侧住宅",
          "steps": ["从西口进入后沿靠北的短坡到住宅入口。"],
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }]
        }
      },
      { "kind": "minor", "pts": [[49, 23], [53, 25], [56, 28]], "smooth": false, "label": "从杂货店坡道到盖尔塔斯",
        "route": { "from": "杂货店坡顶", "to": "盖尔塔斯",
          "steps": ["以杂货店招牌为路标，在高处住宅前找盖尔塔斯。"],
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }]
        }
      },
      { "kind": "stairs", "pts": [[92, 41], [93, 35], [96, 28], [99, 23]], "smooth": false, "label": "东岸上坡到墓地",
        "route": { "from": "墓地脚下", "to": "村东墓地",
          "steps": ["下桥后先沿向北的坡路走，墓地附近可找到梅莉儿。"],
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }]
        }
      },
      { "kind": "minor", "pts": [[101, 42], [105, 38], [108, 39]], "smooth": false, "label": "东侧阶梯旁的金矿石紫箱",
        "route": { "from": "东岸主路", "to": "貌似金矿石的东西",
          "steps": ["走过墓地入口再沿东岸向东，在村外出口前的台阶旁开箱。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }, { "label": "ArrPeeGeeZ · 亚芬第1章与村内宝箱实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[31, 36], [32, 41], [35, 41], [40, 41]], "smooth": false, "label": "河边码头与树后的葡萄",
        "route": { "from": "西岸村街", "to": "HP恢复的葡萄",
          "steps": ["从亚芬家的村街一侧向南到木码头，绕到树后取箱。"],
          "sources": [{ "label": "ArrPeeGeeZ · 亚芬第1章与村内宝箱实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[48, 35], [54, 38], [59, 40], [62, 44], [68, 45], [76, 45]], "smooth": false, "label": "村街绕向旅店和木桥",
        "route": { "from": "西岸村街 A", "to": "旅店外岸路",
          "steps": ["从杂货店坡道前往东南走，经过旅店岔口后沿岸到桥头。"],
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }]
        }
      },
      { "kind": "stairs", "pts": [[23, 37], [25, 34], [28, 29], [30, 23], [30, 19]], "smooth": false, "label": "西侧坡地上的酒馆",
        "route": { "from": "西岸村街", "to": "酒馆",
          "steps": ["从村西沿北侧坡地走高一些，常客和玛格在酒馆里。"],
          "sources": [{ "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" }, { "label": "ArrPeeGeeZ · 亚芬第1章与村内宝箱实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 39], "to": "west_clearbrook_traverse", "label": "西口", "lp": "t" },
      { "kind": "exit", "at": [121, 44], "to": "path_of_rhiyo", "label": "东口", "lp": "t" },
      { "kind": "npc", "at": [37, 31], "label": "杰夫", "npc": [4], "lp": "t" },
      { "kind": "chest_red", "at": [38, 30], "tr": [1], "lp": "r", "note": "杰夫家中" },
      { "kind": "npc", "at": [94, 30], "label": "老婆婆（强敌）", "npc": [0], "lp": "l" },
      { "kind": "npc", "at": [56, 28], "label": "盖尔塔斯", "npc": [5], "lp": "r" },
      { "kind": "hidden", "at": [59, 29], "tr": [5], "label": "坚果（盖尔塔斯）", "lp": "b", "note": "对盖尔塔斯打听/探查后出现" },
      { "kind": "inn", "at": [69, 34], "label": "旅店", "lp": "r" },
      { "kind": "tavern", "at": [30, 19], "label": "酒馆", "npc": [1, 2], "lp": "t", "note": "常客（打听后杂货店追加元素轻甲）、厨师玛格在此" },
      { "kind": "npc", "at": [65, 42], "label": "梅莉儿之母", "npc": [3], "lp": "t" },
      { "kind": "shop", "at": [49, 23], "label": "杂货店", "lp": "l" },
      { "kind": "npc", "at": [27, 26], "label": "孙女", "npc": [6], "lp": "l" },
      { "kind": "hidden", "at": [34, 43], "tr": [4], "label": "银斧（孙女）", "lp": "b", "note": "对孙女打听/探查（情报Lv10）后出现" },
      { "kind": "hidden", "at": [99, 23], "tr": [3], "label": "橄榄花（梅莉儿）", "lp": "t", "note": "墓地旁的梅莉儿，必须在支线「孤儿梅莉儿（1）」完成前打听/探查获取" },
      { "kind": "chest_purple", "at": [108, 39], "tr": [2], "lp": "t", "note": "村东台阶旁，需盗贼" },
      { "kind": "landmark", "at": [35, 41], "label": "码头·钓鱼人", "lp": "b" },
      { "kind": "chest", "at": [40, 41], "tr": [0], "lp": "r", "note": "码头旁树后" }
    ],
    "sources": [
      { "label": "Hrs-Game · 库利亚布鲁克村道、设施与隐藏物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0300.html" },
      { "label": "ArrPeeGeeZ · 亚芬第1章与村内宝箱实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "以村庄图与逐箱走法核对设施和宝箱相对方位；曲折岸线与支路拐角为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [48, 35], "roads": [0, 3, 11], "note": "北坡是杂货店；沿村街往东南去旅店和村东桥。" },
      { "label": "B", "at": [68, 45], "roads": [5, 11], "note": "北侧进旅店，东侧过桥。" },
      { "label": "C", "at": [87, 45], "roads": [1, 2], "note": "顺东岸找墓地岔路或继续到村外。" }
    ]
  },
  "west_clearbrook_traverse": {
    "theme": "field",
    "size": [110, 82],
    "note": "库利亚布鲁克西口出来，到存档点前的分岔。北侧过桥接南柏达弗尔崖道；向南走两段桥面，从河湾转到南库利亚布鲁克川道。三只宝箱分在北桥南侧、存档点南桥与西侧河湾。",
    "zones": [
      { "kind": "water", "poly": [[39, 14], [45, 10], [50, 12], [51, 19], [51, 24], [48, 26], [44, 27], [39, 24]] },
      { "kind": "water", "poly": [[46, 40], [56, 42], [68, 41], [78, 41], [91, 47], [88, 53], [74, 48], [68, 50], [57, 48], [44, 46]] },
      { "kind": "water", "poly": [[8, 58], [17, 58], [27, 58], [32, 60], [40, 62], [42, 67], [35, 67], [27, 64], [20, 64], [9, 64]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[103, 44], [91, 44], [83, 40], [78, 37], [68, 37], [61, 37]], "smooth": false, "label": "村口到存档点分岔",
        "route": { "from": "库利亚布鲁克出口", "to": "存档点岔路 A",
          "steps": ["从村口向西沿横道走，经过下坡，到靠桥的存档点。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "main", "pts": [[22, 69], [39, 70], [51, 73], [68, 75], [89, 75], [103, 75]], "smooth": false, "label": "河湾主路接南川道",
        "route": { "from": "西南桥边 B", "to": "南库利亚布鲁克川道出口",
          "steps": ["过西边的短桥后沿下方河岸向东，一直走到南川道图口。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "bridge", "pts": [[68, 37], [68, 46], [67, 52]], "smooth": false, "label": "存档点向南过桥",
        "route": { "from": "存档点岔路 A", "to": "南桥南端",
          "steps": ["从存档点先向右，再朝下走过河，抵达南岸。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "main", "pts": [[61, 37], [56, 33], [55, 26], [54, 19]], "smooth": false, "label": "存档点转向北桥",
        "route": { "from": "存档点岔路 A", "to": "北桥东端",
          "steps": ["从存档点取上方窄路，向西北到北桥。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "bridge", "pts": [[21, 56], [21, 62], [22, 69]], "smooth": false, "label": "西南支路的短桥",
        "route": { "from": "河边巨大的蛋拾取处的台地", "to": "西南桥边 B",
          "steps": ["沿农妇一侧的支路一直向西，下短桥到河湾。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[67, 52], [62, 54], [63, 59], [66, 61]], "smooth": false, "label": "南桥后下坡取复活的橄榄",
        "route": { "from": "南桥南端", "to": "复活的橄榄",
          "steps": ["过存档点南边的桥后，沿短坡绕到桥边的复活的橄榄箱。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[67, 52], [56, 53], [47, 53], [35, 50], [28, 50], [21, 56]], "smooth": false, "label": "河岸鱼贩与巨大的蛋拾取处",
        "route": { "from": "南桥南端", "to": "河边巨大的蛋拾取处的台地",
          "steps": ["下南桥转向西侧河岸，经过鱼贩。取得巨大的蛋情报后可在西面岸边的拾取点找到巨大的蛋。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "bridge", "pts": [[54, 19], [47, 19], [38, 19]], "smooth": false, "label": "北桥到西岸",
        "route": { "from": "北桥东端", "to": "北桥西端",
          "steps": ["沿北桥跨过河槽。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "main", "pts": [[38, 19], [29, 17], [22, 13], [22, 7]], "smooth": false, "label": "北桥西端往南柏达弗尔崖道",
        "route": { "from": "北桥西端", "to": "南柏达弗尔崖道出口",
          "steps": ["过桥沿西岸往上，走到西北一侧的出入口。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "minor", "pts": [[38, 19], [35, 24], [34, 29], [36, 34]], "smooth": false, "label": "北桥南侧的装了破烂儿的小袋子与农妇",
        "route": { "from": "北桥西端", "to": "亲切的农妇",
          "steps": ["从北桥西端向南回绕，经过宝箱后走到农妇所在的短枝。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[22, 69], [16, 68], [8, 70]], "smooth": false, "label": "河湾最西端的HP恢复的葡萄",
        "route": { "from": "西南桥边 B", "to": "HP恢复的葡萄",
          "steps": ["过西南岸边的短桥后，转向左侧河岸取箱。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [103, 44], "to": "clearbrook", "label": "往库利亚布鲁克", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [103, 75], "to": "south_clearbrook_traverse", "label": "往南库利亚布鲁克川道", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [22, 7], "to": "cliftlands/south_bolderfall_pass", "label": "往南柏达弗尔崖道", "lp": "b", "dir": "北" },
      { "kind": "save", "at": [61, 37], "label": "存档点", "lp": "t" },
      { "kind": "npc", "at": [47, 53], "label": "鱼贩（河边）", "npc": [0], "lp": "l", "note": "亚芬第 1 章后出现在这里。" },
      { "kind": "chest", "at": [34, 29], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [66, 61], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [8, 70], "tr": [2], "lp": "l" },
      { "kind": "npc", "at": [36, 34], "label": "亲切的农妇", "npc": [1], "lp": "t", "note": "在北桥西端的南侧短枝。向她打听或探查可知巨大的蛋位置。" },
      { "kind": "hidden", "at": [28, 50], "tr": [3], "label": "巨大的蛋（农妇）", "lp": "l", "note": "对亲切的农妇打听/探查后出现" },
      { "kind": "landmark", "at": [78, 37], "label": "旅行青年克里斯", "lp": "b", "note": "旅行青年只在符合初始主角条件时出现，图点按此区域示意。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" },
      { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }
    ],
    "reviewNote": "桥位及三箱对照攻略图和文字。河槽宽度按两岸间距示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [61, 37], "roads": [0, 3], "note": "右侧转下过南桥，往北找北桥。" },
      { "label": "B", "at": [22, 69], "roads": [1, 4, 10], "note": "西侧有葡萄，东侧出口接南川道。" }
    ]
  },
  "south_clearbrook_traverse": {
    "theme": "field",
    "size": [117, 76],
    "note": "西口接西库利亚布鲁克川道，沿上方长岸道向东。东北支路通双子瀑布；向南跨水到存档点。沿下方河岸向东去南桑谢德沙道，过西侧桥去东圣特布里吉川道。",
    "zones": [
      { "kind": "water", "poly": [[4, 40], [21, 40], [32, 42], [44, 44], [55, 40], [68, 38], [80, 36], [86, 34], [92, 38], [105, 42], [110, 51], [102, 49], [93, 45], [87, 43], [82, 43], [72, 46], [60, 49], [47, 50], [33, 49], [20, 46], [4, 46]] },
      { "kind": "water", "poly": [[5, 52], [14, 52], [21, 54], [27, 54], [34, 59], [35, 66], [28, 65], [24, 61], [17, 59], [10, 58], [5, 59]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[6, 30], [20, 30], [37, 30], [47, 30], [70, 30], [79, 30]], "smooth": false, "label": "西川道口沿北岸长路向东",
        "route": { "from": "西库利亚布鲁克川道出口", "to": "东侧岔路 A",
          "steps": ["从西口沿长岸道向右，经过橄榄岔枝，再到右侧出入口处分路。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "main", "pts": [[101, 57], [107, 57], [112, 57]], "smooth": false, "label": "南岸东端去南桑谢德沙道",
        "route": { "from": "存档点下方的东端路口", "to": "南桑谢德沙道出口",
          "steps": ["向南过桥，经过存档点下到南岸横路后转东，从右端进入沙道。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "minor", "pts": [[79, 30], [80, 25], [86, 23], [92, 20], [86, 18], [83, 15], [83, 11]], "smooth": false, "label": "瀑布口的上坡岔路",
        "route": { "from": "东侧岔路 A", "to": "双子瀑布入口",
          "steps": ["在指向桑兰多一带的路标附近，沿靠瀑布的支路上行到洞口。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "main", "pts": [[87, 48], [94, 50], [101, 52], [101, 57], [85, 57]], "smooth": false, "label": "东桥下桥后的河岸",
        "route": { "from": "东桥南端", "to": "南岸存档岔路 B",
          "steps": ["过桥后沿南岸短回弯到存档点，再进入东西向的下方岸道。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "bridge", "pts": [[79, 30], [82, 35], [85, 42], [87, 48]], "smooth": false, "label": "东桥跨水去存档点",
        "route": { "from": "东侧岔路 A", "to": "东桥南端",
          "steps": ["在上方长岸道右端向南走桥面，抵达存档点一侧。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "main", "pts": [[85, 57], [69, 57], [55, 57], [44, 57], [31, 57]], "smooth": false, "label": "下方长岸道往西",
        "route": { "from": "南岸存档岔路 B", "to": "西桥东端",
          "steps": ["从存档点沿南岸一直向西，走到去圣特布里吉方向的桥。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "minor", "pts": [[37, 30], [35, 35], [40, 38], [46, 39]], "smooth": false, "label": "西口以东的复活的橄榄",
        "route": { "from": "上方长岸道", "to": "复活的橄榄",
          "steps": ["进图后贴下侧找一道短坡，绕到河岸的复活的橄榄箱。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[87, 48], [82, 48], [80, 52]], "smooth": false, "label": "存档点左侧的 500 叶",
        "route": { "from": "东桥南端", "to": "500 叶宝箱",
          "steps": ["下桥后向左侧走，在靠水的凹处开红箱。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[77, 57], [76, 62], [77, 67], [86, 68]], "smooth": false, "label": "南岸凹处的HP恢复的葡萄",
        "route": { "from": "下方长岸道", "to": "HP恢复的葡萄",
          "steps": ["沿圣特布里吉方向的下方岸道，朝南沿短坡绕入水边。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[20, 62], [26, 63], [26, 69]], "smooth": false, "label": "圣特布里吉方向的药的素材",
        "route": { "from": "西桥西端", "to": "药的素材",
          "steps": ["从圣特布里吉方向入图，经过西端折弯，向南走到箱子。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "bridge", "pts": [[31, 57], [24, 57], [20, 62]], "smooth": false, "label": "南岸西端的桥",
        "route": { "from": "西桥东端", "to": "西桥西端",
          "steps": ["沿西端桥面跨过水槽，接上通往圣特布里吉的岸道。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      },
      { "kind": "main", "pts": [[20, 62], [17, 66], [7, 70]], "smooth": false, "label": "沿西侧河岸出图",
        "route": { "from": "西桥西端", "to": "东圣特布里吉川道出口",
          "steps": ["下桥后向西贴岸，直到地图西南方出口。"],
          "sources": [{ "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 30], "to": "west_clearbrook_traverse", "label": "往西库利亚布鲁克川道", "lp": "r", "dir": "西" },
      { "kind": "exit", "at": [112, 57], "to": "sunlands/southern_sunshade_sands", "label": "往南桑谢德沙道", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [83, 11], "to": "twin_falls", "label": "往双子瀑布（危险度20）", "lp": "l", "dir": "北" },
      { "kind": "exit", "at": [7, 70], "to": "east_saintsbridge_traverse", "label": "往东圣特布里吉川道", "lp": "t", "dir": "西" },
      { "kind": "save", "at": [98, 52], "label": "存档点", "lp": "t" },
      { "kind": "npc", "at": [44, 57], "label": "迷路的爷爷", "npc": [0], "lp": "b", "note": "亚芬第1章后出现，支线「与孙子重逢」" },
      { "kind": "chest", "at": [86, 68], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [26, 69], "tr": [1], "lp": "l" },
      { "kind": "chest_red", "at": [80, 52], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [46, 39], "tr": [3], "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 西／南库利亚布鲁克川道、渡桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0302.html" },
      { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }
    ],
    "reviewNote": "桥、两层河岸路及四箱按攻略定位。水面轮廓为岸线之间的示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [79, 30], "roads": [0, 2, 4], "note": "北路进入双子瀑布，向南走桥去存档点和沙道。" },
      { "label": "B", "at": [85, 57], "roads": [3, 5], "note": "沿南岸往西去东圣特布里吉川道。" }
    ]
  },
  "path_of_rhiyo": {
    "theme": "forest",
    "size": [116, 72],
    "note": "从库利亚布鲁克沿溪边向东，在两个桥面相接的小岛上有宝箱。沿北边继续到洞口前存档点，西侧的岩缝里有李子树液。",
    "zones": [
      { "kind": "water", "poly": [[42, 45], [46, 39], [50, 37], [54, 37], [55, 41], [51, 47], [50, 52], [46, 55], [43, 52]] },
      { "kind": "water", "poly": [[69, 46], [77, 42], [82, 42], [93, 44], [103, 44], [112, 47], [112, 53], [103, 51], [94, 51], [83, 50], [77, 50], [70, 52]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[6, 47], [18, 47], [27, 46], [31, 40], [36, 37], [43, 39]], "smooth": false, "label": "沿溪岸从村口往东",
        "route": { "from": "库利亚布鲁克出口", "to": "桥前岔路 A",
          "steps": ["离村后沿溪岸前进，绕上短坡，到第一座桥前。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      },
      { "kind": "bridge", "pts": [[43, 39], [48, 41], [55, 42]], "smooth": false, "label": "西桥跨溪",
        "route": { "from": "桥前岔路 A", "to": "溪中小岛",
          "steps": ["沿西侧桥面到两条桥路相接的小岛。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "main", "pts": [[61, 53], [64, 57], [69, 58], [76, 54]], "smooth": false, "label": "沿小岛南侧绕向东桥",
        "route": { "from": "岛上岔路", "to": "岛东岔路 B",
          "steps": ["在岛上向东绕过空地，再折向第二座桥的岛侧桥头。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      },
      { "kind": "minor", "pts": [[31, 40], [34, 46], [38, 50]], "smooth": false, "label": "村口对岸的HP恢复的葡萄",
        "route": { "from": "西侧上坡", "to": "HP恢复的葡萄",
          "steps": ["从村口向东，往树木间的低处转入小块空地取箱。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[76, 54], [75, 60], [71, 63]], "smooth": false, "label": "两桥相接处的药的素材（扩散）",
        "route": { "from": "岛东岔路 B", "to": "药的素材（扩散）",
          "steps": ["在上第二座桥前向南进入小岛上的小空地取箱。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "hidden", "pts": [[93, 37], [84, 32], [74, 34]], "smooth": false, "label": "洞口前向西绕岩石",
        "route": { "from": "洞口前存档点", "to": "李子树液",
          "steps": ["从洞口前存档点往西，绕到岩石背面的隐藏路上，取得李子树液。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "main", "pts": [[55, 42], [58, 45], [58, 49], [61, 53]], "smooth": false, "label": "穿过溪中小岛",
        "route": { "from": "溪中小岛", "to": "岛上岔路",
          "steps": ["落到岛上后顺着岛西侧向南，到通往东桥的岛上转角。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      },
      { "kind": "bridge", "pts": [[76, 54], [79, 49], [81, 45], [84, 40]], "smooth": false, "label": "靠洞口的北桥",
        "route": { "from": "岛东岔路 B", "to": "北桥北端",
          "steps": ["沿第二座桥向北，接洞口前的坡地。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      },
      { "kind": "main", "pts": [[84, 40], [88, 39], [93, 37], [105, 37], [107, 30]], "smooth": false, "label": "上北岸过存档点进洞",
        "route": { "from": "北桥北端", "to": "里欧洞窟入口",
          "steps": ["从桥北端沿岸转东，经过存档点后再向北进入里欧洞窟。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 47], "to": "clearbrook", "label": "往库利亚布鲁克", "lp": "t", "dir": "西" },
      { "kind": "exit", "at": [107, 30], "to": "cave_of_rhiyo", "label": "里欧洞窟入口", "lp": "l", "dir": "北" },
      { "kind": "landmark", "at": [48, 41], "label": "西侧木桥", "lp": "t" },
      { "kind": "chest", "at": [38, 50], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [71, 63], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [74, 34], "tr": [2], "lp": "l" },
      { "kind": "save", "at": [93, 37], "label": "洞口前存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" },
      { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }
    ],
    "reviewNote": "两处桥面、岛上空地与洞口用文字交叉核对；水面宽度按两岸示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [43, 39], "roads": [0, 1], "note": "继续向东过西桥，葡萄支路在西侧上坡。" },
      { "label": "B", "at": [76, 54], "roads": [2, 4, 7], "note": "北桥去洞口，上桥前向南去小岛空地取药的素材（扩散）。" }
    ]
  },
  "cave_of_rhiyo": {
    "theme": "cave",
    "size": [118, 84],
    "note": "南口进图，先沿西侧洞道取超含毒的素材等宝箱。主路过地下水槽上的桥，再从上、下两条岔道分别取得药的素材（扩散）和SP恢复的李子。保存点附近有行商，旁边的拱门暗路通青铜背心，最深处是巨蛇。",
    "zones": [
      { "kind": "water", "poly": [[22, 39], [26, 40], [28, 44], [29, 47], [27, 50], [27, 53], [24, 56], [21, 55], [21, 51], [22, 47]] },
      { "kind": "water", "poly": [[57, 51], [62, 53], [65, 56], [68, 59], [68, 63], [62, 66], [57, 63], [54, 57]] },
      { "kind": "water", "poly": [[94, 65], [99, 65], [103, 68], [110, 69], [112, 73], [111, 77], [107, 72], [103, 71], [97, 69]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[15, 78], [15, 70], [18, 64], [19, 57], [19, 53]], "smooth": false, "label": "洞口沿西侧洞壁至初岔",
        "route": { "from": "里欧洞窟入口", "to": "西侧岔路 A",
          "steps": ["从南口走西侧窄道上坡，到第一处分岔。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      },
      { "kind": "minor", "pts": [[19, 53], [17, 42], [14, 38], [12, 35], [9, 34]], "smooth": false, "label": "入洞左侧的超含毒的素材",
        "route": { "from": "西侧岔路 A", "to": "超含毒的素材",
          "steps": ["进洞后沿左侧通道靠墙向北，在最西侧小角落开箱。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "stairs", "pts": [[31, 48], [39, 46], [43, 49], [43, 58], [39, 65], [35, 66]], "smooth": false, "label": "第一段坡阶下方的 500 叶",
        "route": { "from": "桥东侧下坡", "to": "500 叶宝箱",
          "steps": ["在第一段台阶下方走南向坡道，绕回岩角侧的低处取红箱。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "hidden", "pts": [[43, 23], [36, 20], [29, 21], [25, 26], [24, 36]], "smooth": false, "label": "两级台阶后绕岩取含毒的素材（扩散）",
        "route": { "from": "上方石桥北路", "to": "含毒的素材（扩散）",
          "steps": ["上两段台阶后，在火把附近找隐缝，绕过岩石到箱子所在支路。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "stairs", "pts": [[48, 22], [54, 17], [59, 15], [66, 13]], "smooth": false, "label": "北侧小平台的药的素材（扩散）",
        "route": { "from": "上层拐弯 B", "to": "药的素材（扩散）",
          "steps": ["沿桥北侧再上阶，到靠洞壁的小平台取箱。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[68, 45], [65, 51], [69, 57], [74, 60]], "smooth": false, "label": "过桥后下到水边取SP恢复的李子",
        "route": { "from": "中央岔路 C", "to": "SP恢复的李子",
          "steps": ["过桥后走第一段台阶下方，沿南边低处到水边，取木箱。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[89, 61], [92, 68], [100, 72], [107, 76]], "smooth": false, "label": "瀑布下坡去增强SP的坚果",
        "route": { "from": "行商前的南侧分路", "to": "增强SP的坚果",
          "steps": ["在可看到行商的最后一处分岔走下坡，沿瀑布旁低路往东南找红箱。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[82, 24], [76, 20], [72, 19]], "smooth": false, "label": "存档点左侧的秘药的素材（扩散）",
        "route": { "from": "Boss 前存档点", "to": "秘药的素材（扩散）",
          "steps": ["在存档点朝左，沿上边的短路打开可见的木箱。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "hidden", "pts": [[91, 45], [99, 45], [100, 51], [105, 54], [109, 46]], "smooth": false, "label": "行商右侧拱门暗路",
        "route": { "from": "行商旁岔口 D", "to": "青铜背心",
          "steps": ["从行商右手旁绕到最终空地前的拱门，穿过暗路，在东壁凹处取箱。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "bridge", "pts": [[19, 53], [25, 50], [31, 48]], "smooth": false, "label": "西侧通往上层的桥",
        "route": { "from": "西侧岔路 A", "to": "桥东侧下坡",
          "steps": ["沿桥跨过地下水槽，再决定走向上层或沿坡往南。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      },
      { "kind": "main", "pts": [[31, 48], [37, 44], [42, 39], [42, 33], [43, 23], [48, 22]], "smooth": false, "label": "桥东上坡至上层拐弯",
        "route": { "from": "桥东侧下坡", "to": "上层拐弯 B",
          "steps": ["从桥东端沿岩壁向北上坡，经过能转入左侧隐缝的路口。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      },
      { "kind": "main", "pts": [[48, 22], [55, 22], [64, 23], [69, 28], [72, 34], [66, 38], [68, 45]], "smooth": false, "label": "上层通路绕到中央低处",
        "route": { "from": "上层拐弯 B", "to": "中央岔路 C",
          "steps": ["沿洞窟中部的上层长路向东，再转下中央岔路。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      },
      { "kind": "main", "pts": [[68, 45], [77, 43], [86, 45], [91, 45]], "smooth": false, "label": "过中央岔路到行商",
        "route": { "from": "中央岔路 C", "to": "行商旁岔口 D",
          "steps": ["沿着石壁横走到行商附近，箱路要在这里分开。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      },
      { "kind": "main", "pts": [[91, 45], [91, 51], [87, 56], [89, 61]], "smooth": false, "label": "行商附近往瀑布下坡",
        "route": { "from": "行商旁岔口 D", "to": "行商前的南侧分路",
          "steps": ["从行商附近转向地势较低的南侧，走到靠近瀑布的折弯。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      },
      { "kind": "main", "pts": [[91, 45], [89, 36], [88, 31], [82, 24]], "smooth": false, "label": "行商转北到 Boss 前存档点",
        "route": { "from": "行商旁岔口 D", "to": "Boss 前存档点",
          "steps": ["由行商身边绕过岩壁向北，走到最后的存档点。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      },
      { "kind": "main", "pts": [[82, 24], [90, 27], [95, 29], [98, 22], [101, 14]], "smooth": false, "label": "存档点沿洞壁至巨蛇",
        "route": { "from": "Boss 前存档点", "to": "巨蛇",
          "steps": ["从存档点绕过右侧岩壁，再向北走到最深空地。"],
          "sources": [{ "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [15, 78], "to": "path_of_rhiyo", "label": "洞口", "lp": "r", "dir": "南" },
      { "kind": "chest", "at": [9, 34], "tr": [0], "lp": "r" },
      { "kind": "chest_red", "at": [35, 66], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [24, 36], "tr": [2], "lp": "l" },
      { "kind": "chest", "at": [66, 13], "tr": [3], "lp": "r" },
      { "kind": "chest", "at": [74, 60], "tr": [4], "lp": "r" },
      { "kind": "chest_red", "at": [107, 76], "tr": [5], "lp": "r" },
      { "kind": "chest_red", "at": [109, 46], "tr": [6], "lp": "l" },
      { "kind": "chest", "at": [72, 19], "tr": [7], "lp": "l" },
      { "kind": "save", "at": [82, 24], "label": "存档点", "lp": "l" },
      { "kind": "boss", "at": [101, 14], "label": "巨蛇", "lp": "r" },
      { "kind": "peddler", "at": [87, 45], "label": "行商", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 里欧洞窟与进洞道路的宝箱、存档点及分岔", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0301.html" },
      { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }
    ],
    "reviewNote": "按攻略图标明第一座桥及图上岔口，结合文字复核八箱、行商、存档点和巨蛇；水面覆盖桥下及取箱岸边的局部范围。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [19, 53], "roads": [0, 1, 9], "note": "西路取超含毒的素材，沿桥进入上层。" },
      { "label": "B", "at": [48, 22], "roads": [4, 10, 11], "note": "继续上坡到药的素材（扩散），也可往中央低处。" },
      { "label": "C", "at": [68, 45], "roads": [5, 11, 12], "note": "南侧低路取SP恢复的李子，向东找行商。" },
      { "label": "D", "at": [91, 45], "roads": [8, 12, 13, 14], "note": "北面通存档点，拱门暗路通青铜背心，南下可取坚果。" }
    ]
  }
});

OT2.addDetail("riverlands", {
  "twin_falls": {
    "theme": "cave",
    "size": [118, 88],
    "note": "南入口进图先到存档点。北边岩壁和横向分叉分出五个普通箱，东南低路尽头是理力之杖紫箱。最北端空地遇帝王蛙，果酱在空地内，钱箱还要走右壁的短隐路。",
    "zones": [
      { "kind": "water", "poly": [[24, 39], [33, 34], [43, 31], [47, 29], [49, 33], [44, 37], [38, 40], [29, 44]] },
      { "kind": "water", "poly": [[87, 52], [92, 49], [99, 50], [103, 53], [104, 57], [100, 59], [94, 58], [91, 55]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[45, 83], [52, 77], [59, 74], [59, 67], [59, 62]], "smooth": false, "label": "洞口走向第一存档点",
        "route": { "from": "南库利亚布鲁克川道入口", "to": "第一存档点岔路 A",
          "steps": ["进洞向北绕上低坡，先到第一个存档点。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }]
        }
      },
      { "kind": "minor", "pts": [[58, 16], [65, 11], [71, 9]], "smooth": false, "label": "帝王蛙空地的HP/SP恢复的果酱",
        "route": { "from": "帝王蛙", "to": "HP/SP恢复的果酱",
          "steps": ["到 Boss 空地，在里面靠北的开阔处开红箱。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }]
        }
      },
      { "kind": "hidden", "pts": [[71, 9], [82, 12], [88, 18], [88, 27], [85, 30]], "smooth": false, "label": "Boss 空地右侧的 5,000 叶",
        "route": { "from": "HP/SP恢复的果酱宝箱", "to": "5,000 叶宝箱",
          "steps": ["经过帝王蛙的空地后沿右墙找短隐藏通道，弯到底取钱箱。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "main", "pts": [[59, 62], [56, 53], [58, 47], [65, 46]], "smooth": false, "label": "存档点沿北路上坡",
        "route": { "from": "第一存档点岔路 A", "to": "中段岔路 B",
          "steps": ["由存档点向北走，避开低处，沿右边上到岔口。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }]
        }
      },
      { "kind": "minor", "pts": [[65, 46], [60, 43], [54, 42], [49, 39]], "smooth": false, "label": "北岔左侧的SP恢复的李子",
        "route": { "from": "中段岔路 B", "to": "SP恢复的李子",
          "steps": ["向北遇岔路后沿左路走到钟乳石附近，开尽头的普通箱。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[33, 51], [37, 55], [37, 61]], "smooth": false, "label": "西侧瀑布旁的复活的橄榄",
        "route": { "from": "西侧绕行路", "to": "复活的橄榄（大）",
          "steps": ["走 Boss 区西南侧的长绕路，到西缘水边的小角落取箱。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[65, 46], [73, 50], [72, 56], [70, 60]], "smooth": false, "label": "北岔右侧低路的BP恢复的石榴",
        "route": { "from": "中段岔路 B", "to": "BP恢复的石榴（大）",
          "steps": ["从存档点向北，在岔路右转走较低的一条。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[59, 62], [68, 64], [77, 63], [85, 67], [92, 67], [102, 66], [103, 63]], "smooth": false, "label": "东南低路尽头的理力之杖",
        "route": { "from": "第一存档点岔路 A", "to": "理力之杖紫箱",
          "steps": ["从存档点转右，沿最低一条路绕过石壁，在尽头开紫箱。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "hidden", "pts": [[21, 39], [19, 32], [19, 27]], "smooth": false, "label": "北侧岩壁里的HP恢复的葡萄",
        "route": { "from": "西侧长回路", "to": "HP恢复的葡萄（大）",
          "steps": ["沿第一存档点北面的回路走到左壁，进贴墙的隐藏短路。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[59, 24], [59, 29], [60, 34]], "smooth": false, "label": "Boss 东南小平台的大李子",
        "route": { "from": "Boss 空地前的下坡", "to": "SP恢复的李子（大）",
          "steps": ["沿 Boss 区东南的下坡到小平台，可从此处望见 Boss 场地。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "main", "pts": [[52, 77], [42, 77], [31, 75], [24, 69], [22, 60], [23, 50], [21, 39]], "smooth": false, "label": "洞口西侧沿外缘向北",
        "route": { "from": "起始坡地", "to": "西侧长回路",
          "steps": ["由入口走左侧回路，循瀑布旁岩壁上到西边。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }]
        }
      },
      { "kind": "main", "pts": [[21, 39], [28, 32], [40, 27], [50, 23], [59, 24]], "smooth": false, "label": "西侧长回路去 Boss 区",
        "route": { "from": "西侧长回路", "to": "Boss 空地前的下坡",
          "steps": ["沿左边长绕路往北，逐渐转向东，接到 Boss 空地之前。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }]
        }
      },
      { "kind": "main", "pts": [[59, 24], [58, 20], [58, 16]], "smooth": false, "label": "最后的短坡去帝王蛙",
        "route": { "from": "Boss 空地前的下坡", "to": "帝王蛙",
          "steps": ["沿最后的短坡向北，进入帝王蛙所在空地。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }]
        }
      },
      { "kind": "main", "pts": [[65, 46], [79, 43], [90, 43], [94, 40], [94, 35], [89, 31], [76, 30], [68, 27], [59, 24]], "smooth": false, "label": "北侧中央回路会合",
        "route": { "from": "中段岔路 B", "to": "Boss 空地前的下坡",
          "steps": ["沿中部回路先向东，转上后再向西，接到空地前的坡。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }]
        }
      },
      { "kind": "main", "pts": [[23, 50], [28, 54], [33, 51], [39, 48], [47, 49], [54, 48], [58, 47]], "smooth": false, "label": "存档点与西侧回路的横道",
        "route": { "from": "西侧长回路", "to": "存档点北侧",
          "steps": ["沿中部横道走，连通西边的长绕路和存档点前的岔路。"],
          "sources": [{ "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [45, 83], "to": "south_clearbrook_traverse", "label": "洞口", "lp": "t", "dir": "南" },
      { "kind": "chest", "at": [19, 27], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [60, 34], "tr": [1], "lp": "r" },
      { "kind": "chest_purple", "at": [103, 63], "tr": [2], "lp": "l", "note": "需盗贼" },
      { "kind": "chest", "at": [49, 39], "tr": [3], "lp": "l" },
      { "kind": "chest", "at": [37, 61], "tr": [4], "lp": "l" },
      { "kind": "chest", "at": [70, 60], "tr": [5], "lp": "l" },
      { "kind": "save", "at": [59, 62], "label": "存档点", "lp": "l" },
      { "kind": "boss", "at": [58, 16], "label": "帝王蛙", "lp": "r" },
      { "kind": "chest_red", "at": [71, 9], "tr": [6], "label": "果酱（击败帝王蛙后）", "lp": "l" },
      { "kind": "chest_red", "at": [85, 30], "tr": [7], "label": "5000叶（击败帝王蛙后）", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 双子瀑布通路、帝王蛙和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0314.html" },
      { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }
    ],
    "reviewNote": "按攻略图核对瀑布两侧、岩壁隐藏路和八箱；内部弯折及两处水池范围为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [59, 62], "roads": [0, 3, 7], "note": "向北去中央岔路，右转往东南紫箱。" },
      { "label": "B", "at": [65, 46], "roads": [3, 4, 6, 13], "note": "左右短路取箱，沿长回路可去 Boss 空地。" }
    ]
  },
  "saintsbridge": {
    "theme": "city",
    "size": [130, 84],
    "note": "下游区东西两端分别接利维耶拉之森和东圣特布里吉川道，主街连接住宿和买卖设施。靠北跨桥可上到上游街；上游西口通通往黑暗之森的道路，向北登阶到大圣堂。上游酒馆北侧的房屋和大圣堂侧廊都有宝箱。",
    "zones": [
      { "kind": "water", "poly": [[60, 40], [68, 39], [76, 40], [85, 42], [97, 43], [113, 44], [124, 43], [124, 48], [110, 50], [96, 49], [82, 47], [70, 48], [60, 46]] },
      { "kind": "water", "poly": [[6, 67], [16, 67], [25, 69], [36, 68], [46, 69], [53, 71], [56, 74], [47, 77], [34, 77], [18, 76], [6, 75]] },
      { "kind": "deck", "rect": [31, 77, 6, 5], "label": "码头对岸" },
      { "kind": "building", "rect": [88, 0, 34, 21], "label": "大圣堂" },
      { "kind": "building", "rect": [38, 15, 13, 7], "label": "上游酒馆" },
      { "kind": "house", "rect": [25, 8, 12, 8], "label": "上游民宅" },
      { "kind": "building", "rect": [94, 52, 12, 8], "label": "旅店" },
      { "kind": "building", "rect": [75, 65, 15, 10], "label": "武具与道具店" }
    ],
    "paths": [
      { "kind": "stairs", "pts": [[61, 24], [67, 20], [76, 20], [83, 16], [96, 16], [104, 12], [104, 6]], "smooth": false, "label": "上游区登阶进大圣堂",
        "route": { "from": "上游北岔 A", "to": "大圣堂中殿",
          "steps": ["从上游区北边登台阶进入大圣堂，沿中殿到最里面。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }]
        }
      },
      { "kind": "minor", "pts": [[96, 16], [93, 13], [94, 8]], "smooth": false, "label": "大圣堂左柱廊的复活的橄榄",
        "route": { "from": "大圣堂入口", "to": "复活的橄榄",
          "steps": ["进堂后走左侧，查找柱子之间的宝箱。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉上游城街与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0310.html" }, { "label": "ArrPeeGeeZ · 圣特布里吉三区走法", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }]
        }
      },
      { "kind": "minor", "pts": [[104, 12], [112, 14], [117, 9]], "smooth": false, "label": "大圣堂右柱廊的恐怖治疗药草",
        "route": { "from": "圣堂中殿", "to": "恐怖治疗药草",
          "steps": ["进堂后转到右侧列柱间，宝箱在柱后。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉上游城街与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0310.html" }, { "label": "ArrPeeGeeZ · 圣特布里吉三区走法", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }]
        }
      },
      { "kind": "main", "pts": [[6, 35], [14, 35], [25, 35], [36, 34], [46, 36], [55, 35], [61, 33]], "smooth": false, "label": "上游街西口去黑暗之森",
        "route": { "from": "通往黑暗之森的道路", "to": "上游东口岔路 B",
          "steps": ["从上游区沿南侧街道往西，经过西边的存档点后出城。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }]
        }
      },
      { "kind": "minor", "pts": [[34, 24], [34, 17], [30, 13]], "smooth": false, "label": "上游酒馆北侧民宅的钱袋",
        "route": { "from": "上游北侧街", "to": "上游民宅",
          "steps": ["从酒馆沿北边短坡到较大的房屋，进屋开鼓鼓的钱包红箱。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉上游城街与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0310.html" }, { "label": "ArrPeeGeeZ · 圣特布里吉三区走法", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }]
        }
      },
      { "kind": "main", "pts": [[61, 24], [56, 27], [53, 32], [55, 35], [61, 33]], "smooth": false, "label": "上游北岔下坡回主街",
        "route": { "from": "上游北岔 A", "to": "上游东口岔路 B",
          "steps": ["从圣堂外下台阶向南，和上游沿桥道路会合。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }]
        }
      },
      { "kind": "stairs", "pts": [[65, 51], [65, 55], [65, 59], [64, 63]], "smooth": false, "label": "下桥走向下游主街",
        "route": { "from": "下游桥头", "to": "下游主街 C",
          "steps": ["过完上游桥后往南，走短坡到下游的东西向主街。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }, { "label": "ArrPeeGeeZ · 圣特布里吉三区走法", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }]
        }
      },
      { "kind": "minor", "pts": [[61, 24], [55, 23], [48, 24], [40, 24], [34, 24], [30, 28], [33, 31], [36, 34]], "smooth": false, "label": "上游酒馆与附近民宅",
        "route": { "from": "上游北岔 A", "to": "上游西侧主街",
          "steps": ["沿上游里的支路经酒馆，走西边坡路返回主街。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }]
        }
      },
      { "kind": "bridge", "pts": [[61, 33], [64, 37], [66, 42], [65, 47], [65, 51]], "smooth": false, "label": "上游区与下游区之间的桥",
        "route": { "from": "上游东口岔路 B", "to": "下游桥头",
          "steps": ["从下游主街过桥往北，可进入上游区。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }, { "label": "Hrs-Game · 圣特布里吉上游城街与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0310.html" }, { "label": "ArrPeeGeeZ · 圣特布里吉三区走法", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }]
        }
      },
      { "kind": "minor", "pts": [[36, 34], [38, 39], [43, 39]], "smooth": false, "label": "上游广场灌木旁",
        "route": { "from": "上游西侧主街", "to": "睡眠瓶",
          "steps": ["沿上游广场南边树丛走到小凹处取箱。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }]
        }
      },
      { "kind": "main", "pts": [[6, 63], [18, 63], [27, 62], [36, 63], [46, 63]], "smooth": false, "label": "下游西口去利维耶拉之森",
        "route": { "from": "利维耶拉之森", "to": "下游西侧路口",
          "steps": ["沿下游主街向最西端，从岸边的西口出城。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }]
        }
      },
      { "kind": "main", "pts": [[46, 63], [53, 62], [59, 62], [64, 63]], "smooth": false, "label": "下游西侧沿主街到中央",
        "route": { "from": "下游西侧路口", "to": "下游主街 C",
          "steps": ["从西口路段顺主街往东，到上游桥分岔。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }]
        }
      },
      { "kind": "bridge", "pts": [[36, 63], [35, 68], [34, 72], [34, 79]], "smooth": false, "label": "下游码头的木桥",
        "route": { "from": "下游西侧主街", "to": "下游码头对岸",
          "steps": ["由主街南下到码头，可沿水面上的木桥到另一侧平台。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }, { "label": "ArrPeeGeeZ · 圣特布里吉三区走法", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }]
        }
      },
      { "kind": "main", "pts": [[64, 63], [74, 62], [84, 63], [91, 61], [101, 62], [113, 60], [124, 60]], "smooth": false, "label": "下游东街到东圣特布里吉川道",
        "route": { "from": "下游主街 C", "to": "东圣特布里吉川道",
          "steps": ["去川道沿下游街向东，过旅店所在的街口到出口。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }]
        }
      },
      { "kind": "minor", "pts": [[91, 61], [95, 57], [98, 57]], "smooth": false, "label": "下游旅店门口",
        "route": { "from": "下游东街", "to": "旅店",
          "steps": ["由东街向北绕到旅店，可在这里补给。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }]
        }
      },
      { "kind": "minor", "pts": [[84, 63], [84, 67], [84, 71], [81, 73]], "smooth": false, "label": "下游武具店和道具店",
        "route": { "from": "下游东街", "to": "武具与道具店",
          "steps": ["往主街南侧的店铺区走，店门靠近下游的高低岔路。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }]
        }
      },
      { "kind": "minor", "pts": [[27, 62], [25, 58], [22, 56]], "smooth": false, "label": "西侧店旁屋里的SP恢复的李子",
        "route": { "from": "下游西侧", "to": "SP恢复的李子（大）",
          "steps": ["在下游入口附近找杂货店，进入旁边的屋子开箱。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }, { "label": "ArrPeeGeeZ · 圣特布里吉三区走法", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }]
        }
      },
      { "kind": "minor", "pts": [[101, 62], [105, 55], [107, 51]], "smooth": false, "label": "下游北巷的BP恢复的石榴",
        "route": { "from": "下游东街", "to": "BP恢复的石榴（大）",
          "steps": ["往上游桥之前的北侧木屋一带走，箱在屋子右手外侧。"],
          "sources": [{ "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" }, { "label": "ArrPeeGeeZ · 圣特布里吉三区走法", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 35], "to": "murkwood_trail", "label": "往通往黑暗之森的道路", "lp": "t" },
      { "kind": "exit", "at": [6, 63], "to": "rivira_woods", "label": "往利维耶拉之森", "lp": "b" },
      { "kind": "exit", "at": [124, 60], "to": "east_saintsbridge_traverse", "label": "往东圣特布里吉川道", "lp": "t" },
      { "kind": "church", "at": [96, 16], "label": "大圣堂", "lp": "b" },
      { "kind": "npc", "at": [94, 16], "label": "神官（入口）", "npc": [3], "lp": "l" },
      { "kind": "npc", "at": [112, 14], "label": "慈祥的神官", "npc": [0], "lp": "r", "note": "禁忌之杖（约74,250叶）" },
      { "kind": "npc", "at": [104, 6], "label": "巴尔特罗主教", "npc": [1], "lp": "l" },
      { "kind": "chest", "at": [94, 8], "tr": [4], "lp": "l" },
      { "kind": "chest", "at": [117, 9], "tr": [5], "lp": "r" },
      { "kind": "npc", "at": [90, 13], "label": "町人（西北）", "npc": [2], "lp": "l", "note": "弓圣的大弓、狙击项链" },
      { "kind": "hidden", "at": [45, 26], "tr": [7], "label": "3000叶（骑士阿尔丹特）", "lp": "b", "note": "向圣堂外的圣火骑士打听/探查，再在上游酒馆外拾取。" },
      { "kind": "tavern", "at": [40, 24], "label": "酒馆（上游区）", "lp": "t" },
      { "kind": "npc", "at": [32, 31], "label": "温顺的老奶奶", "npc": [6], "lp": "l" },
      { "kind": "npc", "at": [61, 33], "label": "町人（上游区）", "npc": [7], "lp": "r", "note": "打听后武具店追加元素手斧等" },
      { "kind": "chest", "at": [43, 39], "tr": [2], "lp": "b" },
      { "kind": "npc", "at": [43, 34], "label": "德里尔", "npc": [8], "lp": "t" },
      { "kind": "chest_red", "at": [30, 13], "tr": [3], "lp": "t" },
      { "kind": "inn", "at": [98, 57], "label": "旅店", "lp": "t" },
      { "kind": "chest", "at": [107, 51], "tr": [1], "lp": "r" },
      { "kind": "weapon", "at": [84, 68], "label": "武具店", "lp": "r" },
      { "kind": "item", "at": [81, 73], "label": "道具店", "lp": "b" },
      { "kind": "npc", "at": [35, 66], "label": "老人（西侧）", "npc": [4], "lp": "l" },
      { "kind": "chest", "at": [22, 56], "tr": [0], "lp": "t" },
      { "kind": "npc", "at": [112, 60], "label": "昔日佣兵", "npc": [5], "lp": "b", "note": "梅莉儿支线（一）完成后出现在入口附近" },
      { "kind": "hidden", "at": [115, 57], "tr": [6], "label": "果酱（昔日佣兵）", "lp": "t", "note": "对昔日佣兵打听/探查后出现，位置为示意" },
      { "kind": "save", "at": [14, 35], "label": "上游西口存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 圣特布里吉下游城街与各出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0309.html" },
      { "label": "Hrs-Game · 圣特布里吉上游城街与大圣堂", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0310.html" },
      { "label": "ArrPeeGeeZ · 圣特布里吉三区走法", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }
    ],
    "reviewNote": "上游、下游和圣堂分区参照两幅攻略图合并；坡道、桥和支线点采用相对方位。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [61, 24], "roads": [0, 5, 7], "note": "北坡进大圣堂，西边往酒馆与民宅。" },
      { "label": "B", "at": [61, 33], "roads": [3, 5, 8], "note": "向西去通往黑暗之森的道路，向南过桥进下游。" },
      { "label": "C", "at": [64, 63], "roads": [6, 11, 13], "note": "西通利维耶拉之森，东通川道，北上桥进上游。" }
    ]
  },
  "east_saintsbridge_traverse": {
    "theme": "field",
    "size": [114, 81],
    "note": "从圣特布里吉向东，先经过高处存档点附近的分岔。北路跨桥通南库利亚布鲁克川道，东侧曲路往灵药公祠堂；南路过另一座桥，沿河岸分出稀奇的石头与边境河岸入口。",
    "zones": [
      { "kind": "water", "poly": [[8, 17], [22, 16], [36, 17], [48, 15], [53, 14], [67, 14], [83, 15], [105, 15], [106, 20], [86, 21], [72, 20], [59, 18], [50, 17], [38, 21], [22, 22], [8, 23]] },
      { "kind": "water", "poly": [[11, 43], [26, 43], [42, 46], [56, 51], [62, 49], [75, 49], [90, 47], [107, 49], [110, 54], [91, 53], [77, 55], [68, 56], [59, 58], [53, 58], [42, 53], [29, 51], [11, 50]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[6, 35], [19, 35], [24, 32], [27, 25], [31, 25], [35, 30], [49, 28], [57, 30], [62, 31]], "smooth": false, "label": "圣特布里吉出口到存档岔路",
        "route": { "from": "圣特布里吉出口", "to": "存档点岔路 A",
          "steps": ["从城镇东侧进图，沿岸道绕两次弯到存档点附近。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }]
        }
      },
      { "kind": "main", "pts": [[62, 31], [67, 25], [68, 23], [62, 22], [57, 22], [51, 22]], "smooth": false, "label": "存档岔路北上至北桥",
        "route": { "from": "存档点岔路 A", "to": "北桥南端",
          "steps": ["从存档点跟北边上坡，到桥头向上过河。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }]
        }
      },
      { "kind": "main", "pts": [[62, 31], [69, 33], [74, 33], [81, 31], [86, 35], [91, 40], [97, 40], [101, 43], [109, 43]], "smooth": false, "label": "往灵药公祠堂的东侧曲路",
        "route": { "from": "存档点岔路 A", "to": "灵药公祠堂入口",
          "steps": ["从存档点绕过右侧的岩石，沿东边小径前进至祠堂入口。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }]
        }
      },
      { "kind": "main", "pts": [[51, 64], [54, 70], [55, 75], [66, 76], [75, 72], [84, 72]], "smooth": false, "label": "南岸向东去边境河岸",
        "route": { "from": "南岸岔路 B", "to": "边境河岸入口",
          "steps": ["从南岸岔路沿下方坡路向南，再折向东，走到洞口。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }]
        }
      },
      { "kind": "minor", "pts": [[57, 49], [59, 44], [64, 42]], "smooth": false, "label": "南桥北端的HP恢复的葡萄（大）",
        "route": { "from": "南桥北端", "to": "HP恢复的葡萄（大）",
          "steps": ["沿存档点南边的下坡走到桥前，再朝右转到一棵树旁取箱。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[50, 12], [45, 9], [42, 8]], "smooth": false, "label": "北桥对岸的毒治疗药草",
        "route": { "from": "北桥北端", "to": "毒治疗药草",
          "steps": ["从库利亚布鲁克方向进图，越过北桥的岔口继续向西，在横路最左端的凹处开箱。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }]
        }
      },
      { "kind": "minor", "pts": [[51, 64], [46, 60], [41, 58], [34, 59], [29, 55], [22, 54], [17, 54]], "smooth": false, "label": "沿南岸向西去稀奇的石头",
        "route": { "from": "南岸岔路 B", "to": "稀奇的石头",
          "steps": ["从南桥下岸后沿河向西，经过河边居民，到左端开箱。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "bridge", "pts": [[51, 22], [51, 17], [51, 14], [50, 12]], "smooth": false, "label": "北桥跨水",
        "route": { "from": "北桥南端", "to": "北桥北端",
          "steps": ["过桥上到北端狭长横路。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }]
        }
      },
      { "kind": "main", "pts": [[50, 12], [68, 12], [83, 12], [106, 12]], "smooth": false, "label": "北岸横路到南库利亚布鲁克川道",
        "route": { "from": "北桥北端", "to": "南库利亚布鲁克川道出口",
          "steps": ["过北桥在上方往东，走直路到右上出口。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }]
        }
      },
      { "kind": "main", "pts": [[62, 31], [61, 38], [60, 44], [57, 49]], "smooth": false, "label": "存档岔路下到南桥前",
        "route": { "from": "存档点岔路 A", "to": "南桥北端",
          "steps": ["从存档点向南沿坡下行，先到南桥北端。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }]
        }
      },
      { "kind": "bridge", "pts": [[57, 49], [58, 54], [57, 58]], "smooth": false, "label": "南桥跨水至下方河岸",
        "route": { "from": "南桥北端", "to": "南桥南端",
          "steps": ["顺桥面向南跨水，抵达下方河岸。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }]
        }
      },
      { "kind": "main", "pts": [[57, 58], [54, 58], [52, 61], [51, 64]], "smooth": false, "label": "南桥至南岸分岔",
        "route": { "from": "南桥南端", "to": "南岸岔路 B",
          "steps": ["下桥后往左下顺河走，分出向西取箱和向南出图的路线。"],
          "sources": [{ "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 35], "to": "saintsbridge", "label": "往圣特布里吉", "lp": "r", "dir": "西" },
      { "kind": "exit", "at": [106, 12], "to": "south_clearbrook_traverse", "label": "往南库利亚布鲁克川道", "lp": "l", "dir": "东" },
      { "kind": "exit", "at": [109, 43], "to": "shrine_healer", "label": "灵药公祠堂洞口", "lp": "l", "dir": "东" },
      { "kind": "exit", "at": [84, 72], "to": "farshore", "label": "往边境河岸", "lp": "l", "dir": "东" },
      { "kind": "save", "at": [67, 23], "label": "路标·存档点", "lp": "l" },
      { "kind": "npc", "at": [27, 25], "label": "无赖（城镇入口旁）", "npc": [2], "lp": "r", "note": "支线「盯上巡礼者的无耻之人」挑战对象" },
      { "kind": "chest", "at": [64, 42], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [42, 8], "tr": [1], "lp": "l" },
      { "kind": "landmark", "at": [81, 31], "label": "绕过岩石", "lp": "b" },
      { "kind": "npc", "at": [34, 59], "label": "河边居民", "npc": [0], "lp": "t", "note": "支线「随着川流而来的遗体」委托人" },
      { "kind": "hidden", "at": [29, 55], "tr": [3], "label": "冰之精灵石（大）", "lp": "b", "note": "对河边居民打听/探查后出现" },
      { "kind": "chest_red", "at": [17, 54], "tr": [2], "label": "稀奇的石头（雨果之墓旁）", "lp": "l", "note": "红箱，不需要盗贼；支线「随着川流而来的遗体」后旁边出现雨果之墓" },
      { "kind": "npc", "at": [55, 75], "label": "勤奋的学者", "npc": [1], "lp": "t", "note": "边境河岸入口附近河边，支线「爱担心的男子」" }
    ],
    "sources": [
      { "label": "Hrs-Game · 东圣特布里吉川道、灵药公祠堂与边境河岸入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" },
      { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }
    ],
    "reviewNote": "按攻略图核对上下两座桥、南下岔口与三箱。雨果之墓随支线出现。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [62, 31], "roads": [0, 1, 2, 9], "note": "分出北桥、东侧祠堂与通南桥的下坡。" },
      { "label": "B", "at": [51, 64], "roads": [3, 6, 11], "note": "向西沿岸取稀奇的石头，南路接边境河岸。" }
    ]
  },
  "shrine_healer": {
    "theme": "shrine",
    "size": [100, 68],
    "note": "进洞后沿通道到祭坛，调查德塔的神像即可解锁药师副职业。洞内转折和台阶按相对位置示意。祠堂内没有宝箱或试炼战斗。",
    "zones": [
      { "kind": "room", "rect": [68, 9, 22, 19], "label": "祭坛" }
    ],
    "paths": [
      { "kind": "main", "pts": [[8, 54], [17, 54], [25, 51]], "smooth": false, "label": "进祠堂向右",
        "route": { "from": "东圣特布里吉川道入口", "to": "洞口通道",
          "steps": ["从川道东边岩石后的洞口进图，向右走入祠堂。"],
          "sources": [{ "label": "ArrPeeGeeZ · 灵药公祠堂入口与祭坛", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-east.html" }, { "label": "Hrs-Game · 东圣特布里吉川道和灵药公祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }]
        }
      },
      { "kind": "main", "pts": [[25, 51], [42, 51], [54, 50], [64, 49], [74, 49]], "smooth": false, "label": "通道走到底",
        "route": { "from": "洞口通道", "to": "北向石阶",
          "steps": ["沿洞内通道走到祭坛方向。横向长度与转弯位置为示意。"],
          "sources": [{ "label": "ArrPeeGeeZ · 灵药公祠堂入口与祭坛", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-east.html" }]
        }
      },
      { "kind": "stairs", "pts": [[74, 49], [76, 42], [76, 34], [76, 28]], "smooth": false, "label": "向北登祭坛石阶",
        "route": { "from": "北向石阶", "to": "祭坛前",
          "steps": ["沿示意中的台阶进入祭坛平台。"],
          "sources": [{ "label": "ArrPeeGeeZ · 灵药公祠堂入口与祭坛", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-east.html" }]
        }
      },
      { "kind": "main", "pts": [[76, 28], [78, 22], [78, 17]], "smooth": false, "label": "调查灵药公神像",
        "route": { "from": "祭坛前", "to": "灵药公神像",
          "steps": ["登阶后走近神像并调查，解锁药师副职业。"],
          "sources": [{ "label": "ArrPeeGeeZ · 灵药公祠堂入口与祭坛", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-east.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [8, 54], "to": "east_saintsbridge_traverse", "label": "往东圣特布里吉川道", "lp": "b" },
      { "kind": "landmark", "at": [17, 54], "label": "祠堂洞口", "lp": "t" },
      { "kind": "landmark", "at": [42, 51], "label": "洞内横通道", "lp": "t" },
      { "kind": "stairs", "at": [76, 39], "label": "石阶", "lp": "r" },
      { "kind": "landmark", "at": [76, 28], "label": "祭坛前", "lp": "l" },
      { "kind": "shrine", "at": [78, 17], "label": "灵药公神像", "lp": "r", "note": "调查即可获得副职业「药师」" }
    ],
    "sources": [
      { "label": "ArrPeeGeeZ · 灵药公祠堂入口与祭坛", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-east.html" },
      { "label": "Hrs-Game · 东圣特布里吉川道和灵药公祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0303.html" }
    ],
    "reviewNote": "攻略确认洞口位置及调查祭坛的解锁方式，洞内行进方向与石阶方位尚未从实景复核。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "farshore": {
    "theme": "cave",
    "size": [116, 72],
    "note": "西口进洞，过低桥到存档点。贴下方河岸往东取SP全体恢复的李子，过北桥则到三条取箱岔路。继续向东到可疑的男人，沿右侧洞道分别前往墙内钱箱、终点空地及南边水岸的清醒之石。",
    "zones": [
      { "kind": "water", "poly": [[28, 48], [33, 46], [36, 46], [37, 49], [39, 54], [37, 58], [33, 57], [31, 54]] },
      { "kind": "water", "poly": [[40, 45], [46, 44], [50, 46], [54, 47], [58, 49], [61, 49], [63, 47], [65, 46], [66, 49], [63, 53], [59, 53], [54, 51], [49, 50], [45, 49], [40, 48]] },
      { "kind": "water", "poly": [[61, 22], [65, 22], [68, 23], [69, 27], [68, 30], [64, 32], [61, 30]] },
      { "kind": "water", "poly": [[81, 28], [88, 25], [93, 27], [97, 34], [97, 42], [95, 48], [92, 48], [92, 42], [88, 38], [82, 36]] },
      { "kind": "water", "poly": [[92, 55], [97, 54], [103, 55], [110, 56], [110, 61], [103, 60], [96, 57]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[8, 54], [19, 54], [25, 53], [32, 52]], "smooth": false, "label": "西入口向东到低桥西端",
        "route": { "from": "东圣特布里吉川道入口", "to": "低桥西端",
          "steps": ["从西口沿低处向东，走到第一座桥外。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }]
        }
      },
      { "kind": "main", "pts": [[40, 52], [48, 51], [58, 53], [66, 55], [72, 56], [79, 62]], "smooth": false, "label": "沿下方河岸拿SP全体恢复的李子",
        "route": { "from": "第一存档点 A", "to": "SP全体恢复的李子",
          "steps": ["入口过低桥后继续沿底部向东，经过石岸几处回弯到红箱。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[40, 52], [43, 47], [44, 41], [45, 38]], "smooth": false, "label": "第一存档点上北桥",
        "route": { "from": "第一存档点 A", "to": "火把旁的北桥岔路 B",
          "steps": ["由存档点向北走桥，到火把分岔。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[45, 38], [43, 40], [43, 42], [40, 42]], "smooth": false, "label": "火把后折返取HP全体恢复的葡萄",
        "route": { "from": "火把旁的北桥岔路 B", "to": "HP全体恢复的葡萄",
          "steps": ["过火把后沿左侧短路折回，箱在桥旁的独立空地。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[45, 38], [41, 34], [39, 33], [35, 30], [34, 27]], "smooth": false, "label": "左岔去BP恢复的石榴（大）",
        "route": { "from": "火把旁的北桥岔路 B", "to": "BP恢复的石榴（大）",
          "steps": ["过桥后在岔口向左，经岩坡转向西北到底。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[45, 38], [49, 34], [52, 36], [53, 41], [51, 45]], "smooth": false, "label": "沿火把右岔到水边",
        "route": { "from": "火把旁的北桥岔路 B", "to": "复活的橄榄（大）",
          "steps": ["过火把后向右，到坡口一路向南下到水边取箱。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[55, 31], [58, 27], [64, 25], [69, 25], [73, 30]], "smooth": false, "label": "上层横桥经过可疑的男人",
        "route": { "from": "上层桥西端", "to": "上层桥东端 C",
          "steps": ["沿桥向东，中间可向可疑的男人购买或偷取雨果的记事本。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[58, 27], [55, 25], [53, 24], [52, 23]], "smooth": false, "label": "可疑的男人左侧拿冰之精灵石",
        "route": { "from": "上层桥西侧", "to": "冰之精灵石（特大）",
          "steps": ["找到男人后沿他左边的短支路走到死端。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[79, 37], [83, 39], [88, 41], [89, 44]], "smooth": false, "label": "东侧墙内的 30,000 叶紫箱",
        "route": { "from": "东桥下坡", "to": "30,000 叶紫箱",
          "steps": ["从男人处下东桥、沿窄坡走，在坡中右壁找隐藏口。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[73, 30], [74, 23], [78, 18], [83, 17], [88, 19], [91, 23], [94, 25], [100, 21], [104, 14], [101, 10]], "smooth": false, "label": "上层外圈往最深处空地",
        "route": { "from": "上层桥东端 C", "to": "最深处空地",
          "steps": ["下横桥后沿靠北的回转路绕到最深处。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[99, 22], [100, 28], [99, 34], [99, 39], [102, 43], [105, 48], [107, 53]], "smooth": false, "label": "最深处往南过桥到清醒之石",
        "route": { "from": "最深处外的南行桥", "to": "清醒之石紫箱",
          "steps": ["从最深处掉头南行，过桥后走右侧靠水的短坡。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[32, 52], [36, 51], [40, 52]], "smooth": false, "label": "第一座低桥到存档点",
        "route": { "from": "低桥西端", "to": "第一存档点 A",
          "steps": ["沿桥过水，在对侧的岔口先存档。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[45, 38], [50, 33], [55, 31]], "smooth": false, "label": "从北桥岔路上到横桥",
        "route": { "from": "火把旁的北桥岔路 B", "to": "上层桥西端",
          "steps": ["从火把向右走主路，沿弯道爬到横桥。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }]
        }
      },
      { "kind": "main", "pts": [[73, 30], [76, 33], [79, 37], [80, 42], [82, 48], [85, 51], [92, 53], [100, 52], [105, 48]], "smooth": false, "label": "东桥下坡与深处外缘",
        "route": { "from": "上层桥东端 C", "to": "清醒之石桥后分岔",
          "steps": ["从男人处向东下桥，经过隐箱入口后，可以沿外缘绕上。"],
          "sources": [{ "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [8, 54], "to": "east_saintsbridge_traverse", "label": "洞口", "lp": "t" },
      { "kind": "save", "at": [40, 52], "label": "入口存档点", "lp": "l" },
      { "kind": "chest_red", "at": [79, 62], "tr": [5], "lp": "r" },
      { "kind": "chest_red", "at": [40, 42], "tr": [3], "lp": "l" },
      { "kind": "chest", "at": [34, 27], "tr": [2], "lp": "l" },
      { "kind": "chest", "at": [51, 45], "tr": [6], "lp": "b" },
      { "kind": "npc", "at": [64, 25], "label": "可疑的男人", "npc": [0], "lp": "t", "note": "雨果的记事本（支线「随着川流而来的遗体」）" },
      { "kind": "chest", "at": [52, 23], "tr": [4], "lp": "t" },
      { "kind": "chest_purple", "at": [89, 44], "tr": [0], "lp": "r", "note": "需盗贼" },
      { "kind": "chest_purple", "at": [107, 53], "tr": [1], "lp": "r", "note": "需盗贼" },
      { "kind": "landmark", "at": [101, 10], "label": "最深处空地", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 边境河岸支路、七箱与雨果的记事本", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0313.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "根据攻略图与英文逐箱路线绘制两个桥头和墙内分支；水面边界按两岸示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [40, 52], "roads": [1, 2, 11], "note": "往东沿低岸找红箱，往北过桥找火把。" },
      { "label": "B", "at": [45, 38], "roads": [2, 3, 4, 5, 12], "note": "左边有两箱，右边分出水边取箱和上层横桥。" },
      { "label": "C", "at": [73, 30], "roads": [6, 9, 13], "note": "北侧绕到最深处，向东下坡找墙内的紫箱。" }
    ]
  }
});

OT2.addDetail("riverlands", {
  "murkwood_trail": {
    "theme": "forest",
    "size": [112, 72],
    "note": "从圣特布里吉上游区西口进入林道，下坡后在主路旁取睡眠治疗药草。沿主路经过最低处的岩柱，向南进草地岔路可取SP全体恢复的李子。绕上西侧高处到存档点，左边是 3,500 叶暗路，向北过桥进黑暗之森。",
    "zones": [
      { "kind": "rock", "rect": [45, 43, 11, 6], "label": "岩柱" },
      { "kind": "water", "poly": [[17, 19], [26, 17], [35, 18], [47, 21], [48, 26], [40, 27], [30, 25], [19, 26], [13, 23]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[105, 46], [97, 46], [90, 44], [81, 46], [87, 51], [71, 51], [65, 46], [57, 47]], "smooth": false, "label": "从圣特布里吉走下第一组坡",
        "route": { "from": "圣特布里吉上游区", "to": "主路岔路 A",
          "steps": ["从上游区西口进图，沿林道下坡，经过主路旁的睡眠治疗药草。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }]
        }
      },
      { "kind": "stairs", "pts": [[57, 47], [46, 48], [39, 53], [24, 56]], "smooth": false, "label": "绕岩柱下降到林道最低处",
        "route": { "from": "主路岔路 A", "to": "南侧低地岔路 B",
          "steps": ["继续沿主路向西南，绕过遮住下坡的岩柱，到最低处分岔。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[24, 56], [17, 49], [12, 41], [14, 36], [21, 34], [34, 34], [39, 29]], "smooth": false, "label": "沿西缘绕上存档点",
        "route": { "from": "南侧低地岔路 B", "to": "林口存档点 C",
          "steps": ["贴林道西缘绕行，爬上北边的存档点。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }]
        }
      },
      { "kind": "minor", "pts": [[24, 56], [34, 58], [40, 62], [52, 64], [61, 63], [65, 65]], "smooth": false, "label": "最低处南侧的SP全体恢复的李子",
        "route": { "from": "南侧低地岔路 B", "to": "SP全体恢复的李子",
          "steps": ["由岩柱附近最低处拐入草地支路，沿下方窄路走到底。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[39, 29], [33, 29], [28, 30], [23, 30]], "smooth": false, "label": "存档点左侧的 3,500 叶",
        "route": { "from": "林口存档点 C", "to": "3,500 叶红箱",
          "steps": ["到黑暗之森桥前存档点，正左方的遮挡处有短暗路。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[39, 29], [37, 23], [36, 17]], "smooth": false, "label": "过桥进入黑暗之森",
        "route": { "from": "林口存档点 C", "to": "黑暗之森入口",
          "steps": ["从存档点沿桥面向北，过桥换区。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }]
        }
      },
      { "kind": "minor", "pts": [[65, 46], [65, 42], [61, 41]], "smooth": false, "label": "下坡后的睡眠治疗药草",
        "route": { "from": "下坡后的主路", "to": "睡眠治疗药草",
          "steps": ["下坡后留意主路旁的小凹处，开普通宝箱。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [105, 46], "to": "saintsbridge", "label": "往圣特布里吉", "lp": "t" },
      { "kind": "exit", "at": [36, 17], "to": "murkwood", "label": "黑暗之森入口", "lp": "t" },
      { "kind": "chest", "at": [61, 41], "tr": [0], "lp": "t", "note": "入口西侧路中" },
      { "kind": "chest_red", "at": [65, 65], "tr": [1], "lp": "t" },
      { "kind": "save", "at": [39, 29], "label": "存档点", "lp": "r" },
      { "kind": "chest_red", "at": [23, 30], "tr": [2], "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "先下坡至南侧低地，再沿西缘上到存档点，地形轮廓和两岸以攻略图示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [57, 47], "roads": [0, 1], "note": "药草在东侧路边，往西继续下降。" },
      { "label": "B", "at": [24, 56], "roads": [1, 2, 3], "note": "向南进草地取箱，向西上山找存档点。" },
      { "label": "C", "at": [39, 29], "roads": [2, 4, 5], "note": "左侧走暗路取钱，向北过桥进森林。" }
    ]
  },
  "murkwood": {
    "theme": "forest",
    "size": [120, 87],
    "note": "从西南侧进图，首支火把附近左岔有李子，沿西溪北上可取石榴，向右穿拱后下坡有橄榄。北存档点上方左转可取鸢形盾。沿东侧溪岸过桥可取得两种葡萄和清醒之石，最终存档点在凶狼所在空地的南面，左右分别有钱箱和理力之杖。",
    "zones": [
      { "kind": "water", "poly": [[10, 30], [15, 32], [16, 39], [14, 46], [13, 50], [9, 48], [10, 41]] },
      { "kind": "water", "poly": [[83, 13], [89, 13], [94, 19], [96, 26], [96, 35], [95, 43], [98.5, 45], [100, 41], [99.5, 32], [98, 25], [96, 19], [91, 17], [88, 16]] },
      { "kind": "water", "poly": [[94, 70], [96, 68], [98, 69], [101, 71], [106, 72], [107, 75], [104, 78], [99, 75], [96, 77], [94, 76]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[26, 79], [26, 70], [25, 63], [23, 56]], "smooth": false, "label": "入口到第一支火把",
        "route": { "from": "通往黑暗之森的道路入口", "to": "入口岔路 A",
          "steps": ["进图向北，走过第一个火把处分左、右两条短枝。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[38, 51], [46, 48], [52, 48], [54, 54], [57, 57]], "smooth": false, "label": "进右拱后下坡取复活的橄榄",
        "route": { "from": "入口右侧拱门", "to": "复活的橄榄（大）",
          "steps": ["从入口走右路穿过岩拱，遇到岔路后向下进小回弯。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[53, 29], [53, 24], [48, 21], [40, 20], [32, 18], [27, 17]], "smooth": false, "label": "北存档点左转取鸢形盾",
        "route": { "from": "北存档点 B", "to": "鸢形盾",
          "steps": ["从北存档点上行，在火把向左进入长雾路，沿北侧走到箱。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[84, 28], [85, 23], [89, 19]], "smooth": false, "label": "东侧溪岸北端的大葡萄",
        "route": { "from": "东溪左岸岔口", "to": "HP恢复的葡萄（大）",
          "steps": ["贴东边溪流的左岸向北，到河湾上方开箱。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[23, 56], [16, 56], [11, 60]], "smooth": false, "label": "首火把旁沿溪取SP恢复的李子",
        "route": { "from": "入口岔路 A", "to": "SP恢复的李子",
          "steps": ["刚进图在首支火把向左，走沿水的草地短枝。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[23, 56], [17, 53], [16, 46], [19, 42], [19, 35], [21, 31]], "smooth": false, "label": "从入口沿西侧溪岸北上",
        "route": { "from": "入口岔路 A", "to": "西溪岔路",
          "steps": ["沿左岸接北向主路，绕几处短弯再分岔。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }]
        }
      },
      { "kind": "minor", "pts": [[21, 31], [16, 30], [15, 24], [18, 22]], "smooth": false, "label": "西侧溪沿尽头的石榴",
        "route": { "from": "西溪岔路", "to": "BP恢复的石榴（大）",
          "steps": ["从入口一路靠左上溯，沿北段左边的短枝到箱。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[93, 73], [99, 73], [103, 75], [108, 77]], "smooth": false, "label": "东南草桥下方的葡萄串",
        "route": { "from": "东南河岸岔路 C", "to": "HP全体恢复的葡萄",
          "steps": ["走东南岸的草地桥到对岸，沿岩棚下走到红箱。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[69, 61], [65, 65], [60, 68], [54, 66], [49, 69]], "smooth": false, "label": "最终存档点左侧的 5,000 叶",
        "route": { "from": "最终存档点 D", "to": "5,000 叶",
          "steps": ["从最终存档点向左，沿坡下到森林暗处的草地死端。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[21, 31], [29, 31], [38, 33], [46, 30], [53, 29]], "smooth": false, "label": "西岸接到北存档点",
        "route": { "from": "西溪岔路", "to": "北存档点 B",
          "steps": ["从左岸的岔口继续往东，遇林间北侧存档点。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }]
        }
      },
      { "kind": "main", "pts": [[69, 61], [73, 58], [77, 58], [80, 62]], "smooth": false, "label": "转向最终存档点东侧石拱",
        "route": { "from": "最终存档点 D", "to": "石拱入口",
          "steps": ["从最终存档点往右，找靠 Boss 场地的岩拱。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }]
        }
      },
      { "kind": "hidden", "pts": [[80, 62], [84, 64], [88, 65]], "smooth": false, "label": "石拱右边的理力之杖",
        "route": { "from": "石拱入口", "to": "理力之杖",
          "steps": ["从 Boss 空地前的岩拱旁贴右侧岩石穿入隐藏路。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[99, 67], [101, 62], [101, 55], [103, 47], [103, 37], [103, 32]], "smooth": false, "label": "短桥东侧沿溪向北找清醒之石",
        "route": { "from": "东岸短桥对侧", "to": "清醒之石紫箱",
          "steps": ["从葡萄串那一带向北，过短桥后沿东缘窄路一直向北。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[23, 56], [29, 51], [38, 51], [44, 45], [40, 41], [48, 36], [53, 29]], "smooth": false, "label": "走西内圈到北存档点",
        "route": { "from": "入口岔路 A", "to": "北存档点 B",
          "steps": ["入口向右穿过拱口，绕回左侧林路后爬上北面坡地。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }]
        }
      },
      { "kind": "main", "pts": [[53, 29], [64, 26], [74, 27], [84, 28], [88, 32], [91, 43], [90, 50], [93, 54], [93, 63], [91, 69], [93, 73]], "smooth": false, "label": "沿东侧溪流外缘到东南两桥",
        "route": { "from": "北存档点 B", "to": "东南河岸岔路 C",
          "steps": ["北存档处继续向东，在溪流拐弯处走左岸向南，一直走到东南桥头。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }]
        }
      },
      { "kind": "main", "pts": [[93, 73], [85, 75], [79, 73], [72, 71], [69, 66], [69, 61]], "smooth": false, "label": "从东南桥头绕到最终存档点",
        "route": { "from": "东南河岸岔路 C", "to": "最终存档点 D",
          "steps": ["离开水岸，沿底部林路折向西北，到 Boss 空地前存档。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }]
        }
      },
      { "kind": "main", "pts": [[69, 61], [69, 55], [70, 49]], "smooth": false, "label": "向北进入凶狼空地",
        "route": { "from": "最终存档点 D", "to": "赫罗德维特尼尔",
          "steps": ["由最终存档点沿短路向北进入空地。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }]
        }
      },
      { "kind": "main", "pts": [[38, 51], [45, 45], [54, 44], [63, 48], [66, 56], [69, 61]], "smooth": false, "label": "穿中段林道通最终存档点",
        "route": { "from": "入口右侧拱门", "to": "最终存档点 D",
          "steps": ["穿过入口右侧岩拱，沿中间长路向东到最后存档点。"],
          "sources": [{ "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" }]
        }
      },
      { "kind": "bridge", "pts": [[93, 73], [96, 69], [99, 67]], "smooth": false, "label": "东南草桥北侧的短桥",
        "route": { "from": "东南河岸岔路 C", "to": "东岸短桥对侧",
          "steps": ["在去红箱的草桥北侧另找短桥，过溪后贴右岸向北。"],
          "sources": [{ "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [26, 79], "to": "murkwood_trail", "label": "森林入口", "lp": "r" },
      { "kind": "chest", "at": [57, 57], "tr": [8], "lp": "t", "note": "入口往右穿岩拱后沿下坡。" },
      { "kind": "save", "at": [53, 29], "label": "北侧存档点", "lp": "t" },
      { "kind": "chest_red", "at": [27, 17], "tr": [6], "label": "鸢形盾", "lp": "t" },
      { "kind": "chest", "at": [11, 60], "tr": [5], "lp": "l" },
      { "kind": "chest", "at": [89, 19], "tr": [3], "lp": "t" },
      { "kind": "chest", "at": [18, 22], "tr": [2], "lp": "l", "note": "入口左岔，沿西侧溪流一直向北。" },
      { "kind": "chest", "at": [49, 69], "tr": [0], "label": "5,000 叶", "lp": "b" },
      { "kind": "chest_red", "at": [108, 77], "tr": [4], "lp": "l" },
      { "kind": "chest_purple", "at": [103, 32], "tr": [1], "lp": "r", "note": "需盗贼开锁" },
      { "kind": "save", "at": [69, 61], "label": "最终存档点", "lp": "l" },
      { "kind": "landmark", "at": [80, 62], "label": "岩石拱门", "lp": "t" },
      { "kind": "chest_red", "at": [88, 65], "tr": [7], "lp": "r", "note": "最终存档点右侧穿过岩石拱门" },
      { "kind": "boss", "at": [70, 49], "label": "赫罗德维特尼尔", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 通往黑暗之森的道路、黑暗之森路网与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0311.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "攻略图确认左右回环、两个存档点和宝箱位置；桥与溪岸参照英文走法绘制，水面为相对示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [23, 56], "roads": [0, 4, 5, 13], "note": "左侧沿溪找两个宝箱，右侧穿过岩拱。" },
      { "label": "B", "at": [53, 29], "roads": [2, 9, 13, 14], "note": "北边雾路通鸢形盾，东边沿溪到右下两桥。" },
      { "label": "C", "at": [93, 73], "roads": [7, 14, 15, 18], "note": "东南两条桥路分别到红箱和紫箱，西边折向最后的存档点。" },
      { "label": "D", "at": [69, 61], "roads": [8, 10, 15, 16, 17], "note": "北面是凶狼，西面下坡到钱箱，东面石拱后有法杖。" }
    ]
  },
  "rivira_woods": {
    "theme": "forest",
    "size": [118, 82],
    "note": "入口在东侧，西行到三岔可选南、北或中段。南路贴外缘绕至西南边取特大BP恢复的石榴，也能接到西北最后的存档点。北路绕成一圈，沿途分出秘药的素材（扩散）、越狱者、果酱和冰之避邪符；中段联络两条外路，并分出钱袋、含毒的素材（扩散）和秘药的素材。",
    "zones": [
      { "kind": "room", "rect": [6, 11, 24, 12], "label": "米格尔所在空地" }
    ],
    "paths": [
      { "kind": "main", "pts": [[109, 59], [102, 59], [95, 59]], "smooth": false, "label": "东侧林口到三岔",
        "route": { "from": "圣特布里吉入口", "to": "入口三岔 A",
          "steps": ["从东口向西，先到林口存档点附近分路。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }]
        }
      },
      { "kind": "stairs", "pts": [[95, 59], [91, 54], [92, 47], [89, 39], [91, 30], [91, 23], [95, 17]], "smooth": false, "label": "北路上坡到越狱者",
        "route": { "from": "入口三岔 A", "to": "越狱者紫箱",
          "steps": ["入口走上方外路，过北岔后沿右路继续上坡，到北端紫箱。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }, { "label": "ArrPeeGeeZ · 亚芬第3章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[89, 39], [95, 37], [100, 37]], "smooth": false, "label": "上方路边的秘药的素材（扩散）",
        "route": { "from": "北行曲路", "to": "秘药的素材（扩散）",
          "steps": ["入口走北路，在北坡靠右的草丛边开箱。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }, { "label": "ArrPeeGeeZ · 亚芬第3章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[53, 48], [59, 51], [66, 55], [73, 55], [84, 53]], "smooth": false, "label": "中段四岔右转取银币钱袋",
        "route": { "from": "中段四岔 B", "to": "放了银块的皮袋",
          "steps": ["由入口走中路到四岔，右转到岩棚附近的死路。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }, { "label": "ArrPeeGeeZ · 亚芬第3章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }]
        }
      },
      { "kind": "minor", "pts": [[53, 48], [47, 48], [43, 50], [43, 54]], "smooth": false, "label": "中段四岔左转取含毒的素材（扩散）",
        "route": { "from": "中段四岔 B", "to": "含毒的素材（扩散）",
          "steps": ["由入口走中路到四岔，左转到林木间的短路末端。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }, { "label": "ArrPeeGeeZ · 亚芬第3章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }]
        }
      },
      { "kind": "main", "pts": [[53, 48], [57, 42], [64, 39], [73, 41], [82, 43], [89, 39]], "smooth": false, "label": "中段与东侧北路互通",
        "route": { "from": "中段四岔 B", "to": "东侧北坡",
          "steps": ["从四岔向北，沿弯路和入口北坡会合。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }]
        }
      },
      { "kind": "minor", "pts": [[57, 42], [53, 37], [51, 32], [50, 29]], "smooth": false, "label": "中段北侧岔路的秘药的素材",
        "route": { "from": "中段上坡", "to": "秘药的素材",
          "steps": ["入口走北路，在上坡转西后走左岸的短坡，到凹处开箱。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }, { "label": "ArrPeeGeeZ · 亚芬第3章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[62, 18], [56, 17], [50, 17], [44, 17]], "smooth": false, "label": "上圈西北端的HP/SP恢复的果酱",
        "route": { "from": "北侧岔路 C", "to": "HP/SP恢复的果酱",
          "steps": ["由北侧岔路走短坡后向左，到上圈的北沿红箱。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }, { "label": "ArrPeeGeeZ · 亚芬第3章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[62, 18], [73, 17], [82, 18], [87, 23], [91, 23]], "smooth": false, "label": "北面横路接紫箱支路",
        "route": { "from": "北侧岔路 C", "to": "越狱者坡下",
          "steps": ["北岔向东沿北面的横路走，接到靠越狱者的上坡。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }]
        }
      },
      { "kind": "main", "pts": [[62, 18], [58, 24], [59, 31], [64, 36], [64, 39]], "smooth": false, "label": "从北路回到中段",
        "route": { "from": "北侧岔路 C", "to": "中段上方联络路",
          "steps": ["由北面岔口走左边曲路下坡，回到中段回路。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }]
        }
      },
      { "kind": "main", "pts": [[29, 20], [23, 18], [17, 18], [11, 18]], "smooth": false, "label": "最终存档点往西到米格尔",
        "route": { "from": "最后存档点 D", "to": "米格尔",
          "steps": ["在西北边存档后继续沿西边短路进入 Boss 场地。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }, { "label": "ArrPeeGeeZ · 亚芬第3章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }]
        }
      },
      { "kind": "minor", "pts": [[26, 59], [21, 62], [15, 63], [10, 67]], "smooth": false, "label": "西南角的特大BP恢复的石榴",
        "route": { "from": "西外圈沿山坡", "to": "BP恢复的石榴（特大）",
          "steps": ["入口走南路后一直沿外缘向西，在西南边沿下方支路到底。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }, { "label": "ArrPeeGeeZ · 亚芬第3章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[30, 31], [36, 34], [43, 38], [47, 41]], "smooth": false, "label": "西侧火把路下坡取冰之避邪符",
        "route": { "from": "西侧火把岔口 E", "to": "冰之避邪符紫箱",
          "steps": ["最后存档点东侧的主路上，走靠末段的一条向下支路。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }, { "label": "ArrPeeGeeZ · 亚芬第3章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[95, 59], [98, 63], [94, 69], [85, 73], [71, 73], [54, 71], [39, 69], [32, 65], [26, 59]], "smooth": false, "label": "入口南路绕森林外缘",
        "route": { "from": "入口三岔 A", "to": "西外圈沿山坡",
          "steps": ["从入口走下方路，沿森林南缘绕西，往上坡前可先取箱。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }]
        }
      },
      { "kind": "main", "pts": [[26, 59], [27, 53], [25, 48], [31, 43], [32, 36], [30, 31], [29, 20]], "smooth": false, "label": "西侧外圈北上至最后存档点",
        "route": { "from": "西外圈沿山坡", "to": "最后存档点 D",
          "steps": ["从南缘绕上西侧主路，经过火把岔口后一直向北到存档点。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }]
        }
      },
      { "kind": "main", "pts": [[30, 31], [35, 28], [39, 24], [49, 24], [56, 24], [58, 24]], "smooth": false, "label": "火把岔口东侧接北圈",
        "route": { "from": "西侧火把岔口 E", "to": "北圈西侧",
          "steps": ["沿靠北的林路向右，在北圈的内弯与上方路线会合。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }]
        }
      },
      { "kind": "main", "pts": [[95, 59], [89, 59], [84, 59], [76, 61], [62, 62], [53, 59], [49, 55], [53, 48]], "smooth": false, "label": "入口中路进森林四岔",
        "route": { "from": "入口三岔 A", "to": "中段四岔 B",
          "steps": ["从入口往左走中间平路，到可分两条取箱支路的四岔。"],
          "sources": [{ "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" }, { "label": "ArrPeeGeeZ · 亚芬第3章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [109, 59], "to": "saintsbridge", "label": "森林入口", "lp": "r" },
      { "kind": "chest_purple", "at": [95, 17], "tr": [1], "lp": "t", "note": "从北坡右岔走到顶，需要盗贼开锁。" },
      { "kind": "chest", "at": [100, 37], "tr": [4], "lp": "r", "note": "上方路线的右侧草丛。" },
      { "kind": "landmark", "at": [53, 48], "label": "中段四岔路", "lp": "t" },
      { "kind": "chest_red", "at": [84, 53], "tr": [7], "lp": "r" },
      { "kind": "chest", "at": [43, 54], "tr": [3], "lp": "l" },
      { "kind": "chest", "at": [50, 29], "tr": [5], "lp": "l" },
      { "kind": "landmark", "at": [62, 18], "label": "北侧岔路", "lp": "t" },
      { "kind": "chest_red", "at": [44, 17], "tr": [6], "lp": "t" },
      { "kind": "save", "at": [29, 20], "label": "最终存档点", "lp": "l" },
      { "kind": "chest", "at": [10, 67], "tr": [0], "lp": "r" },
      { "kind": "chest_purple", "at": [47, 41], "tr": [2], "lp": "l", "note": "主路上的向下岔口，需盗贼开锁。" },
      { "kind": "boss", "at": [11, 18], "label": "米格尔", "lp": "l" },
      { "kind": "save", "at": [92, 55], "label": "入口存档点", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 利维耶拉之森双环、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0312.html" },
      { "label": "ArrPeeGeeZ · 亚芬第3章实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-alfyns_16.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图绘制东西两处存档点、三条入口路线和箱位；两份实走资料校对可互通的回路。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [95, 59], "roads": [0, 1, 13, 16], "note": "南边外圈去石榴，北路去紫箱，中路通四岔。" },
      { "label": "B", "at": [53, 48], "roads": [3, 4, 5, 16], "note": "左边含毒的素材（扩散），右边银币，北面接北路。" },
      { "label": "C", "at": [62, 18], "roads": [7, 8, 9], "note": "西侧红箱，东侧紫箱，下行可返回中段。" },
      { "label": "D", "at": [29, 20], "roads": [10, 14], "note": "存档后向西进 Boss 空地。" },
      { "label": "E", "at": [30, 31], "roads": [12, 14, 15], "note": "下坡取冰之避邪符，向东通北圈。" }
    ]
  },
  "riverford": {
    "theme": "town",
    "size": [128, 91],
    "note": "从南侧吊桥进入上层火刑台广场。旅店、酒馆、杂货店和宅邸庭院均在上层；向东经城市换区口到下层主街。下层靠北有民宅、存档点和哈洛德的据点，向南通河阶梯，从最东端下坡可到宅邸密道。",
    "zones": [
      { "kind": "water", "poly": [[32, 34], [44, 35], [52, 36], [66, 35], [76, 36], [84, 38], [87, 44], [79, 45], [68, 43], [56, 43], [43, 44], [32, 43]] },
      { "kind": "water", "poly": [[16, 84], [43, 84], [59, 85], [80, 84], [102, 86], [116, 86], [117, 91], [16, 91]] },
      { "kind": "plaza", "rect": [43, 22, 22, 12], "label": "火刑台广场" },
      { "kind": "building", "rect": [24, 16, 14, 7], "label": "酒馆" },
      { "kind": "building", "rect": [72, 12, 14, 7], "label": "旅店" },
      { "kind": "building", "rect": [45, 8, 14, 6], "label": "杂货店" },
      { "kind": "house", "rect": [93, 10, 13, 9], "label": "挡门房屋" },
      { "kind": "house", "rect": [83, 49, 15, 7], "label": "下层守卫房屋" },
      { "kind": "house", "rect": [108, 52, 14, 8], "label": "反抗军据点" }
    ],
    "paths": [
      { "kind": "main", "pts": [[55, 46], [55, 43]], "smooth": false, "label": "城门前连接北利维福德川道",
        "route": { "from": "北利维福德川道", "to": "城外吊桥南端",
          "steps": ["从北利维福德川道抵达城南入口，沿木桥进城。"],
          "sources": [{ "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" }]
        }
      },
      { "kind": "bridge", "pts": [[55, 43], [55, 39], [55, 35]], "smooth": false, "label": "过南侧吊桥进利维福德",
        "route": { "from": "城外吊桥南端", "to": "火刑台外街",
          "steps": ["沿吊桥向北进城，在前方见上层广场。"],
          "sources": [{ "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" }]
        }
      },
      { "kind": "main", "pts": [[55, 35], [55, 30], [55, 26], [64, 26], [72, 26], [82, 26], [92, 25], [102, 25], [113, 25]], "smooth": false, "label": "上层广场通东西街",
        "route": { "from": "南城门", "to": "上层东口 A",
          "steps": ["经过火刑台广场，沿北侧和东侧街道到通往下层的出口。"],
          "sources": [{ "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" }]
        }
      },
      { "kind": "minor", "pts": [[72, 26], [76, 23], [79, 19]], "smooth": false, "label": "上层旅店",
        "route": { "from": "上层东街", "to": "旅店",
          "steps": ["从广场朝东，北手一侧是旅店。"],
          "sources": [{ "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" }]
        }
      },
      { "kind": "minor", "pts": [[82, 26], [89, 22], [95, 19], [99, 16]], "smooth": false, "label": "旅店东面的守卫与果酱箱",
        "route": { "from": "旅店外街道", "to": "HP/SP/BP恢复的果酱",
          "steps": ["前往旅店东侧被挡住的房屋，挑战或唆使门口的守卫后进屋取箱。"],
          "sources": [{ "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" }, { "label": "ArrPeeGeeZ · 利维福德上下层和欧尔贝克第4章", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }]
        }
      },
      { "kind": "minor", "pts": [[55, 30], [46, 30], [38, 28], [33, 24], [31, 22]], "smooth": false, "label": "上层广场往西北酒馆",
        "route": { "from": "火刑台广场", "to": "酒馆",
          "steps": ["从火刑台广场沿西北的斜路到酒馆；梦想家贵族委托人也在附近。"],
          "sources": [{ "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" }, { "label": "ArrPeeGeeZ · 利维福德上下层和欧尔贝克第4章", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }]
        }
      },
      { "kind": "minor", "pts": [[55, 26], [52, 21], [50, 16], [50, 13]], "smooth": false, "label": "广场北侧到杂货店",
        "route": { "from": "火刑台广场", "to": "杂货店",
          "steps": ["从上层火刑台往北，在通往宅邸方向的街道附近找杂货店。"],
          "sources": [{ "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" }]
        }
      },
      { "kind": "main", "pts": [[113, 25], [120, 27], [122, 34], [122, 49], [119, 51], [105, 47], [73, 50], [41, 51], [20, 51], [16, 55], [16, 62]], "smooth": false, "label": "上层东口切换到利维福德下层",
        "route": { "from": "上层东口 A", "to": "下层入口",
          "steps": ["从上层一路向东进入下层；地图把换区前后分别画出。"],
          "sources": [{ "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" }]
        }
      },
      { "kind": "main", "pts": [[16, 62], [24, 62], [36, 62], [48, 62], [62, 63], [74, 63], [86, 62], [100, 62], [109, 62]], "smooth": false, "label": "下层主街到存档点与反抗军一带",
        "route": { "from": "下层入口", "to": "下层东岔 D",
          "steps": ["从下层进图沿主街向东，经过多个挡门房屋和下层存档点。"],
          "sources": [{ "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" }]
        }
      },
      { "kind": "minor", "pts": [[100, 62], [104, 59], [110, 57], [117, 56]], "smooth": false, "label": "哈洛德在下层东侧住宅",
        "route": { "from": "下层东侧主街", "to": "哈洛德",
          "steps": ["到下层东侧，走东边较安静的住宅支路可到反抗军据点。"],
          "sources": [{ "label": "Hrs-Game · 利维福德下层、宅邸密道与各居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0307.html" }, { "label": "ArrPeeGeeZ · 利维福德上下层和欧尔贝克第4章", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }]
        }
      },
      { "kind": "stairs", "pts": [[47, 62], [43, 66], [39, 71], [36, 76], [34, 79]], "smooth": false, "label": "下层临河楼梯西侧的药草",
        "route": { "from": "下层前段岔路", "to": "恐怖治疗药草",
          "steps": ["顺下层向河边的阶梯走，往西侧小平台开箱。"],
          "sources": [{ "label": "Hrs-Game · 利维福德下层、宅邸密道与各居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0307.html" }, { "label": "ArrPeeGeeZ · 利维福德上下层和欧尔贝克第4章", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }]
        }
      },
      { "kind": "stairs", "pts": [[109, 62], [109, 68], [105, 73], [100, 76], [110, 79], [117, 79]], "smooth": false, "label": "下层东段去宅邸密道",
        "route": { "from": "下层东岔 D", "to": "领主宅邸密道入口",
          "steps": ["沿下层东侧短坡下去，沿南边曲路向东到剧情密道入口。"],
          "sources": [{ "label": "Hrs-Game · 利维福德下层、宅邸密道与各居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0307.html" }, { "label": "ArrPeeGeeZ · 利维福德上下层和欧尔贝克第4章", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 62], [89, 58], [92, 55]], "smooth": false, "label": "存档点旁的金钢合金盾房屋",
        "route": { "from": "下层存档点 C", "to": "金钢合金盾",
          "steps": ["下层存档点附近，被町人挡住的房屋内有红箱。"],
          "sources": [{ "label": "Hrs-Game · 利维福德下层、宅邸密道与各居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0307.html" }, { "label": "ArrPeeGeeZ · 利维福德上下层和欧尔贝克第4章", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }]
        }
      },
      { "kind": "minor", "pts": [[62, 63], [62, 59], [58, 55]], "smooth": false, "label": "下层北边小巷的商人",
        "route": { "from": "下层中段", "to": "躲在屋间的商人",
          "steps": ["从主街往北进入房屋之间的窄巷，查看藏在里面的商人。"],
          "sources": [{ "label": "Hrs-Game · 利维福德下层、宅邸密道与各居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0307.html" }, { "label": "ArrPeeGeeZ · 利维福德上下层和欧尔贝克第4章", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }]
        }
      },
      { "kind": "stairs", "pts": [[62, 63], [65, 68], [63, 75], [59, 77], [51, 77], [45, 79]], "smooth": false, "label": "下层中部往河边台阶",
        "route": { "from": "下层中段", "to": "河边平台",
          "steps": ["从下层主街往南下台阶，到可见水面的河边平台。"],
          "sources": [{ "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" }]
        }
      },
      { "kind": "main", "pts": [[55, 26], [57, 22], [59, 17], [62, 13], [62, 6]], "smooth": false, "label": "上层广场北路到宅邸庭院",
        "route": { "from": "火刑台广场", "to": "领主宅邸正门",
          "steps": ["从上层正街往北走，和进入下层的东口分开，可由庭院到宅邸前栋。"],
          "sources": [{ "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" }]
        }
      },
      { "kind": "minor", "pts": [[36, 62], [36, 57], [38, 54]], "smooth": false, "label": "西侧士兵挡住的房屋",
        "route": { "from": "下层主街西侧", "to": "隐藏钱袋所在房屋",
          "steps": ["由下层入口向东，在第一栋挡门住处进屋；需先打听隐藏物情报并移开卫兵。"],
          "sources": [{ "label": "Hrs-Game · 利维福德下层、宅邸密道与各居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0307.html" }, { "label": "ArrPeeGeeZ · 利维福德上下层和欧尔贝克第4章", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [55, 46], "to": "north_riverford_traverse", "label": "往北利维福德川道", "lp": "r" },
      { "kind": "exit", "at": [62, 6], "to": "lords_manse", "label": "领主宅邸正门", "lp": "r" },
      { "kind": "exit", "at": [117, 79], "to": "hidden_path", "label": "密道入口", "lp": "t" },
      { "kind": "npc", "at": [53, 34], "label": "城门守卫", "npc": [0], "lp": "l", "note": "透明军刀；打听可得火刑台隐藏物情报" },
      { "kind": "hidden", "at": [55, 27], "tr": [3], "label": "火刑台：火之精灵石", "lp": "r", "note": "对入口左侧守卫打听/探查后，在广场火刑台上出现" },
      { "kind": "inn", "at": [79, 19], "label": "旅店", "lp": "r" },
      { "kind": "npc", "at": [95, 19], "label": "挡门町人", "npc": [8], "lp": "t", "note": "挑战或唆使移开挡门的町人。" },
      { "kind": "chest_red", "at": [99, 16], "tr": [0], "label": "HP/SP/BP恢复的果酱（屋内）", "lp": "t" },
      { "kind": "tavern", "at": [31, 22], "label": "酒馆", "lp": "l" },
      { "kind": "shop", "at": [50, 13], "label": "杂货店", "lp": "l" },
      { "kind": "npc", "at": [110, 25], "label": "町人", "npc": [7], "lp": "t" },
      { "kind": "npc", "at": [38, 28], "label": "塞万提斯", "npc": [1], "lp": "b", "note": "支线「梦想家贵族」挑战路线完成后出现" },
      { "kind": "save", "at": [86, 62], "label": "存档点（下层）", "lp": "b" },
      { "kind": "boss", "at": [56, 30], "label": "戴红帽子的男人", "lp": "l", "note": "欧尔贝克第4章。下层触发剧情后返回上层火刑台广场挑战。" },
      { "kind": "npc", "at": [117, 56], "label": "哈洛德", "npc": [4], "lp": "t" },
      { "kind": "npc", "at": [24, 62], "label": "老婆婆", "npc": [2], "lp": "t" },
      { "kind": "npc", "at": [36, 33], "label": "雷吉", "npc": [5], "lp": "l" },
      { "kind": "chest_red", "at": [92, 55], "tr": [2], "lp": "r", "note": "存档点旁被看守的房屋内" },
      { "kind": "chest", "at": [34, 79], "tr": [1], "lp": "l", "note": "下层入口东南下方平台" },
      { "kind": "npc", "at": [91, 56], "label": "少女", "npc": [6], "lp": "t" },
      { "kind": "hidden", "at": [38, 54], "tr": [4], "label": "钱袋（守卫挡住的房屋）", "lp": "t", "note": "对酒馆守卫打听/探查后，在下层被守卫挡住的房屋内" },
      { "kind": "npc", "at": [58, 55], "label": "商人", "npc": [3], "lp": "t" },
      { "kind": "hidden", "at": [57, 56], "tr": [5], "label": "擦得亮晶晶的银手表", "lp": "l", "note": "对躲在房屋后的商人打听/探查" },
      { "kind": "hidden", "at": [82, 60], "tr": [6], "label": "BP石榴（守门町人）", "lp": "t", "note": "对下层守门町人打听/探查" },
      { "kind": "landmark", "at": [45, 79], "label": "河边（梅莉儿支线）", "lp": "r" },
      { "kind": "save", "at": [64, 26], "label": "上层广场存档点", "lp": "t" },
      { "kind": "gate", "at": [113, 25], "label": "往利维福德下层", "lp": "r" },
      { "kind": "landmark", "at": [27, 58], "label": "戴红帽子的男人（剧情会面）", "lp": "t", "note": "下层位置以事件阶段为准，剧情挑战在上层广场。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 利维福德上层广场、店铺、守卫和城门", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0306.html" },
      { "label": "Hrs-Game · 利维福德下层、宅邸密道与各居民位置", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0307.html" },
      { "label": "ArrPeeGeeZ · 利维福德上下层和欧尔贝克第4章", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }
    ],
    "reviewNote": "用上下两张攻略图校对城门、店铺、箱房与下层入口；两区连接以展开的场景切换道绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [113, 25], "roads": [2, 7], "note": "沿东口切换到下层，回上层大道可往广场。" },
      { "label": "C", "at": [86, 62], "roads": [8, 12], "note": "存档点旁的住宅内是金钢合金盾。" },
      { "label": "D", "at": [109, 62], "roads": [8, 11], "note": "贴南路向东通密道，主街旁是反抗军据点。" }
    ]
  }
});

OT2.addDetail("riverlands", {
  "hidden_path": {
    "theme": "dungeon",
    "size": [125, 76],
    "note": "东南从利维福德下层进密道。先在入口存档；沿下方通道过桥，岔往药草与帝国头盔。过第二座桥到西侧后取精灵石与李子篮，再沿上层往西存档。宅邸入口有剧情转场；其南面的葡萄待第4章通关后回来取。",
    "zones": [
      { "kind": "water", "poly": [[96, 43], [104, 43], [110, 45], [114, 44], [123, 47], [125, 59], [125, 69], [119, 68], [115, 64], [115, 55], [109, 50], [101, 50], [94, 53], [92, 51], [92, 46]] },
      { "kind": "water", "poly": [[81, 49], [86, 49], [91, 47], [92, 51], [88, 54], [84, 54], [81, 52]] },
      { "kind": "water", "poly": [[69, 32], [74, 32], [80, 34], [81, 38], [80, 42], [76, 41], [72, 40], [68, 36]] },
      { "kind": "room", "rect": [5, 10, 21, 13], "label": "通往宅邸" },
      { "kind": "wall", "rect": [104, 33, 2, 6], "label": "铁栏" }
    ],
    "paths": [
      { "kind": "main", "pts": [[111, 67], [111, 59], [111, 54], [106, 53], [103, 53], [97, 57], [96, 63], [88, 63], [84, 60], [84, 56]], "smooth": false, "label": "由利维福德下层绕到第一座桥",
        "route": { "from": "利维福德下层入口", "to": "第一座桥东端",
          "steps": ["从下层入口沿通道北上到存档点，再沿低处绕向西边。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      },
      { "kind": "stairs", "pts": [[84, 48], [81, 45], [77, 48], [77, 52], [79, 56]], "smooth": false, "label": "第一桥后下两段阶梯取药草",
        "route": { "from": "西侧低道岔路 A", "to": "恐怖治疗药草",
          "steps": ["过第一座桥，走下连续短阶，沿水道附近的陆地支路开箱。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[84, 38], [90, 38], [95, 36], [100, 36], [107, 38]], "smooth": false, "label": "第二桥东端的墙内紫箱",
        "route": { "from": "第二桥岔路 B", "to": "帝国头盔紫箱",
          "steps": ["沿北上路找桥边火把之间的岩缝，贴右墙向东进入铁栏后的通路。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[84, 38], [84, 31], [84, 24], [84, 18]], "smooth": false, "label": "北端木箱后的橄榄",
        "route": { "from": "第二桥岔路 B", "to": "复活的橄榄（大）",
          "steps": ["沿主路北上，越过向西的桥口，走到堆放木箱的北端小角落。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[45, 34], [44, 41], [48, 46], [50, 50]], "smooth": false, "label": "第二桥西侧的第一段下阶",
        "route": { "from": "西侧交叉廊 C", "to": "碎石边的低坡",
          "steps": ["过第二座桥后走第一道向南的台阶。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      },
      { "kind": "bridge", "pts": [[84, 56], [84, 52], [84, 48]], "smooth": false, "label": "第一座桥过窄水槽",
        "route": { "from": "第一座桥东端", "to": "西侧低道岔路 A",
          "steps": ["沿桥面过水至近处岔路，随后可向北到第二桥。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      },
      { "kind": "minor", "pts": [[50, 50], [53, 48], [56, 47]], "smooth": false, "label": "低坡转进碎石处",
        "route": { "from": "碎石边的低坡", "to": "冰之精灵石（特大）",
          "steps": ["下第一段台阶后，沿碎石堆旁短枝到箱。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[45, 22], [55, 22], [64, 22], [70, 22], [75, 22]], "smooth": false, "label": "第二存档点东侧墙内通道",
        "route": { "from": "第二存档点 D", "to": "放了银块的皮袋",
          "steps": ["从第二存档点贴右墙进狭窄暗道，沿墙到尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[45, 22], [45, 34], [39, 36], [37, 32]], "smooth": false, "label": "第二存档点南下取SP全体恢复的李子",
        "route": { "from": "第二存档点 D", "to": "SP全体恢复的李子",
          "steps": ["由第二存档点向南，转向西侧下几级短阶到腔室取箱。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[13, 18], [13, 24], [11, 29], [10, 34]], "smooth": false, "label": "宅邸入口正南台阶下的大葡萄",
        "route": { "from": "宅邸入口前平台", "to": "HP恢复的葡萄（大）",
          "steps": ["从宅邸入口前往正南，沿短下阶到半堵墙后的箱。"],
          "caution": "第4章通关后再回密道取箱。",
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[84, 48], [84, 43], [84, 38]], "smooth": false, "label": "靠墙向北寻找第二座桥",
        "route": { "from": "西侧低道岔路 A", "to": "第二桥岔路 B",
          "steps": ["从低道向北沿东面墙走，留意过桥处的暗道入口。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      },
      { "kind": "bridge", "pts": [[84, 38], [74, 38], [66, 36], [57, 36], [45, 34]], "smooth": false, "label": "第二座桥继续向西",
        "route": { "from": "第二桥岔路 B", "to": "西侧交叉廊 C",
          "steps": ["向西过第二座桥，下桥至可分出碎石低坡和上方存档点的交叉廊。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[45, 22], [35, 22], [32, 18], [26, 18], [20, 18], [13, 18], [8, 18]], "smooth": false, "label": "由上层存档点到剧情平台",
        "route": { "from": "第二存档点 D", "to": "领主宅邸入口",
          "steps": ["沿上层横廊向西到平台会合。剧情触发后切换到宅邸内部。"],
          "caution": "进入宅邸后，本章内无法按原路回密道。",
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [111, 67], "to": "riverford", "label": "往利维福德下层", "lp": "l" },
      { "kind": "exit", "at": [8, 18], "to": "lords_manse", "label": "通往领主的宅邸", "lp": "t" },
      { "kind": "chest", "at": [79, 56], "tr": [0], "lp": "l" },
      { "kind": "landmark", "at": [84, 38], "label": "第二桥火把岔口", "lp": "t" },
      { "kind": "chest_purple", "at": [107, 38], "tr": [1], "lp": "t", "note": "从第二桥东端沿右壁暗道进入，需要盗贼。" },
      { "kind": "chest", "at": [84, 18], "tr": [2], "lp": "t" },
      { "kind": "chest", "at": [56, 47], "tr": [3], "lp": "r" },
      { "kind": "save", "at": [103, 53], "label": "入口存档点", "lp": "r" },
      { "kind": "save", "at": [45, 22], "label": "第二存档点", "lp": "t" },
      { "kind": "chest_red", "at": [75, 22], "tr": [4], "lp": "t" },
      { "kind": "chest_red", "at": [37, 32], "tr": [5], "lp": "l" },
      { "kind": "danger", "at": [13, 18], "label": "剧情转场平台", "lp": "t" },
      { "kind": "chest", "at": [10, 34], "tr": [6], "lp": "r", "note": "剧情中无法拿取，第4章通关后再来" }
    ],
    "sources": [
      { "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" },
      { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "两存档点、两桥、独立南侧高台和剧情切换点结合实走路线与攻略图绘制，水面边界示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [84, 48], "roads": [1, 5, 10], "note": "沿低坡拿药草，或贴墙继续向北。" },
      { "label": "B", "at": [84, 38], "roads": [2, 3, 10, 11], "note": "北端橄榄，向东找紫箱暗道，向西过第二桥。" },
      { "label": "C", "at": [45, 34], "roads": [4, 8, 11], "note": "下坡取精灵石，上行到第二存档点。" },
      { "label": "D", "at": [45, 22], "roads": [7, 8, 12], "note": "东侧墙内有银币钱袋，南侧的短阶旁有李子篮，西侧到剧情平台。" }
    ]
  },
  "lords_manse": {
    "theme": "manor",
    "size": [135, 88],
    "note": "从密道进入北侧后栋，入口存档点旁是 1F；上楼经餐厅和回廊，在后栋东侧下行可进南侧前栋。前栋南门能经庭院回利维福德，北侧楼梯通多处宝箱。沿前栋西侧上楼回后栋，经过最后一个存档点可挑战维尔纳。",
    "zones": [
      { "kind": "room", "rect": [7, 8, 24, 11], "label": "维尔纳房间" },
      { "kind": "room", "rect": [47, 9, 28, 10], "label": "后栋二楼餐厅" },
      { "kind": "room", "rect": [101, 10, 22, 9], "label": "后栋东房间" },
      { "kind": "room", "rect": [14, 61, 36, 19], "label": "前栋西廊" },
      { "kind": "room", "rect": [80, 56, 22, 15], "label": "前栋东侧房间" },
      { "kind": "garden", "rect": [57, 79, 22, 8], "label": "宅邸庭院" }
    ],
    "paths": [
      { "kind": "main", "pts": [[68, 83], [68, 76], [72, 74], [86, 74]], "smooth": false, "label": "宅邸正门走入前栋",
        "route": { "from": "利维福德庭院", "to": "前栋正厅 A",
          "steps": ["从利维福德庭院进南门，走到前栋正厅。前栋路线可向西或向东分头探索。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      },
      { "kind": "stairs", "pts": [[86, 74], [85, 69], [82, 66], [73, 66], [67, 65]], "smooth": false, "label": "前栋正厅左楼梯去清醒之石",
        "route": { "from": "前栋正厅 A", "to": "清醒之石",
          "steps": ["从正厅上楼，在桌子所在区域向左取红箱。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[42, 70], [46, 69], [51, 67], [53, 64]], "smooth": false, "label": "前栋西侧小阳台上的葡萄串",
        "route": { "from": "前栋西楼梯上层", "to": "HP全体恢复的葡萄",
          "steps": ["从存档点一侧的西楼梯进西廊，再走到小阳台端头开箱。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[86, 74], [92, 70], [94, 66], [94, 62]], "smooth": false, "label": "前栋东侧楼梯",
        "route": { "from": "前栋正厅 A", "to": "东侧二楼房间 E",
          "steps": ["从存档点一侧上东楼梯，到前栋二楼的东面房间。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      },
      { "kind": "hidden", "pts": [[94, 62], [90, 59], [87, 59]], "smooth": false, "label": "前栋东房间左门的符文手斧",
        "route": { "from": "东侧二楼房间 E", "to": "符文手斧紫箱",
          "steps": ["通过东面房间，在左侧门口找短路，进入紫箱隔间。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[94, 62], [100, 61], [105, 62], [110, 60], [111, 57]], "smooth": false, "label": "前栋东侧绕房间到SP恢复的李子",
        "route": { "from": "东侧二楼房间 E", "to": "SP恢复的李子（大）",
          "steps": ["上前栋右楼梯后沿回廊绕过房间，到侧面的宝箱。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[42, 70], [34, 72], [23, 72], [16, 72]], "smooth": false, "label": "前栋最西墙边取HP/SP恢复的果酱",
        "route": { "from": "前栋西楼梯上层", "to": "HP/SP恢复的果酱",
          "steps": ["沿西廊往最左侧走，在通往下一栋的楼梯之前靠墙开箱。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[30, 38], [40, 36], [47, 36], [52, 37], [59, 37]], "smooth": false, "label": "密道进后栋一楼",
        "route": { "from": "领主宅邸密道", "to": "后栋入口存档点 B",
          "steps": ["由密道事件进入后栋，向东沿一楼通道经过第一个存档点和靠墙葡萄箱。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      },
      { "kind": "stairs", "pts": [[47, 36], [46, 31], [49, 26], [53, 21], [61, 20]], "smooth": false, "label": "后栋西楼梯上二楼餐厅",
        "route": { "from": "后栋入口存档点 B", "to": "后栋二楼餐厅",
          "steps": ["回到入口存档点，从左侧台阶上二楼，沿回廊走向餐厅。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }]
        }
      },
      { "kind": "main", "pts": [[59, 37], [73, 37], [86, 37], [84, 32]], "smooth": false, "label": "后栋东侧一楼走廊尽头",
        "route": { "from": "后栋入口存档点 B", "to": "BP恢复的石榴（特大）",
          "steps": ["贴一楼长廊一路向东，到最东的房间取箱。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[119, 43], [120, 49], [121, 55], [118, 60], [113, 67], [104, 72], [96, 74], [86, 74]], "smooth": false, "label": "后栋右门通往前栋",
        "route": { "from": "后栋东侧换栋门 C", "to": "前栋正厅 A",
          "steps": ["从后栋东端走东侧换栋门，沿前栋通道向南进正厅。庭院正门也在这里。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      },
      { "kind": "main", "pts": [[26, 46], [23, 40], [21, 35], [22, 28], [21, 21], [24, 15]], "smooth": false, "label": "前栋西门折回后栋找维尔纳",
        "route": { "from": "西侧换栋门 F", "to": "维尔纳",
          "steps": ["从前栋西侧换栋口回后栋，沿上方通道从最后的存档点进房。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[61, 20], [57, 18], [54, 15]], "smooth": false, "label": "后栋餐厅窗边的银币钱袋",
        "route": { "from": "后栋二楼餐厅", "to": "放了银块的皮袋",
          "steps": ["在后栋二楼第一间房的西北窗角开红箱。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[113, 32], [111, 27], [109, 22], [104, 16]], "smooth": false, "label": "后栋第二间房里的冰冻避邪符",
        "route": { "from": "后栋东房间楼梯", "to": "冰冻避邪符",
          "steps": ["经过屋门后往东上楼，沿外侧回廊绕进二楼第二间房。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[22, 28], [17, 25], [13, 23]], "smooth": false, "label": "维尔纳房外左侧的SP全体恢复的李子",
        "route": { "from": "后栋最终存档点 D", "to": "SP全体恢复的李子",
          "steps": ["前栋西侧折回后栋后，从最后的存档点向左沿墙开箱，再回去推进剧情。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[86, 74], [76, 76], [67, 76], [61, 75], [52, 74], [42, 70]], "smooth": false, "label": "正厅连前栋西廊",
        "route": { "from": "前栋正厅 A", "to": "前栋西楼梯上层",
          "steps": ["从正厅沿西侧主通路到小阳台岔口，之后还能向最西端走。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      },
      { "kind": "stairs", "pts": [[23, 72], [22, 67], [23, 59], [26, 52], [26, 46]], "smooth": false, "label": "前栋西侧上楼至换栋门",
        "route": { "from": "前栋西廊", "to": "西侧换栋门 F",
          "steps": ["过西面墙边果酱的支路后，上阶到换栋口，接回后栋最终存档点。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      },
      { "kind": "main", "pts": [[61, 20], [75, 20], [86, 21], [92, 26], [99, 30], [113, 32], [119, 37], [119, 43]], "smooth": false, "label": "后栋餐厅过上层回廊到换栋门",
        "route": { "from": "后栋二楼餐厅", "to": "后栋东侧换栋门 C",
          "steps": ["沿餐厅后的长廊向东，经过可上东侧房间的岔路，再到换栋门。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      },
      { "kind": "main", "pts": [[84, 32], [92, 33], [102, 36], [111, 39], [119, 43]], "smooth": false, "label": "后栋一楼东廊接换栋门",
        "route": { "from": "后栋东端客厅", "to": "后栋东侧换栋门 C",
          "steps": ["东端走廊另一侧绕往后栋东门，门外接前栋。"],
          "sources": [{ "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [68, 83], "to": "riverford", "label": "庭院（往利维福德）", "lp": "r" },
      { "kind": "exit", "at": [30, 38], "to": "hidden_path", "label": "往密道", "lp": "l" },
      { "kind": "chest_red", "at": [16, 72], "tr": [4], "lp": "l", "note": "前栋最西墙边，换栋前。" },
      { "kind": "chest_red", "at": [67, 65], "tr": [2], "lp": "t", "note": "前栋正厅左楼梯附近的桌区。" },
      { "kind": "chest_purple", "at": [87, 59], "tr": [1], "lp": "t", "note": "前栋东房间左侧的隐藏隔间，需盗贼。" },
      { "kind": "stairs", "at": [94, 66], "label": "前栋东侧楼梯", "lp": "r" },
      { "kind": "chest", "at": [111, 57], "tr": [0], "lp": "r" },
      { "kind": "chest_red", "at": [53, 64], "tr": [3], "lp": "t" },
      { "kind": "chest", "at": [52, 37], "tr": [5], "lp": "b", "note": "后栋入口存档点附近的一楼墙边。" },
      { "kind": "chest", "at": [84, 32], "tr": [6], "lp": "b", "note": "后栋一楼东侧房间。" },
      { "kind": "stairs", "at": [49, 26], "label": "后栋上二楼", "lp": "r" },
      { "kind": "chest_red", "at": [104, 16], "tr": [8], "lp": "t" },
      { "kind": "chest_red", "at": [54, 15], "tr": [7], "lp": "t", "note": "后栋二楼餐厅西北窗角。" },
      { "kind": "save", "at": [22, 28], "label": "维尔纳前存档点", "lp": "b" },
      { "kind": "chest_red", "at": [13, 23], "tr": [9], "lp": "l", "note": "最终存档点左侧墙边。" },
      { "kind": "boss", "at": [24, 15], "label": "维尔纳", "lp": "r" },
      { "kind": "save", "at": [47, 36], "label": "后栋入口存档点", "lp": "b" },
      { "kind": "save", "at": [72, 74], "label": "前栋正厅存档点", "lp": "b" },
      { "kind": "gate", "at": [119, 43], "label": "后栋东侧换栋门", "lp": "r" },
      { "kind": "gate", "at": [26, 46], "label": "前栋西侧换栋门", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 领主宅邸、密道和各层宝箱的攻略地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0308.html" },
      { "label": "ArrPeeGeeZ · 欧尔贝克第4章实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-olberics.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "后栋两层、前栋各支路与两处换栋门均由实走资料和攻略图确认。上下层展开放置，标注折返方向。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [86, 74], "roads": [0, 1, 3, 10, 15], "note": "南门回利维福德；大厅上层分出东西两翼。" },
      { "label": "B", "at": [47, 36], "roads": [7, 8], "note": "东走留在一楼，左侧楼梯去二楼餐厅。" },
      { "label": "C", "at": [119, 43], "roads": [10, 17, 18], "note": "进入前栋的换栋门。" },
      { "label": "D", "at": [22, 28], "roads": [11, 14], "note": "左边李子篮，北侧进维尔纳房间。" },
      { "label": "E", "at": [94, 62], "roads": [3, 4, 5], "note": "左侧隔间有紫箱，沿外侧回廊还能找李子。" },
      { "label": "F", "at": [26, 46], "roads": [11, 16], "note": "前栋西门通回后栋北侧存档点。" }
    ]
  },
  "north_riverford_traverse": {
    "theme": "field",
    "size": [118, 74],
    "note": "从南欧亚威尔崖道进图，沿西侧下坡过桥。下方主路向西去豪武匠祠堂，沿中段往东到利维福德桥头存档点。桥头西南的隐路分出两个宝箱，东南的长路通贵族的藏身处遗迹。",
    "zones": [
      { "kind": "water", "poly": [[10, 30], [17, 30], [26, 31], [32, 29], [39, 28], [42, 34], [34, 36], [27, 36], [19, 37], [12, 35]] },
      { "kind": "water", "poly": [[80, 27], [88, 28], [93, 29], [103, 26], [110, 28], [110, 34], [103, 36], [96, 34], [90, 35], [81, 33]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[15, 6], [15, 12], [21, 16], [22, 21], [23, 25], [28, 26], [28, 29]], "smooth": false, "label": "南欧亚威尔崖道口到西桥",
        "route": { "from": "南欧亚威尔崖道出口", "to": "西桥北端",
          "steps": ["从北口沿窄长下坡进入河谷，走到西侧桥梁。"],
          "sources": [{ "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" }]
        }
      },
      { "kind": "main", "pts": [[51, 54], [63, 51], [70, 52], [69, 58], [73, 63], [82, 63], [90, 64], [97, 65], [106, 62], [107, 58]], "smooth": false, "label": "南侧长路往贵族的藏身处",
        "route": { "from": "西南岩壁岔路 C", "to": "贵族的藏身处遗迹入口",
          "steps": ["先从存档点下到低路，再沿南侧长路向东，走末端上行短坡到遗迹。"],
          "sources": [{ "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" }]
        }
      },
      { "kind": "main", "pts": [[29, 44], [34, 42], [42, 46], [52, 45], [60, 42], [69, 41], [76, 44], [84, 46]], "smooth": false, "label": "河岸主路往城口存档点",
        "route": { "from": "西岔路 A", "to": "利维福德存档点 B",
          "steps": ["从西桥南端继续向右，经岸道的起伏折弯，抵达城桥外。"],
          "sources": [{ "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" }]
        }
      },
      { "kind": "bridge", "pts": [[28, 29], [26, 33], [25, 38]], "smooth": false, "label": "西侧河谷桥",
        "route": { "from": "西桥北端", "to": "西桥南端",
          "steps": ["沿桥面下到河谷南侧。"],
          "sources": [{ "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" }]
        }
      },
      { "kind": "minor", "pts": [[25, 38], [27, 41], [29, 44], [24, 46], [23, 52], [20, 57], [13, 59], [9, 59]], "smooth": false, "label": "西桥以南的豪武匠祠堂入口",
        "route": { "from": "西桥南端", "to": "豪武匠的祠堂入口",
          "steps": ["往南下桥后沿西侧岔口拐向左，贴岩壁沿短路到祠堂。"],
          "sources": [{ "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" }]
        }
      },
      { "kind": "hidden", "pts": [[84, 46], [80, 49], [74, 53], [65, 51], [58, 52], [51, 54]], "smooth": false, "label": "存档点南侧的小丘隐路",
        "route": { "from": "利维福德存档点 B", "to": "西南岩壁岔路 C",
          "steps": ["从城桥前存档点向南找丘间的低路，贴岩壁一直往西到下一处岔口。"],
          "sources": [{ "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[23, 52], [28, 53], [29, 56]], "smooth": false, "label": "豪武匠祠堂入口对面的睡眠治疗药草",
        "route": { "from": "西侧下坡", "to": "睡眠治疗药草",
          "steps": ["走祠堂所在的西侧岸道，在靠右的短枝尽头取箱。"],
          "sources": [{ "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[51, 54], [45, 56], [43, 59]], "smooth": false, "label": "西南隐路尽头的银币钱袋",
        "route": { "from": "西南岩壁岔路 C", "to": "放了银块的皮袋",
          "steps": ["从低路岔口继续向左下，走到凹处的红箱。"],
          "sources": [{ "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "minor", "pts": [[69, 58], [63, 58], [58, 61], [55, 63]], "smooth": false, "label": "低路西侧的风之精灵石",
        "route": { "from": "南侧长路内弯", "to": "风之精灵石（特大）",
          "steps": ["从城口存档点向南走低路，在下面内弯往左进入小凹地。"],
          "sources": [{ "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" }, { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }]
        }
      },
      { "kind": "main", "pts": [[84, 46], [90, 45], [92, 40], [92, 37]], "smooth": false, "label": "存档点到城桥南端",
        "route": { "from": "利维福德存档点 B", "to": "城桥南端",
          "steps": ["从存档点沿上方岸路略向右绕，到城桥。"],
          "sources": [{ "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" }]
        }
      },
      { "kind": "bridge", "pts": [[92, 37], [92, 32], [92, 26]], "smooth": false, "label": "过城桥进利维福德",
        "route": { "from": "城桥南端", "to": "利维福德出口",
          "steps": ["从城桥沿直线向北，抵达利维福德。"],
          "sources": [{ "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [15, 6], "to": "cliftlands/south_orewell_pass", "label": "往南欧亚威尔崖道", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [107, 58], "to": "refuge_ruins", "label": "贵族的藏身处遗迹", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [9, 59], "to": "shrine_warbringer", "label": "豪武匠的祠堂", "lp": "r", "dir": "西" },
      { "kind": "exit", "at": [92, 26], "to": "riverford", "label": "往利维福德", "lp": "l", "dir": "北" },
      { "kind": "landmark", "at": [25, 38], "label": "西侧河谷桥", "lp": "t" },
      { "kind": "chest", "at": [29, 56], "tr": [0], "lp": "r" },
      { "kind": "chest_red", "at": [43, 59], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [55, 63], "tr": [2], "lp": "r" },
      { "kind": "save", "at": [84, 46], "label": "存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 北利维福德川道、两座桥与三箱方位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0304.html" },
      { "label": "Sullla · 一代宝箱路线表", "url": "https://www.sullla.com/Octopath/Octopath_Traveler_COMBINED.pdf" }
    ],
    "reviewNote": "按攻略图核对两座桥、两座隐藏地点入口与三箱。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [29, 44], "roads": [2, 4], "note": "西边往祠堂，东边上主路找存档点。" },
      { "label": "B", "at": [84, 46], "roads": [2, 5, 9], "note": "右上过城桥，南下经隐路取箱或往贵族遗迹。" },
      { "label": "C", "at": [51, 54], "roads": [1, 5, 7], "note": "继续朝左是银币钱袋，往右顺低路可接遗迹。" }
    ]
  },
  "refuge_ruins": {
    "theme": "ruins",
    "size": [120, 80],
    "note": "入口在西南。上坡取葡萄后沿坡到存档点，桥前可向北绕取果酱，也能进瀑布下的紫箱凹处。在瀑布桥附近击败巨人后通过桥面。后半区有两条石榴岔路、橄榄与旁边的隐藏清醒之石，最北端平台为力之盾和兰达尔家装了破烂儿的小袋子。",
    "zones": [
      { "kind": "water", "poly": [[54, 47], [59, 47], [64, 46], [65, 51], [65, 56], [66, 59], [65, 61], [59, 61], [56, 56], [54, 53]] },
      { "kind": "room", "rect": [99, 8, 16, 18], "label": "兰达尔家的宝物库" }
    ],
    "paths": [
      { "kind": "main", "pts": [[11, 72], [16, 66], [22, 61], [28, 59], [38, 59], [43, 62], [50, 63]], "smooth": false, "label": "西南入口进遗迹到存档点",
        "route": { "from": "北利维福德川道入口", "to": "瀑布前存档点 A",
          "steps": ["从入口上斜坡后沿通道往东，到瀑布桥附近先存档。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }]
        }
      },
      { "kind": "minor", "pts": [[22, 61], [19, 57], [15, 57], [12, 61], [11, 63]], "smooth": false, "label": "入口第一支火把前的葡萄",
        "route": { "from": "入口上坡", "to": "HP恢复的葡萄（大）",
          "steps": ["在第一支火把前沿斜坡回折，去左侧的小平台取箱。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[29, 49], [30, 45], [35, 43], [41, 43], [44, 40]], "smooth": false, "label": "桥前西端的HP/SP恢复的果酱",
        "route": { "from": "瀑布前西岔", "to": "HP/SP恢复的果酱",
          "steps": ["从存档点先向北，在桥前小回路往左，折到尽头红箱。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[50, 63], [47, 58], [44, 53], [45, 49]], "smooth": false, "label": "存档处北上至瀑布前岔路",
        "route": { "from": "瀑布前存档点 A", "to": "瀑布前岔路 B",
          "steps": ["由存档点向上走到瀑布跟前，先分辨横路和向右下坡。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }]
        }
      },
      { "kind": "main", "pts": [[45, 49], [37, 49], [29, 49], [26, 51], [29, 54], [39, 54], [44, 53]], "smooth": false, "label": "瀑布前的西侧回路",
        "route": { "from": "瀑布前岔路 B", "to": "西侧回路",
          "steps": ["桥前向西绕过岩壁，西北角另分出一条通往果酱的支路。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }]
        }
      },
      { "kind": "hidden", "pts": [[45, 49], [50, 50], [52, 52], [53, 55]], "smooth": false, "label": "瀑布下的禁忌之剑",
        "route": { "from": "瀑布前岔路 B", "to": "禁忌之剑紫箱",
          "steps": ["存档后向上，到瀑布时右转，进瀑布下方开箱。"],
          "caution": "需要盗贼开锁，击败巨人之前即可取得。",
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[58, 63], [62, 62], [67, 60], [70, 58]], "smooth": false, "label": "巨人身后的瀑布桥",
        "route": { "from": "巨人", "to": "过桥岔路 C",
          "steps": ["击败巨人后向东走桥，桥边有魔法之杖红箱。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[70, 58], [67, 54], [67, 50], [71, 47]], "smooth": false, "label": "过桥后左岔沿坡上行",
        "route": { "from": "过桥岔路 C", "to": "瀑布后左侧岔路 D",
          "steps": ["过桥在第一个岔口走左侧，爬到靠瀑布的高处。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[71, 47], [75, 44], [81, 43], [85, 46], [86, 51]], "smooth": false, "label": "左岔下坡的BP恢复的石榴（大）",
        "route": { "from": "瀑布后左侧岔路 D", "to": "BP恢复的石榴（大）",
          "steps": ["到左岔的岩沿后下短坡，沿靠内侧的支路开箱。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[71, 47], [70, 44], [68, 43], [66, 43]], "smooth": false, "label": "左岔北端回向瀑布取特大石榴",
        "route": { "from": "瀑布后左侧岔路 D", "to": "BP恢复的石榴（特大）",
          "steps": ["沿左岔继续向北再往西，走到靠瀑布的短路末端。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[70, 58], [72, 64], [80, 66], [90, 66], [97, 63], [100, 57], [103, 53]], "smooth": false, "label": "过桥外侧的长回廊",
        "route": { "from": "过桥岔路 C", "to": "过桥后的第二支火把 E",
          "steps": ["过桥沿外缘往深处走，沿回廊转向东，再爬坡到第二支火把。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }]
        }
      },
      { "kind": "stairs", "pts": [[103, 53], [108, 50], [111, 52], [112, 57]], "smooth": false, "label": "第二支火把右下坡的复活的橄榄（大）",
        "route": { "from": "过桥后的第二支火把 E", "to": "复活的橄榄（大）",
          "steps": ["在第二支火把右转后再沿右侧斜坡下行，到尽头取箱。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[108, 50], [105, 55], [101, 58], [96, 56], [91, 53], [88, 55]], "smooth": false, "label": "橄榄侧路附近的清醒之石",
        "route": { "from": "橄榄坡上岔口", "to": "清醒之石",
          "steps": ["从橄榄宝箱返回坡边，贴左壁找暗道，沿洞道进侧室。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[103, 53], [99, 48], [97, 43], [94, 41], [88, 43], [81, 43]], "smooth": false, "label": "东侧回弯接回瀑布后左岔",
        "route": { "from": "过桥后的第二支火把 E", "to": "内环岔路",
          "steps": ["沿东侧洞道折回，可走内环到瀑布后左侧的两条宝箱支路。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }]
        }
      },
      { "kind": "main", "pts": [[50, 63], [54, 63], [58, 63]], "smooth": false, "label": "存档点到巨人",
        "route": { "from": "瀑布前存档点 A", "to": "巨人",
          "steps": ["先存档，然后沿东侧通道至巨人所在的桥口。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }]
        }
      },
      { "kind": "minor", "pts": [[105, 20], [101, 16], [102, 13]], "smooth": false, "label": "最深处的力之盾",
        "route": { "from": "兰达尔家宝物库", "to": "力之盾",
          "steps": ["在最北宝物平台取力之盾，和同处的装了破烂儿的小袋子箱可以一并搜寻。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[105, 20], [109, 16], [111, 13]], "smooth": false, "label": "最深处的兰达尔家装了破烂儿的小袋子",
        "route": { "from": "兰达尔家宝物库", "to": "兰达尔家的宝物",
          "steps": ["沿最终平台到并列红箱旁，图上用一个图点代表同处的多箱。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[94, 41], [98, 38], [102, 37], [105, 32], [105, 25], [105, 20]], "smooth": false, "label": "北侧长坡通最终宝物库",
        "route": { "from": "东侧内环", "to": "兰达尔家宝物库",
          "steps": ["从内环高处顺北侧通道上到最深的平台。"],
          "sources": [{ "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [11, 72], "to": "north_riverford_traverse", "label": "遗迹入口", "lp": "r" },
      { "kind": "chest", "at": [11, 63], "tr": [7], "lp": "t" },
      { "kind": "chest_red", "at": [44, 40], "tr": [6], "lp": "t" },
      { "kind": "stairs", "at": [45, 49], "label": "瀑布前坡道", "lp": "l" },
      { "kind": "save", "at": [50, 63], "label": "瀑布前存档点", "lp": "l" },
      { "kind": "chest_purple", "at": [53, 55], "tr": [0], "lp": "t", "note": "瀑布下，需盗贼。击败巨人之前就能拿" },
      { "kind": "landmark", "at": [61, 48], "label": "地下瀑布", "lp": "t" },
      { "kind": "chest", "at": [112, 57], "tr": [5], "lp": "l" },
      { "kind": "chest", "at": [86, 51], "tr": [4], "lp": "l" },
      { "kind": "chest", "at": [66, 43], "tr": [9], "lp": "t" },
      { "kind": "stairs", "at": [104, 34], "label": "宝物库前坡道", "lp": "l" },
      { "kind": "chest_red", "at": [88, 55], "tr": [3], "lp": "b" },
      { "kind": "chest_red", "at": [65, 61], "tr": [2], "lp": "b" },
      { "kind": "chest_red", "at": [102, 13], "tr": [1], "lp": "l" },
      { "kind": "boss", "at": [58, 63], "label": "巨人", "lp": "b" },
      { "kind": "chest_red", "at": [111, 13], "tr": [8], "label": "兰达尔家的宝物（装了破烂儿的小袋子）", "lp": "r", "note": "光亮的金币、绳头、生锈的杯子、破旧的靴子、布地图" }
    ],
    "sources": [
      { "label": "Hrs-Game · 贵族的藏身处遗迹、巨人与宝物库", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0315.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "入口、存档点、桥前瀑布与宝物库的相对位置按攻略图校对，暗径参照英文逐箱走法。水面以瀑布桥下和两岸示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [50, 63], "roads": [0, 3, 14], "note": "北侧可绕去果酱和紫箱，向东挑战巨人。" },
      { "label": "B", "at": [45, 49], "roads": [3, 4, 5], "note": "右侧瀑布下可先开紫箱，左侧可绕去果酱。" },
      { "label": "C", "at": [70, 58], "roads": [6, 7, 10], "note": "向左走两条石榴支路，另一侧接长回廊。" },
      { "label": "D", "at": [71, 47], "roads": [7, 8, 9], "note": "向西回瀑布取特大石榴，东侧岩沿下坡取大石榴。" },
      { "label": "E", "at": [103, 53], "roads": [10, 11, 13], "note": "右下坡是橄榄，前方回弯可转去宝物库。" }
    ]
  },
  "shrine_warbringer": {
    "theme": "shrine",
    "size": [116, 72],
    "note": "进东口先到入口存档点，沿下方洞道向左到第三与第四支火把之间，往下找SP全体恢复的李子。继续向西北爬坡，在第六至第八支火把处分出其余四箱。北端存档后前往温希德，获胜后调查祭坛。",
    "zones": [
      { "kind": "room", "rect": [8, 5, 22, 21], "label": "祭坛" }
    ],
    "paths": [
      { "kind": "main", "pts": [[108, 43], [97, 43], [92, 46], [92, 52], [82, 55], [70, 55], [59, 57], [55, 53]], "smooth": false, "label": "入口存档点到第三与第四火把",
        "route": { "from": "北利维福德川道入口", "to": "下方岔路 A",
          "steps": ["沿东口的短路到第一个存档点，再沿下方通道向西，找第三与第四支火把。"],
          "sources": [{ "label": "Hrs-Game · 豪武匠祠堂洞道、五箱和两个存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0305.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[14, 17], [14, 12], [14, 7]], "smooth": false, "label": "击败温希德后上祭坛",
        "route": { "from": "豪武匠温希德", "to": "武艺家祭坛",
          "steps": ["击败温希德后继续向北调查祭坛，获得武艺家副职业。"],
          "sources": [{ "label": "Hrs-Game · 豪武匠祠堂洞道、五箱和两个存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0305.html" }]
        }
      },
      { "kind": "hidden", "pts": [[55, 53], [55, 59], [52, 62]], "smooth": false, "label": "第三和第四支火把之间的SP全体恢复的李子",
        "route": { "from": "下方岔路 A", "to": "SP全体恢复的李子",
          "steps": ["从两支火把之间沿半遮挡的坡下去，在西侧尽头开红箱。"],
          "sources": [{ "label": "Hrs-Game · 豪武匠祠堂洞道、五箱和两个存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0305.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[51, 44], [45, 41], [42, 36], [42, 31]], "smooth": false, "label": "第六支火把左侧的睡眠治疗药草",
        "route": { "from": "第六支火把", "to": "睡眠治疗药草",
          "steps": ["沿第六支火把左侧的弯路走到底。"],
          "sources": [{ "label": "Hrs-Game · 豪武匠祠堂洞道、五箱和两个存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0305.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[55, 34], [62, 34], [65, 30], [73, 29], [78, 29]], "smooth": false, "label": "第七支火把右侧的HP/SP恢复的果酱",
        "route": { "from": "第七支火把 B", "to": "HP/SP恢复的果酱",
          "steps": ["到第七支火把向右，沿靠上的短路开红箱。"],
          "sources": [{ "label": "Hrs-Game · 豪武匠祠堂洞道、五箱和两个存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0305.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[55, 34], [52, 27], [54, 24], [60, 24], [65, 22]], "smooth": false, "label": "第七支火把左岔上坡找钱箱",
        "route": { "from": "第七支火把 B", "to": "30,000 叶紫箱",
          "steps": ["在第七支火把处走左侧路线，再登右手边的短坡。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 豪武匠祠堂洞道、五箱和两个存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0305.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[32, 28], [27, 27], [22, 24], [20, 24]], "smooth": false, "label": "第八支火把左壁的HP/SP/BP恢复的果酱",
        "route": { "from": "第八支火把坡顶 C", "to": "HP/SP/BP恢复的果酱",
          "steps": ["走到第八支火把旁坡顶，沿左侧岩壁找被遮住的窄道。"],
          "sources": [{ "label": "Hrs-Game · 豪武匠祠堂洞道、五箱和两个存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0305.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[55, 53], [53, 48], [51, 44], [53, 40], [55, 34]], "smooth": false, "label": "沿中间低路向北爬坡",
        "route": { "from": "下方岔路 A", "to": "第七支火把 B",
          "steps": ["从下方主道往北绕，经过第六支火把的左侧分支。"],
          "sources": [{ "label": "Hrs-Game · 豪武匠祠堂洞道、五箱和两个存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0305.html" }]
        }
      },
      { "kind": "stairs", "pts": [[55, 34], [50, 27], [45, 22], [41, 22], [37, 25], [32, 28]], "smooth": false, "label": "第七支火把绕向第八支火把",
        "route": { "from": "第七支火把 B", "to": "第八支火把坡顶 C",
          "steps": ["从第七支火把沿西北侧主路走，绕到第八支火把前。"],
          "sources": [{ "label": "Hrs-Game · 豪武匠祠堂洞道、五箱和两个存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0305.html" }]
        }
      },
      { "kind": "main", "pts": [[32, 28], [30, 33], [25, 35], [18, 34], [14, 31], [14, 24], [14, 17]], "smooth": false, "label": "西边存档点到温希德",
        "route": { "from": "第八支火把坡顶 C", "to": "豪武匠温希德",
          "steps": ["沿路线继续向西，经过第二个存档点后向北进入试炼地。"],
          "sources": [{ "label": "Hrs-Game · 豪武匠祠堂洞道、五箱和两个存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0305.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [108, 43], "to": "north_riverford_traverse", "label": "祠堂入口（窄缝）", "lp": "t" },
      { "kind": "chest_red", "at": [52, 62], "tr": [0], "lp": "b" },
      { "kind": "chest", "at": [42, 31], "tr": [1], "lp": "l" },
      { "kind": "chest_red", "at": [78, 29], "tr": [2], "lp": "r" },
      { "kind": "chest_purple", "at": [65, 22], "tr": [3], "lp": "t", "note": "需要盗贼开锁。" },
      { "kind": "chest_red", "at": [20, 24], "tr": [4], "lp": "t" },
      { "kind": "save", "at": [14, 24], "label": "温希德前存档点", "lp": "l" },
      { "kind": "boss", "at": [14, 17], "label": "豪武匠温希德", "lp": "r" },
      { "kind": "shrine", "at": [14, 7], "label": "武艺家祭坛", "lp": "r", "note": "击败温希德后获得隐藏职业「武艺家」" },
      { "kind": "save", "at": [97, 43], "label": "入口存档点", "lp": "t" },
      { "kind": "landmark", "at": [51, 44], "label": "第6支火把", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 豪武匠祠堂洞道、五箱和两个存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0305.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "箱位与通道按攻略图核对，路口以英文逐箱资料的火把顺序定位。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [55, 53], "roads": [0, 2, 7], "note": "往下取SP全体恢复的李子，也可向北走到下一组火把。" },
      { "label": "B", "at": [55, 34], "roads": [4, 5, 7, 8], "note": "右路取HP/SP恢复的果酱，左岔再登右坡取紫箱。" },
      { "label": "C", "at": [32, 28], "roads": [6, 8, 9], "note": "左壁有HP/SP/BP恢复的果酱；沿外侧主路找温希德。" }
    ]
  }
});
