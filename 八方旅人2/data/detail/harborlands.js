OT2.addDetail("harborlands", {
  "canalbrine": {
    "theme": "port",
    "size": [100, 70],
    "note": "被水道切分的港町：西口通西卡纳尔布莱恩海道，主街经中央桥向东南到渡船码头；南口通往水源之路。西北道具店旁下水。水道向北通武器防具店和灯塔，向南接西侧独立小屋与主街南侧水网；水网还可从东岸的码头和南口西面的码头进出；东北教堂的东侧出口通往圣堂机关之船。",
    "zones": [
      { "kind": "water", "poly": [[0, 0], [100, 0], [100, 9], [0, 9]] },
      { "kind": "water", "poly": [[13, 9], [19, 9], [19, 64], [13, 64]] },
      { "kind": "water", "poly": [[46, 9], [52, 9], [52, 70], [46, 70]] },
      { "kind": "water", "poly": [[88, 9], [100, 9], [100, 70], [80, 70], [84, 58], [88, 40]] },
      { "kind": "rock", "rect": [60, 0, 14, 8], "label": "灯塔" },
      { "kind": "building", "rect": [20, 13, 10, 8], "label": "道具店" },
      { "kind": "building", "rect": [54, 11, 10, 7], "label": "武器防具店" },
      { "kind": "building", "rect": [70, 13, 14, 10], "label": "教堂" },
      { "kind": "building", "rect": [56, 25, 12, 8], "label": "酒馆" },
      { "kind": "plaza", "rect": [54, 34, 7, 4], "label": "户外桌" },
      { "kind": "building", "rect": [32, 26, 10, 8], "label": "旅店" },
      { "kind": "house", "rect": [1, 52, 9, 7], "label": "独立小屋" },
      { "kind": "house", "rect": [22, 46, 8, 6] },
      { "kind": "house", "rect": [28, 55, 8, 6], "label": "卧床镇民家" },
      { "kind": "house", "rect": [56, 47, 10, 7] },
      { "kind": "house", "rect": [66, 55, 8, 6] },
      { "kind": "plaza", "circle": [36, 40, 4] },
      { "kind": "deck", "rect": [80, 50, 8, 8], "label": "东南码头" },
      {"kind": "water", "poly": [[16, 43], [25, 43], [37, 43], [46, 41], [54, 41], [58, 44], [54, 48], [46, 48], [38, 49], [25, 50], [16, 49]], "label": "镇内水网", "labelAt": [26, 50]},
      {"kind": "water", "poly": [[14, 57], [20, 57], [22, 60], [26, 60], [26, 64], [20, 66], [17, 64], [13, 63]]}
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 40], [12, 40]], "smooth": false },
      { "kind": "bridge", "pts": [[12, 40], [20, 40]] },
      { "kind": "main", "pts": [[20, 40], [30, 40], [36, 40], [46, 40]], "smooth": false },
      { "kind": "bridge", "pts": [[46, 40], [52, 40]], "label": "中央桥" },
      { "kind": "main", "pts": [[52, 40], [57, 40], [64, 40], [76, 46], [84, 54]] },
      { "kind": "main", "pts": [[36, 40], [37, 46], [38, 52], [39.375, 63], [40, 68]], "label": "南口大道" },
      { "kind": "minor", "pts": [[30, 40], [26, 30], [25, 21]], "label": "往道具店" },
      { "kind": "minor", "pts": [[26, 30], [19, 28]], "label": "道具店旁码头" },
      {
        "kind": "boat",
        "pts": [[19, 28], [16, 20], [17, 6], [34, 4], [52, 5], [62, 6]],
        "label": "独木舟北线（灯塔）",
        "route": {
          "from": "道具店旁码头",
          "to": "卡纳尔布莱恩北侧灯塔",
          "steps": [
            "从道具店旁码头乘独木舟进入西侧水道",
            "沿水道一直向北，再向东绕过北侧水面",
            "在灯塔南侧靠岸，与灯塔守交谈"
          ],
          "mode": "乘独木舟",
          "sources": [
            { "label": "ArrPeeGeeZ · 卡纳尔布莱恩", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_86.html" }
          ]
        }
      },
      { "kind": "boat", "pts": [[52, 5], [57, 11], [57, 12]], "label": "划到武器店门口" },
      { "kind": "stairs", "pts": [[62, 6], [64, 6], [66, 5]], "label": "从灯塔码头上阶到塔门", "smooth": false },
      { "kind": "boat", "pts": [[19, 28], [16, 40], [16, 46], [16, 56], [16, 60], [13, 60]], "label": "独木舟南线到独立小屋", "route": {"from": "道具店旁码头", "to": "西侧独立小屋外的宝箱", "steps": ["乘独木舟沿西侧水渠到独立小屋的木码头。", "上岸后在小屋外绕到墙边开箱。"], "sources": [{"label": "水子哥 · 西侧独立小屋的木码头 48:54–49:06", "url": "https://www.bilibili.com/video/BV1Ve41117AZ/?t=2934"}, {"label": "游民星空 · 独立小屋宝箱实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_28.shtml"}], "mode": "乘独木舟"} },
      { "kind": "minor", "pts": [[13, 60], [7, 63]] },
      { "kind": "minor", "pts": [[36, 40], [37, 34]] },
      { "kind": "minor", "pts": [[42, 40], [44, 32]], "label": "旅店东侧" },
      { "kind": "minor", "pts": [[64, 40], [62, 33]] },
      { "kind": "minor", "pts": [[62, 33], [57, 36]], "label": "酒馆西侧户外座位", "smooth": false },
      { "kind": "minor", "pts": [[64, 40], [70, 32], [66, 22]], "label": "酒馆北侧" },
      { "kind": "minor", "pts": [[70, 32], [76, 23]] },
      { "kind": "minor", "pts": [[76, 23], [77, 18], [84, 18], [98, 18]], "label": "教堂内→东侧出口" },
      { "kind": "minor", "pts": [[84, 18], [84, 14]], "label": "右侧小办公室" },
      { "kind": "boat", "pts": [[84, 54], [96, 62]], "label": "渡船航线" },
      {"kind": "boat", "pts": [[16, 46], [26, 46], [37, 46], [48, 44], [55, 44]], "label": "镇内水路从西渠到东岸", "smooth": false, "route": {"from": "西侧水渠", "to": "中央桥东南岸", "steps": ["沿西侧水渠向南，在南段转入镇内水道，经过主街下方到东岸的码头。"], "sources": [{"label": "桀呐 · 卡纳尔布莱恩港镇", "url": "https://www.bilibili.com/opus/788598902476505095"}], "mode": "乘独木舟"}},
      {"kind": "minor", "pts": [[55, 44], [56, 43], [57, 40]], "label": "东岸码头接主街", "smooth": false},
      {"kind": "boat", "pts": [[16, 60], [20, 60], [20, 63], [25, 63]], "label": "水渠下游去南口西岸", "smooth": false},
      {"kind": "minor", "pts": [[25, 63], [31, 63], [39.375, 63]], "label": "从南口街道下到西侧水边", "smooth": false},
      {"kind": "ladder", "pts": [[66, 5], [69, 5], [70, 3]], "label": "进塔爬梯到顶层红金箱", "smooth": false, "route": {"from": "灯塔入口", "to": "塔顶砍柴大斧", "steps": ["在塔门口使灯塔守昏倒。", "进塔爬右侧梯子，到圆顶下的走廊开红金箱。"], "sources": [{"label": "水子哥 · 灯塔靠岸、进塔与开箱 49:32–50:07", "url": "https://www.bilibili.com/video/BV1Ve41117AZ/?t=2972"}]}}
    ],
    "pois": [
      { "kind": "exit", "at": [2, 40], "to": "western_canalbrine_coast", "label": "西口", "lp": "t" },
      { "kind": "exit", "at": [40, 68], "to": "path_to_water_source", "label": "南口（往水源之路）", "lp": "r" },
      { "kind": "exit", "at": [98, 18], "to": "sacred_guard_ship", "label": "圣堂机关之船", "lp": "b", "note": "泰米诺斯第2章：从教堂东侧出口登船。" },
      { "kind": "ship", "at": [96, 62], "to": "sundering_sea/anchorage_canalbrine", "label": "渡船（往兽人海滩）", "lp": "l", "note": "前往托托哈哈岛兽人海滩停泊所的渡船；买船后自有船也停在这里。" },
      { "kind": "landmark", "at": [84, 54], "label": "东南码头", "lp": "l" },
      { "kind": "npc", "at": [77, 50], "label": "贸易商/可疑的小贩", "npc": [5, 6], "lp": "l" },
      { "kind": "item", "at": [25, 21], "label": "道具店", "npc": [1], "lp": "t" },
      { "kind": "landmark", "at": [19, 28], "label": "码头", "lp": "r" },
      { "kind": "hidden", "at": [14, 18], "label": "隐藏安眠草", "note": "道具店女性的情报：店外划船可拿到。", "lp": "l" },
      { "kind": "weapon", "at": [57, 12], "label": "武器防具店（需划船）", "lp": "r" },
      { "kind": "npc", "at": [66, 5], "label": "灯塔守", "npc": [11], "lp": "b", "note": "在码头上方的灯塔门口。要开塔顶箱，先让灯塔守昏倒。" },
      { "kind": "chest_red", "at": [70, 3], "tr": [2], "lp": "r", "note": "让灯塔守昏倒后进塔，爬右侧梯子到顶层走廊。" },
      { "kind": "chest", "at": [7, 63], "tr": [0], "lp": "r" },
      { "kind": "inn", "at": [37, 33], "label": "旅店", "npc": [0], "lp": "l" },
      { "kind": "hidden", "at": [44, 31], "label": "隐藏钢斧（木桶上）", "lp": "r" },
      { "kind": "save", "at": [36, 40], "label": "存档点", "lp": "b" },
      { "kind": "npc", "at": [29, 43], "label": "塞斯克", "npc": [3], "lp": "l" },
      { "kind": "npc", "at": [42, 43], "label": "年轻旅人/作家(夜)", "npc": [2, 12], "lp": "b" },
      { "kind": "npc", "at": [54, 39], "label": "老人与商人", "npc": [4], "lp": "t", "note": "白天在中央桥东端的街面。" },
      { "kind": "tavern", "at": [62, 33], "label": "酒馆", "npc": [7, 8, 13, 14, 15], "lp": "t" },
      { "kind": "npc", "at": [57, 36], "label": "等待的青年（昼夜不同）", "npc": [16, 17], "lp": "l", "note": "酒馆西侧户外桌旁，座位为相对位置示意。带走一位青年后切换昼夜，与另一位对话；任务完成后两人移到酒馆前。" },
      { "kind": "hidden", "at": [66, 22], "label": "隐藏薄暮之花（马车）", "lp": "l" },
      { "kind": "church", "at": [76, 23], "label": "教堂", "lp": "b" },
      { "kind": "npc", "at": [75, 16], "label": "主祭神官/少年之父", "npc": [10, 9], "lp": "l" },
      { "kind": "chest", "at": [84, 14], "tr": [1], "lp": "r", "note": "泰米诺斯第2章开始后才能进入教堂。" },
      { "kind": "npc", "at": [64, 31], "label": "小提琴手（酒馆入口附近）", "lp": "l", "note": "支线「商机的气息：温特布鲁姆篇」所需乐手；相对位置示意。" },
      {"kind": "ship", "at": [55, 44], "label": "中央桥东南岸码头", "lp": "b"},
      {"kind": "ship", "at": [25, 63], "label": "南口西岸码头", "lp": "b"},
      {"kind": "ship", "at": [62, 6], "label": "灯塔木码头", "lp": "l"}
    ],
    "sources": [
      { "label": "水子哥 · 镇内码头、教堂与灯塔顶开箱 48:54–50:07", "url": "https://www.bilibili.com/video/BV1Ve41117AZ/?t=2934" },
      { "label": "游民星空 · 卡纳尔布来因宝箱与隐藏物实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_28.shtml" },
      { "label": "等待青年 · Game8 地图与昼夜NPC表", "url": "https://game8.jp/octopathtraveler2/515151" },
      { "label": "等待青年 · NightlyGamingBinge 位置与任务", "url": "https://nightlygamingbinge.com/octopath-traveler-ii-harborlands-side-stories/" },
      {"label": "桀呐 · 卡纳尔布莱恩港镇", "url": "https://www.bilibili.com/opus/788598902476505095"}
    ],
    "crossings": [{"at": [16, 40], "over": 1, "under": 11, "note": "西桥上可步行，桥下通船，两层不能换乘。", "labelAt": [13, 33]},{"at": [37, 46], "over": 5, "under": 22, "note": "南口道跨过水道，桥上不能直接下水。", "labelAt": [37, 55]}]
  },
  "sacred_guard_ship": {
    "theme": "sea",
    "size": [100, 70],
    "note": "从码头爬梯到低层平台，梯口右侧的舱门内有权杖。出门右行上木阶，到中层双门外走道。右端的船侧梯通下方窄台，主桅梯通瞭望台。双门中右门进厨房，左门进餐厅兼船舱。经餐厅西南门到船尾，取箱后折返经过外门，向东上阶，再沿上层甲板去存档点。存档后登船首短阶见瓦多斯。船体和甲板高度为示意。",
    "zones": [
      {"kind": "water", "rect": [0, 0, 100, 70]},
      {"kind": "deck", "poly": [[12, 41], [18, 33], [28, 30], [38, 26], [43, 23], [66, 23], [66, 4], [71, 4], [71, 23], [92, 23], [98, 29], [98, 39], [86, 41], [76, 46], [75, 60], [67, 64], [45, 66], [40, 62], [40, 55], [26, 54], [17, 50]], "label": "船体轮廓示意", "labelAt": [37, 56]},
      {"kind": "room", "rect": [20, 32, 23, 12], "label": "餐厅兼船舱", "labelAt": [27, 30]},
      {"kind": "room", "rect": [47, 42, 12, 8]},
      {"kind": "room", "rect": [56, 33, 8, 8], "label": "厨房", "labelAt": [59, 33]}
    ],
    "paths": [
      {"kind": "main", "pts": [[47, 51], [50, 51], [63, 51]], "smooth": false, "label": "低层登船平台"},
      {"kind": "ladder", "pts": [[68, 42], [68, 37], [66, 31], [68, 28], [68, 6]], "label": "从中层沿主桅梯爬到瞭望台", "smooth": false},
      {"kind": "ladder", "pts": [[73, 42], [73, 59]], "label": "从中层右端下船侧梯", "smooth": false},
      {"kind": "ladder", "pts": [[47, 66], [47, 51]], "label": "登船梯", "smooth": false},
      {"kind": "main", "pts": [[52, 42], [52, 36], [43, 36], [40, 37], [31, 37]], "label": "中层左门进餐厅", "smooth": false},
      {"kind": "minor", "pts": [[50, 51], [50, 46], [57, 46]], "label": "入口最近的舱门内取权杖", "smooth": false},
      {"kind": "minor", "pts": [[31, 37], [27, 37], [24, 35]], "label": "餐厅西北双层床之间", "smooth": false},
      {"kind": "main", "pts": [[45, 43], [45, 33], [49, 28], [68, 28], [78, 28]], "label": "沿上层甲板去中央存档点", "smooth": false},
      {"kind": "main", "pts": [[78, 28], [83, 28]], "label": "从存档点向船首走", "smooth": false},
      {"kind": "minor", "pts": [[31, 37], [34, 40], [34, 42], [27, 42], [27, 48]], "label": "绕餐桌到西南门，再出舱到船尾", "route": {"from": "餐厅", "to": "船尾甲板", "steps": ["从中层走道的左门进餐厅，绕过大餐桌到西南舱门。", "出门向左到船尾栏杆灯旁取箱。取箱后折返经过舱门外侧，继续沿甲板向东上阶。"], "sources": [{"label": "水子哥 · 游戏实录 26:40–27:05", "url": "https://www.bilibili.com/video/BV1ek4y1D7Ji/?t=1600"}, {"label": "桀呐 · 圣堂机关之船", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 圣堂机关之船", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_24.html"}]}, "smooth": false},
      {"kind": "minor", "pts": [[59, 42], [59, 36]], "label": "右门进厨房", "smooth": false},
      {"kind": "minor", "pts": [[52, 42], [49.5, 42]], "label": "中层走道左端", "smooth": false},
      {"kind": "minor", "pts": [[68, 6], [68, 4]], "label": "主桅瞭望台", "smooth": false},
      {"kind": "stairs", "pts": [[63, 51], [66, 48], [66, 42]], "label": "低层至中层的木阶", "smooth": false},
      {"kind": "main", "pts": [[52, 42], [59, 42], [66, 42], [68, 42], [73, 42]], "label": "中层双门外走道", "smooth": false},
      {"kind": "minor", "pts": [[73, 59], [59, 59]], "label": "船侧梯底向左取箱", "smooth": false},
      {"kind": "main", "pts": [[18, 41], [18, 48], [27, 48], [40, 48]], "label": "船尾栏杆灯与餐厅门外甲板", "smooth": false},
      {"kind": "stairs", "pts": [[40, 48], [45, 43]], "label": "船尾外阶通上层甲板", "smooth": false},
      {"kind": "stairs", "pts": [[83, 28], [86, 25]], "label": "船首短阶", "smooth": false},
      {"kind": "main", "pts": [[86, 25], [91, 25], [95, 30]], "label": "船首高甲板的会面处", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [47, 66], "to": "canalbrine", "label": "往卡纳尔布莱恩", "lp": "b"},
      {"kind": "landmark", "at": [68, 42], "label": "主桅", "lp": "b"},
      {"kind": "chest", "at": [68, 4], "tr": [0], "lp": "r"},
      {"kind": "chest", "at": [59, 59], "tr": [1], "lp": "b"},
      {"kind": "chest", "at": [57, 46], "tr": [2], "lp": "r"},
      {"kind": "chest", "at": [24, 35], "tr": [3], "lp": "b", "note": "餐厅兼船舱西北角双层床之间。"},
      {"kind": "landmark", "at": [47, 51], "label": "低层登船平台", "lp": "l"},
      {"kind": "save", "at": [78, 28], "label": "存档点", "lp": "t"},
      {"kind": "chest", "at": [18, 41], "tr": [4], "lp": "l", "note": "出餐厅西南门向左，在船尾栏杆灯旁取箱。折返经过舱门外侧后继续向东，上阶去存档点。"},
      {"kind": "boss", "at": [95, 30], "label": "建筑师瓦多斯", "lp": "b"}
    ],
    "crossings": [{"at": [68, 28], "over": 7, "under": 1, "labelAt": [82, 14], "note": "上层甲板经过主桅梯前方，主桅梯由中层上。"}, {"at": [45, 36], "over": 7, "under": 4, "labelAt": [37, 23], "note": "图中上层外走道跨过中层餐厅入口。"}],
    "sources": [{"label": "水子哥 · 游戏实录 25:58–27:24", "url": "https://www.bilibili.com/video/BV1ek4y1D7Ji/?t=1558"}, {"label": "桀呐 · 圣堂机关之船", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 圣堂机关之船", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_24.html"}]
  },
  "path_to_water_source": {
    "theme": "field",
    "size": [100, 70],
    "note": "出镇先到三岔路，东侧取薄暮之花，西行再折向南上坡，沿右边暗道取体力戒指。南端路口右侧通李子叶，左侧到城墙梯子，梯底南面短路还有葡萄叶。登梯后向北取卫兵头盔，向南沿城墙到存档点，再从石阶下到带灯的木码头。向西划到墙边小木码头后上岸取解毒草，向东穿过石拱门进入水源。",
    "zones": [
      {"kind": "cliff", "rect": [45, 12, 24, 32]},
      {"kind": "wall", "rect": [10, 17, 6, 43], "label": "城墙"},
      {"kind": "sand", "rect": [2, 55, 10, 7]},
      {"kind": "water", "poly": [[0, 63], [8, 62], [17, 64], [29, 65], [36, 63], [39, 60], [48, 60], [52, 57], [58, 58], [58, 69], [0, 69]], "label": "下方水域", "labelAt": [34, 67]},
      {"kind": "deck", "rect": [7, 60, 6, 3]},
      {"kind": "deck", "rect": [33, 62, 5, 4]}
    ],
    "paths": [
      {"kind": "main", "pts": [[77, 4], [80, 15], [67, 16], [54, 13], [49, 16], [48, 25], [47, 36], [53, 39], [61, 39], [63, 45]], "smooth": false},
      {"kind": "minor", "pts": [[80, 15], [88, 15], [96, 14]], "label": "入口岔路右转", "smooth": false},
      {"kind": "hidden", "pts": [[48, 25], [59, 28], [65, 32], [80, 33]], "label": "贴右侧的隐藏小路", "smooth": false},
      {"kind": "minor", "pts": [[63, 45], [74, 49], [85, 46], [91, 47]], "label": "南侧岔路右转", "smooth": false},
      {"kind": "minor", "pts": [[63, 45], [52, 44], [43, 46], [32, 46]], "smooth": false},
      {"kind": "ladder", "pts": [[32, 46], [31, 39]], "label": "西侧梯子（登上城墙）", "smooth": false},
      {"kind": "minor", "pts": [[32, 46], [27, 48], [29, 53], [37, 55], [46, 55]], "label": "梯子底部南侧的葡萄叶支路", "smooth": false},
      {"kind": "main", "pts": [[31, 39], [14, 39]], "label": "城墙上段", "smooth": false},
      {"kind": "main", "pts": [[14, 39], [13, 56], [18, 56], [18, 60], [28, 62], [33, 62]], "smooth": false},
      {"kind": "minor", "pts": [[14, 39], [15, 28], [16, 16]], "label": "城墙向北，取卫兵头盔", "smooth": false},
      {"kind": "stairs", "pts": [[33, 62], [34, 64], [37, 65]], "label": "城墙南边", "smooth": false},
      {"kind": "boat", "pts": [[37, 65], [49, 65], [55, 62]], "label": "乘独木舟向东进入水源", "smooth": false,
        "route": {
          "from": "城墙南端存档点旁码头",
          "to": "卡纳尔布莱恩水源（水上入口）",
          "steps": ["沿城墙南下，经过存档点，再下墙边石阶到带灯的木码头。", "在码头换乘独木舟，沿外墙向东穿进石拱门，在洞内入口码头上岸。"],
          "mode": "乘独木舟",
          "sources": [{"label": "水子哥 · 城墙南下、穿石拱门进水源 29:53–30:35", "url": "https://www.bilibili.com/video/BV1Ve41117AZ/?t=1793"}, {"label": "Game8 · 水源之路实图", "url": "https://game8.jp/octopathtraveler2/516995"}, {"label": "ArrPeeGeeZ · 水源之路", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_27.html"}]
        }
      },
      {"kind": "boat", "pts": [[37, 65], [24, 66], [13, 66], [11, 62]], "label": "乘独木舟向西至对岸", "smooth": false,
        "route": {
          "from": "城墙南端码头",
          "to": "西侧对岸",
          "steps": ["从城墙南下经过存档点，经石阶到木码头乘独木舟。", "先往西划到墙边的另一处木码头，上岸取解毒草。要进水源则沿墙向东穿石拱门。"],
          "mode": "乘独木舟",
          "sources": [{"label": "水子哥 · 西侧上岸取箱 30:01–30:10", "url": "https://www.bilibili.com/video/BV1Ve41117AZ/?t=1801"}, {"label": "Game8 · 水源之路实图", "url": "https://game8.jp/octopathtraveler2/516995"}, {"label": "ArrPeeGeeZ · 水源之路", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_27.html"}]
        }
      },
      {"kind": "minor", "pts": [[11, 62], [7, 61], [6, 55]], "label": "靠岸后取解毒草", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [77, 4], "to": "canalbrine", "label": "往卡纳尔布莱恩", "lp": "r"},
      {"kind": "exit", "at": [55, 62], "to": "water_source", "label": "往水源（水路）", "lp": "l"},
      {"kind": "chest", "at": [96, 14], "tr": [0], "lp": "l"},
      {"kind": "chest", "at": [80, 33], "tr": [1], "lp": "r"},
      {"kind": "chest", "at": [91, 47], "tr": [2], "lp": "l"},
      {"kind": "chest", "at": [46, 55], "tr": [3], "lp": "r"},
      {"kind": "chest", "at": [16, 16], "tr": [4], "lp": "r"},
      {"kind": "save", "at": [33, 62], "label": "存档点", "lp": "t"},
      {"kind": "chest", "at": [6, 55], "tr": [5], "lp": "t"},
      {"kind": "ship", "at": [37, 65], "label": "存档点旁码头", "lp": "b"},
      {"kind": "ship", "at": [11, 62], "label": "西岸码头", "lp": "b"}
    ],
    "junctions": [
      {"label": "A", "at": [63, 45], "roads": [0, 3, 4], "labelAt": [63, 41], "note": "向东取李子叶，向西前往城墙梯子。"},
      {"label": "B", "at": [32, 46], "roads": [4, 5, 6], "labelAt": [34, 50], "note": "沿梯底南下取葡萄叶；上梯才能走城墙。"}
    ]
  },
  "water_source": {
    "theme": "cave",
    "size": [100, 70],
    "note": "乘独木舟穿过入口石拱门，到洞内带灯的木码头上岸。主路折北前可贴右墙绕到扩散剂红金箱。第一座小桥桥头向北的支路有免疫之叶。走过第二座石桥后，先往南下到水池木码头，搭独木舟到对岸，上岸沿岩边走到老旧盔甲的红金箱。回到主路往东经行商与存档点，再分往解毒草和维隆与多隆。",
    "zones": [
      {"kind": "water", "poly": [[1, 26], [8, 22], [15, 23], [18, 25], [17, 32], [11, 34], [4, 33], [1, 31]]},
      {"kind": "deck", "rect": [8, 24, 4, 4]},
      {"kind": "water", "poly": [[53, 50], [59, 47], [65, 51], [68, 58], [66, 61], [61, 62], [55, 62], [51, 61], [49, 58]], "label": "洞中水池", "labelAt": [57, 57]},
      {"kind": "deck", "rect": [56, 48, 4, 5]},
      {"kind": "deck", "rect": [64, 58, 5, 4]},
      {"kind": "room", "rect": [87, 2, 12, 13], "label": "Boss 房"}
    ],
    "paths": [
      {"kind": "main", "pts": [[11, 27], [20, 26], [26, 33], [32, 33], [36, 30], [38, 26]]},
      {"kind": "main", "pts": [[38, 26], [37, 20], [40, 17], [45, 17]], "label": "向北转弯"},
      {"kind": "hidden", "pts": [[38, 26], [42, 31], [51, 31]], "label": "贴右走隐蔽小路取扩散剂"},
      {"kind": "bridge", "pts": [[45, 17], [54, 17]], "label": "第一座桥（火把小桥）"},
      {"kind": "minor", "pts": [[45, 17], [50, 10], [57, 7], [65, 7]], "label": "桥西端旁小路"},
      {"kind": "main", "pts": [[54, 17], [60, 19], [63, 25], [63, 27]], "label": "两座小桥之间的洞道"},
      {"kind": "boat", "pts": [[58, 50], [58, 54], [61, 59], [66, 60]], "label": "乘独木舟渡过存档点旁水池",
        "route": {
          "from": "行商与存档点附近的水池码头",
          "to": "老旧盔甲所在的岸边",
          "steps": ["过第二座石桥后，先从分岔往南，走到带灯的木码头。", "乘独木舟过水池，在对岸木码头上岸，再沿岸边短路去开老旧盔甲红金箱。"],
          "mode": "乘独木舟",
          "sources": [{"label": "水子哥 · 第二座石桥、划船及盔甲红金箱 30:54–31:07", "url": "https://www.bilibili.com/video/BV1Ve41117AZ/?t=1854"}, {"label": "Game8 · 卡纳尔布莱恩水源实图", "url": "https://game8.jp/octopathtraveler2/516995"}, {"label": "ArrPeeGeeZ · 卡纳尔布莱恩水源", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_27.html"}]
        }
      },
      {"kind": "minor", "pts": [[81, 45], [90, 47], [96, 46]], "label": "存档点东侧"},
      {"kind": "main", "pts": [[79, 44], [81, 45], [88, 41], [93, 32], [97, 22], [92, 11]], "label": "向北进入最深处"},
      {"kind": "boat", "pts": [[2, 29], [6, 29], [11, 27]], "label": "水上入口→上岸"},
      {"kind": "minor", "pts": [[64, 44], [60, 46], [58, 50]], "label": "下到水池码头"},
      {"kind": "minor", "pts": [[66, 60], [64, 64], [57, 66], [52, 64]], "label": "对岸码头上岸取老旧盔甲"},
      {"kind": "bridge", "pts": [[63, 27], [63, 36]], "label": "第二座桥（石桥）", "smooth": false},
      {"kind": "main", "pts": [[63, 36], [64, 44], [72, 44], [79, 44]], "label": "石桥后分往木码头和行商"}
    ],
    "pois": [
      {"kind": "exit", "at": [2, 29], "to": "path_to_water_source", "label": "水上入口", "lp": "t"},
      {"kind": "chest_red", "at": [51, 31], "tr": [0], "lp": "b", "note": "主路向北转弯时继续往右，沿隐蔽小路走到尽头。"},
      {"kind": "landmark", "at": [49, 17], "label": "火把", "lp": "b"},
      {"kind": "ship", "at": [58, 50], "label": "行商附近码头", "lp": "l"},
      {"kind": "chest", "at": [65, 7], "tr": [1], "lp": "r"},
      {"kind": "save", "at": [79, 44], "label": "存档点", "lp": "b"},
      {"kind": "peddler", "at": [72, 44], "label": "行商", "npc": [0], "lp": "t"},
      {"kind": "chest_red", "at": [52, 64], "tr": [2], "lp": "l"},
      {"kind": "chest", "at": [96, 46], "tr": [3], "lp": "l"},
      {"kind": "boss", "at": [92, 11], "label": "维隆与多隆", "lp": "l"},
      {"kind": "ship", "at": [11, 27], "label": "入口码头", "lp": "r"},
      {"kind": "ship", "at": [66, 60], "label": "对岸码头", "lp": "r"}
    ],
    "junctions": [
      {"label": "A", "at": [38, 26], "roads": [0, 1, 2], "labelAt": [32, 21], "note": "主路转北，继续向东贴墙走暗路可取扩散剂。"},
      {"label": "B", "at": [81, 45], "roads": [7, 8], "labelAt": [86, 51], "note": "右侧短支路是解毒草，北行到维隆与多隆。"}
    ]
  },
  "western_canalbrine_coast": {
    "theme": "field",
    "size": [100, 70],
    "note": "出城后沿海岸往西。靠城镇的存档点左侧小支路有葡萄；中段北行，经小洞左转到码头。水路向北的第一条靠岸支路有熟睡草，回水上干路继续向东再向南，在第二岛上岸取旅人之弓。陆上台阶左下小路有李子；西段南、北支路各一箱。",
    "zones": [
      {"kind": "water", "poly": [[41, 14], [42, 2], [58, 1], [68, 4], [80, 4], [87, 6], [89, 13], [88, 17], [80, 19], [74, 15], [57, 13], [53, 20], [48, 21]]},
      {"kind": "grass", "circle": [52, 5, 3]},
      {"kind": "grass", "circle": [90, 15, 4]},
      {"kind": "rock", "rect": [53, 19, 13, 8], "label": "小洞窟"},
      {"kind": "cliff", "poly": [[36, 24], [56, 22], [56, 30], [36, 30]]},
      {"kind": "grass", "rect": [4, 48, 30, 18]}
    ],
    "paths": [
      {"kind": "main", "pts": [[98, 42], [86, 42], [72, 40], [50, 42], [30, 44], [16, 40], [2, 36]], "label": "城镇至大桥主路",
        "route": {
          "from": "卡纳尔布莱恩西口／存档点",
          "to": "卡纳尔布莱恩大桥出口",
          "steps": ["从城镇口沿主路向西", "先经过北上洞窟的岔路 A，再经过中段台阶", "到西端岔路 C 后继续向西去大桥"],
          "sources": [{"label": "ArrPeeGeeZ · 西卡纳尔布莱恩海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_99.html"}, {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}]
        }
      },
      {"kind": "minor", "pts": [[86, 42], [84, 50]], "label": "出城口旁的宝箱支路",
        "route": {
          "from": "出城口附近主路",
          "to": "治愈葡萄（大）宝箱",
          "steps": ["从城镇口出来，在存档点左侧不远查看路旁", "取箱后返回主路"],
          "sources": [{"label": "ArrPeeGeeZ · 西卡纳尔布莱恩海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_99.html"}, {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}]
        }
      },
      {"kind": "hidden", "pts": [[72, 40], [71, 31], [70, 27], [59, 23], [56, 19], [50, 19]], "label": "北行后向西穿洞到码头", "smooth": false,
        "route": {
          "from": "岔路 A",
          "to": "海岸码头",
          "steps": ["在出城后的第一处岔路转向北", "穿过小洞窟", "从另一侧走到码头"],
          "sources": [{"label": "水子哥 · 穿洞、走到木码头 01:24–01:36", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=84"}, {"label": "桀呐 · 西卡纳尔布莱恩海道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}],
          "caution": "码头后续路线需要独木舟"
        }
      },
      {"kind": "boat", "pts": [[50, 19], [47, 19], [47, 11], [60, 9], [60, 6], [56, 5]], "label": "海岸码头北行至第一座岛", "smooth": false,
        "route": {
          "from": "海岸码头",
          "to": "熟睡草小岛",
          "steps": ["从海岸码头乘独木舟，贴着海湾西侧向北。", "水路岔口继续向北，到岛的右侧上岸，沿短路取熟睡草。"],
          "sources": [{"label": "水子哥 · 北岛东侧靠岸与开箱 01:34–01:43", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=94"}, {"label": "桀呐 · 西卡纳尔布莱恩海道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}],
          "mode": "乘独木舟"
        }
      },
      {"kind": "boat", "pts": [[60, 9], [70, 9], [78, 10], [82, 14], [82, 16], [86, 16]], "label": "水路分岔继续向东再南下至第二岛", "smooth": false,
        "route": {
          "from": "熟睡草小岛",
          "to": "旅人之弓小岛",
          "steps": ["从熟睡草小岛返回下方水路分岔。", "继续向东划，再转南到第二座小岛。靠岸后走右侧小路取旅人之弓。"],
          "sources": [{"label": "水子哥 · 东岛西侧靠岸与开箱 01:43–01:55", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=103"}, {"label": "桀呐 · 西卡纳尔布莱恩海道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}],
          "mode": "乘独木舟"
        }
      },
      {"kind": "stairs", "pts": [[50, 42], [48, 32]], "label": "主路上台阶",
        "route": {
          "from": "中段主路",
          "to": "台阶上方岔路 B",
          "steps": ["返回主路", "从中段的楼梯上行到另一处岔路"],
          "sources": [{"label": "ArrPeeGeeZ · 西卡纳尔布莱恩海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_99.html"}, {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}],
          "caution": "这里是通往李子宝箱的台阶，不是北侧洞窟"
        }
      },
      {"kind": "stairs", "pts": [[48, 32], [38, 35]], "label": "台阶上方转左下行",
        "route": {
          "from": "岔路 B",
          "to": "醒神李子（大）宝箱",
          "steps": ["在台阶上方岔路转向左", "沿下行台阶到宝箱", "取完原路回到主路"],
          "sources": [{"label": "ArrPeeGeeZ · 西卡纳尔布莱恩海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_99.html"}, {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}]
        }
      },
      {"kind": "minor", "pts": [[16, 40], [16, 56], [12, 60]], "label": "西端分岔向南",
        "route": {
          "from": "岔路 C",
          "to": "1500叶宝箱",
          "steps": ["到达主路西端的最后一处分岔", "转向南走到尽头", "取箱后返回岔路 C"],
          "sources": [{"label": "ArrPeeGeeZ · 西卡纳尔布莱恩海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_99.html"}, {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}]
        }
      },
      {"kind": "minor", "pts": [[16, 40], [20, 30], [26, 26]], "label": "西端分岔向北",
        "route": {
          "from": "岔路 C",
          "to": "黏着之花宝箱",
          "steps": ["在西端岔路向北", "查看前往大桥方向右侧的宝箱", "取完回到主路去大桥"],
          "sources": [{"label": "ArrPeeGeeZ · 西卡纳尔布莱恩海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_99.html"}, {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}]
        }
      },
      {"kind": "minor", "pts": [[56, 5], [52, 5]], "label": "第一座岛上岸取熟睡草", "smooth": false, "route": {"from": "第一座岛的靠岸处", "to": "熟睡草宝箱", "steps": ["从水路到北面第一座小岛，靠岸后沿岛上小路取宝箱。"], "sources": [{"label": "桀呐 · 赫巴兰多手绘地图", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 西卡纳尔布莱恩海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_99.html"}, {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}]}},
      {"kind": "minor", "pts": [[86, 16], [90, 15]], "label": "第二座岛上岸取旅人之弓", "smooth": false, "route": {"from": "第二座岛的靠岸处", "to": "旅人之弓宝箱", "steps": ["从水路到东北面第二座小岛，靠岸后步行到宝箱。"], "sources": [{"label": "桀呐 · 赫巴兰多手绘地图", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 西卡纳尔布莱恩海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_99.html"}, {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [98, 42], "to": "canalbrine", "label": "往卡纳尔布莱恩", "lp": "t"},
      {"kind": "save", "at": [92, 42], "label": "存档点", "lp": "t", "note": "靠近卡纳尔布莱恩出口；治愈葡萄（大）箱在其左侧不远。"},
      {"kind": "exit", "at": [2, 36], "to": "canalbrine_bridge", "label": "往大桥", "lp": "b"},
      {"kind": "chest", "at": [84, 50], "tr": [0], "lp": "r"},
      {"kind": "ship", "at": [50, 19], "label": "码头", "lp": "r"},
      {"kind": "chest_red", "at": [52, 5], "tr": [1], "lp": "l", "note": "从岛东侧带灯木码头上岸，向左开红金箱。"},
      {"kind": "chest_red", "at": [90, 15], "tr": [2], "lp": "l", "note": "从岛西侧带灯木码头上岸，向右开红金箱。"},
      {"kind": "chest", "at": [38, 35], "tr": [3], "lp": "l"},
      {"kind": "chest", "at": [12, 60], "tr": [4], "lp": "r"},
      {"kind": "chest", "at": [26, 26], "tr": [5], "lp": "r", "note": "西端岔路向北，往大桥方向的右侧。"},
      {"kind": "npc", "at": [31, 46], "label": "阴沉的男人（支线·夜）", "note": "卡丝蒂开局完成第1章后的支线「旅人的行囊」。", "lp": "r"},
      {"kind": "npc", "at": [62, 43], "label": "旅行者阿尔（卡丝蒂开局支线）", "note": "完成卡丝蒂第1章后出现在海道主路；相对位置示意。夜晚找到阴沉的男人并夺回包后交还。", "lp": "t"},
      {"kind": "ship", "at": [56, 5], "lp": "t", "label": "第一座岛靠岸点"},
      {"kind": "ship", "at": [86, 16], "lp": "b", "label": "第二座岛靠岸点"}
    ],
    "sources": [
      {"label": "ArrPeeGeeZ · 西卡纳尔布莱恩海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_99.html"},
      {"label": "Game8 · 海道地图", "url": "https://game8.jp/octopathtraveler2/515151"}
    ],
    "junctions": [
      {"label": "A", "at": [72, 40], "roads": [0, 2], "note": "由城镇向西遇到的第一处主要岔路：北行穿洞到码头，西行仍是主路。"},
      {"label": "B", "at": [48, 32], "roads": [5, 6], "note": "先从主路上台阶，再转左下另一段台阶取李子；不是向北去海岸码头。"},
      {"label": "C", "at": [16, 40], "roads": [0, 7, 8], "note": "西端分岔：南边1500叶、北边黏着之花；主路西行去大桥。"}
    ]
  }
});

OT2.addDetail("harborlands", {
  "canalbrine_bridge": {
    "theme": "field",
    "size": [100, 70],
    "note": "东口沿桥向西通北琉砂道，东侧桥头沿岸南下通北康宁湾海道。西侧桥面的梯子下到木作业台，冰之精灵石在平台右端。从西桥头岸边或东南木码头下水。南侧小岛有果酱，西面靠红岩的岸边有骑枪。穿桥拱向北在小岛靠岸，登石阶进入残塔。塔底下梯进潜窟，沿塔内右侧梯上楼取银制剑。",
    "zones": [
      {"kind": "water", "poly": [[0, 16], [18, 16], [29, 13], [47, 15], [54, 11], [70, 13], [73, 28], [71, 48], [77, 59], [73, 67], [19, 67], [10, 62], [6, 48], [0, 44]]},
      {"kind": "sand", "poly": [[43, 20], [48, 15], [48, 8], [52, 3], [58, 1], [59, 13], [55, 20], [54, 28], [47, 28]], "label": "北侧小岛"},
      {"kind": "rock", "rect": [49, 1, 13, 18], "label": "北岛残塔", "labelAt": [66, 6]},
      {"kind": "sand", "poly": [[19, 44], [25, 44], [29, 46], [29, 48], [25, 51], [17, 52]]},
      {"kind": "sand", "circle": [62, 62, 4], "label": "南侧小岛"},
      {"kind": "deck", "rect": [17, 29, 8, 6], "label": "西侧靠岸处"},
      {"kind": "deck", "rect": [42, 40, 8, 6], "label": "桥下作业台", "labelAt": [51, 43]}
    ],
    "paths": [
      {"kind": "main", "pts": [[98, 27], [91, 27], [88, 34], [86, 33]], "label": "东端存档点至桥头", "smooth": false,
        "route": {
          "from": "东口／存档点",
          "to": "大桥东侧桥头",
          "steps": ["从西卡纳尔布莱恩海道进入", "经过存档点与附近免疫之叶宝箱，向西上桥"],
          "sources": [{"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}]
        }
      },
      {"kind": "bridge", "pts": [[86, 33], [82, 36], [69, 36], [58, 36], [46, 36], [37, 36], [29, 36]], "label": "桥面东西通行", "smooth": false,
        "route": {
          "from": "大桥东侧桥头",
          "to": "大桥西端",
          "steps": ["沿桥面向西穿过大桥", "寻找西侧通往桥底的梯子"],
          "sources": [{"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}],
          "caution": "桥下航线与桥面分层；图上交叉处不能直接上下桥"
        }
      },
      {"kind": "main", "pts": [[29, 36], [25, 46], [31, 51], [22, 54], [4, 55]], "label": "西端陆路出口", "smooth": false,
        "route": {
          "from": "大桥西端",
          "to": "北琉砂道出口",
          "steps": ["到西端岔路 A", "继续向西去北琉砂道，向南则是另一条道路"],
          "sources": [{"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}]
        }
      },
      {"kind": "main", "pts": [[82, 36], [78, 42], [76, 49], [83, 55], [84, 65], [84, 68]], "label": "东桥头沿海岸南下", "smooth": false,
        "route": {
          "from": "东侧桥头",
          "to": "北康宁湾海道出口",
          "steps": ["从东桥头沿海岸路向南，避开桥下水路。", "沿东边陆路环段可取治愈葡萄串，向南走到底进入北康宁湾海道。"],
          "sources": [{"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}],
          "caution": "这条陆路不需要乘船，不要误走桥底航线"
        }
      },
      {"kind": "ladder", "pts": [[46, 36], [46, 41], [45, 43]], "label": "从桥面下梯到木作业台", "smooth": false,
        "route": {
          "from": "桥面西侧梯子",
          "to": "桥下木台的冰之精灵石",
          "steps": ["从桥面木栈段的梯子下到有脚手架的作业台，往右开银箱。", "取完沿梯回桥面。要下水，从桥头沿岸路走到西岸或东南码头。"],
          "sources": [{"label": "水子哥 · 从桥面下梯、作业台开箱 04:24–04:34", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=264"}, {"label": "游民星空 · 冰之精灵石宝箱实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_32.shtml"}]
        }
      },
      {"kind": "boat", "pts": [[37, 32], [29, 32], [25, 32], [22, 32]], "label": "沿水道向西到平台", "smooth": false,
        "route": {
          "from": "北航线西侧分岔",
          "to": "桥下西侧平台",
          "steps": ["从桥下航线向西划到小平台。", "上岸取骑枪。"],
          "sources": [{"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}],
          "mode": "乘独木舟"
        }
      },
      {"kind": "boat", "pts": [[54, 53], [54, 57], [58, 61], [60, 61]], "label": "水路转向南侧小岛", "smooth": false,
        "route": {
          "from": "东行航线分叉",
          "to": "南侧小岛",
          "steps": ["从南水域的水路分岔向南划，到岛岸。", "从短路登岛取回春果酱。"],
          "sources": [{"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}],
          "mode": "乘独木舟"
        }
      },
      {"kind": "boat", "pts": [[29, 47], [37, 47], [37, 36], [37, 32], [37, 27], [49, 27], [50, 25], [50, 21]], "label": "西侧桥墩下北行到岛岸", "smooth": false,
        "route": {
          "from": "桥底码头 B",
          "to": "北侧小岛上岸处 C",
          "steps": ["沿西桥头的岸边小路到码头，换独木舟。", "从桥墩的石拱之间往北划，在残塔所在小岛的木码头上岸。"],
          "sources": [{"label": "幻幻 · 桥头步行下到水边、从桥下划往残塔 02:56–03:19", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=29&t=176"}, {"label": "桀呐 · 卡纳尔布莱恩大桥（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}],
          "mode": "乘独木舟",
          "caution": "经过的是桥下水路；不能在桥墩缺口直接登上桥面"
        }
      },
      {"kind": "ladder", "pts": [[53, 15], [57, 12], [57, 4]], "label": "残塔右梯上楼取银制剑", "smooth": false,
        "route": {
          "from": "北岛残塔底层",
          "to": "塔上层的银制剑",
          "steps": ["从北岛木码头上岸，登石阶进残塔。", "爬塔内右侧的梯子，在上层开红金箱。"],
          "sources": [{"label": "水子哥 · 同一座残塔由底层梯上楼开箱 03:43–03:50", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=223"}, {"label": "游民星空 · 塔内两层和红金箱实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_32.shtml"}]
        }
      },
      {"kind": "stairs", "pts": [[50, 21], [50, 19], [53, 15]], "label": "北岛码头到残塔底层", "smooth": false,
        "route": {
          "from": "北侧小岛上岸处 C",
          "to": "篡夺者潜窟入口",
          "steps": ["在北岛码头上岸，沿石阶进塔。", "塔底地板的梯口向下进入篡夺者潜窟。"],
          "sources": [{"label": "水子哥 · 岛上石阶与残塔底层换景 03:19–03:32", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=199"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}]
        }
      },
      {"kind": "minor", "pts": [[22, 32], [18, 32]], "label": "西侧平台上岸取骑枪", "smooth": false, "route": {"from": "西侧平台靠岸处", "to": "骑枪宝箱", "steps": ["乘船靠在桥下的西侧平台，登岸后沿平台向西到宝箱。"], "sources": [{"label": "桀呐 · 赫巴兰多手绘地图", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}]}},
      {"kind": "minor", "pts": [[60, 61], [62, 62]], "label": "南侧小岛上岸取果酱", "smooth": false, "route": {"from": "南侧小岛靠岸处", "to": "回春果酱宝箱", "steps": ["乘船到南侧小岛靠岸，再步行到岛内的宝箱。"], "sources": [{"label": "桀呐 · 赫巴兰多手绘地图", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}]}},
      {"kind": "boat", "pts": [[4, 43], [12, 43], [25, 32]], "label": "西侧北琉砂道的水路", "smooth": false, "route": {"from": "北琉砂道水路边界", "to": "西侧平台外的航道", "steps": ["从西端水路入口划船向东，在桥下航道汇入处可折向西侧平台。"], "sources": [{"label": "桀呐 · 赫巴兰多手绘地图", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}], "mode": "乘独木舟"}},
      {"kind": "boat", "pts": [[49, 27], [61, 27], [61, 36], [61, 48], [54, 53]], "label": "北侧航道从东桥墩下接南水域", "smooth": false, "route": {"from": "北侧桥墩间航道", "to": "南水域分岔", "steps": ["从北岛南侧向东绕到第二座桥墩旁，向南穿过桥底，再到南岛外的分岔。"], "sources": [{"label": "桀呐 · 赫巴兰多手绘地图", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}], "mode": "乘独木舟"}},
      {"kind": "minor", "pts": [[76, 49], [71, 49], [69, 52]], "label": "东南岔路接南侧码头", "smooth": false, "route": {"from": "东桥头往南的陆路", "to": "南侧码头", "steps": ["从海岸路中段转向西南，沿岸步行到可下水的码头。"], "sources": [{"label": "桀呐 · 赫巴兰多手绘地图", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}]}},
      {"kind": "boat", "pts": [[69, 52], [61, 53], [54, 53]], "label": "南侧码头下水去小岛", "smooth": false, "route": {"from": "南侧码头", "to": "南水域分岔", "steps": ["由东岸的南侧码头下水向西划，在分岔转向南侧小岛。"], "sources": [{"label": "桀呐 · 赫巴兰多手绘地图", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}, {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}], "mode": "乘独木舟"}},
      {"kind": "minor", "pts": [[83, 55], [87, 58], [92, 55], [90, 54]], "label": "海滨环路取治愈葡萄串", "smooth": false, "route": {"from": "东南海岸路", "to": "治愈葡萄串宝箱", "steps": ["从南侧出口以北的陆路拐入东侧路环，沿回折短路到宝箱。"], "sources": [{"label": "桀呐 · 赫巴兰多手绘地图", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"}]}},
      {"kind": "minor", "pts": [[25, 46], [27, 46], [29, 47]], "label": "西桥头沿岸步行到木码头", "smooth": false, "route": {"from": "大桥西侧的岸路", "to": "西桥头岸边码头", "steps": ["由西侧岸路转到桥拱旁的木码头，在水边换独木舟。"], "sources": [{"label": "水子哥 · 穿桥拱后靠西岸、步行返回桥面 04:16–04:24", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=256"}]}},
      {"kind": "ladder", "pts": [[53, 15], [50, 17]], "label": "同一座残塔的塔底下行梯", "smooth": false, "route": {"from": "岛上残塔底层", "to": "篡夺者潜窟", "steps": ["进塔后找底层地板的梯口，沿梯向下切换到洞窟。"], "sources": [{"label": "水子哥 · 塔底下梯切换地图 03:24–03:32", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=204"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [98, 27], "to": "western_canalbrine_coast", "label": "往西卡纳尔布莱恩海道", "lp": "b"},
      {"kind": "exit", "at": [4, 55], "to": "hinoeuma/northern_ryu_sands", "label": "往北琉砂道（陆路）", "lp": "r"},
      {"kind": "exit", "at": [84, 68], "to": "northern_conning_creek_coast", "label": "往北康宁湾海道", "lp": "r"},
      {"kind": "exit", "at": [50, 17], "to": "lair_of_the_usurper", "label": "篡夺者潜窟（残塔底层）", "lp": "l", "note": "塔底的梯口向下通洞窟，同塔右侧的梯子向上通银制剑。"},
      {"kind": "chest", "at": [88, 34], "tr": [3], "lp": "t", "note": "大桥右端。"},
      {"kind": "chest", "at": [45, 43], "tr": [4], "lp": "l"},
      {"kind": "chest", "at": [18, 32], "tr": [2], "lp": "b"},
      {"kind": "chest", "at": [62, 62], "tr": [1], "lp": "r"},
      {"kind": "chest", "at": [90, 54], "tr": [5], "lp": "r", "note": "南侧出口（往北康宁湾海道）附近的路旁，不需乘船。"},
      {"kind": "save", "at": [91, 27], "label": "存档点", "lp": "b", "note": "桥右端；免疫之叶宝箱在其附近。"},
      {"kind": "chest_red", "at": [57, 4], "tr": [0], "lp": "l", "note": "废灯塔顶部，前期强力剑。"},
      {"kind": "landmark", "at": [37, 36], "label": "桥墩缺口", "lp": "b"},
      {"kind": "npc", "at": [42, 35], "label": "造桥工", "npc": [1], "lp": "t"},
      {"kind": "npc", "at": [54, 35], "label": "工头", "npc": [2], "lp": "t"},
      {"kind": "npc", "at": [66, 35], "label": "新手造桥工", "npc": [0], "lp": "t"},
      {"kind": "exit", "at": [4, 43], "to": "hinoeuma/northern_ryu_sands", "dir": "西", "lp": "b", "label": "往北琉砂道（水路）"},
      {"kind": "ship", "at": [29, 47], "lp": "b", "label": "西桥头岸边码头"},
      {"kind": "ship", "at": [50, 21], "lp": "r", "label": "北岛码头"},
      {"kind": "ship", "at": [69, 52], "lp": "b", "label": "南侧码头"}
    ],
    "sources": [
      {"label": "水子哥 · 东南下水、北岛残塔、骑枪与冰之精灵石 02:47–04:34", "url": "https://www.bilibili.com/video/BV1Fg4y1U7bo/?t=167"},
      {"label": "Neoseeker · 港湾之地路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/WE_Castti"},
      {"label": "Game8 · 大桥地图", "url": "https://game8.jp/octopathtraveler2/515151"},
      {"label": "AppMedia · 桥下北行至潜窟", "url": "https://appmedia.jp/octopathtraveler2/76519139"}
    ],
    "junctions": [
      {"label": "A", "at": [82, 36], "roads": [1, 3], "note": "在东桥头沿岸南下通北康宁湾海道；继续过桥往北琉砂道。", "labelAt": [86, 40]},
      {"label": "B", "at": [29, 47], "roads": [7, 17], "note": "从桥头沿岸路到码头，在此换独木舟。", "labelAt": [30, 52]},
      {"label": "C", "at": [53, 15], "roads": [8, 9, 18], "note": "同一座残塔内，右侧爬梯取银制剑，底层下梯进潜窟。", "labelAt": [57, 18]}
    ],
    "crossings": [
      {"at": [37, 36], "labelAt": [30, 40], "over": 1, "under": 7, "note": "西侧桥墩，桥面与桥下不相通"},
      {"at": [61, 36], "labelAt": [68, 40], "over": 1, "under": 13, "note": "东侧桥墩，桥面与桥下不相通"}
    ]
  },
  "lair_of_the_usurper": {
    "theme": "ruins",
    "size": [100, 70],
    "note": "从大桥北岛残塔底层的梯口下到洞窟，南行后东转到存档点。向东的右侧小路折回存档点上方平台。沿主路南下两段楼梯，第二段下的火把左侧有西向暗道，下一个火把处有西侧楼梯。东南空地摆着三只红金箱，靠左是再生之杯，后侧是 6500 叶币，右前侧是风化宝盾。由空地往东北到码头，向西北划到对岸木码头后上岸取荔枝。",
    "zones": [
      {"kind": "room", "rect": [18, 2, 23, 21], "label": "入口层"},
      {"kind": "room", "rect": [10, 16, 14, 13]},
      {"kind": "room", "rect": [35, 54, 15, 15]},
      {"kind": "room", "rect": [59, 47, 39, 19], "label": "东侧空地"},
      {"kind": "water", "poly": [[66, 28], [75, 31], [75, 37], [86, 37], [92, 41], [91, 46], [71, 45], [68, 36], [61, 34]], "label": "低处水域", "labelAt": [81, 38]},
      {"kind": "deck", "rect": [58, 29, 8, 7]},
      {"kind": "deck", "rect": [87, 40, 6, 4]}
    ],
    "paths": [
      {"kind": "main", "pts": [[24, 11], [24, 22], [34, 22], [44, 22]], "label": "半截塔入口向南到存档点", "smooth": false},
      {"kind": "minor", "pts": [[47, 29], [55, 28], [59, 24], [60, 19], [54, 13], [42, 13]], "label": "存档点东侧右边小路绕上"},
      {"kind": "stairs", "pts": [[44, 22], [47, 29]], "label": "第一段楼梯"},
      {"kind": "main", "pts": [[47, 29], [45, 34]]},
      {"kind": "stairs", "pts": [[45, 34], [41, 38], [41, 39], [41, 41]], "label": "第二段楼梯"},
      {"kind": "hidden", "pts": [[41, 39], [36, 39], [36, 33], [30, 28], [22, 27], [16, 27], [16, 20]], "label": "火把左侧隐藏西向通道", "smooth": false,
        "route": {
          "from": "第二段楼梯下的火把",
          "to": "暗道尽头的雷之权杖",
          "steps": ["从存档点向南走，下两段楼梯。", "在第二段下方的火把旁贴左边进入西向隐藏路，走到尽头开箱。"],
          "sources": [{"label": "桀呐 · 篡夺者潜窟（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 篡夺者潜窟", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_64.html"}]
        }
      },
      {"kind": "main", "pts": [[41, 41], [52, 45], [61, 49]]},
      {"kind": "stairs", "pts": [[61, 49], [58, 51], [44, 51], [40, 54], [40, 66], [49, 66], [49, 62]], "label": "火把处西侧楼梯（易忽略）", "smooth": false},
      {"kind": "main", "pts": [[61, 49], [61, 53], [66, 56], [73, 56]]},
      {"kind": "minor", "pts": [[73, 56], [73, 62], [86, 62], [92, 62], [96, 66]], "label": "东南空地三只红金箱", "smooth": false, "route": {"from": "第二段楼梯后的东侧空地", "to": "再生之杯、6500 叶币与风化宝盾", "steps": ["沿空地往东南，走到三只红金箱前。", "左箱是再生之杯，后箱是 6500 叶币，右前箱是风化宝盾。"], "sources": [{"label": "幻幻 · 三箱位置及逐箱开启 10:40–11:02", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=29&t=640"}]}},
      {"kind": "minor", "pts": [[73, 56], [90, 56], [90, 43], [86, 43]], "label": "沿空地东侧向北到码头", "smooth": false},
      {"kind": "boat", "pts": [[86, 43], [74, 43], [74, 33], [65, 33]], "label": "向西北划到第二个码头", "smooth": false,
        "route": {
          "from": "东侧空地码头",
          "to": "西北岸码头",
          "steps": ["从东侧空地向东北走到码头。", "向西北划船，沿岩岸折向西靠岸，走完西北岸短支路取箱。"],
          "sources": [{"label": "幻幻 · 两处洞内码头及对岸荔枝 11:23–11:36", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=29&t=683"}, {"label": "桀呐 · 篡夺者潜窟（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}],
          "mode": "乘独木舟"
        }
      },
      {"kind": "minor", "pts": [[65, 33], [60, 33], [60, 28], [64, 28]], "label": "第二个码头上岸取宝箱", "smooth": false},
      {"kind": "ladder", "pts": [[24, 4], [24, 11]], "label": "半截塔往下的入口梯子"}
    ],
    "pois": [
      {"kind": "exit", "at": [24, 4], "to": "canalbrine_bridge", "label": "入口（半截塔下方）", "lp": "r"},
      {"kind": "save", "at": [34, 22], "label": "存档点", "lp": "b"},
      {"kind": "chest", "at": [42, 13], "tr": [0], "lp": "l", "note": "存档点上方平台。"},
      {"kind": "landmark", "at": [41, 39], "label": "火把", "lp": "l"},
      {"kind": "chest", "at": [16, 20], "tr": [1], "lp": "t"},
      {"kind": "landmark", "at": [61, 49], "label": "火把", "lp": "r"},
      {"kind": "chest", "at": [49, 62], "tr": [2], "lp": "l"},
      {"kind": "chest_red", "at": [86, 62], "tr": [3], "lp": "l", "note": "三连箱靠左的一只。"},
      {"kind": "chest_red", "at": [92, 62], "tr": [4], "lp": "t", "note": "三连箱后侧的一只。"},
      {"kind": "chest_red", "at": [96, 66], "tr": [5], "lp": "b", "note": "三连箱最右前侧的一只。"},
      {"kind": "ship", "at": [86, 43], "label": "码头", "lp": "r"},
      {"kind": "ship", "at": [65, 33], "label": "第二个码头", "lp": "l"},
      {"kind": "chest", "at": [64, 28], "tr": [6], "lp": "l"}
    ],
    "junctions": [
      {"label": "A", "at": [47, 29], "roads": [1, 2, 3], "labelAt": [53, 32], "note": "向东再折回可取存档点上方宝箱。"}
    ]
  },
  "northern_conning_creek_coast": {
    "theme": "field",
    "size": [100, 70],
    "note": "北口接卡纳尔布莱恩大桥，向西先到存档点岔路：西北小路有活力石榴，南下后两条沙地绕过中部积水，再汇向西康宁湾海道。西侧沙洲有「等待中的女人」挡住三叉戟；东侧长形沙洲通祭坛，北、南的步行支路各有一箱。",
    "zones": [
      {"kind": "water", "poly": [[52, 1], [100, 1], [100, 39], [96, 40], [82, 39], [65, 39], [55, 34], [53, 20]]},
      {"kind": "water", "poly": [[52, 46], [70, 47], [94, 47], [100, 45], [100, 70], [42, 70], [44, 57]]},
      {"kind": "water", "circle": [33, 29, 3]},
      {"kind": "sand", "rect": [2, 26, 18, 9], "label": "西侧沙洲"},
      {"kind": "sand", "poly": [[46, 38], [75, 40], [98, 39], [98, 46], [71, 47], [48, 44]], "label": "通往祭坛的沙洲", "labelAt": [77, 49]}
    ],
    "paths": [
      {"kind": "main", "pts": [[44, 2], [44, 14], [27, 14], [30, 22], [25, 31], [35, 39], [30, 47], [22, 56], [25, 63], [25, 68]], "label": "大桥至康宁湾方向主路",
        "route": {
          "from": "北口（来自大桥）",
          "to": "西康宁湾海道出口",
          "steps": ["从大桥南下，沿窄木阶下到沙地。", "沿沙地步行过火把旁的岔路 A，往西南走到西康宁湾海道。"],
          "sources": [{"label": "庸人自扰的阿扰 · 3:36–4:18 从大桥下阶进入浅滩", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=51&t=216"}, {"label": "桀呐 · 北康宁湾海道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 北康宁湾海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_31.html"}]
        }
      },
      {"kind": "minor", "pts": [[27, 14], [23, 12], [16, 9]], "label": "北段往西北的宝箱支路",
        "route": {
          "from": "北段主路",
          "to": "西北的活力石榴宝箱",
          "steps": ["从大桥南下切到西行横路。", "沿山路继续向西，走到支路尽头取活力石榴。"],
          "sources": [{"label": "桀呐 · 北康宁湾海道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 北康宁湾海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_31.html"}, {"label": "Game8 · 康宁湾周边地图", "url": "https://game8.jp/octopathtraveler2/515156"}]
        }
      },
      {"kind": "minor", "pts": [[25, 31], [17, 31], [11, 31], [6, 30]], "label": "西侧沙洲与挡路人",
        "route": {
          "from": "主路西侧小岔口",
          "to": "等待中的女人后方宝箱",
          "steps": ["从主路向西走上细长沙洲", "先处理挡路的等待中的女人", "越过她后取三叉戟"],
          "sources": [{"label": "桀呐 · 北康宁湾海道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 北康宁湾海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_31.html"}, {"label": "Game8 · 康宁湾周边地图", "url": "https://game8.jp/octopathtraveler2/515156"}],
          "caution": "需要清除挡路 NPC，不能只沿着主路直接走到宝箱"
        }
      },
      {"kind": "main", "pts": [[35, 39], [43, 39], [53, 42], [63, 43], [80, 43], [98, 43]], "label": "向东走长沙洲去祭坛",
        "route": {
          "from": "岔路 A",
          "to": "灵药公祭坛入口",
          "steps": ["在主路中段转向东", "沿长沙洲前进", "经过两个宝箱分支后继续到祭坛"],
          "sources": [{"label": "桀呐 · 北康宁湾海道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 北康宁湾海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_31.html"}, {"label": "Game8 · 康宁湾周边地图", "url": "https://game8.jp/octopathtraveler2/515156"}],
          "caution": "这是沙洲步行路线，不是桥下独木舟航线"
        }
      },
      {"kind": "minor", "pts": [[53, 42], [53, 36], [56, 32]], "label": "祭坛路北侧小岛",
        "route": {
          "from": "岔路 B",
          "to": "风之精灵石（大）宝箱",
          "steps": ["沿祭坛沙洲到岔路 B", "转往北侧伸出的小岛支路", "取箱后返回同一条沙洲"],
          "sources": [{"label": "ArrPeeGeeZ · 北康宁湾海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_31.html"}, {"label": "Game8 · 康宁湾周边地图", "url": "https://game8.jp/octopathtraveler2/515156"}]
        }
      },
      {"kind": "minor", "pts": [[63, 43], [56, 45], [52, 52]], "label": "祭坛路南侧支路",
        "route": {
          "from": "岔路 C",
          "to": "破盔之斧宝箱",
          "steps": ["继续沿祭坛沙洲向东", "在小岛南面另一条分支向南走", "取箱后返回沙洲"],
          "sources": [{"label": "ArrPeeGeeZ · 北康宁湾海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_31.html"}, {"label": "Game8 · 康宁湾周边地图", "url": "https://game8.jp/octopathtraveler2/515156"}]
        }
      },
      {"kind": "main", "pts": [[27, 14], [37, 23], [42, 29], [38, 35], [35, 39]], "label": "积水东侧的步行回路", "smooth": false, "route": {"from": "北口陆路分岔", "to": "积水南侧陆路", "steps": ["沿积水东岸向南走，再转向西，与积水南侧陆路汇合。"], "sources": [{"label": "桀呐 · 赫巴兰多手绘地图", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 北康宁湾海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_31.html"}, {"label": "Game8 · 康宁湾周边地图", "url": "https://game8.jp/octopathtraveler2/515156"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [44, 2], "to": "canalbrine_bridge", "label": "往卡纳尔布莱恩大桥", "lp": "r"},
      {"kind": "exit", "at": [25, 68], "to": "western_conning_creek_coast", "label": "往西康宁湾海道", "lp": "r"},
      {"kind": "exit", "at": [98, 43], "to": "altar_of_the_charitable", "label": "灵药公祭坛", "lp": "l"},
      {"kind": "chest", "at": [16, 9], "tr": [0], "lp": "l"},
      {"kind": "npc", "at": [11, 31], "label": "等待中的女人", "npc": [0], "lp": "t"},
      {"kind": "chest", "at": [6, 30], "tr": [3], "lp": "t", "note": "需击倒挡路的等待中的女人。"},
      {"kind": "chest", "at": [56, 32], "tr": [1], "lp": "r"},
      {"kind": "chest", "at": [52, 52], "tr": [2], "lp": "r"},
      {"kind": "save", "at": [37, 23], "lp": "r", "label": "存档点"}
    ],
    "sources": [
      {"label": "ArrPeeGeeZ · 北康宁湾海道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_31.html"},
      {"label": "Game8 · 康宁湾周边地图", "url": "https://game8.jp/octopathtraveler2/515156"}
    ],
    "junctions": [
      {"label": "A", "at": [35, 39], "roads": [0, 3, 6], "note": "绕过积水后接回主路，走东侧沙洲去祭坛，南下去西康宁湾海道。"},
      {"label": "B", "at": [53, 42], "roads": [3, 4], "note": "祭坛路第一处分支，向北取风之精灵石（大）。"},
      {"label": "C", "at": [63, 43], "roads": [3, 5], "note": "祭坛路另一处分支，向南取破盔之斧；直行向东仍去祭坛。"}
    ]
  },
  "altar_of_the_charitable": {
    "theme": "shrine",
    "size": [100, 70],
    "note": "从北康宁湾海道的沙洲尽头进石门，沿岩壁边的长石阶下到八角形平台。卡丝蒂在队时，在平台中央调查神像可习得 EX 技能「粗暴治疗」。",
    "zones": [
      {"kind": "room", "poly": [[2, 27], [23, 27], [44, 31], [49, 26], [59, 13], [78, 13], [93, 27], [93, 47], [81, 59], [59, 59], [47, 47], [45, 43], [2, 41]]},
      {"kind": "plaza", "circle": [72, 36, 12], "label": "祭坛室"}
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 35], [16, 35], [29, 35]], "label": "入口到长石阶起点" },
      { "kind": "stairs", "pts": [[29, 35], [44, 36], [52, 36]], "label": "沿岩壁下长石阶" },
      { "kind": "stairs", "pts": [[52, 36], [58, 36]], "label": "石阶接八角形平台",
        "route": {
          "from": "祭坛前的石阶",
          "to": "灵药公祭坛",
          "steps": ["从石门下岩壁边的长石阶，到立柱围成的平台。", "卡丝蒂在队时，调查平台中央的神像，习得「粗暴治疗」。"],
          "sources": [{"label": "伊汐清尘 · 0:12–0:38 下长阶、调查神像及技能画面", "url": "https://www.bilibili.com/video/BV1L54y1c7xA/?p=7&t=12"}]
        }
      },
      { "kind": "main", "pts": [[58, 36], [72, 36]] }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 35], "to": "northern_conning_creek_coast", "label": "往北康宁湾海道", "lp": "b" },
      { "kind": "landmark", "at": [29, 35], "label": "长石阶起点", "lp": "t" },
      { "kind": "landmark", "at": [44, 36], "label": "岩壁旁的长阶", "lp": "b" },
      { "kind": "landmark", "at": [52, 36], "label": "长石阶下段", "lp": "t" },
      { "kind": "stairs", "at": [58, 36], "label": "八角形平台入口", "lp": "b" },
      { "kind": "shrine", "at": [72, 36], "label": "灵药公祭坛", "lp": "t", "note": "卡丝蒂习得EX技能「Drastic Measures」。" }
    ]
  },
  "western_conning_creek_coast": {
    "theme": "field",
    "size": [100, 70],
    "note": "镇西口出城后沿上层土路向西。先下入口南侧第一段石阶可见葡萄农，再沿葡萄园层层往下，从西南沙地进入东赛砂道。存档点以北分两层海滩：从上方海滩下短阶、沿左侧崖脚绕进月与太阳洞窟；从下方海滩的长石阶走到木码头，乘独木舟向东到小岛，上岸取狙击手环。",
    "zones": [
      {"kind": "water", "poly": [[70, 25], [84, 25], [92, 21], [94, 30], [89, 33], [88, 35], [90, 39], [72, 39], [61, 37], [62, 33], [68, 32]], "label": "海湾", "labelAt": [73, 36]},
      {"kind": "sand", "rect": [72, 16, 14, 10], "label": "上方海滩"},
      {"kind": "sand", "rect": [56, 22, 13, 10], "label": "下方海滩"},
      {"kind": "sand", "poly": [[88, 35], [91, 32], [98, 32], [99, 37], [96, 41], [91, 40]], "label": "小岛", "labelAt": [96, 39]},
      {"kind": "farm", "rect": [36, 48, 45, 11], "label": "葡萄园"},
      {"kind": "house", "rect": [82, 40, 8, 5]}
    ],
    "paths": [
      {"kind": "main", "pts": [[96, 44], [76, 44], [55, 44], [49, 44], [49, 50], [61, 50], [61, 58], [41, 58], [34, 61], [25, 65], [18, 65], [4, 65]], "smooth": false, "route": {"from": "康宁湾西口", "to": "西南东赛砂道出口", "steps": ["向西离开城镇，沿入口土路走到葡萄园上方。", "经石阶逐层下行，沿最下面的山坡小路绕到西南沙地。", "从沙地向左离开，进入东赛砂道。"], "sources": [{"label": "实机 · 00:02–00:19 出城、葡萄园阶梯和东赛砂道", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=2"}]}},
      {"kind": "stairs", "pts": [[76, 44], [76, 50]], "label": "葡萄园阶梯",
        "route": {
          "from": "康宁湾西口／海道入口",
          "to": "阶梯下的葡萄园",
          "steps": ["从康宁湾西口进入西康宁湾海道", "在入口附近的民房西侧找到下行阶梯", "下阶梯即达葡萄园，葡萄农就在园中"],
          "sources": [{"label": "实机 · 00:08–00:12 入口土路下石阶", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=24&t=8"}, {"label": "幻幻0v0 · 26:11–26:16 经过入口木屋下葡萄园", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=118&t=1571"}, {"label": "ArrPeeGeeZ · 港湾之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_50.html"}, {"label": "ArrPeeGeeZ · 康宁湾", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_28.html"}]
        }
      },
      {"kind": "minor", "pts": [[61, 58], [71, 58], [81, 58]], "label": "葡萄园最下一排向东", "smooth": false},
      {"kind": "minor", "pts": [[18, 65], [18, 61], [18, 57]]},
      {"kind": "main", "pts": [[55, 44], [54, 31], [54, 24], [60, 22], [69, 24], [70, 18], [83, 18], [83, 10], [83, 5]]},
      {"kind": "minor", "pts": [[83, 10], [83, 22], [89, 22]], "label": "北口南侧的上方海滩"},
      {"kind": "stairs", "pts": [[69, 24], [62, 29], [68, 32]], "label": "下长石阶到木码头", "smooth": false, "route": {"from": "上层崖边岔路", "to": "下方海滩木码头", "steps": ["沿崖边到长石阶顶端。", "下石阶后沿沙地右行，找到有立灯的木码头。"], "sources": [{"label": "实机 · 17:08–17:15 下长石阶到海滩木码头", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=1028"}]}},
      {"kind": "boat", "pts": [[68, 32], [71, 34], [79, 36], [85, 36], [88, 35]], "label": "划船向东到小岛码头", "smooth": false,
        "route": {
          "to": "海湾东岸小岛码头",
          "steps": ["从通往北口的海滩岔路去下方的码头。", "乘独木舟向东，在另一端的小岛码头上岸；沿岸边短路取狙击手环。"],
          "sources": [{"label": "实机 · 17:12–17:28 从下方木码头划船、上岛开狙击手环箱", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=1032"}, {"label": "桀呐 · 西康宁湾海道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Game8 · 西康宁湾海道实图", "url": "https://game8.jp/octopathtraveler2/515156"}],
          "from": "下方海滩码头",
          "mode": "乘独木舟"
        }
      },
      {"kind": "minor", "pts": [[83, 22], [75, 22]], "label": "上方海滩向西"},
      {"kind": "hidden", "pts": [[75, 22], [60, 22], [25, 22], [25, 16]], "label": "海滩左侧隐路通月与太阳洞窟", "smooth": false,
        "route": {
          "to": "月与太阳洞窟入口",
          "steps": ["从北口南侧的上层岔路下短石阶来到沙滩。", "沿沙滩向左走，贴着岩壁穿过被近景挡住的陆路。", "走到两盏灯照亮的洞门，向北进洞。"],
          "sources": [{"label": "幻幻0v0 · 29:18–29:36 下短石阶向西沿沙滩进洞", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=118&t=1758"}, {"label": "桀呐 · 西康宁湾海道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Game8 · 西康宁湾海道实图", "url": "https://game8.jp/octopathtraveler2/515156"}, {"label": "ArrPeeGeeZ · 西康宁湾海道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-cleric.html"}],
          "from": "北口南侧上方海滩"
        }
      },
      {"kind": "minor", "pts": [[88, 35], [95, 36]], "label": "小岛上岸取狙击手环", "smooth": false, "route": {"from": "小岛西侧木码头", "to": "狙击手环宝箱", "steps": ["靠近小岛西侧的带灯木码头并上岸。", "沿沙地向右走到岛上宝箱。"], "sources": [{"label": "实机 · 17:23–17:30 上岛开箱", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=1043"}]}},
      {"kind": "minor", "pts": [[49, 50], [38, 50]], "smooth": false, "label": "葡萄园上方横路向西的尽头"},
      {"kind": "minor", "pts": [[76, 50], [61, 50]], "smooth": false, "label": "葡萄农旁横路接回西侧岔路"}
    ],
    "pois": [
      {"kind": "exit", "at": [96, 44], "to": "conning_creek", "label": "往康宁湾", "dir": "东", "lp": "b"},
      {"kind": "exit", "at": [4, 65], "to": "hinoeuma/eastern_sai_sands", "label": "往东赛砂道", "dir": "西南", "lp": "t"},
      {"kind": "exit", "at": [83, 5], "to": "northern_conning_creek_coast", "label": "往北康宁湾海道", "dir": "北", "lp": "t"},
      {"kind": "exit", "at": [25, 16], "to": "cavern_of_the_moon_and_sun", "label": "月与太阳洞窟", "dir": "北", "lp": "t"},
      {"kind": "npc", "at": [83, 46], "label": "商人", "npc": [1], "lp": "t"},
      {"kind": "npc", "at": [76, 50], "label": "葡萄农", "npc": [0], "lp": "l"},
      {"kind": "chest", "at": [81, 58], "tr": [0], "lp": "l", "note": "葡萄园最下一排的右端。"},
      {"kind": "chest", "at": [18, 57], "tr": [1], "lp": "t"},
      {"kind": "chest", "at": [89, 22], "tr": [2], "lp": "r"},
      {"kind": "ship", "at": [68, 32], "label": "码头", "lp": "l"},
      {"kind": "chest", "at": [95, 36], "tr": [3], "lp": "t"},
      {"kind": "ship", "at": [88, 35], "label": "小岛码头", "lp": "b"},
      {"kind": "save", "at": [55, 44], "label": "存档点", "lp": "b"}
    ],
    "crossings": [
      {"at": [60, 22], "over": 4, "under": 9, "labelAt": [51, 17], "drawBelow": true, "note": "洞窟小径从上层崖道下方经过。"}
    ]
  },
  "cavern_of_the_moon_and_sun": {
    "theme": "cave",
    "size": [100, 70],
    "note": "从南口进入，存档点正北分路。左路为空的死胡同；右路先向东再折北，沿蜡烛路右转、到东南端取叶币。回十字路口继续向北，西转进入黑暗区。较隐蔽的南向下楼路折向东，在原主路下穿过，尽头取得强力腰带。另走西向楼梯，到上层可去西侧取光之精灵石；剧情主路经过倒柱再向北登石阶，抵达有光束照入的圆形平台。在平台切换昼夜，调查蓝色光点。",
    "zones": [
      {"kind": "room", "rect": [32, 57, 29, 11], "label": "入口"},
      {"kind": "room", "rect": [49, 20, 26, 16], "label": "黑暗区"},
      {"kind": "plaza", "circle": [53, 6, 5.5], "label": "最深处圆形平台", "labelAt": [53, 1.5]},
      {"kind": "room", "rect": [76, 31, 20, 23], "label": "蜡烛路"},
      {"kind": "room", "rect": [10, 11, 29, 13]}
    ],
    "paths": [
      {"kind": "main", "pts": [[48, 68], [48, 60], [63, 60], [63, 42], [71, 37]], "smooth": false},
      {"kind": "minor", "pts": [[71, 37], [76, 37], [91, 37], [91, 54]], "label": "沿蜡烛路右转", "smooth": false},
      {"kind": "main", "pts": [[76, 37], [76, 31], [76, 23], [58, 23]], "label": "向北进入黑暗区", "smooth": false},
      {"kind": "stairs", "pts": [[58, 23], [51, 19], [44, 19], [44, 13]], "label": "西向台阶到上层"},
      {"kind": "main", "pts": [[44, 13], [50, 13], [53, 13]], "label": "上层沿倒柱走到平台台阶前"},
      {"kind": "minor", "pts": [[44, 13], [25, 13], [25, 20]], "label": "上层向西，再向南取光之精灵石", "smooth": false},
      {"kind": "stairs", "pts": [[58, 23], [55, 23], [55, 31], [62, 33], [72, 33], [76, 31], [85, 31], [89, 29], [89, 24]], "label": "隐蔽南阶、下层横道与宝箱前短阶", "smooth": false,
        "route": {
          "from": "黑暗区阶梯分岔",
          "to": "强力腰带宝箱",
          "steps": ["从入口右路走到蜡烛路口，直向北再向西进黑暗区。", "走石拱旁向南下行的隐蔽楼梯，在下层折向东穿过主路下方。", "走到两边有火把的短阶，登上去打开红箱，取得强力腰带。"],
          "sources": [{"label": "幻幻0v0 · 下层暗道与腰带开箱（33:28–33:41）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=118&t=2008"}, {"label": "ArrPeeGeeZ · 月与太阳洞窟", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-cleric.html"}]
        }
      },
      {"kind": "minor", "pts": [[48, 60], [35, 60], [35, 45]], "label": "存档点西北侧死路", "smooth": false},
      {"kind": "minor", "pts": [[71, 37], [65, 37]], "label": "蜡烛路口向西的小死路"},
      {"kind": "stairs", "pts": [[53, 13], [53, 6]], "badgeAt": [56.5, 11], "label": "登石阶到光束照入的圆形平台", "smooth": false, "route": { "from": "上层黑暗通道的石阶前", "to": "最深处的圆形平台", "steps": ["经过倒柱所在的上层，沿黑暗通道走到平台下的石阶。", "上阶进入圆形平台。交汇篇推进到此时，切换昼夜并调查蓝色光点。"], "sources": [{"label": "锁屏怪Channel · 石阶和圆形平台（27:30–27:42）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=61&t=1650"}, {"label": "锁屏怪Channel · 交汇篇抵达圆台（43:42–43:54）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=61&t=2622"}] } }
    ],
    "pois": [
      {"kind": "exit", "at": [48, 68], "to": "western_conning_creek_coast", "label": "入口", "lp": "r"},
      {"kind": "landmark", "at": [76, 37], "label": "路口", "lp": "b"},
      {"kind": "chest", "at": [91, 54], "tr": [0], "lp": "l"},
      {"kind": "save", "at": [48, 60], "label": "存档点", "lp": "b", "note": "入口处存档点；从这里起有两条路向北，左（西北）路是空的死胡同，右（东北）路才是正路。"},
      {"kind": "chest_red", "at": [89, 24], "tr": [1], "lp": "r", "note": "下层横道东端，登两侧有火把的短阶后开红箱。"},
      {"kind": "chest", "at": [25, 20], "tr": [2], "lp": "l"},
      {"kind": "danger", "at": [59, 26], "label": "胖凯特等出没", "lp": "r"},
      {"kind": "stairs", "at": [44, 19], "label": "西向楼梯", "lp": "b"},
      {"kind": "landmark", "at": [50, 13], "label": "倒塌的石柱", "lp": "r"},
      {"kind": "landmark", "at": [53, 6], "label": "蓝色光点（昼夜切换）", "lp": "r"}
    ],
    "crossings": [
      {"at": [76, 31], "over": 2, "under": 6, "drawBelow": true, "note": "暗道从主路下方穿过", "labelAt": [73, 43]}
    ],
    "junctions": [
      {"label": "A", "at": [48, 60], "roads": [0, 7], "labelAt": [42, 54], "note": "北去两路。西北是死路，取东侧正路。"},
      {"label": "B", "at": [58, 23], "roads": [2, 3, 6], "labelAt": [62, 18], "note": "西向台阶上层通精灵石与平台；南向隐蔽阶梯下去通强力腰带。"}
    ]
  }
});

OT2.addDetail("harborlands", {
  "conning_creek": {
    "theme": "town",
    "size": [100, 70],
    "note": "分城镇、港口、郊外三部分。城镇西口接西康宁湾海道，中央广场北面长楼梯通卫兵队基地。沿主街向西，绕过篷车摊向北切进渔港。经过港口住宅、弯阶和一对火盆，向东沿沙滩走到渔获与长木栈桥，向西北沿沙嘴走到底可见彩虹玻璃瓶宝箱。去海神洞窟时，从长木栈桥外侧换独木舟，靠对岸短木码头后步行到石拱洞口。城镇东口通郊外，林间岔路北上墓地，东行至烧毁的旧居；从旧居左侧绕后，到箱旁右转进岩壁隐口，下折返砖阶进入书房。",
    "zones": [
      { "kind": "water", "poly": [[64, 0], [100, 0], [100, 35], [79, 35], [68, 33], [62, 18], [61, 9]] },
      { "kind": "sand", "poly": [[54, 2], [64, 0], [66, 10], [70, 17], [72, 24], [73, 28], [71, 33], [66, 34], [56, 22]], "label": "港口海滩", "labelAt": [62, 20] },
      { "kind": "sand", "poly": [[83, 14], [88, 8], [95, 6], [99, 8], [99, 16], [95, 18], [88, 20], [86, 19], [87, 16]], "label": "海神洞窟岛岸", "labelAt": [91, 5] },
      { "kind": "grass", "poly": [[88, 14], [91, 9], [95, 7], [98, 8], [99, 14], [94, 17], [89, 18]] },
      { "kind": "deck", "rect": [71, 27, 8, 3] },
      { "kind": "deck", "rect": [78, 26, 3, 7] },
      { "kind": "deck", "rect": [85.5, 18, 4, 2.5] },
      { "kind": "building", "rect": [36, 11, 13, 7], "label": "卫兵队基地" },
      { "kind": "house", "rect": [48, 24, 8, 6] },
      { "kind": "house", "rect": [50, 10, 5, 5] },
      { "kind": "building", "rect": [22, 28, 10, 7], "label": "杂货店" },
      { "kind": "deck", "rect": [13, 22, 6, 5] },
      { "kind": "building", "rect": [12, 48, 10, 7], "label": "旅店" },
      { "kind": "building", "rect": [12, 58, 10, 8], "label": "药师公会" },
      { "kind": "building", "rect": [36, 50, 12, 8], "label": "酒馆" },
      { "kind": "house", "rect": [26, 52, 8, 6] },
      { "kind": "plaza", "circle": [38, 40, 5], "label": "广场" },
      { "kind": "plaza", "circle": [44, 64, 4], "label": "市场" },
      { "kind": "grass", "rect": [62, 40, 38, 30], "label": "郊外" },
      { "kind": "field", "rect": [72, 42, 12, 9], "label": "墓地" },
      { "kind": "house", "rect": [82, 58, 9, 7], "label": "烧毁的旧居" },
      { "kind": "room", "rect": [94, 62, 6, 7], "label": "书房" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 44], [12, 43], [20, 42], [30, 41], [38, 40], [48, 42], [56, 40]], "smooth": false },
      { "kind": "stairs", "pts": [[38, 40], [41, 29], [44, 18]], "label": "通往卫兵队基地的楼梯" },
      { "kind": "minor", "pts": [[41, 29], [52, 29]], "label": "楼梯右侧民居" },
      { "kind": "minor", "pts": [[20, 42], [26, 35]] },
      { "kind": "minor", "pts": [[26, 35], [18, 32], [16, 25]], "label": "杂货店后方左侧小平台" },
      { "kind": "minor", "pts": [[20, 42], [10, 46], [8, 56], [12, 60]], "label": "旅店南侧" },
      { "kind": "minor", "pts": [[20, 42], [23, 46]] },
      { "kind": "minor", "pts": [[30, 41], [30, 52]] },
      { "kind": "minor", "pts": [[38, 40], [42, 49]] },
      { "kind": "minor", "pts": [[48, 42], [50, 58], [44, 64]], "label": "酒馆南侧市场" },
      {
        "kind": "main",
        "pts": [[12, 43], [9, 39], [9, 30], [9, 23], [9, 15], [14, 6], [37, 5], [47, 5], [56, 16], [57, 21], [61, 24], [66, 28]],
        "label": "城镇北路（往港口）",
        "route": {
          "from": "城镇西侧主路",
          "to": "港口海滩与渔获点",
          "steps": [
            "从中央广场向西走下石阶，沿城镇西侧主街走到篷车摊，贴摊位左边向北切进渔港。",
            "走过住宅前的弯阶，穿过一对火盆，向东经木箱走到渔获。木栈桥从沙滩东缘向外伸出。",
            "白天在渔获旁找渔夫头领接任务；切到夜晚后，在渔获南侧等待偷鱼贼。"
          ],
          "sources": [
            { "label": "幻幻0v0 · 城镇西侧篷车摊切进渔港（17:58–18:12）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=43&t=1078" },
            { "label": "123注销 · 港口弯阶、双火盆到渔获（0:00–0:09）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=112&t=0" }
          ]
        }
      },
      { "kind": "minor", "pts": [[61, 24], [59, 18], [57, 12], [56, 5]], "label": "沿西北沙嘴到宝箱", "route": { "from": "港口火盆东侧的沙滩", "to": "彩虹玻璃瓶宝箱", "steps": ["从渔获往西回到沙滩岔口，再沿向西北伸出的沙嘴走到尽头。"], "sources": [{ "label": "幻幻0v0 · 步行到沙嘴宝箱（33:35–33:43）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=43&t=2015" }] } },
      { "kind": "main", "pts": [[66, 28], [71, 28.5], [79.5, 28.5]], "label": "沿海滩向东走上木栈桥", "smooth": false },
      { "kind": "boat", "pts": [[79.5, 28.5], [82, 27.5], [84, 23], [87, 19]], "badgeAt": [82, 24.5], "label": "乘独木舟到岛岸码头", "route": { "from": "康宁湾港口木栈桥的宽平台", "to": "海神洞窟岛岸短木码头", "mode": "乘独木舟", "steps": ["从海滩走到长木栈桥末端的宽平台，在外侧下水。", "划过开阔水面，到小岛向港口一侧的短木码头。靠上木台后下船，沿岛上小径去石拱洞口。"], "sources": [{ "label": "锁屏怪Channel · 栈桥下水与对岸上岸（7:10–7:40）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=430" }] } },
      { "kind": "main", "pts": [[56, 40], [61, 43], [66, 47], [72, 55], [76, 62], [79, 68], [86, 68], [86, 66]], "label": "城镇东口经林间到旧居", "route": { "from": "城镇主街东端", "to": "郊外烧毁的旧居正面", "steps": ["从卫兵队基地楼梯下的街面向东，经过卫兵进入郊外。", "沿林间土路经过向北去墓地的岔口，再向东走到旧居前的矮石墙。"], "sources": [{ "label": "普天之下 · 城镇东口到墓地前岔路（6:05–6:27）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=70&t=365" }, { "label": "普天之下 · 林间岔路到烧毁旧居（9:00–9:08）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=70&t=540" }] } },
      { "kind": "minor", "pts": [[72, 55], [75, 51], [77, 47], [85, 47]], "label": "林间岔路向北进墓地", "route": { "from": "郊外林间岔口", "to": "墓地", "steps": ["在林间开阔处转向北，沿墓道从两根石柱中间进墓地。"], "sources": [{ "label": "普天之下 · 郊外沿墓道入墓地（6:21–6:27）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=70&t=381" }] } },
      { "kind": "minor", "pts": [[86, 66], [81, 66], [80, 62], [79, 57], [82, 54], [90, 54]], "label": "从旧居左侧绕到屋后宝箱", "route": { "from": "烧毁旧居正门", "to": "火之精灵石（大）宝箱", "steps": ["从正门向左绕过房屋，沿屋后草地向右走，在枯树旁开箱。"], "sources": [{ "label": "普天之下 · 从旧居左侧绕后开箱（12:14–12:18）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=70&t=734" }] }, "smooth": false },
      { "kind": "hidden", "pts": [[90, 54], [94, 54], [97, 56]], "label": "沿屋后岩壁进隐口", "route": { "from": "旧居后方宝箱", "to": "洞内砖砌平台", "steps": ["从宝箱向右，穿过屋后右侧的岩壁隐口，到有天光的砖砌平台。", "贴墙走到右端，从两段折返砖阶下到书房。"], "sources": [{ "label": "普天之下 · 旧居后隐口、折返砖阶与书房（12:19–12:32）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=70&t=739" }] } },
      { "kind": "minor", "pts": [[87, 19], [88, 16], [90, 12], [96, 11]], "label": "上岸后走到海神洞窟" },
      { "kind": "stairs", "pts": [[97, 56], [92, 60], [96, 64], [97, 66]], "badgeAt": [92, 62], "label": "沿两段折返砖阶下到书房", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 44], "to": "western_conning_creek_coast", "label": "西口", "lp": "t" },
      { "kind": "exit", "at": [44, 18], "to": "guard_outpost", "label": "卫兵队基地", "dir": "东北", "lp": "r" },
      { "kind": "exit", "at": [96, 11], "to": "cavern_of_the_sea_god", "label": "海神洞窟", "lp": "l", "note": "随奥修特第2章「卡塔拉克塔篇」开放。由渔港长栈桥乘独木舟去对岸短木码头，上岸走小径到石拱洞口。" },
      { "kind": "save", "at": [38, 40], "label": "存档点", "lp": "b" },
      { "kind": "npc", "at": [45, 43], "label": "镇民（夜·摊位）", "npc": [3], "lp": "r" },
      { "kind": "chest", "at": [52, 29], "tr": [0], "lp": "l" },
      { "kind": "shop", "at": [27, 35], "label": "杂货店（兼卖装备）", "lp": "t" },
      { "kind": "npc", "at": [21, 39], "label": "杂货店旁卫兵", "npc": [1], "lp": "l" },
      { "kind": "chest", "at": [16, 25], "tr": [1], "lp": "l", "note": "需先击倒杂货店旁的卫兵。" },
      { "kind": "inn", "at": [16, 46], "label": "旅店", "npc": [8], "lp": "l" },
      { "kind": "hidden", "at": [23, 46], "label": "隐藏暴击戒指", "note": "郊外路上卫兵的情报：旅店旁木桶之间。", "lp": "b" },
      { "kind": "guild", "at": [12, 60], "label": "药师公会", "npc": [7], "lp": "r" },
      { "kind": "house", "at": [30, 52], "label": "克拉丽莎宅（通关后）", "npc": [10], "lp": "b" },
      { "kind": "tavern", "at": [42, 49], "label": "酒馆", "npc": [4, 5, 6, 11], "lp": "r" },
      { "kind": "npc", "at": [66, 28], "label": "渔夫头领（白天支线）", "npc": [0], "lp": "l", "note": "支线「偷鱼贼」委托人；夜晚他在酒馆，但不能接取任务。" },
      { "kind": "npc", "at": [69, 32], "label": "港口镇民", "npc": [9], "lp": "b" },
      { "kind": "chest", "at": [56, 5], "tr": [4], "lp": "r" },
      { "kind": "boss", "at": [69, 25], "label": "阿尔皮翁（挑衅）", "lp": "t" },
      { "kind": "ship", "at": [79.5, 28.5], "label": "港口长栈桥", "lp": "b" },
      { "kind": "npc", "at": [64, 45], "label": "郊外路上卫兵", "npc": [2], "lp": "b" },
      { "kind": "npc", "at": [77, 47], "label": "冷漠少女（墓地）", "lp": "t" },
      { "kind": "chest", "at": [85, 47], "tr": [2], "lp": "t" },
      { "kind": "chest", "at": [90, 54], "tr": [3], "lp": "l" },
      { "kind": "npc", "at": [81, 48], "label": "克拉丽莎夫人（支线）", "lp": "b", "note": "完成奥斯瓦尔德全篇剧情后，在墓地丈夫的墓碑前接取「克拉丽莎夫人的下一章」。" },
      { "kind": "landmark", "at": [72, 27], "label": "渔获（偷鱼贼出现处）", "lp": "t", "note": "接取支线后切夜，在渔获南面等待至少约 2 分钟。偷鱼贼出现后将其击晕。" },
      { "kind": "ship", "at": [87, 19], "label": "岛岸短木码头", "lp": "l" },
      {"kind": "landmark", "at": [8, 15], "label": "城镇西北渔港入口", "lp": "r"},
      {"kind": "landmark", "at": [61, 43], "label": "城镇东口往郊外", "lp": "t"},
      {"kind": "boss", "at": [97, 66], "label": "克拉丽莎夫人", "lp": "t", "note": "奥斯瓦尔德第 3 章，沿屋后隐口下折返砖阶，在书房进行剧情战。" },
      {"kind": "landmark", "at": [57, 21], "label": "港口双火盆", "lp": "l"}
    ],
    "sources": [{"label": "Game8 · 康宁湾、渔港、郊外实机地图", "url": "https://game8.jp/octopathtraveler2/515156"}, {"label": "桀呐 · 康宁湾、渔港与郊外", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "锁屏怪Channel · 港口到海神洞窟岛岸（7:10–7:40）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=430"}]
  },
  "guard_outpost": {
    "theme": "castle",
    "size": [120, 70],
    "note": "从南门进基地，壁炉右边是第一箱。向西至楼梯，上二楼后沿走廊向东，第二间与最东端房间各有一箱。走廊中段北上有上下层分岔：从楼梯下穿过到小客厅取卫兵帽；上楼到存档点，顶层右墙暗道尽头有 7200 叶，存档点往北是队长室。",
    "zones": [
      {"kind": "room", "rect": [14, 54, 72, 13], "label": "一楼大厅"},
      {"kind": "room", "rect": [15, 24, 76, 27], "label": "二楼走廊"},
      {"kind": "room", "rect": [59, 21, 16, 8], "label": "小客厅"},
      {"kind": "room", "rect": [45, 5, 31, 13], "label": "顶层"}
    ],
    "paths": [
      {"kind": "main", "pts": [[64, 68], [64, 59], [20, 59], [20, 47]], "smooth": false},
      {"kind": "minor", "pts": [[64, 59], [82, 59]], "label": "壁炉右侧", "smooth": false},
      {"kind": "minor", "pts": [[58, 41], [58, 32], [58, 27], [65, 27], [65, 24]], "label": "从北向走廊楼梯下穿过", "smooth": false,
        "route": {
          "from": "二楼北向走廊",
          "to": "小客厅",
          "steps": ["从二楼横走廊转向北。", "在楼梯下方继续往前，到小客厅的壁炉前取卫兵帽。"],
          "sources": [{"label": "桀呐 · 卫兵队基地（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 卫兵队基地", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_9.html"}, {"label": "Game8 · 卫兵队基地实图", "url": "https://game8.jp/octopathtraveler2/515156"}]
        }
      },
      {"kind": "stairs", "pts": [[20, 47], [20, 41], [26, 41]], "label": "上2F", "smooth": false},
      {"kind": "main", "pts": [[26, 41], [36, 41], [48, 41], [58, 41], [76, 41]], "label": "二楼走廊（一路往东）", "smooth": false},
      {"kind": "minor", "pts": [[36, 41], [36, 35]], "label": "第一个房间", "smooth": false},
      {"kind": "minor", "pts": [[48, 41], [48, 35]], "label": "第二间房：卫兵铠甲", "smooth": false},
      {"kind": "main", "pts": [[58, 41], [58, 36]], "smooth": false, "label": "北向走廊"},
      {"kind": "stairs", "pts": [[58, 36], [71, 36], [71, 30], [58, 32], [48, 31], [48, 14]], "label": "上顶层", "smooth": false},
      {"kind": "main", "pts": [[48, 14], [55, 14], [59, 14]], "smooth": false},
      {"kind": "hidden", "pts": [[59, 14], [72, 14], [78, 14], [78, 22], [73, 22]], "label": "顶层东墙暗道（7200叶）", "smooth": false,
        "route": {
          "from": "顶层存档点",
          "to": "暗道尽头宝箱",
          "steps": ["沿铺蓝毯的楼梯上到存档点，从上层走廊往右进入东墙暗道。", "沿暗道下到有三座拱门和地毯的小室，从中间的拱门内开红箱，取得 7200 叶。"],
          "sources": [{"label": "水子哥 · 20:41–21:09 楼梯两层走法与暗道红箱", "url": "https://www.bilibili.com/video/BV16k4y1U7yc/?t=1241"}, {"label": "桀呐 · 卫兵队基地（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      {"kind": "main", "pts": [[59, 14], [59, 6]], "smooth": false},
      {"kind": "minor", "pts": [[76, 41], [86, 41], [86, 34], [80, 34]], "label": "走廊东端房间", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [64, 68], "to": "conning_creek", "label": "入口", "dir": "南", "lp": "r"},
      {"kind": "chest", "at": [82, 59], "tr": [0], "lp": "t"},
      {"kind": "chest", "at": [65, 24], "tr": [3], "lp": "r", "note": "小客厅壁炉前。"},
      {"kind": "stairs", "at": [20, 47], "label": "楼梯", "lp": "r"},
      {"kind": "stairs", "at": [26, 41], "label": "2F", "lp": "r"},
      {"kind": "chest", "at": [48, 35], "tr": [1], "lp": "l", "note": "桌子与武器架旁。"},
      {"kind": "chest", "at": [80, 34], "tr": [2], "lp": "r"},
      {"kind": "stairs", "at": [58, 36], "label": "楼梯", "lp": "l"},
      {"kind": "stairs", "at": [48, 14], "label": "顶层", "lp": "r"},
      {"kind": "save", "at": [55, 14], "label": "存档点", "lp": "t"},
      {"kind": "chest_red", "at": [73, 22], "tr": [4], "lp": "l", "note": "从上层东墙暗道进入，红箱在中间拱门内。"},
      {"kind": "boss", "at": [59, 6], "label": "斯坦瓦队长", "lp": "r"}
    ],
    "crossings": [
      {"at": [58, 32], "over": 8, "under": 2, "labelAt": [40, 23], "note": "楼梯上下分层"}
    ]
  },
  "cavern_of_the_sea_god": {
    "theme": "cave",
    "size": [100, 70],
    "note": "从康宁湾港口渡水到岛岸，沿小径进入石拱洞口，进洞后全程步行。存档前右侧支路有荔枝宝箱。存档后右转上宽石阶，到吊桥前先从大岩柱右侧沿隐路绕到有天光的岩台取野兔之盾。回岔路，沿横向吊桥向西。绕石柱的北侧岔路通高台宝箱。南下长石阶后向西取 6000 叶，向东沿洞底岸边到阿尔皮奥妮的营火，再从营火向北步行穿过浅滩到吊桥下方的岩台找卵。",
    "zones": [
      {"kind": "room", "rect": [59, 50, 39, 18], "label": "洞内入口"},
      {"kind": "water", "poly": [[54, 19], [64, 20], [75, 23], [78, 29], [77, 37], [72, 46], [74, 53], [67, 58], [55, 56], [49, 50], [49, 42], [51, 35], [51, 27]]},
      {"kind": "rock", "poly": [[77, 19], [81, 18], [83, 23], [83, 30], [77, 31], [74, 27]], "label": "大岩柱", "labelAt": [72, 22]},
      {"kind": "room", "poly": [[56, 6], [62, 5], [67, 8], [66, 13], [58, 13], [54, 10]], "label": "透入天光的岩台", "labelAt": [58, 3]},
      {"kind": "water", "poly": [[1, 62], [12, 60], [24, 60], [37, 57], [45, 58], [50, 61], [53, 67], [48, 70], [1, 70]]},
      {"kind": "rock", "rect": [25, 14, 8, 9], "label": "石柱"},
      {"kind": "room", "rect": [49, 53, 10, 8]},
      {"kind": "room", "poly": [[57, 42], [61, 40], [68, 40], [71, 42], [70, 47], [65, 49], [58, 48], [56, 46]], "label": "卵所在岩台", "labelAt": [63, 43]}
    ],
    "paths": [
      {"kind": "main", "pts": [[73, 68], [73, 60]], "route": {"from": "康宁湾渔港对岸的石拱洞口", "to": "洞内第一道岔路", "steps": ["在渔港对岸的石拱门进洞。", "沿入口陆路向北到火把旁的岔路，右边是荔枝支路。"], "sources": [{"label": "锁屏怪Channel · 10:42–10:50 进入洞口后沿岸步行", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=642"}]}},
      {"kind": "minor", "pts": [[73, 60], [78, 55], [83, 52], [92, 52]], "label": "存档前沿火把右侧到宝箱", "route": {"from": "洞口内第一处岔路", "to": "荔枝宝箱", "steps": ["入洞走到第一处岔路，向右沿火把照亮的路绕过岩角，在路尽头开箱。", "沿原路回岔口，再向北去存档点。"], "sources": [{"label": "锁屏怪Channel · 进洞右转开荔枝宝箱（10:48–10:52）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=648"}]}},
      {"kind": "main", "pts": [[73, 60], [73, 47]], "route": {"from": "洞口第一个岔路", "to": "存档点", "steps": ["从岔路沿右岸主路继续向北。", "走到宽石阶左下方，在火把旁存档。"], "sources": [{"label": "锁屏怪Channel · 10:53 返回岔路及 11:33 抵达存档点", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=653"}]}},
      {"kind": "stairs", "pts": [[80, 47], [80, 42], [80, 34]], "label": "存档后上石阶到吊桥前", "route": { "from": "存档点右侧石阶下", "to": "吊桥前的岔路", "steps": ["在存档点右侧找到火把旁的宽石阶。", "上楼沿洞内陆路到大岩柱前，左侧通横向吊桥；右侧绕岩柱可取野兔之盾。"], "sources": [{"label": "锁屏怪Channel · 存档点右侧上石阶（11:36–11:40）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=696"}] } },
      {"kind": "hidden", "pts": [[80, 34], [85, 34], [85, 14], [81, 10], [67, 10], [61, 9]], "label": "桥前从大岩柱右侧绕到岩台",
        "route": {
          "from": "吊桥前大岩柱旁",
          "to": "野兔之盾宝箱",
          "steps": ["从存档点右侧上石阶，保留吊桥在左手边，从大岩柱右侧钻进狭窄的暗道。", "穿过被岩石遮住的路段，到有天光的小岩台开箱。沿原路回岔路，再向西过桥。"],
          "sources": [{"label": "锁屏怪Channel · 石柱右侧暗道到岩台（11:39–11:47）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=699"}, {"label": "桀呐 · 海神洞窟（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Game8 · 海神洞窟实图", "url": "https://game8.jp/octopathtraveler2/515156"}]
        }
      },
      {"kind": "bridge", "pts": [[80, 34], [62, 34]], "badgeAt": [70, 30.5], "label": "沿吊桥横向过至西侧", "smooth": false, "route": {"from": "大岩柱前岔路", "to": "吊桥西端火把", "steps": ["从岔路朝左到木吊桥上。", "向西跨过下方水面，到桥头的火把后接石路。"], "sources": [{"label": "锁屏怪Channel · 12:57–13:03 向西过吊桥", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=777"}]}},
      {"kind": "hidden", "pts": [[30, 30], [18, 30], [18, 13], [32, 13], [36, 17]], "label": "火把路向北绕石柱到岩台", "route": {"from": "横吊桥以西的火把路", "to": "治愈葡萄串宝箱", "steps": ["在火把旁朝北进入石柱左侧窄道，转向右，从岩柱遮挡处穿到小岩台开箱。", "沿原路返回火把路，继续向南下楼。"], "sources": [{"label": "锁屏怪Channel · 石柱后宝箱（14:22–14:29）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=862"}]}},
      {"kind": "main", "pts": [[62, 34], [59, 29], [55, 26], [45, 23], [30, 30]], "route": {"from": "桥西头的火把", "to": "岩柱岔路", "steps": ["下桥向西沿岩壁走，经过照明火把。", "到可向北绕石柱的岔口。主路在此继续向南下楼。"], "sources": [{"label": "锁屏怪Channel · 13:01 离开吊桥至火把路，14:22 石柱岔口", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=781"}, {"label": "锁屏怪Channel · 14:22 岔路向北绕石柱", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=862"}]}},
      {"kind": "stairs", "pts": [[30, 30], [30, 43], [30, 52]], "label": "南下楼梯", "route": {"from": "横吊桥以西的岩柱岔路", "to": "下层岸边岔路", "steps": ["沿宽石阶向南下到洞底。", "阶梯底向左是 6000 叶，向右沿岸到营火。"], "sources": [{"label": "锁屏怪Channel · 15:24–15:26 长石阶底的岔路", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=924"}]}},
      {"kind": "minor", "pts": [[30, 52], [23, 55], [9, 55]], "label": "楼梯底部沿水边向西", "route": {"from": "南下楼梯底部", "to": "6000 叶宝箱", "steps": ["下楼向左，沿洞底水边的湿沙走到亮着灯的岩壁下开箱，再沿原路返回。"], "sources": [{"label": "锁屏怪Channel · 楼梯底左转开 6000 叶宝箱（15:27–15:33）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=927"}]}},
      {"kind": "main", "pts": [[30, 52], [44, 52], [54, 52], [60, 50], [63, 46]],
        "route": {
          "to": "阿尔皮奥妮与卵",
          "steps": ["下楼后向东到营火，听阿尔皮奥妮说明卡塔拉克塔的遭遇。", "从营火向北，沿露出水面的低石道走到吊桥下方的浅滩岩台，靠近卵推进剧情。"],
          "sources": [{"label": "锁屏怪Channel · 19:37–19:46 从营火步行到卵所在岩台", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=1177"}, {"label": "锁屏怪Channel · 洞底沿岸分支及营火（15:24–15:38）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=27&t=924"}, {"label": "桀呐 · 海神洞窟（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Game8 · 海神洞窟实图", "url": "https://game8.jp/octopathtraveler2/515156"}],
          "from": "南下楼梯底部"
        }
      },
      {"kind": "minor", "pts": [[73, 47], [80, 47]], "badgeAt": [76.5, 50.5], "label": "从存档点向右走到石阶"}
    ],
    "pois": [
      {"kind": "exit", "at": [73, 68], "to": "conning_creek", "label": "洞口（往康宁湾）", "dir": "南", "lp": "r"},
      {"kind": "chest", "at": [92, 52], "tr": [0], "lp": "l"},
      {"kind": "save", "at": [73, 47], "label": "存档点", "lp": "l"},
      {"kind": "chest", "at": [61, 9], "tr": [1], "lp": "t"},
      {"kind": "landmark", "at": [70, 34], "label": "吊桥", "lp": "b"},
      {"kind": "chest", "at": [36, 17], "tr": [2], "lp": "r"},
      {"kind": "landmark", "at": [45, 23], "label": "火把路", "lp": "t"},
      {"kind": "stairs", "at": [30, 44], "label": "南下楼梯", "lp": "l"},
      {"kind": "chest", "at": [9, 55], "tr": [3], "lp": "b"},
      {"kind": "landmark", "at": [63, 46], "label": "卵（最深处）", "lp": "l"},
      {"kind": "landmark", "at": [54, 52], "lp": "b", "label": "阿尔皮奥妮的营火"}
    ],
    "junctions": [
      {"label": "A", "at": [80, 34], "roads": [3, 4, 5], "labelAt": [89, 39], "note": "北侧暗道取野兔之盾，正路从吊桥跨到西侧。"},
      {"label": "B", "at": [30, 52], "roads": [8, 9, 10], "labelAt": [34, 57], "note": "向西取 6000 叶；向东去营火。"}
    ]
  }
});

OT2.addDetail("harborlands", {
  "roque_island_anchorage": {
    "theme": "port",
    "size": [100, 70],
    "note": "由南侧外海停泊码头上岸，经过砖石路、存档点和办公室。北侧岔路往东下长石阶，在湾南码头换小船。先向东离岸，再向北、向西靠第二码头，上岸取 22000 叶。回船沿岩石间水道北上，转西到瀑布旁第三码头，上岸爬长梯到砖拱内取察知项链。西北主陆路经过左侧围栏小路的葡萄串，再到进城前岔路，两条陆路均通洛克岛城镇。",
    "zones": [
      {"kind": "water", "poly": [[49, 23], [55, 20], [69, 17], [82, 18], [100, 21], [100, 47], [98, 62], [85, 65], [77, 59], [77, 51], [74, 50], [73, 47], [76, 45], [76, 41], [80, 39], [80, 36], [74, 34], [76, 30], [68, 28], [57, 31], [50, 29]], "label": "海湾", "labelAt": [94, 28]},
      {"kind": "deck", "rect": [79, 59, 17, 5], "label": "出航码头"},
      {"kind": "building", "rect": [27, 40, 12, 8], "label": "办公室"},
      {"kind": "cliff", "poly": [[50, 13], [63, 15], [68, 19], [57, 22], [52, 24], [48, 22]], "label": "瀑布旁砖拱", "labelAt": [58, 15]},
      {"kind": "cliff", "poly": [[91, 36], [94, 32], [98, 32], [100, 35], [98, 40], [94, 42]], "label": "湾中岩石", "labelAt": [95, 38]},
      {"kind": "deck", "rect": [71, 47, 6, 5]},
      {"kind": "deck", "rect": [77, 39, 5, 4]},
      {"kind": "deck", "rect": [49, 24, 5, 4]}
    ],
    "paths": [
      {"kind": "main", "pts": [[94, 62], [70, 62], [70, 53], [61, 53], [53, 49], [53, 40], [59, 33]], "label": "砖石路", "smooth": false},
      {"kind": "main", "pts": [[59, 33], [50, 33], [40, 27], [27, 27], [27, 18], [27, 11]], "label": "砖石路向西北，通两个进城出口", "smooth": false},
      {"kind": "minor", "pts": [[53, 49], [43, 49], [40, 47]], "smooth": false},
      {"kind": "hidden", "pts": [[53, 40], [46, 38], [43, 32]], "label": "办公室后崖边", "smooth": false},
      {"kind": "minor", "pts": [[27, 18], [14, 18], [12, 15]], "label": "西侧房间围栏缺口", "smooth": false},
      {"kind": "stairs", "pts": [[59, 33], [67, 33], [68, 37], [68, 45], [70, 48], [74, 50]], "label": "北侧岔路往东下长石阶到码头", "smooth": false},
      {"kind": "boat", "pts": [[74, 50], [86, 50], [86, 43], [80, 41]], "label": "先向东驶离湾南码头，再绕向第二码头", "smooth": false,
        "route": {
          "from": "东侧海湾码头",
          "to": "海湾中段的第二个码头",
          "steps": ["走港口北侧岔路的东支，下长石阶到海湾南侧码头。", "乘独木舟先向东离岸，再转北，最后向西靠第二个码头。", "上岸向前几步，打开崖脚宝箱取 22000 叶。"],
          "mode": "乘独木舟",
          "sources": [{"label": "幻幻0v0 · 湾南码头到第二码头（3:56–4:08）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=95&t=236"}, {"label": "ArrPeeGeeZ · 洛克岛停泊所", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_21.html"}]
        }
      },
      {"kind": "boat", "pts": [[80, 41], [85, 40], [87, 34], [87, 27], [81, 24], [68, 24], [59, 26], [52, 26]], "label": "经岩间水道北上，再西转到瀑布旁码头", "smooth": false,
        "route": {
          "from": "第二处码头",
          "to": "第三处码头",
          "steps": ["回独木舟，从第二码头向东驶离岸边，沿岩石间的水道向北。", "绕过岩角向西，贴着崖壁划到瀑布旁的第三码头。", "上岸直爬长梯，在顶端砖拱内开箱取得察知项链。"],
          "mode": "乘独木舟",
          "sources": [{"label": "幻幻0v0 · 第二码头至察知项链开箱（5:27–5:48）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=95&t=327"}, {"label": "ArrPeeGeeZ · 洛克岛停泊所", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_21.html"}]
        }
      },
      {"kind": "ladder", "pts": [[52, 26], [50, 24], [50, 13]], "smooth": false, "label": "瀑布旁长梯直通砖拱"},
      {"kind": "minor", "pts": [[80, 41], [77, 40], [77, 36]], "label": "第二个码头上岸到崖脚宝箱", "smooth": false},
      {"kind": "main", "pts": [[27, 11], [16, 11], [16, 3]], "label": "进城西口", "smooth": false},
      {"kind": "main", "pts": [[27, 11], [38, 11], [38, 3]], "label": "进城东口", "smooth": false}
    ],
    "pois": [
      {"kind": "ship", "at": [94, 62], "to": "sundering_sea/anchorage_canalbrine", "label": "停泊所（出航）", "lp": "l"},
      {"kind": "exit", "at": [16, 3], "to": "roque_island", "label": "往洛克岛城镇（西口）", "lp": "l"},
      {"kind": "save", "at": [70, 53], "label": "存档点", "lp": "b"},
      {"kind": "npc", "at": [64, 53], "label": "卫兵", "npc": [0], "lp": "l"},
      {"kind": "hidden", "at": [43, 32], "label": "隐藏衰弱花", "note": "职员的情报：办公室后崖边。", "lp": "l"},
      {"kind": "npc", "at": [53, 46], "label": "职员", "npc": [1], "lp": "b"},
      {"kind": "npc", "at": [27, 11], "label": "商人与老人/女工(夜)", "npc": [2, 3], "lp": "r"},
      {"kind": "ship", "at": [74, 50], "label": "湾南码头", "lp": "b"},
      {"kind": "chest", "at": [77, 36], "tr": [0], "lp": "t"},
      {"kind": "ship", "at": [80, 41], "label": "第二个码头", "lp": "b"},
      {"kind": "ship", "at": [52, 26], "label": "第三个码头", "lp": "b"},
      {"kind": "chest", "at": [50, 13], "tr": [1], "lp": "l"},
      {"kind": "chest", "at": [12, 15], "tr": [2], "lp": "r", "note": "进城楼梯西侧：从岔路向左上楼梯到方形空地，左侧围栏有缺口，钻进去开箱。"},
      {"kind": "danger", "at": [92, 49], "label": "噬船鲨", "lp": "l"},
      {"kind": "exit", "at": [38, 3], "to": "roque_island", "label": "往洛克岛城镇（东口）", "lp": "r", "dir": "北"}
    ],
    "junctions": [
      {"label": "A", "at": [59, 33], "roads": [0, 1, 5], "labelAt": [61, 39], "note": "向东下石阶去湾南码头；向西北前往城镇。"}
    ]
  },
  "roque_island": {
    "theme": "city",
    "size": [100, 75],
    "note": "停泊所两口分别从存档广场左、右斜阶进出。存档广场北面的两栋房之间有窄路，过短桥到总部大门，沿门前横街向东取会心手环。广场西北的红屋是六宝箱仓库，东北小屋是旅店。下广场的中央石阶后，左走去酒馆及女工民居。向右沿台地先到道具店，再从东边小阶下到武器店。第4章随奥莉从酒馆暗门上到屋后高处，经总部侧街窄桥往左进入西栋。",
    "zones": [
      { "kind": "building", "rect": [34, 1, 32, 9], "label": "洛克公司总部", "labelAt": [47, 4] },
      { "kind": "building", "rect": [29, 25, 16, 9], "label": "仓库" },
      { "kind": "deck", "rect": [8, 41, 12, 7], "label": "阳台" },
      { "kind": "building", "rect": [13, 56, 15, 10], "label": "酒馆" },
      { "kind": "house", "rect": [30, 61, 8, 7] },
      { "kind": "building", "rect": [66, 44, 12, 7], "label": "道具店" },
      { "kind": "building", "rect": [72, 59, 12, 8], "label": "武器店" },
      { "kind": "building", "rect": [56, 27, 13, 8], "label": "旅店" },
      { "kind": "plaza", "circle": [50, 42, 6], "label": "广场", "labelAt": [50, 44] },
      { "kind": "plaza", "rect": [32, 9, 48, 8], "label": "总部前横街", "labelAt": [69, 10] }
    ],
    "paths": [
      { "kind": "stairs", "pts": [[50, 41], [50, 49], [50, 53], [50, 57]], "label": "从广场中央下阶到南街", "smooth": false, "route": {"from": "停泊所两侧阶梯之间的广场", "to": "中央雕像与南街", "steps": ["从两座斜阶之间面向南，沿中央宽阶下到雕像。", "雕像附近左转往酒馆，向右去道具店。"], "sources": [{"label": "庸人自扰的阿扰 · 存档广场下中央石阶，再向左到酒馆（11:45–11:53）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=705"}, {"label": "庸人自扰的阿扰 · 广场往南、过右下平台到道具店（20:33–20:54）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=1233"}, {"label": "庸人自扰的阿扰 · 下中央石阶到雕像和瑟斯顿（0:03–0:10）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=171&t=3"}]} },
      { "kind": "main", "pts": [[50, 41], [50, 35], [50, 29], [50, 20], [50, 13], [50, 11]], "label": "由广场北侧窄路过桥到总部", "smooth": false, "route": {"from": "存档广场北缘", "to": "总部大门", "steps": ["从广场北侧走两栋砖房间的窄路。进入总部街区后，过正对总部的短桥到门前。"], "sources": [{"label": "庸人自扰的阿扰 · 穿过两栋房之间小路，到总部门前（11:24–11:29）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=684"}]}, "badgeAt": [55, 24] },
      { "kind": "minor", "pts": [[38, 41], [37, 34], [37, 29]], "label": "从广场西北侧进入仓库", "route": {"from": "广场左侧石阶脚", "to": "六箱仓库", "steps": ["朝正对广场的大红屋走，卫兵站在西侧斜阶内侧的门前。", "让门卫昏倒或睡着以后进屋，沿室内桌箱由右搜到左。"], "sources": [{"label": "庸人自扰的阿扰 · 仓库门卫、开门及六只宝箱（20:12–20:33）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=1212"}]}, "smooth": false, "badgeAt": [34, 35] },
      { "kind": "minor", "pts": [[38, 41], [28, 44], [18, 44], [14, 45]], "label": "左阶下方阳台绕到解毒草", "smooth": false, "route": {"from": "西口石阶脚北侧", "to": "西侧阳台", "steps": ["从西口的斜阶下来，沿楼梯下方到西侧栏杆边的平台。"], "sources": [{"label": "庸人自扰的阿扰 · 停泊所西梯进入城镇（11:01–11:10）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=661"}]}, "badgeAt": [23, 44] },
      { "kind": "minor", "pts": [[50, 57], [38, 58], [28, 61]], "label": "南街左转到酒馆", "smooth": false, "route": {"from": "中央雕像南侧", "to": "酒馆正门", "steps": ["下广场中央石阶，转向左，沿栏杆内的砖路往红屋绿色正门走。"], "sources": [{"label": "庸人自扰的阿扰 · 存档广场下中央石阶，再向左到酒馆（11:45–11:53）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=705"}]} },
      { "kind": "minor", "pts": [[72, 52], [73, 48], [73, 46]], "label": "右侧台地的道具店", "smooth": false, "route": {"from": "南侧右台地", "to": "道具店", "steps": ["从广场下中央阶到南侧台地，再向右经过堆箱的平台。", "道具店是这一层靠右的红瓦小屋。"], "sources": [{"label": "庸人自扰的阿扰 · 右下平台道具店，从屋旁石阶下到武器店（20:51–21:03）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=1251"}]}, "badgeAt": [76, 50] },
      { "kind": "minor", "pts": [[28, 61], [34, 60], [34, 64]], "label": "从酒馆外转到女工民居", "smooth": false, "route": {"from": "酒馆正门外", "to": "女工民居", "steps": ["从酒馆外沿南街横向路走到相邻的民居门口。夜间可在屋内找到持有远古齿轮的女工。"], "sources": [{"label": "庸人自扰的阿扰 · 酒馆旁民居与持远古齿轮的女工（31:06–31:40）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=1866"}]}, "badgeAt": [32, 58] },
      { "kind": "hidden", "pts": [[28, 61], [20, 63], [10, 56], [3, 46], [2.5, 33], [3, 23], [13, 12]], "label": "经酒馆暗门绕上屋后高处", "smooth": false, "route": {"from": "酒馆室内暗门", "to": "总部侧街", "steps": ["第4章跟随奥莉进入酒馆后，走店内开启的暗门。", "出暗门沿酒馆屋后狭道向上，越过楼梯进入有管道的总部侧街。"], "sources": [{"label": "幻幻0v0 · 酒馆暗门至总部侧街、西栋门口（11:35–12:06）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=96&t=695"}]}, "badgeAt": [5, 28] },
      { "kind": "stairs", "pts": [[50, 49], [61, 50], [72, 52], [88, 52], [88, 56], [88, 62]], "label": "南侧台地沿右阶下到武器店旁", "smooth": false, "route": {"from": "中央石阶的中段台地", "to": "东侧武器店与其旁宝箱", "steps": ["下广场中央阶后，在台地上向东经过道具店。", "沿道具店右侧的窄阶继续下一层，去武器防具店门外。"], "sources": [{"label": "庸人自扰的阿扰 · 右下平台道具店，从屋旁石阶下到武器店（20:51–21:03）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=1251"}]}, "badgeAt": [85, 55] },
      { "kind": "minor", "pts": [[88, 62], [85, 62], [82, 64], [79, 65]], "label": "东侧短阶脚向左到武器店", "smooth": false, "route": {"from": "东侧短阶脚", "to": "武器防具店", "steps": ["下道具店旁的短阶后向左走到带兵器图案的店门。", "宝箱在店与短阶之间。"], "sources": [{"label": "庸人自扰的阿扰 · 右下平台道具店，从屋旁石阶下到武器店（20:51–21:03）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=1251"}]}, "badgeAt": [89, 66] },
      { "kind": "minor", "pts": [[50, 13], [61, 13], [70, 13], [79, 13]], "label": "沿总部大门前横街往东", "smooth": false, "route": {"from": "总部大门前", "to": "会心手环宝箱", "steps": ["经广场北侧窄路和短桥抵达总部。", "在大门外向右，走过砖墙和两排绿植，在横街尽头的东侧花坛旁开箱。"], "sources": [{"label": "庸人自扰的阿扰 · 由总部大门向右到会心手环、沿原路回城（11:31–11:45）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=691"}]}, "badgeAt": [65, 14] },
      { "kind": "minor", "pts": [[50, 41], [57, 38], [62, 36], [62, 34]], "label": "从广场向右到旅店", "smooth": false, "route": {"from": "城内存档广场", "to": "旅店", "steps": ["沿广场北缘向右，进两栋房之间的总部窄路东侧、右斜阶内侧的小屋。"], "sources": [{"label": "庸人自扰的阿扰 · 广场右斜阶脚旁的旅店（0:55–1:04）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=171&t=55"}]}, "badgeAt": [57, 36] },
      { "kind": "minor", "pts": [[50, 57], [50, 64], [56, 67]], "label": "南街通夜间工人和瑟斯顿", "smooth": false, "route": {"from": "中央雕像南侧", "to": "瑟斯顿所在街角", "steps": ["走到中央阶下的街面，沿南向短路到街角。通关帕尔提提欧篇后可在此找瑟斯顿。"], "sources": [{"label": "庸人自扰的阿扰 · 下中央石阶到雕像和瑟斯顿（0:03–0:10）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=171&t=3"}]} },
      { "kind": "stairs", "pts": [[4, 36], [16, 36], [27, 39], [38, 41], [50, 41]], "label": "走西侧斜阶连接停泊所", "smooth": false, "route": {"from": "停泊所西口", "to": "城内存档广场", "steps": ["由停泊所西侧阶梯来到城镇左边的高处，沿左侧斜阶下到广场。"], "sources": [{"label": "庸人自扰的阿扰 · 停泊所西梯进入城镇（11:01–11:10）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=661"}]}, "badgeAt": [24, 38] },
      { "kind": "stairs", "pts": [[50, 41], [68, 40], [83, 36], [96, 36]], "label": "走东侧斜阶连接停泊所", "smooth": false, "route": {"from": "城内存档广场", "to": "停泊所东口", "steps": ["从广场向右，沿右侧斜阶上到顶端，切换到停泊所东侧围墙高道。"], "sources": [{"label": "庸人自扰的阿扰 · 从城镇广场上右阶到停泊所、原路返回（11:15–11:24）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=675"}]}, "badgeAt": [84, 36] },
      { "kind": "bridge", "pts": [[13, 12], [17, 10], [17, 7]], "badgeAt": [19, 11.5], "label": "经总部侧街进西栋", "smooth": false, "route": {"from": "酒馆暗门外的总部侧街", "to": "公司西栋入口", "steps": ["出暗门后走到石柱处的窄桥，越过短桥上到两台红色圆管旁。", "沿正对厂房的砖台向左，从西栋门口进入。"], "sources": [{"label": "幻幻0v0 · 酒馆暗门至总部侧街、西栋门口（11:35–12:06）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=96&t=695"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [4, 36], "to": "roque_island_anchorage", "label": "往停泊所（西口）", "lp": "t", "dir": "西" },
      { "kind": "landmark", "at": [50, 20], "label": "总部街区入口", "lp": "r", "note": "沿窄道正对总部前门。第4章首次进西栋走酒馆暗门和总部侧街。" },
      { "kind": "gate", "at": [50, 11], "label": "总部大门", "lp": "l" },
      { "kind": "npc", "at": [47, 15], "label": "总部门卫", "npc": [2], "lp": "l" },
      { "kind": "chest", "at": [79, 13], "tr": [3], "lp": "b" },
      { "kind": "save", "at": [50, 41], "label": "存档点", "lp": "r" },
      { "kind": "hidden", "at": [50, 53], "label": "雕像上的隐藏体力项链", "lp": "l" },
      { "kind": "npc", "at": [37, 33], "label": "仓库卫兵（强敌）", "npc": [0], "lp": "t" },
      { "kind": "chest", "at": [37, 29], "tr": [2], "label": "仓库6宝箱", "note": "魔导坚果（特大）、复苏果酱×3、39800叶、底力荔枝（特大）；需击倒挡路的卫兵（建议突袭）。", "lp": "t" },
      { "kind": "chest", "at": [14, 45], "tr": [0], "lp": "b" },
      { "kind": "tavern", "at": [28, 61], "label": "酒馆（暗门）", "npc": [4, 8], "lp": "b" },
      { "kind": "house", "at": [34, 64], "label": "女工民居", "npc": [3], "lp": "r" },
      { "kind": "item", "at": [73, 46], "label": "道具店（白天：弗洛伊德）", "npc": [6], "lp": "r", "note": "帕尔提提欧全篇后，支线「弗洛伊德与瑟斯顿的下一章」需在这里让弗洛伊德昏倒或入睡。" },
      { "kind": "npc", "at": [50, 64], "label": "夜间工人", "npc": [5], "lp": "l" },
      { "kind": "npc", "at": [56, 67], "label": "瑟斯顿（通关后）", "npc": [7], "lp": "r" },
      { "kind": "weapon", "at": [79, 65], "label": "武器防具店", "npc": [1], "lp": "l" },
      { "kind": "chest", "at": [85, 62], "tr": [1], "lp": "t" },
      { "kind": "inn", "at": [62, 34], "label": "旅店", "lp": "r" },
      { "kind": "landmark", "at": [13, 12], "label": "总部侧街", "lp": "l" },
      { "kind": "exit", "at": [96, 36], "to": "roque_island_anchorage", "label": "往停泊所（东口）", "lp": "t", "dir": "东" },
      { "kind": "exit", "at": [17, 7], "to": "roque_company", "label": "西栋入口（酒馆暗门）", "lp": "r", "dir": "北" }
    ],
    "junctions": [
      { "label": "A", "at": [50, 41], "roads": [0, 1, 11, 13, 14], "labelAt": [56, 44], "note": "左右两座斜阶通停泊所。沿北侧窄道通总部，向南下中央石阶。" },
      { "label": "B", "at": [50, 57], "roads": [0, 4, 12], "labelAt": [55, 54], "note": "左转往酒馆，向南到瑟斯顿所在街面。" },
      { "label": "C", "at": [50, 49], "roads": [0, 8], "labelAt": [55, 48], "note": "东侧台地有道具店，店旁短阶可下到武器店。" }
    ],
    "sources": [
      { "label": "庸人自扰的阿扰 · 停泊所西梯进入城镇（11:01–11:10）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=661" },
      { "label": "庸人自扰的阿扰 · 从城镇广场上右阶到停泊所、原路返回（11:15–11:24）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=675" },
      { "label": "庸人自扰的阿扰 · 穿过两栋房之间小路，到总部门前（11:24–11:29）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=684" },
      { "label": "庸人自扰的阿扰 · 由总部大门向右到会心手环、沿原路回城（11:31–11:45）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=691" },
      { "label": "庸人自扰的阿扰 · 存档广场下中央石阶，再向左到酒馆（11:45–11:53）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=705" },
      { "label": "庸人自扰的阿扰 · 仓库门卫、开门及六只宝箱（20:12–20:33）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=1212" },
      { "label": "庸人自扰的阿扰 · 广场往南、过右下平台到道具店（20:33–20:54）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=1233" },
      { "label": "幻幻0v0 · 酒馆暗门至总部侧街、西栋门口（11:35–12:06）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=96&t=695" },
      { "label": "庸人自扰的阿扰 · 右下平台道具店，从屋旁石阶下到武器店（20:51–21:03）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=1251" },
      { "label": "庸人自扰的阿扰 · 广场右斜阶脚旁的旅店（0:55–1:04）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=171&t=55" },
      { "label": "庸人自扰的阿扰 · 酒馆旁民居与持远古齿轮的女工（31:06–31:40）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=140&t=1866" },
      { "label": "庸人自扰的阿扰 · 下中央石阶到雕像和瑟斯顿（0:03–0:10）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=171&t=3" }
    ]
  },

  "roque_company": {
    "theme": "dungeon",
    "size": [120, 76],
    "note": "左为西栋，右为东栋，各层按行进次序展开。西栋入口右侧台阶下有杂物室，从另一边上到高架猫道。猫道分岔南走取荔枝，东走攀竖梯下到熔炉。沿厂房石阶到油池，绕主阶到右岸木码头，划向左岸取毒枪；返回右岸，登主阶、过天桥进东栋。东栋先下长阶，从左向右查北墙一排办公室。再走中央石阶，到右壁前的下行大阶，阶头旁有橄榄。下到下一层，向西查办公室与墙边暗阶。中央主阶下一楼，右边办公室有果酱，左端外门及存档点通向室外会场。",
    "zones": [
      { "kind": "room", "rect": [2, 5, 56, 65], "label": "西栋", "labelAt": [9, 28] },
      { "kind": "water", "label": "油池（可划船）", "poly": [[7, 7], [44, 7], [45, 16], [42, 21], [8, 21]], "labelAt": [26, 8] },
      { "kind": "deck", "rect": [5, 12, 6, 8] },
      { "kind": "room", "rect": [35, 46, 22, 18], "label": "厂房", "labelAt": [47, 62] },
      { "kind": "lava", "rect": [50, 57, 5, 5] },
      { "kind": "room", "rect": [62, 4, 56, 18], "label": "东栋 · 天桥入口", "labelAt": [89, 8] },
      { "kind": "room", "rect": [62, 24, 56, 23], "label": "东栋 · 北侧办公室", "labelAt": [91, 26] },
      { "kind": "room", "rect": [62, 49, 54, 10], "label": "东栋 · 下层办公室", "labelAt": [92, 52] },
      { "kind": "room", "rect": [62, 61, 56, 13], "label": "东栋 · 一楼", "labelAt": [100, 72] },
      { "kind": "deck", "rect": [39, 12, 6, 8] }
    ],
    "paths": [
      { "kind": "main", "pts": [[14, 68], [14, 58]], "label": "西栋入口到存档点", "smooth": false, "route": {"from": "西栋入口", "to": "西栋存档点", "steps": ["由总部侧街左侧工厂门进入西栋，沿入口通道到存档灯附近。"], "sources": [{"label": "幻幻0v0 · 酒馆暗门至总部侧街、西栋门口（11:35–12:06）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=96&t=695"}, {"label": "庸人自扰的阿扰 · 存档边沿右阶下到杂物室（13:19–13:34）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=799"}]} },
      { "kind": "stairs", "pts": [[14, 58], [24, 60], [30, 64]], "label": "从入口往右，下石阶到杂物室", "smooth": false, "route": {"from": "西栋存档点附近", "to": "恢复全体SP的李子宝箱", "steps": ["沿入口平台右侧楼梯下去，走到木箱堆旁的小门，小室内有宝箱。"], "sources": [{"label": "庸人自扰的阿扰 · 存档边沿右阶下到杂物室（13:19–13:34）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=799"}]} },
      { "kind": "main", "pts": [[18, 42], [29, 38], [36, 38], [40, 40], [42, 43]], "label": "沿高处猫道向东到分岔", "smooth": false, "route": {"from": "西栋上层猫道", "to": "猫道南岔与东侧竖梯前", "steps": ["沿钢梁间的横向猫道向东，在可以折向南和继续向右的位置找分岔。"], "sources": [{"label": "庸人自扰的阿扰 · 存档以西上阶，沿厂内高架通道（15:15–15:30）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=915"}, {"label": "庸人自扰的阿扰 · 猫道南端宝箱和东端下梯（15:57–16:09）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=957"}]} },
      { "kind": "stairs", "pts": [[42, 43], [42, 49], [42, 54]], "label": "猫道分岔向南下短阶取荔枝", "smooth": false, "route": {"from": "猫道分岔", "to": "底力荔枝（特大）宝箱", "steps": ["从高架分岔踏上向南伸出的窄阶，宝箱在短阶下的平台。取完沿原路上阶。"], "sources": [{"label": "庸人自扰的阿扰 · 猫道南端宝箱和东端下梯（15:57–16:09）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=957"}]}, "badgeAt": [39, 49] },
      { "kind": "ladder", "pts": [[42, 43], [52, 43], [52, 54]], "label": "从猫道东端攀竖梯下到厂房", "smooth": false, "route": {"from": "猫道分岔", "to": "厂房熔炉旁梯脚", "steps": ["从猫道分岔沿高处栈道继续向右，找到尽头贴墙的竖梯。", "沿梯下到熔炉所在的厂房。"], "mode": "攀爬", "sources": [{"label": "庸人自扰的阿扰 · 猫道南端宝箱和东端下梯（15:57–16:09）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=957"}, {"label": "庸人自扰的阿扰 · 从东端竖梯下到熔炉（16:06–16:14）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=966"}]}, "badgeAt": [54, 47] },
      { "kind": "stairs", "pts": [[52, 54], [56, 48], [55, 36], [52, 29], [48, 23]], "label": "下层熔炉旁沿阶梯去油池", "smooth": false, "route": {"from": "西栋厂房梯脚", "to": "油池右侧楼梯口", "steps": ["下梯后绕过发光熔炉和管道，沿厂房另一侧的石阶往上。", "到油池右侧时，主楼梯往上通天桥，绕过它可去下水码头。"], "sources": [{"label": "庸人自扰的阿扰 · 从东端竖梯下到熔炉（16:06–16:14）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=966"}, {"label": "庸人自扰的阿扰 · 沿栏杆绕楼梯，到右岸码头下水、向左开毒枪箱（18:48–18:57）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1128"}]}, "badgeAt": [55, 34] },
      { "kind": "minor", "pts": [[48, 23], [50, 20], [49, 16], [44, 16]], "label": "绕油池右边楼梯到木码头", "smooth": false, "route": {"from": "油池右侧楼梯口", "to": "油池右岸木码头", "steps": ["从楼梯脚沿右侧绕到楼梯背面，沿靠水木板到下水点。"], "sources": [{"label": "庸人自扰的阿扰 · 沿栏杆绕楼梯，到右岸码头下水、向左开毒枪箱（18:48–18:57）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1128"}]}, "badgeAt": [48, 18] },
      { "kind": "boat", "pts": [[44, 16], [36, 17], [26, 17], [16, 17], [10, 16]], "label": "右岸下水，向西划到对岸木码头", "route": {"from": "油池楼梯后的右岸木码头", "to": "油池左岸木码头", "steps": ["在右岸码头下独木舟，横向向左划到池子另一头。", "靠上左岸的短木码头后下船，再走向宝箱。"], "mode": "乘独木舟", "sources": [{"label": "庸人自扰的阿扰 · 沿栏杆绕楼梯，到右岸码头下水、向左开毒枪箱（18:48–18:57）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1128"}, {"label": "庸人自扰的阿扰 · 左岸宝箱原路划回，登右岸石阶（19:03–19:09）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1143"}]}, "smooth": false, "badgeAt": [26, 17] },
      { "kind": "bridge", "pts": [[55, 11], [59, 11], [63, 11]], "label": "从西向东走室外天桥", "smooth": false, "route": {"from": "西栋上层的天桥门", "to": "东栋天桥入口", "steps": ["登油池边的主楼梯后出门，走横跨两栋楼的栏杆天桥，向右过东栋门。"], "sources": [{"label": "庸人自扰的阿扰 · 油池楼梯上方出门，由西向东过天桥（19:37–19:45）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1177"}]}, "badgeAt": [59, 9] },
      { "kind": "main", "pts": [[63, 11], [72, 11], [72, 15], [67, 15]], "label": "从天桥入东栋，在第一座长阶前折行", "smooth": false, "route": {"from": "东栋天桥入口", "to": "第一座下行长阶上方", "steps": ["入内后沿吊灯下短廊来到左侧长阶口。"], "sources": [{"label": "庸人自扰的阿扰 · 东栋入口经左侧长阶到第一排办公室（19:44–19:58）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1184"}]}, "badgeAt": [71, 9] },
      { "kind": "minor", "pts": [[107, 44], [114, 44], [115, 48]], "label": "第二座大阶前沿右壁取橄榄", "smooth": false, "route": {"from": "东栋右侧下行大阶上方", "to": "还魂橄榄（特大）宝箱", "steps": ["在下行大阶的头部贴右墙转向南，沿与楼梯平行的窄边走到金灯旁的蓝箱。", "开箱后原路回阶头，走正面的主楼梯下去。"], "sources": [{"label": "庸人自扰的阿扰 · 右壁旁先取还魂橄榄，再下正面的楼梯（21:35–21:44）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1295"}]}, "badgeAt": [115, 45] },
      { "kind": "stairs", "pts": [[67, 15], [65, 20], [68, 33]], "label": "沿第一座长阶下到北侧办公室楼层", "smooth": false, "route": {"from": "东栋天桥层长阶上端", "to": "北侧办公室长廊西端", "steps": ["从天桥入内转左沿长阶下，到北墙有一列门和窗的楼层。"], "sources": [{"label": "庸人自扰的阿扰 · 东栋入口经左侧长阶到第一排办公室（19:44–19:58）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1184"}]}, "badgeAt": [65, 24] },
      { "kind": "main", "pts": [[68, 33], [75, 33], [84, 33], [94, 33], [104, 33], [112, 33]], "smooth": false, "label": "向东依次检查北墙办公室", "route": {"from": "北侧办公室长廊西端", "to": "北侧办公室长廊东端", "steps": ["从长阶脚沿北墙向右。第二间与第四间各有宝箱。取完回到吊灯下中央石阶。"], "sources": [{"label": "庸人自扰的阿扰 · 东栋入口经左侧长阶到第一排办公室（19:44–19:58）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1184"}, {"label": "庸人自扰的阿扰 · 从中央灯下向右检查办公室、回中央石阶（20:24–20:37）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1224"}]}, "badgeAt": [96, 33] },
      { "kind": "minor", "pts": [[75, 33], [75, 29]], "label": "北墙第一扇门", "smooth": false, "route": {"from": "北侧办公室长廊西侧", "to": "第一间办公室", "steps": ["走到长廊最早经过的北向门口。"], "sources": [{"label": "庸人自扰的阿扰 · 东栋入口经左侧长阶到第一排办公室（19:44–19:58）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1184"}]} },
      { "kind": "minor", "pts": [[84, 33], [84, 28]], "label": "北墙第二间办公室取 24500 叶", "smooth": false, "route": {"from": "北侧办公室长廊中段", "to": "24500 叶宝箱", "steps": ["在吊灯附近进北侧第二间办公室，在房间里开箱。"], "sources": [{"label": "庸人自扰的阿扰 · 东栋入口经左侧长阶到第一排办公室（19:44–19:58）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1184"}]} },
      { "kind": "minor", "pts": [[94, 33], [94, 29]], "label": "北墙第三扇门", "smooth": false, "route": {"from": "北侧办公室长廊偏东", "to": "第三间办公室", "steps": ["继续沿北墙往右，经第三扇办公室门。"], "sources": [{"label": "庸人自扰的阿扰 · 从中央灯下向右检查办公室、回中央石阶（20:24–20:37）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1224"}]} },
      { "kind": "minor", "pts": [[104, 33], [104, 28]], "label": "北墙第四间办公室取大块银矿", "smooth": false, "route": {"from": "北侧办公室长廊东端", "to": "大块银矿宝箱", "steps": ["走到右端窗边，进最东侧办公室，在堆箱子的位置开箱。"], "sources": [{"label": "庸人自扰的阿扰 · 从中央灯下向右检查办公室、回中央石阶（20:24–20:37）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1224"}]} },
      { "kind": "minor", "pts": [[77, 55], [77, 51]], "label": "下层向西进办公室取陈年葡萄酒", "smooth": false, "route": {"from": "下层办公室外的西侧平台", "to": "陈年葡萄酒宝箱", "steps": ["下大阶后沿平台向左过吊灯下的房门，再到靠西的办公室内开箱。"], "sources": [{"label": "庸人自扰的阿扰 · 来到下层向西到办公室（21:43–21:50）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1303"}]}, "badgeAt": [81, 52] },
      { "kind": "hidden", "pts": [[77, 55], [70, 55], [66, 58], [67, 64]], "label": "办公室左边贴墙下暗阶取机械弓", "smooth": false, "route": {"from": "下层偏西办公室门外", "to": "机械弓宝箱", "steps": ["从偏西办公室出来，沿左侧墙边窄道向下，进入被墙挡住的楼梯。", "沿暗阶抵达下方储藏间，取箱后沿暗阶原路返回。"], "mode": "步行", "sources": [{"label": "庸人自扰的阿扰 · 从办公室左侧墙边下暗阶到储藏室（21:57–22:05）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1317"}, {"label": "庸人自扰的阿扰 · 储藏室原路上暗阶，再从中间主阶下一楼（22:15–22:20）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1335"}]}, "badgeAt": [65, 60] },
      { "kind": "stairs", "pts": [[88, 55], [88, 59], [88, 66]], "label": "回下层中间，走正面主阶下一楼", "smooth": false, "route": {"from": "下层办公室中段的宽阶口", "to": "东栋一楼中央大厅", "steps": ["从西侧办公室回来沿平台向右，找中间正面的大楼梯，直下有吊灯的一楼大厅。"], "sources": [{"label": "庸人自扰的阿扰 · 储藏室原路上暗阶，再从中间主阶下一楼（22:15–22:20）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1335"}]}, "badgeAt": [90, 60] },
      { "kind": "main", "pts": [[71, 67], [88, 66], [101, 66], [111, 66]], "label": "一楼中央大厅往左右两侧", "smooth": false, "route": {"from": "东栋一楼中央大厅", "to": "右侧办公室及左侧存档", "steps": ["下楼到一楼，右去最后一间办公室，左行沿门厅到存档点。"], "sources": [{"label": "庸人自扰的阿扰 · 到一楼先走右侧房间，折回左侧出口及存档（23:03–23:21）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1383"}]}, "badgeAt": [103, 67] },
      { "kind": "minor", "pts": [[111, 66], [114, 63]], "label": "一楼右侧最后一个门口取果酱", "smooth": false, "route": {"from": "东栋一楼中央大厅东侧", "to": "回春果酱宝箱", "steps": ["沿大厅向右，从右端壁灯旁的门进堆箱子的办公室开箱。"], "sources": [{"label": "庸人自扰的阿扰 · 到一楼先走右侧房间，折回左侧出口及存档（23:03–23:21）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1383"}]}, "badgeAt": [115, 65] },
      { "kind": "main", "pts": [[71, 67], [69, 70], [73, 73]], "label": "从一楼存档旁出门去室外会场", "smooth": false, "route": {"from": "东栋一楼左侧存档点", "to": "室外会场与蒸汽战车剧情", "steps": ["回到一楼大厅左端，在存档点存档后走靠左的外门。", "出东栋到海边会场，剧情推进后会对战蒸汽战车。"], "sources": [{"label": "庸人自扰的阿扰 · 到一楼先走右侧房间，折回左侧出口及存档（23:03–23:21）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1383"}, {"label": "庸人自扰的阿扰 · 出东栋后到室外会场的剧情（0:00–0:20）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=142&t=0"}]}, "badgeAt": [67, 71] },
      { "kind": "ladder", "pts": [[14, 46], [18, 42]], "label": "攀梯接到西栋的高架猫道", "smooth": false, "route": {"from": "西栋入口楼梯上端", "to": "高架猫道西端", "steps": ["沿入口上行阶梯到西侧高处，再从梯子接上高架走道。"], "mode": "攀爬", "sources": [{"label": "庸人自扰的阿扰 · 存档以西上阶，沿厂内高架通道（15:15–15:30）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=915"}]}, "badgeAt": [14, 42] },
      { "kind": "stairs", "pts": [[14, 58], [14, 46]], "label": "沿存档附近另一侧楼梯上行", "smooth": false, "route": {"from": "西栋存档点", "to": "高架猫道下方", "steps": ["在存档点所在的入口平台，沿向上的楼梯离开入口楼层，来到猫道附近。"], "sources": [{"label": "庸人自扰的阿扰 · 存档以西上阶，沿厂内高架通道（15:15–15:30）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=915"}]} },
      { "kind": "stairs", "pts": [[48, 23], [53, 20], [55, 16], [55, 11]], "label": "登油池边的主楼梯上天桥", "smooth": false, "route": {"from": "油池右侧楼梯口", "to": "西栋上层天桥门", "steps": ["从油池右岸回到阶脚，不走码头，沿宽阶上升后向右到天桥门。"], "sources": [{"label": "庸人自扰的阿扰 · 左岸宝箱原路划回，登右岸石阶（19:03–19:09）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1143"}, {"label": "庸人自扰的阿扰 · 油池楼梯上方出门，由西向东过天桥（19:37–19:45）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1177"}]}, "badgeAt": [55, 17] },
      { "kind": "minor", "pts": [[10, 16], [7, 16], [7, 19]], "label": "油池左岸上木台开毒枪箱", "smooth": false, "route": {"from": "油池左岸木码头", "to": "毒枪宝箱", "steps": ["靠左岸码头下舟，踏上岸边小木台，向南几步到红箱。"], "sources": [{"label": "庸人自扰的阿扰 · 沿栏杆绕楼梯，到右岸码头下水、向左开毒枪箱（18:48–18:57）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1128"}]}, "badgeAt": [7, 23] },
      { "kind": "stairs", "pts": [[84, 33], [84, 38], [84, 41], [96, 43], [107, 44]], "label": "北排办公室回中央石阶，再向东走", "smooth": false, "route": {"from": "北侧办公室长廊吊灯下", "to": "第二座下行大阶上方", "steps": ["取完北侧办公室的宝箱，回到吊灯下的中央阶口，向南下短阶。", "走中间层往右，直到紧贴右壁的下一座下行大阶。"], "sources": [{"label": "庸人自扰的阿扰 · 从中央灯下向右检查办公室、回中央石阶（20:24–20:37）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1224"}, {"label": "庸人自扰的阿扰 · 右壁旁先取还魂橄榄，再下正面的楼梯（21:35–21:44）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1295"}]}, "badgeAt": [92, 41] },
      { "kind": "stairs", "pts": [[107, 44], [107, 48], [104, 51], [101, 55], [88, 55], [77, 55]], "label": "下右侧大阶，折往下层办公室", "smooth": false, "route": {"from": "第二座下行大阶上方", "to": "下层偏西办公室外", "steps": ["沿右侧大阶下到吊灯层，转向左，越过下一段台阶到较低的办公室走廊。", "在走廊上继续向西，经过中央主阶，到偏西办公室一侧。"], "sources": [{"label": "庸人自扰的阿扰 · 右壁旁先取还魂橄榄，再下正面的楼梯（21:35–21:44）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1295"}, {"label": "庸人自扰的阿扰 · 来到下层向西到办公室（21:43–21:50）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1303"}]}, "badgeAt": [105, 49] },
      { "kind": "minor", "pts": [[52, 54], [49, 55], [46, 57]], "badgeAt": [50, 58], "label": "梯脚到厂房熔炉旁取火之精灵石", "smooth": false, "route": {"from": "东端竖梯脚下", "to": "火之精灵石（特大）宝箱", "steps": ["沿熔炉所在的下层横向走到发光炉具附近开箱。"], "sources": [{"label": "庸人自扰的阿扰 · 从东端竖梯下到熔炉（16:06–16:14）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=966"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [14, 68], "to": "roque_island", "label": "入口（总部侧街）", "lp": "r", "dir": "南" },
      { "kind": "save", "at": [14, 58], "label": "西栋存档点", "lp": "l" },
      { "kind": "chest", "at": [30, 64], "tr": [0], "lp": "r" },
      { "kind": "landmark", "at": [42, 43], "label": "交叉口", "lp": "t" },
      { "kind": "chest", "at": [42, 54], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [46, 57], "tr": [2], "lp": "b", "note": "从竖梯下到厂房，再走到发光熔炉旁。" },
      { "kind": "landmark", "at": [44, 16], "label": "右岸下水码头", "lp": "t" },
      { "kind": "chest", "at": [7, 19], "tr": [3], "lp": "l" },
      { "kind": "landmark", "at": [63, 11], "label": "东栋天桥入口", "lp": "b" },
      { "kind": "chest", "at": [115, 48], "tr": [6], "lp": "l" },
      { "kind": "stairs", "at": [67, 15], "label": "下楼", "lp": "b" },
      { "kind": "chest", "at": [84, 28], "tr": [4], "lp": "t" },
      { "kind": "chest", "at": [104, 28], "tr": [5], "lp": "t" },
      { "kind": "chest", "at": [77, 51], "tr": [7], "lp": "l" },
      { "kind": "chest", "at": [67, 64], "tr": [8], "lp": "r", "note": "偏西办公室外左侧墙壁的隐藏楼梯通往储藏室。" },
      { "kind": "chest", "at": [114, 63], "tr": [9], "lp": "l" },
      { "kind": "save", "at": [71, 67], "label": "东栋存档点", "lp": "t" },
      { "kind": "boss", "at": [73, 73], "label": "蒸汽战车 黑曜号", "lp": "r", "note": "从一楼左端出门进入室外会场剧情，推进剧情后交战。" },
      { "kind": "landmark", "at": [10, 16], "label": "左岸上岸码头", "lp": "t" },
      { "kind": "landmark", "at": [55, 11], "label": "西栋天桥入口", "lp": "t" }
    ],
    "sources": [
      { "label": "桀呐 · 洛克公司西栋与东栋", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 洛克公司两栋的宝箱与走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_11.html" },
      { "label": "幻幻0v0 · 酒馆暗门至总部侧街、西栋门口（11:35–12:06）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=96&t=695" },
      { "label": "庸人自扰的阿扰 · 存档边沿右阶下到杂物室（13:19–13:34）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=799" },
      { "label": "庸人自扰的阿扰 · 猫道南端宝箱和东端下梯（15:57–16:09）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=957" },
      { "label": "庸人自扰的阿扰 · 沿栏杆绕楼梯，到右岸码头下水、向左开毒枪箱（18:48–18:57）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1128" },
      { "label": "庸人自扰的阿扰 · 油池楼梯上方出门，由西向东过天桥（19:37–19:45）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1177" },
      { "label": "庸人自扰的阿扰 · 东栋入口经左侧长阶到第一排办公室（19:44–19:58）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1184" },
      { "label": "庸人自扰的阿扰 · 从中央灯下向右检查办公室、回中央石阶（20:24–20:37）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1224" },
      { "label": "庸人自扰的阿扰 · 右壁旁先取还魂橄榄，再下正面的楼梯（21:35–21:44）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1295" },
      { "label": "庸人自扰的阿扰 · 从办公室左侧墙边下暗阶到储藏室（21:57–22:05）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1317" },
      { "label": "庸人自扰的阿扰 · 到一楼先走右侧房间，折回左侧出口及存档（23:03–23:21）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=141&t=1383" }
    ],
    "junctions": [
      { "label": "A", "at": [42, 43], "roads": [2, 3, 4], "labelAt": [39, 40], "note": "南下取荔枝，继续向东找下到熔炉的竖梯。" },
      { "label": "B", "at": [48, 23], "roads": [5, 6, 25], "labelAt": [45, 25], "note": "绕阶到右岸码头向左划，或上主楼梯往天桥。" },
      { "label": "C", "at": [107, 44], "roads": [10, 27, 28], "labelAt": [108, 40], "note": "右侧贴墙到橄榄宝箱，面前大阶下到下一层。" },
      { "label": "D", "at": [77, 55], "roads": [17, 18, 28], "labelAt": [74, 57], "note": "北进西办公室，左贴墙下暗阶。" }
    ]
  },

});
