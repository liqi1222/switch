OT2.addDetail("frostlands", {
  "flamesgrace": {
    "theme": "town",
    "size": [148, 79],
    "note": "西侧城口附近有道具店和旅店，酒馆与武器防具店靠近中街。向北上坡进大圣堂前，左岔是监狱，再由广场北端进圣堂。东侧城口通原初洞窟外的雪道。",
    "zones": [
      { "kind": "snow", "rect": [2, 12, 24, 10], "label": "秘密山丘" },
      { "kind": "building", "rect": [11, 45, 14, 9], "label": "道具店" },
      { "kind": "building", "rect": [29, 45, 13, 9], "label": "旅店" },
      { "kind": "building", "rect": [47, 43, 13, 9], "label": "酒馆" },
      { "kind": "building", "rect": [61, 55, 15, 7], "label": "武器防具店" },
      { "kind": "house", "rect": [78, 58, 10, 8] },
      { "kind": "plaza", "rect": [88, 30, 20, 13] },
      { "kind": "building", "rect": [72, 29, 12, 9], "label": "监狱" },
      { "kind": "building", "rect": [111, 10, 31, 28], "label": "大圣堂" },
      { "kind": "house", "rect": [43, 64, 12, 8] }
    ],
    "paths": [
      { "kind": "main", "pts": [[5, 57], [18, 57], [35, 57], [47, 55], [53, 57], [63, 56]], "smooth": false, "label": "西侧商店街",
        "route": { "from": "北弗雷姆葛雷斯雪道", "to": "城镇中街",
          "steps": ["由西口沿街向东，途经道具店、旅店和酒馆外。"],
          "sources": [{ "label": "Hrs-Game · 弗雷姆葛雷斯城镇街道、商店与居民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0600.html" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章城镇与大圣堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "main", "pts": [[63, 56], [76, 56], [83, 58], [91, 66], [98, 68]], "smooth": false, "label": "东侧出城街",
        "route": { "from": "城镇中街", "to": "通往原初洞窟的道路",
          "steps": ["中街经过武器防具店和商人一带，沿东侧出口出城。"],
          "sources": [{ "label": "Hrs-Game · 弗雷姆葛雷斯城镇街道、商店与居民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0600.html" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章城镇与大圣堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "stairs", "pts": [[63, 56], [70, 45], [81, 42], [94, 40], [94, 35]], "smooth": false, "label": "北上大圣堂前",
        "route": { "from": "城镇中街", "to": "大圣堂前广场",
          "steps": ["由城镇主街往北爬坡，进入大圣堂前。"],
          "sources": [{ "label": "Hrs-Game · 弗雷姆葛雷斯城镇街道、商店与居民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0600.html" }, { "label": "Hrs-Game · 大圣堂前、监狱与堂内宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0601.html" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章城镇与大圣堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "minor", "pts": [[94, 35], [87, 34], [79, 34]], "smooth": false, "label": "广场左侧监狱",
        "route": { "from": "大圣堂前", "to": "监狱",
          "steps": ["进广场后向左绕行到监狱门。"],
          "caution": "支线需要从酒馆醉兵处取得钥匙，或转交目击者情报。",
          "sources": [{ "label": "Hrs-Game · 弗雷姆葛雷斯城镇街道、商店与居民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0600.html" }, { "label": "Hrs-Game · 大圣堂前、监狱与堂内宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0601.html" }]
        }
      },
      { "kind": "minor", "pts": [[94, 35], [105, 36]], "smooth": false, "label": "广场东侧居民处",
        "route": { "from": "大圣堂前", "to": "广场隐藏物",
          "steps": ["沿广场东侧找居民与骑士打听或探查；获得消息后检查闪光点。"],
          "sources": [{ "label": "Hrs-Game · 大圣堂前、监狱与堂内宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0601.html" }]
        }
      },
      { "kind": "stairs", "pts": [[94, 35], [94, 26], [104, 24], [113, 30], [117, 31]], "smooth": false, "label": "大圣堂前到堂内",
        "route": { "from": "大圣堂前广场", "to": "大圣堂入口内",
          "steps": ["沿大圣堂前北端的门进入圣堂，走向中央礼拜区。"],
          "sources": [{ "label": "Hrs-Game · 大圣堂前、监狱与堂内宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0601.html" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章城镇与大圣堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "minor", "pts": [[117, 31], [126, 28], [131, 25], [135, 20]], "smooth": false, "label": "圣火围门内右方",
        "route": { "from": "大圣堂内", "to": "HP恢复的葡萄",
          "steps": ["进入大圣堂深处，沿神官右手和大柱之间的墙边行进。"],
          "sources": [{ "label": "Hrs-Game · 大圣堂前、监狱与堂内宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0601.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[126, 28], [126, 23], [124, 17]], "smooth": false, "label": "圣火围门内左方",
        "route": { "from": "堂内中央礼拜区", "to": "恐怖治疗药草",
          "steps": ["从圣火围门进去靠左，搜索墙边。"],
          "sources": [{ "label": "Hrs-Game · 大圣堂前、监狱与堂内宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0601.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[35, 57], [30, 43], [22, 34], [16, 20]], "smooth": false, "label": "旧街上坡到秘密山丘",
        "route": { "from": "西侧街口", "to": "秘密山丘",
          "steps": ["从城镇西侧上坡，沿较高的窄路到俯瞰圣堂的位置。"],
          "sources": [{ "label": "Hrs-Game · 弗雷姆葛雷斯城镇街道、商店与居民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0600.html" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章城镇与大圣堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "minor", "pts": [[47, 55], [46, 63], [49, 70]], "smooth": false, "label": "西侧民居小巷",
        "route": { "from": "城镇西侧", "to": "城镇街区隐藏物",
          "steps": ["向镇民和骑士打听或探查后，回街巷查看出现的闪光点。"],
          "sources": [{ "label": "Hrs-Game · 弗雷姆葛雷斯城镇街道、商店与居民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0600.html" }]
        }
      },
      { "kind": "minor", "pts": [[83, 58], [85, 64]], "smooth": false, "label": "东侧民居门口",
        "route": { "from": "东侧大街", "to": "怕冷的住民",
          "steps": ["沿东侧大街转向独屋，找怕冷的住民交付保暖衣物。"],
          "sources": [{ "label": "Hrs-Game · 弗雷姆葛雷斯城镇街道、商店与居民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0600.html" }]
        }
      },
      { "kind": "minor", "pts": [[117, 31], [120, 31]], "smooth": false, "label": "大圣堂内侧室",
        "route": { "from": "大圣堂入口内", "to": "SP恢复的李子",
          "steps": ["进堂后往侧室一侧检查木箱。"],
          "sources": [{ "label": "Hrs-Game · 大圣堂前、监狱与堂内宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0601.html" }]
        }
      },
      { "kind": "minor", "pts": [[126, 28], [132, 32]], "smooth": false, "label": "大圣堂内隐藏物",
        "route": { "from": "中央礼拜区", "to": "神官和其他人物的隐藏物",
          "steps": ["向少年、两名神官和母亲打听后，在堂内核对各闪光点。"],
          "sources": [{ "label": "Hrs-Game · 大圣堂前、监狱与堂内宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0601.html" }]
        }
      },
      { "kind": "minor", "pts": [[63, 56], [66, 58]], "smooth": false, "label": "武器防具店门口",
        "route": { "from": "城镇中街", "to": "武器防具店",
          "steps": ["由酒馆出来后找下方的武器防具店。"],
          "sources": [{ "label": "Hrs-Game · 弗雷姆葛雷斯城镇街道、商店与居民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0600.html" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章城镇与大圣堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "minor", "pts": [[18, 57], [18, 54]], "smooth": false, "label": "道具店门口",
        "route": { "from": "西侧商店街", "to": "道具店",
          "steps": ["从西口入内，沿街查看前几间店面。"],
          "sources": [{ "label": "Hrs-Game · 弗雷姆葛雷斯城镇街道、商店与居民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0600.html" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章城镇与大圣堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "minor", "pts": [[35, 57], [35, 54]], "smooth": false, "label": "旅店门口",
        "route": { "from": "西侧商店街", "to": "旅店",
          "steps": ["旅店在西侧道具店一带，沿其门口进屋。"],
          "sources": [{ "label": "Hrs-Game · 弗雷姆葛雷斯城镇街道、商店与居民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0600.html" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章城镇与大圣堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [5, 57], "to": "n_flamesgrace_wilds", "label": "西口（往北弗雷姆葛雷斯雪道）", "dir": "西", "lp": "r" },
      { "kind": "exit", "at": [98, 68], "to": "path_to_cave_of_origin", "label": "东口（往原初洞窟）", "dir": "东", "lp": "l" },
      { "kind": "landmark", "at": [16, 20], "label": "秘密山丘（俯瞰大圣堂）", "lp": "r" },
      { "kind": "item", "at": [18, 54], "label": "道具店", "lp": "b" },
      { "kind": "tavern", "at": [56, 55], "label": "酒馆", "npc": [4, 5], "note": "醉醺醺的士兵（监狱的钥匙）与会召唤风的酒馆客人都在店内；支线学者也在这里。", "lp": "t" },
      { "kind": "npc", "at": [47, 55], "label": "嘟嘟囔囔的老人", "npc": [1], "note": "酒馆外左侧，挑战可得历战之盾，也是冰之巨人情报源。", "lp": "b" },
      { "kind": "npc", "at": [54, 59], "label": "迈尔斯", "npc": [0], "note": "第1章后出现的圣火骑士，位置为示意。", "lp": "b" },
      { "kind": "npc", "at": [75, 53], "label": "卫兵（民居内）", "npc": [3], "note": "需先挑战/唆使击败民居前的町人才能进入；位置为示意。", "lp": "t" },
      { "kind": "weapon", "at": [66, 58], "label": "武器防具店", "note": "店前有支线「被冤枉的囚犯」的目击的女子。", "lp": "b" },
      { "kind": "inn", "at": [35, 54], "label": "旅店", "lp": "b" },
      { "kind": "npc", "at": [76, 56], "label": "商人", "npc": [2], "lp": "t" },
      { "kind": "house", "at": [85, 64], "label": "怕冷的住民", "note": "克里夫兰多支线「纺织工房的转机」可在此完成。", "lp": "r" },
      { "kind": "hidden", "at": [49, 70], "tr": [3], "label": "城镇街区隐藏物", "note": "剧毒的种子、SP恢复的李子（大）、混乱治疗药草、暗之精灵石：向镇民与圣火骑士打听/探查后出现，分散在城区，位置为示意。", "lp": "b" },
      { "kind": "gate", "at": [79, 34], "label": "监狱（被冤枉的囚犯）", "lp": "t" },
      { "kind": "hidden", "at": [105, 36], "tr": [4], "label": "大圣堂前隐藏物", "note": "冰之精灵石、体力耳环：向大圣堂前的镇民、圣火骑士打听/探查得知位置。", "lp": "r" },
      { "kind": "npc", "at": [117, 31], "label": "神官（轻松引导）", "npc": [6], "lp": "l" },
      { "kind": "chest", "at": [135, 20], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [124, 17], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [120, 31], "tr": [2], "lp": "b" },
      { "kind": "hidden", "at": [132, 32], "tr": [5], "label": "大圣堂内隐藏物", "note": "增强物攻的坚果、复活的橄榄、重刃、装有铜币的皮袋：向少年、两名神官、母亲打听/探查得知位置。", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 弗雷姆葛雷斯城镇街道、商店与居民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0600.html" },
      { "label": "Hrs-Game · 大圣堂前、监狱与堂内宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0601.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 欧菲莉亚第1章城镇与大圣堂实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }
    ],
    "reviewNote": "城镇街区和独立的大圣堂地图并排缩绘。隐藏物原存档把多件道具聚合，图点用于指示所属区域。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [63, 56], "roads": [0, 1, 2, 13], "note": "中街。北路上大圣堂前，东路出城。" },
      { "label": "B", "at": [94, 35], "roads": [2, 3, 4, 5], "note": "大圣堂前。西侧监狱，向北进堂。" },
      { "label": "C", "at": [126, 28], "roads": [6, 7, 12], "note": "进堂后经中央礼拜区分往两侧箱位。" }
    ]
  },
  "path_to_cave_of_origin": {
    "theme": "snow",
    "size": [108, 66],
    "note": "从弗雷姆葛雷斯东侧进雪道，沿坡绕到洞前存档点和两位圣火骑士。路中段靠东的回弯里藏着叶币红箱。",
    "zones": [
      { "kind": "snow", "rect": [12, 42, 25, 16] },
      { "kind": "rock", "rect": [74, 7, 19, 7] },
      { "kind": "room", "rect": [24, 4, 21, 11], "label": "原初洞窟口" },
      { "kind": "cliff", "rect": [43, 48, 31, 11] }
    ],
    "paths": [
      { "kind": "main", "pts": [[6, 36], [15, 36], [18, 46], [30, 48], [43, 47], [58, 49], [65, 46], [69, 40], [64, 34], [65, 29], [77, 29], [84, 24], [84, 16], [73, 11], [61, 10], [49, 14], [42, 20], [37, 13]], "smooth": false, "label": "雪道上行主路",
        "route": { "from": "弗雷姆葛雷斯接入口", "to": "原初洞窟",
          "steps": ["沿山脚向东走，顺着弯路登坡再折向洞口。", "从洞前存档点走过圣火骑士进入洞窟。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟外雪路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "minor", "pts": [[84, 24], [95, 28], [98, 34]], "smooth": false, "label": "东侧折返小岔",
        "route": { "from": "主路最东侧回弯", "to": "600叶",
          "steps": ["上坡走到地图东侧回弯，从短岔折回到红箱。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟外雪路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "minor", "pts": [[18, 46], [21, 53], [34, 58]], "smooth": false, "label": "城门附近的低处凹位",
        "route": { "from": "城侧入口附近", "to": "HP恢复的葡萄",
          "steps": ["城侧入口后沿主路走少许，从下坡支岔走到低处凹位。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟外雪路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 20], [31, 23], [23, 22], [17, 18]], "smooth": false, "label": "洞口左侧短路",
        "route": { "from": "圣火骑士前", "to": "混乱治疗药草",
          "steps": ["在洞口护卫前向左走，到短路尽头。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟外雪路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 36], "to": "flamesgrace", "label": "往弗雷姆葛雷斯", "dir": "西", "lp": "r" },
      { "kind": "exit", "at": [37, 13], "to": "cave_of_origin", "label": "原初洞窟入口", "dir": "北", "lp": "r" },
      { "kind": "chest", "at": [34, 58], "tr": [0], "lp": "r" },
      { "kind": "chest_red", "at": [98, 34], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [17, 18], "tr": [2], "lp": "r" },
      { "kind": "npc", "at": [42, 20], "label": "圣火骑士（入口左侧）", "npc": [0], "note": "可引导作剑系助战，对付弱剑的圣火守护者。", "lp": "t" },
      { "kind": "danger", "at": [65, 46], "label": "冰蜥蜴人/雪狐出没", "lp": "b" },
      { "kind": "save", "at": [49, 14], "label": "洞口前存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 原初洞窟外雪路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }
    ],
    "reviewNote": "洞外路线与各箱所在的凹位经攻略交叉核对。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [84, 24], "roads": [0, 1], "note": "主路折回西北往洞口。向东走短岔是红箱。" }
    ]
  },
  "cave_of_origin": {
    "theme": "cave",
    "size": [120, 69],
    "note": "洞口下方的短岔与第一段楼梯前的支道各有一只木箱。第一段楼梯旁另有被镜头挡住的坡路，第二段短梯顶有岩缝。沿主路继续折回北侧，经商人与存档点就到圣火守护者。",
    "zones": [
      { "kind": "room", "rect": [4, 49, 22, 17], "label": "洞口" },
      { "kind": "room", "rect": [25, 3, 24, 12], "label": "最初之火" },
      { "kind": "ice", "rect": [54, 51, 17, 9] },
      { "kind": "rock", "rect": [82, 10, 13, 9] },
      { "kind": "pit", "rect": [73, 40, 19, 9] }
    ],
    "paths": [
      { "kind": "main", "pts": [[9, 60], [13, 53], [20, 46], [30, 45], [43, 44], [52, 48]], "smooth": false, "label": "洞口外缘步道",
        "route": { "from": "西南洞口", "to": "第一段楼梯脚",
          "steps": ["从入口沿主路进入，经过第一个分岔和下方箱位，来到第一段楼梯。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟楼梯、祭坛与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "stairs", "pts": [[52, 48], [58, 46], [65, 42]], "smooth": false, "label": "第一段楼梯",
        "route": { "from": "第一段梯脚", "to": "第一段楼梯顶",
          "steps": ["上第一段楼梯。梯旁另一条坡路从主路边缘转入。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟楼梯、祭坛与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "main", "pts": [[65, 42], [77, 37], [93, 37], [96, 29], [94, 23]], "smooth": false, "label": "第一梯顶到短梯脚",
        "route": { "from": "第一段楼梯顶", "to": "第二段短梯下",
          "steps": ["走过上层横路，绕东侧冰壁去第二段短楼梯。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟楼梯、祭坛与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[94, 23], [86, 19]], "smooth": false, "label": "第二段短楼梯",
        "route": { "from": "短梯脚", "to": "短梯顶",
          "steps": ["走短楼梯上行，顶部右边岩缝连到发饰箱。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟楼梯、祭坛与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[86, 19], [76, 18], [60, 18], [51, 20], [48, 27], [40, 28], [36, 22], [40, 22], [34, 15], [35, 9]], "smooth": false, "label": "通往祭坛和存档点",
        "route": { "from": "第二段梯顶", "to": "最初之火与圣火守护者",
          "steps": ["顺主路向西绕到Boss前存档点及商人，准备好再进北侧祭坛。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟楼梯、祭坛与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "minor", "pts": [[20, 46], [24, 55], [34, 59]], "smooth": false, "label": "入口第一处分岔",
        "route": { "from": "入口第一岔", "to": "HP恢复的葡萄",
          "steps": ["刚进洞走第一条岔路，沿着入口一带的短路去葡萄箱。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟楼梯、祭坛与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "minor", "pts": [[52, 48], [68, 56], [83, 55], [100, 60]], "smooth": false, "label": "第一段楼梯南侧支道",
        "route": { "from": "第一段楼梯脚", "to": "SP恢复的李子",
          "steps": ["到第一段楼梯脚，先沿南侧短路走到底取木箱。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟楼梯、祭坛与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "hidden", "pts": [[93, 37], [102, 42], [111, 37]], "smooth": false, "label": "岩壁遮住的斜坡",
        "route": { "from": "第一段楼梯右侧", "to": "暗之精灵石",
          "steps": ["第一段楼梯右侧沿主路北缘贴走，找到画面被岩壁挡住的坡道。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟楼梯、祭坛与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "stairs", "pts": [[86, 19], [83, 13]], "smooth": false, "label": "短梯顶右边岩缝",
        "route": { "from": "第二段短梯顶", "to": "银发饰",
          "steps": ["爬上第二段较短的楼梯，沿顶端右边岩缝上的坡到红箱。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟楼梯、祭坛与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 27], [37, 36]], "smooth": false, "label": "存档点前的下行短路",
        "route": { "from": "Boss前存档点之前", "to": "HP/SP恢复的果酱",
          "steps": ["在抵达存档点之前往下走短路，走到尽头开红箱。"],
          "sources": [{ "label": "Hrs-Game · 原初洞窟楼梯、祭坛与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [9, 60], "to": "path_to_cave_of_origin", "label": "洞口", "dir": "西南", "lp": "r" },
      { "kind": "chest", "at": [34, 59], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [100, 60], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [111, 37], "tr": [2], "lp": "l" },
      { "kind": "chest_red", "at": [83, 13], "tr": [3], "lp": "r", "note": "第二段短楼梯顶部，从右手边岩缝的坡道上去。" },
      { "kind": "chest_red", "at": [37, 36], "tr": [4], "lp": "t", "note": "到Boss前存档点之前，走向下的短岔。" },
      { "kind": "landmark", "at": [58, 46], "label": "第一段台阶", "lp": "b" },
      { "kind": "landmark", "at": [90, 21], "label": "第二段台阶", "lp": "t" },
      { "kind": "save", "at": [40, 22], "label": "存档点", "lp": "t" },
      { "kind": "peddler", "at": [36, 22], "label": "流动商人", "lp": "l" },
      { "kind": "boss", "at": [35, 9], "label": "圣火守护者", "note": "6盾，半血后召唤会自爆的黑鬼火。", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 原初洞窟楼梯、祭坛与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0602.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 欧菲莉亚第1章原初洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-ophilias.html" }
    ],
    "reviewNote": "按洞内两段楼梯及坡路与主路的关系绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [52, 48], "roads": [0, 1, 6], "note": "第一段楼梯脚。南侧短道有SP恢复的李子。" },
      { "label": "B", "at": [86, 19], "roads": [3, 4, 8], "note": "第二段短梯顶。沿岩缝取银发饰，沿主路去祭坛。" }
    ]
  },
  "n_flamesgrace_wilds": {
    "theme": "snow",
    "size": [116, 62],
    "note": "西段接西弗雷姆葛雷斯雪道，城侧在右边坡下，进芙拉特兰多的出口位于东北。存档点西侧分出取SP恢复的李子的短道。",
    "zones": [
      { "kind": "cliff", "rect": [2, 29, 13, 18] },
      { "kind": "snow", "rect": [70, 20, 25, 27] },
      { "kind": "rock", "rect": [79, 4, 15, 5] }
    ],
    "paths": [
      { "kind": "main", "pts": [[7, 4], [21, 5], [31, 9], [26, 20], [18, 24], [24, 34], [37, 37], [49, 34], [58, 36], [64, 31], [72, 17], [81, 12], [94, 10], [106, 12], [112, 12]], "smooth": false, "label": "西口到东北高路",
        "route": { "from": "西弗雷姆葛雷斯雪道", "to": "北阿特拉斯达姆平原",
          "steps": ["从西口沿路绕到中段存档点。", "从存档点向东北上行，沿高路到平原出口。"],
          "sources": [{ "label": "Hrs-Game · 北弗雷姆葛雷斯雪道、分岔与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" }]
        }
      },
      { "kind": "stairs", "pts": [[58, 36], [75, 37], [85, 41], [92, 49], [105, 48], [112, 43]], "smooth": false, "label": "城侧回弯坡道",
        "route": { "from": "中段存档点东岔", "to": "弗雷姆葛雷斯",
          "steps": ["在存档点东侧转往较低的东南回弯路，顺坡下到城口。"],
          "sources": [{ "label": "Hrs-Game · 北弗雷姆葛雷斯雪道、分岔与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[75, 37], [59, 42], [61, 50], [67, 54]], "smooth": false, "label": "城外末段台阶下",
        "route": { "from": "弗雷姆葛雷斯城侧路", "to": "沉默治疗药草",
          "steps": ["从城侧逆到离城最后一段台阶，在台阶下沿小坡走到箱旁。"],
          "sources": [{ "label": "Hrs-Game · 北弗雷姆葛雷斯雪道、分岔与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[37, 37], [29, 42], [22, 50]], "smooth": false, "label": "存档点以西南岔",
        "route": { "from": "存档点西面", "to": "SP恢复的李子",
          "steps": ["从存档点往西，遇南北分岔走偏南的短道开箱。"],
          "sources": [{ "label": "Hrs-Game · 北弗雷姆葛雷斯雪道、分岔与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[72, 17], [74, 22], [77, 24]], "smooth": false, "label": "城北高处凹位",
        "route": { "from": "东北高路弯内", "to": "复活的橄榄",
          "steps": ["从城侧过存档点往北，在弯路包围的雪地凹位取箱。"],
          "sources": [{ "label": "Hrs-Game · 北弗雷姆葛雷斯雪道、分岔与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [7, 4], "to": "w_flamesgrace_wilds", "label": "往西弗雷姆葛雷斯雪道", "dir": "西", "lp": "r" },
      { "kind": "exit", "at": [112, 12], "to": "flatlands/north_atlasdam_flats", "label": "往北阿特拉斯达姆平原", "dir": "东北", "lp": "l" },
      { "kind": "exit", "at": [112, 43], "to": "flamesgrace", "label": "往弗雷姆葛雷斯", "dir": "东南", "lp": "l" },
      { "kind": "chest", "at": [67, 54], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [22, 50], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [77, 24], "tr": [2], "lp": "r" },
      { "kind": "npc", "at": [58, 36], "label": "旅行青年 克里斯", "npc": [0], "note": "仅欧菲莉亚开局时出现，给他一个HP恢复的葡萄即可。", "lp": "b" },
      { "kind": "save", "at": [49, 34], "label": "雪道存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 北弗雷姆葛雷斯雪道、分岔与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "出入口位置与三条短岔根据资料图示绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [58, 36], "roads": [0, 1], "note": "存档点东侧，分往平原高路与城侧坡道。" }
    ]
  },
  "w_flamesgrace_wilds": {
    "theme": "snow",
    "size": [110, 67],
    "note": "进入西侧雪道后由南段绕过存档点，继续沿东侧回弯上行才接到北弗雷姆葛雷斯雪道。冰之洞窟在南段存档点右侧，洞外凹位有增强会心的坚果。",
    "zones": [
      { "kind": "snow", "rect": [18, 46, 28, 19] },
      { "kind": "cliff", "rect": [29, 24, 26, 6] },
      { "kind": "rock", "rect": [74, 29, 19, 11] },
      { "kind": "room", "rect": [62, 47, 13, 10], "label": "冰洞口" }
    ],
    "paths": [
      { "kind": "main", "pts": [[6, 58], [22, 54], [36, 55], [53, 51], [62, 52], [72, 58], [85, 60], [88, 51], [82, 46], [71, 44], [58, 40], [53, 34], [40, 34], [26, 31], [26, 23], [51, 19], [77, 16], [98, 15], [104, 8]], "smooth": false, "label": "南段雪路绕上北端",
        "route": { "from": "北希·沃尔基林道", "to": "北弗雷姆葛雷斯雪道",
          "steps": ["由西南入口走下段，经过冰之洞窟附近的存档点。", "绕回东侧再沿北段走到西弗雷姆葛雷斯雪道的另一端。"],
          "sources": [{ "label": "Hrs-Game · 西弗雷姆葛雷斯雪道与冰之洞窟入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" }]
        }
      },
      { "kind": "minor", "pts": [[62, 52], [68, 53]], "smooth": false, "label": "南侧存档点右边的冰洞",
        "route": { "from": "南侧存档点右方", "to": "冰之洞窟",
          "steps": ["经过南部存档点，向右到岩壁和积雪遮住的洞口。"],
          "caution": "危险度25。",
          "sources": [{ "label": "Hrs-Game · 西弗雷姆葛雷斯雪道与冰之洞窟入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" }, { "label": "ArrPeeGeeZ · 冰之洞窟所在地图与约顿", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_10.html" }]
        }
      },
      { "kind": "minor", "pts": [[36, 55], [29, 47], [14, 43]], "smooth": false, "label": "西南入口向北的回弯",
        "route": { "from": "西南入口后的雪路", "to": "800叶",
          "steps": ["从北希·沃尔基林道的入口穿过第一个弯，沿偏北的短路折回西侧开红箱。"],
          "sources": [{ "label": "Hrs-Game · 西弗雷姆葛雷斯雪道与冰之洞窟入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[85, 60], [87, 57]], "smooth": false, "label": "冰之洞窟口以东低洼地",
        "route": { "from": "冰之洞窟口以东", "to": "增强会心的坚果",
          "steps": ["过了冰洞口再向东，沿主路下侧的雪地凹位走到箱旁。"],
          "sources": [{ "label": "Hrs-Game · 西弗雷姆葛雷斯雪道与冰之洞窟入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[51, 19], [40, 13], [25, 10]], "smooth": false, "label": "北段往西的外伸雪地",
        "route": { "from": "北侧高路", "to": "HP恢复的葡萄",
          "steps": ["沿北段高路往西，走到靠近西端出口相对一侧的雪地外伸处。"],
          "sources": [{ "label": "Hrs-Game · 西弗雷姆葛雷斯雪道与冰之洞窟入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[82, 46], [88, 43], [92, 39]], "smooth": false, "label": "冰洞上方右侧雪地",
        "route": { "from": "冰洞略上方的回弯", "to": "暗之精灵石",
          "steps": ["到冰洞口上方的回弯，顺右边短路走进小空地。"],
          "sources": [{ "label": "Hrs-Game · 西弗雷姆葛雷斯雪道与冰之洞窟入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 58], "to": "woodlands/north_swarkii_trail", "label": "往北希·沃尔基林道", "dir": "西南", "lp": "r" },
      { "kind": "exit", "at": [104, 8], "to": "n_flamesgrace_wilds", "label": "往北弗雷姆葛雷斯雪道", "dir": "东北", "lp": "l" },
      { "kind": "exit", "at": [68, 53], "to": "hoarfrost_grotto", "label": "冰之洞窟入口", "dir": "南", "lp": "l" },
      { "kind": "danger", "at": [63, 55], "label": "危险度25，前期勿入", "lp": "b" },
      { "kind": "chest_red", "at": [14, 43], "tr": [1], "lp": "r", "note": "800叶：北希·沃尔基森道入口附近（位置为示意）。" },
      { "kind": "chest_red", "at": [87, 57], "tr": [0], "lp": "t", "note": "增强会心的坚果：冰之洞窟入口东侧下方的小空地（位置为示意）。" },
      { "kind": "chest", "at": [25, 10], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [92, 39], "tr": [3], "lp": "l" },
      { "kind": "save", "at": [53, 51], "label": "南侧存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 西弗雷姆葛雷斯雪道与冰之洞窟入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0603.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 冰之洞窟所在地图与约顿", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_10.html" }
    ],
    "reviewNote": "雪道南北分段、冰洞入口和宝箱支岔按来源图示调整。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [62, 52], "roads": [0, 1], "note": "南侧存档点右侧是冰洞口，沿主路继续可去增强会心的坚果所在的低处，再绕上北端。" }
    ]
  }
});

OT2.addDetail("frostlands", {
  "hoarfrost_grotto": {
    "theme": "cave",
    "size": [120, 70],
    "note": "从西南洞口沿外圈到首个存档点。低处支洞经过桥下，桥面接外圈上路；两个高度只能从坡道切换。右侧主路通往第二个存档点和约顿所在的洞室。",
    "zones": [
      { "kind": "room", "rect": [3, 48, 23, 18], "label": "洞口" },
      { "kind": "room", "rect": [92, 4, 18, 13], "label": "约顿洞室" },
      { "kind": "ice", "rect": [42, 44, 15, 8] },
      { "kind": "rock", "rect": [3, 9, 12, 15] },
      { "kind": "rock", "rect": [79, 10, 12, 8] }
    ],
    "paths": [
      { "kind": "main", "pts": [[9, 65], [13, 56], [22, 43], [25, 42]], "smooth": false, "label": "洞口到桥头",
        "route": { "from": "西南洞口", "to": "桥西头",
          "steps": ["沿洞口坡道上行，到横架在低道上方的桥头。"],
          "sources": [{ "label": "Hrs-Game · 冰之洞窟路线、存档点与六个宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0613.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[74, 23], [85, 23], [97, 28], [103, 25], [101, 16], [101, 9]], "smooth": false, "label": "外圈右侧上坡",
        "route": { "from": "第一存档点", "to": "约顿洞室",
          "steps": ["沿外圈继续向右，到第二存档点后再往北进洞。"],
          "caution": "需取得支线情报才会遇到约顿。",
          "sources": [{ "label": "Hrs-Game · 冰之洞窟路线、存档点与六个宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0613.html" }, { "label": "ArrPeeGeeZ · 雪原支线与约顿", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_10.html" }]
        }
      },
      { "kind": "minor", "pts": [[74, 23], [73, 34], [70, 43]], "smooth": false, "label": "存档点东南短路",
        "route": { "from": "第一存档点", "to": "HP恢复的葡萄（大）",
          "steps": ["从首个存档点走东南短路，箱附近仍能看见存档点。"],
          "sources": [{ "label": "Hrs-Game · 冰之洞窟路线、存档点与六个宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0613.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[76, 48], [84, 43], [90, 40], [95, 44]], "smooth": false, "label": "岩缝里的叶币箱",
        "route": { "from": "下层东段", "to": "10000叶",
          "steps": ["沿复活的橄榄箱以北的岩壁贴右走，穿进岩缝开红箱。"],
          "sources": [{ "label": "Hrs-Game · 冰之洞窟路线、存档点与六个宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0613.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[101, 16], [106, 31], [113, 47], [110, 56]], "smooth": false, "label": "约顿房南坡",
        "route": { "from": "约顿房前", "to": "SP恢复的李子（大）",
          "steps": ["到约顿洞室南面，沿坡往南走到短路尽头。"],
          "sources": [{ "label": "Hrs-Game · 冰之洞窟路线、存档点与六个宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0613.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[48, 21], [48, 14]], "smooth": false, "label": "外圈上缘坡口",
        "route": { "from": "外圈北段", "to": "灵魂手斧",
          "steps": ["从外圈上缘的小坡抄入短岔，在尽头用泰里翁开紫箱。"],
          "sources": [{ "label": "Hrs-Game · 冰之洞窟路线、存档点与六个宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0613.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[74, 23], [64, 33], [53, 41], [44, 53], [34, 54], [32, 41], [32, 28], [27, 21], [20, 16]], "smooth": false, "label": "下坡穿桥下",
        "route": { "from": "第一存档点", "to": "增强速度的坚果",
          "steps": ["从首个存档点走南侧下坡。", "穿过桥下与遮挡区，再沿左侧弯路到红箱。"],
          "caution": "桥下无法直接登桥。",
          "sources": [{ "label": "Hrs-Game · 冰之洞窟路线、存档点与六个宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0613.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[53, 41], [58, 53], [69, 56], [76, 48], [85, 50], [95, 54]], "smooth": false, "label": "下层右侧折返坡",
        "route": { "from": "桥下路东岔", "to": "复活的橄榄（大）",
          "steps": ["从首个存档点南侧下行后转右，上坡后再往右，到沿边凹处取箱。"],
          "sources": [{ "label": "Hrs-Game · 冰之洞窟路线、存档点与六个宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0613.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[25, 42], [40, 41]], "smooth": false, "label": "入口外圈的桥",
        "route": { "from": "桥西头", "to": "桥东头",
          "steps": ["从入口侧步行过桥；桥下连接存档点南侧低道。"],
          "sources": [{ "label": "Hrs-Game · 冰之洞窟路线、存档点与六个宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0613.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[40, 41], [44, 40], [50, 30], [48, 21], [59, 16], [68, 18], [74, 23]], "smooth": false, "label": "桥后弯路",
        "route": { "from": "桥东头", "to": "第一存档点",
          "steps": ["过桥后绕过北侧岩壁，到首个存档点。"],
          "sources": [{ "label": "Hrs-Game · 冰之洞窟路线、存档点与六个宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0613.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [9, 65], "to": "w_flamesgrace_wilds", "label": "洞口（往西弗雷姆葛雷斯雪道）", "dir": "西南", "lp": "r" },
      { "kind": "save", "at": [74, 23], "label": "第一个存档点", "lp": "t" },
      { "kind": "chest", "at": [70, 43], "tr": [3], "lp": "r" },
      { "kind": "chest_red", "at": [95, 44], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [110, 56], "tr": [5], "lp": "l" },
      { "kind": "chest_purple", "at": [48, 14], "tr": [0], "note": "从主路上缘走短坡，需泰里翁开锁。", "lp": "t" },
      { "kind": "chest_red", "at": [20, 16], "tr": [2], "lp": "l" },
      { "kind": "chest", "at": [95, 54], "tr": [4], "lp": "l" },
      { "kind": "boss", "at": [101, 9], "label": "冰之巨人约顿", "note": "需先接支线「沉睡在冻土中的巨人」并打听情报才会出现，建议Lv40以上。", "lp": "l" },
      { "kind": "danger", "at": [57, 53], "label": "冰系守护者/元素", "lp": "b" },
      { "kind": "save", "at": [103, 25], "label": "约顿前存档点", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 冰之洞窟路线、存档点与六个宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0613.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 雪原支线与约顿", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_10.html" }
    ],
    "reviewNote": "桥下通行按宝箱攻略绘制；桥面和坡口的弯折采用示意摆放。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [74, 23], "roads": [1, 2, 6, 9], "note": "第一存档点。往右到约顿前存档，走南坡取下层箱。" },
      { "label": "B", "at": [53, 41], "roads": [6, 7], "note": "通往桥下及下层复活的橄榄箱的分岔。" },
      { "label": "C", "at": [76, 48], "roads": [3, 7], "note": "从岩壁贴右，进隐藏路拿10000叶。" }
    ],
    "crossings": [
      { "at": [32, 42], "over": 8, "under": 6, "note": "桥面连接入口与外圈，桥下短路接增强速度的坚果红箱。", "labelAt": [28, 47] }
    ]
  },
  "w_stillsnow_wilds": {
    "theme": "snow",
    "size": [123, 73],
    "note": "西边接东维克塔霍洛林道，东边接史迪尔斯诺。贴北边走经存档点可爬到南诺斯利奇雪道。冰封池塘北侧是巨王灵庙，城口南侧丘陵间的火把标出圣火神祠堂。",
    "zones": [
      { "kind": "ice", "rect": [13, 34, 19, 11], "label": "结冰水塘" },
      { "kind": "ice", "rect": [75, 31, 19, 9], "label": "结冰池塘" },
      { "kind": "cliff", "rect": [16, 5, 24, 9] },
      { "kind": "rock", "rect": [73, 16, 17, 10], "label": "巨王灵庙口" },
      { "kind": "rock", "rect": [87, 48, 19, 11], "label": "圣火神的祠堂" },
      { "kind": "rock", "rect": [27, 51, 11, 7] }
    ],
    "paths": [
      { "kind": "main", "pts": [[7, 41], [16, 39], [28, 29], [42, 35], [55, 30], [65, 30], [76, 35], [89, 32], [96, 39], [107, 41], [117, 39]], "smooth": false, "label": "西口到史迪尔斯诺",
        "route": { "from": "东维克塔霍洛林道", "to": "史迪尔斯诺",
          "steps": ["由西口走雪地，沿北边经过存档点，再从小冰塘附近往东到史迪尔斯诺。"],
          "sources": [{ "label": "Hrs-Game · 西史迪尔斯诺雪道、灵庙和祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "ArrPeeGeeZ · 西史迪尔斯诺雪道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "stairs", "pts": [[55, 30], [54, 23], [55, 17], [60, 8]], "smooth": false, "label": "北崖坡道",
        "route": { "from": "北侧存档点", "to": "南诺斯利奇雪道",
          "steps": ["路过北侧存档点后从雪坡往北，爬到上方出口。"],
          "sources": [{ "label": "Hrs-Game · 西史迪尔斯诺雪道、灵庙和祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "ArrPeeGeeZ · 西史迪尔斯诺雪道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "minor", "pts": [[83, 35], [82, 29], [84, 21]], "smooth": false, "label": "冰塘北侧巨王灵庙",
        "route": { "from": "灵庙南面的小冰塘", "to": "巨王灵庙",
          "steps": ["在史迪尔斯诺西面的结冰池塘向北走，沿岩壁到洞口。"],
          "caution": "危险度35。",
          "sources": [{ "label": "Hrs-Game · 西史迪尔斯诺雪道、灵庙和祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "ArrPeeGeeZ · 西史迪尔斯诺雪道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "minor", "pts": [[107, 41], [106, 47], [100, 51], [96, 54]], "smooth": false, "label": "村西南侧丘陵",
        "route": { "from": "史迪尔斯诺西口外", "to": "圣火神的祠堂",
          "steps": ["从村西口出来后沿南侧丘陵路走，找入口外有火把的洞口。"],
          "sources": [{ "label": "Hrs-Game · 西史迪尔斯诺雪道、灵庙和祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "ArrPeeGeeZ · 西史迪尔斯诺雪道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "minor", "pts": [[55, 17], [47, 19], [34, 20]], "smooth": false, "label": "北崖上方往西",
        "route": { "from": "南诺斯利奇雪道前坡上", "to": "BP恢复的石榴（大）",
          "steps": ["从北侧存档点上坡到山上，然后一直走向西侧崖边。"],
          "sources": [{ "label": "Hrs-Game · 西史迪尔斯诺雪道、灵庙和祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 西史迪尔斯诺雪道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "minor", "pts": [[76, 35], [83, 35]], "smooth": false, "label": "巨王灵庙正南的冰面",
        "route": { "from": "小冰塘西边", "to": "HP恢复的葡萄（大）",
          "steps": ["在史迪尔斯诺西面、巨王灵庙正南走到浅色结冰处拾取宝箱。"],
          "sources": [{ "label": "Hrs-Game · 西史迪尔斯诺雪道、灵庙和祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 西史迪尔斯诺雪道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "stairs", "pts": [[16, 39], [18, 48], [26, 52], [34, 57]], "smooth": false, "label": "南缘岩丘坡道",
        "route": { "from": "西口以东雪地", "to": "冰之精灵石（大）",
          "steps": ["沿结冰水塘的南边上岩丘，到半埋屋顶东北面的弧形岩石边取箱。"],
          "sources": [{ "label": "Hrs-Game · 西史迪尔斯诺雪道、灵庙和祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 西史迪尔斯诺雪道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "minor", "pts": [[16, 39], [24, 39], [32, 42]], "smooth": false, "label": "入图第一处冰塘右岸",
        "route": { "from": "东维克塔霍洛林道入口附近", "to": "睡眠治疗药草",
          "steps": ["进西口后找到结冰水塘，检查冰塘右边的松树及乱石后方。"],
          "sources": [{ "label": "Hrs-Game · 西史迪尔斯诺雪道、灵庙和祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 西史迪尔斯诺雪道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [7, 41], "to": "woodlands/east_victors_hollow_trail", "label": "往东维克塔霍洛林道", "dir": "西", "lp": "r" },
      { "kind": "exit", "at": [117, 39], "to": "stillsnow", "label": "往史迪尔斯诺", "dir": "东", "lp": "l" },
      { "kind": "exit", "at": [96, 54], "to": "shrine_of_the_flamebearer", "label": "圣火神的祠堂", "dir": "南", "lp": "r" },
      { "kind": "exit", "at": [84, 21], "to": "tomb_of_the_imperator", "label": "巨王灵庙入口", "dir": "北", "lp": "r" },
      { "kind": "exit", "at": [60, 8], "to": "s_northreach_wilds", "label": "往南诺斯利奇雪道", "dir": "北", "lp": "t" },
      { "kind": "chest", "at": [34, 20], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [83, 35], "tr": [1], "lp": "t" },
      { "kind": "chest", "at": [34, 57], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [32, 42], "tr": [3], "lp": "b" },
      { "kind": "danger", "at": [56, 31], "label": "肥胖企鹅（高危险度时）", "lp": "b" },
      { "kind": "save", "at": [55, 30], "label": "北侧存档点", "lp": "t" },
      { "kind": "landmark", "at": [94, 52], "label": "祠堂口火把", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 西史迪尔斯诺雪道、灵庙和祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 西史迪尔斯诺雪道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }
    ],
    "reviewNote": "来源确认冻住的池塘可徒步。用冰面标出已核实的两处冰封地形，轮廓采用示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [55, 30], "roads": [0, 1], "note": "北侧存档点。向北上崖，向东去村口和灵庙。" },
      { "label": "B", "at": [76, 35], "roads": [0, 5], "note": "从主路进入结冰小塘。" },
      { "label": "C", "at": [83, 35], "roads": [2, 5], "note": "灵庙南侧冰面箱位，向北到灵庙。" },
      { "label": "D", "at": [107, 41], "roads": [0, 3], "note": "史迪尔斯诺西口外往南，沿丘陵找祠堂火把。" }
    ]
  },
  "shrine_of_the_flamebearer": {
    "theme": "shrine",
    "size": [105, 62],
    "note": "西史迪尔斯诺雪道南侧丘陵上的火把旁是入口。由洞口沿参道进深处，调查圣火神像取得神官职业证。",
    "zones": [
      { "kind": "snow", "rect": [1, 23, 16, 16] },
      { "kind": "room", "rect": [18, 24, 24, 14], "label": "参道" },
      { "kind": "room", "rect": [47, 21, 27, 20], "label": "前殿" },
      { "kind": "room", "rect": [79, 20, 22, 22], "label": "祭坛" }
    ],
    "paths": [
      { "kind": "main", "pts": [[5, 31], [18, 31], [31, 31]], "smooth": false, "label": "祠堂洞口到参道",
        "route": { "from": "西史迪尔斯诺雪道", "to": "石阶前",
          "steps": ["由丘陵间火把标记的洞口步行进祠堂。"],
          "sources": [{ "label": "Hrs-Game · 圣火神的祠堂与神官职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "ArrPeeGeeZ · 祠堂入口火把与神像", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "stairs", "pts": [[31, 31], [45, 31]], "smooth": false, "label": "参道内上行（示意）",
        "route": { "from": "外侧参道", "to": "前殿",
          "steps": ["沿入口至神像的通道继续向里。"],
          "sources": [{ "label": "Hrs-Game · 圣火神的祠堂与神官职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "ArrPeeGeeZ · 祠堂入口火把与神像", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "main", "pts": [[45, 31], [58, 31], [73, 31]], "smooth": false, "label": "前殿参道",
        "route": { "from": "前殿入口", "to": "祭坛前",
          "steps": ["朝祠堂深处沿中路走到神像一侧。"],
          "sources": [{ "label": "Hrs-Game · 圣火神的祠堂与神官职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "ArrPeeGeeZ · 祠堂入口火把与神像", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "stairs", "pts": [[73, 31], [82, 31]], "smooth": false, "label": "祭坛前短段（示意）",
        "route": { "from": "前殿", "to": "神像前",
          "steps": ["接近深处圣火神像，查找互动图标。"],
          "sources": [{ "label": "Hrs-Game · 圣火神的祠堂与神官职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "ArrPeeGeeZ · 祠堂入口火把与神像", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "main", "pts": [[82, 31], [92, 31]], "smooth": false, "label": "到圣火神像",
        "route": { "from": "祭坛前", "to": "圣火神像",
          "steps": ["调查神像，取得神官副职业。"],
          "sources": [{ "label": "Hrs-Game · 圣火神的祠堂与神官职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "ArrPeeGeeZ · 祠堂入口火把与神像", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "minor", "pts": [[58, 31], [58, 22]], "smooth": false, "label": "前殿左侧短道（示意）",
        "route": { "from": "前殿中间", "to": "左侧火台",
          "steps": ["祠堂内部左侧附属位置，取职业证沿参道继续往神像。"],
          "sources": [{ "label": "Hrs-Game · 圣火神的祠堂与神官职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "ArrPeeGeeZ · 祠堂入口火把与神像", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      },
      { "kind": "minor", "pts": [[58, 31], [58, 41]], "smooth": false, "label": "前殿右侧短道（示意）",
        "route": { "from": "前殿中间", "to": "右侧火台",
          "steps": ["祠堂内部右侧附属位置，取职业证沿参道继续往神像。"],
          "sources": [{ "label": "Hrs-Game · 圣火神的祠堂与神官职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" }, { "label": "ArrPeeGeeZ · 祠堂入口火把与神像", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [5, 31], "to": "w_stillsnow_wilds", "label": "往西史迪尔斯诺雪道", "dir": "西", "lp": "r" },
      { "kind": "landmark", "at": [18, 31], "label": "祠堂入口", "lp": "t" },
      { "kind": "landmark", "at": [31, 31], "label": "参道内石阶（示意）", "lp": "b" },
      { "kind": "landmark", "at": [58, 22], "label": "左侧火台（示意）", "lp": "t" },
      { "kind": "landmark", "at": [58, 41], "label": "右侧火台（示意）", "lp": "b" },
      { "kind": "shrine", "at": [92, 31], "tr": [0], "label": "圣火神像", "note": "调查即可获得神官职业证。", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 圣火神的祠堂与神官职业", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0604.html" },
      { "label": "ArrPeeGeeZ · 祠堂入口火把与神像", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-western.html" }
    ],
    "reviewNote": "外部入口和职业神像已核实，内部各段形状、附属火台和阶梯位置待游戏画面核对。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "tomb_of_the_imperator": {
    "theme": "ruins",
    "size": [120, 72],
    "note": "入口存档点旁可折进紫箱岔路。主墓道在第三支火把附近分上下层，第四和第五支火把之间有两条回路。先到五号火把前的楼梯，再从北侧柱门进贝希摩斯墓室。",
    "zones": [
      { "kind": "room", "rect": [4, 44, 19, 18], "label": "入口存档" },
      { "kind": "room", "rect": [89, 8, 25, 15], "label": "贝希摩斯墓室" },
      { "kind": "wall", "rect": [24, 51, 15, 7] },
      { "kind": "wall", "rect": [46, 17, 8, 20] },
      { "kind": "wall", "rect": [80, 39, 6, 12] }
    ],
    "paths": [
      { "kind": "main", "pts": [[10, 65], [10, 44], [11, 39], [19, 44], [31, 44], [39, 41]], "smooth": false, "label": "入口到第一组岔路",
        "route": { "from": "灵庙入口", "to": "第一组岔路",
          "steps": ["走到存档点后转右，沿东侧走廊到下一岔口。"],
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "ArrPeeGeeZ · 巨王灵庙实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tomb-of.html" }]
        }
      },
      { "kind": "stairs", "pts": [[39, 41], [45, 44], [51, 53], [55, 60]], "smooth": false, "label": "第三支火把的楼梯",
        "route": { "from": "东侧岔口", "to": "低处回廊",
          "steps": ["顺主路向右，下到较低的横向回廊。"],
          "caution": "第三支火把回上楼梯可去复活的橄榄箱。",
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 巨王灵庙实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tomb-of.html" }]
        }
      },
      { "kind": "main", "pts": [[55, 60], [64, 60], [68, 54], [68, 46], [79, 42], [83, 46]], "smooth": false, "label": "第四支火把旁的回廊",
        "route": { "from": "低处回廊", "to": "第五支火把岔口",
          "steps": ["沿低处横路向东走，经过第四支火把和葡萄串的楼梯旁凹位。"],
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[83, 46], [80, 38], [87, 30], [96, 27]], "smooth": false, "label": "五号火把上行楼梯",
        "route": { "from": "第五支火把岔口", "to": "柱门前墓道",
          "steps": ["在岔口上楼，来到北侧横路。"],
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 巨王灵庙实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tomb-of.html" }]
        }
      },
      { "kind": "main", "pts": [[96, 27], [99, 23], [104, 23]], "smooth": false, "label": "东北柱门",
        "route": { "from": "柱门前墓道", "to": "贝希摩斯墓室",
          "steps": ["沿北侧横路向东，走到两根石柱之间进墓室。"],
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "ArrPeeGeeZ · 巨王灵庙实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tomb-of.html" }]
        }
      },
      { "kind": "stairs", "pts": [[11, 39], [11, 28], [20, 28], [20, 49], [32, 55]], "smooth": false, "label": "入口北岔下楼",
        "route": { "from": "入口存档点", "to": "睡眠耐性石",
          "steps": ["存档点向北，右转下楼，走到尽头用泰里翁开紫箱。"],
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 巨王灵庙实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tomb-of.html" }]
        }
      },
      { "kind": "hidden", "pts": [[76, 37], [71, 31], [71, 24], [80, 22], [86, 25]], "smooth": false, "label": "回春箱北侧隐藏门",
        "route": { "from": "HP/SP恢复的果酱箱", "to": "装有银币的皮袋",
          "steps": ["从HP/SP恢复的果酱箱往北进死路，贴右壁找到门进小室。"],
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 巨王灵庙实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tomb-of.html" }]
        }
      },
      { "kind": "stairs", "pts": [[39, 41], [31, 34], [31, 21], [43, 26]], "smooth": false, "label": "三号火把返上层",
        "route": { "from": "第三支火把岔口", "to": "复活的橄榄（大）",
          "steps": ["在第三支火把处回上楼梯，沿北岔走到能看见箱子的短路。"],
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[83, 46], [86, 55], [95, 56], [107, 53], [107, 44]], "smooth": false, "label": "五号火把南侧长绕路",
        "route": { "from": "五号火把岔口", "to": "SP恢复的李子（大）",
          "steps": ["从五号火把附近走南岔，向东绕到尽头再折向北。"],
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 巨王灵庙实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tomb-of.html" }]
        }
      },
      { "kind": "minor", "pts": [[68, 54], [73, 54]], "smooth": false, "label": "四号火把楼梯右侧箱位",
        "route": { "from": "四号火把下层楼梯", "to": "HP全体恢复的葡萄",
          "steps": ["到第四支火把北边的楼梯，查看楼梯右手边的凹位。"],
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[96, 27], [84, 29], [76, 37]], "smooth": false, "label": "五号火把上层往左",
        "route": { "from": "五号火把上方横路", "to": "HP/SP恢复的果酱",
          "steps": ["从第五支火把上楼后向左，再沿短坡向下取箱。"],
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 巨王灵庙实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tomb-of.html" }]
        }
      },
      { "kind": "minor", "pts": [[104, 23], [104, 12]], "smooth": false, "label": "墓室内红箱",
        "route": { "from": "贝希摩斯墓室", "to": "越狱者",
          "steps": ["击败贝希摩斯后走到墓室里端，打开红箱。"],
          "sources": [{ "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" }, { "label": "ArrPeeGeeZ · 巨王灵庙实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tomb-of.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [10, 65], "to": "w_stillsnow_wilds", "label": "灵庙入口", "dir": "西南", "lp": "r" },
      { "kind": "save", "at": [11, 39], "label": "入口存档点", "note": "从洞口走直路即到，向北折返可以开紫箱。", "lp": "t" },
      { "kind": "chest_purple", "at": [32, 55], "tr": [0], "note": "存档点北面的支道转右后下楼，需泰里翁开锁。", "lp": "b" },
      { "kind": "chest_red", "at": [86, 25], "tr": [2], "lp": "t" },
      { "kind": "chest", "at": [43, 26], "tr": [5], "note": "在第三支火把处回上楼梯，顺北岔走到可见的宝箱。", "lp": "t" },
      { "kind": "chest", "at": [107, 44], "tr": [6], "lp": "l" },
      { "kind": "chest_red", "at": [73, 54], "tr": [3], "lp": "b" },
      { "kind": "chest_red", "at": [76, 37], "tr": [4], "lp": "t" },
      { "kind": "boss", "at": [104, 23], "label": "贝希摩斯", "note": "10盾，物理耐性高，用短剑多段与光魔法。", "lp": "r" },
      { "kind": "chest_red", "at": [104, 12], "tr": [1], "note": "击败贝希摩斯后可取。", "lp": "r" },
      { "kind": "danger", "at": [63, 58], "label": "肉食蝙蝠群（刷经验）", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 巨王灵庙通道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0608.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 巨王灵庙实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-tomb-of.html" }
    ],
    "reviewNote": "来源确认步行走廊、楼梯和柱门。水面范围待核，示意图只绘已核实的通路。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [11, 39], "roads": [0, 5], "note": "入口存档点。向北右转下楼开紫箱，向东走主墓道。" },
      { "label": "B", "at": [39, 41], "roads": [0, 1, 7], "note": "三号火把回上层取橄榄，继续下楼走主墓道。" },
      { "label": "C", "at": [83, 46], "roads": [2, 3, 8], "note": "五号火把。南岔通李子箱，上楼通果酱箱和柱门。" },
      { "label": "D", "at": [76, 37], "roads": [6, 10], "note": "HP/SP恢复的果酱箱附近向北查右侧墙上的暗门。" }
    ]
  },
  "stillsnow": {
    "theme": "village",
    "size": [138, 76],
    "note": "村西的旅店和杂货店在进村一带。往北接白色森林，高处相邻的宅院、礼拜堂和守门民居各有一只宝箱。下方村街往东经酒馆，再到最东面的舞娘独屋及黑曜馆方向出口。",
    "zones": [
      { "kind": "building", "rect": [12, 44, 17, 10], "label": "旅店" },
      { "kind": "building", "rect": [33, 48, 17, 9], "label": "杂货店" },
      { "kind": "building", "rect": [61, 48, 20, 11], "label": "酒馆" },
      { "kind": "building", "rect": [37, 12, 21, 13], "label": "北口宅院" },
      { "kind": "building", "rect": [61, 7, 17, 13], "label": "礼拜堂" },
      { "kind": "house", "rect": [84, 10, 19, 14], "label": "守门民居" },
      { "kind": "house", "rect": [111, 40, 15, 11], "label": "舞娘独屋" },
      { "kind": "snow", "rect": [83, 40, 12, 8], "label": "雪人" }
    ],
    "paths": [
      { "kind": "main", "pts": [[6, 60], [18, 60], [25, 61], [40, 58], [50, 57], [57, 61], [63, 58], [71, 55], [81, 56], [90, 55], [103, 55], [116, 52], [134, 53]], "smooth": false, "label": "贯穿村街的主路",
        "route": { "from": "西史迪尔斯诺雪道", "to": "通往黑曜馆的道路",
          "steps": ["从西口经过旅店和杂货店，再向东走过酒馆。", "向东越过独屋便到黑曜馆方向村口。"],
          "sources": [{ "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章史迪尔斯诺与村内宝箱", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "main", "pts": [[50, 57], [54, 47], [52, 35], [42, 32], [30, 27], [30, 11]], "smooth": false, "label": "高处村路与白色森林出口",
        "route": { "from": "杂货店东面岔口", "to": "通往白色森林的道路",
          "steps": ["沿村街中段上到北边高处，找靠大宅西侧的出口。"],
          "sources": [{ "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章史迪尔斯诺与村内宝箱", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "minor", "pts": [[52, 35], [60, 30], [74, 30], [83, 31], [94, 26], [94, 15]], "smooth": false, "label": "高处街与守门民居",
        "route": { "from": "高处村路", "to": "破剑者",
          "steps": ["沿高处街向东经礼拜堂，在相邻民居门口击败第4强度镇民进屋开红箱。"],
          "sources": [{ "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章史迪尔斯诺与村内宝箱", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "minor", "pts": [[90, 55], [89, 50], [88, 46], [92, 42]], "smooth": false, "label": "酒馆东侧雪人后",
        "route": { "from": "酒馆以东", "to": "镇民",
          "steps": ["从酒馆沿村街向东，绕到雪人后面找镇民。"],
          "sources": [{ "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" }]
        }
      },
      { "kind": "minor", "pts": [[25, 61], [25, 67]], "smooth": false, "label": "下街的隐藏物区域",
        "route": { "from": "旅店前下街", "to": "隐藏物",
          "steps": ["向少年、少女、镇民、放贷人和雪国农民打听或探查，再按提示找各闪光点。"],
          "sources": [{ "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" }]
        }
      },
      { "kind": "minor", "pts": [[74, 30], [67, 21], [69, 14]], "smooth": false, "label": "高处礼拜堂",
        "route": { "from": "北侧高街", "to": "HP恢复的葡萄（大）",
          "steps": ["上到北面较高的街道，进大宅旁的礼拜堂取箱。"],
          "sources": [{ "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章史迪尔斯诺与村内宝箱", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 32], [46, 33], [51, 26], [48, 20]], "smooth": false, "label": "靠近白色森林出口的大宅",
        "route": { "from": "北口通道", "to": "SP恢复的李子",
          "steps": ["进白色森林方向出口前，进旁边的大宅取木箱。"],
          "sources": [{ "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章史迪尔斯诺与村内宝箱", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "minor", "pts": [[116, 52], [116, 49], [120, 44]], "smooth": false, "label": "最东侧独屋",
        "route": { "from": "黑曜馆方向出口前", "to": "暗之精灵石（大）",
          "steps": ["到村东通往黑曜馆的出口前，进旁边舞娘所在的独屋取木箱。"],
          "sources": [{ "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章史迪尔斯诺与村内宝箱", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[71, 55], [74, 51]], "smooth": false, "label": "酒馆屋内楼梯",
        "route": { "from": "酒馆门口", "to": "复活的橄榄",
          "steps": ["进入酒馆，走上屋内楼梯，到左侧开箱。"],
          "sources": [{ "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章史迪尔斯诺与村内宝箱", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "minor", "pts": [[18, 60], [21, 54]], "smooth": false, "label": "西街旅店",
        "route": { "from": "西口第一段村街", "to": "旅店",
          "steps": ["由西口进入，找靠近杂货店的旅店。"],
          "sources": [{ "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章史迪尔斯诺与村内宝箱", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "minor", "pts": [[40, 58], [40, 56]], "smooth": false, "label": "西侧杂货店门口",
        "route": { "from": "西街", "to": "杂货店",
          "steps": ["到西口旅店附近，沿街进屋采购。"],
          "sources": [{ "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章史迪尔斯诺与村内宝箱", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 60], "to": "w_stillsnow_wilds", "label": "西口", "dir": "西", "lp": "r" },
      { "kind": "exit", "at": [30, 11], "to": "trail_to_the_whitewood", "label": "北口（往白色森林）", "dir": "北", "lp": "l" },
      { "kind": "exit", "at": [134, 53], "to": "road_to_obsidian_parlor", "label": "东口（往黑曜馆）", "dir": "东", "lp": "l" },
      { "kind": "npc", "at": [9, 58], "label": "镇民（村口）", "npc": [7], "note": "打听后杂货店追加元素帽等。", "lp": "t" },
      { "kind": "shop", "at": [40, 56], "label": "杂货店（武器/防具）", "lp": "t" },
      { "kind": "tavern", "at": [71, 55], "label": "酒馆", "note": "普里姆萝洁第2章起点；支线发明家与差劲的父亲在店内。", "lp": "t" },
      { "kind": "npc", "at": [57, 61], "label": "迈尔斯", "note": "支线「圣火骑士迈尔斯（2）」，在酒馆旁。", "lp": "b" },
      { "kind": "npc", "at": [74, 58], "label": "铁腕的佣兵", "npc": [6], "lp": "t" },
      { "kind": "landmark", "at": [88, 46], "label": "雪人", "lp": "b" },
      { "kind": "npc", "at": [92, 42], "label": "镇民（雪人后）", "npc": [4], "note": "支线「暖心的发明」：金属容器。", "lp": "r" },
      { "kind": "npc", "at": [94, 26], "label": "镇民（东侧民居前）", "npc": [9], "note": "挑战取胜后可进入民居（隐藏道具灵魂之弓）；位置为示意。", "lp": "r" },
      { "kind": "npc", "at": [46, 33], "label": "亚雷克", "npc": [1], "note": "守在苏珊娜家门口，海茵特第3章「唆使」击败他；第3章后持有刺客匕首。", "lp": "l" },
      { "kind": "npc", "at": [51, 26], "label": "老人", "npc": [3], "lp": "r" },
      { "kind": "chest", "at": [69, 14], "tr": [2], "lp": "r" },
      { "kind": "inn", "at": [21, 54], "label": "旅店", "lp": "b" },
      { "kind": "npc", "at": [83, 55], "label": "烦恼的少女", "npc": [5], "lp": "b" },
      { "kind": "church", "at": [67, 21], "label": "礼拜堂", "npc": [2], "lp": "t" },
      { "kind": "chest", "at": [120, 44], "tr": [1], "lp": "t", "note": "从东端独屋门口进入，在室内开箱。" },
      { "kind": "chest_red", "at": [94, 15], "tr": [0], "lp": "r", "note": "第4强度镇民把守。先挑战／唆使击败，开门入内。" },
      { "kind": "hidden", "at": [25, 67], "tr": [5], "label": "村内隐藏物", "note": "HP/SP恢复的果酱、冰之精灵石（大）、灵魂之弓、装有银币的皮袋、橄榄之花：向少年、少女、镇民、眯眼的放贷人、雪国农民打听/探查后出现，分散在村内，位置为示意。", "lp": "r" },
      { "kind": "chest", "at": [48, 20], "tr": [4], "lp": "t", "note": "北口附近的大宅内开箱。" },
      { "kind": "house", "at": [116, 49], "label": "舞娘（禁忌短剑）", "npc": [0], "lp": "l" },
      { "kind": "chest", "at": [74, 51], "tr": [3], "lp": "t", "note": "进入酒馆，上楼向左。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 史迪尔斯诺村街、建筑、居民与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0605.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 普里姆萝洁第2章史迪尔斯诺与村内宝箱", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }
    ],
    "reviewNote": "用攻略标出的建筑和相对走法放置要点。多条隐藏物线索共用区域要点。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [50, 57], "roads": [0, 1], "note": "主街向北的坡口，通北侧高街和白色森林。" },
      { "label": "B", "at": [74, 30], "roads": [2, 5], "note": "高街进礼拜堂。沿高街往东去守门民居。" }
    ]
  }
});

OT2.addDetail("frostlands", {
  "road_to_obsidian_parlor": {
    "theme": "snow",
    "size": [118, 63],
    "note": "史迪尔斯诺出村后沿雪路往东，到黑曜馆门前时沿南侧经过存档点。正门上锁，沿存档点旁的通道进密道。门左的紫箱可从外墙树后徒步绕到。",
    "zones": [
      { "kind": "building", "rect": [79, 7, 29, 13], "label": "黑曜馆" },
      { "kind": "forest", "rect": [67, 14, 11, 14] },
      { "kind": "rock", "rect": [105, 32, 12, 11], "label": "密道口" },
      { "kind": "snow", "rect": [10, 21, 25, 14] }
    ],
    "paths": [
      { "kind": "main", "pts": [[6, 46], [21, 46], [30, 43], [44, 48], [64, 45], [79, 43], [90, 42], [100, 38]], "smooth": false, "label": "村口到馆外存档点",
        "route": { "from": "史迪尔斯诺", "to": "馆外存档点",
          "steps": ["从村口沿雪路向东，绕过坡和馆外栏边到存档点。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆外道、正门与密道入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "ArrPeeGeeZ · 黑曜馆正门外路线和密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "minor", "pts": [[90, 42], [85, 32], [88, 27], [92, 20]], "smooth": false, "label": "馆门前向北短路",
        "route": { "from": "馆外东侧主路", "to": "黑曜馆上锁的正门",
          "steps": ["沿馆外向北查到正门。剧情中可从此查看左侧紫箱和密道分岔。"],
          "caution": "正门上锁，进馆走密道。",
          "sources": [{ "label": "Hrs-Game · 黑曜馆外道、正门与密道入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "ArrPeeGeeZ · 黑曜馆正门外路线和密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "main", "pts": [[100, 38], [112, 36]], "smooth": false, "label": "存档点旁的洞口",
        "route": { "from": "馆外存档点", "to": "通往黑曜馆的密道",
          "steps": ["从存档点贴岩壁向东，从洞口下到密道。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆外道、正门与密道入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "ArrPeeGeeZ · 黑曜馆正门外路线和密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[21, 46], [28, 36], [20, 29], [14, 26]], "smooth": false, "label": "村侧北坡",
        "route": { "from": "史迪尔斯诺近处", "to": "冰之精灵石（大）",
          "steps": ["从村侧进入雪道，找通向北面的坡，爬进小片雪地。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆外道、正门与密道入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 黑曜馆正门外路线和密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[100, 38], [96, 44], [98, 51], [105, 56]], "smooth": false, "label": "存档点旁狭坡",
        "route": { "from": "馆外存档点", "to": "睡眠治疗药草",
          "steps": ["从存档点旁向南沿窄坡下到小空地。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆外道、正门与密道入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 黑曜馆正门外路线和密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "hidden", "pts": [[88, 27], [81, 23], [75, 17]], "smooth": false, "label": "外墙边的树后路",
        "route": { "from": "黑曜馆正门左侧", "to": "暗之避邪符",
          "steps": ["从正门左手沿外墙绕去树后，用泰里翁打开紫箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆外道、正门与密道入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 黑曜馆正门外路线和密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 46], "to": "stillsnow", "label": "往史迪尔斯诺", "dir": "西", "lp": "r" },
      { "kind": "exit", "at": [112, 36], "to": "secret_path", "label": "密道入口", "dir": "东", "lp": "l" },
      { "kind": "gate", "at": [92, 20], "label": "黑曜馆正门（上锁）", "lp": "r" },
      { "kind": "chest_purple", "at": [75, 17], "tr": [0], "note": "暗之避邪符：需盗贼开锁；黑曜馆入口左侧，树后贴外墙。", "lp": "l" },
      { "kind": "chest", "at": [14, 26], "tr": [2], "lp": "r", "note": "冰之精灵石（大）：靠近史迪尔斯诺入口，北上坡道的小雪地。" },
      { "kind": "chest", "at": [105, 56], "tr": [1], "lp": "l", "note": "睡眠治疗药草：存档点旁窄坡下的小空地。" },
      { "kind": "save", "at": [100, 38], "label": "存档点", "lp": "t" },
      { "kind": "danger", "at": [30, 43], "label": "冰霜熊/白狼出没", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 黑曜馆外道、正门与密道入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 黑曜馆正门外路线和密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }
    ],
    "reviewNote": "依据门前、存档点及密道口的路线关系绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [90, 42], "roads": [0, 1], "note": "向北是正门和左侧外墙宝箱。主路继续到存档点。" },
      { "label": "B", "at": [100, 38], "roads": [0, 2, 4], "note": "存档点。东边密道，南边窄坡药草箱。" }
    ]
  },
  "secret_path": {
    "theme": "cave",
    "size": [132, 71],
    "note": "从西侧进密道，入口短梯和第一存档点下方各有支洞。第一存档点东侧的桥接BP恢复的石榴箱，过桥后另有沿岩壁下行的暗坡；回存档点向西北通往黑曜馆。",
    "zones": [
      { "kind": "room", "rect": [4, 54, 23, 12], "label": "洞口" },
      { "kind": "room", "rect": [12, 5, 24, 11], "label": "馆侧出口" },
      { "kind": "pit", "rect": [87, 32, 15, 9], "label": "桥下落差" },
      { "kind": "rock", "rect": [14, 35, 17, 9] },
      { "kind": "rock", "rect": [57, 28, 15, 6] },
      { "kind": "rock", "rect": [104, 23, 6, 8] }
    ],
    "paths": [
      { "kind": "main", "pts": [[9, 65], [16, 55], [22, 50], [28, 43], [49, 43], [62, 41], [73, 35], [86, 38], [82, 30], [68, 25], [55, 20], [49, 15], [40, 12], [30, 12], [27, 7]], "smooth": false, "label": "密道主路",
        "route": { "from": "西侧洞口", "to": "黑曜馆的暗门",
          "steps": ["由洞口沿中间的通路，顺北侧台阶上行至第一存档点。", "由存档点往西北，绕过火把岔口和第二存档点到暗门。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆密道桥、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[22, 50], [36, 51], [50, 58], [56, 64]], "smooth": false, "label": "入口右手边短梯",
        "route": { "from": "洞口右侧岔口", "to": "睡眠治疗药草",
          "steps": ["刚进洞从右手边下台阶，沿短路走到尽头。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆密道桥、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[82, 30], [94, 26], [93, 22], [84, 21]], "smooth": false, "label": "存档点北侧下楼",
        "route": { "from": "存档点西北主路", "to": "犄角背心",
          "steps": ["从第一存档点向西北走，走北侧向下的楼梯。", "在右边的支洞尽头用泰里翁开紫箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆密道桥、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "hidden", "pts": [[105, 37], [118, 42], [121, 49], [111, 56]], "smooth": false, "label": "桥外悬崖暗坡",
        "route": { "from": "桥东岔口", "to": "5500叶",
          "steps": ["过桥后沿南侧岩壁往下，找到被悬崖挡住的路，绕到红箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆密道桥、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[105, 37], [110, 30], [116, 28]], "smooth": false, "label": "桥外北侧下楼",
        "route": { "from": "桥东岔口", "to": "BP恢复的石榴（大）",
          "steps": ["过桥后走北边的台阶下去，到尽头取箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆密道桥、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[49, 15], [44, 19], [45, 25]], "smooth": false, "label": "馆侧入口南边短梯",
        "route": { "from": "馆侧火把分岔", "to": "HP全体恢复的葡萄",
          "steps": ["走到靠黑曜馆出口的火把岔口，从偏南的短台阶下行。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆密道桥、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[49, 43], [40, 46], [31, 47], [19, 48]], "smooth": false, "label": "首存档点下楼后的南坡",
        "route": { "from": "下层分岔", "to": "暗之精灵石（大）",
          "steps": ["从第一存档点下楼，找楼梯南侧的坡道，下去后走到尽头。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆密道桥、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[62, 41], [66, 48], [72, 52], [80, 55]], "smooth": false, "label": "首存档点下楼后的右岔",
        "route": { "from": "下层分岔", "to": "SP恢复的李子（大）",
          "steps": ["从第一存档点下楼后往右，沿低处一路走到底。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆密道桥、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[49, 15], [60, 11], [76, 10]], "smooth": false, "label": "馆口相对的上坡小路",
        "route": { "from": "馆侧火把分岔", "to": "睡眠耐性石",
          "steps": ["在馆侧入口附近找对面的小路，沿它走到头。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆密道桥、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "bridge", "pts": [[86, 38], [105, 37]], "smooth": false, "label": "首存档点东侧桥",
        "route": { "from": "第一存档点", "to": "桥东岔口",
          "steps": ["从存档点向东步行过桥，北面楼梯和南面岩壁暗坡通往不同宝箱。"],
          "sources": [{ "label": "Hrs-Game · 黑曜馆密道桥、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [9, 65], "to": "road_to_obsidian_parlor", "label": "密道入口", "dir": "西南", "lp": "t" },
      { "kind": "exit", "at": [27, 7], "to": "obsidian_parlor", "label": "通往馆主房间", "dir": "西", "lp": "l" },
      { "kind": "chest", "at": [56, 64], "tr": [4], "lp": "b" },
      { "kind": "chest_purple", "at": [84, 21], "tr": [0], "note": "需盗贼开锁。", "lp": "t" },
      { "kind": "chest_red", "at": [111, 56], "tr": [1], "lp": "b" },
      { "kind": "chest", "at": [116, 28], "tr": [2], "lp": "r" },
      { "kind": "chest_red", "at": [45, 25], "tr": [3], "lp": "l" },
      { "kind": "chest", "at": [80, 55], "tr": [5], "lp": "r" },
      { "kind": "chest", "at": [19, 48], "tr": [6], "lp": "r" },
      { "kind": "chest_red", "at": [76, 10], "tr": [7], "lp": "r" },
      { "kind": "save", "at": [86, 38], "label": "第一个存档点", "lp": "b" },
      { "kind": "danger", "at": [57, 44], "label": "光/风系守护者", "lp": "t" },
      { "kind": "save", "at": [30, 12], "label": "馆侧存档点", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 黑曜馆密道桥、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 普里姆萝洁第2章密道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }
    ],
    "reviewNote": "以攻略的相对高度、岔路和宝箱为依据。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [86, 38], "roads": [0, 9], "note": "第一存档点。过桥拿东侧宝箱，向西北进黑曜馆。" },
      { "label": "B", "at": [105, 37], "roads": [3, 4, 9], "note": "过桥后的分岔，北面下楼，南面贴岩壁。" },
      { "label": "C", "at": [49, 15], "roads": [0, 5, 8], "note": "馆侧火把，往南下梯或走右手的对面小路。" }
    ]
  },
  "obsidian_parlor": {
    "theme": "manor",
    "size": [104, 61],
    "note": "密道的馆侧暗门通向鲁弗斯所在的一段短廊。由暗门前的存档点进入，沿楼梯及转角到馆主房间。",
    "zones": [
      { "kind": "room", "rect": [10, 40, 22, 12], "label": "暗门前" },
      { "kind": "room", "rect": [49, 11, 37, 18], "label": "鲁弗斯房间" },
      { "kind": "wall", "rect": [48, 30, 36, 5] }
    ],
    "paths": [
      { "kind": "main", "pts": [[8, 46], [16, 46], [28, 46]], "smooth": false, "label": "由密道进入馆侧",
        "route": { "from": "通往黑曜馆的密道", "to": "黑曜馆暗门",
          "steps": ["从密道北侧出口出来，经过暗门侧的入口。"],
          "sources": [{ "label": "Hrs-Game · 密道馆侧存档点与鲁弗斯房间", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章黑曜馆闯入路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[28, 46], [39, 40]], "smooth": false, "label": "暗门内阶梯",
        "route": { "from": "黑曜馆暗门", "to": "短廊南段",
          "steps": ["沿馆侧通道向里面走。"],
          "sources": [{ "label": "Hrs-Game · 密道馆侧存档点与鲁弗斯房间", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章黑曜馆闯入路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "main", "pts": [[39, 40], [41, 32]], "smooth": false, "label": "馆内短廊",
        "route": { "from": "短廊南段", "to": "短廊转角",
          "steps": ["在短廊顺建筑边缘往上，准备进入鲁弗斯房间。"],
          "sources": [{ "label": "Hrs-Game · 密道馆侧存档点与鲁弗斯房间", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章黑曜馆闯入路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "minor", "pts": [[41, 32], [52, 31]], "smooth": false, "label": "短廊转角",
        "route": { "from": "馆内短廊", "to": "房间外侧转角",
          "steps": ["沿短廊到房门外转角，再向Boss门口前进。"],
          "sources": [{ "label": "Hrs-Game · 密道馆侧存档点与鲁弗斯房间", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章黑曜馆闯入路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[52, 31], [45, 28], [40, 23]], "smooth": false, "label": "馆主房外阶梯（示意）",
        "route": { "from": "房间外侧转角", "to": "馆主房前",
          "steps": ["顺边上的楼梯到馆主房间前。"],
          "sources": [{ "label": "Hrs-Game · 密道馆侧存档点与鲁弗斯房间", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章黑曜馆闯入路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      },
      { "kind": "main", "pts": [[40, 23], [52, 22], [66, 19]], "smooth": false, "label": "鲁弗斯房间",
        "route": { "from": "馆主房前", "to": "左腕之男 鲁弗斯",
          "steps": ["进馆主房间触发普里姆萝洁第2章战斗。"],
          "sources": [{ "label": "Hrs-Game · 密道馆侧存档点与鲁弗斯房间", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第2章黑曜馆闯入路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [8, 46], "to": "secret_path", "label": "回密道", "dir": "东", "lp": "l" },
      { "kind": "gate", "at": [28, 46], "label": "暗门", "lp": "b" },
      { "kind": "stairs", "at": [39, 40], "label": "楼梯", "lp": "r" },
      { "kind": "landmark", "at": [52, 31], "label": "馆内短廊转角", "lp": "r", "note": "地图只核实密道进入馆主房的短通路。" },
      { "kind": "stairs", "at": [40, 23], "label": "馆主房外台阶（示意）", "lp": "l" },
      { "kind": "boss", "at": [66, 19], "label": "左腕之男 鲁弗斯", "note": "7盾，带两名黑曜会成员；HP剩1/4时精神统一后放全体黄金左手。", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 密道馆侧存档点与鲁弗斯房间", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0606.html" },
      { "label": "ArrPeeGeeZ · 普里姆萝洁第2章黑曜馆闯入路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_9.html" }
    ],
    "reviewNote": "来源只展示暗门、短通路和Boss室；旧图的楼梯要点保留在短廊转折处，高度变化为相对示意。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "trail_to_the_whitewood": {
    "theme": "snow",
    "size": [70, 93],
    "note": "从史迪尔斯诺出来先沿雪壁上行，过第一座桥后往南可拿木箱。回主路绕坡上行，第二座桥之前的短岔藏着红箱；桥后是森林入口。",
    "zones": [
      { "kind": "pit", "rect": [20, 57, 33, 9], "label": "谷地" },
      { "kind": "pit", "rect": [27, 20, 33, 8] },
      { "kind": "snow", "rect": [8, 67, 20, 11] },
      { "kind": "cliff", "rect": [2, 34, 14, 10] }
    ],
    "paths": [
      { "kind": "main", "pts": [[8, 88], [19, 80], [39, 79], [53, 74], [52, 65], [47, 60]], "smooth": false, "label": "沿右侧雪壁北上",
        "route": { "from": "史迪尔斯诺侧入口", "to": "第一座桥东头",
          "steps": ["从村口沿右侧雪壁往上，走到最先看到的桥。"],
          "sources": [{ "label": "Hrs-Game · 白色森林外道、桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "ArrPeeGeeZ · 海茵特第3章两座桥实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "bridge", "pts": [[47, 60], [33, 62], [24, 63]], "smooth": false, "label": "第一座桥",
        "route": { "from": "第一座桥东头", "to": "第一座桥西头",
          "steps": ["走过第一座桥，到西头后可先向南拿木箱。"],
          "sources": [{ "label": "Hrs-Game · 白色森林外道、桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第3章两座桥实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "stairs", "pts": [[24, 63], [22, 54], [17, 48], [20, 42], [38, 42], [47, 34], [46, 27]], "smooth": false, "label": "两座桥之间的盘坡",
        "route": { "from": "第一座桥西头", "to": "第二座桥南头",
          "steps": ["回到主路沿雪坡向北，找第二座桥前的小拐弯。"],
          "sources": [{ "label": "Hrs-Game · 白色森林外道、桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第3章两座桥实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "bridge", "pts": [[46, 27], [43, 22], [43, 17]], "smooth": false, "label": "第二座桥",
        "route": { "from": "第二座桥南头", "to": "第二座桥北头",
          "steps": ["走过第二座桥，到白色森林入口前的存档点。"],
          "sources": [{ "label": "Hrs-Game · 白色森林外道、桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "ArrPeeGeeZ · 海茵特第3章两座桥实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "main", "pts": [[43, 17], [45, 12], [45, 6]], "smooth": false, "label": "桥后通白色森林",
        "route": { "from": "第二座桥北头", "to": "白色森林",
          "steps": ["过桥后继续往北，经过存档点进森林。"],
          "sources": [{ "label": "Hrs-Game · 白色森林外道、桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "ArrPeeGeeZ · 海茵特第3章两座桥实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "minor", "pts": [[24, 63], [16, 65], [13, 72]], "smooth": false, "label": "第一座桥西头南岔",
        "route": { "from": "第一座桥西头", "to": "复活的橄榄（大）",
          "steps": ["过第一座桥到西头后往南走，看紧贴崖边的小路尽头。"],
          "sources": [{ "label": "Hrs-Game · 白色森林外道、桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第3章两座桥实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "hidden", "pts": [[47, 34], [44, 32], [42, 37]], "smooth": false, "label": "第二座桥前的遮挡弯路",
        "route": { "from": "第二座桥南头前", "to": "SP恢复的李子组合",
          "steps": ["第二座桥前检查靠坡的小拐弯，红箱大半被坡道遮住。"],
          "sources": [{ "label": "Hrs-Game · 白色森林外道、桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第3章两座桥实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [8, 88], "to": "stillsnow", "label": "往史迪尔斯诺北口", "dir": "南", "lp": "r" },
      { "kind": "exit", "at": [45, 6], "to": "the_whitewood", "label": "白色森林入口", "dir": "北", "lp": "r" },
      { "kind": "npc", "at": [53, 74], "label": "旅行者", "npc": [0], "note": "开始支线「亚莉安娜，在那之后(1)」后才出现。", "lp": "l" },
      { "kind": "chest", "at": [13, 72], "tr": [1], "note": "复活的橄榄（大）：过入口附近的桥后向南。", "lp": "r" },
      { "kind": "chest_red", "at": [42, 37], "tr": [0], "note": "第二座桥前先停在贴坡小弯，红箱被坡遮住。", "lp": "r" },
      { "kind": "landmark", "at": [33, 62], "label": "第一座桥", "lp": "t" },
      { "kind": "danger", "at": [45, 11], "label": "雪豹出没", "lp": "r" },
      { "kind": "save", "at": [45, 12], "label": "森林入口前存档点", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 白色森林外道、桥与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 海茵特第3章两座桥实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }
    ],
    "reviewNote": "两座桥按实走顺序排列，桥下落差的轮廓为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [24, 63], "roads": [1, 2, 5], "note": "过第一座桥后，南边是橄榄箱，主路向北爬坡。" },
      { "label": "B", "at": [47, 34], "roads": [2, 6], "note": "第二座桥前的遮挡短岔。" }
    ]
  },
  "the_whitewood": {
    "theme": "forest",
    "size": [116, 83],
    "note": "入口先有左侧死路与第一个向上的岔口。林中用火把定位，第四至第六支附近各有一条上下坡支道。过第八支火把后继续北行，经存档点到巨龙与亨露达草。",
    "zones": [
      { "kind": "forest", "rect": [7, 9, 21, 29] },
      { "kind": "forest", "rect": [67, 26, 15, 18] },
      { "kind": "forest", "rect": [88, 45, 18, 10] },
      { "kind": "room", "rect": [44, 2, 26, 16], "label": "巨龙所在空地" },
      { "kind": "snow", "rect": [36, 65, 33, 13] }
    ],
    "paths": [
      { "kind": "main", "pts": [[45, 78], [38, 73], [53, 67], [70, 65], [87, 63], [99, 56], [98, 50], [87, 47], [76, 49], [66, 46], [52, 48], [42, 44], [47, 41], [56, 37], [51, 34], [52, 28], [49, 21], [47, 16], [53, 13], [58, 9]], "smooth": false, "label": "雪林主路与火把",
        "route": { "from": "南侧入口", "to": "巨龙所在空地",
          "steps": ["沿火把照亮的主路绕过林间几处坡口。", "过第八支火把后继续向北，经存档点上坡进入巨龙的空地。"],
          "sources": [{ "label": "Hrs-Game · 白色森林路线、火把岔路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第3章白色森林实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "minor", "pts": [[38, 73], [28, 70], [14, 72]], "smooth": false, "label": "进门左侧死路",
        "route": { "from": "入口近处", "to": "15000叶",
          "steps": ["刚进森林走左侧短岔，到头用泰里翁开紫箱。"],
          "sources": [{ "label": "Hrs-Game · 白色森林路线、火把岔路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第3章白色森林实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "stairs", "pts": [[98, 50], [96, 46], [91, 50]], "smooth": false, "label": "第一个岔路向上",
        "route": { "from": "右侧第一个岔路", "to": "复活的橄榄（特大）",
          "steps": ["第一个分岔走向上坡，箱就在过弯的位置。"],
          "sources": [{ "label": "Hrs-Game · 白色森林路线、火把岔路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第3章白色森林实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "stairs", "pts": [[52, 28], [67, 27], [78, 22], [89, 27], [91, 39]], "smooth": false, "label": "八号火把右边的下坡",
        "route": { "from": "第八支火把", "to": "岩石猛击斧",
          "steps": ["在第八支火把处从右手边下坡，沿长支道到红箱。"],
          "sources": [{ "label": "Hrs-Game · 白色森林路线、火把岔路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第3章白色森林实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "minor", "pts": [[47, 41], [40, 52], [26, 51], [14, 48], [18, 44]], "smooth": false, "label": "四号火把与断栅栏",
        "route": { "from": "第四支火把", "to": "HP全体恢复的葡萄",
          "steps": ["从第四支火把走下方小路，穿过断栅栏到尽头。"],
          "sources": [{ "label": "Hrs-Game · 白色森林路线、火把岔路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第3章白色森林实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "stairs", "pts": [[66, 46], [67, 51], [66, 53]], "smooth": false, "label": "六号火把后的小下坡",
        "route": { "from": "第六支火把", "to": "SP恢复的李子组合",
          "steps": ["过第六支火把后找被岩石挡住一部分的小下坡，沿坡到红箱。"],
          "sources": [{ "label": "Hrs-Game · 白色森林路线、火把岔路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第3章白色森林实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "hidden", "pts": [[51, 34], [53, 30], [51, 25]], "smooth": false, "label": "五号火把旁半遮坡",
        "route": { "from": "第五支火把", "to": "暗之精灵石（大）",
          "steps": ["在第五支火把找岩壁遮住的坡口，沿它上去取箱。"],
          "sources": [{ "label": "Hrs-Game · 白色森林路线、火把岔路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第3章白色森林实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      },
      { "kind": "minor", "pts": [[58, 9], [53, 6]], "smooth": false, "label": "巨龙空地里侧",
        "route": { "from": "巨龙空地", "to": "光之避邪符",
          "steps": ["获胜且取得亨露达草后再回到巨龙空地，走到里侧取箱。"],
          "sources": [{ "label": "Hrs-Game · 白色森林路线、火把岔路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" }, { "label": "ArrPeeGeeZ · 海茵特第3章白色森林实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [45, 78], "to": "trail_to_the_whitewood", "label": "森林入口", "dir": "南", "lp": "r" },
      { "kind": "chest_purple", "at": [14, 72], "tr": [0], "note": "15000叶：需盗贼开锁。", "lp": "t" },
      { "kind": "chest", "at": [91, 50], "tr": [3], "lp": "r" },
      { "kind": "chest_red", "at": [91, 39], "tr": [2], "lp": "l" },
      { "kind": "chest_red", "at": [18, 44], "tr": [4], "lp": "l" },
      { "kind": "chest_red", "at": [66, 53], "tr": [5], "lp": "r" },
      { "kind": "chest", "at": [51, 25], "tr": [6], "lp": "l" },
      { "kind": "save", "at": [47, 16], "label": "巨龙前存档点", "lp": "l" },
      { "kind": "boss", "at": [58, 9], "label": "龙（亨露达草）", "note": "开场只露出斧、光弱点，护盾4→7→10。", "lp": "r" },
      { "kind": "chest_red", "at": [53, 6], "tr": [1], "note": "先击败巨龙；取得亨露达草的剧情之后可回来开箱。", "lp": "t" },
      { "kind": "danger", "at": [47, 41], "label": "植物系魔物（弱火）", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 白色森林路线、火把岔路与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0607.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 海茵特第3章白色森林实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_23.html" }
    ],
    "reviewNote": "火把编号沿入图后的行进顺序，按宝箱攻略核对。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [38, 73], "roads": [0, 1], "note": "进门左侧是泰里翁才能打开的紫箱。" },
      { "label": "B", "at": [47, 41], "roads": [0, 4], "note": "四号火把向下，经过断栅栏。" },
      { "label": "C", "at": [52, 28], "roads": [0, 3], "note": "八号火把右岔下坡取岩石猛击斧。" }
    ]
  }
});

OT2.addDetail("frostlands", {
  "s_northreach_wilds": {
    "theme": "mountain",
    "size": [120, 72],
    "note": "从南侧入口进图，低处向西分往冰龙口。主路沿雪山折返并经过拱门，最后从存档点上行，通过城前短桥进入诺斯利奇。",
    "zones": [
      { "kind": "cliff", "rect": [58, 50, 36, 6] },
      { "kind": "pit", "rect": [52, 17, 21, 7] },
      { "kind": "snow", "rect": [18, 50, 18, 9] },
      { "kind": "rock", "rect": [80, 11, 9, 6], "label": "断柱" }
    ],
    "paths": [
      { "kind": "main", "pts": [[64, 69], [54, 63], [35, 61], [44, 55], [62, 51], [84, 50], [94, 44], [91, 42], [70, 43], [52, 43], [38, 41], [28, 38], [38, 35], [55, 37], [61, 34], [61, 23]], "smooth": false, "label": "盘山折返与城下存档点",
        "route": { "from": "西史迪尔斯诺雪道", "to": "城前桥南头",
          "steps": ["由南口沿盘山路上行，经过第一次大折返和石拱。", "过第二段回弯，沿城下存档点往上去桥头。"],
          "sources": [{ "label": "Hrs-Game · 南诺斯利奇雪道、冰龙口与城前桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0609.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇进城路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "minor", "pts": [[35, 61], [29, 64], [19, 59], [13, 57], [7, 57]], "smooth": false, "label": "低处西向冰龙口",
        "route": { "from": "低处诺斯利奇路标", "to": "冰龙口",
          "steps": ["南口进来，在较低处看路标，向西沿冰壁走到底到冰龙口。"],
          "caution": "冰龙口危险度45。",
          "sources": [{ "label": "Hrs-Game · 南诺斯利奇雪道、冰龙口与城前桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0609.html" }, { "label": "ArrPeeGeeZ · 冰龙口入口所在雪道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }]
        }
      },
      { "kind": "minor", "pts": [[94, 44], [102, 42], [110, 40]], "smooth": false, "label": "第一次折返继续向右",
        "route": { "from": "盘山路第一弯", "to": "BP恢复的石榴（大）",
          "steps": ["开始爬坡后主路向左折返时，保持向右到高处突出的一角。"],
          "sources": [{ "label": "Hrs-Game · 南诺斯利奇雪道、冰龙口与城前桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0609.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[28, 38], [23, 32]], "smooth": false, "label": "全过拱门后的左岔",
        "route": { "from": "第二段盘山回弯", "to": "暗之精灵石（大）",
          "steps": ["经过石拱，再看到主路转右时，改走左侧短岔到岩边。"],
          "sources": [{ "label": "Hrs-Game · 南诺斯利奇雪道、冰龙口与城前桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0609.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[61, 15], [51, 14], [43, 12]], "smooth": false, "label": "城桥西侧",
        "route": { "from": "城前短桥北头", "to": "SP恢复的李子组合",
          "steps": ["到诺斯利奇桥北头，向西沿贴桥小路开红箱。"],
          "sources": [{ "label": "Hrs-Game · 南诺斯利奇雪道、冰龙口与城前桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0609.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[61, 15], [72, 15], [84, 13]], "smooth": false, "label": "城桥东侧断柱",
        "route": { "from": "城前短桥北头", "to": "睡眠治疗药草",
          "steps": ["到诺斯利奇桥北头，向东走到断柱旁查看木箱。"],
          "sources": [{ "label": "Hrs-Game · 南诺斯利奇雪道、冰龙口与城前桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0609.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[61, 23], [61, 15]], "smooth": false, "label": "诺斯利奇城前短桥",
        "route": { "from": "城桥南头", "to": "城桥北头",
          "steps": ["从城下存档点上行到桥头，步行过桥进入城门一侧。"],
          "sources": [{ "label": "Hrs-Game · 南诺斯利奇雪道、冰龙口与城前桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0609.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[61, 15], [61, 6]], "smooth": false, "label": "城门前短路",
        "route": { "from": "城桥北头", "to": "诺斯利奇",
          "steps": ["续向北进城，桥东西两侧各有一只宝箱。"],
          "sources": [{ "label": "Hrs-Game · 南诺斯利奇雪道、冰龙口与城前桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0609.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [64, 69], "to": "w_stillsnow_wilds", "label": "往西史迪尔斯诺雪道", "dir": "南", "lp": "l" },
      { "kind": "exit", "at": [61, 6], "to": "northreach", "label": "往诺斯利奇", "dir": "北", "lp": "r" },
      { "kind": "exit", "at": [7, 57], "to": "maw_of_the_ice_dragon", "label": "冰龙口入口", "dir": "西", "lp": "t" },
      { "kind": "danger", "at": [54, 63], "label": "雷普塔利欧斯×2（首次必遇）", "lp": "b" },
      { "kind": "chest", "at": [110, 40], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [23, 32], "tr": [1], "lp": "r" },
      { "kind": "chest_red", "at": [43, 12], "tr": [3], "note": "SP恢复的李子组合：通往诺斯利奇的桥正西侧。", "lp": "l" },
      { "kind": "chest", "at": [84, 13], "tr": [2], "note": "睡眠治疗药草：桥东侧断柱旁。", "lp": "r" },
      { "kind": "save", "at": [61, 34], "label": "城下存档点", "lp": "t" },
      { "kind": "landmark", "at": [35, 61], "label": "诺斯利奇路标", "lp": "b", "navigation": "signpost" }
    ],
    "sources": [
      { "label": "Hrs-Game · 南诺斯利奇雪道、冰龙口与城前桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0609.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇进城路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" },
      { "label": "ArrPeeGeeZ · 冰龙口入口所在雪道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }
    ],
    "reviewNote": "按资料图示保留盘山折返，桥下谷地仅作高度示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [35, 61], "roads": [0, 1], "note": "低处路标。西口通冰龙口，主路继续盘山往城门。" },
      { "label": "B", "at": [61, 15], "roads": [4, 5, 6, 7], "note": "城桥北头。东西两侧的箱分别到小路尽头和断柱旁。" }
    ]
  },
  "maw_of_the_ice_dragon": {
    "theme": "cave",
    "size": [120, 68],
    "note": "从东侧入口沿外圈绕到第四支火把，向右的坡路连着紫箱和李子箱。主路继续往西，穿过第六支火把一带后转北；隐藏坡道从主路下方通过。西端洞室是恐狼巢穴。",
    "zones": [
      { "kind": "room", "rect": [98, 14, 19, 12], "label": "洞口" },
      { "kind": "room", "rect": [3, 40, 20, 15], "label": "恐狼巢穴" },
      { "kind": "rock", "rect": [21, 15, 13, 9] },
      { "kind": "rock", "rect": [93, 46, 16, 9] },
      { "kind": "ice", "rect": [69, 27, 15, 8] }
    ],
    "paths": [
      { "kind": "main", "pts": [[115, 20], [103, 20], [93, 20], [86, 15], [77, 15], [70, 22], [76, 30], [75, 37], [68, 44], [65, 44]], "smooth": false, "label": "洞口到第六支火把",
        "route": { "from": "东侧洞口", "to": "第六支火把东侧",
          "steps": ["进洞先存档，沿西向主路绕至第三、第四支火把，再往深处找到第六支火把。"],
          "sources": [{ "label": "Hrs-Game · 冰龙口洞室、坡道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0610.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 冰龙口实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }]
        }
      },
      { "kind": "minor", "pts": [[14, 47], [14, 39]], "smooth": false, "label": "巢穴里端",
        "route": { "from": "恐狼洞室", "to": "禁忌短剑",
          "steps": ["击败恐狼后进入洞室里侧取箱。"],
          "sources": [{ "label": "Hrs-Game · 冰龙口洞室、坡道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0610.html" }, { "label": "ArrPeeGeeZ · 冰龙口实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }]
        }
      },
      { "kind": "stairs", "pts": [[76, 30], [79, 36], [85, 38], [85, 47]], "smooth": false, "label": "四号火把右岔南坡",
        "route": { "from": "第四支火把", "to": "SP恢复的李子（大）",
          "steps": ["从第四支火把向右进岔口，到分岔走南侧坡路取箱。"],
          "sources": [{ "label": "Hrs-Game · 冰龙口洞室、坡道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0610.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 冰龙口实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }]
        }
      },
      { "kind": "stairs", "pts": [[86, 15], [88, 21]], "smooth": false, "label": "三号火把右坡",
        "route": { "from": "第三支火把", "to": "30000叶",
          "steps": ["从第三支火把右边的斜坡下去，在回弯里开箱。"],
          "sources": [{ "label": "Hrs-Game · 冰龙口洞室、坡道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0610.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 冰龙口实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }]
        }
      },
      { "kind": "stairs", "pts": [[85, 38], [94, 40]], "smooth": false, "label": "四号火把右岔紫箱",
        "route": { "from": "第四支火把右岔", "to": "金钢合金帽",
          "steps": ["在第四支火把右岔再取右侧下坡，需泰里翁开紫箱。"],
          "sources": [{ "label": "Hrs-Game · 冰龙口洞室、坡道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0610.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 冰龙口实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }]
        }
      },
      { "kind": "stairs", "pts": [[51, 31], [40, 26], [45, 20]], "smooth": false, "label": "七号火把左岔北坡",
        "route": { "from": "第七支火把", "to": "HP/SP恢复的果酱",
          "steps": ["从第七支火把左侧下坡，沿北侧小路折回高处取箱。"],
          "sources": [{ "label": "Hrs-Game · 冰龙口洞室、坡道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0610.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 冰龙口实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }]
        }
      },
      { "kind": "hidden", "pts": [[55, 44], [49, 49], [49, 53], [54, 54], [59, 51], [59, 41], [62, 39], [63, 49], [59, 57]], "smooth": false, "label": "六号火把下方的岩壁暗坡",
        "route": { "from": "第六支火把", "to": "睡眠耐性石",
          "steps": ["走第六支火把左边的下坡。", "到似乎断掉的地方回头贴岩壁，穿低处暗坡开箱。"],
          "caution": "从主路下方经过；没有直连。",
          "sources": [{ "label": "Hrs-Game · 冰龙口洞室、坡道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0610.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 冰龙口实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }]
        }
      },
      { "kind": "stairs", "pts": [[57, 22], [61, 24]], "smooth": false, "label": "七号火把北岔右坡",
        "route": { "from": "第七支火把北侧", "to": "暗之精灵石（特大）",
          "steps": ["过第七支火把向北，走右侧上坡到箱前。"],
          "sources": [{ "label": "Hrs-Game · 冰龙口洞室、坡道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0610.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 冰龙口实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }]
        }
      },
      { "kind": "main", "pts": [[65, 44], [59, 44], [57, 44]], "smooth": false, "label": "岩壁暗坡上方",
        "route": { "from": "第六支火把东侧", "to": "第六支火把左岔",
          "steps": ["沿主路上层走过下方的暗坡，到下层支路入口。"],
          "sources": [{ "label": "Hrs-Game · 冰龙口洞室、坡道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0610.html" }, { "label": "ArrPeeGeeZ · 冰龙口实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }]
        }
      },
      { "kind": "main", "pts": [[57, 44], [55, 44], [49, 39], [46, 34], [51, 31], [66, 35], [57, 22], [41, 28], [36, 39], [29, 45], [22, 47], [14, 47]], "smooth": false, "label": "第七支火把到恐狼洞室",
        "route": { "from": "第六支火把左岔", "to": "恐狼洞室",
          "steps": ["绕过岩台，在第七支火把附近折向西，再从西侧存档点进恐狼房。"],
          "sources": [{ "label": "Hrs-Game · 冰龙口洞室、坡道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0610.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 冰龙口实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [115, 20], "to": "s_northreach_wilds", "label": "洞口（往南诺斯利奇雪道）", "dir": "东", "lp": "l" },
      { "kind": "chest", "at": [85, 47], "tr": [5], "lp": "r" },
      { "kind": "chest_red", "at": [88, 21], "tr": [2], "lp": "b" },
      { "kind": "chest_purple", "at": [94, 40], "tr": [0], "note": "需盗贼开锁，金钢合金帽。", "lp": "r" },
      { "kind": "chest_red", "at": [45, 20], "tr": [3], "lp": "t" },
      { "kind": "chest_red", "at": [59, 57], "tr": [4], "lp": "b" },
      { "kind": "chest", "at": [61, 24], "tr": [6], "lp": "t" },
      { "kind": "boss", "at": [14, 47], "label": "恐狼", "note": "可选Boss，10盾、带战狼随从，弱枪、斧、风。", "lp": "t" },
      { "kind": "chest_red", "at": [14, 39], "tr": [1], "label": "禁忌短剑（最深处）", "lp": "t" },
      { "kind": "danger", "at": [62, 44], "label": "战狼/雪豹群（练级点）", "lp": "b" },
      { "kind": "save", "at": [103, 20], "label": "入口存档点", "lp": "t" },
      { "kind": "save", "at": [29, 45], "label": "恐狼前存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 冰龙口洞室、坡道与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0610.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 冰龙口实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-maw-of.html" }
    ],
    "reviewNote": "火把按宝箱攻略编号。跨越位置示意，隐藏坡口与上层行路分开。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [76, 30], "roads": [0, 2], "note": "第四支火把右岔，通紫箱和李子箱。" },
      { "label": "B", "at": [85, 38], "roads": [2, 4], "note": "南坡通李子箱，右坡紫箱需泰里翁。" },
      { "label": "C", "at": [55, 44], "roads": [6, 9], "note": "第六支火把左侧下坡可到暗坡入口。" }
    ],
    "crossings": [
      { "at": [59, 44], "over": 8, "under": 6, "note": "从第六支火把左侧绕到岩壁暗坡，由主路下方通过。", "labelAt": [65, 49] }
    ]
  },
  "northreach": {
    "theme": "city",
    "size": [145, 82],
    "note": "从南门进城，左侧道具店旁有守门民居，右侧是酒馆。城中向北上坡进武器防具店一带，最右的民居有红箱。东侧通往废教会区域。",
    "zones": [
      { "kind": "house", "rect": [7, 38, 19, 13], "label": "守门民居" },
      { "kind": "building", "rect": [25, 52, 14, 8], "label": "道具店" },
      { "kind": "building", "rect": [39, 46, 22, 11], "label": "旅店" },
      { "kind": "building", "rect": [74, 43, 23, 10], "label": "酒馆" },
      { "kind": "building", "rect": [60, 19, 21, 10], "label": "武器防具店" },
      { "kind": "house", "rect": [43, 10, 17, 10] },
      { "kind": "house", "rect": [108, 23, 19, 11], "label": "最东民居" },
      { "kind": "house", "rect": [15, 65, 17, 9] },
      { "kind": "plaza", "rect": [59, 46, 14, 13] },
      { "kind": "cliff", "rect": [109, 3, 31, 11] }
    ],
    "paths": [
      { "kind": "main", "pts": [[53, 77], [53, 68], [54, 60], [60, 55]], "smooth": false, "label": "南门上坡",
        "route": { "from": "南诺斯利奇雪道", "to": "中央街口",
          "steps": ["从南门经门卫与下街坡口到中央街口。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }, { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "main", "pts": [[60, 55], [48, 56], [37, 59], [32, 59], [25, 57]], "smooth": false, "label": "西侧旅店和道具店街",
        "route": { "from": "中央街口", "to": "西侧道具店",
          "steps": ["从中央街口向西，经过旅店和道具店。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }, { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "main", "pts": [[60, 55], [73, 55], [86, 55], [98, 54], [109, 49], [119, 38], [126, 40], [139, 40]], "smooth": false, "label": "东街至废教会",
        "route": { "from": "中央街口", "to": "废教会地面区",
          "steps": ["从中央街口朝酒馆一侧向东，沿东街去废教会方向。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }, { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 55], [87, 51], [81, 47]], "smooth": false, "label": "酒馆门内左下角",
        "route": { "from": "酒馆门口", "to": "达人的大弓",
          "steps": ["进东侧酒馆，沿屋内向左下角走，让泰里翁开紫箱。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "minor", "pts": [[25, 57], [21, 51], [17, 42]], "smooth": false, "label": "道具店左侧守门屋",
        "route": { "from": "道具店以西", "to": "20000叶",
          "steps": ["由道具店往左到民居门口。", "先挑战或唆使击败强度6镇民，泰里翁开屋内紫箱。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "minor", "pts": [[48, 56], [47, 64]], "smooth": false, "label": "旅店前小路",
        "route": { "from": "旅店门口", "to": "迈尔斯",
          "steps": ["到西侧旅店附近，查看门口下方的迈尔斯。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }]
        }
      },
      { "kind": "minor", "pts": [[54, 60], [42, 66], [28, 68], [18, 67]], "smooth": false, "label": "下街西边民居",
        "route": { "from": "南门与中央街口之间", "to": "欧根夫妇旧宅",
          "steps": ["从南门附近往西，沿下街走到旧宅所在的一侧。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }]
        }
      },
      { "kind": "minor", "pts": [[119, 38], [119, 27]], "smooth": false, "label": "城区东端民居",
        "route": { "from": "东侧上街", "to": "HP/SP恢复的果酱",
          "steps": ["到城区上街最右侧的民居，进门开屋内红箱。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "stairs", "pts": [[60, 55], [62, 46], [61, 38], [67, 33]], "smooth": false, "label": "中央街上北坡",
        "route": { "from": "中央街口", "to": "上层与武器防具店",
          "steps": ["从中央街口向北爬坡，进上层街往武器防具店方向。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }, { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "minor", "pts": [[67, 33], [58, 31], [52, 24], [48, 19], [50, 14]], "smooth": false, "label": "上街西侧民居",
        "route": { "from": "武器店附近", "to": "上层西侧民宅区",
          "steps": ["从武器防具店一侧向西，到守门民居；进屋可向镇民取得盗窃诀窍。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }, { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "main", "pts": [[67, 33], [69, 27], [82, 28], [93, 32], [105, 34], [119, 38]], "smooth": false, "label": "上街东侧与旅行作家",
        "route": { "from": "上街武器防具店", "to": "东街出口前",
          "steps": ["由武器防具店前向东，沿上街经过旅行作家再到最东的民居。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }, { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [53, 77], "to": "s_northreach_wilds", "label": "南门", "dir": "南", "lp": "r" },
      { "kind": "exit", "at": [139, 40], "to": "lorn_cathedral", "label": "往废教会", "dir": "东", "lp": "l" },
      { "kind": "npc", "at": [52, 68], "label": "门卫", "npc": [3], "note": "探听得「新武器上架」，武器店追加龙之背心。", "lp": "t" },
      { "kind": "landmark", "at": [18, 67], "label": "欧根夫妇旧宅", "lp": "t" },
      { "kind": "chest_purple", "at": [81, 47], "tr": [0], "label": "达人的大弓", "note": "酒馆内左下角，泰里翁开锁。", "lp": "l" },
      { "kind": "npc", "at": [21, 51], "label": "民居门口町人", "note": "强度6，需先挑战/唆使击败才能进入左侧民居。", "lp": "b" },
      { "kind": "chest_purple", "at": [17, 42], "tr": [1], "label": "20000叶", "note": "先挑战或唆使击败强度6镇民，进屋后由泰里翁开锁。", "lp": "l" },
      { "kind": "inn", "at": [48, 56], "label": "旅店", "lp": "t" },
      { "kind": "npc", "at": [47, 64], "label": "迈尔斯（旅店下方）", "note": "支线「圣火骑士迈尔斯（3）」。", "lp": "b" },
      { "kind": "tavern", "at": [86, 55], "label": "酒馆", "npc": [0], "note": "墙上贴着泰里翁的通缉令。", "lp": "b" },
      { "kind": "weapon", "at": [69, 27], "label": "武器防具店", "note": "泰里翁第4章在店门口遭盗贼围攻。", "lp": "b" },
      { "kind": "item", "at": [32, 59], "label": "道具店", "lp": "b" },
      { "kind": "chest_red", "at": [119, 27], "tr": [2], "label": "HP/SP恢复的果酱", "note": "位于城区最右的民居内，上层街区向东。", "lp": "t" },
      { "kind": "hidden", "at": [28, 68], "tr": [3], "label": "城内隐藏物", "note": "HP/SP恢复的果酱、装有铜币的皮袋、复活的橄榄（大）、骑士盾、装有银币的皮袋：向酒馆客人、两名镇民、旅行者、贫穷男子打听/探查后出现，位置为示意。", "lp": "b" },
      { "kind": "landmark", "at": [50, 14], "label": "上层西侧民宅区", "lp": "t" },
      { "kind": "npc", "at": [48, 19], "label": "镇民（盗窃诀窍）", "npc": [7], "lp": "l" },
      { "kind": "npc", "at": [93, 32], "label": "旅行作家", "npc": [4], "lp": "r" },
      { "kind": "npc", "at": [119, 38], "label": "讲究的商人", "npc": [5], "note": "废教会入口附近，卖纪念之剑。", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 诺斯利奇、商店、住宅与废教会", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 泰里翁第4章诺斯利奇实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }
    ],
    "reviewNote": "诺斯利奇城区和独立的废教会地面区之间用出口相接，建筑内部箱位按文字攻略绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [60, 55], "roads": [0, 1, 2, 8], "note": "中央街口。西侧道具店，东侧酒馆，北坡通上层。" },
      { "label": "B", "at": [119, 38], "roads": [2, 7, 10], "note": "最东民居有红箱；东侧出口进入废教会地面区。" }
    ]
  },
  "lorn_cathedral": {
    "theme": "dungeon",
    "size": [156, 82],
    "note": "右侧是废教会地面与前半段石梯。前半段向西可从高处进入后半段，走下层岔道可先取壁龛里的箱。后半段从栏杆和火把处逐段下楼，最低处旁有通往三只宝箱的连续暗道；西端存档点之后是达留斯。",
    "zones": [
      { "kind": "room", "rect": [119, 3, 35, 15], "label": "废教会地面" },
      { "kind": "room", "rect": [73, 16, 72, 14], "label": "地下前半段" },
      { "kind": "room", "rect": [29, 37, 40, 10], "label": "地下后半段上入口" },
      { "kind": "room", "rect": [4, 42, 17, 18], "label": "达留斯" },
      { "kind": "wall", "rect": [77, 43, 12, 12] },
      { "kind": "wall", "rect": [20, 21, 16, 12] }
    ],
    "paths": [
      { "kind": "main", "pts": [[153, 8], [145, 8], [141, 13], [133, 14], [128, 16], [132, 20]], "smooth": false, "label": "废教会地面",
        "route": { "from": "诺斯利奇一侧", "to": "地下入口",
          "steps": ["从诺斯利奇北侧进废教会，走到入口建筑旁。"],
          "caution": "走下地下入口前可收两只地面箱。",
          "sources": [{ "label": "Hrs-Game · 诺斯利奇与废教会地面入口地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }]
        }
      },
      { "kind": "minor", "pts": [[141, 13], [143, 15]], "smooth": false, "label": "地面入口右侧",
        "route": { "from": "地面入口建筑", "to": "冰之精灵石（大）",
          "steps": ["从通往地下的入口建筑外向右，查看右侧短路尽端。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇与废教会地面入口地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[128, 16], [119, 14]], "smooth": false, "label": "地面上坡之前的支道",
        "route": { "from": "地面上坡前", "to": "SP恢复的李子（大）",
          "steps": ["到通往地下入口的上坡前，先进旁边的尽头小路。"],
          "sources": [{ "label": "Hrs-Game · 诺斯利奇与废教会地面入口地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[132, 20], [128, 23], [123, 26]], "smooth": false, "label": "换装后的地下楼梯",
        "route": { "from": "废教会地面", "to": "第一存档点",
          "steps": ["泰里翁第4章先取得进入据点所需的装束，再从教会入口下行至第一个存档点。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "main", "pts": [[123, 26], [112, 24], [108, 25], [102, 28], [101, 36], [110, 40], [122, 41], [128, 45], [121, 54], [111, 56], [101, 55], [91, 54], [83, 49], [79, 41], [79, 29], [76, 24]], "smooth": false, "label": "前半段石梯与雕像",
        "route": { "from": "第一存档点", "to": "双火把上楼岔口",
          "steps": ["由存档点往西，沿着栏杆下楼并向东到雕像前。", "从雕像往南再向西，经四号与五号火把之间的底层台阶到双火把岔口。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "hidden", "pts": [[62, 42], [50, 40], [42, 40]], "smooth": false, "label": "沿阳台穿隐藏门",
        "route": { "from": "后半段存档点", "to": "BP恢复的石榴（特大）",
          "steps": ["从后半段的上层入口经过存档点，先沿阳台去远端，在墙边转入隐藏门再下楼。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "hidden", "pts": [[79, 29], [79, 22], [87, 22]], "smooth": false, "label": "双火把雕像后的墙缝",
        "route": { "from": "前半段雕像双火把", "to": "魔力之剑",
          "steps": ["从双火把与雕像之间的楼梯上行，搜右侧墙缝进紫箱房。"],
          "caution": "需泰里翁开锁。",
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "minor", "pts": [[51, 50], [47, 54], [43, 53]], "smooth": false, "label": "两段楼梯后的地毯区",
        "route": { "from": "后半段第二段楼梯下", "to": "SP恢复的李子组合",
          "steps": ["后半段上层入口连下两段楼梯，到火旁拐入左侧铺地毯的区域。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "stairs", "pts": [[123, 26], [133, 29], [140, 28], [145, 34]], "smooth": false, "label": "首存档点右侧楼梯与后拱门",
        "route": { "from": "第一存档点", "to": "睡眠治疗药草",
          "steps": ["从第一存档点向右下楼，穿过后方拱门取箱。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "minor", "pts": [[108, 25], [108, 29]], "smooth": false, "label": "二号火把栏杆",
        "route": { "from": "前半段第二支火把", "to": "HP/SP恢复的果酱（1）",
          "steps": ["从第一个存档点往西，在第二支火把旁检查栏杆边，再沿主路下楼。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "stairs", "pts": [[76, 24], [68, 31], [66, 39], [62, 42]], "smooth": false, "label": "西侧上层过渡楼梯",
        "route": { "from": "前半段西侧双火把", "to": "后半段上层存档点",
          "steps": ["到前半段最西侧走上行梯，进入后半段上层存档点旁。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "main", "pts": [[62, 42], [57, 45], [51, 50], [47, 59], [41, 65], [30, 65], [22, 64], [17, 58], [11, 55], [11, 50], [11, 44]], "smooth": false, "label": "后半段下楼到达留斯",
        "route": { "from": "后半段上层存档点", "to": "达留斯",
          "steps": ["从后半段上层逐段走楼梯下到底，从西侧通路绕向北，经过最终存档点后到达留斯。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "stairs", "pts": [[111, 56], [102, 62], [104, 68]], "smooth": false, "label": "四号与五号火把之间的底层台阶",
        "route": { "from": "前半段最下层台阶", "to": "闪光避邪符",
          "steps": ["沿前半段主路下到最底的楼梯，箱在第四与第五支火把之间。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "hidden", "pts": [[23, 37], [26, 29], [37, 25]], "smooth": false, "label": "暗道里的右侧坡",
        "route": { "from": "果酱房后方暗门", "to": "宵暗避邪符",
          "steps": ["取完古董回到暗门，一直贴右侧走隐藏坡，折回较高处取箱。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "stairs", "pts": [[30, 65], [29, 56], [23, 48], [23, 37], [19, 34], [14, 36]], "smooth": false, "label": "最下层北梯与隐藏拱门",
        "route": { "from": "后半段最下层", "to": "HP/SP恢复的果酱（2）",
          "steps": ["从后半段最下层走北面的楼梯，穿门左转，再上楼后走到HP/SP恢复的果酱箱。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "stairs", "pts": [[128, 45], [136, 43], [143, 47], [139, 51]], "smooth": false, "label": "第三支火把后右转楼梯",
        "route": { "from": "雕像右侧三号火把", "to": "冰之精灵石（特大）",
          "steps": ["从第三支火把处下楼，顺楼梯向右，查看尽头墙后的箱。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "hidden", "pts": [[23, 37], [26, 40], [30, 40]], "smooth": false, "label": "果酱箱右壁暗道",
        "route": { "from": "果酱房后方暗门", "to": "古董",
          "steps": ["从后半段的果酱箱回到拱门，贴右墙进暗路，走到尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      },
      { "kind": "stairs", "pts": [[76, 24], [74, 51], [67, 65], [62, 69], [50, 69]], "smooth": false, "label": "下层入口与壁龛",
        "route": { "from": "前半段西侧双火把", "to": "睡眠耐性石",
          "steps": ["到前半段最西侧先走下行楼梯，进后半段较低入口旁改成壁龛的房间。", "取箱后回到西侧分岔，走上行梯到主路。"],
          "sources": [{ "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [153, 8], "to": "northreach", "label": "教会正门（往诺斯利奇）", "dir": "东", "lp": "l" },
      { "kind": "chest", "at": [143, 15], "tr": [8], "label": "冰之精灵石（大）", "lp": "b" },
      { "kind": "chest", "at": [119, 14], "tr": [8], "label": "SP恢复的李子（大）", "lp": "l" },
      { "kind": "stairs", "at": [132, 20], "label": "地下入口", "lp": "l", "note": "进入前需推进泰里翁第4章并完成换装。" },
      { "kind": "chest", "at": [42, 40], "tr": [3], "lp": "t" },
      { "kind": "chest_purple", "at": [87, 22], "tr": [0], "label": "魔力之剑", "note": "需盗贼开锁。", "lp": "r" },
      { "kind": "chest_red", "at": [43, 53], "tr": [4], "label": "SP恢复的李子组合", "lp": "t" },
      { "kind": "chest_red", "at": [108, 29], "tr": [5], "label": "HP/SP恢复的果酱（1）", "lp": "l" },
      { "kind": "chest_red", "at": [104, 68], "tr": [1], "label": "闪光避邪符", "lp": "b" },
      { "kind": "chest_red", "at": [37, 25], "tr": [2], "label": "宵暗避邪符", "lp": "b" },
      { "kind": "chest_red", "at": [14, 36], "tr": [5], "label": "HP/SP恢复的果酱（2）", "lp": "t" },
      { "kind": "chest", "at": [139, 51], "tr": [6], "lp": "b" },
      { "kind": "chest_red", "at": [30, 40], "tr": [7], "label": "古董", "lp": "b" },
      { "kind": "chest", "at": [145, 34], "tr": [9], "label": "睡眠治疗药草", "lp": "l" },
      { "kind": "chest_red", "at": [50, 69], "tr": [10], "label": "睡眠耐性石", "lp": "b" },
      { "kind": "save", "at": [123, 26], "label": "第一个存档点", "lp": "t" },
      { "kind": "save", "at": [11, 50], "label": "达留斯前存档点", "note": "从后半段最下层沿西侧通路向北即到。", "lp": "l" },
      { "kind": "boss", "at": [11, 44], "label": "达留斯", "note": "开场封锁道具，每次恢复后护盾+2。", "lp": "r" },
      { "kind": "save", "at": [62, 42], "label": "后半段存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 诺斯利奇与废教会地面入口地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0611.html" },
      { "label": "Hrs-Game · 废教会地下通道、宝箱与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0612.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 泰里翁第4章废教会地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_28.html" }
    ],
    "reviewNote": "按地面、前半段、后半段分区绘制。水面范围待核，图上只标攻略确认的步行路线与上下层连接。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [123, 26], "roads": [3, 4, 8], "note": "第一存档点。向右下楼开药草箱，向西经栏杆下楼。" },
      { "label": "B", "at": [76, 24], "roads": [4, 10, 17], "note": "前半段西侧。上行去后半段存档点，下行去壁龛红箱。" },
      { "label": "C", "at": [62, 42], "roads": [5, 10, 11], "note": "后半段存档点。沿阳台取石榴，楼梯通往下层。" },
      { "label": "D", "at": [23, 37], "roads": [13, 14, 16], "note": "果酱箱与墙后暗路分开。向右折返后，一条暗道通古董箱，另一条暗坡上到护符。" }
    ]
  }
});
