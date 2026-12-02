OT2.addDetail("sunlands", {
  "sunshade": {
    "theme": "town",
    "size": [111, 71],
    "note": "南桑谢德沙道从镇口进城。中央台阶上到酒馆，西街经旅店、道具店到地下道口，西侧台阶上到阳台可见莉亚与明星舞娘。东侧下街有人看守的民家和武器店。酒馆室内在图中展开，进门后走室内左阶取HP恢复的葡萄。",
    "zones": [
      { "kind": "building", "rect": [68, 5, 36, 25], "label": "酒馆室内" },
      { "kind": "house", "rect": [24, 38, 11, 9], "label": "旅店" },
      { "kind": "building", "rect": [12, 36, 10, 9], "label": "道具店" },
      { "kind": "building", "rect": [33, 43, 11, 8], "label": "舞娘宿舍" },
      { "kind": "building", "rect": [73, 37, 11, 10], "label": "武器店" },
      { "kind": "house", "rect": [57, 38, 11, 10], "label": "守门民家" },
      { "kind": "house", "rect": [87, 41, 15, 12] },
      { "kind": "cliff", "poly": [[4, 3], [54, 3], [60, 8], [55, 16], [42, 16], [33, 10], [21, 14], [5, 9]], "label": "巨岩岩檐" }
    ],
    "paths": [
      { "kind": "main", "pts": [[52, 64], [52, 56], [65, 54], [78, 55], [93, 55]], "smooth": false, "label": "桑谢德镇口下街",
        "route": { "from": "南桑谢德沙道", "to": "下街东段",
          "steps": ["从镇口往上到城内交汇处，再往右沿房屋前的下街走。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }]
        }
      },
      { "kind": "stairs", "pts": [[52, 56], [52, 42], [52, 30]], "smooth": false, "label": "中央台阶上到酒馆前",
        "route": { "from": "镇口街交汇 A", "to": "酒馆室外入口",
          "steps": ["到镇口街交汇处，正面上台阶到酒馆。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }]
        }
      },
      { "kind": "main", "pts": [[52, 30], [64, 29], [71, 22]], "smooth": false, "label": "酒馆门与室内大厅",
        "route": { "from": "酒馆室外入口", "to": "酒馆室内岔口 C",
          "steps": ["进中央台阶顶部的酒馆门，穿过门后进入酒馆室内。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }]
        }
      },
      { "kind": "main", "pts": [[52, 56], [41, 55], [30, 50], [18, 46], [8, 47], [8, 56]], "smooth": false, "label": "西街通向桑谢德地下道",
        "route": { "from": "镇口街交汇 A", "to": "桑谢德地下道入口",
          "steps": ["从镇口交汇处向左，过旅店前的小巷，再穿过用品店附近的西街。", "沿西街尽头向下转进地下道。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }]
        }
      },
      { "kind": "minor", "pts": [[30, 50], [29, 45], [26, 43]], "smooth": false, "label": "西街旅店小巷",
        "route": { "from": "西街", "to": "旅店",
          "steps": ["从中央街往西，下街与用品店之间的小巷可进旅店。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }]
        }
      },
      { "kind": "stairs", "pts": [[18, 46], [17, 36], [25, 33], [26, 22], [34, 20]], "smooth": false, "label": "西北上楼梯到阳台",
        "route": { "from": "西侧岔口 B", "to": "明星舞娘和莉亚",
          "steps": ["走西街到靠近用品店处，沿后面的台阶进入西北阳台区。", "莉亚和明星舞娘都在这一带，与各自对象交谈。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }, { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[41, 55], [39, 50], [37, 46]], "smooth": false, "label": "舞娘宿舍门口",
        "route": { "from": "西街东段", "to": "舞娘宿舍",
          "steps": ["沿西街找宿舍入口；部分章节会触发进入宿舍的剧情。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }, { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }]
        }
      },
      { "kind": "stairs", "pts": [[65, 54], [72, 50], [77, 46]], "smooth": false, "label": "下街上阶往武器店",
        "route": { "from": "东段下街", "to": "武器店",
          "steps": ["沿下街向右，在民居一带找通向上面武器店的台阶。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }]
        }
      },
      { "kind": "minor", "pts": [[65, 54], [63, 48], [61, 43]], "smooth": false, "label": "镇口下街进守门民家",
        "route": { "from": "下街东段", "to": "传统舞娘衣服",
          "steps": ["镇口进去朝右找门前站人的民家。", "挑战或唆使击败门前镇民后进屋开红箱。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[71, 22], [73, 14], [79, 9]], "smooth": false, "label": "酒馆里上左面楼梯",
        "route": { "from": "酒馆室内岔口 C", "to": "HP恢复的葡萄",
          "steps": ["进入酒馆后取左手边的台阶。", "沿上面木道走到尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[71, 22], [84, 22], [91, 17]], "smooth": false, "label": "酒馆舞台侧幕",
        "route": { "from": "酒馆室内岔口 C", "to": "复活的橄榄（大）",
          "steps": ["先向西北阳台区的明星舞娘打听或探查，再进酒馆到舞台侧幕找发光处。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }]
        }
      },
      { "kind": "minor", "pts": [[84, 22], [96, 23], [99, 29]], "smooth": false, "label": "酒馆大厅右侧",
        "route": { "from": "酒馆大厅", "to": "魔咒长柄刀",
          "steps": ["先向离舞台最近的看板娘取得情报，再找酒馆内右侧的藏点。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }]
        }
      },
      { "kind": "minor", "pts": [[84, 22], [84, 15], [86, 11]], "smooth": false, "label": "酒馆内吧台",
        "route": { "from": "酒馆大厅", "to": "增强HP的坚果",
          "steps": ["向酒馆老板打听或探查后，到吧台附近调查。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }]
        }
      },
      { "kind": "minor", "pts": [[93, 55], [98, 54], [100, 49]], "smooth": false, "label": "下街东边的住宅",
        "route": { "from": "下街东段", "to": "住宅外巷",
          "steps": ["沿下街走到房屋边的短巷。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [52, 64], "to": "southern_sunshade_sands", "label": "城镇入口（往南桑谢德沙道）", "lp": "r", "dir": "南" },
      { "kind": "exit", "at": [8, 56], "to": "sunshade_catacombs", "label": "地下道入口", "lp": "r", "dir": "南" },
      { "kind": "npc", "at": [55, 56], "label": "入口的老人（诱惑助战）", "npc": [5], "lp": "b" },
      { "kind": "inn", "at": [26, 43], "label": "旅店", "lp": "r" },
      { "kind": "npc", "at": [24, 49], "label": "失忆的少女", "npc": [2], "lp": "b" },
      { "kind": "item", "at": [18, 41], "label": "道具店", "lp": "l" },
      { "kind": "npc", "at": [8, 47], "label": "老婆婆", "npc": [3], "lp": "t" },
      { "kind": "tavern", "at": [52, 30], "label": "酒馆入口", "lp": "l" },
      { "kind": "chest", "at": [79, 9], "tr": [1], "label": "HP恢复的葡萄（酒馆内）", "lp": "t" },
      { "kind": "hidden", "at": [91, 17], "tr": [4], "label": "复活的橄榄（大）（舞台侧幕）", "note": "对城西北的明星舞娘打听/探查后出现。", "lp": "r" },
      { "kind": "hidden", "at": [99, 29], "tr": [5], "label": "魔咒长柄刀（酒馆右下角）", "note": "对酒馆内离舞台最近的看板娘打听/探查（情报Lv8）后出现；位置为示意。", "lp": "b" },
      { "kind": "hidden", "at": [86, 11], "tr": [6], "label": "增强HP的坚果（吧台）", "note": "对酒馆内酒馆老板打听/探查（情报Lv10）后出现；位置为示意。", "lp": "t" },
      { "kind": "hidden", "at": [37, 46], "tr": [2], "label": "葡萄（大）（宿舍内）", "note": "对酒馆前的酒馆老板的部下打听/探查后出现；宝箱位置据攻略站在舞娘宿舍内（示意）。", "lp": "t" },
      { "kind": "weapon", "at": [77, 46], "label": "武器店", "lp": "t" },
      { "kind": "npc", "at": [80, 55], "label": "镇民（武器店新货）", "npc": [7], "lp": "b" },
      { "kind": "chest_red", "at": [61, 43], "tr": [0], "label": "传统舞娘衣服（上锁民家内）", "note": "城镇入口附近，需先对门前镇民（强度1）「挑战」获胜才能进屋；位置为示意。", "lp": "t" },
      { "kind": "npc", "at": [72, 51], "label": "酒馆老板的部下（武器店东南侧）", "npc": [0], "lp": "b" },
      { "kind": "npc", "at": [52, 37], "label": "醉酒的保镖", "npc": [6], "lp": "r" },
      { "kind": "npc", "at": [26, 22], "label": "明星舞娘", "npc": [4], "lp": "l" },
      { "kind": "hidden", "at": [25, 33], "tr": [3], "label": "放了银块的皮袋", "note": "对武器店东南侧门口的酒馆老板的部下（情报Lv8）打听/探查后出现；宝箱位置据攻略站在城西北一带（示意）。", "lp": "r" },
      { "kind": "npc", "at": [34, 20], "label": "四处游历的少女（莉亚）", "npc": [1], "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 桑谢德设施、街道与酒馆内室", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0200.html" },
      { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" },
      { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "镇口、室外街巷、酒馆入口和左阶葡萄按攻略图重排。隐藏物和镇民可随章节变化，室内各点按实走和情报记录提供相对位置。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [52, 56], "roads": [0, 1, 3], "note": "正前方台阶上酒馆，向西可去旅店、舞娘宿舍和地下道。", "labelAt": [47, 61] },
      { "label": "B", "at": [18, 46], "roads": [3, 5], "note": "西街向上通阳台，向左去地下道。", "labelAt": [14, 51] },
      { "label": "C", "at": [71, 22], "roads": [2, 9, 10], "note": "刚进酒馆的室内分岔，左手楼梯尽头有葡萄。", "labelAt": [68, 16] }
    ]
  },
  "sunshade_catacombs": {
    "theme": "dungeon",
    "size": [110, 70],
    "note": "桑谢德城西是入口，南桑谢德沙道是洞外出口。靠入口的存档点过去，台阶一上一下分两路。主路沿高处向西，经过石拱，到出口前的存档点与商人。耳环在原入口下方，要从深处存档点往南下到长廊，再绕回东侧拱门。",
    "zones": [
      { "kind": "room", "rect": [82, 6, 22, 15], "label": "桑谢德侧入口" },
      { "kind": "room", "rect": [17, 39, 21, 12], "label": "出口一侧存档区" },
      { "kind": "room", "rect": [21, 51, 67, 11], "label": "下层长廊" },
      { "kind": "room", "rect": [62, 40, 24, 7], "label": "入口下方的拱门" }
    ],
    "paths": [
      { "kind": "main", "pts": [[96, 11], [96, 24], [82, 24], [73, 24], [73, 15], [66, 15], [62, 22], [45, 22], [37, 22], [32, 28], [29, 35], [39, 35], [42, 41], [38, 48], [26, 48]], "smooth": false, "label": "桑谢德侧存档至沙道侧存档",
        "route": { "from": "城西入口", "to": "西侧深处存档点 B",
          "steps": ["进地下道后先到入口存档点，向左经过上下楼梯的岔口。", "走西侧较高的通道，过石拱后继续沿弯道向西，到旅行商人与出口前存档点。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德地下道与出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0201.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }]
        }
      },
      { "kind": "stairs", "pts": [[73, 24], [73, 34], [94, 34]], "smooth": false, "label": "入口正下方的葡萄",
        "route": { "from": "入口存档点西面的岔口 A", "to": "HP恢复的葡萄",
          "steps": ["从桑谢德侧存档点往左，到第一对楼梯。", "取向下的楼梯，沿下面的短路走到右端开箱。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德地下道与出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0201.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[37, 22], [45, 12], [62, 12]], "smooth": false, "label": "石拱后的上行台阶",
        "route": { "from": "第一段石拱西侧", "to": "暗之精灵石",
          "steps": ["沿高路穿过石拱后寻找向上的楼梯。", "登楼走到台阶上方右侧尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德地下道与出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0201.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[26, 48], [24, 57], [52, 58], [80, 57], [84, 53], [84, 43]], "smooth": false, "label": "出口一侧下行至入口下方",
        "route": { "from": "西侧深处存档点 B", "to": "城西入口下方的拱门 C",
          "steps": ["从旅行商人附近向南下楼梯，沿下层长廊往东。", "从石阶下面经过，走到最初入口正下方的拱门。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德地下道与出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0201.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[84, 43], [78, 43], [70, 43], [64, 43]], "smooth": false, "label": "拱门内左侧隐蔽通路",
        "route": { "from": "城西入口下方的拱门 C", "to": "体力耳环",
          "steps": ["进下方拱门后向左，沿墙走完隐蔽通路，直接打开红箱。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德地下道与出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0201.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[26, 48], [31, 46]], "smooth": false, "label": "旅行商人",
        "route": { "from": "西侧深处存档点 B", "to": "旅行商人",
          "steps": ["从深处存档点沿同层短路走向旅行商人。"],
          "sources": [{ "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }]
        }
      },
      { "kind": "minor", "pts": [[38, 48], [44, 46], [48, 37]], "smooth": false, "label": "深处存档点右侧的李子",
        "route": { "from": "出口前存档点右侧岔口", "to": "SP恢复的李子",
          "steps": ["从出口前存档点向右，绕到楼梯另一侧的小平台，开普通宝箱。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德地下道与出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0201.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[26, 48], [20, 48], [15, 56], [8, 54], [3, 53]], "smooth": false, "label": "从深处存档点上行出洞",
        "route": { "from": "西侧深处存档点 B", "to": "南桑谢德沙道",
          "steps": ["经过旅行商人与存档点，取西侧上行台阶走到洞外。"],
          "caution": "普里姆萝洁第1章的赫尔根尼修战在洞外触发。",
          "sources": [{ "label": "Hrs-Game · 桑谢德地下道与出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0201.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [96, 11], "to": "sunshade", "label": "往桑谢德（城西）", "lp": "l", "dir": "北" },
      { "kind": "exit", "at": [3, 53], "to": "southern_sunshade_sands", "label": "出口（往南桑谢德沙道）", "lp": "b", "dir": "西" },
      { "kind": "gate", "at": [10, 54], "label": "告示牌（第1章前封锁）", "lp": "t" },
      { "kind": "chest", "at": [94, 34], "tr": [0], "label": "HP恢复的葡萄", "lp": "r" },
      { "kind": "landmark", "at": [48, 22], "label": "石拱", "lp": "t" },
      { "kind": "chest", "at": [62, 12], "tr": [1], "label": "暗之精灵石", "note": "穿过石拱后上楼梯（经过时可隐约看到）。", "lp": "t" },
      { "kind": "landmark", "at": [84, 43], "label": "拱门", "lp": "r" },
      { "kind": "chest_red", "at": [64, 43], "tr": [3], "label": "体力耳环", "note": "从深处存档点下楼绕到原入口下方，再从拱门内往左贴墙。普里姆萝洁独自即可打开红箱。", "lp": "l" },
      { "kind": "danger", "at": [43, 35], "label": "光精灵（弱暗）", "lp": "r" },
      { "kind": "save", "at": [26, 48], "label": "出口前存档点", "lp": "b" },
      { "kind": "peddler", "at": [31, 46], "label": "旅行商人", "npc": [0], "lp": "t" },
      { "kind": "chest", "at": [48, 37], "tr": [2], "label": "SP恢复的李子", "note": "存档点右侧，楼梯的另一侧。", "lp": "r" },
      { "kind": "save", "at": [93, 24], "label": "入口存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 桑谢德地下道与出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0201.html" },
      { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "桑谢德侧与沙道侧存档点、拱门、台阶和耳环绕路已对照。末段以攻略图的前后关系表示。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [73, 24], "roads": [0, 1], "note": "入口存档点左侧，高处走石拱，低处取HP恢复的葡萄。", "labelAt": [73, 29] },
      { "label": "B", "at": [26, 48], "roads": [0, 3, 5, 7], "note": "商人旁分岔：上西侧台阶出洞，往南下去可绕回入口下方。", "labelAt": [20, 41] }
    ]
  },
  "southern_sunshade_sands": {
    "theme": "desert",
    "size": [118, 65],
    "note": "从西端接南库利亚布鲁克川道，沿沙地到东端接东桑谢德沙道。桑谢德入口在北侧，入口西面靠岩有地下道门及存档点；第1章从地下道出来后在外面迎战。三个箱分别在西北、地下道南侧和桑谢德入口南面矮石柱后。",
    "zones": [
      { "kind": "rock", "poly": [[33, 31], [42, 26], [46, 28], [46, 38], [54, 38], [60, 35], [65, 39], [64, 44], [49, 45], [40, 40]], "label": "中央岩石" },
      { "kind": "cliff", "rect": [69, 2, 13, 12], "label": "桑谢德岩壁" },
      { "kind": "rock", "rect": [85, 34, 4, 4], "label": "矮石柱" },
      { "kind": "sand", "poly": [[9, 48], [32, 49], [45, 56], [77, 57], [100, 62], [8, 62]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[4, 47], [24, 47], [39, 48], [53, 53], [69, 52], [82, 51], [96, 56], [112, 58]], "smooth": false, "label": "从南库利亚布鲁克川道横穿沙地",
        "route": { "from": "南库利亚布鲁克川道", "to": "东桑谢德沙道",
          "steps": ["从西口东行，沿开阔沙地南缘经过石块与城镇下方路口。", "沿石墙绕向东端的出口。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德南、东沙道地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }]
        }
      },
      { "kind": "minor", "pts": [[69, 52], [68, 37], [62, 29], [53, 27], [49, 34]], "smooth": false, "label": "沿岩绕向地下道口与存档点",
        "route": { "from": "桑谢德南面的岔口 A", "to": "桑谢德地下道出口",
          "steps": ["从桑谢德镇口往西，绕到存档点旁。", "过存档点后贴岩转入地下道在沙道一侧的门。"],
          "caution": "赫尔根尼修战在第1章的洞外触发。",
          "sources": [{ "label": "Hrs-Game · 桑谢德南、东沙道地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }]
        }
      },
      { "kind": "main", "pts": [[69, 52], [73, 39], [80, 25], [85, 9]], "smooth": false, "label": "向北上坡回桑谢德",
        "route": { "from": "桑谢德南面的岔口 A", "to": "桑谢德",
          "steps": ["沿沙地折向北，朝桑谢德入口处的岩壁，上坡到城门。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德南、东沙道地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }]
        }
      },
      { "kind": "minor", "pts": [[73, 39], [80, 34], [87, 30]], "smooth": false, "label": "镇口南面的矮石柱后",
        "route": { "from": "桑谢德入口下方", "to": "旧硬币",
          "steps": ["走出桑谢德城门后直向南，查看一根矮石柱后方的红箱。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德南、东沙道地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[24, 47], [24, 36], [19, 28]], "smooth": false, "label": "西口以北去西北角",
        "route": { "from": "南库利亚布鲁克川道入口内", "to": "SP恢复的李子",
          "steps": ["从南库利亚布鲁克川道进图，沿左边岩地朝北至西北角，到边缘开箱。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德南、东沙道地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[39, 48], [34, 44]], "smooth": false, "label": "地下道南面的草药",
        "route": { "from": "西段沙地", "to": "混乱治疗药草",
          "steps": ["沿地图西南侧检查地下道在沙地的出口以南。", "在能看到存档点作为背景的位置找草药箱。"],
          "sources": [{ "label": "Hrs-Game · 桑谢德南、东沙道地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [4, 47], "to": "riverlands/south_clearbrook_traverse", "label": "往南库利亚布鲁克川道", "lp": "b", "dir": "西" },
      { "kind": "exit", "at": [49, 34], "to": "sunshade_catacombs", "label": "桑谢德地下道出口", "lp": "b", "dir": "东" },
      { "kind": "exit", "at": [85, 9], "to": "sunshade", "label": "往桑谢德", "lp": "l", "dir": "北" },
      { "kind": "exit", "at": [112, 58], "to": "eastern_sunshade_sands", "label": "往东桑谢德沙道", "lp": "t", "dir": "东" },
      { "kind": "boss", "at": [52, 29], "label": "赫尔根尼修（第1章）", "lp": "t" },
      { "kind": "npc", "at": [76, 52], "label": "受伤的旅人（克里斯）", "npc": [0], "lp": "t" },
      { "kind": "chest_red", "at": [87, 30], "tr": [0], "lp": "r", "note": "桑谢德正南，矮石柱后" },
      { "kind": "chest", "at": [19, 28], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [34, 44], "tr": [2], "lp": "l" },
      { "kind": "save", "at": [56, 28], "label": "地下道外存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 桑谢德南、东沙道地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" },
      { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 普里姆萝洁第1章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses.html" }
    ],
    "reviewNote": "主路是开阔沙地中的推荐走线；西端草药、李子、旧硬币及地下道口的位置依地图与寻宝描述。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [69, 52], "roads": [0, 1, 2], "note": "向北上坡去桑谢德，向内绕岩至地下道存档点。", "labelAt": [68, 58] }
    ]
  },
  "eastern_sunshade_sands": {
    "theme": "desert",
    "size": [119, 74],
    "note": "东桑谢德沙道中部可由岩石岛的路牌辨位。西北去砂笛洞窟，旁边两箱分别在洞左和东侧落沙拱门。越过路牌往东过存档点接山道，往南接北威尔斯宾克；另一箱就在路牌附近。",
    "zones": [
      { "kind": "cliff", "poly": [[20, 4], [46, 4], [48, 11], [43, 17], [30, 16], [20, 21]], "label": "砂笛洞窟岩壁" },
      { "kind": "rock", "rect": [54, 30, 19, 8], "label": "岩石岛" },
      { "kind": "cliff", "rect": [57, 11, 16, 9], "label": "落沙石拱" },
      { "kind": "sand", "poly": [[3, 55], [29, 53], [43, 58], [44, 69], [12, 67]], "label": "沙地" }
    ],
    "paths": [
      { "kind": "main", "pts": [[5, 45], [25, 45], [39, 47], [59, 45], [73, 42], [88, 42], [101, 40], [113, 36]], "smooth": false, "label": "沿中段岩石走向鹅卵石村山道",
        "route": { "from": "南桑谢德沙道", "to": "南鹅卵石村山道",
          "steps": ["从西口进入开阔沙地，朝东找到岩石岛上的路牌。", "继续东行，经过右侧存档点和东北岩壁间的出口。"],
          "sources": [{ "label": "Hrs-Game · 东桑谢德沙道、洞口和路牌", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }]
        }
      },
      { "kind": "minor", "pts": [[39, 47], [39, 31], [46, 21], [51, 12]], "smooth": false, "label": "沿西北壁到砂笛洞窟",
        "route": { "from": "沙地中部西侧岔口 A", "to": "砂笛洞窟",
          "steps": ["沿西侧沙地向北，找岩壁开口；洞口左边是雷之精灵石，右侧远一些有落沙拱门。"],
          "sources": [{ "label": "Hrs-Game · 东桑谢德沙道、洞口和路牌", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[73, 42], [68, 52], [63, 58], [61, 68]], "smooth": false, "label": "中部路牌向南去威尔斯宾克",
        "route": { "from": "路牌一带的岔口 B", "to": "北威尔斯宾克沙道",
          "steps": ["从岩石岛的路牌往南，沿沙地南端出口转入北威尔斯宾克沙道。"],
          "caution": "北威尔斯宾克危险度较高。",
          "sources": [{ "label": "Hrs-Game · 东桑谢德沙道、洞口和路牌", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }]
        }
      },
      { "kind": "minor", "pts": [[73, 42], [77, 36]], "smooth": false, "label": "路牌旁凹处的葡萄",
        "route": { "from": "路牌一带的岔口 B", "to": "HP恢复的葡萄",
          "steps": ["从南鹅卵石村山道入口向西，到中央岩石岛和路牌旁找箱。"],
          "sources": [{ "label": "Hrs-Game · 东桑谢德沙道、洞口和路牌", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[59, 45], [61, 31], [65, 22]], "smooth": false, "label": "洞口以东的落沙拱门",
        "route": { "from": "沙地中段", "to": "复活的橄榄",
          "steps": ["砂笛洞口往东，找石拱上垂落的沙瀑。", "在拱门下方找普通宝箱。"],
          "sources": [{ "label": "Hrs-Game · 东桑谢德沙道、洞口和路牌", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[39, 31], [36, 22], [34, 16]], "smooth": false, "label": "砂笛洞窟左侧",
        "route": { "from": "洞口外的北向岔口", "to": "雷之精灵石",
          "steps": ["在砂笛洞口前转向左，贴西北岩壁到凹地开箱。"],
          "sources": [{ "label": "Hrs-Game · 东桑谢德沙道、洞口和路牌", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" }, { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [5, 45], "to": "southern_sunshade_sands", "label": "往南桑谢德沙道", "lp": "t", "dir": "西" },
      { "kind": "exit", "at": [113, 36], "to": "highlands/south_cobbleston_gap", "label": "往南鹅卵石村山道", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [51, 12], "to": "whistling_cavern", "label": "砂笛洞窟入口", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [61, 68], "to": "northern_wellspring_sands", "label": "往北威尔斯宾克沙道", "lp": "r", "dir": "南" },
      { "kind": "chest", "at": [77, 36], "tr": [0], "lp": "t" },
      { "kind": "chest", "at": [65, 22], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [34, 16], "tr": [2], "lp": "l" },
      { "kind": "danger", "at": [58, 47], "label": "骷髅/蚂蚁/蜥蜴人", "lp": "b" },
      { "kind": "landmark", "at": [72, 40], "label": "岩石岛路牌", "lp": "l", "navigation": "signpost" },
      { "kind": "save", "at": [94, 41], "label": "东段存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 东桑谢德沙道、洞口和路牌", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0202.html" },
      { "label": "ArrPeeGeeZ · 南、东桑谢德沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-southern.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "开放沙地用连续的相对走线表示，宝箱与洞口、沙瀑、岩石路牌的关系按对照图。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [39, 47], "roads": [0, 1], "note": "北面岩壁是砂笛洞窟，东行通岩石岛。", "labelAt": [33, 47] },
      { "label": "B", "at": [73, 42], "roads": [0, 2, 3], "note": "中央岩石路牌旁，向南接北威尔斯宾克沙道。", "labelAt": [81, 48] }
    ]
  },
  "whistling_cavern": {
    "theme": "cave",
    "size": [119, 74],
    "note": "入口存档点后有西、东两个探索方向。西侧是环路，贴外缘可拿紫箱，北岔有火之精灵石和藏在岩后的李子。改走存档点北面的石笋路，沿岩壁北上找橄榄，南下绕岩贴左墙找重弓。",
    "zones": [
      { "kind": "rock", "poly": [[32, 39], [44, 36], [56, 40], [55, 46], [40, 47], [31, 43]], "label": "西环内侧岩壁" },
      { "kind": "rock", "poly": [[80, 34], [88, 30], [96, 33], [94, 44], [83, 47]], "label": "东侧石柱" },
      { "kind": "room", "rect": [12, 7, 21, 17], "label": "西北空地" },
      { "kind": "room", "rect": [72, 48, 32, 20], "label": "入口洞厅" },
      { "kind": "sand", "rect": [24, 28, 9, 3], "label": "落沙处" }
    ],
    "paths": [
      { "kind": "main", "pts": [[101, 65], [95, 59], [83, 55], [76, 52], [62, 48], [51, 47]], "smooth": false, "label": "洞口存档后到西侧环路",
        "route": { "from": "砂笛洞窟洞口", "to": "西侧环路东头 A",
          "steps": ["进洞后先到存档点。", "要拿西侧的三个箱子，循向左的宽道到环路。"],
          "sources": [{ "label": "Hrs-Game · 砂笛洞窟与宝箱分岔图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0213.html" }, { "label": "ArrPeeGeeZ · 砂笛洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-whistling.html" }]
        }
      },
      { "kind": "minor", "pts": [[51, 47], [39, 50], [24, 47], [13, 42], [11, 34], [16, 29]], "smooth": false, "label": "西侧环路贴左缘找紫箱",
        "route": { "from": "西侧环路东头 A", "to": "6000叶",
          "steps": ["从入口存档点往左，保持在洞窟外缘。", "路转向北后继续贴左走到紫箱。"],
          "caution": "需泰里翁。",
          "sources": [{ "label": "Hrs-Game · 砂笛洞窟与宝箱分岔图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0213.html" }, { "label": "ArrPeeGeeZ · 砂笛洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-whistling.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[24, 47], [27, 38], [36, 34], [47, 29], [47, 24]], "smooth": false, "label": "沿外环向东北返回岔路",
        "route": { "from": "紫箱回头时的西侧路口", "to": "北侧岔口 B",
          "steps": ["取完紫箱回到外环路口，沿东北方向的路汇合，之后朝北走到上面几条短岔。"],
          "sources": [{ "label": "Hrs-Game · 砂笛洞窟与宝箱分岔图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0213.html" }, { "label": "ArrPeeGeeZ · 砂笛洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-whistling.html" }]
        }
      },
      { "kind": "minor", "pts": [[51, 47], [63, 41], [53, 36], [47, 34], [47, 24]], "smooth": false, "label": "西侧环路内侧到北岔",
        "route": { "from": "西侧环路东头 A", "to": "北侧岔口 B",
          "steps": ["从西侧环路取较内侧的通道，沿岩间弯路向北。"],
          "sources": [{ "label": "Hrs-Game · 砂笛洞窟与宝箱分岔图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0213.html" }, { "label": "ArrPeeGeeZ · 砂笛洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-whistling.html" }]
        }
      },
      { "kind": "minor", "pts": [[47, 24], [37, 20], [29, 22], [22, 18], [19, 11]], "smooth": false, "label": "北岔西侧上短坡至开放区",
        "route": { "from": "北侧岔口 B", "to": "火之精灵石（大）",
          "steps": ["往西取短坡，穿过后方通道，在开阔处开火之精灵石箱。"],
          "sources": [{ "label": "Hrs-Game · 砂笛洞窟与宝箱分岔图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0213.html" }, { "label": "ArrPeeGeeZ · 砂笛洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-whistling.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[47, 24], [50, 16], [59, 13], [67, 12], [72, 13]], "smooth": false, "label": "北岔岩后右侧暗路",
        "route": { "from": "北侧岔口 B", "to": "SP恢复的李子（大）",
          "steps": ["西侧岔路群中略过短坡，沿通道继续，寻找右手边被岩石挡住的隐蔽小路。"],
          "sources": [{ "label": "Hrs-Game · 砂笛洞窟与宝箱分岔图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0213.html" }, { "label": "ArrPeeGeeZ · 砂笛洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-whistling.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[47, 24], [56, 27], [64, 23], [68, 20]], "smooth": false, "label": "北岔东侧短死路",
        "route": { "from": "北侧岔口 B", "to": "东侧未通的短路",
          "steps": ["沿右侧短路走到岩壁折角，取箱应回岔口选择西路或暗道。"],
          "sources": [{ "label": "Hrs-Game · 砂笛洞窟与宝箱分岔图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0213.html" }, { "label": "ArrPeeGeeZ · 砂笛洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-whistling.html" }]
        }
      },
      { "kind": "minor", "pts": [[76, 52], [80, 44], [78, 39], [71, 34], [74, 30], [86, 26], [94, 25]], "smooth": false, "label": "从存档点循石笋路到东岔",
        "route": { "from": "入口存档点", "to": "东侧岩壁岔口 C",
          "steps": ["回到存档点，往北走两侧有石笋的通道。", "一路贴外侧岩壁走到分北、南两路的岔口。"],
          "sources": [{ "label": "Hrs-Game · 砂笛洞窟与宝箱分岔图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0213.html" }, { "label": "ArrPeeGeeZ · 砂笛洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-whistling.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[94, 25], [96, 20], [93, 17], [87, 16]], "smooth": false, "label": "东岔贴北岩壁上行",
        "route": { "from": "东侧岩壁岔口 C", "to": "复活的橄榄（大）",
          "steps": ["东侧岔口选向北那条，贴墙往上走，检查崖边岩石遮住一部分的宝箱。"],
          "sources": [{ "label": "Hrs-Game · 砂笛洞窟与宝箱分岔图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0213.html" }, { "label": "ArrPeeGeeZ · 砂笛洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-whistling.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[94, 25], [106, 29], [111, 34], [110, 42], [104, 45], [98, 43], [99, 37], [104, 33], [93, 32], [88, 33]], "smooth": false, "label": "东岔南环与内壁暗路",
        "route": { "from": "东侧岩壁岔口 C", "to": "重弓",
          "steps": ["走东侧石笋道，碰到岩壁后往南下。", "沿石柱绕一圈走低处，贴左壁找到一段暗路，走到里面开红箱。"],
          "sources": [{ "label": "Hrs-Game · 砂笛洞窟与宝箱分岔图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0213.html" }, { "label": "ArrPeeGeeZ · 砂笛洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-whistling.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [101, 65], "to": "eastern_sunshade_sands", "label": "洞口", "lp": "l", "dir": "东南" },
      { "kind": "save", "at": [76, 52], "label": "存档点", "lp": "b" },
      { "kind": "chest_purple", "at": [16, 29], "tr": [0], "label": "6000叶", "note": "需盗贼：存档点往西，沿洞窟边缘靠左走到尽头。", "lp": "l" },
      { "kind": "chest", "at": [19, 11], "tr": [1], "label": "火之精灵石（大）", "lp": "t" },
      { "kind": "chest_red", "at": [88, 33], "tr": [2], "label": "重弓", "note": "分岔往南绕石柱，沿墙下行，隐藏通路尽头。", "lp": "b" },
      { "kind": "chest", "at": [72, 13], "tr": [3], "label": "SP恢复的李子（大）", "note": "岩石遮挡处的隐藏小路。", "lp": "t" },
      { "kind": "chest", "at": [87, 16], "tr": [4], "label": "复活的橄榄（大）", "note": "半藏在崖壁岩石后。", "lp": "t" },
      { "kind": "landmark", "at": [47, 24], "label": "北侧路口", "lp": "b" },
      { "kind": "landmark", "at": [68, 20], "label": "死路", "lp": "b" },
      { "kind": "landmark", "at": [94, 25], "label": "分岔", "lp": "b" },
      { "kind": "danger", "at": [48, 37], "label": "巨大蝎子三连（经验高）", "lp": "b" },
      { "kind": "landmark", "at": [35, 34], "label": "流沙落下处", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 砂笛洞窟与宝箱分岔图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0213.html" },
      { "label": "ArrPeeGeeZ · 砂笛洞窟实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-whistling.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "西侧回环及东侧下行暗路对照地图。火石、洞窟沙落点与箱子所在转折为相对方位。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [51, 47], "roads": [0, 1, 3], "note": "西侧分支的环路从这里向内或向外。", "labelAt": [53, 53] },
      { "label": "B", "at": [47, 24], "roads": [2, 3, 4, 5, 6], "note": "西面短坡通火石；北边先沿过道，再找右侧暗路。", "labelAt": [43, 19] },
      { "label": "C", "at": [94, 25], "roads": [7, 8, 9], "note": "北向岩壁处找橄榄；南下绕石柱找重弓。", "labelAt": [100, 20] }
    ]
  }
});

OT2.addDetail("sunlands", {
  "northern_wellspring_sands": {
    "theme": "desert",
    "size": [121, 80],
    "note": "北口进图先分左右两片沙地。靠西缘下行可入舞姬的祠堂，靠东缘可至流沙洞窟和隐藏长枪。负伤侦察兵在南端存档点以北，侦察兵右边的箱在流沙洞窟的另一侧。南存档点向西进城，向南接东威尔斯宾克沙道。",
    "zones": [
      { "kind": "rock", "poly": [[55, 23], [72, 22], [76, 28], [77, 42], [84, 50], [69, 49], [53, 43], [59, 33]], "label": "中央岩带" },
      { "kind": "cliff", "poly": [[90, 8], [118, 9], [119, 31], [109, 32], [100, 24]], "label": "流沙洞窟岩壁" },
      { "kind": "rock", "poly": [[102, 39], [119, 38], [119, 44], [112, 46], [102, 45]], "label": "洞口与侦察兵之间的岩壁" },
      { "kind": "rock", "rect": [4, 13, 17, 5], "label": "祠堂岩缝" }
    ],
    "paths": [
      { "kind": "main", "pts": [[87, 6], [85, 17], [66, 16], [47, 18], [53, 30], [47, 39], [58, 49], [75, 55], [84, 62], [85, 76]], "smooth": false, "label": "北口沿岩带去南端存档点",
        "route": { "from": "东桑谢德沙道", "to": "东威尔斯宾克沙道",
          "steps": ["从东桑谢德沙道进口先沿上段向西，再沿中央岩带左侧绕行。", "沿走过侦察兵附近的沙路去南端存档点，继续向南接东威尔斯宾克沙道。"],
          "sources": [{ "label": "Hrs-Game · 北威尔斯宾克沙道路牌、岩壁、洞窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }]
        }
      },
      { "kind": "hidden", "pts": [[53, 30], [43, 29], [32, 32], [21, 29], [12, 29], [11, 21]], "smooth": false, "label": "西侧岩缝去舞姬祠堂",
        "route": { "from": "西缘岩壁旁 A", "to": "舞姬的祠堂",
          "steps": ["从入口一带沿西侧岩壁往南，找岩缝内的往西通道。", "穿过沙岩夹缝到祠堂入口。"],
          "sources": [{ "label": "Hrs-Game · 北威尔斯宾克沙道路牌、岩壁、洞窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }]
        }
      },
      { "kind": "main", "pts": [[84, 62], [73, 62], [57, 64], [36, 62], [8, 61]], "smooth": false, "label": "南端存档点往西去威尔斯宾克",
        "route": { "from": "南端存档分岔 B", "to": "威尔斯宾克",
          "steps": ["在负伤侦察兵南面的存档点旁向西，沿沙道走到城镇入口。"],
          "sources": [{ "label": "Hrs-Game · 北威尔斯宾克沙道路牌、岩壁、洞窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }, { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[85, 17], [91, 23], [84, 30], [88, 38], [97, 38], [105, 33]], "smooth": false, "label": "沿东侧岩壁去流沙洞窟",
        "route": { "from": "北口内侧 C", "to": "流沙洞窟",
          "steps": ["从东桑谢德沙道进来后取东侧，沿岩壁向南走。", "越过半埋石榴的弯处，在岩石右侧找洞口。"],
          "caution": "洞窟危险度约 40。",
          "sources": [{ "label": "Hrs-Game · 北威尔斯宾克沙道路牌、岩壁、洞窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[47, 18], [39, 18], [34, 21]], "smooth": false, "label": "入口左边灌木后的普通箱",
        "route": { "from": "北入口西侧边缘", "to": "SP恢复的李子",
          "steps": ["从北入口向左走，靠西北角检查灌木后露出的箱子。"],
          "sources": [{ "label": "Hrs-Game · 北威尔斯宾克沙道路牌、岩壁、洞窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[75, 55], [93, 57], [107, 53], [114, 48]], "smooth": false, "label": "侦察兵以右的短死路",
        "route": { "from": "负伤的侦察兵", "to": "复活的橄榄",
          "steps": ["从南端存档点向北找到侦察兵。", "从他旁边取右手短岔走到底，隔着岩石与流沙洞窟在不同一侧。"],
          "sources": [{ "label": "Hrs-Game · 北威尔斯宾克沙道路牌、岩壁、洞窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }]
        }
      },
      { "kind": "hidden", "pts": [[97, 38], [95, 43], [98, 48]], "smooth": false, "label": "流沙洞口外沿岩下缘的暗坡",
        "route": { "from": "流沙洞窟入口外", "to": "帝国骑枪",
          "steps": ["在流沙洞入口外检查道路下边缘的岩石。", "找到隐藏斜坡后贴岩绕行，取前景红箱。"],
          "sources": [{ "label": "Hrs-Game · 北威尔斯宾克沙道路牌、岩壁、洞窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[84, 30], [79, 27]], "smooth": false, "label": "洞窟外弯道半埋宝箱",
        "route": { "from": "东侧岩带的转弯", "to": "BP恢复的石榴（大）",
          "steps": ["去流沙洞窟的路上，经过避开岩块的一个转弯。", "留意弯内左边沙中半露的宝箱。"],
          "sources": [{ "label": "Hrs-Game · 北威尔斯宾克沙道路牌、岩壁、洞窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [87, 6], "to": "eastern_sunshade_sands", "label": "往东桑谢德沙道", "lp": "l", "dir": "北" },
      { "kind": "exit", "at": [11, 21], "to": "shrine_lady_of_grace", "label": "舞姬的祠堂（岩缝）", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [105, 33], "to": "quicksand_caves", "label": "流沙洞窟入口", "lp": "t", "dir": "东北" },
      { "kind": "exit", "at": [8, 61], "to": "wellspring", "label": "往威尔斯宾克", "lp": "t", "dir": "西" },
      { "kind": "exit", "at": [85, 76], "to": "eastern_wellspring_sands", "label": "往东威尔斯宾克沙道", "lp": "r", "dir": "南" },
      { "kind": "npc", "at": [75, 55], "label": "负伤的侦察兵", "npc": [0], "lp": "t" },
      { "kind": "chest", "at": [34, 21], "tr": [0], "label": "SP恢复的李子", "note": "入口正左侧，半藏在灌木后。", "lp": "l" },
      { "kind": "chest", "at": [114, 48], "tr": [1], "label": "复活的橄榄", "note": "负伤侦察兵右边的短死路。", "lp": "b" },
      { "kind": "chest", "at": [79, 27], "tr": [2], "label": "BP恢复的石榴（大）", "note": "去流沙洞窟路上弯道附近，半埋在沙中。", "lp": "l" },
      { "kind": "chest_red", "at": [98, 48], "tr": [3], "label": "帝国骑枪", "note": "流沙洞窟入口外，沿岩石下缘的隐藏通路。", "lp": "b" },
      { "kind": "save", "at": [84, 62], "label": "南端存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 北威尔斯宾克沙道路牌、岩壁、洞窟", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" },
      { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }
    ],
    "reviewNote": "两片沙地与城镇前存档点按攻略图，洞口与侦察兵隔开的岩壁按宝箱路线确认。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [53, 30], "roads": [0, 1], "note": "朝西贴岩找舞姬祠堂。", "labelAt": [45, 34] },
      { "label": "B", "at": [84, 62], "roads": [0, 2], "note": "南端存档点向西进镇，向南去东沙道。", "labelAt": [89, 67] },
      { "label": "C", "at": [85, 17], "roads": [0, 3], "note": "沿岩带左侧向西，沿右侧可去洞窟。", "labelAt": [90, 12] }
    ]
  },
  "shrine_lady_of_grace": {
    "theme": "shrine",
    "size": [100, 70],
    "note": "由北威尔斯宾克沙道的西缘岩缝进入祠堂，沿中央回廊走到舞姬祭坛。调查祭坛习得舞娘副职业，无宝箱。",
    "zones": [
      { "kind": "cliff", "poly": [[62, 0], [100, 0], [100, 34], [80, 34], [66, 30]] },
      { "kind": "cliff", "poly": [[62, 70], [100, 70], [100, 46], [80, 46], [66, 50]] },
      { "kind": "room", "rect": [8, 16, 54, 40], "label": "祠堂" },
      { "kind": "plaza", "circle": [22, 36, 8], "label": "祭坛" }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 40], [84, 40], [68, 38]], "smooth": false, "label": "从沙道穿西侧岩缝",
        "route": { "from": "北威尔斯宾克沙道", "to": "祠堂门外",
          "steps": ["沿沙道西侧贴岩找到岔路，钻入岩石夹缝后走到祠堂内通道。"],
          "sources": [{ "label": "Hrs-Game · 舞姬祠堂在沙道的岩缝入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }]
        }
      },
      { "kind": "main", "pts": [[68, 38], [61, 38], [56, 38]], "smooth": false, "label": "沿祠堂内回廊向祭坛",
        "route": { "from": "祠堂门外", "to": "室内回廊",
          "steps": ["进门走祠堂中央通道，继续朝祭坛行进。"],
          "sources": [{ "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }]
        }
      },
      { "kind": "stairs", "pts": [[34, 38], [28, 37], [24, 36]], "smooth": false, "label": "从回廊末端走到祭坛",
        "route": { "from": "祭坛前", "to": "舞姬祭坛",
          "steps": ["走到回廊尽头，调查舞姬的祭坛，即可获得舞娘副职业。"],
          "sources": [{ "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[56, 38], [47, 38], [42, 38]], "smooth": false, "label": "回廊中段",
        "route": { "from": "室内回廊", "to": "下段回廊",
          "steps": ["保持沿中央通道往前，经过两旁火盆。"],
          "caution": "室内布置为示意。",
          "sources": [{ "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 38], [34, 38]], "smooth": false, "label": "祭坛前短路",
        "route": { "from": "下段回廊", "to": "祭坛前",
          "steps": ["继续走中央通道直到祭坛正前方。"],
          "sources": [{ "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 40], "to": "northern_wellspring_sands", "label": "出口（北威尔斯宾克沙道）", "lp": "t", "dir": "东" },
      { "kind": "landmark", "at": [84, 40], "label": "岩缝入口", "lp": "b" },
      { "kind": "gate", "at": [68, 38], "label": "祠堂门", "lp": "t" },
      { "kind": "landmark", "at": [50, 32], "label": "火盆", "lp": "t" },
      { "kind": "landmark", "at": [50, 44], "label": "火盆", "lp": "b" },
      { "kind": "shrine", "at": [24, 36], "label": "舞姬祭坛（副职业：舞娘）", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 舞姬祠堂在沙道的岩缝入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" },
      { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }
    ],
    "reviewNote": "攻略确认西侧岩缝和调查祭坛解锁舞娘。入口内部距离、门、台阶及火盆相对位置沿用室内示意。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "quicksand_caves": {
    "theme": "cave",
    "size": [128, 71],
    "note": "由西洞口进流沙洞窟，经过存档点和第二个火盆下坡可找地狱斧。主路继续经过第四个火盆，绕到北侧第六个火盆。第六个火盆有短岔和上坡，沿左墙取守护手环，沿高处往东到最终存档点和蛇穴。",
    "zones": [
      { "kind": "room", "rect": [7, 45, 35, 11], "label": "入口洞厅" },
      { "kind": "room", "rect": [38, 58, 39, 11], "label": "第二个火盆下方" },
      { "kind": "room", "rect": [40, 22, 46, 32], "label": "中部洞厅" },
      { "kind": "room", "rect": [84, 45, 29, 12], "label": "坡下空地" },
      { "kind": "room", "rect": [110, 4, 16, 17], "label": "蛇穴" },
      { "kind": "rock", "poly": [[12, 22], [28, 19], [29, 36], [21, 42], [13, 37]], "label": "洞壁" }
    ],
    "paths": [
      { "kind": "main", "pts": [[6, 52], [22, 52], [39, 52], [51, 55], [65, 52], [80, 49]], "smooth": false, "label": "洞口沿火盆到大厅",
        "route": { "from": "流沙洞窟洞口", "to": "大厅拱门 A",
          "steps": ["沿洞口走到第一个存档点。", "继续沿火盆走入洞厅，先记住第二个火盆对面的向下斜坡。"],
          "sources": [{ "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[39, 52], [39, 64]], "smooth": false, "label": "第二个火盆对面的下坡",
        "route": { "from": "第二个火盆路口", "to": "地狱斧下层前",
          "steps": ["从洞口存档点往里走，在第二个火盆对面的斜坡下行。"],
          "sources": [{ "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[39, 64], [61, 64], [61, 59], [74, 59]], "smooth": false, "label": "下层折返取地狱斧",
        "route": { "from": "第二个火盆下方", "to": "地狱斧",
          "steps": ["下坡后沿低处通道走。", "过转角向右绕到尽头，开紫色宝箱。"],
          "caution": "开箱需泰里翁。",
          "sources": [{ "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[80, 49], [88, 47], [97, 53], [104, 53]], "smooth": false, "label": "第四个火盆前右下的空地",
        "route": { "from": "大厅拱门 A", "to": "火之精灵石（特大）",
          "steps": ["到第四个火盆前，找右侧向下的小坡，走到坡下空地开箱。"],
          "sources": [{ "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[65, 52], [58, 46], [54, 40], [58, 34], [68, 34]], "smooth": false, "label": "第二、第三个火盆之间的暗路",
        "route": { "from": "第二至第三个火盆之间", "to": "HP/SP恢复的果酱",
          "steps": ["在第二和第三个火盆之间转进北向小道。", "靠右寻找隐藏通路，上坡后在里面开箱。"],
          "sources": [{ "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[80, 49], [84, 42], [79, 38], [76, 30]], "smooth": false, "label": "大厅内侧通道",
        "route": { "from": "大厅拱门 A", "to": "北侧折返点 B",
          "steps": ["回到主洞厅，过第四个火盆后沿回弯走到北侧折返点。"],
          "sources": [{ "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[76, 30], [65, 25], [53, 24], [42, 24]], "smooth": false, "label": "沿北侧高路走向第六个火盆",
        "route": { "from": "北侧折返点 B", "to": "第六个火盆岔口 C",
          "steps": ["沿往北的坡道上行，顺着高处通道走到第六个火盆附近。"],
          "sources": [{ "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[76, 30], [91, 30], [100, 35], [110, 35]], "smooth": false, "label": "第四个火盆后穿右拱门",
        "route": { "from": "北侧折返点 B", "to": "恐怖耐性石",
          "steps": ["从第四个火盆继续前进，找右侧拱门后的隐藏通道。", "穿过拱门上坡，走到高台尽头开红箱。"],
          "sources": [{ "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[42, 24], [50, 16], [36, 15], [20, 15]], "smooth": false, "label": "第六个火盆上坡后贴左墙",
        "route": { "from": "第六个火盆岔口 C", "to": "守护手环",
          "steps": ["在第六个火盆处上坡，再贴左墙找到暗路，沿窄道走到红箱。"],
          "sources": [{ "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[50, 16], [62, 16], [76, 19], [90, 15], [107, 16], [121, 12]], "smooth": false, "label": "洞窟高处去最终存档点与蛇穴",
        "route": { "from": "第六个火盆上坡后的岔口", "to": "最深处蛇穴",
          "steps": ["走第六个火盆旁的上坡并继续向东，经过最后存档点到蛇穴。"],
          "caution": "操蛇男子和巨蛇的支线战需先从北威尔斯宾克沙道的负伤侦察兵取得情报。",
          "sources": [{ "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" }, { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 24], [36, 29], [33, 35]], "smooth": false, "label": "第六个火盆旁短路",
        "route": { "from": "第六个火盆岔口 C", "to": "SP全体恢复的李子",
          "steps": ["在第六个火盆附近找向下的短岔路，走到头开红箱。"],
          "sources": [{ "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 52], "to": "northern_wellspring_sands", "label": "洞口", "lp": "t", "dir": "西" },
      { "kind": "save", "at": [22, 52], "label": "洞口存档点", "lp": "t" },
      { "kind": "landmark", "at": [30, 52], "label": "入口存档点后的火盆", "lp": "b" },
      { "kind": "chest_purple", "at": [74, 59], "tr": [0], "label": "地狱斧", "note": "需盗贼。", "lp": "b" },
      { "kind": "chest", "at": [104, 53], "tr": [2], "label": "火之精灵石（特大）", "lp": "r" },
      { "kind": "chest_red", "at": [68, 34], "tr": [1], "label": "HP/SP恢复的果酱", "lp": "b" },
      { "kind": "chest_red", "at": [110, 35], "tr": [3], "label": "恐怖耐性石", "lp": "r" },
      { "kind": "chest_red", "at": [20, 15], "tr": [5], "label": "守护手环", "lp": "r" },
      { "kind": "chest_red", "at": [33, 35], "tr": [4], "label": "SP全体恢复的李子", "note": "由第六个火盆旁的短岔路抵达。", "lp": "l" },
      { "kind": "save", "at": [90, 15], "label": "最终存档点（Boss前）", "lp": "t" },
      { "kind": "boss", "at": [121, 12], "label": "操蛇男子 & 大蛇", "npc": [0], "note": "支线「潜伏在沙漠中的身影」进行中、对侦察兵打听后才出现。", "lp": "l" },
      { "kind": "landmark", "at": [39, 52], "label": "第二个火盆", "lp": "b" },
      { "kind": "landmark", "at": [84, 42], "label": "第四个火盆一带", "lp": "r" },
      { "kind": "landmark", "at": [42, 24], "label": "第六个火盆", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 流沙洞窟、存档点与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0204.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }
    ],
    "reviewNote": "洞厅绕行、分支与高台依攻略图。火盆次序取寻宝路线的行进方向。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [80, 49], "roads": [0, 3, 5], "note": "右下到第四个火盆前的小坡，内侧绕行上北路。", "labelAt": [81, 57] },
      { "label": "B", "at": [76, 30], "roads": [5, 6, 7], "note": "取右拱门找恐怖耐性石，沿上坡通道找第六个火盆。", "labelAt": [78, 23] },
      { "label": "C", "at": [42, 24], "roads": [6, 8, 10], "note": "下侧短路取李子篮，另一条坡道通手镯及最后存档点。", "labelAt": [38, 18] }
    ]
  },
  "wellspring": {
    "theme": "town",
    "size": [112, 74],
    "note": "村街围绕绿洲，北威尔斯宾克沙道从东边入村。沿北岸可去酒馆、西北民家，西街去蜥蜴人巢窟方向；沿东岸下行可到南门。西北镇民守着双紫箱，酒馆东边由较强的卫兵守住商人屋。下街葡萄可沿摊位间走到南岸。",
    "zones": [
      { "kind": "water", "poly": [[42, 25], [63, 24], [72, 23], [82, 26], [90, 30], [93, 39], [89, 48], [82, 52], [60, 51], [50, 50], [39, 47], [36, 40], [37, 32]], "label": "绿洲" },
      { "kind": "building", "rect": [8, 3, 15, 9], "label": "双紫箱民家" },
      { "kind": "building", "rect": [78, 3, 10, 8], "label": "黑市商人屋" },
      { "kind": "building", "rect": [67, 3, 10, 8], "label": "酒馆" },
      { "kind": "building", "rect": [10, 48, 13, 10], "label": "警卫所" },
      { "kind": "building", "rect": [86, 15, 12, 9], "label": "杂货店" },
      { "kind": "building", "rect": [66, 62, 11, 6], "label": "旅店" },
      { "kind": "house", "rect": [4, 27, 9, 8] },
      { "kind": "house", "rect": [3, 46, 9, 7] },
      { "kind": "house", "rect": [55, 3, 10, 8] },
      { "kind": "house", "rect": [47, 59, 8, 5] }
    ],
    "paths": [
      { "kind": "main", "pts": [[106, 34], [99, 32], [94, 24], [86, 14], [74, 14], [64, 14], [50, 15], [36, 16], [21, 16]], "smooth": false, "label": "东北入口沿绿洲北岸到西侧",
        "route": { "from": "北威尔斯宾克沙道入口", "to": "西北民家前",
          "steps": ["从北威尔斯宾克沙道进村，沿岸边街道上行拐向西。", "经过酒馆一带后继续到西北街屋。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[21, 16], [17, 10], [14, 9]], "smooth": false, "label": "西北镇民看守的紫宝箱民屋",
        "route": { "from": "绿洲西北侧街口 A", "to": "双紫箱 14000叶／9000叶",
          "steps": ["找西北最左一幢民家，先用挑战或唆使击败门口镇民。", "入屋后检查左、右两侧。"],
          "caution": "两个箱子都要泰里翁开锁。",
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[36, 16], [29, 26], [26, 37], [16, 42], [4, 42]], "smooth": false, "label": "西街去蜥蜴人巢窟方向",
        "route": { "from": "绿洲西北侧街口 A", "to": "西威尔斯宾克沙道",
          "steps": ["从绿洲北侧循西边街道向下，经过西边民房与警卫所所在街区。", "沿西出口去西威尔斯宾克沙道。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[16, 42], [13, 34], [8, 31]], "smooth": false, "label": "西门上方的屋边调查点",
        "route": { "from": "西门内侧街口", "to": "打听卫兵后出现的钱袋",
          "steps": ["从西门内侧沿屋边寻找调查点。"],
          "caution": "藏点仍为示意，须在欧尔贝克及欧菲莉亚第4章结束后先向新出现的卫兵打听。",
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }]
        }
      },
      { "kind": "minor", "pts": [[18, 54], [13, 55]], "smooth": false, "label": "警卫所里面左后角",
        "route": { "from": "贝尔队长所在的警卫所", "to": "SP恢复的李子（大）",
          "steps": ["从西边进警卫所，到室内左后角拿普通箱。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[68, 58], [71, 62]], "smooth": false, "label": "南边下街的旅店",
        "route": { "from": "绿洲南岸街道", "to": "旅店",
          "steps": ["沿绿洲南侧街道走到旅店。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }]
        }
      },
      { "kind": "minor", "pts": [[16, 42], [11, 47], [7, 49]], "smooth": false, "label": "西门边房间",
        "route": { "from": "西门内侧街口", "to": "艾尔哈特剧情后位置",
          "steps": ["从西门内侧走到房间，可在欧尔贝克第4章后找到艾尔哈特。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }]
        }
      },
      { "kind": "minor", "pts": [[26, 37], [24, 47], [18, 54]], "smooth": false, "label": "从西边街道进入警卫所",
        "route": { "from": "绿洲西边街道", "to": "警卫所与贝尔队长",
          "steps": ["从村西街道沿岸往南，进大屋找到贝尔队长。"],
          "caution": "欧尔贝克第3章打听三名镇民前可先向队长取可错过的情报。",
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "main", "pts": [[26, 37], [31, 48], [39, 56], [52, 58]], "smooth": false, "label": "绿洲西岸到南岸",
        "route": { "from": "绿洲西边街道", "to": "南岸摊位前 B",
          "steps": ["沿绿洲西侧朝南走，经西岸弯道到绿洲南岸的摊位。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "main", "pts": [[99, 32], [100, 44], [95, 54], [88, 58], [68, 58]], "smooth": false, "label": "东岸接绿洲下街",
        "route": { "from": "东北入口内侧", "to": "南侧街道 C",
          "steps": ["沿绿洲东侧街道向南，绕过岸边后折西进入下方街道。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }]
        }
      },
      { "kind": "main", "pts": [[52, 58], [61, 58], [68, 58], [88, 58], [88, 68]], "smooth": false, "label": "绿洲南岸去南门",
        "route": { "from": "南岸摊位前 B", "to": "南威尔斯宾克废道",
          "steps": ["从南侧摊位间沿南街朝东，到下坡后的南门。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }]
        }
      },
      { "kind": "minor", "pts": [[94, 24], [91, 20]], "smooth": false, "label": "东岸杂货店",
        "route": { "from": "东北入口的上坡弯道", "to": "杂货店",
          "steps": ["沿入口里的上坡来到商铺前。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }]
        }
      },
      { "kind": "minor", "pts": [[74, 14], [73, 10]], "smooth": false, "label": "北岸酒馆",
        "route": { "from": "绿洲北岸", "to": "酒馆",
          "steps": ["沿岸街走到北侧酒馆，上到门前。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[99, 32], [102, 28]], "smooth": false, "label": "存档点附近的藏点",
        "route": { "from": "东北入口内侧", "to": "装满铜币的钱袋",
          "steps": ["对商人打听或探查后，沿东侧存档点附近查找发光处。"],
          "caution": "具体藏点依示意。",
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }]
        }
      },
      { "kind": "minor", "pts": [[36, 16], [39, 24]], "smooth": false, "label": "西北岸的隐藏物",
        "route": { "from": "绿洲西北侧街口 A", "to": "HP全体恢复的葡萄",
          "steps": ["先向酒馆客人取得隐藏物情报，再到绿洲西北岸调查。"],
          "caution": "泰里翁第3章先完成寻找黑市的酒馆剧情。",
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[86, 14], [83, 8]], "smooth": false, "label": "酒馆东边卫兵看守的商人屋",
        "route": { "from": "北岸酒馆东边", "to": "黑市商人",
          "steps": ["沿酒馆东边走到守卫看住的屋门。", "用挑战或唆使击败卫兵，进屋找黑市商人。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[64, 14], [61, 7]], "smooth": false, "label": "北岸屋间小巷",
        "route": { "from": "绿洲北岸", "to": "北岸住宅附近",
          "steps": ["沿绿洲北侧主街进屋间小巷。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }]
        }
      },
      { "kind": "minor", "pts": [[64, 14], [53, 11]], "smooth": false, "label": "酒馆以西的隐藏物",
        "route": { "from": "北岸住宅前", "to": "雷之精灵石（大）",
          "steps": ["向对应的镇民打听或探查，再沿酒馆以西的街道找发光处。"],
          "caution": "藏点为示意。",
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }]
        }
      },
      { "kind": "minor", "pts": [[52, 58], [57, 53]], "smooth": false, "label": "南岸摊位间的葡萄",
        "route": { "from": "南岸摊位前 B", "to": "HP恢复的葡萄（大）",
          "steps": ["从下方街道的 NPC 往东走，沿两处摊位之间的空隙到水边开箱。"],
          "sources": [{ "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [106, 34], "to": "northern_wellspring_sands", "label": "东口（北威尔斯宾克沙道）", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [4, 42], "to": "western_wellspring_sands", "label": "西门", "lp": "t", "dir": "西" },
      { "kind": "exit", "at": [88, 68], "to": "southern_wellspring_sands", "label": "南门（往南废道）", "lp": "l", "dir": "南" },
      { "kind": "npc", "at": [83, 8], "label": "黑市商人", "npc": [1, 2], "note": "门口有卫兵把守（强度9），需挑战/唆使击败才能进屋；屋内商人持有禁忌之斧、强化弓·隼。", "lp": "t" },
      { "kind": "tavern", "at": [73, 10], "label": "酒馆", "lp": "l" },
      { "kind": "inn", "at": [71, 62], "label": "旅店", "lp": "b" },
      { "kind": "hidden", "at": [53, 11], "tr": [5], "label": "雷之精灵石（大）（酒馆西）", "note": "对镇民（入口）打听/探查后出现。", "lp": "t" },
      { "kind": "hidden", "at": [39, 24], "tr": [6], "label": "HP全体恢复的葡萄（绿洲西北）", "note": "对酒馆客人打听/探查后出现。", "lp": "b" },
      { "kind": "npc", "at": [26, 37], "label": "老人", "npc": [5], "lp": "t" },
      { "kind": "hidden", "at": [8, 31], "tr": [9], "label": "装满钱币的钱袋（西街）", "note": "欧尔贝克与欧菲莉亚第4章通关后出现的卫兵（情报Lv40）；位置为示意。", "lp": "r" },
      { "kind": "chest", "at": [13, 55], "tr": [3], "label": "SP恢复的李子（大）（警卫所内）", "note": "警卫所内，左后角。", "lp": "b" },
      { "kind": "chest", "at": [57, 53], "tr": [2], "label": "HP恢复的葡萄（大）", "note": "下层道路上，两个摊位之间的水边；位置为示意。", "lp": "t" },
      { "kind": "npc", "at": [16, 42], "label": "卫兵（豹骑枪）", "npc": [4], "lp": "l" },
      { "kind": "npc", "at": [7, 49], "label": "艾尔哈特（欧尔贝克第4章后）", "npc": [0], "lp": "b" },
      { "kind": "npc", "at": [18, 54], "label": "贝尔队长", "npc": [3], "lp": "r" },
      { "kind": "npc", "at": [29, 26], "label": "旅行商人", "npc": [6], "lp": "r" },
      { "kind": "hidden", "at": [39, 56], "tr": [4], "label": "装满钱币的钱袋（贝尔）", "note": "可错过：欧尔贝克第3章问完第三名镇民之前打听。位置为示意。", "lp": "r" },
      { "kind": "shop", "at": [91, 20], "label": "杂货店", "lp": "t" },
      { "kind": "save", "at": [99, 32], "label": "存档点", "lp": "l" },
      { "kind": "hidden", "at": [102, 28], "tr": [7], "label": "装满铜币的钱袋（存档点旁）", "note": "对商人打听/探查后出现。", "lp": "t" },
      { "kind": "chest_purple", "at": [14, 9], "tr": [0, 1], "label": "紫宝箱×2（14000叶/9000叶）", "note": "最左侧被镇民（强度4）看守的民家：需先对门前镇民挑战获胜才能进屋，开箱需盗贼（14000叶靠左墙、9000叶靠右墙）。", "lp": "t" },
      { "kind": "hidden", "at": [52, 58], "tr": [8], "label": "李子（大）（对卫兵打听）", "note": "位置为示意。", "lp": "b" },
      { "kind": "npc", "at": [62, 58], "label": "死心眼儿的士兵", "npc": [8], "lp": "t" },
      { "kind": "npc", "at": [68, 58], "label": "嗜甜如命的人", "npc": [7], "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 威尔斯宾克街区、绿洲与设施", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0205.html" },
      { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" },
      { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "绿洲边界按攻略图描摹。街巷、两组守门人与室内物品按实走文字区分。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [36, 16], "roads": [0, 2, 14], "note": "向西北是镇民看守的屋，转南沿西岸去西门和警卫所。", "labelAt": [31, 10] },
      { "label": "B", "at": [52, 58], "roads": [8, 10, 18], "note": "南岸街道由西岸接入，摊位间可去水边葡萄。", "labelAt": [47, 65] },
      { "label": "C", "at": [88, 58], "roads": [9, 10], "note": "东岸街接南街，往南下坡是黑市方向。", "labelAt": [93, 63] }
    ]
  },
  "western_wellspring_sands": {
    "theme": "desert",
    "size": [112, 65],
    "note": "出威尔斯宾克西门沿沙道向西，最西端存档点后是巢窟。绿洲南缘仙人掌旁有钱箱，另一箱藏在绿洲西侧岩石和沙瀑附近的沙拱背后。",
    "zones": [
      { "kind": "water", "poly": [[53, 17], [64, 15], [75, 17], [82, 24], [79, 31], [70, 35], [57, 34], [52, 28]], "label": "小绿洲" },
      { "kind": "rock", "rect": [40, 13, 12, 8], "label": "沙拱与沙落处" },
      { "kind": "sand", "rect": [56, 47, 22, 10], "label": "湖岸以南" }
    ],
    "paths": [
      { "kind": "main", "pts": [[106, 26], [96, 26], [88, 34], [76, 38], [62, 41], [49, 40], [37, 36], [24, 35], [8, 35]], "smooth": false, "label": "威尔斯宾克西门到巢窟",
        "route": { "from": "威尔斯宾克西门", "to": "蜥蜴人的巢穴",
          "steps": ["出威尔斯宾克往西，沿沙道走到最西端。", "经过巢窟外的存档点后再进入洞门。"],
          "caution": "欧尔贝克第3章会在沙道与蜥蜴人大军交战。",
          "sources": [{ "label": "Hrs-Game · 西威尔斯宾克沙道、洞口和箱子", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[76, 38], [74, 47], [67, 51]], "smooth": false, "label": "沿南侧岩缘找仙人掌",
        "route": { "from": "沙道中部", "to": "6000叶",
          "steps": ["沿绿洲外侧朝南，找湖面最左侧往南的前景岩边。", "在仙人掌旁取红箱。"],
          "sources": [{ "label": "Hrs-Game · 西威尔斯宾克沙道、洞口和箱子", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[49, 40], [50, 30], [46, 25]], "smooth": false, "label": "绿洲西侧走向沙拱后面",
        "route": { "from": "绿洲西侧岔口 A", "to": "沙拱附近",
          "steps": ["从绿洲西侧贴边找一条通向岩石与沙瀑的路。"],
          "sources": [{ "label": "Hrs-Game · 西威尔斯宾克沙道、洞口和箱子", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[46, 25], [43, 18], [45, 12]], "smooth": false, "label": "沿沙拱背后去亮处",
        "route": { "from": "沙拱附近", "to": "复活的橄榄（大）",
          "steps": ["沿沙拱的背后走，到岩拱左边的光束下调查。", "此处看不到箱子外形时，贴凹处尝试调查。"],
          "sources": [{ "label": "Hrs-Game · 西威尔斯宾克沙道、洞口和箱子", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [106, 26], "to": "wellspring", "label": "往威尔斯宾克（西门）", "lp": "l", "dir": "东" },
      { "kind": "exit", "at": [8, 35], "to": "lizardmen_den", "label": "蜥蜴人的巢穴", "lp": "b", "dir": "西" },
      { "kind": "boss", "at": [88, 34], "label": "蜥蜴人大军（第3章连战）", "lp": "b" },
      { "kind": "chest_red", "at": [67, 51], "tr": [0], "lp": "b", "note": "绿洲西缘南侧、仙人掌旁" },
      { "kind": "chest", "at": [45, 12], "tr": [1], "note": "画面上看不见，但可以调查。", "lp": "r" },
      { "kind": "landmark", "at": [49, 40], "label": "绿洲岔路", "lp": "b" },
      { "kind": "danger", "at": [24, 35], "label": "热砂蜥蜴人（可偷李子大）", "lp": "b" },
      { "kind": "save", "at": [15, 35], "label": "巢窟外存档点", "lp": "t" },
      { "kind": "save", "at": [99, 26], "label": "镇口侧存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 西威尔斯宾克沙道、洞口和箱子", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" },
      { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "小绿洲与两箱均有攻略依据，湖面边界为示意；从威尔斯宾克向西走。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [49, 40], "roads": [0, 2], "note": "主路继续往西；找隐蔽箱从绿洲西侧绕沙拱。", "labelAt": [43, 47] }
    ]
  }
});

OT2.addDetail("sunlands", {
  "lizardmen_den": {
    "theme": "ruins",
    "size": [132, 82],
    "note": "入口存档点有向上楼梯和下层回环。北路右墙藏紫箱。先走木桥，到西侧桥头才下台阶去桥底取 800 叶。桥后南边长路有 4000 叶，主线经石柱至最后存档点。最后存档点右手楼梯独立通往两个高处宝箱。",
    "zones": [
      { "kind": "room", "rect": [94, 58, 35, 14], "label": "入口存档区" },
      { "kind": "room", "rect": [91, 13, 35, 27], "label": "北侧通道" },
      { "kind": "pit", "poly": [[63, 21], [82, 21], [82, 38], [69, 39], [61, 33]], "label": "桥下凹地" },
      { "kind": "room", "rect": [22, 9, 29, 23], "label": "石柱区" },
      { "kind": "room", "rect": [2, 34, 20, 15], "label": "深处存档区" },
      { "kind": "room", "rect": [2, 6, 21, 16], "label": "首领房" },
      { "kind": "room", "rect": [46, 55, 19, 16], "label": "雾中低路" }
    ],
    "paths": [
      { "kind": "main", "pts": [[126, 65], [113, 64], [108, 60]], "smooth": false, "label": "洞口到首个存档点",
        "route": { "from": "西威尔斯宾克沙道", "to": "入口存档点 A",
          "steps": ["进巢窟先走到入口存档点，主路从这里往上。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "stairs", "pts": [[108, 60], [104, 65], [94, 69], [85, 66]], "smooth": false, "label": "首存档点南台阶及回环",
        "route": { "from": "入口存档点 A", "to": "400叶及桥前回路",
          "steps": ["沿入口存档点南边较隐蔽的台阶下去取 400 叶。", "小路往另一头可绕回桥前分岔。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[102, 47], [112, 48], [120, 53]], "smooth": false, "label": "小台阶前的隐藏坡",
        "route": { "from": "首段台阶顶", "to": "200叶",
          "steps": ["从入口存档点上第一段台阶，在小台阶前找到左侧隐蔽斜坡，沿坡下去开箱。"],
          "sources": [{ "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[108, 60], [102, 53], [102, 47]], "smooth": false, "label": "入口第一组楼梯",
        "route": { "from": "入口存档点 A", "to": "首段台阶顶",
          "steps": ["从入口存档点沿上行楼梯，到第二组小台阶下方。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "stairs", "pts": [[102, 47], [101, 38], [102, 34]], "smooth": false, "label": "入口第二组楼梯",
        "route": { "from": "首段台阶顶", "to": "两段台阶后的高处",
          "steps": ["继续登上第二组台阶，右侧可取钱，北路通向木桥。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[102, 34], [109, 33], [117, 36]], "smooth": false, "label": "台阶右侧取 2000 叶",
        "route": { "from": "两段台阶后的高处", "to": "2000叶",
          "steps": ["登楼后去右侧贴岩处，绕到岩石后开箱。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[102, 34], [96, 28], [88, 24], [82, 25]], "smooth": false, "label": "北路转西到桥头",
        "route": { "from": "两段台阶后的高处", "to": "木桥东侧桥头 B",
          "steps": ["沿北路前进，远处亮光里的宝箱暂时被倒塌石柱拦着。", "往西取通木桥的道路。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "hidden", "pts": [[96, 28], [100, 22], [112, 18], [121, 18]], "smooth": false, "label": "北路石壁间的紫箱暗道",
        "route": { "from": "北路转向西前的岩壁", "to": "放了银块的皮袋",
          "steps": ["走上入口的两组台阶后继续往北。", "到光亮处之前贴右侧石壁找到暗道，进去开紫箱。"],
          "caution": "需泰里翁。",
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[64, 25], [64, 29], [67, 33], [73, 34], [73, 25], [77, 21]], "smooth": false, "label": "过桥后下到桥底",
        "route": { "from": "木桥西侧桥头 C", "to": "桥下的800叶",
          "steps": ["先走木桥过到对面，再走桥旁紧贴着的小台阶下去。", "沿桥下折回开箱。"],
          "caution": "桥上和桥下的道路相叠，桥面不能直接下到宝箱。",
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[82, 25], [73, 25], [64, 25]], "smooth": false, "label": "横跨高处的木桥",
        "route": { "from": "木桥东侧桥头 B", "to": "木桥西侧桥头 C",
          "steps": ["走桥面到对岸。", "要拿桥下箱，走到对岸以后再找桥边的下行台阶。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "stairs", "pts": [[64, 25], [58, 33], [60, 47], [58, 57], [55, 67]], "smooth": false, "label": "过桥后沿南路与草丛下阶",
        "route": { "from": "木桥西侧桥头 C", "to": "4000叶",
          "steps": ["过木桥后往南穿草丛，连走坡道和台阶。", "在靠南尽头的雾中开箱。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[64, 25], [55, 24], [48, 24]], "smooth": false, "label": "桥后西行到崖边分岔",
        "route": { "from": "木桥西侧桥头 C", "to": "西边崖边岔口 D",
          "steps": ["过桥后沿同层往左找崖边有台阶的岔口。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "stairs", "pts": [[48, 24], [47, 31], [43, 41]], "smooth": false, "label": "西边崖边台阶",
        "route": { "from": "西边崖边岔口 D", "to": "装满铜币的钱袋",
          "steps": ["从桥后西边的岔口找较隐蔽的台阶，沿崖边走到岔路尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[48, 24], [44, 19], [40, 15], [34, 15]], "smooth": false, "label": "崖边通往倒塌石柱",
        "route": { "from": "西边崖边岔口 D", "to": "倒塌石柱",
          "steps": ["回上层主路向北，沿路经过石柱。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "stairs", "pts": [[34, 15], [31, 19], [33, 26], [36, 30]], "smooth": false, "label": "倒塌石柱旁的短阶",
        "route": { "from": "倒塌石柱", "to": "1000叶",
          "steps": ["过桥往北，走过倒塌石柱后从贴着石柱的短台阶下行，开红箱。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[34, 15], [21, 18], [16, 26], [12, 42]], "smooth": false, "label": "到深处存档点",
        "route": { "from": "倒塌石柱", "to": "最后存档点 E",
          "steps": ["从石柱处沿北侧主路继续走，绕到最后存档点。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "stairs", "pts": [[12, 42], [21, 39], [28, 39]], "smooth": false, "label": "最后存档点右手上楼梯",
        "route": { "from": "最后存档点 E", "to": "存档点右侧上层",
          "steps": ["先从存档点往右，不进蜥蜴人聚集处，沿台阶走上崖壁高处。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[28, 39], [34, 43], [40, 47], [45, 57], [46, 68], [50, 75], [61, 75], [68, 68], [75, 57], [76, 48], [77, 42]], "smooth": false, "label": "上层长路与两箱",
        "route": { "from": "存档点右侧上层", "to": "1400叶及装满铜币的钱袋",
          "steps": ["走完最后存档点右侧台阶，先在崖壁小洞里开 1400 叶箱。", "再继续向上，沿高路到另一只从北路看得到却到不了的宝箱。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[12, 42], [11, 35], [8, 30], [6, 26], [6, 14], [14, 12]], "smooth": false, "label": "从深处存档点进剧情战场",
        "route": { "from": "最后存档点 E", "to": "蜥蜴人首领、艾尔哈特",
          "steps": ["沿存档点前方继续走，触发和艾尔哈特会合。", "随后向东进入房间挑战蜥蜴人首领，剧情后还有艾尔哈特单挑。"],
          "sources": [{ "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" }, { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[85, 66], [83, 57], [82, 49], [84, 37], [82, 25]], "smooth": false, "label": "桥前回环连接段",
        "route": { "from": "入口存档点南台阶外侧", "to": "木桥东侧桥头 B",
          "steps": ["桥前分岔走南侧长路，会经过 400 叶箱后折回入口存档点。"],
          "sources": [{ "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [126, 65], "to": "western_wellspring_sands", "label": "巢窟入口", "lp": "t", "dir": "东" },
      { "kind": "chest_red", "at": [85, 66], "tr": [0], "lp": "b" },
      { "kind": "chest_red", "at": [120, 53], "tr": [2], "note": "入口存档点上第一段台阶后，在第二段小台阶之前找隐藏坡道。", "lp": "r" },
      { "kind": "chest_red", "at": [117, 36], "tr": [1], "lp": "r" },
      { "kind": "chest_purple", "at": [121, 18], "tr": [3], "note": "需盗贼。", "lp": "b" },
      { "kind": "chest_red", "at": [77, 21], "tr": [4], "lp": "t" },
      { "kind": "chest_red", "at": [55, 67], "tr": [5], "lp": "l" },
      { "kind": "chest_red", "at": [43, 41], "tr": [6], "lp": "l" },
      { "kind": "landmark", "at": [34, 15], "label": "倒塌石柱", "lp": "t" },
      { "kind": "chest_red", "at": [36, 30], "tr": [7], "lp": "t" },
      { "kind": "save", "at": [12, 42], "label": "存档点", "lp": "l" },
      { "kind": "npc", "at": [6, 26], "label": "艾尔哈特", "lp": "r" },
      { "kind": "chest_red", "at": [40, 47], "tr": [8], "lp": "l" },
      { "kind": "chest_red", "at": [77, 42], "tr": [9], "lp": "r" },
      { "kind": "boss", "at": [14, 12], "label": "蜥蜴人首领／艾尔哈特", "lp": "r" },
      { "kind": "save", "at": [108, 60], "label": "入口存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 蜥蜴人巢窟、入口与木桥", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0206.html" },
      { "label": "ArrPeeGeeZ · 欧尔贝克第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-olberics_15.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "实走和宝箱索引共同确认先过桥再下桥，图上的交叉点不连通。罗盘方向随示意图，台阶方向以文字为准。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [108, 60], "roads": [0, 1, 3], "note": "入口先存档，南侧下阶取 400 叶，北侧上阶去主路。", "labelAt": [113, 56] },
      { "label": "B", "at": [82, 25], "roads": [6, 9, 19], "note": "东侧桥头与入口回环相接。", "labelAt": [87, 16] },
      { "label": "C", "at": [64, 25], "roads": [8, 9, 10, 11], "note": "西侧桥头可以下桥底、走南侧长路，或沿上层往西。", "labelAt": [58, 30] },
      { "label": "D", "at": [48, 24], "roads": [11, 12, 13], "note": "找崖边岔路取铜币或向北经过石柱。", "labelAt": [52, 18] },
      { "label": "E", "at": [12, 42], "roads": [15, 16, 18], "note": "右手楼梯去两箱，前方会合后到首领房。", "labelAt": [7, 49] }
    ],
    "crossings": [
      { "at": [73, 25], "over": 9, "under": 8, "note": "桥面与阶下道路分层", "labelAt": [72, 39] }
    ]
  },
  "southern_wellspring_sands": {
    "theme": "desert",
    "size": [122, 76],
    "note": "由威尔斯宾克南门下沙坡先经过一个存档点，走第一个 U 弯后贴上方岩壁可取火石。继续向西到第二存档点，附近楼梯右墙藏狙击手环。沿西段走到黑市门，最后一个红箱藏在洞口货箱后。",
    "zones": [
      { "kind": "cliff", "rect": [12, 42, 13, 7], "label": "黑市洞口岩壁" },
      { "kind": "rock", "poly": [[60, 18], [81, 20], [81, 24], [76, 31], [68, 32], [61, 26]], "label": "上段石缝" },
      { "kind": "rock", "poly": [[52, 38], [66, 42], [64, 49], [59, 56], [50, 52], [48, 45]], "label": "楼梯右侧岩石" },
      { "kind": "rock", "rect": [12, 60, 8, 4], "label": "货箱与坛子" }
    ],
    "paths": [
      { "kind": "main", "pts": [[107, 7], [107, 19], [105, 31], [108, 42], [98, 44], [89, 40], [83, 33]], "smooth": false, "label": "从威尔斯宾克南门进入废道",
        "route": { "from": "威尔斯宾克南门", "to": "第一个回弯 A",
          "steps": ["离镇后经过存档点沿沙坡南下。", "到近处石榴箱附近回弯转西，找开阔地。"],
          "sources": [{ "label": "Hrs-Game · 南威尔斯宾克废道与黑市入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[83, 33], [77, 38], [78, 46], [71, 48], [65, 39], [58, 35], [49, 37]], "smooth": false, "label": "废道中段向西到第二存档点",
        "route": { "from": "第一个回弯 A", "to": "黑市侧存档点 B",
          "steps": ["经回弯和开阔地一直向西，到第二个存档点。"],
          "sources": [{ "label": "Hrs-Game · 南威尔斯宾克废道与黑市入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[83, 33], [83, 26], [81, 20]], "smooth": false, "label": "回弯上侧贴岩壁",
        "route": { "from": "第一个回弯 A", "to": "岩缝口",
          "steps": ["走过入图后的第一个 U 弯，在开阔地朝北检查上方岩壁。"],
          "sources": [{ "label": "Hrs-Game · 南威尔斯宾克废道与黑市入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[81, 20], [74, 17], [63, 17]], "smooth": false, "label": "石壁空隙后的宝箱",
        "route": { "from": "岩缝口", "to": "火之精灵石（特大）",
          "steps": ["沿上方岩壁找到右边的石缝，贴岩转到景物后方开箱。"],
          "sources": [{ "label": "Hrs-Game · 南威尔斯宾克废道与黑市入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[49, 37], [44, 46], [42, 51]], "smooth": false, "label": "第二存档点南侧楼梯",
        "route": { "from": "黑市侧存档点 B", "to": "楼梯下方 C",
          "steps": ["到黑市附近的存档点，往南沿短台阶下行，查看右侧岩壁。"],
          "sources": [{ "label": "Hrs-Game · 南威尔斯宾克废道与黑市入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[42, 51], [49, 52], [53, 56], [62, 58]], "smooth": false, "label": "楼梯右墙暗路",
        "route": { "from": "楼梯下方 C", "to": "狙击手环",
          "steps": ["从黑市侧存档点下楼时沿右墙找暗路，沿下层弯道走到紫箱。"],
          "caution": "需泰里翁。",
          "sources": [{ "label": "Hrs-Game · 南威尔斯宾克废道与黑市入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[108, 42], [112, 50], [113, 55]], "smooth": false, "label": "城门下坡南端",
        "route": { "from": "城门侧回弯", "to": "BP恢复的石榴",
          "steps": ["威尔斯宾克南门出来，沿第一个存档点一直往南，下小砂坡到底开箱。"],
          "sources": [{ "label": "Hrs-Game · 南威尔斯宾克废道与黑市入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[42, 51], [40, 60], [33, 65], [25, 65], [20, 59], [21, 47]], "smooth": false, "label": "沿西段弯路去黑市",
        "route": { "from": "楼梯下方 C", "to": "黑市洞口",
          "steps": ["下第二存档点旁边的路后朝西，沿路转上有工作人员的黑市洞口。"],
          "caution": "泰里翁第3章要以偷来的道具获得入场方式。",
          "sources": [{ "label": "Hrs-Game · 南威尔斯宾克废道与黑市入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }]
        }
      },
      { "kind": "hidden", "pts": [[25, 65], [17, 70], [10, 68], [7, 62]], "smooth": false, "label": "绕到洞口货箱后",
        "route": { "from": "黑市洞口外的弯道", "to": "装满铜币的钱袋",
          "steps": ["到黑市洞口附近，检查下方两个罐子之间，从货箱后面的短路绕到红箱。"],
          "sources": [{ "label": "Hrs-Game · 南威尔斯宾克废道与黑市入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [107, 7], "to": "wellspring", "label": "往威尔斯宾克（南门）", "lp": "l", "dir": "北" },
      { "kind": "exit", "at": [21, 47], "to": "black_market", "label": "黑市洞口", "lp": "l", "dir": "北" },
      { "kind": "save", "at": [49, 37], "label": "黑市侧存档点", "lp": "t" },
      { "kind": "npc", "at": [21, 53], "label": "黑市工作人员×3", "npc": [0], "lp": "l" },
      { "kind": "chest", "at": [113, 55], "tr": [0], "lp": "t" },
      { "kind": "chest", "at": [63, 17], "tr": [1], "lp": "t" },
      { "kind": "chest_purple", "at": [62, 58], "tr": [2], "note": "泰里翁第3章时必定可开（需盗贼）。", "lp": "r" },
      { "kind": "chest_red", "at": [7, 62], "tr": [3], "note": "泰里翁第3章期间出现。", "lp": "t" },
      { "kind": "save", "at": [107, 19], "label": "城门侧存档点", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 南威尔斯宾克废道与黑市入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" },
      { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "两处存档点、连续折返与黑市门前木箱靠对照图和实走确认。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [83, 33], "roads": [0, 1, 2], "note": "回弯上侧贴岩去火石，沿主路向西继续。", "labelAt": [87, 27] },
      { "label": "B", "at": [49, 37], "roads": [1, 4], "note": "黑市一侧存档点，往南找下行台阶。", "labelAt": [45, 32] },
      { "label": "C", "at": [42, 51], "roads": [4, 5, 7], "note": "楼梯右壁的暗路去紫箱，向西继续到黑市。", "labelAt": [39, 56] }
    ]
  },
  "black_market": {
    "theme": "cave",
    "size": [119, 77],
    "note": "从废道进入市场，入口右墙的隐藏坡通火之精灵石，北边货堆藏HP恢复的葡萄。触发追击后沿火把、坡道与存档点前进，中段有喽啰战。之后到盖雷斯房，最后存档点上方的长弓须第3章通关后回来取。",
    "zones": [
      { "kind": "room", "rect": [65, 43, 48, 29], "label": "入口市场厅" },
      { "kind": "room", "rect": [34, 26, 26, 20], "label": "火把与坡道" },
      { "kind": "room", "rect": [11, 8, 37, 16], "label": "喽啰战岔巷" },
      { "kind": "room", "rect": [84, 8, 32, 19], "label": "最终存档点与首领房" }
    ],
    "paths": [
      { "kind": "main", "pts": [[94, 70], [94, 61], [86, 58], [77, 58]], "smooth": false, "label": "进黑市到入口一带",
        "route": { "from": "南威尔斯宾克废道", "to": "市场入口岔口 A",
          "steps": ["泰里翁第3章先解决入场条件，进洞后到第一侧的厅和存档处。", "往上方市场大厅走会触发追击剧情。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[43, 31], [32, 30], [18, 29], [9, 29]], "smooth": false, "label": "第二存档点左侧钱箱",
        "route": { "from": "喽啰战前存档点 D", "to": "10000叶",
          "steps": ["在追击路第五火把附近走上坡，左手能看见存档点。", "从该存档点继续向西到红箱。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[77, 58], [66, 58], [59, 52], [51, 52]], "smooth": false, "label": "由市场厅往主路西段",
        "route": { "from": "市场入口岔口 A", "to": "货堆岔口 B",
          "steps": ["从市场往西走，进主路之前检查北面的货堆和岩石。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }]
        }
      },
      { "kind": "minor", "pts": [[51, 52], [50, 46], [49, 42]], "smooth": false, "label": "主路前沿货堆上转",
        "route": { "from": "货堆岔口 B", "to": "隐藏入口",
          "steps": ["从货堆和洞壁之间的北向短路绕到第一支火把附近。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[49, 42], [46, 45], [43, 48]], "smooth": false, "label": "摊位后第一火把藏路",
        "route": { "from": "北面货堆后", "to": "HP恢复的葡萄（大）",
          "steps": ["转西前先从货堆之后绕到火把北面，找隐藏的短道与箱。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[73, 22], [73, 15], [78, 9]], "smooth": false, "label": "北侧无火把的上坡",
        "route": { "from": "喽啰战后的分岔 E", "to": "恐怖耐性石",
          "steps": ["喽啰战后沿北侧不点火把的通道，找到向上的坡道，绕到紫色宝箱。"],
          "caution": "需泰里翁。",
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[77, 58], [84, 51], [91, 48], [102, 50]], "smooth": false, "label": "入口厅右边沿货堆绕",
        "route": { "from": "市场入口岔口 A", "to": "入口厅右端",
          "steps": ["回到入口厅后取右手侧洞壁路径，来到右端的回弯。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }]
        }
      },
      { "kind": "stairs", "pts": [[102, 50], [99, 44], [88, 42], [80, 45], [84, 51]], "smooth": false, "label": "入口厅北侧环路",
        "route": { "from": "入口厅右端", "to": "市场厅北边回环",
          "steps": ["沿洞室外缘可绕回入口厅；向东贴洞壁下坡才通火石箱。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }]
        }
      },
      { "kind": "hidden", "pts": [[102, 50], [108, 52], [110, 60], [105, 62]], "smooth": false, "label": "入口右墙暗坡",
        "route": { "from": "入口厅右端", "to": "火之精灵石（特大）",
          "steps": ["一进黑市先查看右手墙边的隐藏坡，往下绕到下方的箱。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[51, 52], [45, 60], [38, 63], [32, 58], [33, 52]], "smooth": false, "label": "追击主路至第四支火把",
        "route": { "from": "货堆岔口 B", "to": "第一交叉口 C",
          "steps": ["沿目标逃走的路往西，走到第四支火把所在的南北分岔。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[33, 52], [27, 54], [23, 61], [15, 62], [8, 62]], "smooth": false, "label": "第四火把岔路向南",
        "route": { "from": "第一交叉口 C", "to": "SP全体恢复的李子",
          "steps": ["追击主路到第四支火把，在第一个交叉口取向南的路，开普通箱。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[33, 52], [35, 46], [43, 41], [46, 37], [43, 31], [46, 25], [60, 23]], "smooth": false, "label": "第五火把上坡至喽啰战",
        "route": { "from": "第一交叉口 C", "to": "喽啰战后的分岔 E",
          "steps": ["回到交叉口取北路，从第五个火把附近上坡。", "先在左侧存档，继续往北接近谈话的盗贼团，触发喽啰战。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[46, 25], [34, 22], [26, 15], [16, 15]], "smooth": false, "label": "喽啰战后沿左侧走到底",
        "route": { "from": "喽啰战位置", "to": "光之避邪符",
          "steps": ["触发喽啰战后，往左取第七支火把附近的岔路。", "沿路走到死路尽头开红箱。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[60, 23], [65, 19], [73, 22], [81, 25], [91, 22], [100, 20], [112, 20]], "smooth": false, "label": "喽啰战后去最终存档点与盖雷斯",
        "route": { "from": "喽啰战后的分岔 E", "to": "盖雷斯",
          "steps": ["击败小喽啰后绕山洞继续向东，先到最后存档点。", "存档后进最终战房。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }]
        }
      },
      { "kind": "hidden", "pts": [[43, 41], [48, 39], [56, 40], [58, 44]], "smooth": false, "label": "第五火把忽略坡道取右侧暗道",
        "route": { "from": "第五个火把附近", "to": "BP恢复的石榴（特大）",
          "steps": ["到第五个火把，先走右边岩石里的隐藏通路。", "下坡到另一边的箱子再回主路。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[100, 20], [96, 15], [94, 9]], "smooth": false, "label": "最终存档点上方的长弓",
        "route": { "from": "盖雷斯前存档点 F", "to": "战姬的大弓",
          "steps": ["泰里翁第3章通关后回黑市，在最终存档点附近找向上的通路，调查首领房上方箱。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[60, 23], [62, 30], [71, 31], [80, 29], [81, 25]], "smooth": false, "label": "后段回环岩后暗道",
        "route": { "from": "喽啰战后的分岔 E", "to": "HP全体恢复的葡萄",
          "steps": ["主路分成两条后又汇合，在上坡对面的石块后找隐藏路。", "沿回环低处开箱后可继续到汇合点。"],
          "sources": [{ "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" }, { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [94, 70], "to": "southern_wellspring_sands", "label": "入口（往南废道）", "lp": "r", "dir": "南" },
      { "kind": "save", "at": [77, 58], "label": "第一个存档点", "lp": "b" },
      { "kind": "chest_red", "at": [9, 29], "tr": [4], "lp": "r" },
      { "kind": "chest", "at": [43, 48], "tr": [0], "lp": "t" },
      { "kind": "chest_purple", "at": [78, 9], "tr": [7], "note": "泰里翁第3章时必定可开（需盗贼）。", "lp": "t" },
      { "kind": "chest_red", "at": [71, 31], "tr": [6], "note": "喽啰战后两路汇合前，盘绕的低路转过岩石可见。", "lp": "b" },
      { "kind": "chest", "at": [105, 62], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [8, 62], "tr": [2], "lp": "r" },
      { "kind": "danger", "at": [46, 25], "label": "达留斯手下（剧情战）", "lp": "l" },
      { "kind": "chest_red", "at": [16, 15], "tr": [5], "lp": "t" },
      { "kind": "chest", "at": [58, 44], "tr": [3], "note": "第五支火把附近，沿右手岩壁里的隐藏坡道下行。", "lp": "b" },
      { "kind": "save", "at": [100, 20], "label": "Boss房存档点", "lp": "b" },
      { "kind": "chest_red", "at": [94, 9], "tr": [8], "note": "泰里翁第3章通关后才能拿。", "lp": "l" },
      { "kind": "boss", "at": [112, 20], "label": "盖雷斯 & 盗贼团干部×2", "lp": "t" },
      { "kind": "save", "at": [43, 31], "label": "喽啰战前存档点", "lp": "t" },
      { "kind": "landmark", "at": [33, 52], "label": "第四支火把", "lp": "b" },
      { "kind": "landmark", "at": [43, 41], "label": "第五支火把", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 黑市与剧情追击路线", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0207.html" },
      { "label": "ArrPeeGeeZ · 泰里翁第3章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-therions_19.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "入口暗坡、三个存档点、喽啰战、盖雷斯房和战后长弓依攻略图与实走分开标示。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [77, 58], "roads": [0, 2, 6], "note": "入口厅西侧去追击主路，右侧墙后有火石。", "labelAt": [75, 66] },
      { "label": "B", "at": [51, 52], "roads": [2, 3, 9], "note": "先向上进货堆暗路，或继续去第四火把。", "labelAt": [55, 48] },
      { "label": "C", "at": [33, 52], "roads": [9, 10, 11], "note": "南路拿李子篮；向北上坡去喽啰战。", "labelAt": [27, 48] },
      { "label": "D", "at": [43, 31], "roads": [1, 11], "note": "左侧钱箱与北面剧情战。", "labelAt": [40, 27] },
      { "label": "E", "at": [60, 23], "roads": [11, 13, 16], "note": "喽啰战后，主路拐东，岩后有回环捷径。", "labelAt": [57, 18] },
      { "label": "F", "at": [100, 20], "roads": [13, 15], "note": "最后存档，长弓须章节后再来。", "labelAt": [102, 28] }
    ]
  },
  "eastern_wellspring_sands": {
    "theme": "desert",
    "size": [121, 77],
    "note": "北威尔斯宾克入口旁向右取钱袋。中央有仙人掌路牌，东岔经存档点去斯托冈德，南侧两条沙路在马尔沙利姆方向的出口前汇合。路牌背后、棕榈叶下和东端小坡下各有隐蔽的箱。",
    "zones": [
      { "kind": "rock", "poly": [[21, 28], [40, 27], [39, 35], [33, 42], [22, 41]], "label": "西侧矮坡" },
      { "kind": "rock", "poly": [[67, 42], [75, 44], [79, 50], [72, 56], [66, 53]], "label": "东侧矮坡" },
      { "kind": "rock", "poly": [[71, 22], [91, 21], [104, 22], [110, 27], [98, 28], [83, 28]], "label": "斯托冈德岩壁" }
    ],
    "paths": [
      { "kind": "main", "pts": [[34, 7], [34, 18], [41, 26], [46, 36], [52, 42]], "smooth": false, "label": "从北沙道到中央路牌",
        "route": { "from": "北威尔斯宾克沙道", "to": "中央路牌 A",
          "steps": ["进图向南走，进开阔沙地后找到靠着仙人掌的中央路牌。"],
          "sources": [{ "label": "Hrs-Game · 东威尔斯宾克沙道路线与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }]
        }
      },
      { "kind": "main", "pts": [[52, 42], [63, 34], [75, 36], [88, 35], [101, 31], [113, 30]], "smooth": false, "label": "存档点往东去斯托冈德",
        "route": { "from": "中央路牌 A", "to": "西斯托冈德山道",
          "steps": ["沿开阔地往东，到西斯托冈德山道的支路。", "经过存档点后继续向东。"],
          "sources": [{ "label": "Hrs-Game · 东威尔斯宾克沙道路线与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }]
        }
      },
      { "kind": "main", "pts": [[52, 42], [46, 48], [46, 58], [51, 65], [48, 73]], "smooth": false, "label": "南下去东马尔沙利姆沙道",
        "route": { "from": "中央路牌 A", "to": "东马尔沙利姆沙道",
          "steps": ["从中央路牌往南，沿开阔沙地的西侧通道绕下行。", "过南端两路汇合处继续往南。"],
          "sources": [{ "label": "Hrs-Game · 东威尔斯宾克沙道路线与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[57, 56], [65, 56], [71, 51]], "smooth": false, "label": "路牌东南高处紫箱",
        "route": { "from": "南侧东凹口", "to": "察知手环",
          "steps": ["走到南出口之前检查右边的矮坡，往路牌东南靠近仙人掌和棕榈树之间的空地。"],
          "caution": "紫箱需泰里翁。",
          "sources": [{ "label": "Hrs-Game · 东威尔斯宾克沙道路线与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[101, 31], [98, 40], [89, 42], [78, 41]], "smooth": false, "label": "东出口路南侧的小坡折返",
        "route": { "from": "西斯托冈德出口道", "to": "愚人金矿石",
          "steps": ["由斯托冈德方向存档点沿出口路走，在向南的小坡下一段。", "折回沿与主路并行的短路向西查找宝箱。"],
          "sources": [{ "label": "Hrs-Game · 东威尔斯宾克沙道路线与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[34, 18], [47, 18], [57, 21], [64, 21]], "smooth": false, "label": "北入口取右方短路",
        "route": { "from": "北威尔斯宾克沙道入口内", "to": "装满铜币的钱袋",
          "steps": ["进图先右转，沿岔路经过仙人掌到红箱，然后折回。"],
          "sources": [{ "label": "Hrs-Game · 东威尔斯宾克沙道路线与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[46, 48], [38, 44], [27, 43]], "smooth": false, "label": "中央路牌西南的棕榈树",
        "route": { "from": "南侧沙地", "to": "雷之精灵石（特大）",
          "steps": ["从存档点走向西边小坡，沿路牌左下方向走。", "检查被棕榈叶盖住一部分的箱子。"],
          "sources": [{ "label": "Hrs-Game · 东威尔斯宾克沙道路线与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[52, 42], [51, 36], [52, 31]], "smooth": false, "label": "仙人掌路牌背后",
        "route": { "from": "中央路牌 A", "to": "HP恢复的葡萄（大）",
          "steps": ["走到区域中部靠仙人掌的实体路牌，绕到路牌背面找箱。"],
          "sources": [{ "label": "Hrs-Game · 东威尔斯宾克沙道路线与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[63, 34], [64, 44], [57, 56], [51, 65]], "smooth": false, "label": "东侧沙地绕回南出口",
        "route": { "from": "东出口内的开阔地", "to": "南端汇合 B",
          "steps": ["从较东侧的沙路往南经过小高地，再折西，接回南端出口。"],
          "sources": [{ "label": "Hrs-Game · 东威尔斯宾克沙道路线与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" }, { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [34, 7], "to": "northern_wellspring_sands", "label": "往北威尔斯宾克沙道", "lp": "t", "dir": "北" },
      { "kind": "exit", "at": [113, 30], "to": "highlands/west_stonegard_pass", "label": "往西斯托冈德山道", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [48, 73], "to": "eastern_marsalim_sands", "label": "往东马尔沙利姆沙道", "lp": "l", "dir": "南" },
      { "kind": "landmark", "at": [52, 42], "label": "中央路牌", "lp": "b", "navigation": "signpost" },
      { "kind": "chest", "at": [52, 31], "tr": [4], "label": "HP恢复的葡萄（大）", "note": "路标后方（位置为示意）。", "lp": "r" },
      { "kind": "chest_red", "at": [64, 21], "tr": [2], "label": "装满铜币的钱袋", "note": "入口处往右，沿路经过仙人掌（位置为示意）。", "lp": "b" },
      { "kind": "chest", "at": [78, 41], "tr": [1], "label": "愚人金矿石", "note": "存档点左侧下小坡后折返（位置为示意）。", "lp": "t" },
      { "kind": "chest_purple", "at": [71, 51], "tr": [0], "label": "察知手环", "note": "需盗贼：路标东南方的小空地，仙人掌与棕榈树之间。", "lp": "l" },
      { "kind": "chest", "at": [27, 43], "tr": [3], "label": "雷之精灵石（特大）", "note": "路标左下方，被棕榈叶遮住。", "lp": "t" },
      { "kind": "save", "at": [75, 36], "label": "东岔路存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 东威尔斯宾克沙道路线与存档点", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0203.html" },
      { "label": "ArrPeeGeeZ · 北、东威尔斯宾克沙道", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-northern_15.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "入口右路、中央路牌、南侧两路汇合和存档点均已核对。开阔地的折线是推荐走位。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [52, 42], "roads": [0, 1, 2, 7], "note": "路牌附近分东去山道、南去马尔沙利姆。", "labelAt": [54, 35] },
      { "label": "B", "at": [51, 65], "roads": [2, 8], "note": "两条南向沙路在出口前汇合。", "labelAt": [58, 68] }
    ]
  },
  "eastern_marsalim_sands": {
    "theme": "desert",
    "size": [117, 74],
    "note": "马尔沙利姆在地图西北，东威尔斯宾克沙道在东北。靠东岩带的开阔地有路牌，沿岩带南下去地下墓地，向西走石桥过到城门侧。靠城门一端的桥头左手有李子篮。",
    "zones": [
      { "kind": "rock", "poly": [[36, 8], [62, 12], [63, 25], [51, 31], [38, 30], [34, 25]], "label": "城桥旁断崖" },
      { "kind": "rock", "poly": [[34, 43], [50, 41], [56, 49], [45, 59], [31, 56], [30, 49]], "label": "桥下岩谷" },
      { "kind": "rock", "poly": [[104, 8], [115, 8], [116, 54], [105, 56], [102, 44]], "label": "东侧岩带" },
      { "kind": "cliff", "poly": [[97, 57], [114, 54], [115, 64], [109, 68], [101, 65]], "label": "地下墓地入口" }
    ],
    "paths": [
      { "kind": "main", "pts": [[100, 8], [100, 20], [95, 31], [90, 37], [76, 42], [65, 44], [55, 39], [50, 36]], "smooth": false, "label": "北部沙道沿岩带到城桥",
        "route": { "from": "东威尔斯宾克沙道", "to": "石桥东侧桥头 B",
          "steps": ["从北部沙道进图，沿东缘南下。", "到独立岩柱与路标，再转西、寻找通向马尔沙利姆的石桥。"],
          "sources": [{ "label": "Hrs-Game · 东马尔沙利姆沙道、石桥与地下墓地", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0208.html" }, { "label": "ArrPeeGeeZ · 东马尔沙利姆沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-eastern.html" }]
        }
      },
      { "kind": "minor", "pts": [[90, 37], [98, 42], [99, 50], [93, 59], [96, 66], [107, 68]], "smooth": false, "label": "由沙地分岔去地下墓地",
        "route": { "from": "路牌与石柱岔口 A", "to": "马尔沙利姆地下墓地",
          "steps": ["离开路标区，沿东侧岩带南走，顺岩隙转到东南端。", "找到地下墓地洞口进入。"],
          "caution": "洞窟危险度 50。",
          "sources": [{ "label": "Hrs-Game · 东马尔沙利姆沙道、石桥与地下墓地", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0208.html" }, { "label": "ArrPeeGeeZ · 东马尔沙利姆沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-eastern.html" }]
        }
      },
      { "kind": "minor", "pts": [[95, 31], [88, 28]], "smooth": false, "label": "路牌右手岩柱",
        "route": { "from": "路牌旁岩柱", "to": "雷之精灵石（特大）",
          "steps": ["找到路牌后查其右边不相连的岩柱脚下，宝箱紧贴石柱。"],
          "sources": [{ "label": "Hrs-Game · 东马尔沙利姆沙道、石桥与地下墓地", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0208.html" }, { "label": "ArrPeeGeeZ · 东马尔沙利姆沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-eastern.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[31, 37], [28, 40], [25, 43]], "smooth": false, "label": "过石桥后在棕榈和墙间取箱",
        "route": { "from": "石桥西侧桥头 C", "to": "SP全体恢复的李子",
          "steps": ["从沙地过石桥往马尔沙利姆方向去，在桥头左手的墙和棕榈树之间找宝箱。"],
          "sources": [{ "label": "Hrs-Game · 东马尔沙利姆沙道、石桥与地下墓地", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0208.html" }, { "label": "ArrPeeGeeZ · 东马尔沙利姆沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-eastern.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[90, 37], [80, 33], [71, 32], [66, 27]], "smooth": false, "label": "北入口内的两棵棕榈树",
        "route": { "from": "路牌与石柱岔口 A", "to": "20000叶",
          "steps": ["由东威尔斯宾克沙道入口沿开阔地南行，找左方两棵棕榈树。", "可用路牌旁另一根岩石定位，在靠下那棵树与岩石后面找紫箱。"],
          "caution": "需泰里翁。",
          "sources": [{ "label": "Hrs-Game · 东马尔沙利姆沙道、石桥与地下墓地", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0208.html" }, { "label": "ArrPeeGeeZ · 东马尔沙利姆沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-eastern.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[50, 36], [40, 36], [31, 37]], "smooth": false, "label": "通马尔沙利姆的石桥",
        "route": { "from": "石桥东侧桥头 B", "to": "石桥西侧桥头 C",
          "steps": ["从沙地沿石桥过到城门侧。", "过桥后留意左手棕榈树边的箱，再往北去城门。"],
          "sources": [{ "label": "Hrs-Game · 东马尔沙利姆沙道、石桥与地下墓地", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0208.html" }, { "label": "ArrPeeGeeZ · 东马尔沙利姆沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-eastern.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[31, 37], [24, 29], [25, 19], [25, 8]], "smooth": false, "label": "城桥西侧去马尔沙利姆",
        "route": { "from": "石桥西侧桥头 C", "to": "马尔沙利姆",
          "steps": ["走过石桥，沿城门前沙路向北进入马尔沙利姆。"],
          "sources": [{ "label": "Hrs-Game · 东马尔沙利姆沙道、石桥与地下墓地", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0208.html" }, { "label": "ArrPeeGeeZ · 东马尔沙利姆沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-eastern.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [100, 8], "to": "eastern_wellspring_sands", "label": "往东威尔斯宾克沙道", "lp": "l", "dir": "北" },
      { "kind": "exit", "at": [25, 8], "to": "marsalim", "label": "往马尔沙利姆", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [107, 68], "to": "marsalim_catacombs", "label": "马尔沙利姆地下墓地", "lp": "l", "dir": "东" },
      { "kind": "landmark", "at": [90, 37], "label": "岩柱旁路牌", "lp": "t", "navigation": "signpost" },
      { "kind": "danger", "at": [76, 42], "label": "迦缔吉夜群", "lp": "b" },
      { "kind": "chest", "at": [25, 43], "tr": [0], "label": "SP全体恢复的李子", "note": "石桥过桥后左侧，墙与棕榈树之间。", "lp": "l" },
      { "kind": "chest", "at": [88, 28], "tr": [1], "label": "雷之精灵石（特大）", "note": "路标正右方，紧贴孤立的岩柱。", "lp": "l" },
      { "kind": "chest_purple", "at": [66, 27], "tr": [2], "label": "20000叶", "note": "需盗贼：入口处左侧两棵棕榈树下方（攻略の虎、TrueAchievements 一致）。", "lp": "l" },
      { "kind": "save", "at": [31, 37], "label": "石桥一带存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 东马尔沙利姆沙道、石桥与地下墓地", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0208.html" },
      { "label": "ArrPeeGeeZ · 东马尔沙利姆沙道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-eastern.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "两个北入口、东南墓地以及石桥已对照。桥下地貌和坐标为相对示意，路线可由桥面从沙地到城门。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [90, 37], "roads": [0, 1, 4], "note": "由此可西去石桥，或向南赴地下墓地。", "labelAt": [90, 43] },
      { "label": "B", "at": [50, 36], "roads": [0, 5], "note": "石桥东端。", "labelAt": [54, 31] },
      { "label": "C", "at": [31, 37], "roads": [3, 5, 6], "note": "过桥后北上进城，向左在棕榈与墙间开箱。", "labelAt": [26, 35] }
    ]
  }
});

OT2.addDetail("sunlands", {
  "marsalim_catacombs": {
    "theme": "dungeon",
    "size": [126, 73],
    "note": "从沙道入口向东，经存档点和宽台阶。沙漠虫房外还有两组台阶，均可先探索。最右一组往右取HP/SP恢复的果酱，继续下行取石榴。左边一组通西回廊，沿途拱门右壁和回廊北墙各藏一条暗道。",
    "zones": [
      { "kind": "room", "rect": [5, 20, 17, 14], "label": "入口" },
      { "kind": "room", "rect": [44, 7, 16, 16], "label": "紫箱高台" },
      { "kind": "room", "rect": [75, 7, 25, 20], "label": "沙漠虫房" },
      { "kind": "room", "rect": [26, 39, 52, 25], "label": "西侧低层回廊" },
      { "kind": "room", "rect": [101, 46, 21, 21], "label": "右侧低层" }
    ],
    "paths": [
      { "kind": "main", "pts": [[6, 25], [17, 25], [18, 31], [35, 31], [41, 35], [49, 35], [49, 15], [58, 15], [58, 32], [71, 32]], "smooth": false, "label": "从入口经存档点与首组台阶",
        "route": { "from": "东马尔沙利姆沙道", "to": "沙漠虫房前岔口 A",
          "steps": ["向东进入地下墓地，经过入口存档点和宽台阶。", "取完上层箱后继续向东，走到会提示有危险的沙漠虫房外。"],
          "sources": [{ "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" }, { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" }]
        }
      },
      { "kind": "stairs", "pts": [[49, 35], [49, 15], [53, 11]], "smooth": false, "label": "第一组台阶坡顶的紫箱",
        "route": { "from": "入口存档点东侧的宽台阶", "to": "大蛇短剑",
          "steps": ["从入口存档点向东，登上宽台阶，靠最里的墙查看尘土里的紫箱。"],
          "caution": "需泰里翁。",
          "sources": [{ "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" }, { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[58, 15], [60, 22], [65, 22]], "smooth": false, "label": "宽台阶后右壁的暗门",
        "route": { "from": "大蛇短剑所在高台", "to": "HP/SP/BP恢复的果酱",
          "steps": ["取紫箱后过短阶，贴右侧石壁摸到暗门，走到内侧开红箱。"],
          "sources": [{ "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" }, { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[71, 32], [79, 32], [79, 23], [88, 23], [88, 16]], "smooth": false, "label": "进入沙漠虫房",
        "route": { "from": "沙漠虫房前岔口 A", "to": "沙漠虫",
          "steps": ["从有危险预感的门口进入大房间，遭遇沙漠虫。"],
          "caution": "两组侧面台阶可先走，进入首领房会触发战斗。",
          "sources": [{ "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" }, { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" }]
        }
      },
      { "kind": "minor", "pts": [[88, 16], [92, 12], [94, 8]], "smooth": false, "label": "首领房沙中半埋的长枪",
        "route": { "from": "沙漠虫战斗位置", "to": "名手之枪",
          "steps": ["击败沙漠虫后走到首领房最里侧，检查双火盆附近的沙地。"],
          "sources": [{ "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" }, { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[71, 32], [94, 32], [100, 32], [109, 37], [109, 44], [105, 50]], "smooth": false, "label": "首领房右侧两架楼梯中最右的一组",
        "route": { "from": "沙漠虫房前岔口 A", "to": "右侧楼梯下端岔口 B",
          "steps": ["从首领房门外沿通道继续往东，到并排两组楼梯。", "取最右边的一组，往下走到低处岔路。"],
          "sources": [{ "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" }, { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[105, 50], [116, 50], [118, 54]], "smooth": false, "label": "右组台阶岔路往右",
        "route": { "from": "右侧楼梯下端岔口 B", "to": "HP/SP恢复的果酱",
          "steps": ["取最右侧的几段楼梯，在低处岔口往右走开红箱。"],
          "sources": [{ "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" }, { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[105, 50], [105, 58], [110, 63]], "smooth": false, "label": "右组台阶岔路继续向下",
        "route": { "from": "右侧楼梯下端岔口 B", "to": "BP恢复的石榴（特大）",
          "steps": ["在右侧楼梯下端的岔口别转右，沿向下的楼梯继续下行，到低处尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" }, { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[100, 32], [100, 40], [89, 40], [82, 42], [71, 42], [63, 42], [55, 42], [43, 47], [36, 52], [44, 58], [52, 59]], "smooth": false, "label": "左组台阶下至西回廊末端",
        "route": { "from": "首领房右侧双楼梯口 C", "to": "HP全体恢复的葡萄",
          "steps": ["从首领房右侧两组楼梯取左边一组，沿低处回廊向西，经过几道拱门。", "沿阳台外侧绕行，到回廊末端开红箱。"],
          "sources": [{ "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" }, { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[63, 42], [61, 49], [73, 49], [75, 54]], "smooth": false, "label": "拱门内右墙的暗门",
        "route": { "from": "西回廊第一道拱门", "to": "恐怖耐性石",
          "steps": ["由左组台阶下到西向回廊，进入拱门后检查右墙。", "沿暗道走到此前从别处能看到却拿不到的宝箱。"],
          "sources": [{ "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" }, { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[43, 47], [39, 44], [32, 44], [30, 51]], "smooth": false, "label": "西回廊北墙藏门",
        "route": { "from": "西回廊末端前", "to": "天使军刀",
          "steps": ["从HP全体恢复的葡萄所在的末端折回一小段，贴北墙找隐藏门，钻进去开红箱。"],
          "sources": [{ "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" }, { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 25], "to": "eastern_marsalim_sands", "label": "入口", "lp": "t", "dir": "西" },
      { "kind": "save", "at": [35, 31], "label": "存档点", "lp": "b" },
      { "kind": "chest_purple", "at": [53, 11], "tr": [0], "label": "大蛇短剑", "note": "需盗贼：上台阶后最里的墙边（被尘土遮住）。", "lp": "t" },
      { "kind": "chest_red", "at": [65, 22], "tr": [1], "label": "HP/SP/BP恢复的果酱", "note": "紧挨紫宝箱，贴右侧石壁的隐藏通路。", "lp": "r" },
      { "kind": "gate", "at": [79, 23], "label": "三扇门（危险的预感）", "lp": "t" },
      { "kind": "boss", "at": [88, 16], "label": "沙漠虫（隐藏Boss）", "lp": "l" },
      { "kind": "chest_red", "at": [94, 8], "tr": [7], "label": "名手之枪", "note": "击败沙漠虫后才能开启，半埋在Boss房深处的沙中。", "lp": "r" },
      { "kind": "chest_red", "at": [118, 54], "tr": [2], "label": "HP/SP恢复的果酱", "note": "最右一组台阶下行，分岔处往右。", "lp": "l" },
      { "kind": "chest", "at": [110, 63], "tr": [3], "label": "BP恢复的石榴（特大）", "note": "同一组台阶，分岔处往下继续下行。", "lp": "l" },
      { "kind": "landmark", "at": [63, 42], "label": "第一座拱门", "lp": "b" },
      { "kind": "chest_red", "at": [75, 54], "tr": [4], "label": "恐怖耐性石", "note": "拱门内右壁的隐藏通路尽头。", "lp": "r" },
      { "kind": "chest_red", "at": [30, 51], "tr": [5], "label": "天使军刀", "note": "沿北墙的隐藏通路。", "lp": "l" },
      { "kind": "chest_red", "at": [52, 59], "tr": [6], "label": "HP全体恢复的葡萄", "note": "左侧回廊尽头的死路。", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 地下墓地、三道楼梯与八只箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0209.html" },
      { "label": "ArrPeeGeeZ · 马尔沙利姆地下墓地实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-marsalim.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "各层确切连接依照地下墓地实走，能否从别处看见宝箱不等于该层有路。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [71, 32], "roads": [0, 3, 5], "note": "北面进入沙漠虫房，沿门外通道往东去两组楼梯。", "labelAt": [68, 26] },
      { "label": "B", "at": [105, 50], "roads": [5, 6, 7], "note": "右岔取HP/SP恢复的果酱，沿楼梯继续下行取石榴。", "labelAt": [98, 53] },
      { "label": "C", "at": [100, 32], "roads": [5, 8], "note": "右边一组下较多台阶，左边一组转入向西回廊。", "labelAt": [106, 28] }
    ]
  },  "marsalim": {
    "theme": "city",
    "size": [122, 76],
    "note": "南端由东马尔沙利姆沙道进城，中央广场向北去王宫，城西门通遗迹之路。武器店一侧台阶上骑士据点，集市右侧摊位旁是睡眠瓶，城西守门民家内有紫箱。",
    "zones": [
      { "kind": "building", "rect": [39, 22, 12, 13], "label": "酒馆" },
      { "kind": "building", "rect": [88, 36, 13, 10], "label": "武器店" },
      { "kind": "building", "rect": [104, 15, 13, 13], "label": "圣火骑士据点" },
      { "kind": "building", "rect": [80, 60, 11, 7], "label": "旅店" },
      { "kind": "building", "rect": [65, 58, 11, 8], "label": "道具店" },
      { "kind": "house", "rect": [16, 34, 14, 10], "label": "守门民家" },
      { "kind": "plaza", "rect": [49, 41, 21, 12], "label": "中央广场" },
      { "kind": "house", "rect": [100, 48, 13, 7], "label": "集市摊位" }
    ],
    "paths": [
      { "kind": "main", "pts": [[80, 70], [80, 61], [68, 57], [55, 51], [40, 46], [29, 46], [17, 49], [7, 53]], "smooth": false, "label": "由城南经中央广场到西门",
        "route": { "from": "东马尔沙利姆沙道", "to": "通往灰色沙丘遗迹的道路",
          "steps": ["从东马尔沙利姆沙道进城，沿南街往上到中央路口。", "沿城西街走过民房和圣火骑士，抵达通往遗迹之路的西门。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "stairs", "pts": [[92, 54], [100, 48], [100, 37], [108, 32]], "smooth": false, "label": "庭院右侧台阶上圣火骑士处",
        "route": { "from": "城市东侧街道", "to": "圣火骑士据点",
          "steps": ["从城门内的集市沿右侧街道，过武器店旁的台阶。", "到上方圣火骑士所在的大房子。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "minor", "pts": [[108, 32], [113, 26], [112, 20]], "smooth": false, "label": "骑士据点找艾丽莎",
        "route": { "from": "东侧上层据点", "to": "艾丽莎",
          "steps": ["登上城右侧台阶，从武器店走到骑士据点；海茵特第4章来这里找艾丽莎。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "minor", "pts": [[108, 32], [103, 26], [94, 24]], "smooth": false, "label": "骑士旁上层调查点",
        "route": { "from": "东侧上层据点", "to": "火之精灵石（特大）",
          "steps": ["先向通往遗迹之路台阶上的圣火骑士取情报，再循游戏内发光提示到上侧调查。"],
          "caution": "具体屋边点为示意。",
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "stairs", "pts": [[40, 46], [35, 40], [34, 34], [40, 30]], "smooth": false, "label": "城西街上到左侧露台",
        "route": { "from": "中央广场西侧", "to": "酒馆西侧平台",
          "steps": ["从城中向西，找到通往酒馆区的楼梯，从西边上露台。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }]
        }
      },
      { "kind": "main", "pts": [[55, 51], [61, 45], [65, 37], [67, 25]], "smooth": false, "label": "中央广场向北去王宫",
        "route": { "from": "中央广场 A", "to": "马尔沙利姆 -王宫-",
          "steps": ["由中央广场循正面通道向北，走入马尔沙利姆 -王宫-正门。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "minor", "pts": [[92, 54], [95, 48], [93, 44]], "smooth": false, "label": "东街武器店",
        "route": { "from": "东侧街道 B", "to": "武器店",
          "steps": ["沿集市东北街道到武器店门前。", "打听后如门口发光，可拾取SP全体恢复的李子。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "stairs", "pts": [[55, 51], [50, 43], [46, 36]], "smooth": false, "label": "广场西北上酒馆台阶",
        "route": { "from": "中央广场 A", "to": "酒馆入口",
          "steps": ["由城中央向西北上台阶到酒馆。", "宫门老妇的隐藏物情报指向酒馆旁的台阶顶。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 61], [86, 57], [92, 54], [100, 56]], "smooth": false, "label": "向东进入旅店与集市",
        "route": { "from": "城门内的南街", "to": "集市及旅店",
          "steps": ["从沙道方向进城，走南街右手小路，进入集市和旅店门前一带。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "minor", "pts": [[108, 32], [103, 29], [98, 28]], "smooth": false, "label": "武器店上方楼梯后的房屋边",
        "route": { "from": "上层武器店旁的骑士据点", "to": "黑暗治疗药草",
          "steps": ["从武器店上台阶到圣火骑士，绕过他左手的墙角到后方房子旁，查看药草箱。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[100, 56], [106, 53], [109, 51]], "smooth": false, "label": "集市右侧摊位旁的箱",
        "route": { "from": "南侧集市", "to": "睡眠瓶",
          "steps": ["从存档点沿集市往东，经过老贵族和剑士尤里。", "查右边绿帽商人附近靠阶梯、被摊位遮住的箱。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[29, 46], [25, 41], [20, 39]], "smooth": false, "label": "城西守门民家里的紫箱",
        "route": { "from": "城西街角", "to": "精神弓",
          "steps": ["城西进入由镇民守着的房屋，先击败镇民；屋内的女子可引导或诱惑让开。", "绕到她后面打开紫箱。"],
          "caution": "挑战门卫需达到 Lv70，也可用唆使；紫箱需泰里翁。",
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[86, 57], [83, 52], [81, 49]], "smooth": false, "label": "从旅店上小平台",
        "route": { "from": "旅店前", "to": "马露夫",
          "steps": ["特蕾莎第4章后至主广场偏南，找通往旅店上方小平台的楼梯，在平台上找马露夫。"],
          "sources": [{ "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [80, 70], "to": "eastern_marsalim_sands", "label": "南门（东马尔沙利姆沙道）", "lp": "l", "dir": "南" },
      { "kind": "exit", "at": [7, 53], "to": "grimsand_road", "label": "西门", "lp": "b", "dir": "西" },
      { "kind": "exit", "at": [67, 25], "to": "marsalim_palace", "label": "往王宫", "lp": "r", "dir": "北" },
      { "kind": "npc", "at": [112, 20], "label": "艾丽莎（圣火骑士）", "npc": [0], "lp": "l" },
      { "kind": "hidden", "at": [94, 24], "tr": [4], "label": "火之精灵石（特大）", "note": "海茵特第4章后对圣火骑士打听/探查后出现；位置为示意。", "lp": "l" },
      { "kind": "tavern", "at": [46, 36], "label": "酒馆", "lp": "l" },
      { "kind": "hidden", "at": [48, 39], "tr": [3], "label": "装满铜币的钱袋（酒馆前台阶上）", "note": "对老婆婆打听/探查后出现。", "lp": "r" },
      { "kind": "hidden", "at": [93, 44], "tr": [5], "label": "SP全体恢复的李子（武器店前）", "note": "对镇民（情报Lv45）打听/探查后出现，宝箱在武器店前；位置为示意。", "lp": "l" },
      { "kind": "weapon", "at": [95, 48], "label": "武器店", "lp": "r" },
      { "kind": "npc", "at": [81, 49], "label": "马露夫（特蕾莎第4章后）", "npc": [9], "lp": "r" },
      { "kind": "npc", "at": [68, 57], "label": "老人（武器店新货）", "npc": [8], "lp": "l" },
      { "kind": "save", "at": [58, 48], "label": "存档点", "lp": "t" },
      { "kind": "npc", "at": [64, 55], "label": "不碎者葛利格", "npc": [2], "lp": "r" },
      { "kind": "inn", "at": [86, 57], "label": "旅店", "lp": "b" },
      { "kind": "item", "at": [71, 61], "label": "道具店", "lp": "b" },
      { "kind": "npc", "at": [92, 54], "label": "老贵族", "npc": [4], "lp": "b" },
      { "kind": "npc", "at": [101, 55], "label": "剑士尤里", "npc": [1], "lp": "b" },
      { "kind": "npc", "at": [17, 49], "label": "圣火骑士（城西）", "npc": [3], "lp": "t" },
      { "kind": "npc", "at": [25, 41], "label": "守门镇民（地狱斧）", "npc": [6], "lp": "t" },
      { "kind": "chest_purple", "at": [20, 39], "tr": [2], "note": "门口镇民挑战需Lv70，基本只能唆使；开箱需盗贼。", "lp": "l" },
      { "kind": "chest", "at": [98, 28], "tr": [0], "label": "黑暗治疗药草", "note": "在武器店上方的圣火骑士左手墙角后。", "lp": "l" },
      { "kind": "chest", "at": [109, 51], "tr": [1], "label": "睡眠瓶", "note": "经过剑士尤里后查看右侧市场摊位和楼梯之间。", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 马尔沙利姆街区、王宫与城西民家", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" },
      { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" },
      { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "城南入口、王宫中北出口、武器店上方台阶和西门依据地图。剧情 NPC 会移动，隐藏物标相对位置。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [55, 51], "roads": [0, 5, 7], "note": "向北王宫，西北上酒馆，沿西街通遗迹之路。", "labelAt": [52, 45] },
      { "label": "B", "at": [92, 54], "roads": [1, 6, 8], "note": "北边是武器店与圣火骑士据点；右手集市有睡眠瓶。", "labelAt": [94, 60] }
    ]
  },
  "marsalim_palace": {
    "theme": "castle",
    "size": [122, 75],
    "note": "王宫南门进一层前厅，西翼通牢房；沿中央楼梯上二层，左右分翼。王座背面有紫箱，二层右侧议事室内并排三只红箱。隐藏物先向相关卫兵打听或探查。",
    "zones": [
      { "kind": "room", "rect": [7, 46, 102, 27], "label": "一层前厅及两翼" },
      { "kind": "room", "rect": [7, 52, 17, 17], "label": "牢房区域" },
      { "kind": "room", "rect": [23, 26, 90, 15], "label": "二层东西翼" },
      { "kind": "room", "rect": [49, 5, 21, 21], "label": "王座之间" },
      { "kind": "room", "rect": [88, 16, 25, 19], "label": "二层右侧议事室" }
    ],
    "paths": [
      { "kind": "main", "pts": [[58, 69], [58, 62], [58, 54], [58, 45]], "smooth": false, "label": "由城下正门入王宫前厅",
        "route": { "from": "马尔沙利姆城下", "to": "王宫一层岔口 A",
          "steps": ["从城里的北侧门进入王宫，沿正中的通路过守卫来到前厅。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "minor", "pts": [[58, 54], [48, 54], [36, 54], [25, 57]], "smooth": false, "label": "一层西翼与牢房方向",
        "route": { "from": "王宫一层岔口 A", "to": "一层西翼",
          "steps": ["由前厅转向西翼，沿左侧房间就近走。", "找到通往罪人凯文所在区域的入口。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" }, { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[58, 54], [71, 54], [81, 55], [87, 57]], "smooth": false, "label": "一层东翼和门卫线索",
        "route": { "from": "王宫一层岔口 A", "to": "SP恢复的李子（大）",
          "steps": ["先向王宫入口卫兵打听或探查，从前厅往东侧房间调查。"],
          "caution": "具体亮点依游戏标记。",
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" }]
        }
      },
      { "kind": "stairs", "pts": [[25, 57], [25, 62], [19, 65], [12, 65]], "smooth": false, "label": "由一层往牢房",
        "route": { "from": "一层西翼", "to": "牢房入口",
          "steps": ["沿左翼通向牢房一带，下行找牢房入口。"],
          "caution": "地下室相对位置示意。",
          "sources": [{ "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[12, 65], [10, 60], [13, 55]], "smooth": false, "label": "牢房附近短道",
        "route": { "from": "牢房入口", "to": "罪人凯文所在区域",
          "steps": ["下到一层西侧牢房后，走到内部寻找罪人凯文。", "从王座前左卫兵取得的装了破烂儿的小袋子小袋情报也指向牢房一带。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" }, { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }]
        }
      },
      { "kind": "stairs", "pts": [[58, 45], [58, 38], [58, 33]], "smooth": false, "label": "中央楼梯上二层",
        "route": { "from": "王宫一层前厅", "to": "二层岔口 B",
          "steps": ["沿王宫中央向上，经台阶进入王座厅前方的二层通道。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "main", "pts": [[58, 33], [70, 33], [81, 33], [91, 33], [99, 27], [102, 21]], "smooth": false, "label": "二层通东侧议事室",
        "route": { "from": "二层岔口 B", "to": "二层右侧房间 C",
          "steps": ["在上层岔口向右，走进东侧议事室。", "三只红箱在同一间房内并排。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[58, 33], [58, 24], [58, 15]], "smooth": false, "label": "中央走廊直达王座",
        "route": { "from": "二层岔口 B", "to": "克林姆王的王座",
          "steps": ["二楼走正中通路到王座之间，调查相关剧情角色。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" }]
        }
      },
      { "kind": "minor", "pts": [[58, 15], [58, 9], [63, 7]], "smooth": false, "label": "绕到王座后方开紫箱",
        "route": { "from": "王座之间", "to": "龙卷之护符",
          "steps": ["走到王座之间后，从王座侧边绕到背面取紫箱。"],
          "caution": "需泰里翁。",
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[91, 33], [91, 24], [96, 21]], "smooth": false, "label": "议事室内靠左的红箱",
        "route": { "from": "二层右侧房间 C", "to": "名家铠甲",
          "steps": ["进二楼右边议事室，在成排红箱里找第一个。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[99, 27], [105, 25], [108, 21]], "smooth": false, "label": "议事室内的第三只红箱",
        "route": { "from": "二层右侧房间 C", "to": "魔法饰环",
          "steps": ["进二楼右边议事室，在成排红箱里找第三个。"],
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[58, 33], [46, 33], [37, 34], [31, 30]], "smooth": false, "label": "二层西侧的隐藏物",
        "route": { "from": "二层岔口 B", "to": "火之精灵石（特大）",
          "steps": ["对王座前右手卫兵打听或探查，再循二层西侧房间的闪光点取道具。"],
          "caution": "室内隐藏物为相对位置。",
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [58, 69], "to": "marsalim", "label": "王宫正门（往城下）", "lp": "r", "dir": "南" },
      { "kind": "npc", "at": [58, 62], "label": "卫兵（巨大斧）", "npc": [1], "lp": "r" },
      { "kind": "hidden", "at": [13, 55], "tr": [4], "label": "装了破烂儿的小袋子小袋（牢房附近）", "note": "对2F左侧卫兵打听/探查后出现。", "lp": "l" },
      { "kind": "npc", "at": [48, 54], "label": "部族长", "npc": [4], "lp": "t" },
      { "kind": "hidden", "at": [87, 57], "tr": [6], "label": "李子（大）（1F东）", "note": "对入口卫兵打听/探查后出现。", "lp": "t" },
      { "kind": "npc", "at": [10, 60], "label": "罪人凯文", "npc": [5], "lp": "b" },
      { "kind": "landmark", "at": [58, 15], "label": "王座（克林姆王）", "lp": "l" },
      { "kind": "npc", "at": [58, 24], "label": "雷纳尔将军（海茵特第4章后）", "npc": [0], "lp": "r" },
      { "kind": "npc", "at": [70, 33], "label": "剧场经理", "npc": [3], "lp": "b" },
      { "kind": "chest_purple", "at": [63, 7], "tr": [3], "note": "王座后方，需盗贼。", "lp": "r" },
      { "kind": "npc", "at": [81, 33], "label": "拉夫队长", "npc": [2], "lp": "t" },
      { "kind": "chest_red", "at": [96, 21], "tr": [0], "lp": "t" },
      { "kind": "chest_red", "at": [102, 21], "tr": [1], "lp": "b" },
      { "kind": "chest_red", "at": [108, 21], "tr": [2], "lp": "t" },
      { "kind": "hidden", "at": [31, 30], "tr": [5], "label": "火之精灵石（特大）（2F西）", "note": "对2F右侧卫兵打听/探查后出现。", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 马尔沙利姆 -王宫-各层设施与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0211.html" },
      { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" },
      { "label": "ArrPeeGeeZ · 沙漠地区支线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "右侧议事室三个宝箱及王座后紫箱已核对。牢房依既有现场说明画出，楼层各房间示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [58, 54], "roads": [0, 1, 2], "note": "一层分西翼、东翼和中央楼梯。", "labelAt": [62, 49] },
      { "label": "B", "at": [58, 33], "roads": [5, 6, 7, 11], "note": "正前方到王座，右边议事室，左边为西翼。", "labelAt": [53, 29] },
      { "label": "C", "at": [99, 27], "roads": [6, 10], "note": "进入同一间议事室检查并排的三只红箱。", "labelAt": [104, 32] }
    ]
  },
  "grimsand_road": {
    "theme": "desert",
    "size": [115, 72],
    "note": "由马尔沙利姆西门沿沙道走至灰色沙丘遗迹。遗迹石拱和双巨柱旁有火石，西北角另一道石拱后有石榴，南缘双仙人掌之间的岩缝藏着钱袋。",
    "zones": [
      { "kind": "cliff", "poly": [[3, 5], [30, 3], [28, 11], [20, 12], [11, 14], [3, 18]], "label": "遗迹外岩壁" },
      { "kind": "rock", "rect": [33, 9, 14, 4], "label": "双巨柱" },
      { "kind": "rock", "rect": [63, 35, 10, 6], "label": "石拱" },
      { "kind": "rock", "rect": [47, 53, 12, 5], "label": "仙人掌间岩缝" },
      { "kind": "sand", "poly": [[9, 31], [40, 32], [48, 45], [41, 58], [18, 62], [7, 53]], "label": "沙丘" }
    ],
    "paths": [
      { "kind": "main", "pts": [[107, 51], [95, 51], [83, 48], [67, 44], [53, 35], [43, 24], [31, 17], [25, 10]], "smooth": false, "label": "由城西门经石拱到遗迹",
        "route": { "from": "马尔沙利姆西门", "to": "灰色沙丘遗迹",
          "steps": ["从马尔沙利姆西门进入沙道，沿岩地向西北走。", "过遗迹外石拱与巨柱，到岩壁下方的遗迹入口。"],
          "caution": "海茵特第4章剧情会从王宫集合后护送至遗迹。",
          "sources": [{ "label": "Hrs-Game · 马尔沙利姆西边出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "minor", "pts": [[31, 17], [38, 14], [45, 13]], "smooth": false, "label": "遗迹石拱后过两根柱子",
        "route": { "from": "遗迹入口外岔口 A", "to": "火之精灵石（特大）",
          "steps": ["穿过通往遗迹的石拱后往右，经过两根巨大的石柱，在另一侧开箱。"],
          "sources": [{ "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[67, 44], [61, 50], [58, 60], [50, 65]], "smooth": false, "label": "南缘仙人掌之间的岩缝",
        "route": { "from": "通往遗迹之路中段", "to": "放了银块的皮袋",
          "steps": ["沿沙道南边缘找两侧都有仙人掌的石缝。", "钻过岩缝开红箱。"],
          "sources": [{ "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[43, 24], [29, 26], [18, 23], [14, 18]], "smooth": false, "label": "地图西北的另一处石拱",
        "route": { "from": "靠西北的沙道", "to": "BP恢复的石榴（特大）",
          "steps": ["向区域西北角走，穿过那边的石拱，箱在拱后靠右的岩石旁。"],
          "sources": [{ "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [107, 51], "to": "marsalim", "label": "往马尔沙利姆（西门）", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [25, 10], "to": "grimsand_ruins", "label": "遗迹入口", "lp": "t", "dir": "西北" },
      { "kind": "chest", "at": [45, 13], "tr": [0], "lp": "r" },
      { "kind": "landmark", "at": [66, 43], "label": "石拱", "lp": "t" },
      { "kind": "chest_red", "at": [50, 65], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [14, 18], "tr": [2], "lp": "b" },
      { "kind": "danger", "at": [53, 35], "label": "亡灵骑士/遗物Mk.II（偷取刷点）", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 马尔沙利姆西边出口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0210.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" },
      { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }
    ],
    "reviewNote": "遗迹入口和三个宝箱的地标已对照；沙地转弯、长度与岩壁轮廓按相对位置绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [31, 17], "roads": [0, 1], "note": "沿石拱北行进遗迹，穿双巨柱取火石。", "labelAt": [36, 22] }
    ]
  },
  "grimsand_ruins": {
    "theme": "ruins",
    "size": [149, 81],
    "note": "遗迹入口下台阶先看第一组箱。上层西侧台阶下去是 50000 叶，东侧回廊两组台阶分别通闪光避邪符和低层主通路。低层北阶通紫箱，主路沿朝阳大楼梯上到雕像大厅。第三尊雕像旁下右阶可到低处取箱，往南下小阶拿葡萄串，折回后往东穿桥下泥路拿李子篮。沿高处继续前进可到最后存档点和红眼房。",
    "zones": [
      { "kind": "room", "rect": [84, 47, 61, 29], "label": "入口与上层回廊" },
      { "kind": "room", "rect": [5, 41, 64, 32], "label": "下层回廊" },
      { "kind": "room", "rect": [12, 57, 24, 13], "label": "雾中的低处" },
      { "kind": "room", "rect": [30, 12, 63, 31], "label": "雕像大厅" },
      { "kind": "room", "rect": [87, 33, 29, 19], "label": "桥下低处" },
      { "kind": "room", "rect": [126, 6, 20, 18], "label": "红眼房" }
    ],
    "paths": [
      { "kind": "main", "pts": [[142, 74], [132, 71], [124, 66], [115, 64], [108, 60], [99, 58], [87, 58]], "smooth": false, "label": "遗迹入口存档到上层岔口",
        "route": { "from": "灰色沙丘遗迹入口", "to": "上层东侧岔口 A",
          "steps": ["入口先经过附近的存档点，再朝西北走，到第一组下行台阶。", "下阶之后可沿上层外圈往东，也可去西边另组台阶。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "stairs", "pts": [[115, 64], [111, 70], [103, 72], [98, 72]], "smooth": false, "label": "第一组楼梯旁再下一层",
        "route": { "from": "第一组楼梯下方", "to": "30000叶",
          "steps": ["从入口下第一组楼梯后，立刻走紧邻它的第二组向下的短梯，开箱取钱。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[99, 58], [97, 63], [96, 67], [92, 70], [94, 75]], "smooth": false, "label": "西侧阶梯下行取 50000 叶",
        "route": { "from": "上层外圈西侧", "to": "50000叶",
          "steps": ["走到上层的西侧，取向南的楼梯。", "下去后走最左支路，再下一层到死路尽头开紫箱。"],
          "caution": "需泰里翁。",
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[115, 64], [116, 57], [123, 55]], "smooth": false, "label": "第一组台阶下房间",
        "route": { "from": "第一段台阶底", "to": "HP恢复的葡萄（大）",
          "steps": ["由入口下第一组台阶，在岔口进左手边门，开房内普通箱。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[87, 58], [88, 52], [92, 49]], "smooth": false, "label": "第五支火把上方的小室",
        "route": { "from": "上层东回廊", "to": "BP恢复的石榴（大）",
          "steps": ["从上层通道找第五支火把，从火把处往上进入靠北的小凹室。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[87, 58], [84, 60], [78, 58], [72, 57], [67, 61], [63, 61]], "smooth": false, "label": "东侧北楼梯通剧情下层",
        "route": { "from": "上层东侧岔口 A", "to": "低层岔口 B",
          "steps": ["经第五支火把一带绕向东面的回廊，到北墙的两扇门旁。", "选通往下层的北组楼梯，下来后到低层岔路。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "main", "pts": [[63, 61], [57, 57], [51, 54], [43, 55], [33, 57]], "smooth": false, "label": "低层回廊至朝阳楼梯口",
        "route": { "from": "低层岔口 B", "to": "大楼梯脚的岔口 C",
          "steps": ["回到低层主路，朝南下短阶到低层存档点。", "继续绕向西，到有光照进来的大楼梯底下。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "stairs", "pts": [[63, 61], [64, 50], [67, 44], [70, 46]], "smooth": false, "label": "低层北阶折回高处紫箱",
        "route": { "from": "低层岔口 B", "to": "透明军刀",
          "steps": ["从下层的第一处分岔朝北，沿台阶折回上方区域。", "沿高处支路上楼，走到紫箱尽头。"],
          "caution": "需泰里翁。取完沿来路回低层。",
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[94, 42], [95, 47], [100, 50]], "smooth": false, "label": "第三尊雕像下方南阶取葡萄串",
        "route": { "from": "雕像区台阶下的岔口 G", "to": "HP全体恢复的葡萄",
          "steps": ["从第三尊雕像附近走右侧楼梯下到低处的岔口。", "继续往南下小阶，查看岩石遮住的箱子。"],
          "sources": [{ "label": "Neoseeker · 海茵特第4章", "url": "https://www.neoseeker.com/octopath-traveler/walkthrough/Chapter_4_H%27aanit" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[78, 58], [79, 65], [78, 74]], "smooth": false, "label": "东侧南楼梯下行",
        "route": { "from": "东回廊两扇门旁", "to": "南楼梯下的平台",
          "steps": ["上层东回廊的南北两组台阶中，取向南的一组下到低处。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[78, 74], [83, 75], [88, 73]], "smooth": false, "label": "南组楼梯下方的死路",
        "route": { "from": "南楼梯下的平台", "to": "闪光避邪符",
          "steps": ["从上层东回廊下来后走完低层死路，在末端开箱。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[33, 57], [28, 62], [21, 64], [13, 65]], "smooth": false, "label": "低层大厅雾中岔路",
        "route": { "from": "大楼梯脚的岔口 C", "to": "HP恢复的葡萄（大）",
          "steps": ["到朝阳大楼梯脚时先留在低处，朝左下方沿大厅边缘走，检查雾里的箱。"],
          "sources": [{ "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "minor", "pts": [[33, 57], [25, 53], [18, 54], [11, 55]], "smooth": false, "label": "朝阳楼梯脚向西的死路",
        "route": { "from": "大楼梯脚的岔口 C", "to": "SP恢复的李子（大）",
          "steps": ["先不爬大楼梯，从楼梯脚往西沿低路到死巷开箱，再检查箱附近左墙。"],
          "sources": [{ "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[11, 55], [8, 48], [11, 44], [18, 45]], "smooth": false, "label": "低层西墙绕回的隐蔽坡",
        "route": { "from": "西边李子箱旁", "to": "察知项链",
          "steps": ["在大楼梯脚向西拿过李子后贴左墙，沿隐蔽坡先向左、向上，再折回右方取项链。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[33, 57], [34, 47], [34, 38], [36, 33]], "smooth": false, "label": "朝阳大楼梯连接两层",
        "route": { "from": "大楼梯脚的岔口 C", "to": "雕像大厅西端 D",
          "steps": ["回到低层大楼梯，沿有光打进来的长台阶往上，进入雕像大厅。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "main", "pts": [[36, 33], [44, 30], [54, 30], [65, 30], [76, 28], [89, 28]], "smooth": false, "label": "雕像大厅主路",
        "route": { "from": "雕像大厅西端 D", "to": "第三尊雕像前 E",
          "steps": ["上楼后沿大厅逐尊经过石像，再走到第三尊雕像附近。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[44, 30], [42, 22], [45, 17], [54, 17]], "smooth": false, "label": "倒塌石柱旁的尘土角落",
        "route": { "from": "第一尊雕像附近", "to": "力之盾",
          "steps": ["靠近第一尊雕像后，贴倒塌石柱和尘土遮挡处绕到后方开箱。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[65, 30], [66, 37], [60, 39]], "smooth": false, "label": "第二尊雕像一侧",
        "route": { "from": "第二尊雕像", "to": "BP恢复的石榴（大）",
          "steps": ["检查第二尊雕像所在方形区域左下角的宝箱。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[78, 58], [78, 52], [72, 50]], "smooth": false, "label": "通往剧情下层前的墙边房间",
        "route": { "from": "上层东回廊两扇门旁", "to": "恐怖耐性石",
          "steps": ["上层绕至东面回廊的两扇门，进入北墙右边的门开箱。"],
          "caution": "箱子靠近下层入口，和雕像大厅高处支线分开。",
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[89, 28], [99, 28], [110, 28], [119, 28]], "smooth": false, "label": "雕像区上层桥面方向",
        "route": { "from": "第三尊雕像前 E", "to": "首领区一侧高路",
          "steps": ["从雕像区沿高处往最后存档点走。"],
          "caution": "从雕像旁右侧的台阶下到取箱用的低路。",
          "sources": [{ "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[89, 28], [88, 37], [94, 42], [107, 42], [110, 35], [110, 28], [114, 23]], "smooth": false, "label": "雕像右阶往东穿桥下泥路",
        "route": { "from": "第三尊雕像前 E", "to": "SP全体恢复的李子",
          "steps": ["从第三尊雕像右侧下阶到低处岔口。拿过南边的葡萄串后，先折回这个岔口。", "向东沿台阶右侧的隐蔽泥路穿过桥下，在低处尽头开红箱。"],
          "caution": "拿完后沿原路上阶回到雕像区。",
          "sources": [{ "label": "Neoseeker · 海茵特第4章", "url": "https://www.neoseeker.com/octopath-traveler/walkthrough/Chapter_4_H%27aanit" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[119, 28], [126, 24], [126, 17]], "smooth": false, "label": "桥后高路到最后存档",
        "route": { "from": "首领区一侧高路", "to": "最后存档点 F",
          "steps": ["沿高处主路向前，在进入红眼房前存档。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "minor", "pts": [[126, 17], [117, 16], [110, 13], [101, 12]], "smooth": false, "label": "最后存档点左手小路",
        "route": { "from": "最后存档点 F", "to": "HP/SP恢复的果酱",
          "steps": ["由最终存档点走左手岔路，在第四尊雕像一带的角落检查红箱。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[126, 17], [135, 16], [141, 12]], "smooth": false, "label": "最后存档点进红眼房",
        "route": { "from": "最后存档点 F", "to": "红眼",
          "steps": ["从最后存档点继续向北侧的房间，经过石化士兵后触发红眼战。"],
          "sources": [{ "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" }, { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }]
        }
      },
      { "kind": "minor", "pts": [[94, 42], [97, 38], [100, 36]], "smooth": false, "label": "雕像右阶下的沙堆",
        "route": { "from": "雕像区台阶下的岔口 G", "to": "SP恢复的李子（大）",
          "steps": ["从第三尊雕像右侧下楼，在低处找沙堆旁的普通箱。"],
          "sources": [{ "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [142, 74], "to": "grimsand_road", "label": "遗迹入口", "lp": "t", "dir": "东南" },
      { "kind": "chest", "at": [98, 72], "tr": [0], "lp": "b" },
      { "kind": "chest_purple", "at": [94, 75], "tr": [5], "note": "需盗贼。", "lp": "b" },
      { "kind": "chest", "at": [123, 55], "tr": [1], "note": "第一组台阶下，进岔口左手边门。", "lp": "t" },
      { "kind": "chest", "at": [92, 49], "tr": [2], "note": "第五支火把上方的小凹室。", "lp": "t" },
      { "kind": "chest_purple", "at": [70, 46], "tr": [4], "note": "需盗贼。", "lp": "t" },
      { "kind": "chest_red", "at": [88, 73], "tr": [6], "lp": "t" },
      { "kind": "chest", "at": [100, 50], "tr": [12], "note": "从第三尊雕像附近下到低处后，再往南下小阶，箱子被岩石遮住。", "lp": "r" },
      { "kind": "chest", "at": [13, 65], "tr": [14], "lp": "b" },
      { "kind": "chest", "at": [11, 55], "tr": [10], "label": "SP恢复的李子（大）", "lp": "t", "note": "朝阳大楼梯脚往西下短阶的一箱。" },
      { "kind": "chest_red", "at": [18, 45], "tr": [7], "lp": "t" },
      { "kind": "landmark", "at": [44, 30], "label": "第一尊雕像", "lp": "b" },
      { "kind": "landmark", "at": [65, 30], "label": "第二尊雕像", "lp": "t" },
      { "kind": "landmark", "at": [45, 17], "label": "倒塌石柱", "lp": "t" },
      { "kind": "chest_red", "at": [54, 17], "tr": [8], "lp": "r" },
      { "kind": "chest_red", "at": [60, 39], "tr": [9], "lp": "b" },
      { "kind": "chest_red", "at": [72, 50], "tr": [3], "lp": "t" },
      { "kind": "chest_red", "at": [114, 23], "tr": [13], "note": "从葡萄串箱折回台阶下的岔口，再沿向东的泥路穿桥下。", "lp": "t" },
      { "kind": "chest_red", "at": [101, 12], "tr": [11], "lp": "t" },
      { "kind": "save", "at": [126, 17], "label": "最后存档点", "lp": "r" },
      { "kind": "boss", "at": [141, 12], "label": "红眼", "lp": "t" },
      { "kind": "save", "at": [132, 71], "label": "遗迹入口存档点", "lp": "l" },
      { "kind": "save", "at": [57, 57], "label": "下层存档点", "lp": "t" },
      { "kind": "landmark", "at": [89, 28], "label": "第三尊雕像", "lp": "b" },
      { "kind": "chest", "at": [100, 36], "tr": [10], "label": "SP恢复的李子（大）", "note": "第三尊雕像右侧楼梯下的沙堆旁另有一箱，坐标为相对示意。", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 灰色沙丘遗迹上、下层及首领区地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0212.html" },
      { "label": "ArrPeeGeeZ · 海茵特第4章", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_27.html" },
      { "label": "Neoseeker · 海茵特第4章", "url": "https://www.neoseeker.com/octopath-traveler/walkthrough/Chapter_4_H%27aanit" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "上层三处下阶、台阶间取箱、雕像区及红眼房依攻略整理。桥下路线对应第三尊雕像右侧下阶接低处，跨度和重叠位置为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [87, 58], "roads": [0, 4, 5], "note": "上层东回廊通向两组下行台阶。", "labelAt": [87, 52] },
      { "label": "B", "at": [63, 61], "roads": [5, 6, 7], "note": "北面上阶折回高处的透明军刀，继续向低层存档点和大楼梯走主线。", "labelAt": [62, 55] },
      { "label": "C", "at": [33, 57], "roads": [6, 11, 12, 14], "note": "朝阳大楼梯底：两条低处支路取箱，主线向上。", "labelAt": [37, 62] },
      { "label": "D", "at": [36, 33], "roads": [14, 15], "note": "由朝阳楼梯上来后循雕像大厅主路。", "labelAt": [31, 28] },
      { "label": "E", "at": [89, 28], "roads": [15, 19, 20], "note": "第三尊雕像附近，高路去首领区，右侧楼梯通低处取箱。", "labelAt": [92, 22] },
      { "label": "F", "at": [126, 17], "roads": [21, 22, 23], "note": "最终存档后可先走左侧拿果酱，或去红眼房。", "labelAt": [126, 10] },
      { "label": "G", "at": [94, 42], "roads": [8, 20, 24], "note": "南下小阶拿葡萄串，岔口旁沙堆有大李子，往东穿桥下泥路拿李子篮。", "labelAt": [84, 41] }
    ],
    "crossings": [
      { "at": [110, 28], "over": 19, "under": 20, "note": "桥面与低处支路分层", "labelAt": [111, 37] }
    ]
  }
});
