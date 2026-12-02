OT2.addDetail("highlands", {
  "cobbleston": {
    "theme": "village",
    "size": [118, 74],
    "note": "南山道的市街入口在东边。上段道路另有通往山贼大本营的东北出口；武器杂货店和酒馆在东侧较高处。沿村街向西经村长家与自警团团长一带，再往下到旅店、农民和牧牛人所在街区。",
    "zones": [
      { "kind": "building", "rect": [76, 7, 13, 13], "label": "酒馆" },
      { "kind": "building", "rect": [85, 25, 11, 9], "label": "武器杂货店" },
      { "kind": "building", "rect": [12, 51, 12, 12], "label": "旅店" },
      { "kind": "house", "rect": [49, 38, 10, 12], "label": "村长家" },
      { "kind": "house", "rect": [24, 29, 11, 10], "label": "自警团长家" },
      { "kind": "farm", "rect": [6, 60, 23, 12], "label": "村西农地" }
    ],
    "paths": [
      { "kind": "main", "pts": [[110, 37], [98, 37], [87, 38], [78, 39], [72, 36], [66, 38], [61, 35], [53, 35]], "smooth": false, "label": "南山道东口进鹅卵石村",
        "route": { "from": "南鹅卵石村山道入口", "to": "村内中段 A",
          "steps": ["从东面的山道入口往西，经过杂货店外的街口。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "minor", "pts": [[61, 35], [60, 41], [56, 45]], "smooth": false, "label": "村街下坡到村长家",
        "route": { "from": "村内中段 A", "to": "村长家",
          "steps": ["沿村街中部的短坡下行，从门口进入村长家。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "main", "pts": [[87, 38], [85, 32], [80, 27], [85, 24], [97, 24], [106, 22], [112, 22]], "smooth": false, "label": "东侧高路去山贼大本营方向",
        "route": { "from": "东侧岔路 B", "to": "通往山贼大本营的道路",
          "steps": ["向高处街区上行，再沿高路转向东北出口。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 27], [81, 23], [82, 20]], "smooth": false, "label": "高处酒馆入口",
        "route": { "from": "东侧高路", "to": "酒馆",
          "steps": ["沿东北出口的街道到高处酒馆，酒馆村民可以提供隐藏物情报。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "minor", "pts": [[87, 38], [90, 35], [91, 32]], "smooth": false, "label": "东侧武器杂货店",
        "route": { "from": "东侧岔路 B", "to": "武器杂货店",
          "steps": ["南山道入口附近的坡边可找到商店。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "minor", "pts": [[40, 36], [37, 34], [33, 36], [29, 34]], "smooth": false, "label": "自警团长屋内的剑箱",
        "route": { "from": "西侧街道 C", "to": "团长之剑",
          "steps": ["沿村街往西，在自警团长家的门口转进住宅，打开红箱。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[53, 35], [55, 42], [58, 43]], "smooth": false, "label": "中间住宅与HP恢复的葡萄",
        "route": { "from": "村内中段 A", "to": "HP恢复的葡萄",
          "steps": ["从村中沿屋边短路到普通箱。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "main", "pts": [[40, 36], [40, 43], [41, 50], [36, 57], [29, 59], [22, 59]], "smooth": false, "label": "村西侧街道到旅店",
        "route": { "from": "西侧街道 C", "to": "西街旅店",
          "steps": ["沿西侧街道绕下坡至较低的旅店一带。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "minor", "pts": [[53, 35], [48, 44], [45, 51], [48, 55]], "smooth": false, "label": "村中心通向西南平台",
        "route": { "from": "村内中段 A", "to": "西南民居",
          "steps": ["沿村街中段的小路走到居民附近的下层平台。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "minor", "pts": [[82, 20], [82, 16]], "smooth": false, "label": "酒馆内向村民打听",
        "route": { "from": "酒馆入口", "to": "酒馆居民",
          "steps": ["进酒馆后与村民交谈，可取得魔咒弓的隐藏情报。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "minor", "pts": [[56, 45], [54, 47], [52, 45]], "smooth": false, "label": "村长家内的战争骑枪",
        "route": { "from": "村长家门口", "to": "战争骑枪隐藏物",
          "steps": ["打听或探查村长后，回村长家屋内拾取。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "minor", "pts": [[40, 36], [36, 31], [35, 27]], "smooth": false, "label": "西侧街道进入屋间岔路",
        "route": { "from": "西侧街道 C", "to": "住宅后短路",
          "steps": ["沿团长家外小巷寻找其他村民和打听后出现的隐藏物。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "minor", "pts": [[29, 59], [25, 64], [20, 65]], "smooth": false, "label": "村西农民的支线地点",
        "route": { "from": "村西旅店外", "to": "笑容灿烂的农民",
          "steps": ["从村西旅店门前沿低地走到支线委托人处。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "minor", "pts": [[40, 43], [38, 43], [34, 42]], "smooth": false, "label": "西侧街上的牧牛人",
        "route": { "from": "西侧街道下坡", "to": "健壮的牧牛人",
          "steps": ["由西侧街道沿屋边拐入短巷，找牧牛人取得牛粪。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      },
      { "kind": "main", "pts": [[53, 35], [46, 35], [40, 36]], "smooth": false, "label": "村中心向西过住宅区",
        "route": { "from": "村内中段 A", "to": "西侧街道 C",
          "steps": ["从村中心继续向西，越过向南的民居支路，再转向旅店。"],
          "sources": [{ "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [110, 37], "to": "south_cobbleston_gap", "label": "东口", "lp": "t" },
      { "kind": "exit", "at": [112, 22], "to": "mountain_pass", "label": "东北口（往山贼大本营）", "lp": "t" },
      { "kind": "shop", "at": [91, 32], "label": "杂货/武器店", "lp": "t" },
      { "kind": "inn", "at": [22, 59], "label": "村西旅店", "lp": "l" },
      { "kind": "tavern", "at": [82, 20], "label": "酒馆", "npc": [4], "lp": "t" },
      { "kind": "chest_red", "at": [29, 34], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [58, 43], "tr": [1], "lp": "r" },
      { "kind": "hidden", "at": [52, 45], "tr": [2], "label": "战争骑枪（村长家内）", "lp": "b" },
      { "kind": "hidden", "at": [35, 27], "tr": [3], "label": "打听后的隐藏物", "note": "若干隐藏物分散在村内。此处为索引位置，请结合各人物的情报。", "lp": "t" },
      { "kind": "npc", "at": [56, 45], "label": "村长", "npc": [0], "lp": "b" },
      { "kind": "npc", "at": [20, 65], "label": "农民", "npc": [2], "lp": "b" },
      { "kind": "npc", "at": [34, 42], "label": "牧牛人", "npc": [3], "lp": "l" },
      { "kind": "npc", "at": [36, 34], "label": "自警团团长", "npc": [6], "lp": "b" },
      { "kind": "landmark", "at": [53, 35], "label": "村街中央", "lp": "t" },
      { "kind": "npc", "at": [46, 32], "label": "诺艾尔", "npc": [1], "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 鹅卵石村、设施、宝箱与村民", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0100.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "攻略图确认两个东侧入口、设施和箱位；人物和隐物位置以相对地标表示。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [53, 35], "roads": [0, 6, 8, 14], "note": "东口在来路，向西去旅店或经短路找村长。" },
      { "label": "B", "at": [87, 38], "roads": [0, 2, 4], "note": "可进商店，沿上方道去东北出口。" },
      { "label": "C", "at": [40, 36], "roads": [5, 7, 11, 14], "note": "左侧团长家，南侧下坡到旅店与农民。" }
    ]
  },
  "mountain_pass": {
    "theme": "mountain",
    "size": [108, 82],
    "note": "村口进图后经过存档点，西侧回路和南缘小路各有宝箱，回路在东侧坡头会合。顺坡往北过曲折的台地，靠近山贼大本营的侧路可取旧硬币。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[5, 58], [15, 58], [21, 55], [25, 60], [33, 66]], "smooth": false, "label": "村口经存档点到下层岔路",
        "route": { "from": "鹅卵石村出口", "to": "下层岔路 A",
          "steps": ["从村子进图向东，过存档点后沿低处到下一处分岔。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "main", "pts": [[33, 66], [45, 71], [57, 69], [67, 65], [74, 60], [75, 52]], "smooth": false, "label": "绕下层岩石沿弯路往东",
        "route": { "from": "下层岔路 A", "to": "坡前岔路 B",
          "steps": ["沿南侧山壁绕过岩坎，往东北走到上坡前。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "main", "pts": [[75, 52], [73, 43], [65, 39], [55, 42], [43, 41], [36, 37], [39, 32], [52, 30], [68, 30], [80, 27], [87, 21]], "smooth": false, "label": "坡前岔路向北绕出台地",
        "route": { "from": "坡前岔路 B", "to": "上层岔口 C",
          "steps": ["向上经过山腰，先向西折，再沿上方横路向东爬到洞口附近。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "minor", "pts": [[21, 55], [26, 49], [25, 45], [22, 43]], "smooth": false, "label": "存档点北侧的HP恢复的葡萄",
        "route": { "from": "村口内侧", "to": "HP恢复的葡萄",
          "steps": ["从存档点右边往北，顺着雾里的短枝走到葡萄箱。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "minor", "pts": [[45, 71], [44, 75], [47, 78]], "smooth": false, "label": "南侧低路的SP恢复的李子",
        "route": { "from": "南路外沿", "to": "SP恢复的李子",
          "steps": ["走最南边的山壁，在短枝底取箱。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "minor", "pts": [[73, 43], [82, 45], [87, 50], [89, 55]], "smooth": false, "label": "坡前右下的光之精灵石",
        "route": { "from": "第一段坡阶后", "to": "光之精灵石",
          "steps": ["向北上第一段后，右拐沿旗标对面的小路到尽头。"],
          "caution": "按攻略描述，宝箱在旗标对面的枝路。",
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }, { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[87, 21], [81, 18], [76, 18], [72, 19]], "smooth": false, "label": "靠洞口的旧硬币",
        "route": { "from": "上层岔口 C", "to": "旧硬币",
          "steps": ["到营地外最后一段坡后，沿短路向左取红箱。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "minor", "pts": [[29, 63], [36, 53], [44, 51], [53, 54], [61, 50], [65, 39]], "smooth": false, "label": "内弯回到坡前岔路",
        "route": { "from": "下层回弯", "to": "坡前上行路",
          "steps": ["从低处沿内侧小路折向东，绕过岩块接回坡前主路。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "main", "pts": [[87, 21], [87, 13], [85, 9], [85, 5]], "smooth": false, "label": "上层岔口至山贼大本营",
        "route": { "from": "上层岔口 C", "to": "山贼大本营入口",
          "steps": ["沿上层短路向北走到底，进入山贼大本营。"],
          "caution": "欧尔贝克第 1 章在洞口附近触发剧情战。",
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [5, 58], "to": "cobbleston", "label": "往鹅卵石村", "lp": "r", "dir": "西" },
      { "kind": "exit", "at": [85, 5], "to": "brigands_den", "label": "山贼大本营入口", "lp": "r", "dir": "北" },
      { "kind": "save", "at": [15, 58], "lp": "r", "label": "存档点" },
      { "kind": "chest", "at": [22, 43], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [47, 78], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [89, 55], "tr": [2], "lp": "r" },
      { "kind": "landmark", "at": [87, 17], "label": "大本营前上坡", "lp": "r", "note": "本图存档点在村口一侧；进大本营后另有 Boss 前存档点。" },
      { "kind": "chest_red", "at": [72, 19], "tr": [3], "lp": "l" },
      { "kind": "danger", "at": [85, 9], "label": "3名山贼剧情战", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对两侧回路、四个宝箱和洞口位置；剧情战在两图交界附近。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [33, 66], "roads": [0, 1], "note": "顺南缘回绕可取SP恢复的李子。" },
      { "label": "B", "at": [75, 52], "roads": [1, 2], "note": "由下层转入上山路线。" },
      { "label": "C", "at": [87, 21], "roads": [2, 6, 8], "note": "近侧短路取旧硬币，往北进大本营。" }
    ]
  },
  "brigands_den": {
    "theme": "cave",
    "size": [112, 84],
    "note": "从南口进入后有左右两路。西侧补给区上方是铜制提灯，下方是火之精灵石；右路进火把拱门取葡萄，拱门旁的暗路通黑帽。取完右路宝箱后，可回入口分岔走左路，经北侧行商和存档点再去卡斯顿。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[57, 78], [57, 71], [58, 67], [63, 62], [75, 58], [83, 58], [91, 52], [92, 45]], "smooth": false, "label": "洞口沿下层回廊至火把岔口",
        "route": { "from": "洞口", "to": "火把岔口 A",
          "steps": ["南口进洞后沿右侧回廊上去，经过岩壁连续弯道抵达火把岔口。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "main", "pts": [[56, 24], [68, 23], [74, 25], [82, 26]], "smooth": false, "label": "存档点往卡斯顿空地",
        "route": { "from": "存档点", "to": "卡斯顿",
          "steps": ["从行商和存档点向东，通过窄道到卡斯顿所在的空地。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "minor", "pts": [[92, 45], [91, 39], [95, 35]], "smooth": false, "label": "右路拱门内的HP恢复的葡萄",
        "route": { "from": "火把岔口 A", "to": "HP恢复的葡萄",
          "steps": ["从右路岔口沿岩壁向北，过火把旁的拱门，在上面的短路取箱。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "hidden", "pts": [[92, 45], [87, 46], [81, 46], [77, 46]], "smooth": false, "label": "火把旁的黑帽隐路",
        "route": { "from": "火把岔口 A", "to": "黑帽",
          "steps": ["在右路火把旁找到岩壁后藏着的短通道，顺路走到红箱。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "minor", "pts": [[11, 34], [13, 24], [18, 15], [21, 10]], "smooth": false, "label": "西侧上层的铜制提灯",
        "route": { "from": "西侧补给区 B", "to": "铜制提灯",
          "steps": ["从补给区沿西墙向北上坡，在上层拐角处开箱。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "minor", "pts": [[11, 34], [10, 43], [10, 54], [12, 63]], "smooth": false, "label": "西侧下层的火之精灵石",
        "route": { "from": "西侧补给区 B", "to": "火之精灵石",
          "steps": ["沿最左的一条路向下，从窄弯进入低处开箱。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "minor", "pts": [[56, 24], [51, 27], [44, 28], [36, 33], [35, 40]], "smooth": false, "label": "行商下方的SP恢复的李子",
        "route": { "from": "存档点", "to": "SP恢复的李子",
          "steps": ["从存档点沿下方小坡折向左，再转南到SP恢复的李子。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "main", "pts": [[58, 67], [48, 68], [35, 67], [23, 63], [17, 56], [16, 47], [17, 39], [11, 34]], "smooth": false, "label": "洞口从左路转向补给区",
        "route": { "from": "洞口内侧", "to": "西侧补给区 B",
          "steps": ["进洞后走左侧的环道，绕过岩壁向北到补给区。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      },
      { "kind": "main", "pts": [[11, 34], [19, 34], [24, 28], [32, 24], [42, 23], [50, 22], [56, 24]], "smooth": false, "label": "西侧补给区绕往行商和存档点",
        "route": { "from": "西侧补给区 B", "to": "存档点",
          "steps": ["沿补给区的上方通道向东，经过行商到存档点。"],
          "sources": [{ "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [57, 78], "to": "mountain_pass", "label": "洞口", "lp": "r", "dir": "南" },
      { "kind": "chest", "at": [95, 35], "tr": [0], "lp": "b" },
      { "kind": "chest_red", "at": [77, 46], "tr": [1], "lp": "l" },
      { "kind": "chest_red", "at": [21, 10], "tr": [2], "lp": "t" },
      { "kind": "chest", "at": [12, 63], "tr": [3], "lp": "b" },
      { "kind": "chest", "at": [35, 40], "tr": [4], "lp": "l" },
      { "kind": "save", "at": [56, 24], "lp": "r", "label": "存档点" },
      { "kind": "peddler", "at": [50, 22], "label": "行商", "npc": [0], "lp": "r" },
      { "kind": "danger", "at": [57, 71], "label": "3名山贼剧情战", "lp": "r", "note": "欧尔贝克第 1 章在洞口附近触发剧情战。" },
      { "kind": "boss", "at": [82, 26], "label": "卡斯顿", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 通往山贼大本营的道路与大本营地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0101.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对环路、黑帽隐路、五箱、行商与 Boss。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [92, 45], "roads": [0, 2, 3], "note": "北侧过火把拱门可取葡萄，旁边的隐路通黑帽。" },
      { "label": "B", "at": [11, 34], "roads": [4, 5, 7, 8], "note": "向北取提灯，向南取精灵石，右边接存档点。" }
    ]
  },
  "south_cobbleston_gap": {
    "theme": "mountain",
    "size": [112, 76],
    "note": "从鹅卵石村出发，先到存档点。西侧上下两条回路在中央岔路会合；南回路通东桑谢德沙道。向东的山路经过HP恢复的葡萄和复活的橄榄，再从东口进北山道。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[27, 9], [33, 9], [41, 14], [41, 25], [34, 26], [23, 28], [21, 31], [29, 37], [45, 40]], "smooth": false, "label": "村口经存档点到中央岔路",
        "route": { "from": "鹅卵石村口", "to": "中央岔路 A",
          "steps": ["向东转下到存档点，随后沿山壁转西，再折向东到宽阔的岔口。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "main", "pts": [[45, 40], [34, 50], [26, 53], [23, 47], [17, 47], [12, 55], [8, 61], [4, 63]], "smooth": false, "label": "中央岔路往东桑谢德沙道",
        "route": { "from": "中央岔路 A", "to": "东桑谢德沙道出口",
          "steps": ["从岔口沿西南回路下去，绕过岩块，从左下出口进入沙道。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "minor", "pts": [[8, 61], [16, 60], [24, 61], [34, 62]], "smooth": false, "label": "沙道口旁的睡眠治疗药草",
        "route": { "from": "东桑谢德沙道口内侧", "to": "睡眠治疗药草",
          "steps": ["沙道出口内侧沿下方小径向右，到尽头开箱。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "main", "pts": [[45, 40], [56, 33], [56, 25], [47, 21], [41, 21]], "smooth": false, "label": "中央岔路沿上方山壁向东",
        "route": { "from": "中央岔路 A", "to": "存档点下方岔口",
          "steps": ["向东北绕岩壁，经过急弯回到存档点下方，构成上方回路。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "minor", "pts": [[21, 31], [14, 32], [6, 32]], "smooth": false, "label": "西端沉默治疗药草",
        "route": { "from": "西侧折弯", "to": "沉默治疗药草",
          "steps": ["在山壁转弯处继续向西，沿边到最左侧开箱。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "main", "pts": [[56, 33], [68, 34], [72, 41], [78, 46], [85, 41], [97, 35], [101, 29]], "smooth": false, "label": "向东分岔并通往北山道",
        "route": { "from": "东侧岔路 B", "to": "东口岔路 C",
          "steps": ["沿上方通道向东，再顺山势转上，在到东端出口前的岔口。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "minor", "pts": [[45, 40], [59, 40], [63, 48], [75, 51], [86, 51], [96, 49], [90, 43], [85, 41]], "smooth": false, "label": "下方回路与HP恢复的葡萄",
        "route": { "from": "中央岔路 A", "to": "东侧回路上口",
          "steps": ["走中央岔路的下道，沿岩壁转东。右端有HP恢复的葡萄，随后可折回上道。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "hidden", "pts": [[34, 50], [35, 43], [27, 43]], "smooth": false, "label": "内侧凹处的 1,000 叶",
        "route": { "from": "沙道回路内侧", "to": "1,000 叶宝箱",
          "steps": ["从下方回路转向岩壁内侧，沿凹处向西摸到箱子。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "minor", "pts": [[101, 29], [94, 27], [86, 27], [80, 27]], "smooth": false, "label": "东口前的复活的橄榄",
        "route": { "from": "东口岔路 C", "to": "复活的橄榄",
          "steps": ["出图前折向西侧短路，到箱子后原路返回。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "minor", "pts": [[41, 14], [45, 16]], "smooth": false, "label": "存档点旁的克里斯",
        "route": { "from": "存档点", "to": "克里斯附近",
          "steps": ["若开局主角是欧尔贝克，离村后可在存档点附近找克里斯。"],
          "caution": "克里斯按触发条件出现，地图标示存档点附近。",
          "sources": [{ "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[101, 29], [104, 23], [108, 23]], "smooth": false, "label": "东行进入北鹅卵石村山道",
        "route": { "from": "东口岔路 C", "to": "北鹅卵石村山道出口",
          "steps": ["沿短坡向东，上到北山道的出口。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [27, 9], "to": "cobbleston", "label": "往鹅卵石村", "lp": "b", "dir": "西" },
      { "kind": "exit", "at": [4, 63], "to": "sunlands/eastern_sunshade_sands", "label": "往东桑谢德沙道", "lp": "r", "dir": "西" },
      { "kind": "exit", "at": [108, 23], "to": "north_cobbleston_gap", "label": "往北鹅卵石村山道", "lp": "l", "dir": "东" },
      { "kind": "chest", "at": [34, 62], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [6, 32], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [96, 49], "tr": [2], "lp": "r" },
      { "kind": "chest_red", "at": [27, 43], "tr": [3], "lp": "t" },
      { "kind": "chest", "at": [80, 27], "tr": [4], "lp": "b" },
      { "kind": "save", "at": [41, 14], "label": "存档点", "lp": "t" },
      { "kind": "npc", "at": [45, 16], "label": "克里斯", "npc": [0], "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对道路接点、出口和五个宝箱。克里斯按攻略所述放在存档点附近。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [45, 40], "roads": [0, 1, 3, 6], "note": "向西有回路和沙道出口，东侧两路在前方会合。" },
      { "label": "B", "at": [56, 33], "roads": [3, 5], "note": "沿岩壁继续向东，或绕回村口。" },
      { "label": "C", "at": [101, 29], "roads": [5, 8, 10], "note": "西折取复活的橄榄，向东出图进北山道。" }
    ]
  }
});

OT2.addDetail("highlands", {
  "north_cobbleston_gap": {
    "theme": "mountain",
    "size": [112, 76],
    "note": "西口接南山道。过存档点后走北侧曲路可到无垢巢穴，往南可到北斯托冈德山道。去东利布尔泰德海道要走最东侧木桥，桥西有光之精灵石。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[4, 15], [18, 15], [21, 18], [26, 13], [27, 10], [29, 21], [37, 27]], "smooth": false, "label": "南山道出口到存档点和岔路",
        "route": { "from": "南鹅卵石村山道出口", "to": "上层岔路 A",
          "steps": ["从西口向东，经过存档点，再向右下转到岔路。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "minor", "pts": [[37, 27], [40, 34], [39, 40]], "smooth": false, "label": "存档点下方的HP恢复的葡萄",
        "route": { "from": "上层岔路 A", "to": "HP恢复的葡萄",
          "steps": ["从存档点走向右下，在岔口南边的短路末端取箱。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "hidden", "pts": [[39, 40], [34, 39], [26, 40], [23, 43]], "smooth": false, "label": "HP恢复的葡萄旁的隐藏下坡",
        "route": { "from": "HP恢复的葡萄", "to": "增强属攻的坚果紫箱",
          "steps": ["从葡萄箱旁沿岩壁向西进入隐藏下坡，走到紫箱。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "main", "pts": [[37, 27], [49, 23], [56, 25], [64, 24], [67, 29]], "smooth": false, "label": "上层岔路沿岩壁向东",
        "route": { "from": "上层岔路 A", "to": "岩壁岔路 B",
          "steps": ["沿北侧岩壁绕过小弯，向东到分出上下两路的位置。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "bridge", "pts": [[87, 48], [94, 50], [103, 50]], "smooth": false, "label": "东端木桥",
        "route": { "from": "光之精灵石旁", "to": "木桥东端",
          "steps": ["沿桥面向东越过峡沟。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "main", "pts": [[103, 50], [105, 42], [106, 35], [104, 29], [105, 20]], "smooth": false, "label": "木桥东端转北出图",
        "route": { "from": "木桥东端", "to": "东利布尔泰德海道出口",
          "steps": ["过桥后沿最东侧小径转北，到地图边缘进入海道。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "minor", "pts": [[87, 48], [85, 46]], "smooth": false, "label": "木桥西端的光之精灵石",
        "route": { "from": "木桥西端", "to": "光之精灵石",
          "steps": ["从桥头离开主路，往斜上方走到靠桥的箱子。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "main", "pts": [[67, 29], [66, 36], [68, 41], [72, 45], [76, 37], [77, 32], [79, 28], [80, 24]], "smooth": false, "label": "北侧曲路去无垢巢穴",
        "route": { "from": "岩壁岔路 B", "to": "巢窟石壁 C",
          "steps": ["从山壁岔路往右下小绕，再循背侧曲路转北，到SP恢复的李子箱旁。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 24], [85, 20], [90, 19], [90, 13]], "smooth": false, "label": "SP恢复的李子旁入无垢巢穴",
        "route": { "from": "巢窟石壁 C", "to": "无垢巢穴入口",
          "steps": ["经过SP恢复的李子箱，沿石壁小路向东北转，走到北端洞口。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "main", "pts": [[67, 29], [63, 39], [59, 46], [47, 48], [35, 52], [31, 58], [32, 66], [32, 73]], "smooth": false, "label": "通北斯托冈德山道的下方主路",
        "route": { "from": "岩壁岔路 B", "to": "北斯托冈德山道出口",
          "steps": ["沿低路往西南，贴岩壁到南口，进北斯托冈德山道。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      },
      { "kind": "main", "pts": [[59, 46], [65, 49], [65, 55], [63, 63], [70, 70], [77, 70], [84, 63], [87, 55], [87, 48]], "smooth": false, "label": "下方主路经 1,200 叶去桥西",
        "route": { "from": "下路岔口 D", "to": "木桥西端",
          "steps": ["从下路折向东，顺着长弯经过 1,200 叶箱，再沿东侧上坡到木桥。"],
          "sources": [{ "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [4, 15], "to": "south_cobbleston_gap", "label": "往南鹅卵石村山道", "lp": "t", "dir": "西" },
      { "kind": "exit", "at": [105, 20], "to": "coastlands/east_rippletide_coast", "label": "往东利布尔泰德海道", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [90, 13], "to": "untouched_sanctum", "label": "无垢巢穴", "lp": "l", "dir": "北" },
      { "kind": "exit", "at": [32, 73], "to": "north_stonegard_pass", "label": "往北斯托冈德山道", "lp": "t", "dir": "南" },
      { "kind": "save", "at": [27, 10], "label": "存档点", "lp": "t" },
      { "kind": "landmark", "at": [67, 29], "label": "山壁岔口", "lp": "l", "note": "攻略参照点。" },
      { "kind": "chest", "at": [39, 40], "tr": [0], "lp": "r" },
      { "kind": "chest_purple", "at": [23, 43], "tr": [1], "lp": "r", "note": "HP恢复的葡萄箱旁的隐藏下坡尽头，需盗贼开锁。" },
      { "kind": "chest_red", "at": [63, 63], "tr": [2], "lp": "l", "note": "下方道路通往东端木桥的一侧。" },
      { "kind": "chest", "at": [80, 24], "tr": [3], "lp": "b", "note": "通往无垢巢穴的小路旁。" },
      { "kind": "chest", "at": [85, 46], "tr": [4], "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 南／北鹅卵石村山道图与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0102.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对桥头、分叉、无垢巢穴入口和五个宝箱。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [37, 27], "roads": [0, 1, 3], "note": "南侧葡萄箱旁有通向紫箱的隐藏下坡。" },
      { "label": "B", "at": [67, 29], "roads": [3, 7, 9], "note": "北侧曲路绕向洞口，低路可去南出口或东端木桥。" },
      { "label": "C", "at": [80, 24], "roads": [7, 8], "note": "SP恢复的李子旁向右上继续便是洞口。" },
      { "label": "D", "at": [59, 46], "roads": [9, 10], "note": "向西南出图，向东南绕 1,200 叶箱到桥。" }
    ]
  },
  "untouched_sanctum": {
    "theme": "cave",
    "size": [108, 86],
    "note": "东北洞口往西绕到存档点。SP恢复的李子箱在西北，箱旁的岩壁隐路通长柄权杖。东面支路取HP恢复的葡萄（大），向东南去石碑与紫箱；西南回廊另有复活的橄榄（大）和SP恢复的李子（大）。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[87, 15], [87, 11], [77, 8], [66, 8], [59, 12], [58, 20], [58, 26]], "smooth": false, "label": "东北洞口绕至存档点",
        "route": { "from": "北鹅卵石村山道洞口", "to": "存档点",
          "steps": ["从东北进洞，绕北侧洞壁向西，随后转南到存档点。"],
          "sources": [{ "label": "Hrs-Game · 无垢巢穴路网、石碑与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0104.html" }]
        }
      },
      { "kind": "minor", "pts": [[58, 26], [52, 32], [47, 32], [42, 27], [43, 22], [41, 17]], "smooth": false, "label": "存档点绕岩壁去SP恢复的李子",
        "route": { "from": "存档点", "to": "SP恢复的李子",
          "steps": ["沿弯路向西，绕过中央岩壁后向北，取木箱里的SP恢复的李子。"],
          "sources": [{ "label": "Hrs-Game · 无垢巢穴路网、石碑与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0104.html" }]
        }
      },
      { "kind": "hidden", "pts": [[41, 17], [35, 16], [30, 17], [26, 22], [26, 29], [36, 29], [37, 36], [42, 42], [49, 43]], "smooth": false, "label": "SP恢复的李子旁的岩缝",
        "route": { "from": "SP恢复的李子宝箱", "to": "长柄权杖",
          "steps": ["从木箱向西沿洞壁摸过去，从岩缝绕下，再向东走到长柄权杖箱。"],
          "caution": "岩缝是步行的隐藏通道。",
          "sources": [{ "label": "Hrs-Game · 无垢巢穴路网、石碑与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0104.html" }]
        }
      },
      { "kind": "main", "pts": [[58, 26], [58, 34], [65, 37], [69, 41], [65, 47], [56, 49]], "smooth": false, "label": "存档点向南到回廊岔路",
        "route": { "from": "存档点", "to": "回廊岔路 A",
          "steps": ["由存档点向东南再折向西，沿回廊行至分岔。"],
          "sources": [{ "label": "Hrs-Game · 无垢巢穴路网、石碑与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0104.html" }]
        }
      },
      { "kind": "main", "pts": [[56, 49], [49, 55], [51, 61], [58, 66], [67, 66], [74, 68], [84, 68]], "smooth": false, "label": "回廊岔路向东南去石碑",
        "route": { "from": "回廊岔路 A", "to": "菲里恩石碑",
          "steps": ["从岔口先向南，再沿下方回廊向东，找到石碑。"],
          "sources": [{ "label": "Hrs-Game · 无垢巢穴路网、石碑与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0104.html" }, { "label": "ArrPeeGeeZ · 历史研究家诺艾尔（1）", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }]
        }
      },
      { "kind": "minor", "pts": [[84, 68], [88, 74]], "smooth": false, "label": "石碑旁紫箱",
        "route": { "from": "菲里恩石碑", "to": "增强命中的坚果紫箱",
          "steps": ["越过石碑往东南走几步即到紫箱。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 无垢巢穴路网、石碑与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0104.html" }]
        }
      },
      { "kind": "main", "pts": [[67, 66], [63, 60], [56, 58], [50, 59], [48, 66], [43, 73], [36, 77], [29, 74], [25, 65], [24, 57]], "smooth": false, "label": "中央回廊沿西南岩壁向西",
        "route": { "from": "石碑回廊外侧", "to": "西侧岔路 B",
          "steps": ["沿下方回廊绕岩壁向西，从西南弯道转到西侧两箱的岔口。"],
          "sources": [{ "label": "Hrs-Game · 无垢巢穴路网、石碑与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0104.html" }]
        }
      },
      { "kind": "minor", "pts": [[69, 41], [72, 49], [79, 52], [88, 52], [88, 56]], "smooth": false, "label": "东侧支路的HP恢复的葡萄（大）",
        "route": { "from": "回廊东侧", "to": "HP恢复的葡萄（大）",
          "steps": ["沿支路向东绕过岩角，在短平台取大葡萄，原路返回。"],
          "sources": [{ "label": "Hrs-Game · 无垢巢穴路网、石碑与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0104.html" }]
        }
      },
      { "kind": "minor", "pts": [[24, 57], [21, 49], [19, 45], [21, 41]], "smooth": false, "label": "西侧回廊短岔取复活的橄榄（大）",
        "route": { "from": "西侧岔路 B", "to": "复活的橄榄（大）",
          "steps": ["沿西侧回廊左上行，在短岔端头取复活的橄榄（大）。"],
          "sources": [{ "label": "Hrs-Game · 无垢巢穴路网、石碑与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0104.html" }]
        }
      },
      { "kind": "minor", "pts": [[24, 57], [26, 51], [29, 47], [30, 43]], "smooth": false, "label": "西侧回廊内弯取SP恢复的李子（大）",
        "route": { "from": "西侧岔路 B", "to": "SP恢复的李子（大）",
          "steps": ["沿西侧回廊向东北折，在内侧短路尽头取SP恢复的李子（大）。"],
          "sources": [{ "label": "Hrs-Game · 无垢巢穴路网、石碑与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0104.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [87, 15], "to": "north_cobbleston_gap", "label": "洞口", "lp": "r", "dir": "北" },
      { "kind": "save", "at": [58, 26], "label": "存档点", "lp": "r" },
      { "kind": "chest", "at": [41, 17], "tr": [0], "lp": "t" },
      { "kind": "chest_red", "at": [49, 43], "tr": [1], "lp": "l" },
      { "kind": "chest_purple", "at": [88, 74], "tr": [2], "lp": "r" },
      { "kind": "landmark", "at": [84, 68], "label": "菲里恩石碑", "lp": "t", "note": "支线「历史研究家诺艾尔（1）」需调查的石碑。" },
      { "kind": "chest", "at": [30, 43], "tr": [5], "lp": "l" },
      { "kind": "chest", "at": [88, 56], "tr": [3], "lp": "r" },
      { "kind": "chest", "at": [21, 41], "tr": [4], "lp": "l" },
      { "kind": "landmark", "at": [69, 41], "label": "回廊东侧", "lp": "t", "note": "沿短岔向东可取HP恢复的葡萄（大）。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 无垢巢穴路网、石碑与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0104.html" },
      { "label": "ArrPeeGeeZ · 历史研究家诺艾尔（1）", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "以攻略地图核对六个宝箱与石碑；SP恢复的李子大小按位置攻略和既有道具清单区分。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [56, 49], "roads": [3, 4], "note": "向南接石碑回廊，东侧还有HP恢复的葡萄（大）支路。" },
      { "label": "B", "at": [24, 57], "roads": [6, 8, 9], "note": "西侧两条短路分别通往橄榄与李子箱。" }
    ]
  },
  "north_stonegard_pass": {
    "theme": "mountain",
    "size": [116, 72],
    "note": "西北从北鹅卵石村山道进图。沿西侧岔路向西去雷剑将祠堂；往东经过中央岔路，北面通月隐海道，东面绕大弯到斯托冈德。中央分岔的南路去西斯托冈德山道。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[11, 10], [8, 16], [13, 20], [23, 22]], "smooth": false, "label": "北鹅卵石村山道到西坡岔路",
        "route": { "from": "北鹅卵石村山道出口", "to": "西坡岔路 A",
          "steps": ["从西北口下坡，绕过岩角向右到岔口。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "main", "pts": [[43, 35], [55, 32], [63, 34], [68, 41], [81, 43], [88, 51], [100, 52], [103, 45], [100, 30], [100, 22], [109, 20]], "smooth": false, "label": "中央岔路绕东侧大弯到斯托冈德",
        "route": { "from": "中央岔路 B", "to": "斯托冈德出口",
          "steps": ["走东侧弯路，从长弯绕上坡，再向右出图进入斯托冈德。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "main", "pts": [[43, 35], [44, 44], [42, 54], [41, 64]], "smooth": false, "label": "中央岔路往西斯托冈德山道",
        "route": { "from": "中央岔路 B", "to": "西斯托冈德山道出口",
          "steps": ["中央岔口取向南的小路，沿坡下到南端。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "minor", "pts": [[23, 22], [23, 29], [16, 32], [8, 32]], "smooth": false, "label": "西侧支路往雷剑将祠堂",
        "route": { "from": "西坡岔路 A", "to": "雷剑将的祠堂入口",
          "steps": ["从西坡岔口先向南，再转西，走到左端的祠堂入口。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "main", "pts": [[55, 32], [52, 28], [55, 23], [62, 19], [62, 13], [57, 10], [54, 6]], "smooth": false, "label": "中央岔路往月隐海道",
        "route": { "from": "东行路靠中央的岔口", "to": "月隐海道出口",
          "steps": ["从中央存档点附近转北，沿坡绕到北口，即月隐海道。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "minor", "pts": [[23, 22], [29, 21], [34, 21]], "smooth": false, "label": "西坡旁的BP恢复的石榴",
        "route": { "from": "西坡岔路 A", "to": "BP恢复的石榴",
          "steps": ["从西坡岔路走东北侧的短枝，到箱子折返。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "minor", "pts": [[44, 44], [54, 43], [60, 45], [65, 48]], "smooth": false, "label": "中央南坡岔枝取光之精灵石（大）",
        "route": { "from": "去西山道的南坡", "to": "光之精灵石（大）",
          "steps": ["在下往西山道的坡头转东，沿短路到石头附近。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "minor", "pts": [[57, 10], [53, 12], [51, 11]], "smooth": false, "label": "月隐海道口旁的HP恢复的葡萄（大）",
        "route": { "from": "月隐海道出口前", "to": "HP恢复的葡萄（大）",
          "steps": ["去月隐海道的最后一个回弯，从路左端取箱。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "main", "pts": [[23, 22], [27, 30], [35, 31], [43, 35]], "smooth": false, "label": "西坡岔路横走到中央岔路",
        "route": { "from": "西坡岔路 A", "to": "中央岔路 B",
          "steps": ["从岔路向右沿山壁走，接通往斯托冈德和西山道的分岔。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [11, 10], "to": "north_cobbleston_gap", "label": "往北鹅卵石村山道", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [8, 32], "to": "shrine_thunderblade", "label": "雷剑将的祠堂", "lp": "b", "dir": "西" },
      { "kind": "exit", "at": [41, 64], "to": "west_stonegard_pass", "label": "往西斯托冈德山道", "lp": "t", "dir": "南" },
      { "kind": "exit", "at": [109, 20], "to": "stonegard", "label": "往斯托冈德", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [54, 6], "to": "coastlands/moonstruck_coast", "label": "往月隐海道", "lp": "l", "dir": "北" },
      { "kind": "landmark", "at": [43, 35], "label": "中央岔路", "lp": "b" },
      { "kind": "chest", "at": [34, 21], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [51, 11], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [65, 48], "tr": [2], "lp": "b" },
      { "kind": "save", "at": [55, 26], "label": "存档点", "lp": "r" }
    ],
    "sources": [
      { "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对四个区域出口、祠堂入口和三箱；坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [23, 22], "roads": [0, 3, 5, 8], "note": "祠堂在西侧，短枝取石榴，走东侧主路去中央岔路。" },
      { "label": "B", "at": [43, 35], "roads": [1, 2, 8], "note": "往南进西山道；向东可继续去斯托冈德，并在存档点附近转向月隐海道。" }
    ]
  },
  "shrine_thunderblade": {
    "theme": "shrine",
    "size": [100, 68],
    "note": "从北斯托冈德山道的西侧支路进祠堂，沿洞内通道到祭坛，调查布兰德神像获得剑士副职业。洞内为相对示意。",
    "zones": [
      { "kind": "room", "rect": [12, 7, 24, 19], "label": "祭坛" }
    ],
    "paths": [
      { "kind": "main", "pts": [[92, 54], [83, 54], [70, 52], [61, 51]], "smooth": false, "label": "洞口进入前殿",
        "route": { "from": "北斯托冈德山道", "to": "前殿",
          "steps": ["从山道西侧支路进洞，沿洞内道路继续。"],
          "sources": [{ "label": "Hrs-Game · 北斯托冈德山道、祠堂岔路与祭坛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }, { "label": "ArrPeeGeeZ · 北斯托冈德山道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and_24.html" }]
        }
      },
      { "kind": "stairs", "pts": [[61, 51], [56, 45], [55, 38], [51, 33]], "smooth": false, "label": "沿洞内通道上行",
        "route": { "from": "前殿", "to": "祭坛外通道",
          "steps": ["沿洞内通道前行，台阶与转折位置按示意。"],
          "sources": [{ "label": "Hrs-Game · 北斯托冈德山道、祠堂岔路与祭坛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "main", "pts": [[51, 33], [43, 30], [37, 28], [31, 26]], "smooth": false, "label": "前往布兰德祭坛",
        "route": { "from": "祭坛外通道", "to": "布兰德祭坛前",
          "steps": ["沿洞内主路走到祭坛前。"],
          "sources": [{ "label": "Hrs-Game · 北斯托冈德山道、祠堂岔路与祭坛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "stairs", "pts": [[31, 26], [28, 22], [25, 20], [24, 15]], "smooth": false, "label": "调查布兰德祭坛",
        "route": { "from": "布兰德祭坛前", "to": "雷剑将布兰德神像",
          "steps": ["走到祭坛调查神像，取得剑士副职业。"],
          "sources": [{ "label": "Hrs-Game · 北斯托冈德山道、祠堂岔路与祭坛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }, { "label": "ArrPeeGeeZ · 北斯托冈德山道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and_24.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [92, 54], "to": "north_stonegard_pass", "label": "入口", "lp": "t" },
      { "kind": "landmark", "at": [83, 54], "label": "入口通道", "lp": "b" },
      { "kind": "landmark", "at": [61, 51], "label": "前殿", "lp": "b" },
      { "kind": "landmark", "at": [51, 33], "label": "石阶顶", "lp": "r" },
      { "kind": "landmark", "at": [37, 28], "label": "祭坛外通道", "lp": "b" },
      { "kind": "shrine", "at": [24, 15], "label": "雷剑将布兰德神像", "lp": "l", "note": "调查即可获得剑士职业证，无需战斗。" }
    ],
    "sources": [
      { "label": "Hrs-Game · 北斯托冈德山道、祠堂岔路与祭坛", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" },
      { "label": "ArrPeeGeeZ · 北斯托冈德山道实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-north-and_24.html" }
    ],
    "reviewNote": "攻略确认山道上的西侧岔路和调查祭坛的解锁方式；祠堂内部转折与阶梯未从实景复核。道路和图点坐标为相对示意。",
    "junctions": []
  },
  "west_stonegard_pass": {
    "theme": "mountain",
    "size": [116, 72],
    "note": "北口接北斯托冈德山道。北侧高路上沿草坡向西有SP恢复的李子（大），下方弯道可接沙道或艾巴霍多方向。王家之墓是中央低路向西的独立出口。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[91, 9], [91, 15], [92, 21], [97, 25], [91, 26], [80, 22]], "smooth": false, "label": "北斯托冈德山道口到高路岔口",
        "route": { "from": "北斯托冈德山道出口", "to": "北侧岔路 A",
          "steps": ["从北端下来，沿坡向右短绕，再折回西边的分岔。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "minor", "pts": [[73, 38], [69, 34], [67, 30], [70, 28]], "smooth": false, "label": "中央低路去装有铜币的皮袋",
        "route": { "from": "中段岔路 B", "to": "装有铜币的皮袋",
          "steps": ["从低路转入向北的内侧凹处，到箱子后折回。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "main", "pts": [[80, 22], [74, 18], [66, 17], [64, 23], [69, 27], [76, 31], [73, 38]], "smooth": false, "label": "从高路岔口下到中央低路",
        "route": { "from": "北侧岔路 A", "to": "中段岔路 B",
          "steps": ["沿上方横道折下，顺树间回头弯到中段。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "bridge", "pts": [[64, 23], [56, 21], [47, 20], [41, 20]], "smooth": false, "label": "北侧高路的木桥",
        "route": { "from": "北侧高路西端", "to": "木桥西端",
          "steps": ["沿高处的横桥向西，到另一侧坡口。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "main", "pts": [[41, 20], [34, 22], [33, 28], [39, 36], [32, 38], [24, 40], [27, 46], [32, 51], [28, 56], [21, 62], [10, 66], [5, 67]], "smooth": false, "label": "西侧弯路通东威尔斯宾克沙道",
        "route": { "from": "木桥西端", "to": "东威尔斯宾克沙道出口",
          "steps": ["向西过桥后沿陡弯一层层下坡，在西南方向出图。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "minor", "pts": [[21, 62], [18, 57], [17, 54]], "smooth": false, "label": "西南坡旁的BP恢复的石榴",
        "route": { "from": "沙道口上坡", "to": "BP恢复的石榴",
          "steps": ["从沙道出口往上回到第一个山弯，朝坡内侧走到箱子。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "minor", "pts": [[34, 22], [28, 23], [25, 20], [23, 17]], "smooth": false, "label": "木桥西端的SP恢复的李子（大）",
        "route": { "from": "木桥西端坡口", "to": "SP恢复的李子（大）",
          "steps": ["过桥向西，到坡口后取折向西北的短路。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "main", "pts": [[73, 38], [83, 34], [91, 36], [90, 42], [81, 45], [75, 50], [78, 56], [90, 58], [108, 57]], "smooth": false, "label": "东行绕坡往西艾巴霍多山道",
        "route": { "from": "中段岔路 B", "to": "西艾巴霍多山道出口",
          "steps": ["走东侧折返坡，沿下段道路向东进入西艾巴霍多山道。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "main", "pts": [[73, 38], [66, 42], [61, 45], [53, 46]], "smooth": false, "label": "中央低路向西",
        "route": { "from": "中段岔路 B", "to": "低路岔口 C",
          "steps": ["从中段按左下方向走低路，绕小弯到墓口附近。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "minor", "pts": [[53, 46], [48, 46], [44, 46]], "smooth": false, "label": "低路进王家之墓",
        "route": { "from": "低路岔口 C", "to": "王家之墓入口",
          "steps": ["沿低路一直向西，到这条窄路尽头进墓。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      },
      { "kind": "minor", "pts": [[80, 22], [81, 27], [87, 28], [94, 24], [97, 25]], "smooth": false, "label": "高路东段的回绕",
        "route": { "from": "北侧岔路 A", "to": "东端高路曲弯",
          "steps": ["沿东侧内弯走回上方高路。"],
          "sources": [{ "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [91, 9], "to": "north_stonegard_pass", "label": "往北斯托冈德山道", "lp": "l", "dir": "北" },
      { "kind": "exit", "at": [5, 67], "to": "sunlands/eastern_wellspring_sands", "label": "往东威尔斯宾克沙道", "lp": "b", "dir": "西" },
      { "kind": "exit", "at": [108, 57], "to": "west_everhold_pass", "label": "往西艾巴霍多山道", "lp": "r", "dir": "东" },
      { "kind": "exit", "at": [44, 46], "to": "tomb_of_kings", "label": "王家之墓", "lp": "t", "dir": "西" },
      { "kind": "landmark", "at": [73, 38], "label": "高低路分岔", "lp": "r" },
      { "kind": "chest_red", "at": [70, 28], "tr": [0], "lp": "l", "note": "从北斯托冈德山道一侧进入后向下，道路左转处再下坡。" },
      { "kind": "chest", "at": [17, 54], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [23, 17], "tr": [2], "lp": "r" },
      { "kind": "save", "at": [68, 23], "label": "存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 北／西斯托冈德山道、祠堂口和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0103.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对桥后的高低路、四个出口和三箱。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [80, 22], "roads": [0, 2, 10], "note": "北口通北山道，向西过桥后可走沙道方向。" },
      { "label": "B", "at": [73, 38], "roads": [1, 2, 7, 8], "note": "东坡通艾巴霍多方向，低路向西到王家之墓。" },
      { "label": "C", "at": [53, 46], "roads": [8, 9], "note": "向西为王家之墓入口。" }
    ]
  },
  "tomb_of_kings": {
    "theme": "ruins",
    "size": [118, 96],
    "note": "由东南入口向北到存档点。先上 2F，从西侧拿黑暗之瓶，再走楼梯下方的隐拱去精灵石和紫箱。上 3F 后从两侧分楼梯去 4F，北侧继续上楼可见守墓人和最深处宝箱。",
    "zones": [
      { "kind": "room", "rect": [12, 6, 30, 25], "label": "左侧房间" },
      { "kind": "room", "rect": [52, 11, 16, 15], "label": "守墓人" },
      { "kind": "room", "rect": [86, 8, 18, 24], "label": "右侧房间" }
    ],
    "paths": [
      { "kind": "main", "pts": [[101, 91], [101, 83], [101, 75]], "smooth": false, "label": "入口到低层存档点",
        "route": { "from": "西斯托冈德山道入口", "to": "低层存档点",
          "steps": ["从东南入口向北进门，走到低层存档点。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "stairs", "pts": [[101, 75], [101, 69], [96, 66], [92, 65]], "smooth": false, "label": "低层上 2F 的东侧阶梯",
        "route": { "from": "低层存档点", "to": "2F 东侧岔口",
          "steps": ["从存档点上阶，往西侧可以绕到 2F 的第一处宝箱。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "stairs", "pts": [[92, 65], [89, 58], [80, 58], [75, 55], [70, 45]], "smooth": false, "label": "2F 通 3F 的中央长阶",
        "route": { "from": "2F 东侧岔口", "to": "3F 大厅 A",
          "steps": ["从 2F 往中间走，再顺中央长阶上到 3F。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "minor", "pts": [[92, 65], [83, 67], [73, 67], [68, 70]], "smooth": false, "label": "2F 向左取黑暗之瓶",
        "route": { "from": "2F 东侧低台", "to": "黑暗之瓶",
          "steps": ["上楼后往西侧绕，在低台上的短路取黑暗之瓶。"],
          "sources": [{ "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[68, 70], [62, 65], [58, 64]], "smooth": false, "label": "瓶箱旁绕入楼梯凹处",
        "route": { "from": "黑暗之瓶", "to": "楼梯下的隐拱口",
          "steps": ["从瓶箱折进上方凹处，贴墙找到楼梯下的隐拱。"],
          "sources": [{ "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[58, 64], [55, 61], [52, 63], [49, 72]], "smooth": false, "label": "楼梯下隐拱至火之精灵石",
        "route": { "from": "楼梯下的隐拱口", "to": "火之精灵石（大）",
          "steps": ["穿过楼梯下方的暗拱，再往南走到精灵石宝箱。"],
          "caution": "隐拱与上层中央长阶分层。",
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[55, 61], [55, 60], [57, 56], [59, 52]], "smooth": false, "label": "隐拱北侧的高速头盔紫箱",
        "route": { "from": "楼梯下方", "to": "高速头盔",
          "steps": ["取完精灵石回到隐拱，沿楼梯下层向北走，到铁栏一侧开紫箱。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[89, 58], [90, 53], [91, 48], [97, 47]], "smooth": false, "label": "3F 右端高处取HP全体恢复的葡萄",
        "route": { "from": "中央长阶东侧", "to": "3F 右侧平台",
          "steps": ["沿右边上坡到角落，取墙边的HP全体恢复的葡萄。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "main", "pts": [[70, 45], [61, 42], [55, 42]], "smooth": false, "label": "3F 大厅横向通路",
        "route": { "from": "3F 大厅 A", "to": "大厅西边岔口 B",
          "steps": ["上到大厅后往西走，留意前往背面两个房间的左右楼梯。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "minor", "pts": [[55, 42], [51, 52], [52, 57], [55, 60], [42, 60]], "smooth": false, "label": "大厅西缘绕到回廊",
        "route": { "from": "大厅西边岔口 B", "to": "西侧回廊",
          "steps": ["沿大厅西侧折往西回廊。经过隐拱上方时继续走回廊。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "stairs", "pts": [[55, 42], [45, 38], [36, 33], [32, 29]], "smooth": false, "label": "3F 左阶上 4F",
        "route": { "from": "大厅西边岔口 B", "to": "4F 左侧房间",
          "steps": ["从大厅的西边出发沿左侧上阶至 4F。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "stairs", "pts": [[70, 45], [78, 38], [87, 33], [91, 28]], "smooth": false, "label": "3F 右阶上 4F",
        "route": { "from": "3F 大厅 A", "to": "4F 右侧围栏平台",
          "steps": ["从中央长阶顶沿右侧楼梯上去，走到 4F 围栏平台。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "minor", "pts": [[32, 29], [23, 25], [18, 22]], "smooth": false, "label": "4F 左侧平台的 9,400 叶",
        "route": { "from": "4F 左侧房间", "to": "9,400 叶宝箱",
          "steps": ["到 4F 左侧后，先沿平台向西，不继续上楼。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "minor", "pts": [[91, 28], [97, 21], [96, 13]], "smooth": false, "label": "4F 围栏平台的奇特古董",
        "route": { "from": "4F 右侧围栏平台", "to": "奇特的古董",
          "steps": ["沿栏杆上方的小台绕到北墙角，打开红色宝箱。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "stairs", "pts": [[32, 29], [32, 21], [36, 14], [37, 9]], "smooth": false, "label": "左侧继续上至 5F",
        "route": { "from": "4F 左侧房间", "to": "暗黑耐性石",
          "steps": ["在左侧房间继续上楼，到最北端的墙边取暗黑耐性石。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "main", "pts": [[61, 42], [60, 30], [60, 19]], "smooth": false, "label": "北面守墓人房间",
        "route": { "from": "3F 大厅中央", "to": "无名守墓人",
          "steps": ["从大厅一直往北，在独立房间可见无名守墓人。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 60], [32, 60], [28, 54], [26, 49]], "smooth": false, "label": "西侧回廊上层短路",
        "route": { "from": "回廊西侧", "to": "西侧平台",
          "steps": ["沿西回廊向北，走至上方的小平台后原路返回。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      },
      { "kind": "main", "pts": [[101, 75], [101, 84], [78, 84], [48, 84], [22, 84], [22, 69], [30, 65], [42, 60]], "smooth": false, "label": "外圈回廊接西侧平台",
        "route": { "from": "低层存档点", "to": "西侧回廊",
          "steps": ["从低层先沿外圈向西，再绕回大厅西侧。"],
          "sources": [{ "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [101, 91], "to": "west_stonegard_pass", "label": "入口", "lp": "l", "dir": "南" },
      { "kind": "chest", "at": [68, 70], "tr": [3], "label": "黑暗之瓶", "lp": "b" },
      { "kind": "chest", "at": [49, 72], "tr": [3], "label": "火之精灵石（大）", "lp": "l" },
      { "kind": "chest_purple", "at": [59, 52], "tr": [0], "lp": "l" },
      { "kind": "chest_red", "at": [18, 22], "tr": [1], "lp": "l", "note": "从 3F 左阶上楼后沿左侧平台走到尽头。" },
      { "kind": "chest_red", "at": [96, 13], "tr": [2], "lp": "t" },
      { "kind": "chest_red", "at": [37, 9], "tr": [3], "label": "暗黑耐性石", "lp": "t" },
      { "kind": "chest_red", "at": [97, 47], "tr": [3], "label": "HP全体恢复的葡萄", "lp": "b" },
      { "kind": "npc", "at": [60, 19], "label": "无名守墓人", "npc": [0], "lp": "b" },
      { "kind": "save", "at": [101, 75], "label": "存档点（入口分岔处）", "lp": "l" },
      { "kind": "save", "at": [61, 42], "label": "大厅存档点", "lp": "r" },
      { "kind": "stairs", "at": [92, 65], "label": "往 2F", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 王家之墓楼层、守墓人及宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0109.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "层间转折同时参照楼层走法，楼梯上方与下方隐拱分层标示。道路和图点坐标为相对示意。",
    "crossings": [
      { "at": [55, 60], "labelAt": [45, 49], "over": 9, "under": 6, "note": "上层回廊跨过楼梯下的隐拱，两层在这里不相通。" }
    ],
    "junctions": [
      { "label": "A", "at": [70, 45], "roads": [2, 8, 11], "note": "北行入大厅，右侧楼梯去围栏平台。" },
      { "label": "B", "at": [55, 42], "roads": [8, 9, 10], "note": "向左上阶去左侧房间，向南折回西侧回廊。" }
    ]
  }
});

OT2.addDetail("highlands", {
  "stonegard": {
    "theme": "city",
    "size": [145, 94],
    "note": "西南口进斯托冈德主街，台阶通往上街，下街入口在主街东端。上街向北分出伊冯宅邸与幻影之森的出口，南侧另有直接前往下街的阶梯。下街前段有武器店和道具店，民居与支线人物沿下街分布。",
    "zones": [
      { "kind": "plaza", "rect": [5, 48, 71, 34], "label": "主街" },
      { "kind": "plaza", "rect": [16, 7, 119, 30], "label": "上街" },
      { "kind": "plaza", "rect": [80, 53, 61, 36], "label": "下街" },
      { "kind": "building", "rect": [24, 53, 14, 8], "label": "主街酒馆" },
      { "kind": "building", "rect": [14, 69, 12, 8], "label": "主街旅店" },
      { "kind": "building", "rect": [85, 56, 10, 7], "label": "武器店" },
      { "kind": "building", "rect": [98, 55, 10, 7], "label": "道具店" },
      { "kind": "house", "rect": [98, 11, 24, 14], "label": "贵族宅邸" },
      { "kind": "house", "rect": [92, 76, 14, 7], "label": "犄角盔甲所在民宅" }
    ],
    "paths": [
      { "kind": "main", "pts": [[7, 82], [15, 79], [22, 74], [31, 71], [42, 67], [54, 67], [66, 67], [76, 67]], "smooth": false, "label": "主街西南出口进城",
        "route": { "from": "北斯托冈德山道入口", "to": "主街东口 A",
          "steps": ["从西南口进城，走过旅店与居民一带，到可上街或去下街的路段。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德主街、旅店、酒馆与换区口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0110.html" }]
        }
      },
      { "kind": "minor", "pts": [[22, 74], [21, 70], [20, 67]], "smooth": false, "label": "主街旅店",
        "route": { "from": "主街南坡", "to": "旅店",
          "steps": ["从城门口一侧沿台阶走到旅店。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德主街、旅店、酒馆与换区口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0110.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 67], [37, 63], [33, 59]], "smooth": false, "label": "主街西边去酒馆",
        "route": { "from": "主街中央", "to": "酒馆",
          "steps": ["从主街中央向西北上坡，找酒馆旁的存档点与箱。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德主街、旅店、酒馆与换区口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0110.html" }]
        }
      },
      { "kind": "stairs", "pts": [[60, 67], [60, 59], [59, 53], [58, 46], [57, 37], [56, 32]], "smooth": false, "label": "主街东段登阶换区到上街",
        "route": { "from": "主街北向台阶", "to": "上街岔路 B",
          "steps": ["锚定主街偏东一侧的北向楼梯，登阶换区到上街。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德主街、旅店、酒馆与换区口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0110.html" }, { "label": "Hrs-Game · 斯托冈德上街、伊冯宅邸及出城岔路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0111.html" }]
        }
      },
      { "kind": "main", "pts": [[28, 29], [42, 29], [50, 30], [56, 32], [68, 28], [81, 30], [94, 30], [109, 28], [120, 26], [130, 22], [133, 13]], "smooth": false, "label": "沿上街向东往幻影之森",
        "route": { "from": "上街西边住宅", "to": "幻影之森之路",
          "steps": ["从上街沿街向东，过东面宅邸后走东北出口，进入幻影之森之路。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德上街、伊冯宅邸及出城岔路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0111.html" }]
        }
      },
      { "kind": "minor", "pts": [[56, 32], [50, 29], [46, 26]], "smooth": false, "label": "上街西侧街口的诺艾尔",
        "route": { "from": "上街岔路 B", "to": "诺艾尔",
          "steps": ["从上街路口向西到住宅街交岔处，可查看诺艾尔支线。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德上街、伊冯宅邸及出城岔路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0111.html" }]
        }
      },
      { "kind": "minor", "pts": [[109, 28], [104, 24], [98, 20]], "smooth": false, "label": "上街贵族宅邸墙边的葡萄",
        "route": { "from": "上街东段", "to": "HP恢复的葡萄（大）",
          "steps": ["从上街进入偏东宅邸一侧，沿外墙寻普通宝箱。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德上街、伊冯宅邸及出城岔路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0111.html" }]
        }
      },
      { "kind": "main", "pts": [[56, 32], [59, 25], [61, 19], [61, 12]], "smooth": false, "label": "从上街中央北行至伊冯宅邸",
        "route": { "from": "上街岔路 B", "to": "伊冯的老家",
          "steps": ["由主街上来后，在上街中段走正北的入口，前往伊冯宅邸。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德上街、伊冯宅邸及出城岔路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0111.html" }]
        }
      },
      { "kind": "main", "pts": [[76, 67], [80, 67], [84, 66]], "smooth": false, "label": "主街东端换区到下街",
        "route": { "from": "主街东口 A", "to": "下街入口",
          "steps": ["走主街最东边的出口，换区到下街店铺外。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德主街、旅店、酒馆与换区口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0110.html" }, { "label": "Hrs-Game · 斯托冈德下街、店铺、住宅与人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0112.html" }]
        }
      },
      { "kind": "main", "pts": [[84, 66], [93, 67], [105, 67], [114, 69], [119, 74], [127, 79], [136, 78]], "smooth": false, "label": "沿下街由店铺走至居民东区",
        "route": { "from": "下街入口", "to": "下街东侧支路 C",
          "steps": ["沿下街先过店铺，然后转进东侧住宅街。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德下街、店铺、住宅与人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0112.html" }]
        }
      },
      { "kind": "minor", "pts": [[93, 67], [92, 63], [89, 61]], "smooth": false, "label": "下街武器店",
        "route": { "from": "下街前段", "to": "武器店",
          "steps": ["主街东口一换区就在下街前段，向靠北的店门走可买武器。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德下街、店铺、住宅与人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0112.html" }]
        }
      },
      { "kind": "minor", "pts": [[105, 67], [104, 64], [102, 61]], "smooth": false, "label": "下街道具店",
        "route": { "from": "下街前段", "to": "道具店",
          "steps": ["下街前段在另一间并列店铺补给。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德下街、店铺、住宅与人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0112.html" }]
        }
      },
      { "kind": "stairs", "pts": [[114, 69], [114, 62], [115, 55], [111, 48], [109, 41], [109, 28]], "smooth": false, "label": "下街北阶直接连上街",
        "route": { "from": "下街北侧阶梯", "to": "上街东段",
          "steps": ["下街向北上可换区至上街东南口。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德上街、伊冯宅邸及出城岔路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0111.html" }, { "label": "Hrs-Game · 斯托冈德下街、店铺、住宅与人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0112.html" }]
        }
      },
      { "kind": "minor", "pts": [[119, 74], [113, 78], [106, 79], [101, 79]], "smooth": false, "label": "下街民宅里的犄角盔甲",
        "route": { "from": "下街南支路", "to": "犄角盔甲",
          "steps": ["沿下街南侧较深的民宅支路，清开看守后进门取红箱。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德下街、店铺、住宅与人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0112.html" }]
        }
      },
      { "kind": "minor", "pts": [[28, 29], [26, 24], [23, 21]], "smooth": false, "label": "上街西边的装订工坊附近",
        "route": { "from": "上街西端", "to": "装订工匠所在街",
          "steps": ["从上街西侧沿住宅旁的短路，可找到装订工匠。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德上街、伊冯宅邸及出城岔路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0111.html" }]
        }
      },
      { "kind": "minor", "pts": [[127, 79], [132, 74], [136, 69]], "smooth": false, "label": "下街东端的住宅短路",
        "route": { "from": "下街东侧支路 C", "to": "阿奇波尔德",
          "steps": ["继续沿下街东侧住宅路前进，阿奇波尔德在该处。"],
          "sources": [{ "label": "Hrs-Game · 斯托冈德下街、店铺、住宅与人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0112.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [7, 82], "to": "north_stonegard_pass", "label": "西口", "lp": "t" },
      { "kind": "exit", "at": [133, 13], "to": "spectrewood_path", "label": "东口（往幻影之森）", "lp": "t" },
      { "kind": "exit", "at": [61, 12], "to": "yvons_birthplace", "label": "伊冯的老家", "lp": "t", "dir": "北" },
      { "kind": "inn", "at": [20, 67], "label": "旅店", "lp": "l" },
      { "kind": "tavern", "at": [33, 59], "label": "酒馆", "lp": "t" },
      { "kind": "chest", "at": [30, 58], "label": "SP恢复的李子（酒馆前）", "lp": "l", "note": "酒馆前靠木桶的可见箱。" },
      { "kind": "npc", "at": [45, 68], "label": "邻家老爷爷", "npc": [9], "lp": "b" },
      { "kind": "hidden", "at": [36, 64], "tr": [4], "label": "装有银币的皮袋", "lp": "b", "note": "需向主街一名镇民打听/探查后出现，位置为示意。" },
      { "kind": "npc", "at": [59, 53], "label": "台阶上的镇民", "npc": [7], "lp": "l" },
      { "kind": "npc", "at": [46, 26], "label": "诺艾尔", "npc": [10], "lp": "t" },
      { "kind": "npc", "at": [71, 27], "label": "上街镇民", "npc": [6], "lp": "t" },
      { "kind": "landmark", "at": [81, 30], "label": "喷水池前", "lp": "b" },
      { "kind": "npc", "at": [104, 24], "label": "上街镇民（强度6）", "npc": [8], "lp": "t" },
      { "kind": "hidden", "at": [96, 33], "tr": [2], "label": "上街隐藏物", "lp": "b", "note": "士兵大弓、空空的钱包、火之精灵石（特大）、大羽毛，需向上街镇民与装订工匠打听后出现，位置为示意。" },
      { "kind": "chest", "at": [98, 20], "tr": [0], "lp": "l" },
      { "kind": "weapon", "at": [89, 61], "label": "武器店", "lp": "t" },
      { "kind": "npc", "at": [105, 67], "label": "铁商（禁忌之剑）", "npc": [0], "lp": "b" },
      { "kind": "hidden", "at": [95, 70], "tr": [3], "label": "下街隐藏物", "lp": "b", "note": "引力斧、硬剑、SP恢复的李子（大），需向下街两名镇民与神官打听后出现；硬剑在入口商店附近。" },
      { "kind": "item", "at": [102, 61], "label": "道具店", "lp": "t" },
      { "kind": "npc", "at": [131, 74], "label": "神官", "npc": [4], "lp": "t" },
      { "kind": "npc", "at": [115, 65], "label": "娜塔莉亚", "npc": [1], "lp": "r" },
      { "kind": "npc", "at": [136, 69], "label": "阿奇波尔德", "npc": [2], "lp": "t" },
      { "kind": "npc", "at": [106, 79], "label": "流氓手下", "npc": [3], "lp": "b" },
      { "kind": "npc", "at": [114, 62], "label": "托比亚斯（支线「无赖」）", "lp": "r" },
      { "kind": "chest_red", "at": [101, 79], "tr": [1], "lp": "b", "note": "下街最里面的民宅内，门口由商店老人/流氓看守（视支线进度）。" },
      { "kind": "npc", "at": [75, 31], "label": "喜欢历史的青年", "lp": "b" },
      { "kind": "npc", "at": [121, 75], "label": "有高贵气息的青年", "lp": "b" },
      { "kind": "npc", "at": [23, 21], "label": "装订工匠", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 斯托冈德主街、旅店、酒馆与换区口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0110.html" },
      { "label": "Hrs-Game · 斯托冈德上街、伊冯宅邸及出城岔路", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0111.html" },
      { "label": "Hrs-Game · 斯托冈德下街、店铺、住宅与人物", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0112.html" }
    ],
    "reviewNote": "对照主街、上街和下街三张攻略图，分区画出上下街入口、住宅与场景切换；隐藏物索引用代表位置。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [76, 67], "roads": [0, 8], "note": "向东换区到下街；返回主街可走北阶去上街。" },
      { "label": "B", "at": [56, 32], "roads": [3, 4, 5, 7], "note": "北面去伊冯宅邸，东面去幻影之森，西边是住宅。" },
      { "label": "C", "at": [127, 79], "roads": [9, 15], "note": "北边进阿奇波尔德所在的住宅街。" }
    ]
  },
  "yvons_birthplace": {
    "theme": "manor",
    "size": [135, 78],
    "note": "地上从南门入宅。沿楼梯上二楼到最西房间取SP恢复的李子，走一楼西端门进入地下。地下入口存档点西侧是光之精灵石与隐藏钱箱。沿东侧楼梯迂回到下层，可取石榴、火之精灵石和紫色法杖，再从中间楼梯上行到伊冯前的存档点。陷阱坑只有第3章特定剧情进入。",
    "zones": [
      { "kind": "room", "rect": [6, 46, 40, 22], "label": "宅邸 1F" },
      { "kind": "room", "rect": [6, 21, 36, 17], "label": "宅邸 2F" },
      { "kind": "pit", "circle": [31, 43, 4] },
      { "kind": "room", "rect": [60, 11, 19, 17], "label": "伊冯所在研究室" },
      { "kind": "room", "rect": [105, 18, 23, 16], "label": "地下藏书室" }
    ],
    "paths": [
      { "kind": "main", "pts": [[26, 72], [26, 64], [26, 60], [20, 60], [13, 60], [8, 60]], "smooth": false, "label": "宅邸入口与一楼西段",
        "route": { "from": "斯托冈德上街", "to": "一楼西端石门 A",
          "steps": ["从南门进一楼，沿正厅向西到通往地下的石门。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }]
        }
      },
      { "kind": "minor", "pts": [[26, 60], [30, 55], [31, 49], [31, 43]], "smooth": false, "label": "第3章剧情中的陷阱坑",
        "route": { "from": "宅邸正厅", "to": "骨头",
          "steps": ["剧情中跟随伊冯后跌进陷阱坑，在离开前拿骨头。"],
          "caution": "仅赛拉斯第3章这段剧情期间可取。",
          "sources": [{ "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[26, 60], [40, 60], [47, 60], [45, 50], [43, 45], [39, 41], [36, 37]], "smooth": false, "label": "主宅东侧楼梯上二楼",
        "route": { "from": "宅邸正厅", "to": "二楼走廊 B",
          "steps": ["由一楼东侧楼梯上行，再沿二楼走廊向西。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }]
        }
      },
      { "kind": "minor", "pts": [[36, 37], [31, 33], [22, 30], [14, 30], [10, 29]], "smooth": false, "label": "二楼最西房间的SP恢复的李子",
        "route": { "from": "二楼走廊 B", "to": "SP恢复的李子",
          "steps": ["到二楼后走到最左房间，在壁炉和床附近的后墙边找箱。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[36, 37], [37, 31], [38, 26]], "smooth": false, "label": "地上二楼东边房间",
        "route": { "from": "二楼走廊 B", "to": "二楼东房",
          "steps": ["二楼楼梯顶附近还有东侧房间。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }]
        }
      },
      { "kind": "minor", "pts": [[20, 60], [20, 56], [15, 55]], "smooth": false, "label": "正厅西边的室内短路",
        "route": { "from": "宅邸正厅", "to": "一楼侧间",
          "steps": ["从一楼正厅沿西侧地毯旁走到侧间，地下入口在更靠西的门。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }]
        }
      },
      { "kind": "main", "pts": [[8, 60], [5, 56], [5, 13], [18, 9], [48, 9], [82, 9], [105, 9], [105, 28]], "smooth": false, "label": "一楼西端换区进入地下",
        "route": { "from": "一楼西端石门 A", "to": "地下入口存档点 C",
          "steps": ["从西面的石门下阶进入地下研究室，先到存档点。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }]
        }
      },
      { "kind": "main", "pts": [[105, 28], [104, 35], [101, 39], [94, 39], [89, 39]], "smooth": false, "label": "地下入口向西到精灵石",
        "route": { "from": "地下入口存档点 C", "to": "光之精灵石（特大）",
          "steps": ["从地下存档点向左，沿上层窄路到台边宝箱。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" }]
        }
      },
      { "kind": "stairs", "pts": [[105, 28], [111, 30], [115, 37], [120, 43], [123, 49], [124, 55]], "smooth": false, "label": "沿地下东侧台阶下行",
        "route": { "from": "地下入口存档点 C", "to": "BP恢复的石榴（大）",
          "steps": ["入口附近走藏书室旁的下行楼梯，靠最右边取石榴。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" }]
        }
      },
      { "kind": "hidden", "pts": [[89, 39], [91, 45], [95, 49], [103, 49], [107, 52]], "smooth": false, "label": "光之精灵石旁的暗路钱箱",
        "route": { "from": "光之精灵石（特大）", "to": "12,000 叶",
          "steps": ["由上层光之精灵石箱旁贴墙找暗道，下到小平台开钱箱。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" }]
        }
      },
      { "kind": "minor", "pts": [[111, 30], [114, 26], [118, 24]], "smooth": false, "label": "由入口走进藏书室",
        "route": { "from": "地下东侧岔路 D", "to": "藏书室东门",
          "steps": ["先走入口右手边的门，穿过藏书室到另一侧。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }]
        }
      },
      { "kind": "stairs", "pts": [[118, 24], [123, 22], [126, 27], [128, 31]], "smooth": false, "label": "藏书室另一侧楼梯的暗黑耐性石",
        "route": { "from": "藏书室东门", "to": "暗黑耐性石",
          "steps": ["出藏书室另一侧门，在相邻的短楼梯上找箱。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" }]
        }
      },
      { "kind": "minor", "pts": [[104, 35], [108, 35], [112, 34]], "smooth": false, "label": "存档点旁的藏书室门廊",
        "route": { "from": "地下入口存档点 C", "to": "藏书室侧廊",
          "steps": ["入口处沿右侧过门能到藏书室旁的短廊，东侧楼梯通下层。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }]
        }
      },
      { "kind": "main", "pts": [[124, 55], [127, 62], [124, 66], [114, 66], [104, 66], [95, 66], [85, 66], [78, 63]], "smooth": false, "label": "地下低层沿两间小房西行",
        "route": { "from": "地下东侧下层", "to": "研究工作区 E",
          "steps": ["从东边下到低层，沿横通道向西，沿途两道门通小房间。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }]
        }
      },
      { "kind": "minor", "pts": [[104, 66], [101, 61], [98, 58], [96, 58]], "smooth": false, "label": "低层第二间房的火之精灵石",
        "route": { "from": "低层横廊", "to": "火之精灵石（大）",
          "steps": ["沿低层西行进第二间小房开箱。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" }]
        }
      },
      { "kind": "stairs", "pts": [[78, 63], [74, 60], [71, 55], [69, 53]], "smooth": false, "label": "从工作区向西上紫箱房",
        "route": { "from": "研究工作区 E", "to": "紫箱房前阶",
          "steps": ["先经过可回上层的第一处楼梯，再走西边下一处楼梯。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }]
        }
      },
      { "kind": "minor", "pts": [[69, 53], [65, 51], [61, 51]], "smooth": false, "label": "大石英杖紫箱",
        "route": { "from": "紫箱房前阶", "to": "大石英杖",
          "steps": ["登西边楼梯后进第一间小房，开后墙边紫箱。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" }]
        }
      },
      { "kind": "stairs", "pts": [[78, 63], [83, 58], [83, 52], [81, 46], [81, 38]], "smooth": false, "label": "工作区登阶回上层西侧",
        "route": { "from": "研究工作区 E", "to": "上层西侧岔路 F",
          "steps": ["在工作区走较靠东的上行楼梯，回到光之精灵石附近但位于墙另一边的上层。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" }]
        }
      },
      { "kind": "minor", "pts": [[81, 38], [81, 33], [82, 28]], "smooth": false, "label": "上层西侧北房的SP全体恢复的李子",
        "route": { "from": "上层西侧岔路 F", "to": "SP全体恢复的李子",
          "steps": ["上楼后沿北侧门进有黑板的小房间。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" }]
        }
      },
      { "kind": "main", "pts": [[81, 38], [77, 38], [74, 35], [71, 34], [68, 31], [66, 25]], "smooth": false, "label": "上层西廊去伊冯",
        "route": { "from": "上层西侧岔路 F", "to": "伊冯",
          "steps": ["上楼后顺主廊向西，在 Boss 房前存档，再从左门进入研究室。"],
          "sources": [{ "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" }, { "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [26, 72], "to": "stonegard", "label": "宅邸大门", "lp": "r" },
      { "kind": "chest", "at": [31, 43], "tr": [0], "lp": "t", "note": "仅赛拉斯第3章被推入陷阱坑时可取，错过永久失去。" },
      { "kind": "chest", "at": [10, 29], "tr": [1], "lp": "r", "note": "2F 最左房间，壁炉与床之间的后墙边。" },
      { "kind": "stairs", "at": [8, 60], "label": "地下研究室入口", "lp": "l" },
      { "kind": "chest", "at": [124, 55], "tr": [5], "label": "BP恢复的石榴（大）", "lp": "r" },
      { "kind": "chest_red", "at": [107, 52], "tr": [3], "lp": "r" },
      { "kind": "chest_red", "at": [128, 31], "tr": [4], "lp": "t" },
      { "kind": "save", "at": [105, 28], "label": "地下入口存档点", "lp": "r" },
      { "kind": "chest", "at": [96, 58], "tr": [5], "label": "火之精灵石（大）", "lp": "b" },
      { "kind": "chest", "at": [89, 39], "tr": [5], "label": "光之精灵石（特大）", "lp": "t" },
      { "kind": "chest_purple", "at": [61, 51], "tr": [2], "lp": "l" },
      { "kind": "chest_red", "at": [82, 28], "tr": [5], "label": "SP全体恢复的李子", "lp": "t", "note": "通往最深处的楼梯顶附近房间，黑板旁。" },
      { "kind": "boss", "at": [66, 25], "label": "伊冯", "lp": "l" },
      { "kind": "save", "at": [74, 35], "label": "伊冯前存档点", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 伊冯宅邸、地下研究室与宝箱的地形图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0114.html" },
      { "label": "ArrPeeGeeZ · 赛拉斯第3章宅邸与地下实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-cyrus_23.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "地上与地下横向展开；宝箱按攻略图校对，暗路和上下层从实走资料交叉确认。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [8, 60], "roads": [0, 6], "note": "从西门下到独立的地下研究室。" },
      { "label": "B", "at": [36, 37], "roads": [2, 3, 4], "note": "西侧最远的房间有SP恢复的李子。" },
      { "label": "C", "at": [105, 28], "roads": [6, 7, 8], "note": "往西是光石及钱箱支路，往东走藏书室下层路线。" },
      { "label": "D", "at": [111, 30], "roads": [8, 10], "note": "穿藏书室找抗暗饰品，沿东侧下行找石榴。" },
      { "label": "E", "at": [78, 63], "roads": [13, 15, 17], "note": "靠西楼梯去紫箱，靠东楼梯回上层。" },
      { "label": "F", "at": [81, 38], "roads": [17, 18, 19], "note": "北面房中有李子篮，向西到存档点与伊冯。" }
    ]
  },
  "spectrewood_path": {
    "theme": "forest",
    "size": [118, 69],
    "note": "从斯托冈德上街进图，北侧岩缝可取 5,000 叶。初次探索时，上方道路被落石堵住，回存档点走南侧弯路，与拟态古老之树交战后才能继续往东进森林。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[6, 37], [9, 30], [17, 26], [25, 25], [32, 28]], "smooth": false, "label": "斯托冈德上街到存档分岔",
        "route": { "from": "斯托冈德上街出口", "to": "存档点岔路 A",
          "steps": ["从上街出图后沿岩边向东，经过岩缝的岔口来到存档点。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }]
        }
      },
      { "kind": "hidden", "pts": [[25, 25], [25, 18], [27, 14], [28, 11]], "smooth": false, "label": "存档点前北侧岩缝",
        "route": { "from": "存档点西边", "to": "5,000 叶宝箱",
          "steps": ["在到达存档点之前，向北从两处岩壁中间的缝隙钻入，沿弯路到箱子。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }, { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" }]
        }
      },
      { "kind": "minor", "pts": [[32, 28], [41, 25], [50, 23], [59, 26], [66, 27]], "smooth": false, "label": "上方道路至落石",
        "route": { "from": "存档点岔路 A", "to": "落石阻挡",
          "steps": ["初次前往时沿上方道路触发落石剧情，遇到阻挡后原路返回。"],
          "caution": "走下方树旁通道继续。",
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }, { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" }]
        }
      },
      { "kind": "minor", "pts": [[32, 28], [34, 36], [33, 47], [35, 53], [40, 57], [46, 51]], "smooth": false, "label": "存档点南侧弯路",
        "route": { "from": "存档点岔路 A", "to": "拟态古老之树",
          "steps": ["从存档点往南沿石壁绕到底，进入树丛前的弯道。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }, { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" }]
        }
      },
      { "kind": "main", "pts": [[46, 51], [56, 49], [65, 49], [72, 50], [77, 53], [83, 56], [88, 55]], "smooth": false, "label": "古老之树后方的下路",
        "route": { "from": "拟态古老之树", "to": "东侧岔路 B",
          "steps": ["海茵特第 2 章在树丛前触发战斗。击败古老之树后沿下路往东。"],
          "caution": "初次进行本章时须先击败古老之树。",
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }, { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" }]
        }
      },
      { "kind": "minor", "pts": [[72, 50], [74, 44], [76, 42]], "smooth": false, "label": "低路旁的伪金矿石",
        "route": { "from": "古树后方主路", "to": "看起来像金矿石的东西",
          "steps": ["沿击败古老之树后开放的道路往东，草地北缘的箱子里是伪金矿石。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }, { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" }]
        }
      },
      { "kind": "stairs", "pts": [[88, 55], [94, 52], [94, 46], [91, 38], [90, 32], [85, 32]], "smooth": false, "label": "门前山坡去沉默治疗药草",
        "route": { "from": "东侧岔路 B", "to": "沉默治疗药草",
          "steps": ["在东边转向北，进岩石间的凹处取药草。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }, { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" }]
        }
      },
      { "kind": "main", "pts": [[88, 55], [96, 57], [102, 60], [109, 61], [114, 61]], "smooth": false, "label": "东侧岔路入幻影之森",
        "route": { "from": "东侧岔路 B", "to": "幻影之森入口",
          "steps": ["沿主路经过右端回弯，从东边出口进入森林。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [6, 37], "to": "stonegard", "label": "往斯托冈德上街", "lp": "t", "dir": "南" },
      { "kind": "exit", "at": [114, 61], "to": "spectrewood", "label": "幻影之森", "lp": "b", "dir": "东" },
      { "kind": "save", "at": [32, 28], "label": "存档点", "lp": "t" },
      { "kind": "gate", "at": [66, 27], "label": "落石（后为木栅栏）", "lp": "b" },
      { "kind": "danger", "at": [46, 51], "label": "古老之树", "lp": "b", "note": "海茵特第2章：对拟态成树木的魔物使用唆使并打倒，开出下方新路。" },
      { "kind": "landmark", "at": [96, 57], "label": "东侧回弯", "lp": "b" },
      { "kind": "chest_red", "at": [28, 11], "tr": [0], "lp": "r" },
      { "kind": "chest_red", "at": [76, 42], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [85, 32], "tr": [2], "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" },
      { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" },
      { "label": "TrueAchievements · 海茵特第 2 章宝箱与路线", "url": "https://www.trueachievements.com/game/Octopath-Traveler/walkthrough/13" }
    ],
    "reviewNote": "落石、古老之树和后段取箱走法用章节攻略交叉核对。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [32, 28], "roads": [0, 2, 3], "note": "上路被落石堵住，下坡才通古老之树。" },
      { "label": "B", "at": [88, 55], "roads": [4, 6, 7], "note": "北侧凹处取药草，往东进入幻影之森。" }
    ]
  },
  "spectrewood": {
    "theme": "forest",
    "size": [114, 89],
    "note": "从西南入口经过首个存档点，走入交织的林间回路。西北侧有钱袋和钱箱；南面两条支路分别通火之避邪符紫箱和火之精灵石。到东北存档点后向东进入森林之主的空地。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[5, 73], [14, 71], [21, 65], [29, 62], [36, 60]], "smooth": false, "label": "森林入口到首个存档点",
        "route": { "from": "山道入口", "to": "入口内岔路 A",
          "steps": ["从西南入口沿林边向右，经过存档点到几条林路会合处。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 35], [43, 29], [49, 22], [56, 18], [62, 17]], "smooth": false, "label": "北侧HP/SP恢复的果酱",
        "route": { "from": "北侧回路岔口 B", "to": "HP/SP恢复的果酱",
          "steps": ["北侧曲路接近终点存档点时，沿石壁回绕到果酱所在的枝端。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }, { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" }]
        }
      },
      { "kind": "minor", "pts": [[42, 35], [37, 30], [34, 24], [34, 20], [35, 17]], "smooth": false, "label": "北侧回弯的 6,000 叶",
        "route": { "from": "北侧回路岔口 B", "to": "6,000 叶宝箱",
          "steps": ["取北侧向左的回弯，沿较高处的岩壁走到钱箱。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }, { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" }]
        }
      },
      { "kind": "main", "pts": [[36, 60], [40, 52], [45, 47], [45, 40], [42, 35]], "smooth": false, "label": "沿左侧回路上行",
        "route": { "from": "入口内岔路 A", "to": "北侧回路岔口 B",
          "steps": ["从存档点后沿左边回路一路向北，经过向西的短枝，抵达上方岔口。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }]
        }
      },
      { "kind": "hidden", "pts": [[83, 62], [76, 62], [72, 64], [67, 65]], "smooth": false, "label": "岩石右侧隐路进紫箱空地",
        "route": { "from": "南侧回路岔口 C", "to": "火之避邪符紫箱",
          "steps": ["由南侧回路从岩块右边的缝隙进入小空地，打开紫箱。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }, { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" }]
        }
      },
      { "kind": "minor", "pts": [[83, 62], [80, 70], [84, 76], [96, 78], [104, 77]], "smooth": false, "label": "南侧绕岩到火之精灵石（大）",
        "route": { "from": "南侧回路岔口 C", "to": "火之精灵石（大）",
          "steps": ["从紫箱所在岩群东侧沿外缘继续向下，再绕到最东边取箱。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }]
        }
      },
      { "kind": "main", "pts": [[42, 35], [49, 32], [57, 32], [67, 30], [74, 25], [79, 19], [84, 15]], "smooth": false, "label": "北侧通道去第二存档点",
        "route": { "from": "北侧回路岔口 B", "to": "Boss 前存档点",
          "steps": ["从北侧岔路沿上方通道绕两处岩群，朝东北走到存档点。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }]
        }
      },
      { "kind": "minor", "pts": [[45, 47], [40, 48], [34, 46], [28, 42], [19, 39]], "smooth": false, "label": "西北短枝的铜币皮袋",
        "route": { "from": "左侧回路中段", "to": "装有铜币的皮袋",
          "steps": ["从左侧回路折向西北，走到林边略隐蔽的箱子。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }, { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" }, { "label": "TrueAchievements · 海茵特第 2 章宝箱与路线", "url": "https://www.trueachievements.com/game/Octopath-Traveler/walkthrough/13" }]
        }
      },
      { "kind": "main", "pts": [[84, 15], [95, 14], [106, 12]], "smooth": false, "label": "东北存档点向东到森林之主",
        "route": { "from": "Boss 前存档点", "to": "森林之主",
          "steps": ["从东北存档点向东沿短路到空地，触发章节战斗。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }, { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" }]
        }
      },
      { "kind": "main", "pts": [[36, 60], [42, 65], [49, 69], [58, 72], [65, 76], [76, 76], [84, 76]], "smooth": false, "label": "南侧外缘回路",
        "route": { "from": "入口内岔路 A", "to": "南侧外缘",
          "steps": ["沿林间最南的一层绕过岩群，接右端的支路。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }]
        }
      },
      { "kind": "main", "pts": [[45, 47], [54, 45], [60, 47], [66, 46], [71, 42], [78, 43], [83, 50], [83, 62]], "smooth": false, "label": "中层横路到南侧紫箱岸",
        "route": { "from": "左侧回路中段", "to": "南侧回路岔口 C",
          "steps": ["从左路沿中间枝路向东，绕过岩柱到南侧回路的右角。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }]
        }
      },
      { "kind": "main", "pts": [[83, 50], [87, 40], [85, 31], [78, 27], [79, 19]], "smooth": false, "label": "东侧林路接回北部",
        "route": { "from": "南侧回路上口", "to": "东北存档点前",
          "steps": ["沿右侧外圈北上，绕回靠存档点的主路。"],
          "sources": [{ "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [5, 73], "to": "spectrewood_path", "label": "森林入口", "lp": "t", "dir": "西" },
      { "kind": "save", "at": [21, 65], "label": "存档点", "lp": "b" },
      { "kind": "chest_red", "at": [62, 17], "tr": [1], "lp": "r" },
      { "kind": "chest_red", "at": [35, 17], "tr": [2], "lp": "r" },
      { "kind": "landmark", "at": [83, 62], "label": "紫箱东侧岩缝", "lp": "t" },
      { "kind": "chest_purple", "at": [67, 65], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [104, 77], "tr": [4], "lp": "l" },
      { "kind": "save", "at": [84, 15], "label": "最后的存档点", "lp": "r" },
      { "kind": "chest_red", "at": [19, 39], "tr": [3], "lp": "l" },
      { "kind": "boss", "at": [106, 12], "label": "森林之主", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 幻影之森及通路的路网、两处存档点和宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0113.html" },
      { "label": "ArrPeeGeeZ · 海茵特第 2 章实走路线", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-haanits_14.html" },
      { "label": "TrueAchievements · 海茵特第 2 章宝箱与路线", "url": "https://www.trueachievements.com/game/Octopath-Traveler/walkthrough/13" }
    ],
    "reviewNote": "钱袋按英文搜箱清单记为铜币，日文图将同处宝箱标为银币；紫箱按右侧岩缝入口绘制。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [36, 60], "roads": [0, 3, 9], "note": "向北走西侧回路，向南绕到右下。" },
      { "label": "B", "at": [42, 35], "roads": [1, 2, 3, 6], "note": "两条取箱短路分开，北侧主路通第二存档点。" },
      { "label": "C", "at": [83, 62], "roads": [4, 5, 10], "note": "从岩石右边进紫箱空地，往南沿外缘到精灵石。" }
    ]
  },
  "west_everhold_pass": {
    "theme": "mountain",
    "size": [120, 78],
    "note": "从西斯托冈德山道往东，经过存档点后，北上的坡阶通艾巴霍多。由存档点附近转下层小道，经石桥旁的岩壁岔口去地下坑道；低路继续南绕至魔剑士祠堂。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[5, 18], [12, 18], [16, 20], [17, 28], [19, 34], [29, 34], [40, 37], [47, 34]], "smooth": false, "label": "西斯托冈德山道口到存档点",
        "route": { "from": "西斯托冈德山道出口", "to": "存档点岔路 B",
          "steps": ["从西口沿回弯下坡，绕过西侧岔口，再沿山壁向东到存档点。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      },
      { "kind": "minor", "pts": [[17, 28], [23, 24], [25, 21], [25, 28]], "smooth": false, "label": "西口回弯取光之精灵石（特大）",
        "route": { "from": "西侧岔路 A", "to": "光之精灵石（特大）",
          "steps": ["从进图后的回弯向右走，靠紫色旗标一侧可取箱。"],
          "caution": "旗标旁的宝箱有岩壁遮挡。",
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }, { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "bridge", "pts": [[60, 42], [68, 41], [75, 41]], "smooth": false, "label": "低路横过石桥",
        "route": { "from": "低路岔口 C", "to": "东桥头",
          "steps": ["沿石桥向东到桥头，继续沿低路可往祠堂。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      },
      { "kind": "minor", "pts": [[19, 34], [15, 39], [13, 46], [12, 49]], "smooth": false, "label": "西侧石阶下方取装有银币的皮袋",
        "route": { "from": "西侧岔路 A", "to": "装有银币的皮袋",
          "steps": ["从入口一侧西端回弯向南下到岩角边取箱。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      },
      { "kind": "main", "pts": [[47, 34], [50, 27], [56, 24], [57, 16], [63, 14], [72, 14], [82, 10], [89, 12], [88, 18]], "smooth": false, "label": "存档点往北到高路回弯",
        "route": { "from": "存档点岔路 B", "to": "北坡顶端",
          "steps": ["向北绕上石阶，沿上方岩壁向东走到顶。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      },
      { "kind": "stairs", "pts": [[84, 33], [91, 33], [99, 31], [107, 25], [111, 22], [111, 8]], "smooth": false, "label": "东侧石阶到艾巴霍多入口",
        "route": { "from": "东段山壁回弯", "to": "艾巴霍多出口",
          "steps": ["沿东侧坡阶向东北升高，最后走到北端的艾巴霍多出口。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      },
      { "kind": "minor", "pts": [[99, 31], [97, 39], [105, 39]], "smooth": false, "label": "东侧石阶下方取SP恢复的李子（大）",
        "route": { "from": "东侧坡阶旁的分岔", "to": "SP恢复的李子（大）",
          "steps": ["不要直接继续上坡，先折向下方的岩壁角落取大李子。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      },
      { "kind": "minor", "pts": [[63, 14], [64, 18], [65, 22]], "smooth": false, "label": "北坡短支路取火之精灵石（大）",
        "route": { "from": "高路北壁弯口", "to": "火之精灵石（大）",
          "steps": ["经过北坡急弯时向右下走短枝，到小平台取箱。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      },
      { "kind": "minor", "pts": [[60, 42], [57, 47], [56, 51]], "smooth": false, "label": "地下坑道口附近取BP恢复的石榴（大）",
        "route": { "from": "低路岔口 C", "to": "BP恢复的石榴（大）",
          "steps": ["向南下到低路，折向坑道口一侧，箱子在低路回弯上。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      },
      { "kind": "main", "pts": [[88, 18], [82, 21], [79, 25], [82, 28], [79, 30], [74, 29], [71, 27], [70, 30], [74, 34], [84, 33]], "smooth": false, "label": "北坡沿东侧回弯接入艾巴霍多坡阶",
        "route": { "from": "北坡顶端", "to": "东段山壁回弯",
          "steps": ["走北坡东侧的折返路，绕过山壁后接向城里的石阶。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      },
      { "kind": "hidden", "pts": [[75, 41], [75, 49], [76, 58], [81, 67], [87, 70], [90, 68], [91, 64]], "smooth": false, "label": "东桥头后的岩壁窄道至魔剑士祠堂",
        "route": { "from": "东桥头", "to": "魔剑士的祠堂入口",
          "steps": ["从桥东边顺岩壁下行，绕过最南面的回弯后向东，走到祠堂。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      },
      { "kind": "main", "pts": [[47, 34], [52, 37], [58, 39], [60, 42]], "smooth": false, "label": "存档点向南下低路",
        "route": { "from": "存档点岔路 B", "to": "低路岔口 C",
          "steps": ["从存档点向东南折下，前方分开通桥和通坑道的路线。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      },
      { "kind": "hidden", "pts": [[56, 51], [56, 55], [48, 55], [48, 51], [43, 51]], "smooth": false, "label": "低路岔口折向地下坑道",
        "route": { "from": "低路西南回弯", "to": "艾巴霍多地下坑道遗迹入口",
          "steps": ["走石桥西侧低路，经过BP恢复的石榴箱，沿岩壁继续向西绕到洞口。"],
          "sources": [{ "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [5, 18], "to": "west_stonegard_pass", "label": "往西斯托冈德山道", "lp": "r", "dir": "西" },
      { "kind": "exit", "at": [111, 8], "to": "everhold", "label": "往艾巴霍多", "lp": "l", "dir": "北" },
      { "kind": "exit", "at": [43, 51], "to": "everhold_tunnels", "label": "地下坑道遗迹", "lp": "t", "dir": "北" },
      { "kind": "exit", "at": [91, 64], "to": "shrine_runeblade", "label": "魔剑士的祠堂", "lp": "l", "dir": "北" },
      { "kind": "danger", "at": [12, 18], "label": "首次进入必遇蛇鸟+暗乌鸦", "lp": "l" },
      { "kind": "chest", "at": [25, 28], "tr": [0], "lp": "r" },
      { "kind": "chest_red", "at": [12, 49], "tr": [1], "lp": "l" },
      { "kind": "save", "at": [47, 34], "label": "存档点", "lp": "b" },
      { "kind": "chest", "at": [105, 39], "tr": [4], "lp": "b" },
      { "kind": "chest", "at": [65, 22], "tr": [3], "lp": "l" },
      { "kind": "chest", "at": [56, 51], "tr": [2], "lp": "r" },
      { "kind": "landmark", "at": [75, 41], "label": "低路石桥东端", "lp": "t" },
      { "kind": "landmark", "at": [87, 70], "label": "祠堂前的南侧回弯", "lp": "t" }
    ],
    "sources": [
      { "label": "Hrs-Game · 西艾巴霍多山道、地下坑道与祠堂入口", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0105.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对山道回绕、两处隐蔽出口和五个宝箱，台阶数量沿用走法资料。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [19, 34], "roads": [0, 3], "note": "西侧下坡可取装有银币的皮袋。" },
      { "label": "B", "at": [47, 34], "roads": [0, 4, 11], "note": "北走高路进城，东南下低路去两处隐藏地点。" },
      { "label": "C", "at": [60, 42], "roads": [2, 8, 11], "note": "过桥再南绕去祠堂；不走桥，向西南绕可进地下坑道。" }
    ]
  }
});

OT2.addDetail("highlands", {
  "everhold": {
    "theme": "town",
    "size": [116, 88],
    "note": "从南口进入街区。向西经过旅店和大道具负责人，再爬西侧路过桥去大剧场。向东可到武器防具店与道具店，向北上坡到城内民宅和酒馆。两只宝箱分别在酒馆旁存档点和东侧住宅。",
    "zones": [
      { "kind": "building", "rect": [11, 4, 19, 9], "label": "大剧场" },
      { "kind": "building", "rect": [24, 55, 15, 10], "label": "旅店" },
      { "kind": "building", "rect": [55, 10, 23, 9], "label": "酒馆" },
      { "kind": "house", "rect": [80, 29, 15, 12], "label": "东侧民宅" },
      { "kind": "building", "rect": [86, 64, 14, 10], "label": "道具店" },
      { "kind": "building", "rect": [101, 64, 12, 10], "label": "武器防具店" }
    ],
    "paths": [
      { "kind": "main", "pts": [[49, 82], [49, 76], [44, 70], [37, 69], [33, 64], [40, 61], [47, 62], [54, 59]], "smooth": false, "label": "南城门通往主街",
        "route": { "from": "西艾巴霍多山道入口", "to": "城内折路 A",
          "steps": ["由南城门沿旅店旁的折路进入艾巴霍多。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" }]
        }
      },
      { "kind": "minor", "pts": [[37, 69], [33, 67], [31, 62]], "smooth": false, "label": "旅店门口",
        "route": { "from": "南街西侧", "to": "旅店",
          "steps": ["在南口旁的西侧街找旅店，大道具负责人也在附近。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" }, { "label": "ArrPeeGeeZ · 艾巴霍多城内实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "minor", "pts": [[71, 68], [80, 70], [90, 73], [100, 72], [106, 70]], "smooth": false, "label": "南街东侧的武器防具店",
        "route": { "from": "东面店铺岔路 B", "to": "武器防具店",
          "steps": ["沿城门内的东侧街走到后面的武器防具店。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" }]
        }
      },
      { "kind": "minor", "pts": [[90, 73], [92, 70], [92, 68]], "smooth": false, "label": "南街东侧的道具店",
        "route": { "from": "店铺街", "to": "道具店",
          "steps": ["东侧商街先到道具店，顺街继续可去武器防具店。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" }]
        }
      },
      { "kind": "minor", "pts": [[54, 59], [60, 56], [68, 52], [79, 50], [85, 47], [88, 41], [85, 37]], "smooth": false, "label": "从中央街到东侧民宅与大葡萄",
        "route": { "from": "城内折路 A", "to": "HP恢复的葡萄（大）",
          "steps": ["在城中折向东上坡，走到被看守的住宅一带开箱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" }, { "label": "ArrPeeGeeZ · 艾巴霍多城内实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[68, 52], [66, 46], [66, 40], [64, 34], [64, 27]], "smooth": false, "label": "从城中沿北侧台阶登上酒馆街",
        "route": { "from": "中街东侧", "to": "酒馆街节点 C",
          "steps": ["从城中心向北上阶，到酒馆外的街面。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" }]
        }
      },
      { "kind": "minor", "pts": [[64, 27], [66, 23], [67, 19], [67, 16]], "smooth": false, "label": "酒馆门前",
        "route": { "from": "酒馆街节点 C", "to": "酒馆",
          "steps": ["找到北侧酒馆，左边还有存档点与红箱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" }]
        }
      },
      { "kind": "main", "pts": [[54, 59], [43, 55], [31, 54], [21, 54], [15, 50], [14, 42], [14, 32], [15, 22], [16, 12]], "smooth": false, "label": "沿西侧长道过桥去大剧场",
        "route": { "from": "城内折路 A", "to": "大剧场入口",
          "steps": ["由旅店外继续沿西侧坡道绕上，过剧场外的桥，团长可能在附近。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" }, { "label": "ArrPeeGeeZ · 艾巴霍多城内实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "main", "pts": [[54, 59], [60, 63], [65, 67], [71, 68]], "smooth": false, "label": "接向东侧商店街",
        "route": { "from": "城内折路 A", "to": "东面店铺岔路 B",
          "steps": ["从中央街向东南下行，往右进入商店区。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" }]
        }
      },
      { "kind": "minor", "pts": [[64, 27], [59, 24], [55, 20], [51, 18]], "smooth": false, "label": "酒馆左侧存档点旁的稀奇的石头头",
        "route": { "from": "酒馆街节点 C", "to": "稀奇的石头",
          "steps": ["在酒馆门口向左转，经存档点开红箱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" }, { "label": "ArrPeeGeeZ · 艾巴霍多城内实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[15, 22], [24, 23], [32, 20], [41, 17], [47, 16], [51, 18]], "smooth": false, "label": "剧场外路口连北面酒馆",
        "route": { "from": "西侧剧场街", "to": "酒馆外存档点",
          "steps": ["从剧场外的西北路口沿上街东行，到酒馆旁的存档点。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [49, 82], "to": "west_everhold_pass", "label": "城门", "lp": "b" },
      { "kind": "exit", "at": [16, 12], "to": "everhold_amphitheatre", "label": "大剧场入口", "lp": "t", "dir": "西北" },
      { "kind": "inn", "at": [31, 62], "label": "旅店", "lp": "t" },
      { "kind": "npc", "at": [36, 66], "label": "大道具负责人", "npc": [7], "lp": "l" },
      { "kind": "npc", "at": [74, 68], "label": "镇民（女）", "npc": [2], "lp": "b" },
      { "kind": "weapon", "at": [106, 70], "label": "武器防具店", "lp": "t" },
      { "kind": "item", "at": [92, 68], "label": "道具店", "lp": "t" },
      { "kind": "chest", "at": [85, 37], "tr": [1], "lp": "t", "note": "被看守民宅旁；看守的男子须用比试/挑战击败才能进屋拿隐藏物。" },
      { "kind": "npc", "at": [87, 40], "label": "看守民宅的男子", "lp": "r" },
      { "kind": "save", "at": [47, 16], "label": "存档点", "lp": "t" },
      { "kind": "chest_red", "at": [51, 18], "tr": [0], "lp": "b", "note": "酒馆左侧存档点旁。" },
      { "kind": "tavern", "at": [67, 16], "label": "酒馆", "lp": "r" },
      { "kind": "npc", "at": [66, 40], "label": "女演员（魔法使）", "npc": [3], "lp": "l" },
      { "kind": "npc", "at": [81, 71], "label": "热心的演员", "npc": [4], "lp": "b" },
      { "kind": "npc", "at": [14, 32], "label": "团长", "npc": [5], "lp": "l" },
      { "kind": "hidden", "at": [92, 75], "tr": [2], "label": "打听后的隐藏物", "lp": "b", "note": "若干隐藏物分散在城中。此处是索引，实际位置按人物情报。" },
      { "kind": "npc", "at": [87, 47], "label": "老人", "npc": [1], "lp": "r" },
      { "kind": "npc", "at": [57, 57], "label": "镇民（男）", "npc": [0], "lp": "t" },
      { "kind": "npc", "at": [68, 52], "label": "镇民（强度7）", "npc": [6], "lp": "r" },
      { "kind": "npc", "at": [16, 22], "label": "诺艾尔", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 艾巴霍多阶梯街道、剧场门和箱位", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0107.html" },
      { "label": "ArrPeeGeeZ · 艾巴霍多城内实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "攻略图确认上下两段街道、北侧城堡桥与商店分布，并结合实走校对两个宝箱。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [54, 59], "roads": [0, 4, 7, 8], "note": "西侧上剧场，东侧通民宅，东南接商店街。" },
      { "label": "B", "at": [71, 68], "roads": [2, 8], "note": "继续向东进道具店和武器防具店。" },
      { "label": "C", "at": [64, 27], "roads": [5, 6, 9], "note": "酒馆门外向左有存档点与稀奇的石头头。" }
    ]
  },
  "everhold_amphitheatre": {
    "theme": "castle",
    "size": [148, 99],
    "note": "剧场正门进入大厅，左门进下层。下层首次存档处分北门、左阶与沿走廊向西三路。经西端阶梯进入后段，右侧登阶后可向西找厨房，再从第二存档点东门回大厅的上层休息区。穿过休息区进入雅座；沿雅座后段西行，最终到席米恩的两连战。",
    "zones": [
      { "kind": "room", "rect": [12, 79, 62, 17], "label": "剧场大厅" },
      { "kind": "room", "rect": [9, 52, 66, 23], "label": "下层·前段" },
      { "kind": "room", "rect": [8, 16, 69, 28], "label": "下层·后段" },
      { "kind": "room", "rect": [89, 73, 46, 15], "label": "上层休息区" },
      { "kind": "room", "rect": [89, 38, 54, 29], "label": "上层雅座·前段" },
      { "kind": "room", "rect": [84, 10, 58, 24], "label": "上层雅座·后段" }
    ],
    "paths": [
      { "kind": "main", "pts": [[40, 93], [40, 87], [49, 86], [56, 86]], "smooth": false, "label": "剧场正门到大厅",
        "route": { "from": "艾巴霍多", "to": "大厅分岔 A",
          "steps": ["从城镇进大厅，在座椅附近与剧场人员交谈。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }]
        }
      },
      { "kind": "minor", "pts": [[56, 86], [63, 85], [67, 82]], "smooth": false, "label": "大厅右边柱后的李子篮",
        "route": { "from": "大厅分岔 A", "to": "SP全体恢复的李子",
          "steps": ["朝大厅右侧座椅与柱子后的角落走，打开宝箱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "main", "pts": [[64, 62], [54, 62], [45, 63], [38, 63], [31, 63], [25, 63], [18, 63]], "smooth": false, "label": "下层入口沿存档点向西",
        "route": { "from": "下层第一存档点 B", "to": "下层前段西楼梯",
          "steps": ["从存档点向左沿横廊走，第二道门和末端门各有一箱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }]
        }
      },
      { "kind": "minor", "pts": [[64, 62], [68, 58], [72, 55]], "smooth": false, "label": "进入下层北门",
        "route": { "from": "下层第一存档点 B", "to": "北侧楼梯脚下",
          "steps": ["从存档点向北穿门，进入下层后侧的小房间。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }]
        }
      },
      { "kind": "stairs", "pts": [[72, 55], [75, 50], [76, 45], [72, 43]], "smooth": false, "label": "北门后登阶进透明军刀房间",
        "route": { "from": "北侧楼梯脚下", "to": "透明军刀紫箱",
          "steps": ["进北门后登右边的楼梯，到左手房间开箱。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "stairs", "pts": [[54, 62], [53, 57], [50, 52], [49, 49]], "smooth": false, "label": "第一存档点左侧楼梯上阳台",
        "route": { "from": "下层横廊西侧", "to": "二楼阳台 C",
          "steps": ["回到下层前段，从存档点左侧楼梯登到阳台。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }]
        }
      },
      { "kind": "minor", "pts": [[49, 49], [53, 48], [60, 48]], "smooth": false, "label": "阳台右端的火之精灵石",
        "route": { "from": "二楼阳台 C", "to": "火之精灵石（特大）",
          "steps": ["上楼沿阳台向右走到底。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "minor", "pts": [[49, 49], [44, 46], [39, 46]], "smooth": false, "label": "阳台左房间的 30,000 叶",
        "route": { "from": "二楼阳台 C", "to": "30,000 叶宝箱",
          "steps": ["上楼后沿左边进小房间开箱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "minor", "pts": [[38, 63], [38, 68], [37, 72]], "smooth": false, "label": "横廊第二门的纤细舞女服装",
        "route": { "from": "下层横廊西侧", "to": "精致舞娘衣服紫箱",
          "steps": ["从第一存档点往西走，进沿路的第二道门。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "minor", "pts": [[25, 63], [25, 68], [23, 72]], "smooth": false, "label": "横廊西端房间的 20,000 叶",
        "route": { "from": "下层横廊西端", "to": "20,000 叶宝箱",
          "steps": ["西边最后一道门内有钱箱；随后回横廊继续向西登阶。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "stairs", "pts": [[18, 63], [14, 56], [13, 49], [17, 44], [18, 40]], "smooth": false, "label": "下层西阶进入后段",
        "route": { "from": "下层前段西楼梯", "to": "后段西门",
          "steps": ["走横廊最西侧的楼梯，通过大门进入后段。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }]
        }
      },
      { "kind": "main", "pts": [[18, 40], [24, 40], [30, 41], [39, 40], [46, 39], [55, 39]], "smooth": false, "label": "下层后段的左右两扇门",
        "route": { "from": "后段西门", "to": "后段右侧楼梯",
          "steps": ["沿后段横廊向东；中间左右两扇门可进入同一房间。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }]
        }
      },
      { "kind": "minor", "pts": [[24, 40], [24, 35], [30, 34]], "smooth": false, "label": "后段左门到HP/SP恢复的果酱",
        "route": { "from": "后段左门", "to": "HP/SP恢复的果酱",
          "steps": ["从左门进入共用房间，靠中间的位置有果酱箱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "minor", "pts": [[39, 40], [37, 36], [30, 34]], "smooth": false, "label": "后段右门也通果酱房",
        "route": { "from": "后段右门", "to": "HP/SP恢复的果酱",
          "steps": ["由右门转向西北，也能进入同一间果酱房。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "stairs", "pts": [[55, 39], [58, 35], [59, 31], [57, 27]], "smooth": false, "label": "后段右阶上层",
        "route": { "from": "后段右侧楼梯", "to": "下层后段上方横廊 D",
          "steps": ["由后段右端楼梯上到上面横廊，向左走底端是厨房。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }]
        }
      },
      { "kind": "main", "pts": [[57, 27], [48, 27], [39, 27], [28, 27], [20, 25], [14, 23]], "smooth": false, "label": "上方横廊向西至厨房",
        "route": { "from": "下层后段上方横廊 D", "to": "SP恢复的李子（大）",
          "steps": ["上右阶后一路向西，进最西边厨房开箱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "main", "pts": [[57, 27], [62, 25], [69, 25], [74, 27]], "smooth": false, "label": "上方横廊向东至第二存档点",
        "route": { "from": "下层后段上方横廊 D", "to": "第二存档点 E",
          "steps": ["沿上方横廊往东，到火焰避邪符房隔壁的第二个存档点。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }]
        }
      },
      { "kind": "main", "pts": [[100, 66], [107, 66], [116, 66], [128, 65], [138, 62]], "smooth": false, "label": "上层雅座前段东行横廊",
        "route": { "from": "上层雅座入口", "to": "东端房间",
          "steps": ["从雅座入口沿前段往东，经过登阶路口后可到东边小房。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }]
        }
      },
      { "kind": "hidden", "pts": [[107, 66], [106, 60], [104, 56], [108, 54]], "smooth": false, "label": "雅座第一房右墙内的魔法之杖",
        "route": { "from": "雅座前段东行横廊", "to": "魔法之杖紫箱",
          "steps": ["由靠近入口的房门进去，贴右上墙角寻找隐藏门。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "minor", "pts": [[138, 62], [141, 58], [140, 54]], "smooth": false, "label": "东端房间里的银币钱袋",
        "route": { "from": "雅座前段东端", "to": "装有银币的皮袋",
          "steps": ["绕过中段上行楼梯，沿前段走到最东边的小房间。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "stairs", "pts": [[128, 65], [126, 61], [126, 56], [128, 51], [132, 47], [132, 40], [135, 34], [135, 29]], "smooth": false, "label": "雅座中部楼梯进后段",
        "route": { "from": "雅座前段东侧", "to": "雅座后段东口 F",
          "steps": ["从前段的中间折上楼梯，经过存档点和演出转场，进入后段。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "main", "pts": [[135, 29], [126, 27], [120, 24], [110, 25], [102, 27], [96, 27], [90, 27], [86, 26]], "smooth": false, "label": "雅座后段向西到席米恩",
        "route": { "from": "雅座后段东口 F", "to": "席米恩",
          "steps": ["沿后段走廊一路向西。尽头休息区可存档，西门外是席米恩的两连战。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "minor", "pts": [[110, 25], [108, 31], [105, 37], [101, 40]], "smooth": false, "label": "后段南门下行到HP/SP/BP恢复的果酱房",
        "route": { "from": "上层后段中间岔路", "to": "HP/SP/BP恢复的果酱",
          "steps": ["由后段向南回到先前的阳台一侧，进入左侧房间拿果酱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "main", "pts": [[49, 86], [37, 85], [27, 85], [21, 82], [21, 77], [38, 77], [55, 77], [64, 73], [64, 62]], "smooth": false, "label": "从大厅左门切换到下层",
        "route": { "from": "剧场大厅", "to": "下层第一存档点 B",
          "steps": ["由大厅左门切换到下层前段入口，进门不远就是第一存档点。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }]
        }
      },
      { "kind": "minor", "pts": [[74, 27], [73, 22], [70, 20]], "smooth": false, "label": "第二存档点隔壁的火焰避邪符",
        "route": { "from": "第二存档点 E", "to": "火焰避邪符",
          "steps": ["到下层后段第二存档点，进旁边的小房间开箱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "main", "pts": [[74, 27], [79, 30], [82, 39], [82, 58], [82, 73], [88, 78], [96, 80], [105, 80]], "smooth": false, "label": "下层东门转场至上层休息区",
        "route": { "from": "第二存档点 E", "to": "上层休息区 G",
          "steps": ["经下层后段东门回到剧场上层，观看演出后可与引导员交谈。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "main", "pts": [[105, 80], [112, 80], [120, 77], [120, 72], [114, 70], [107, 69], [100, 66]], "smooth": false, "label": "休息区东门进入上层雅座",
        "route": { "from": "上层休息区 G", "to": "上层雅座入口",
          "steps": ["从休息区向东穿门，再沿入口道路进入雅座前段。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "minor", "pts": [[120, 77], [126, 75], [130, 74]], "smooth": false, "label": "休息区后进雅座前的光之精灵石",
        "route": { "from": "休息区东门外", "to": "光之精灵石（特大）",
          "steps": ["从休息区向东通往雅座时，查看存档点右边的宝箱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "minor", "pts": [[120, 24], [121, 19], [117, 16]], "smooth": false, "label": "后段东面房里的暗黑耐性石",
        "route": { "from": "雅座后段上方横廊", "to": "暗黑耐性石",
          "steps": ["从前段上楼绕入后段，第一次可进入的直对房间里有宝箱。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      },
      { "kind": "minor", "pts": [[96, 27], [95, 21], [93, 18]], "smooth": false, "label": "西侧会议室北边的BP恢复的石榴",
        "route": { "from": "席米恩前休息区", "to": "BP恢复的石榴（特大）",
          "steps": ["沿后段走到西边会议室，先在北边找箱，再到存档点。"],
          "sources": [{ "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" }, { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [40, 93], "to": "everhold", "label": "剧场正门", "lp": "b" },
      { "kind": "chest", "at": [67, 82], "tr": [0], "lp": "t" },
      { "kind": "npc", "at": [49, 86], "label": "剧场引导员", "npc": [0], "lp": "b" },
      { "kind": "npc", "at": [53, 85], "label": "剧场经理", "npc": [1], "lp": "t" },
      { "kind": "save", "at": [64, 62], "label": "下层第一存档点", "lp": "b" },
      { "kind": "chest_purple", "at": [72, 43], "tr": [1], "lp": "t" },
      { "kind": "chest", "at": [60, 48], "tr": [4], "label": "火之精灵石（特大）", "lp": "r" },
      { "kind": "chest_red", "at": [39, 46], "tr": [3], "label": "30,000叶", "lp": "t" },
      { "kind": "chest_purple", "at": [37, 72], "tr": [2], "lp": "b" },
      { "kind": "chest_red", "at": [23, 72], "tr": [3], "label": "20,000叶", "lp": "l" },
      { "kind": "chest", "at": [30, 34], "tr": [4], "label": "HP/SP恢复的果酱", "lp": "t" },
      { "kind": "chest", "at": [14, 23], "tr": [4], "label": "SP恢复的李子（大）", "lp": "t" },
      { "kind": "save", "at": [74, 27], "label": "下层第二存档点", "lp": "r" },
      { "kind": "chest_red", "at": [70, 20], "tr": [4], "label": "火焰避邪符", "lp": "t" },
      { "kind": "landmark", "at": [105, 80], "label": "上层休息区（引导员）", "lp": "b" },
      { "kind": "chest_purple", "at": [108, 54], "tr": [5], "lp": "t" },
      { "kind": "chest_red", "at": [140, 54], "tr": [6], "label": "装有银币的皮袋", "lp": "b" },
      { "kind": "save", "at": [132, 47], "label": "雅座前段存档点", "lp": "r" },
      { "kind": "chest", "at": [130, 74], "tr": [6], "label": "光之精灵石（特大）", "lp": "t" },
      { "kind": "chest_red", "at": [117, 16], "tr": [6], "label": "暗黑耐性石", "lp": "t" },
      { "kind": "chest_red", "at": [101, 40], "tr": [6], "label": "HP/SP/BP恢复的果酱", "lp": "r" },
      { "kind": "chest", "at": [93, 18], "tr": [6], "label": "BP恢复的石榴（特大）", "lp": "t" },
      { "kind": "save", "at": [90, 27], "label": "席米恩前存档点", "lp": "b" },
      { "kind": "boss", "at": [86, 26], "label": "席米恩（阳台·两连战）", "lp": "l" },
      { "kind": "save", "at": [120, 77], "label": "雅座入口前存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "Hrs-Game · 艾巴霍多 -大剧场-大厅、下层与上层平面图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0108.html" },
      { "label": "ArrPeeGeeZ · 普里姆萝洁第4章剧场实走", "url": "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-primroses_31.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "同一剧场的大厅、下层与上层分区展开；楼梯、回廊、转场门与逐箱路线根据攻略图及实走核对。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [49, 86], "roads": [0, 1, 23], "note": "右边看座椅后的箱，左门去下层。" },
      { "label": "B", "at": [64, 62], "roads": [2, 3, 23], "note": "北门去透明军刀；沿横廊左行有通阳台的楼梯和多间房。" },
      { "label": "C", "at": [49, 49], "roads": [5, 6, 7], "note": "右端精灵石、左房 30,000 叶。" },
      { "label": "D", "at": [57, 27], "roads": [14, 15, 16], "note": "往西厨房，往东第二存档点。" },
      { "label": "E", "at": [74, 27], "roads": [16, 24, 25], "note": "隔壁取火焰避邪符，东门去上层休息区。" },
      { "label": "F", "at": [135, 29], "roads": [20, 21], "note": "进入后段后向西，途经暗耐性石、果酱侧间及石榴。" },
      { "label": "G", "at": [105, 80], "roads": [25, 26], "note": "剧中演出结束后可与引导员交谈，继续向东进雅座。" }
    ]
  },
  "everhold_tunnels": {
    "theme": "dungeon",
    "size": [122, 92],
    "note": "从南边进入地下坑道。入口右拱柱藏石榴，左侧存档点后的阶梯通死亡猛击斧。中央几处火炬分别通橄榄、大李子、斗智之杖和钱箱；东侧深处为噬梦所在区域。",
    "zones": [
      { "kind": "room", "rect": [98, 15, 18, 23], "label": "噬梦空地" }
    ],
    "paths": [
      { "kind": "main", "pts": [[34, 84], [34, 73], [29, 68], [22, 66], [17, 62], [22, 57], [28, 57]], "smooth": false, "label": "南入口沿低路到存档点",
        "route": { "from": "西艾巴霍多山道入口", "to": "存档点岔路 A",
          "steps": ["下到坑道后绕过左侧岩壁，到岔路与存档点。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }]
        }
      },
      { "kind": "hidden", "pts": [[34, 73], [31, 70], [36, 68], [38, 66]], "smooth": false, "label": "入口右拱柱后的BP恢复的石榴",
        "route": { "from": "入口内拱柱", "to": "BP恢复的石榴（特大）",
          "steps": ["进门贴着最右侧拱柱找短路，箱子藏在拱柱后面。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[28, 57], [35, 54], [37, 45], [38, 37]], "smooth": false, "label": "存档点内侧两段楼梯",
        "route": { "from": "存档点岔路 A", "to": "第四火炬一侧",
          "steps": ["从存档点走里侧阶梯，再上一段至高处。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }]
        }
      },
      { "kind": "main", "pts": [[28, 57], [39, 58], [49, 58], [49, 54], [49, 40], [49, 27], [49, 20], [54, 20]], "smooth": false, "label": "存档点沿高架折返到中部",
        "route": { "from": "存档点岔路 A", "to": "中部回廊 B",
          "steps": ["走存档点另一侧横道，沿长折返回到中央通道。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }]
        }
      },
      { "kind": "hidden", "pts": [[38, 37], [35, 32], [28, 34], [20, 34]], "smooth": false, "label": "第四火炬左侧隐门",
        "route": { "from": "第四火炬一侧", "to": "死亡猛击斧",
          "steps": ["留意楼梯左墙的暗门，进门沿坡到左上侧房间，取红箱。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[38, 37], [38, 29]], "smooth": false, "label": "上层短梯旁的SP恢复的李子",
        "route": { "from": "第四火炬一侧", "to": "SP恢复的李子（大）",
          "steps": ["沿火炬一侧再上小段楼梯，取拐角旁的大李子。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }]
        }
      },
      { "kind": "stairs", "pts": [[54, 20], [54, 40], [54, 54], [63, 54]], "smooth": false, "label": "中央回廊下阶",
        "route": { "from": "中部回廊 B", "to": "第五火炬附近",
          "steps": ["顺折返的长通道下到中部，见到第五火炬。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }]
        }
      },
      { "kind": "minor", "pts": [[63, 54], [66, 60], [60, 64], [64, 66], [60, 71], [53, 73]], "smooth": false, "label": "第五火炬左侧的复活的橄榄",
        "route": { "from": "第五火炬附近", "to": "复活的橄榄（大）",
          "steps": ["从第五火炬走两段下行阶梯，再左拐沿低路到箱子。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[63, 54], [72, 54], [77, 52]], "smooth": false, "label": "第五火炬向东到六号火炬",
        "route": { "from": "第五火炬附近", "to": "第六火炬岔路 C",
          "steps": ["沿中段横路向东，走到有拱门和上下路分开的火炬处。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }]
        }
      },
      { "kind": "stairs", "pts": [[77, 52], [77, 39], [72, 39], [70, 43]], "smooth": false, "label": "第六火炬后的拱门阶梯",
        "route": { "from": "第六火炬岔路 C", "to": "斗智之杖暗门外",
          "steps": ["从第六火炬走拱门后的上行台阶，到左侧暗门前。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "hidden", "pts": [[70, 43], [66, 42], [64, 39], [61, 37]], "smooth": false, "label": "右廊左墙内的斗智之杖",
        "route": { "from": "斗智之杖暗门外", "to": "斗智之杖紫箱",
          "steps": ["沿左墙进暗门，箱子紧靠其内侧。"],
          "caution": "需要盗贼开锁。",
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[77, 52], [77, 59], [83, 61], [91, 62], [99, 63], [103, 65]], "smooth": false, "label": "第六火炬向南下两段楼梯",
        "route": { "from": "第六火炬岔路 C", "to": "南侧回廊岔口",
          "steps": ["从火炬沿下层楼梯前进，两段阶梯后到南侧低处。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "minor", "pts": [[103, 65], [105, 70], [103, 75], [93, 75]], "smooth": false, "label": "南侧回廊里的 35,000 叶",
        "route": { "from": "南侧回廊岔口", "to": "35,000 叶宝箱",
          "steps": ["在最后一段楼梯下方转左，走横向短支取钱。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "main", "pts": [[77, 52], [87, 51], [89, 39], [99, 39], [104, 36]], "smooth": false, "label": "第六火炬往噬梦空地",
        "route": { "from": "第六火炬岔路 C", "to": "噬梦",
          "steps": ["沿右侧通道先向东再上阶，进入噬梦所在的空地。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }]
        }
      },
      { "kind": "minor", "pts": [[104, 36], [104, 23], [110, 21]], "smooth": false, "label": "噬梦空地右侧的暗黑耐性石",
        "route": { "from": "噬梦", "to": "暗黑耐性石",
          "steps": ["在噬梦空地沿右侧走到里面，红箱在右上端。"],
          "caution": "首次探索须经过 Boss 所在区域。",
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      },
      { "kind": "stairs", "pts": [[104, 36], [111, 39], [114, 42], [114, 56], [114, 68]], "smooth": false, "label": "经过噬梦空地后下楼",
        "route": { "from": "噬梦", "to": "HP全体恢复的葡萄",
          "steps": ["穿过东侧 Boss 空地，沿边上的楼梯一直往下开红箱。"],
          "sources": [{ "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" }, { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [34, 84], "to": "west_everhold_pass", "label": "入口", "lp": "l", "dir": "南" },
      { "kind": "chest", "at": [38, 66], "tr": [4], "label": "BP恢复的石榴（特大）", "lp": "l" },
      { "kind": "save", "at": [22, 57], "label": "第1存档点", "lp": "b" },
      { "kind": "chest", "at": [38, 29], "tr": [4], "label": "SP恢复的李子（大）", "lp": "l" },
      { "kind": "landmark", "at": [38, 37], "label": "第4火炬", "lp": "b" },
      { "kind": "chest_red", "at": [20, 34], "tr": [1], "lp": "b" },
      { "kind": "landmark", "at": [63, 54], "label": "第5火炬", "lp": "l" },
      { "kind": "chest", "at": [53, 73], "tr": [4], "label": "复活的橄榄（大）", "lp": "l" },
      { "kind": "landmark", "at": [77, 52], "label": "第6火炬", "lp": "r" },
      { "kind": "chest_purple", "at": [61, 37], "tr": [0], "lp": "l" },
      { "kind": "chest_red", "at": [93, 75], "tr": [2], "lp": "l" },
      { "kind": "boss", "at": [104, 36], "label": "噬梦", "lp": "t" },
      { "kind": "chest_red", "at": [114, 68], "tr": [4], "label": "HP全体恢复的葡萄", "lp": "b" },
      { "kind": "chest_red", "at": [110, 21], "tr": [3], "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 地下坑道、火炬和噬梦的地图", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0115.html" },
      { "label": "SteamAH · 一代宝箱位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图对照阶梯前后和各箱，隐路入口结合逐箱攻略核对。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [28, 57], "roads": [0, 2, 3], "note": "两条阶梯通上层，先可回入口右柱找石榴。" },
      { "label": "B", "at": [54, 20], "roads": [3, 6], "note": "沿长廊下到第五火炬。" },
      { "label": "C", "at": [77, 52], "roads": [8, 9, 11, 13], "note": "上行找杖，南下找钱，东边去噬梦。" }
    ]
  },
  "shrine_runeblade": {
    "theme": "shrine",
    "size": [108, 70],
    "note": "从西南的西艾巴霍多山道入口上坡，第一个岔路往内取两组回复道具。往东沿曲路到台阶分岔，右侧两条短路分别通 50,000 叶和HP/SP/BP恢复的果酱；北端长阶上是巴罗格与祭坛。",
    "zones": [],
    "paths": [
      { "kind": "main", "pts": [[8, 63], [9, 56], [15, 49], [23, 45], [30, 47]], "smooth": false, "label": "西艾巴霍多山道入口到火炬分岔",
        "route": { "from": "西艾巴霍多山道入口", "to": "坡上岔路 A",
          "steps": ["从西南口向北爬坡，经过入口附近的存档点，到坡顶的分岔。"],
          "sources": [{ "label": "Hrs-Game · 魔剑士的祠堂道路、巴罗格与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0106.html" }]
        }
      },
      { "kind": "main", "pts": [[30, 47], [38, 52], [47, 53], [51, 50], [56, 48], [62, 51], [71, 48], [77, 43]], "smooth": false, "label": "坡顶向东绕到长阶下",
        "route": { "from": "坡上岔路 A", "to": "长阶前岔路 B",
          "steps": ["沿曲道往东，先向南绕一次，再向北到长阶脚。"],
          "sources": [{ "label": "Hrs-Game · 魔剑士的祠堂道路、巴罗格与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0106.html" }]
        }
      },
      { "kind": "minor", "pts": [[47, 53], [51, 46], [50, 40]], "smooth": false, "label": "中段内弯取SP全体恢复的李子",
        "route": { "from": "坡上岔路东侧", "to": "SP全体恢复的李子",
          "steps": ["经上方回弯后沿石壁向北，箱子在短枝尽头。"],
          "sources": [{ "label": "Hrs-Game · 魔剑士的祠堂道路、巴罗格与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0106.html" }]
        }
      },
      { "kind": "stairs", "pts": [[77, 43], [77, 30], [77, 20], [77, 7]], "smooth": false, "label": "北端长阶上至巴罗格",
        "route": { "from": "长阶前岔路 B", "to": "魔剑士巴罗格与祭坛",
          "steps": ["取长阶直向北上，与魔剑士巴罗格交战，胜利后取得符文大师。"],
          "sources": [{ "label": "Hrs-Game · 魔剑士的祠堂道路、巴罗格与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0106.html" }]
        }
      },
      { "kind": "minor", "pts": [[87, 43], [91, 38], [94, 43], [94, 53], [99, 58]], "smooth": false, "label": "右下弯道取HP/SP/BP恢复的果酱",
        "route": { "from": "右侧回头弯 C", "to": "HP/SP/BP恢复的果酱",
          "steps": ["由长阶前分岔朝右走，从右侧折向南，到最东南的小凹处。"],
          "sources": [{ "label": "Hrs-Game · 魔剑士的祠堂道路、巴罗格与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0106.html" }]
        }
      },
      { "kind": "minor", "pts": [[30, 47], [33, 52], [38, 55], [39, 59]], "smooth": false, "label": "坡上内侧取HP全体恢复的葡萄",
        "route": { "from": "坡上岔路 A", "to": "HP全体恢复的葡萄",
          "steps": ["在坡顶取向下的短路，走到岩壁内侧的箱子。"],
          "sources": [{ "label": "Hrs-Game · 魔剑士的祠堂道路、巴罗格与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0106.html" }]
        }
      },
      { "kind": "minor", "pts": [[87, 43], [86, 33], [91, 28], [92, 21]], "smooth": false, "label": "东侧石壁上方取 50,000 叶",
        "route": { "from": "右侧回头弯 C", "to": "50,000 叶宝箱",
          "steps": ["从长阶脚走东侧窄道，往北贴着东侧石壁到钱箱。"],
          "sources": [{ "label": "Hrs-Game · 魔剑士的祠堂道路、巴罗格与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0106.html" }]
        }
      },
      { "kind": "main", "pts": [[77, 43], [83, 45], [87, 43]], "smooth": false, "label": "长阶前往右侧回头弯",
        "route": { "from": "长阶前岔路 B", "to": "右侧回头弯 C",
          "steps": ["走长阶右手边的短道，到两个宝箱的分岔。"],
          "sources": [{ "label": "Hrs-Game · 魔剑士的祠堂道路、巴罗格与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0106.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [8, 63], "to": "west_everhold_pass", "label": "入口", "lp": "r", "dir": "南" },
      { "kind": "save", "at": [15, 49], "label": "入口附近的存档点", "lp": "r" },
      { "kind": "landmark", "at": [77, 43], "label": "长阶阶脚", "lp": "b" },
      { "kind": "chest_red", "at": [50, 40], "tr": [0], "lp": "l" },
      { "kind": "chest_red", "at": [39, 59], "tr": [1], "lp": "b" },
      { "kind": "chest_red", "at": [92, 21], "tr": [2], "lp": "l" },
      { "kind": "chest_red", "at": [99, 58], "tr": [3], "lp": "l", "note": "本地数据记为4个红箱，攻略站只列出3个位置，此箱位置为示意。" },
      { "kind": "boss", "at": [77, 7], "label": "魔剑士巴罗格", "lp": "l" },
      { "kind": "shrine", "at": [77, 3], "label": "祭坛（符文大师）", "lp": "b" },
      { "kind": "save", "at": [77, 24], "label": "Boss 前存档点", "lp": "l" }
    ],
    "sources": [
      { "label": "Hrs-Game · 魔剑士的祠堂道路、巴罗格与宝箱", "url": "https://main-hrs-game.ssl-lolipop.jp/octopathtraveler/map-0106.html" },
      { "label": "SteamAH · 一代宝箱清单和位置", "url": "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" }
    ],
    "reviewNote": "按攻略图核对四箱和 Boss 位置，按图划分连接路与台阶。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [30, 47], "roads": [0, 1, 5], "note": "可走下方取HP全体恢复的葡萄，或向东继续。" },
      { "label": "B", "at": [77, 43], "roads": [1, 3, 7], "note": "向北直上去 Boss，向右取钱箱或果酱。" },
      { "label": "C", "at": [87, 43], "roads": [4, 6, 7], "note": "北取 50,000 叶，南取HP/SP/BP恢复的果酱。" }
    ]
  },
  "ruins_of_hornburg": {
    "theme": "ruins",
    "size": [105, 76],
    "note": "接下「旅途的最后」后从世界地图快速旅行到荷鲁布尔古战场遗迹。沿遗迹主路到城墙与门前平台，剧情中的克里斯和莉布拉克位于门前。确认队伍和装备后，再跨入终结之门。",
    "zones": [
      { "kind": "room", "rect": [58, 9, 39, 15], "label": "终结之门外侧" },
      { "kind": "field", "rect": [5, 52, 47, 20], "label": "古战场" },
      { "kind": "wall", "rect": [49, 26, 16, 4], "label": "城墙残垣" },
      { "kind": "rock", "rect": [76, 35, 14, 9], "label": "崖顶" }
    ],
    "paths": [
      { "kind": "main", "pts": [[8, 67], [19, 66], [29, 62], [35, 57]], "smooth": false, "label": "快速旅行抵达点到古战场",
        "route": { "from": "快速旅行抵达点", "to": "古战场",
          "steps": ["传送抵达后沿可走的主路穿过战场遗迹。"],
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }, { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }]
        }
      },
      { "kind": "main", "pts": [[46, 50], [52, 45], [58, 40], [63, 33]], "smooth": false, "label": "战场后继续至残城门",
        "route": { "from": "战场上方主路", "to": "残城门",
          "steps": ["从战场继续朝城墙方向前进，沿主路通过遗迹。"],
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }]
        }
      },
      { "kind": "stairs", "pts": [[63, 33], [67, 28], [71, 25], [77, 24]], "smooth": false, "label": "沿主路上到门前平台",
        "route": { "from": "残城门", "to": "门前岔路 A",
          "steps": ["沿坡来到遗迹深处，门前有进一步的剧情。"],
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }]
        }
      },
      { "kind": "main", "pts": [[85, 19], [89, 15], [94, 14]], "smooth": false, "label": "门外剧情位置至终结之门",
        "route": { "from": "门前剧情位置", "to": "终结之门",
          "steps": ["从门前剧情位置继续沿主路进入。"],
          "caution": "进入后在击败最终敌人前无法离开，内部没有存档点。",
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }, { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }]
        }
      },
      { "kind": "main", "pts": [[35, 57], [40, 55], [46, 50]], "smooth": false, "label": "越过战场断壁并继续前行",
        "route": { "from": "古战场", "to": "战场上方主路",
          "steps": ["沿主道经过残垣后继续靠城墙一侧走。"],
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }]
        }
      },
      { "kind": "minor", "pts": [[77, 24], [73, 22], [66, 22]], "smooth": false, "label": "门前崖顶一带",
        "route": { "from": "门前岔路 A", "to": "崖顶远眺处",
          "steps": ["从门前平台一侧可看到尖塔，走主路则前往正门；平台地形示意。"],
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }]
        }
      },
      { "kind": "main", "pts": [[77, 24], [79, 22], [82, 21], [85, 19]], "smooth": false, "label": "沿外侧平台前往门前剧情点",
        "route": { "from": "门前岔路 A", "to": "门前剧情位置",
          "steps": ["沿平台接近门口，在克里斯和莉布拉克附近触发剧情。"],
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }, { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "landmark", "at": [8, 67], "label": "快速旅行抵达点", "lp": "r" },
      { "kind": "landmark", "at": [35, 57], "label": "古战场", "lp": "b" },
      { "kind": "landmark", "at": [46, 50], "label": "号角堡残骸", "lp": "l" },
      { "kind": "gate", "at": [63, 33], "label": "遗迹城门", "lp": "r" },
      { "kind": "landmark", "at": [52, 45], "label": "城墙残垣", "lp": "l" },
      { "kind": "landmark", "at": [66, 22], "label": "崖顶远眺处", "lp": "l" },
      { "kind": "npc", "at": [82, 21], "label": "克里斯与莉布拉克（剧情）", "lp": "b" },
      { "kind": "exit", "at": [94, 14], "to": "gate_of_finis", "label": "终结之门", "lp": "l" }
    ],
    "sources": [
      { "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" },
      { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }
    ],
    "reviewNote": "快速旅行、战场主路和门外剧情由实走确认；地势和残垣位置为相对示意，门外设施与崖顶支路待核对。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [77, 24], "roads": [2, 5, 6], "note": "经门前剧情位置后继续到终结之门。" }
    ]
  },
  "gate_of_finis": {
    "theme": "dungeon",
    "size": [125, 88],
    "note": "进门后先到双旗雕像。青焰共八簇：上排从左至右为马提亚斯、伊冯、毒牙虎、维尔纳，下排为席米恩、米格尔、达留斯、龙，可自行选择挑战顺序。击败八个暗影后，中央阶梯上方的门打开。里面可再次换队，再上阶触发最终两阶段战。",
    "zones": [
      { "kind": "room", "rect": [7, 56, 111, 13], "label": "下排魂火" },
      { "kind": "room", "rect": [7, 32, 111, 14], "label": "上排魂火" },
      { "kind": "room", "rect": [40, 5, 47, 12], "label": "旅途尽头" }
    ],
    "paths": [
      { "kind": "main", "pts": [[62, 82], [62, 76], [62, 69], [62, 62]], "smooth": false, "label": "从入口到双旗雕像",
        "route": { "from": "终结之门入口", "to": "入口双旗雕像 A",
          "steps": ["穿门后沿中央短路向前，到可换队和整理装备的双旗雕像。"],
          "caution": "区域内无存档点。",
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }, { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }]
        }
      },
      { "kind": "main", "pts": [[62, 62], [50, 62], [39, 62], [30, 62], [17, 62]], "smooth": false, "label": "下排左侧两处魂火",
        "route": { "from": "入口双旗雕像 A", "to": "席米恩与米格尔的魂火",
          "steps": ["雕像旁向左沿下排走，靠中的是米格尔，左端是席米恩。"],
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }, { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[62, 62], [62, 55], [62, 47], [62, 41]], "smooth": false, "label": "沿中央台阶上至上排",
        "route": { "from": "入口双旗雕像 A", "to": "上排中央 B",
          "steps": ["从雕像前沿中央台阶上行，到上方两侧的魂火平台。"],
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }, { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }]
        }
      },
      { "kind": "main", "pts": [[62, 62], [76, 62], [89, 62], [96, 62], [109, 62]], "smooth": false, "label": "下排右侧两处魂火",
        "route": { "from": "入口双旗雕像 A", "to": "达留斯与龙的魂火",
          "steps": ["雕像旁向右沿下排走，靠中的是达留斯，右端是龙。"],
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }, { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }]
        }
      },
      { "kind": "main", "pts": [[17, 41], [31, 41], [43, 41], [62, 41], [79, 41], [94, 41], [109, 41]], "smooth": false, "label": "上排魂火一览",
        "route": { "from": "上排左端魂火", "to": "上排右端魂火",
          "steps": ["上排由左至右是马提亚斯、伊冯、毒牙虎、维尔纳。"],
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }, { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[62, 41], [62, 34], [62, 28], [62, 21]], "smooth": false, "label": "全胜后开启中央门",
        "route": { "from": "上排中央 B", "to": "门内双旗雕像",
          "steps": ["击败八个暗影后靠近中央阶梯，门开启后进入，可再次换队。"],
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }, { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }]
        }
      },
      { "kind": "stairs", "pts": [[62, 21], [62, 18], [62, 14], [62, 11]], "smooth": false, "label": "最终阶梯与两阶段战",
        "route": { "from": "门内双旗雕像", "to": "加尔戴拉战场",
          "steps": ["登上最后的台阶后编成两队，依次迎战眼球和黑呪帝加尔戴拉。"],
          "caution": "两阶段属于同一场连续战斗。",
          "sources": [{ "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" }, { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [62, 82], "to": "ruins_of_hornburg", "label": "门口", "lp": "r", "note": "进入后不能从原路离开。" },
      { "kind": "boss", "at": [17, 41], "label": "①马提亚斯？（欧菲莉亚）", "lp": "t" },
      { "kind": "boss", "at": [43, 41], "label": "②伊冯？（赛拉斯）", "lp": "t" },
      { "kind": "boss", "at": [79, 41], "label": "③毒牙虎？（特蕾莎）", "lp": "t" },
      { "kind": "boss", "at": [109, 41], "label": "④维尔纳？（欧尔贝克）", "lp": "t" },
      { "kind": "landmark", "at": [62, 62], "label": "入口双旗雕像（换队）", "lp": "b" },
      { "kind": "boss", "at": [17, 62], "label": "⑤席米恩？（普里姆萝洁）", "lp": "b" },
      { "kind": "boss", "at": [39, 62], "label": "⑥米格尔？（亚芬）", "lp": "b" },
      { "kind": "boss", "at": [89, 62], "label": "⑦达留斯？（泰里翁）", "lp": "b" },
      { "kind": "boss", "at": [109, 62], "label": "⑧龙？（海茵特）", "lp": "b" },
      { "kind": "boss", "at": [60, 12], "label": "眼球", "lp": "l", "note": "同一场连战的第1阶段。" },
      { "kind": "boss", "at": [64, 12], "label": "黑呪帝加尔戴拉", "lp": "r", "note": "同一场连战的第2阶段。" },
      { "kind": "gate", "at": [62, 32], "label": "全胜后开启的内门", "lp": "r" },
      { "kind": "landmark", "at": [62, 21], "label": "门内双旗雕像（换队）", "lp": "l" }
    ],
    "sources": [
      { "label": "ArrPeeGeeZ · 旅途的最后、号角堡及终结之门实走", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_17.html" },
      { "label": "ArrPeeGeeZ · 高原地区支线与号角堡解锁", "url": "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" }
    ],
    "reviewNote": "两排魂火、门前后雕像及中央楼梯根据实走资料核对，横廊与图点距离为示意。道路和图点坐标为相对示意。",
    "junctions": [
      { "label": "A", "at": [62, 62], "roads": [0, 1, 2, 3], "note": "入口雕像可换队；下排分布在左右两侧，上排走中央台阶。" },
      { "label": "B", "at": [62, 41], "roads": [2, 4, 5], "note": "上排四处魂火分布在左右，两排全胜后中央内门开启。" }
    ]
  }
});
