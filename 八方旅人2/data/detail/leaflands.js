OT2.addDetail("leaflands", {
  "cropdale": {
    "theme": "village",
    "size": [100, 70],
    "note": "从东口进村沿东街向西，入口小桥旁的酒馆外有存档点和织工。祭典花环在酒馆门右侧花园。杂货店、旅店和阿格妮娅家在主河道西岸。去森林小道，从西岸沿石阶往北，在店铺旁的北口出村。稀有石在最南石桥东端、南侧码头旁的水车屋外。从南侧码头向东划到对岸木码头，上岸往北取治愈葡萄。向西划入主河道再转北，从三座桥下穿过，到远端木码头上岸爬梯取还魂橄榄。",
    "zones": [
      { "kind": "farm", "rect": [3, 3, 16, 14], "label": "覆盆子田" },
      { "kind": "water", "poly": [[45, 0], [54, 0], [55, 28], [56, 48], [55, 55], [45, 55], [45, 30]] },
      { "kind": "water", "poly": [[84, 30], [100, 29], [100, 34], [84, 35]] },
      { "kind": "water", "poly": [[45, 51], [62, 49], [62, 54], [67, 55], [68, 58], [72, 61], [73, 63], [59, 64], [45, 55]] },
      { "kind": "building", "rect": [3, 24, 12, 8], "label": "阿格妮娅家" },
      { "kind": "building", "rect": [72, 29, 10, 7], "label": "酒馆" },
      { "kind": "garden", "rect": [83, 33, 5, 5] },
      { "kind": "building", "rect": [30, 6, 10, 6], "label": "道具店" },
      { "kind": "building", "rect": [24, 20, 12, 7], "label": "旅店" },
      { "kind": "building", "rect": [70, 4, 14, 8], "label": "养猪户家" },
      { "kind": "house", "rect": [26, 45, 8, 6] },
      { "kind": "house", "rect": [4, 40, 8, 6] },
      { "kind": "house", "rect": [72, 45, 8, 6] },
      { "kind": "plaza", "circle": [38, 38, 4] },
      { "kind": "deck", "rect": [58, 47, 10, 5], "label": "码头" },
      { "kind": "deck", "rect": [70, 61, 5, 2] }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 42], [90, 41], [76, 40], [68, 39], [62, 39], [56, 38]] },
      { "kind": "bridge", "pts": [[56, 38], [44, 38]], "label": "中央桥" },
      { "kind": "main", "pts": [[44, 38], [36, 38], [26, 36], [16, 34], [9, 33]] },
      { "kind": "minor", "pts": [[56, 38], [56, 27], [56, 16]], "label": "东岸向北接北侧桥" },
      { "kind": "bridge", "pts": [[56, 16], [44, 16]], "label": "北侧桥" },
      { "kind": "minor", "pts": [[44, 16], [44, 25], [44, 30], [44, 38]], "label": "西岸桥头相通" },
      { "kind": "minor", "pts": [[90, 41], [90, 36]] },
      { "kind": "bridge", "pts": [[90, 36], [90, 28]], "label": "入口右侧桥" },
      { "kind": "minor", "pts": [[90, 28], [86, 20], [82, 13]], "label": "往养猪户家" },
      { "kind": "stairs", "pts": [[62, 39], [62, 47], [62, 50]], "label": "台阶下到码头" },
      { "kind": "boat", "pts": [[62, 50], [61, 55], [66, 60], [72, 62]], "label": "南侧码头向东（治愈葡萄）", "route": { "from": "村南码头", "to": "对岸治愈葡萄宝箱", "steps": ["从村南码头向东划过水面，到对岸有路灯的木码头。", "上岸向北，走到桥下水边的宝箱。"], "sources": [{ "label": "水子哥 · 乘船、靠岸与开箱（48:08–48:16）", "url": "https://www.bilibili.com/video/BV1uc411x7Lj/?t=2888" }] } },
      { "kind": "minor", "pts": [[72, 62], [73, 59], [73, 56]], "label": "靠岸后向北取治愈葡萄" },
      { "kind": "boat", "pts": [[62, 50], [57, 53], [50, 52]], "label": "南侧码头先向西（还魂橄榄）", "route": { "from": "库罗普提尔南侧码头", "to": "村子远端的还魂橄榄宝箱", "steps": ["从南侧码头乘独木舟向西入河。", "转北，从三座桥的桥下通过，在木梯前的木码头靠岸，爬梯取宝箱。"], "sources": [{ "label": "水子哥 · 船过三桥后攀梯取箱（48:26–48:38）", "url": "https://www.bilibili.com/video/BV1uc411x7Lj/?t=2906" }, { "label": "ArrPeeGeeZ · 库罗普提尔宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_30.html" }, { "label": "Samurai Gamers · 阿格妮娅第1章宝箱截图", "url": "https://samurai-gamers.com/octopath-traveler-2/agnea-chapter-1-walkthrough/" }] } },
      { "kind": "bridge", "pts": [[44, 47], [56, 47]], "label": "南段桥" },
      { "kind": "boat", "pts": [[50, 52], [50, 30]], "label": "从南段桥与中央桥下经过" },
      { "kind": "boat", "pts": [[50, 30], [50, 10]], "label": "从北侧桥下经过" },
      { "kind": "boat", "pts": [[50, 10], [49, 5], [45, 5]], "label": "划到村子远端的码头" },
      { "kind": "minor", "pts": [[56, 47], [59, 47], [59, 44]], "label": "从南段桥东端到水车屋旁的稀有石", "smooth": false },
      { "kind": "ladder", "pts": [[45, 5], [44, 3]], "label": "北端码头上岸后爬梯" },
      { "kind": "minor", "pts": [[44, 38], [44, 47]], "label": "中央桥西端向南接南段桥" },
      { "kind": "minor", "pts": [[56, 38], [56, 47], [62, 47]], "label": "从南段桥东端转往码头台阶" },
      { "kind": "minor", "pts": [[44, 16], [40, 16], [32, 16], [28, 16], [28, 6]], "label": "北桥西端至森林小道", "smooth": false },
      { "kind": "minor", "pts": [[76, 40], [76, 37]], "label": "东街转向酒馆门口", "smooth": false, "route": { "from": "东口存档点旁", "to": "入口小桥旁的酒馆", "steps": ["从东口沿东街往西，在存档点附近找门前有酒杯招牌的屋子。", "门外可找织工，进店后夜晚可找酒馆的女孩，白天可找葡萄专家。"], "sources": [{ "label": "实机 · 织工、酒馆门面与入口小桥", "url": "https://www.bilibili.com/video/BV1384y1E7s2/?t=4" }, { "label": "实机 · 夜间酒馆委托", "url": "https://www.bilibili.com/video/BV1L24y1V7un/" }] } },
      { "kind": "minor", "pts": [[83, 40.5], [85, 37]], "label": "去酒馆门右侧的花园", "smooth": false },
      { "kind": "stairs", "pts": [[44, 30], [37, 30], [31, 27]], "label": "西岸上石阶到旅店", "smooth": false },
      { "kind": "minor", "pts": [[40, 16], [35, 14], [35, 12]], "label": "西北端的杂货店与门外村民", "smooth": false },
      { "kind": "minor", "pts": [[44, 38], [41, 36]], "label": "中央桥西端的树木果实", "smooth": false },
      { "kind": "minor", "pts": [[9, 33], [9, 31], [9, 28], [12, 27]], "label": "从西岸小路进爱格妮娅家", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 42], "to": "east_cropdale_trail", "label": "东口", "lp": "t" },
      { "kind": "exit", "at": [28, 6], "to": "forest_path", "label": "北口（往森林小道）", "lp": "t" },
      { "kind": "npc", "at": [90, 32], "label": "吟游诗人（夜）", "npc": [7], "lp": "l" },
      { "kind": "npc", "at": [82, 13], "label": "兽人（养猪户家）", "npc": [6], "lp": "b", "note": "需先打昏门口守卫进入" },
      { "kind": "item", "at": [35, 12], "label": "杂货店", "lp": "t" },
      { "kind": "npc", "at": [35, 15], "label": "杂货店外的村民", "npc": [5], "lp": "b", "note": "「没用的果实」要找杂货店与旅店附近的博古通今的村民。" },
      { "kind": "inn", "at": [31, 27], "label": "旅店", "lp": "l" },
      { "kind": "npc", "at": [50, 38], "label": "桥上的女子（夜）", "npc": [4], "lp": "b" },
      { "kind": "save", "at": [83, 40.5], "label": "存档点", "lp": "t" },
      { "kind": "npc", "at": [79, 39.7], "label": "织工", "npc": [0], "lp": "b" },
      { "kind": "npc", "at": [66, 40], "label": "屋外的妇人", "npc": [1], "lp": "b" },
      { "kind": "hidden", "at": [59, 44], "tr": [4], "lp": "r", "note": "向北桥上的老人探听后，到最南石桥东端的水车屋左前方拾取。可沿陆路到桥头。" },
      { "kind": "npc", "at": [50, 16], "label": "桥上的老人", "lp": "t" },
      { "kind": "npc", "at": [44, 33], "label": "中央桥西端的两名小孩", "lp": "t" },
      { "kind": "hidden", "at": [41, 36], "tr": [2], "lp": "l", "note": "向中央石桥西端左边的孩子探听，在西桥头花草旁拾取。" },
      { "kind": "tavern", "at": [76, 37], "label": "酒馆", "lp": "l" },
      { "kind": "hidden", "at": [85, 37], "tr": [3], "lp": "t", "note": "向中央石桥西端右边的孩子探听，到东街酒馆门右侧的花园拾取。" },
      { "kind": "npc", "at": [9, 28], "label": "加鲁德（家中）", "npc": [3], "lp": "l" },
      { "kind": "npc", "at": [17.4, 31.8], "label": "村民（阿格妮娅家右侧）", "npc": [2], "lp": "t" },
      { "kind": "ship", "at": [62, 50], "label": "小舟", "lp": "r" },
      { "kind": "chest", "at": [73, 56], "tr": [0], "lp": "r", "note": "从村南乘独木舟向东靠岸，宝箱在木码头北面。" },
      { "kind": "chest", "at": [44, 3], "tr": [1], "lp": "l", "note": "从南侧码头向西后转北，从三座桥下划到北端码头，上岸爬梯" },
      { "kind": "hidden", "at": [79.5, 14], "tr": [5], "lp": "l", "note": "探听阿格妮娅家右侧的村民后出现在东北养猪户屋外" },
      { "kind": "npc", "at": [12, 27], "label": "帕拉（阿格妮娅家·剧情后）", "lp": "t", "note": "支线「美香的后日谈」中，从西岸进爱格妮娅家看完制衣剧情，再用带人同行的地图指令带她去库国。" },
      { "kind": "ship", "at": [45, 5], "label": "北端码头", "lp": "t" },
      { "kind": "ship", "at": [72, 62], "label": "东岸木码头", "lp": "b" }
    ],
    "crossings": [
      { "at": [50, 47], "labelAt": [44, 49], "over": 13, "under": 14, "drawBelow": true, "note": "南段桥面与下方水路不相通。" },
      { "at": [50, 38], "labelAt": [53, 43], "over": 1, "under": 14, "drawBelow": true, "note": "中央桥面与下方水路不相通。" },
      { "at": [50, 16], "labelAt": [54, 22], "over": 4, "under": 15, "drawBelow": true, "note": "北侧桥面与下方水路不相通。" }
    ],
    "sources": [
      { "label": "实机 · 入口酒馆、石桥和西岸楼梯", "url": "https://www.bilibili.com/video/BV1384y1E7s2/?t=30" },
      { "label": "游民星空 · 四件隐藏物与两岸宝箱实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_45.shtml" }
    ]
  },
  "festival_grounds": {
    "theme": "field",
    "size": [100, 70],
    "note": "从森林小道北端进会场，沿彩旗之间的石阶向北走到摊位和舞台。舞台左右各有台阶。去500叶宝箱时在右阶外侧继续沿地面向北，到小棚旁开箱。会场没有随机遇敌。",
    "zones": [
      { "kind": "forest", "poly": [[0, 0], [30, 0], [22, 20], [8, 30], [0, 34]] },
      { "kind": "forest", "poly": [[100, 0], [72, 0], [80, 22], [92, 32], [100, 34]] },
      { "kind": "plaza", "circle": [50, 34, 16], "label": "祭典会场" },
      { "kind": "deck", "rect": [33, 7, 34, 12], "label": "舞台" },
      { "kind": "house", "rect": [22, 26, 8, 6], "label": "摊位" },
      { "kind": "house", "rect": [70, 26, 8, 6], "label": "摊位" },
      { "kind": "grass", "rect": [4, 46, 26, 18] },
      { "kind": "house", "rect": [71, 8, 10, 8], "label": "小棚" }
    ],
    "paths": [
      { "kind": "main", "pts": [[50, 46], [50, 28]], "label": "摊位之间向北到舞台前" },
      { "kind": "stairs", "pts": [[36, 28], [38, 18]], "label": "舞台左侧台阶" },
      { "kind": "minor", "pts": [[50, 46], [38, 38], [30, 33], [36, 28], [50, 28]] },
      { "kind": "minor", "pts": [[50, 46], [62, 38], [70, 33], [64, 28], [50, 28]] },
      { "kind": "minor", "pts": [[64, 28], [73, 25], [75, 18]], "label": "从右阶外侧到500叶", "route": { "from": "祭典会场舞台前", "to": "500叶宝箱", "steps": ["从森林小道进会场，沿彩旗间的石阶向北穿过摊位。", "走到舞台右阶的阶脚，沿台阶外侧的地面向北，在小棚旁开箱。"], "sources": [{ "label": "水子哥 · 28:34–28:42 沿右阶外侧开箱", "url": "https://www.bilibili.com/video/BV1uc411x7Lj/?t=1714" }, { "label": "Samurai Gamers · 500叶宝箱实景", "url": "https://samurai-gamers.com/wp-content/uploads/2023/02/agnea-chest-2-festival-1024x577.jpg" }]}},
      { "kind": "stairs", "pts": [[64, 28], [62, 18]], "label": "舞台右侧台阶" },
      { "kind": "minor", "pts": [[38, 18], [50, 14], [62, 18]], "label": "舞台" },
      { "kind": "stairs", "pts": [[50, 68], [50, 56], [50, 46]], "label": "彩旗下的入口石阶" }
    ],
    "pois": [
      { "kind": "exit", "at": [50, 68], "to": "forest_path", "label": "南口（往森林小道）", "lp": "r" },
      { "kind": "landmark", "at": [50, 56], "label": "会场入口（无随机遇敌）", "lp": "r" },
      { "kind": "landmark", "at": [50, 14], "label": "献舞舞台", "lp": "r" },
      { "kind": "landmark", "at": [30, 33], "label": "摊位", "lp": "l" },
      { "kind": "landmark", "at": [70, 33], "label": "摊位", "lp": "r" },
      { "kind": "npc", "at": [62, 38], "label": "筹备祭典的负责人", "lp": "r", "note": "阿格妮娅第1章在森林小道和库罗普提尔分别用「诱惑」招募帮手，再领回会场。" },
      { "kind": "chest", "at": [75, 18], "tr": [0], "lp": "r", "note": "在舞台右侧台阶的外侧沿地面向北，小棚旁。" }
    ]
  },
  "forest_path": {
    "theme": "forest",
    "size": [100, 70],
    "note": "从库罗普提尔向北进图，主路向北到祭典会场。存档点旁向西分岔，短路往北取治愈葡萄；主路往西南过石拱桥。桥西的岔口向南再折东取风之精灵石，向东北下水可去水车小屋。小屋码头上岸后可取毛皮铠甲和织物图样。水路向西北绕到薄暗之森的独立水口，中途有另一处靠岸点接森林陆路。薄暗之森的陆口则从西侧岔路走陆路抵达。去兽道从存档点以南的岔口向东，乘独木舟过水后上岸，再沿东侧小路进图。",
    "zones": [
      { "kind": "forest", "poly": [[0, 0], [41, 0], [31, 5], [0, 5]] },
      { "kind": "forest", "poly": [[0, 48], [23, 49], [33, 70], [0, 70]] },
      { "kind": "forest", "poly": [[65, 61], [100, 60], [100, 70], [60, 70]] },
      { "kind": "water", "poly": [[78, 42], [86, 42], [87, 50], [91, 54], [88, 57], [80, 57], [79, 50]] },
      { "kind": "water", "poly": [[0, 7], [35, 7], [36, 23], [39, 23], [40, 27], [41, 23], [47, 23], [47, 42], [48, 46], [48, 51], [45, 53], [42, 50], [42, 46], [34, 46], [34, 42], [36, 42], [37, 39], [40, 39], [40, 30], [30, 30], [30, 14], [16, 14], [16, 18], [11, 18], [11, 15], [0, 15]] },
      { "kind": "house", "rect": [37, 12, 8, 6], "label": "水车小屋" },
      { "kind": "deck", "rect": [76, 43, 4, 5], "label": "东侧渡口" }
    ],
    "paths": [
      { "kind": "main", "pts": [[63, 64], [63, 40], [63, 34], [63, 21]], "label": "南口至祭典会场" },
      { "kind": "main", "pts": [[63, 34], [57, 34], [52, 46], [49, 46]], "label": "从存档点向西南到石拱桥", "smooth": false },
      { "kind": "minor", "pts": [[63, 40], [76, 43], [76, 46], [80, 46]], "label": "往东侧渡口", "smooth": false },
      { "kind": "boat", "pts": [[80, 46], [83, 46], [83, 54], [88, 54]], "label": "乘独木舟向东过水", "smooth": false, "route": { "to": "兽道西口", "steps": ["从库罗普提尔向北进入森林小道，沿东侧小路走到码头。", "乘独木舟过河，上岸以后继续沿东侧小路进入兽道。"], "sources": [{ "label": "ArrPeeGeeZ · 兽道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_13.html" }, { "label": "桀呐 · 森林小路与野兽道", "url": "https://www.bilibili.com/opus/788598902476505095" }], "from": "森林小道东侧渡口" }},
      { "kind": "minor", "pts": [[30, 46], [30, 57], [45, 57]], "label": "桥西岔口向南再折东，取风之精灵石", "smooth": false, "route": { "from": "森林小道存档点", "to": "风之精灵石宝箱", "steps": ["从存档点向西南走，过石拱桥到西岸。", "沿白篱笆旁的岔路绕到桥南低处，向东走到水边开箱。"], "sources": [{ "label": "水子哥 · 过石拱桥后绕到桥南开箱（29:01–29:08）", "url": "https://www.bilibili.com/video/BV1uc411x7Lj/?t=1741" }] } },
      { "kind": "minor", "pts": [[57, 34], [50, 11]], "label": "存档点以西向北取治愈葡萄" },
      { "kind": "minor", "pts": [[63, 34], [59, 32]], "label": "存档点旁的老妇人之子" },
      {
        "kind": "boat",
        "pts": [[36, 42], [43, 42], [43, 27], [40, 27]],
        "smooth": false,
        "label": "划船到隔河的水车小屋",
        "route": {
          "from": "森林小道西段渡口",
          "to": "存档点西北、隔河的水车小屋",
          "steps": [
            "先在存档点附近探查／探听老妇人之子",
            "从存档点沿西路到岔口，沿东北支路下水，划到存档点西北的对岸",
            "在水车小屋旁上岸，进入屋内拾取显现的库罗普织物图样"
          ],
          "caution": "未探听老妇人之子时不会显现任务道具。",
          "sources": [
            { "label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html" },
            { "label": "水子哥 · 登船、靠屋及毛皮铠甲开箱（29:12–29:20）", "url": "https://www.bilibili.com/video/BV1uc411x7Lj/?t=1752" }
          ]
        }
      },
      { "kind": "minor", "pts": [[40, 27], [40, 17]], "label": "上岸后进水车小屋" },
      { "kind": "boat", "pts": [[43, 27], [33, 27], [33, 11], [13, 11], [3, 11]], "label": "从水车小屋旁向西北划进薄暗之森", "smooth": false },
      { "kind": "minor", "pts": [[30, 46], [34, 37], [36, 37], [36, 42]], "label": "西段岔口至水车小屋渡口", "smooth": false },
      { "kind": "minor", "pts": [[88, 54], [91, 54], [91, 48], [98, 48]], "label": "东岸上岸后通兽道", "smooth": false },
      { "kind": "boat", "pts": [[13, 11], [13, 17], [16, 17]], "label": "西北水道划往陆口附近", "smooth": false },
      { "kind": "minor", "pts": [[16, 17], [19, 17], [19, 23]], "label": "西北上岸后接薄暗之森陆路", "smooth": false },
      { "kind": "bridge", "pts": [[49, 46], [40, 47]], "label": "通西岸的石拱桥", "smooth": false },
      { "kind": "main", "pts": [[40, 47], [35, 47], [30, 46], [19, 35], [19, 23], [3, 23]], "label": "过桥后沿西岸陆路通薄暗之森", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [63, 64], "to": "cropdale", "label": "往库罗普提尔", "lp": "r" },
      { "kind": "exit", "at": [63, 21], "to": "festival_grounds", "label": "往祭典会场", "lp": "r" },
      { "kind": "exit", "at": [3, 23], "to": "veil_of_trees", "label": "往薄暗之森陆口", "lp": "b" },
      { "kind": "exit", "at": [98, 48], "to": "animal_trail", "label": "往兽道", "lp": "t" },
      { "kind": "ship", "at": [80, 46], "label": "东侧下水点", "lp": "t" },
      { "kind": "chest", "at": [50, 11], "tr": [0], "lp": "t" },
      { "kind": "chest", "at": [45, 57], "tr": [1], "lp": "r", "note": "过石拱桥到西岸后，从岔路绕到桥南低处的水边。" },
      { "kind": "chest", "at": [40, 17], "tr": [2], "lp": "t", "note": "水车小屋内，乘独木舟靠岸后进屋" },
      { "kind": "npc", "at": [59, 32], "label": "老妇人之子", "npc": [0], "lp": "t" },
      { "kind": "save", "at": [63, 34], "label": "存档点", "lp": "r" },
      { "kind": "landmark", "at": [39, 15], "label": "水车小屋（织物图样）", "lp": "l" },
      { "kind": "ship", "at": [40, 27], "label": "水车小屋上岸点", "lp": "t" },
      { "kind": "exit", "at": [3, 11], "to": "veil_of_trees", "label": "往薄暗之森水口", "lp": "t" },
      { "kind": "ship", "at": [36, 42], "label": "西段下水点", "lp": "r" },
      { "kind": "ship", "at": [88, 54], "label": "东侧上岸点", "lp": "b" },
      { "kind": "ship", "at": [16, 17], "label": "西北上岸点", "lp": "t" }
    ]
  },
  "veil_of_trees": {
    "theme": "forest",
    "size": [100, 70],
    "note": "从东南陆口进林，往西到岔口后折向西北进入横道。横道东段向北绕过倒木取治愈葡萄，西段向南下阶取醒神李子。主路在横道西端转北，绕到大树根旁的岔路，沿斜倒木下到低处，再从横道下穿过，取滑溜果实。继续北行，向东进树后的隐藏支路取还魂橄榄，或向西过存档点挑战杜欧尔杜欧尔。森林小道的水车小屋左侧水路另通一处独立木码头。靠岸后开左上方的敏捷戒指宝箱，再原路划回森林小道。",
    "zones": [
      { "kind": "forest", "poly": [[56, 0], [100, 0], [100, 25], [84, 25], [75, 17], [56, 14]] },
      { "kind": "forest", "poly": [[0, 56], [28, 59], [40, 70], [0, 70]] },
      { "kind": "forest", "poly": [[64, 58], [76, 62], [74, 70], [62, 70]] },
      { "kind": "grass", "rect": [6, 6, 25, 12], "label": "野猪巢穴" },
      { "kind": "grass", "circle": [20, 37, 4], "label": "覆盆子丛" },
      { "kind": "water", "poly": [[100, 42], [80, 42], [80, 38], [77, 39], [77, 49], [100, 49]] },
      { "kind": "deck", "rect": [78, 38, 5, 4] }
    ],
    "paths": [
      { "kind": "main", "pts": [[97, 59], [83, 59]] },
      { "kind": "stairs", "pts": [[83, 59], [70, 44]], "label": "陆口转西北上阶" },
      { "kind": "main", "pts": [[70, 44], [59, 44], [35, 44], [26, 44], [26, 35], [33, 31]], "smooth": false, "label": "横道西端向北绕树根" },
      { "kind": "minor", "pts": [[83, 59], [58, 59]], "label": "入口西侧短路" },
      { "kind": "minor", "pts": [[59, 44], [59, 30], [72, 30]], "label": "折北绕过倒木取治愈葡萄", "smooth": false },
      { "kind": "stairs", "pts": [[35, 44], [35, 54], [21, 54]], "label": "向南下阶取醒神李子", "smooth": false },
      { "kind": "hidden", "pts": [[42, 18], [60, 18]], "label": "存档点以东的隐藏小路" },
      { "kind": "boat", "pts": [[97, 45], [80, 45], [80, 39]], "label": "划船到独立小码头", "smooth": false, "route": { "from": "森林小道的水车小屋左侧", "to": "薄暗之森独立小码头", "steps": ["从森林小道乘独木舟，经水车小屋左侧的独立水口进图。", "在有灯的木码头上岸，开左上方的红宝箱。去林中主路时原路划回森林小道，再从陆口进入。"], "sources": [{ "label": "实机录像 · 敏捷戒指的水口与木码头（37:18）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=11&t=2238" }, { "label": "NightlyGamingBinge · 阿格妮娅第1章", "url": "https://nightlygamingbinge.com/octopath-traveler-ii-agnea-chapter-1/" }, { "label": "桀呐 · 微暗之森手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095" }]}},
      { "kind": "minor", "pts": [[80, 39], [80, 35], [76, 34]], "label": "从独立木码头走到左上方的敏捷戒指宝箱", "smooth": false },
      { "kind": "minor", "pts": [[42, 31], [42, 38], [42, 48]], "label": "沿斜倒木下行，从横道下穿过", "smooth": false, "route": { "from": "大树根旁的路口", "to": "横道下方的宝箱支路", "steps": ["向南沿斜倒木走到较低一层。", "沿支路从横道下穿过，到低处的火把旁，再折向滑溜果实宝箱。"], "sources": [{ "label": "实机录像 · 走斜倒木下层取滑溜果实（34:29）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=20&t=2069" }] } },
      { "kind": "minor", "pts": [[42, 48], [47, 52]], "label": "下层火把旁取滑溜果实" },
      { "kind": "main", "pts": [[33, 31], [42, 31], [42, 18], [42, 11], [28, 11], [16, 11]], "smooth": false, "label": "树根岔口向北再折西到巢穴" }
    ],
    "pois": [
      { "kind": "exit", "at": [97, 59], "to": "forest_path", "label": "陆路回森林小道", "lp": "b" },
      { "kind": "chest", "at": [72, 30], "tr": [1], "lp": "t", "note": "横道东段向北，绕过倒木后向东" },
      { "kind": "chest", "at": [21, 54], "tr": [2], "lp": "l", "note": "横道西段向南下阶，再折西走到尽头" },
      { "kind": "chest", "at": [47, 52], "tr": [3], "lp": "r", "note": "从横道西端向北绕过树根，沿斜倒木下行，从横道下穿过，到火把旁开箱" },
      { "kind": "chest", "at": [60, 18], "tr": [4], "lp": "t", "note": "存档点之前，转入东侧大树后的小路" },
      { "kind": "chest_red", "at": [76, 34], "tr": [0], "lp": "t", "note": "从水车小屋左侧乘独木舟进来，靠灯旁的木码头上岸，宝箱在左上方" },
      { "kind": "save", "at": [28, 11], "label": "存档点", "lp": "t" },
      { "kind": "boss", "at": [16, 11], "label": "杜欧尔杜欧尔", "lp": "b" },
      { "kind": "danger", "at": [26, 35], "label": "野猪蹄印", "lp": "l" },
      { "kind": "landmark", "at": [59, 30], "label": "倒木", "lp": "l" },
      { "kind": "landmark", "at": [33, 31], "label": "大树根", "lp": "t" },
      { "kind": "exit", "at": [97, 45], "to": "forest_path", "label": "划船回森林小道", "lp": "b" },
      { "kind": "ship", "at": [80, 39], "label": "独立木码头", "lp": "r", "note": "取敏捷戒指后，沿原水路回森林小道，再从陆口继续探索。" }
    ],
    "crossings": [
      { "at": [42, 44], "labelAt": [44, 43], "over": 2, "under": 9, "note": "斜倒木支路从横道下穿过；取宝箱应从北侧树根路口绕下去。" }
    ]
  },
  "animal_trail": {
    "theme": "forest",
    "size": [100, 70],
    "note": "在森林小道乘独木舟过水后上岸，从野兽道西口步行进图。入口后的直道上有第1部的狂暴杜欧尔杜欧尔和第2部的怪异的影子。直道东侧分岔的南支绕过树丛，再折回红色的宁静药草宝箱。取箱后回岔口走北支，经短阶到什卡巴果空地和存档点。第2部继续向东到尽头，挑战潜伏之影。",
    "zones": [
      { "kind": "forest", "poly": [[0, 0], [100, 0], [100, 16], [70, 20], [40, 14], [0, 22]] },
      { "kind": "forest", "poly": [[0, 58], [40, 52], [56, 70], [0, 70]] },
      { "kind": "forest", "poly": [[74, 52], [100, 44], [100, 70], [72, 70]] },
      { "kind": "grass", "circle": [84, 24, 7] },
      { "kind": "grass", "rect": [84, 18, 14, 14], "label": "野兽道尽头" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 40], [12, 40]], "label": "森林小道陆口" },
      { "kind": "main", "pts": [[12, 40], [32, 40], [42, 40], [59, 40]], "label": "西口向东至分岔" },
      { "kind": "main", "pts": [[59, 40], [59, 34], [75, 34], [75, 24], [84, 24]], "label": "北支折上空地和存档点", "smooth": false },
      { "kind": "minor", "pts": [[59, 40], [59, 47], [64, 47], [64, 60], [76, 60], [76, 53]], "label": "南支绕到宁静药草宝箱", "smooth": false, "route": { "to": "宁静药草宝箱", "steps": ["从入口向东，过剧情战后到分岔。", "走南支绕过树丛，向北折回红色宝箱。取箱后原路回岔口，上短阶去空地。"], "sources": [{ "label": "锁屏怪 · 10:54–11:14 宝箱支路与主路的短阶", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=32&t=654" }, { "label": "桀呐 · 野兽道手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095" }], "from": "剧情战以东的分岔" }},
      { "kind": "main", "pts": [[84, 24], [97, 24]], "label": "空地向东至尽头" }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 40], "to": "forest_path", "label": "回森林小道", "lp": "b" },
      { "kind": "boss", "at": [32, 40], "label": "怪异的影子（第2部）", "lp": "t", "note": "由奥修特「挑衅」开战" },
      { "kind": "landmark", "at": [85, 29], "label": "什卡巴果", "lp": "b" },
      { "kind": "npc", "at": [80, 27], "label": "乌利乌利", "lp": "l" },
      { "kind": "save", "at": [87, 24], "label": "存档点", "lp": "t" },
      { "kind": "chest_red", "at": [76, 53], "tr": [0], "lp": "r", "note": "第1部击败多尔朵尔后，在树丛东侧从南面接近红箱。" },
      { "kind": "boss", "at": [42, 40], "label": "狂暴杜欧尔杜欧尔（第1部，入口后向东即遇）", "lp": "b" },
      { "kind": "boss", "at": [97, 24], "label": "潜伏之影（第2部）", "lp": "b" },
      { "kind": "landmark", "at": [59, 40], "label": "分岔（南侧宝箱、北侧空地）", "lp": "r" },
      { "kind": "landmark", "at": [78, 21], "label": "中央空地", "lp": "t" }
    ]
  }
});

OT2.addDetail("leaflands", {
  "east_cropdale_trail": {
    "theme": "forest",
    "size": [100,70],
    "note": "从库罗普提尔东口往东，沿桥前南支先进栅门取安眠鼠尾草。过桥到存档点，北路绕向克拉克里奇港停泊所，靠北出口的岔路向南取1600叶。存档点向南，东面短支路取活力荔枝，主路折向西。接近南库罗普提尔森道的陆口前向西去渡口：乘独木舟往北，穿过桥下到瀑布边上岸取圆盾；往南沿河可进入南库罗普提尔森道。陆口和水口分开。",
    "zones": [
      {"kind":"water","poly":[[17,21],[26,21],[27,47],[27,54],[25,59],[23,60],[23,67],[15,67],[15,56],[19,54],[19,44],[18,33]]},
      {"kind":"forest","poly":[[0,0],[70,0],[67,9],[53,12],[47,23],[28,20],[12,21],[0,18]]},
      {"kind":"forest","poly":[[75,42],[100,40],[100,70],[66,70],[66,53]]},
      {"kind":"deck","rect":[26,47,5,5],"label":"渡口"},
      {"kind":"deck","rect":[19,20,4,3]}
    ],
    "paths": [
      {"kind":"main","pts":[[3,34],[9,34],[18,34]],"label":"西口到桥头","smooth":false},
      {"kind":"bridge","pts":[[18,34],[27,34]],"label":"东西向桥面","smooth":false},
      {"kind":"main","pts":[[27,34],[48,34],[54,34],[58,30],[78,30],[78,6],[96,6]],"label":"过桥到存档点，再折北往港口","smooth":false},
      {"kind":"main","pts":[[54,34],[54,47],[54,51],[34,51],[34,58],[45,58],[45,67]],"label":"存档点南行，折向西再往南口","smooth":false},
      {"kind":"minor","pts":[[34,51],[30,51],[29,49],[26,49]],"label":"南路岔口向西到渡口","smooth":false},
      {"kind":"boat","pts":[[26,49],[23,49],[23,56],[19,58],[19,65]],"label":"沿河向南通南库罗普提尔森道","smooth":false,"route":{"from":"南侧陆路旁的木码头","to":"南库罗普提尔森道水口","steps":["上船后沿下游驶离本图，保持乘船状态进入南库罗普提尔森道。","去星落之泉时，过下一张地图的石拱桥再向西找木码头。"],"sources":[{"label":"幻幻OvO · P27 南森道水口与桥下航行 2:44","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=27&t=164"}]}},
      {"kind":"minor","pts":[[78,30],[83,38]],"label":"北路南侧支路（1600叶）","smooth":false},
      {"kind":"minor","pts":[[54,47],[70,47],[70,41]],"label":"南侧空地偏东的活力荔枝","smooth":false},
      {"kind":"boat","pts":[[23,49],[23,34],[22,22]],"label":"从桥下北上至圆盾靠岸点","smooth":false,"route":{"to":"圆盾宝箱","steps":["沿南侧陆路到下游岔口，向西到独木舟渡口。","乘独木舟向北穿过桥下，在左岸带灯的木码头上岸，沿短坡走到瀑布边的圆盾宝箱。"],"sources":[{"label":"水子哥 · P9 穿桥下、左岸停船与圆盾 4:25–4:38","url":"https://www.bilibili.com/video/BV1uc411x7Lj/?t=265"},{"label":"桀呐 · 东、南库罗普提尔森道手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}],"from":"河边码头"}},
      {"kind":"minor","pts":[[9,34],[9,42],[13,42]],"label":"桥前南侧栅门内","smooth":false},
      {"kind":"minor","pts":[[22,22],[18,22],[18,18]],"label":"北端靠岸后取圆盾","smooth":false}
    ],
    "pois": [
      {"kind":"exit","at":[3,34],"to":"cropdale","label":"往库罗普提尔","lp":"b"},
      {"kind":"exit","at":[96,6],"to":"wildlands/crackridge_anchorage","label":"往克拉克里奇港停泊所","lp":"l"},
      {"kind":"exit","at":[45,67],"to":"south_cropdale_trail","label":"往南库罗普提尔森道陆口","lp":"r"},
      {"kind":"ship","at":[26,49],"label":"独木舟（往星落之泉）","lp":"l","note":"顺流南下经南库罗普提尔森道，在风之护符宝箱旁上岸再步行入洞"},
      {"kind":"npc","at":[48,34],"label":"阿尔","npc":[0],"lp":"t","note":"仅阿格妮娅为初始主角时出现"},
      {"kind":"chest","at":[18,18],"tr":[0],"lp":"r","note":"从中段渡口划过桥下，在北端上岸取箱"},
      {"kind":"chest","at":[70,41],"tr":[1],"lp":"l","note":"存档点南侧空地的东面，半隐蔽"},
      {"kind":"chest","at":[83,38],"tr":[2],"lp":"l","note":"东段第二个岔口朝南（克拉克里奇港出口南侧）"},
      {"kind":"chest","at":[13,42],"tr":[3],"lp":"r","note":"库罗普提尔出口过桥前、南侧栅门内"},
      {"kind":"save","at":[54,34],"label":"存档点","lp":"t"},
      {"kind":"exit","at":[19,65],"to":"south_cropdale_trail","label":"往南库罗普提尔森道水口","lp":"l"},
      {"kind":"ship","at":[22,22],"label":"圆盾靠岸点","lp":"r"}
    ],
    "crossings": [
      {"at":[23,34],"over":1,"under":8,"labelAt":[34,24],"drawBelow":true,"note":"圆盾走桥下水路，桥面与水路不相通。"}
    ],
    "sources": [
      {"label":"水子哥 · P9 村口宝箱、桥和圆盾水路 4:10–4:43","url":"https://www.bilibili.com/video/BV1uc411x7Lj/?t=250"},
      {"label":"Shy夏夏 · 东库罗普提尔森道四个宝箱的简中名与实景","url":"https://www.gamersky.com/handbook/202302/1570550_43.shtml"}
    ]
  },
  "south_cropdale_trail": {
    "theme": "forest",
    "size": [100,70],
    "note": "东北端陆路来自东库罗普提尔森道，先折西，三角岔路向北可取治愈葡萄M。主路向南到存档点旁的横道，向东通南欧兹拉修荒道，向西过桥通北韦尔格罗夫森道；西端岔路向北是祭典花环。去星落之泉从东库罗普提尔森道乘独木舟，由本图北侧水口驶入，从石拱桥下向南，转西靠灯旁木码头。上岸向左取风之护符，再沿码头南侧的短路步行入洞。",
    "zones": [
      {"kind":"water","poly":[[42,0],[49,0],[49,49],[47,53],[37,53],[37,59],[31,59],[31,49],[42,49]]},
      {"kind":"forest","poly":[[0,39],[16,47],[23,59],[26,70],[0,70]]},
      {"kind":"forest","poly":[[78,0],[96,0],[98,12],[91,12],[89,17],[78,10]]},
      {"kind":"deck","rect":[34,57,6,3]}
    ],
    "paths": [
      {"kind":"main","pts":[[94,7],[94,23],[83,23],[71,23]],"label":"东北陆口折西至三角岔路","smooth":false},
      {"kind":"main","pts":[[71,23],[64,30],[64,40],[83,40]],"label":"从三角岔路向南，经存档点后向东","smooth":false},
      {"kind":"minor","pts":[[64,40],[50,40]],"label":"存档点旁向西至桥头","smooth":false},
      {"kind":"bridge","pts":[[50,40],[41,40]],"label":"过河道的东西向桥","smooth":false},
      {"kind":"main","pts":[[41,40],[33,40],[33,46],[20,46],[20,34],[13,34],[3,34]],"label":"桥西端折往北韦尔格罗夫森道","smooth":false},
      {"kind":"boat","pts":[[45,7],[45,40],[45,51],[34,51],[34,58]],"label":"由北侧水口穿过石拱桥，转西靠木码头","smooth":false,"route":{"from":"东库罗普提尔森道的水口","to":"星落之泉外的木码头","steps":["从东库罗普提尔森道下游码头搭独木舟南下，经过水口切换到南库罗普提尔森道。","继续向南穿过石拱桥，在河湾向西转到带灯的木码头靠岸。"],"sources":[{"label":"实机录像 · 南森道水口、石拱桥与木码头（2:44）","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=27&t=164"}]}},
      {"kind":"minor","pts":[[13,34],[13,27],[10,24],[10,12]],"label":"西端向北取祭典花环","smooth":false},
      {"kind":"minor","pts":[[64,40],[64,45],[60,49],[65,55],[65,61],[58,61],[54,57],[49,57]],"label":"存档点附近的南侧折返路","smooth":false},
      {"kind":"minor","pts":[[38,62],[31,62]],"label":"登陆后向西取风之护符","smooth":false},
      {"kind":"minor","pts":[[83,23],[70,14],[62,14],[50,14]],"label":"由三角路北端向西取治愈葡萄M","smooth":false},
      {"kind":"minor","pts":[[34,58],[38,58],[38,62],[36,62],[36,68]],"label":"靠岸后向南步行进星落之泉","smooth":false,"route":{"from":"东库罗普提尔森道靠近南出口的码头","to":"星落之泉洞口","steps":["在东库罗普提尔森道的下游码头乘独木舟，经水口进入南库罗普提尔森道。","从石拱桥下往南，转西靠有灯的木码头，上岸后向左可取风之护符。","沿码头南侧短路步行切换到星落之泉，顺洞内石阶下到存档点。"],"sources":[{"label":"实机录像 · 木码头上岸换图到星落之泉（3:00）","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=27&t=180"},{"label":"Game8 · 星落之泉（带实景截图）","url":"https://game8.jp/octopathtraveler2/517150"},{"label":"桀呐 · 东、南库罗普提尔森道手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}]}},
      {"kind":"minor","pts":[[62,14],[71,23]],"label":"三角路西侧连接","smooth":false}
    ],
    "pois": [
      {"kind":"exit","at":[94,7],"to":"east_cropdale_trail","label":"往东库罗普提尔森道陆口","lp":"l"},
      {"kind":"exit","at":[83,40],"to":"wildlands/south_oresrush_wilds","label":"往南欧兹拉修荒道","lp":"l"},
      {"kind":"exit","at":[3,34],"to":"north_wellgrove_trail","label":"往北韦尔格罗夫森道","lp":"b"},
      {"kind":"exit","at":[36,68],"to":"starfall_spring","label":"步行进洞往星落之泉","lp":"r"},
      {"kind":"chest","at":[31,62],"tr":[0],"lp":"r","note":"上岸后在木码头左侧开箱"},
      {"kind":"chest","at":[10,12],"tr":[1],"lp":"r","note":"通往北韦尔格罗夫森道的出口北侧"},
      {"kind":"chest","at":[50,14],"tr":[2],"lp":"r","note":"从东库罗普提尔森道入口向西走"},
      {"kind":"exit","at":[45,7],"label":"往东库罗普提尔森道水口","lp":"r","to":"east_cropdale_trail"},
      {"kind":"ship","at":[34,58],"label":"星落之泉外木码头","lp":"l","note":"木码头旁有灯。上岸向左开风之护符宝箱，朝南步行入洞。"},
      {"kind":"save","at":[64,40],"label":"存档点","lp":"t"}
    ],
    "crossings": [
      {"at":[45,40],"over":3,"under":5,"labelAt":[47,35],"drawBelow":true,"note":"陆路走石拱桥，独木舟从桥下穿过。"}
    ]
  },
  "starfall_spring": {
    "theme": "cave",
    "size": [100, 70],
    "note": "从南库罗普提尔森道的木码头上岸后步行入洞。过存档点向东，沿弧形石阶向南下到第一处分岔。向东穿过狭窄岩口，再沿岩台转向东南取睡眠粉瓶。折返后走西南楼梯，到平台可向西北取暗之精灵石，再从平台沿池边石阶往下。主路绕过岩壁到瀑布岔口，向北上阶穿过岩洞口可取清醒之石。由岔口向西南下阶，沿下层通道向西绕过石笋可取6000叶。下层通道中途可向北穿过石拱门，走短阶到君王所在的高台，击败后继续向西取高阶神官护符。",
    "zones": [
      { "kind": "water", "poly": [[33, 34], [37, 37], [39, 41], [38, 47], [39, 53], [35, 55], [32, 52], [33, 46]] },
      { "kind": "room", "rect": [20, 18, 13, 12], "label": "瀑布西侧凹室" },
      { "kind": "room", "rect": [5, 37, 20, 10], "label": "君王之间" },
      { "kind": "rock", "poly": [[70, 10], [100, 10], [100, 37], [81, 36], [71, 27]] }
    ],
    "paths": [
      { "kind": "stairs", "pts": [[54, 5], [54, 19]], "label": "北口下石阶到存档点", "smooth": false },
      { "kind": "main", "pts": [[54, 19], [54, 23], [61, 23]], "label": "过存档点后向东到弧形石阶", "smooth": false },
      { "kind": "minor", "pts": [[66, 35], [73, 35], [77, 39], [84, 43]], "label": "穿过东侧岩口，沿岩台去睡眠粉瓶", "smooth": false },
      { "kind": "stairs", "pts": [[66, 35], [54, 40]], "label": "向西南下第一段楼梯" },
      { "kind": "minor", "pts": [[54, 40], [45, 24]], "label": "楼梯后向西北", "route": { "from": "第一段楼梯下", "to": "暗之精灵石宝箱", "steps": ["下台阶到岔口，往西北走到宝箱。", "取完折返平台，沿池边楼梯往下。"], "sources": [{ "label": "Neoseeker · 星落之泉实走攻略", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Starfall_Spring" }, { "label": "桀呐 · 星落之泉手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095" }]}},
      { "kind": "main", "pts": [[57, 48], [69, 53], [69, 57], [41, 57]], "label": "南绕岩壁至瀑布岔口", "smooth": false },
      { "kind": "stairs", "pts": [[41, 57], [41, 44], [46, 39], [32, 33]], "label": "瀑布岔口向北上阶到岩洞口", "smooth": false },
      { "kind": "stairs", "pts": [[41, 57], [35, 63], [30, 63]], "label": "下到南侧通道" },
      { "kind": "minor", "pts": [[30, 63], [12, 63], [12, 56]], "label": "下层通道向西绕过石笋（6000叶）", "smooth": false },
      { "kind": "main", "pts": [[30, 63], [30, 50]], "label": "下层通道向北到石拱门", "smooth": false },
      { "kind": "minor", "pts": [[17, 43], [8, 43]], "label": "君王身后的高阶神官护符" },
      { "kind": "stairs", "pts": [[61, 23], [65, 25], [66, 28], [66, 35]], "label": "出存档平台后下弧形石阶至岔口", "route": { "from": "存档点东侧", "to": "第一处分岔", "steps": ["过存档点后向东，再沿弧形石阶下到岔口。", "向东穿岩口取睡眠粉瓶，或向西南继续下楼。"], "sources": [{ "label": "水子哥的综合游戏室 · 12:58–13:05 实机", "url": "https://www.bilibili.com/video/BV1yQ4y1c7BW/?t=778" }, { "label": "幻幻OvO · 3:17–3:22 实机", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=27&t=197" }] } },
      { "kind": "stairs", "pts": [[54, 40], [55, 44], [57, 48]], "label": "暗之精灵石岔口沿池边下阶", "route": { "from": "暗之精灵石支路所在的平台", "to": "通往瀑布岔口的下层陆路", "steps": ["从平台沿着池边的宽石阶下到下层。", "沿下层陆路绕过岩壁，走到瀑布岔口。"], "sources": [{ "label": "水子哥的综合游戏室 · 13:07–13:12 实机", "url": "https://www.bilibili.com/video/BV1yQ4y1c7BW/?t=787" }, { "label": "幻幻OvO · 4:09–4:12 实机", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=27&t=249" }] } },
      { "kind": "minor", "pts": [[32, 33], [27, 30], [27, 24]], "label": "穿岩洞口至清醒之石凹室", "smooth": false, "route": { "from": "瀑布岔口上方的岩洞口", "to": "清醒之石宝箱", "steps": ["从瀑布岔口向北上台阶。", "穿过天然岩洞口，走到凹室里的宝箱。"], "sources": [{ "label": "水子哥的综合游戏室 · 13:13–13:19 实机", "url": "https://www.bilibili.com/video/BV1yQ4y1c7BW/?t=793" }] } },
      { "kind": "stairs", "pts": [[30, 50], [28, 46], [23, 43], [17, 43]], "label": "过石拱门后走短阶至君王高台", "route": { "from": "下层通道北侧的石拱门", "to": "君王高台", "steps": ["离开下层通道，向北穿过石拱门。", "上短石阶到高台，继续向西会触发危险预感。"], "sources": [{ "label": "水子哥的综合游戏室 · 13:30–13:36 实机", "url": "https://www.bilibili.com/video/BV1yQ4y1c7BW/?t=810" }, { "label": "幻幻OvO · 6:16–6:22 实机", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=27&t=376" }] } }
    ],
    "pois": [
      { "kind": "exit", "at": [54, 5], "to": "south_cropdale_trail", "label": "洞口（回南库罗普提尔森道上岸处）", "lp": "r" },
      { "kind": "save", "at": [54, 19], "label": "存档点", "lp": "l" },
      { "kind": "chest", "at": [84, 43], "tr": [3], "lp": "r", "note": "从第一处分岔向东穿过狭窄岩口，沿岩台转向东南。" },
      { "kind": "landmark", "at": [60, 37.5], "label": "第一段楼梯", "lp": "b" },
      { "kind": "chest", "at": [45, 24], "tr": [2], "lp": "l" },
      { "kind": "landmark", "at": [35, 38], "label": "瀑布", "lp": "l" },
      { "kind": "chest", "at": [27, 24], "tr": [1], "lp": "t", "note": "从瀑布岔口上台阶，穿过天然岩洞口进入凹室。" },
      { "kind": "chest", "at": [12, 56], "tr": [4], "lp": "t", "note": "从瀑布岔口下弧形石阶，在下层沿岸向西绕过石笋。" },
      { "kind": "danger", "at": [23, 43], "label": "危险预感", "lp": "b", "note": "靠近君王时游戏会提示危险" },
      { "kind": "boss", "at": [17, 43], "label": "君王", "lp": "t" },
      { "kind": "chest_red", "at": [8, 43], "tr": [0], "lp": "l", "note": "击败君王后才能拿到" }
    ]
  },
  "north_wellgrove_trail": {
    "theme": "forest",
    "size": [100,70],
    "note": "从东侧入口下坡到横道，沿横道向东进山洞拿风之精灵石M。沿横道向西接近存档点。找舞踏姬祭坛时，从存档点朝东走，到路标往南下短木阶，再转西，绕到树根后的洞口。存档点西侧的岔路通往东韦尔格罗夫森道，并可取卫兵之盾和活力石榴L。往汀巴雷因则从东北坡上北部回环，在西北出口离开。",
    "zones": [
      {"kind":"forest","poly":[[0,0],[28,0],[28,14],[16,21],[0,19]]},
      {"kind":"forest","poly":[[77,42],[100,38],[100,70],[67,70]]},
      {"kind":"forest","poly":[[23,50],[42,53],[58,70],[21,70]]}
    ],
    "paths": [
      {"kind":"main","pts":[[97,35],[79,35],[67,43],[67,54]],"label":"南库罗普提尔森道至东侧横道","smooth":false,"route":{"to":"往南汀巴雷因森道的西口","steps":["由南库罗普提尔森道西行下坡，绕过祭坛岔口后到存档点。","从存档点沿斜坡向东北，绕到北侧回环，再沿西北支路走到南汀巴雷因森道。"],"sources":[{"label":"水子哥 · 1:09–2:22 森道岔路及宝箱","url":"https://www.bilibili.com/video/BV1aa4y1C7wx/?t=69"},{"label":"Shy夏夏 · 森道五个宝箱及祭坛","url":"https://www.gamersky.com/handbook/202302/1570550_108.shtml"},{"label":"桀呐 · 北、东韦尔格罗夫森道手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}],"from":"从库罗普提尔来的岔路"}},
      {"kind":"main","pts":[[34,46],[29,46],[15,46],[8,46],[8,66]],"label":"存档点往西南出口","smooth":false},
      {"kind":"hidden","pts":[[55,54],[55,62],[51,62],[51,59]],"label":"路标旁下阶，绕到树根后的祭坛入口","smooth":false,"route":{"from":"存档点东侧的岔路","to":"舞踏姬祭坛","steps":["从存档点向东，到路标旁向南下短木阶。","阶脚向西，绕到树根前向北走进被树冠挡住的洞口。"],"sources":[{"label":"伊汐清尘 · 0:22–0:33 从森道下阶进入祭坛","url":"https://www.bilibili.com/video/BV1L54y1c7xA/?p=14&t=22"},{"label":"RPG Site · 舞踏姬祭坛","url":"https://www.rpgsite.net/feature/13852-octopath-traveler-ii-ex-skills-unlock-guide"}]}},
      {"kind":"minor","pts":[[35,29],[35,33]],"label":"北部纵路尽头的还魂橄榄M","smooth":false},
      {"kind":"minor","pts":[[12,15],[35,15],[35,23],[35,29],[47,29],[57,23]],"label":"西北出口下方的深处回环","smooth":false},
      {"kind":"stairs","pts":[[29,46],[29,51],[24,54]],"label":"存档点以西第一处南侧台阶","smooth":false},
      {"kind":"hidden","pts":[[67,54],[73,54],[83,54]],"label":"东侧横道尽头的风之精灵石M","smooth":false},
      {"kind":"minor","pts":[[15,46],[15,36],[18,36]],"label":"西南口上方，大树北侧凹地","smooth":false},
      {"kind":"main","pts":[[67,54],[55,54],[39,54],[39,46],[34,46]],"label":"横道西行至存档点","smooth":false},
      {"kind":"main","pts":[[29,46],[47,36],[57,36],[57,23],[40,23],[35,23]],"label":"存档点向东北上坡，经北部回环","smooth":false},
      {"kind":"minor","pts":[[40,23],[40,16],[54,16],[54,9],[38,9]],"label":"北部回环往最高处折返取箱","smooth":false}
    ],
    "pois": [
      {"kind":"exit","at":[12,15],"to":"south_timberain_trail","label":"往南汀巴雷因森道","lp":"r"},
      {"kind":"exit","at":[97,35],"to":"south_cropdale_trail","label":"往南库罗普提尔森道","lp":"t"},
      {"kind":"exit","at":[8,66],"to":"east_wellgrove_trail","label":"往东韦尔格罗夫森道","lp":"r"},
      {"kind":"exit","at":[51,59],"to":"altar_lady_of_grace","label":"舞踏姬祭坛入口","dir":"南","lp":"l"},
      {"kind":"landmark","at":[51,62],"label":"挡住洞口视线的大树","lp":"b"},
      {"kind":"chest","at":[83,54],"tr":[0],"lp":"r","note":"从库罗普提尔一侧下坡接到横道后，沿横道向东走进隐蔽支路。"},
      {"kind":"chest","at":[24,54],"tr":[1],"lp":"b","note":"存档点向西，从第一段向南的台阶下去。"},
      {"kind":"chest","at":[18,36],"tr":[2],"lp":"t","note":"继续往西，在靠近南口的岔路向北进大树旁的凹地。"},
      {"kind":"chest","at":[35,33],"tr":[3],"lp":"r","note":"从存档点走东北坡，沿北部回环下支绕到纵路南端。"},
      {"kind":"chest_red","at":[38,9],"tr":[4],"lp":"l","note":"北部回环分岔后向北走，沿最高处的折返路走到西端。"},
      {"kind":"save","at":[34,46],"label":"存档点","lp":"t"},
      {"kind":"landmark","at":[55,54],"navigation":"signpost","label":"路标","lp":"t"}
    ]
  },
  "altar_lady_of_grace": {
    "theme": "shrine",
    "size": [100, 70],
    "note": "从北韦尔格罗夫森道的树洞进入，沿长石阶到立柱环绕的祭坛平台。阿格妮娅在队时，调查平台中央偏北的舞姬神像可获得EX技能。",
    "zones": [
      { "kind": "pit", "poly": [[15, 5], [85, 5], [86, 35], [74, 53], [64, 70], [36, 70], [26, 53], [14, 35]] },
      { "kind": "rock", "poly": [[0, 0], [19, 0], [16, 19], [18, 34], [29, 55], [34, 70], [0, 70]] },
      { "kind": "rock", "poly": [[81, 0], [100, 0], [100, 70], [66, 70], [71, 55], [82, 34], [84, 19]] },
      { "kind": "plaza", "poly": [[43, 5], [57, 5], [68, 12], [71, 22], [65, 31], [58, 35], [42, 35], [35, 31], [29, 22], [32, 12]] },
      { "kind": "deck", "rect": [44, 56, 12, 14] },
      { "kind": "deck", "circle": [40, 9, 1.5] },
      { "kind": "deck", "circle": [60, 9, 1.5] },
      { "kind": "deck", "circle": [32, 16, 1.5] },
      { "kind": "deck", "circle": [68, 16, 1.5] },
      { "kind": "deck", "circle": [34, 27, 1.5] },
      { "kind": "deck", "circle": [66, 27, 1.5] }
    ],
    "paths": [
      { "kind": "main", "pts": [[50, 68], [50, 63], [50, 57]], "label": "洞口内侧" },
      { "kind": "stairs", "pts": [[50, 57], [50, 44]], "label": "长石阶起段", "route": { "to": "舞姬神像", "steps": ["在北韦尔格罗夫森道从存档点朝东到路标，向南下木阶，再转西找树洞。", "进洞后沿长石阶直走到柱廊平台，让阿格妮娅调查神像。"], "sources": [{ "label": "伊汐清尘 · 0:22–0:51 入口至神像", "url": "https://www.bilibili.com/video/BV1L54y1c7xA/?p=14&t=22" }], "from": "洞口内侧" }},
      { "kind": "stairs", "pts": [[50, 44], [50, 34]], "label": "长石阶通柱廊平台" },
      { "kind": "main", "pts": [[50, 34], [50, 23], [50, 16]], "label": "到平台北侧的神像" }
    ],
    "pois": [
      { "kind": "exit", "at": [50, 68], "to": "north_wellgrove_trail", "label": "往北韦尔格罗夫森道", "lp": "l" },
      { "kind": "landmark", "at": [50, 63], "label": "洞口内侧", "lp": "r" },
      { "kind": "landmark", "at": [50, 57], "label": "长石阶起点", "lp": "l" },
      { "kind": "stairs", "at": [50, 44], "label": "跨低处的长石阶", "lp": "r" },
      { "kind": "landmark", "at": [50, 34], "label": "柱廊平台", "lp": "r" },
      { "kind": "shrine", "at": [50, 16], "label": "舞姬神像", "lp": "r", "note": "阿格妮娅在队时调查获得EX技能「Windy Refrain」" }
    ],
    "sources": [
      { "label": "Tuzi · 6:27–6:33 祭坛实录", "url": "https://www.bilibili.com/video/BV1UM41177WZ/?t=387" },
      { "label": "MonoGamer · 舞踏姬祭坛实景", "url": "https://ot2.monogamer.net/wp-content/uploads/2023/04/img_03581.webp" }
    ]
  },
  "east_wellgrove_trail": {
    "theme": "forest",
    "size": [100,70],
    "note": "北口下石阶后折向西，断栅后是魔术师短剑。过镇口石拱桥的桥洞后，向东钻到低处空地取清爽果酱，或继续向南穿第二座拱桥到沙地三岔口。三岔口向东绕到台阶可上到存档点；往南接近西赛砂原出口时，转向东侧短岔可取7200叶。沿镇口上层横道西过桥进韦尔格罗夫，东到木架，沿木架左侧台阶上去可取火之精灵石M。",
    "sources": [{"label":"3DM · 东森道四处宝箱实景","url":"https://www.3dmgame.com/gl/3874204_117.html"},{"label":"水子哥 · 西赛砂原出口旁开箱7200叶","url":"https://www.bilibili.com/video/BV1aa4y1C7wx/?t=192"},{"label":"西大陆手绘地图 · 东森道南口钱箱","url":"https://www.bilibili.com/opus/1017380505810632727"}],
    "zones": [
      {"kind":"sand","poly":[[15,64],[29,63],[41,65],[66,64],[87,66],[100,65],[100,70],[15,70]]},
      {"kind":"forest","poly":[[0,0],[30,0],[35,15],[28,19],[0,14]]},
      {"kind":"forest","poly":[[74,0],[100,0],[100,29],[87,20]]},
      {"kind":"forest","poly":[[66,52],[100,49],[100,66],[74,64]]}
    ],
    "paths": [
      {"kind":"main","pts":[[62,4],[62,29],[43,29],[33,29]],"label":"北口下石阶折西至破栅岔口","smooth":false,"route":{"from":"北韦尔格罗夫森道入口","to":"破栅岔口","steps":["沿北口林道向南下石阶，阶脚向西。","北侧断栅里是魔术师短剑。返回阶脚西侧的岔路后，也可向南从石拱桥下穿过。"],"sources":[{"label":"水子哥 · 北口下石阶和断栅实况 2:27–2:47","url":"https://www.bilibili.com/video/BV1aa4y1C7wx/?t=147"}]}},
      {"kind":"bridge","pts":[[51,39],[47,39],[43,39],[36,39]],"label":"存档点向西过石拱桥至木推车平台","smooth":false,"route":{"to":"木推车平台","steps":["从存档点向西走上石拱桥，过桥到有木推车的平台。","平台向西上石阶，沿有花坛的高台进镇；向南下阶则通镇口桥洞。"],"sources":[{"label":"水子哥 · 过拱桥与镇口岔路实况 3:42–3:56","url":"https://www.bilibili.com/video/BV1aa4y1C7wx/?t=222"},{"label":"桀呐 · 北、东韦尔格罗夫森道手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}],"from":"东韦尔格罗夫森道存档点西侧"}},
      {"kind":"minor","pts":[[33,29],[33,20]],"label":"破损栅门后取魔术师短剑","smooth":false},
      {"kind":"hidden","pts":[[43,49],[49,49],[70,49],[82,49]],"label":"从桥下暗道向东到低处空地","smooth":false,"route":{"from":"镇口石拱桥南侧桥脚","to":"清爽果酱宝箱","steps":["从北往南过桥洞，从桥脚东侧的灯旁向右走。","沿树和坡面遮住的下层小路进低处空地，宝箱就在光照下。"],"sources":[{"label":"水子哥 · 桥下暗道和果酱开箱实况 2:47–2:56","url":"https://www.bilibili.com/video/BV1aa4y1C7wx/?t=167"},{"label":"Eliteguias · 桥后暗道与低处果酱箱","url":"https://www.eliteguias.com/guias/o/ot2/octopath-traveler-ii-p30.php"}]}},
      {"kind":"minor","pts":[[36,39],[36,52],[28,52],[20,52],[20,46]],"label":"木推车旁下阶，折进镇口高台下的桥洞","smooth":false,"route":{"from":"镇口西侧木推车平台","to":"镇口高台下的活力荔枝L","steps":["从存档点向西过拱桥到木推车平台，在进镇石阶前转南，沿台阶下坡。","带马男子在阶脚旁的矮墙边。往西绕到花坛高台下，再向北进拱洞取宝箱。"],"sources":[{"label":"水子哥 · 镇口西侧下阶与桥洞实况 3:45–3:49","url":"https://www.bilibili.com/video/BV1aa4y1C7wx/?t=225"},{"label":"Eliteguias · 镇口桥下的活力荔枝和台阶实景","url":"https://www.eliteguias.com/guias/o/ot2/octopath-traveler-ii-p30.php"},{"label":"ミクジログ · 带马男子与石阶实景","url":"https://mikujin2198.com/octopath-traveler2-lv56/"}]}},
      {"kind":"minor","pts":[[57,39],[75,39],[75,28],[89,24],[89,33]],"label":"存档点东行，沿木架左侧台阶上去取箱","smooth":false,"route":{"from":"东韦尔格罗夫森道存档点","to":"火之精灵石M宝箱","steps":["从存档点沿上层横道东行，到木架前的空地。","从木架左侧上石阶，再顺平台绕到木架里的宝箱。"],"sources":[{"label":"水子哥 · 木架台阶和火之精灵石开箱实况 3:28–3:37","url":"https://www.bilibili.com/video/BV1aa4y1C7wx/?t=208"}]}},
      {"kind":"minor","pts":[[43,35],[43,44],[43,52],[57,52]],"label":"下层通道折向存档点南面","smooth":false},
      {"kind":"main","pts":[[57,39],[57,52],[57,56],[57,64],[43,64],[43,66],[43,68]],"label":"存档点南侧下阶，沿沙地折往南口","smooth":false,"route":{"from":"东韦尔格罗夫森道存档点","to":"西赛砂原","steps":["从存档点往南沿台阶下到坡脚。","从坡脚转向西南，沿沙地走到路标旁的岔口，再向南进入西赛砂原。出口前可拐进东侧短岔取7200叶。"],"sources":[{"label":"水子哥 · 沙地出口和东侧台阶实况 3:04–3:25","url":"https://www.bilibili.com/video/BV1aa4y1C7wx/?t=184"}]}},
      {"kind":"minor","pts":[[28,52],[28,61],[43,61],[43,64]],"label":"桥边向南，绕到沙地边缘","smooth":false},
      {"kind":"bridge","pts":[[31,61],[37,56],[57,56]],"label":"西南支线上桥，斜接存档点南路","smooth":false},
      {"kind":"hidden","pts":[[43,29],[43,35]],"label":"北段折西后向南走到镇口桥洞","smooth":false},
      {"kind":"main","pts":[[43,52],[43,56],[43,61]],"label":"下层穿第二座拱桥到沙地三岔口","smooth":false,"route":{"from":"两座石拱桥之间的下层小路","to":"西赛砂原入口北侧三岔口","steps":["从镇口桥脚继续向南，走下层石道穿过第二座石拱桥的桥洞。","出第二个桥洞后，直走沿路标去西赛砂原，或向东绕去存档点下方的台阶。"],"sources":[{"label":"水子哥 · 两道桥洞及沙地三岔口实况 2:57–3:12","url":"https://www.bilibili.com/video/BV1aa4y1C7wx/?t=177"},{"label":"桀呐 · 北、东韦尔格罗夫森道手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}]}},
      {"kind":"main","pts":[[57,39],[51,39]],"label":"存档点向西到石拱桥东端","smooth":false,"note":"沿上层横道从存档点向西接道路 02。"},
      {"kind":"main","pts":[[36,39],[31,39],[5,39]],"label":"木推车平台向西上阶进镇","smooth":false,"note":"在木推车平台向西上石阶，沿有花坛的高台进入韦尔格罗夫。"},
      {"kind":"minor","pts":[[43,66],[52,66],[61,66]],"label":"西赛砂原出口前向东取7200叶","smooth":false,"route":{"from":"西赛砂原出口内侧","to":"7200叶宝箱","steps":["从西赛砂原进图后，在南口内侧第一个短岔右转向东。","沿岩石边走到短岔尽头开箱，原路回南口主路。"],"sources":[{"label":"水子哥 · 南口东岔和开箱实况 3:12–3:19","url":"https://www.bilibili.com/video/BV1aa4y1C7wx/?t=192"},{"label":"西大陆手绘地图 · 东森道南口钱箱","url":"https://www.bilibili.com/opus/1017380505810632727"}]}}
    ],
    "pois": [
      {"kind":"exit","at":[62,4],"to":"north_wellgrove_trail","label":"往北韦尔格罗夫森道","lp":"l"},
      {"kind":"exit","at":[5,39],"to":"wellgrove","label":"往韦尔格罗夫","lp":"t"},
      {"kind":"exit","at":[43,68],"to":"hinoeuma/western_sai_sands","label":"往西赛砂原","lp":"l"},
      {"kind":"npc","at":[32,54],"label":"带马男子（盗马贼）","npc":[0],"lp":"r","note":"从镇口西侧木推车旁下阶，在阶脚西南的矮墙边找带马男子。「逃走的马儿」方法一的目标。"},
      {"kind":"chest","at":[33,20],"tr":[0],"lp":"b","note":"北口南下折西，进破损栅门后。"},
      {"kind":"chest","at":[82,49],"tr":[1],"lp":"b","note":"从北向南走过镇口石拱桥的桥洞，从桥脚东侧灯旁走暗道进低处空地。"},
      {"kind":"chest","at":[89,33],"tr":[2],"lp":"r","note":"从存档点沿上层横道向东，走木架左边的石阶上平台，再绕到木架里。"},
      {"kind":"chest","at":[61,66],"tr":[3],"lp":"r","note":"西赛砂原出口内侧，沿东侧短岔到岩石边。"},
      {"kind":"chest","at":[20,46],"tr":[4],"lp":"t","note":"过镇口石拱桥后，在木推车平台转南下阶，再向西折入花坛高台下的拱洞。"},
      {"kind":"save","at":[57,39],"label":"存档点","lp":"r"}
    ],
    "crossings": [
      {"at":[43,39],"over":1,"under":6,"labelAt":[42,34],"drawBelow":true,"note":"第一桥洞通北口。"},
      {"at":[57,49],"over":7,"under":3,"labelAt":[68,46],"drawBelow":true,"note":"向东走低处暗道。"},
      {"at":[43,56],"over":9,"under":11,"labelAt":[69,60],"drawBelow":true,"note":"第二桥洞通南口。"}
    ]
  }
});

OT2.addDetail("leaflands", {
  "wellgrove": {
    "theme": "town",
    "size": [100,70],
    "note": "从东口沿下街向西，经过存档点可从东西两侧或中央转上中街。中央纵路继续向南去母亲花园，北侧是旅店一带。中街向西出镇通秘密之森；在西口内侧从绿棚摊旁上弧形台阶，沿砖拱墙下的道路到舞娘公会前。士兵之弓在公会门右侧的白篱笆内。公会左侧另有一段弧形台阶，上去后转北通阿尔隆德宅邸。百货商店在帕尔提提欧第3章期间开业。设施和隐藏物品以附近路口定位。",
    "zones": [
      {"kind":"building","rect":[60,11,15,8],"label":"舞娘公会"},
      {"kind":"building","rect":[49,38,10,7],"label":"旅店"},
      {"kind":"building","rect":[61,51,13,5],"label":"百货商店"},
      {"kind":"building","rect":[7,58,9,7],"label":"酒馆"},
      {"kind":"building","rect":[21,41,10,8],"label":"道具店"},
      {"kind":"plaza","rect":[39,49,17,7]},
      {"kind":"grass","poly":[[0,0],[31,0],[31,21],[15,29],[0,29]]},
      {"kind":"garden","rect":[60,19,15,6]}
    ],
    "paths": [
      {"kind":"main","pts":[[97,56],[81,56],[76,56],[64,56],[49,56],[34,56],[19,56],[7,56]],"label":"东口沿下街向西","smooth":false},
      {"kind":"main","pts":[[49,44],[49,56],[49,67]],"label":"中央南口往母亲花园","smooth":false},
      {"kind":"stairs","pts":[[19,44],[23,36],[41,26],[48,26],[58,26]],"label":"上弧形石阶到舞娘公会前","smooth":false},
      {"kind":"minor","pts":[[58,26],[61,24],[65,23],[73,23]],"label":"公会门右侧白篱笆内的士兵之弓","smooth":false,"route":{"from":"中街西段","to":"士兵之弓宝箱","steps":["从绿棚摊旁上弧形石阶，沿砖拱墙下的道路往东到舞娘公会前。","从小门进入公会外的白篱笆，宝箱在公会正门右侧。"],"sources":[{"label":"月炎华月光 · 士兵之弓开箱（0:25–0:35）","url":"https://www.bilibili.com/video/BV1Bg4y1J7EP/?t=25"}]}},
      {"kind":"minor","pts":[[58,26],[67,26]],"label":"公会外东侧小路","smooth":false},
      {"kind":"stairs","pts":[[58,26],[54,22],[53,19],[53,8]],"label":"公会前左转上阶，往宅邸","smooth":false,"route":{"to":"阿尔隆德宅邸","steps":["由东口沿下街向西，在镇西转上中街。","从绿棚摊旁上弧形台阶，沿砖拱墙下的道路往东，到舞娘公会前。","在公会左侧上第二段弧形台阶，转北直走到宅邸入口。"],"sources":[{"label":"水子哥 · 公会前左转上阶至宅邸（7:54–8:02）","url":"https://www.bilibili.com/video/BV1LK411h7rF/?t=474"},{"label":"ArrPeeGeeZ · 阿尔隆德宅邸","url":"https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_3.html"}],"from":"镇中心"}},
      {"kind":"minor","pts":[[76,56],[76,44]],"label":"下街东段转上中街","smooth":false},
      {"kind":"minor","pts":[[19,56],[19,44],[5,44]],"label":"下街西端与中街相连","smooth":false},
      {"kind":"minor","pts":[[49,44],[49,35]],"label":"中街中央向北的短路","smooth":false},
      {"kind":"minor","pts":[[64,56],[64,51]],"label":"下街两处向北的短支路","smooth":false},
      {"kind":"minor","pts":[[54,22],[43,22],[31,22],[22,22],[22,16]],"label":"西北上街向西的支路","smooth":false},
      {"kind":"main","pts":[[19,44],[29,44],[49,44],[63,44],[76,44],[84,44]],"label":"中街东西横道","smooth":false},
      {"kind":"minor","pts":[[34,56],[34,51]],"label":"镇西下街的北侧短路","smooth":false},
      {"kind":"minor","pts":[[63,44],[63,38]],"label":"中街东面的北侧短路","smooth":false},
      {"kind":"minor","pts":[[65,23],[65,18]],"label":"穿过白篱笆进舞娘公会","smooth":false}
    ],
    "pois": [
      {"kind":"exit","at":[97,56],"to":"east_wellgrove_trail","label":"东口","lp":"t"},
      {"kind":"exit","at":[5,44],"to":"secret_forest","label":"西口（往秘密之森）","lp":"t"},
      {"kind":"exit","at":[49,67],"to":"road_to_mothers_garden","label":"南口","lp":"r"},
      {"kind":"exit","at":[53,8],"to":"alrond_estate","label":"往阿尔隆德宅邸","lp":"l"},
      {"kind":"npc","at":[93,53],"label":"入口右侧的男子","npc":[0],"lp":"t"},
      {"kind":"weapon","at":[88,58],"label":"武器防具摊","lp":"b"},
      {"kind":"npc","at":[86,57],"label":"士兵×2（夜）","npc":[2],"lp":"t"},
      {"kind":"hidden","at":[94,60],"tr":[1],"lp":"b","note":"夜晚收买酒馆后方的神秘商人（1000叶）后出现在入口附近"},
      {"kind":"shop","at":[68,55],"label":"百货商店（第3章后）","npc":[7,8,9],"lp":"t","note":"夜晚2楼商人有锡玩具（发明家素材）；入口柱旁两人可强夺/恳求强力装备"},
      {"kind":"npc","at":[73,53],"label":"店外的女子","npc":[11],"lp":"r","note":"第3章后，白天在百货商店右侧店外；相对位置示意。"},
      {"kind":"item","at":[26,45],"label":"道具店","lp":"t"},
      {"kind":"npc","at":[58,53],"label":"圣堂骑士（夜）","npc":[10],"lp":"r"},
      {"kind":"npc","at":[68,58],"label":"老卫兵","npc":[12],"lp":"b"},
      {"kind":"inn","at":[49,35],"label":"旅店","npc":[3],"lp":"t"},
      {"kind":"tavern","at":[9,57],"label":"酒馆","lp":"l"},
      {"kind":"npc","at":[15,61],"label":"神秘商人（夜）","npc":[4],"lp":"r"},
      {"kind":"guild","at":[65,18],"label":"舞娘公会","npc":[5],"lp":"r"},
      {"kind":"npc","at":[60,21],"label":"台阶上的舞娘","npc":[6],"lp":"r"},
      {"kind":"chest","at":[73,23],"tr":[0],"lp":"r","note":"向东到舞娘公会前，进门外的白篱笆，宝箱在公会正门右侧。"},
      {"kind":"npc","at":[63,26],"label":"公会外的男子们","lp":"r","note":"支线「无用的果实」委托人与「孩子的心愿」中女孩的继父"},
      {"kind":"npc","at":[54,37],"label":"行商（白天）","npc":[1],"lp":"r","note":"旅店酒馆北侧大建筑外"},
      {"kind":"hidden","at":[15,54],"tr":[2],"lp":"r","note":"探听旅店内的店主后出现在酒馆北侧台阶底部"},
      {"kind":"hidden","at":[85,54],"tr":[3],"lp":"r","note":"探听舞娘公会南侧的「女孩的继父」后出现在镇东侧空摊位旁"},
      {"kind":"hidden","at":[53,34],"tr":[4],"lp":"r","note":"探听舞娘公会舞台左侧的见习舞娘后出现在旅店北侧"},
      {"kind":"hidden","at":[53,15],"tr":[5],"lp":"l","note":"探听秘密之森入口旁的商人后出现在通往阿尔隆德宅邸的路上"},
      {"kind":"hidden","at":[12,58],"tr":[6],"lp":"r","note":"夜晚探听镇西侧的年轻男子后出现在酒馆外"},
      {"kind":"hidden","at":[50,38],"tr":[7],"lp":"r","note":"探听行商后出现在旅店内（较难）"},
      {"kind":"hidden","at":[67,51],"tr":[8],"lp":"r","note":"百货商店2楼中央休息区北侧花坛旁（第3章后，探听唱片店前商人）"},
      {"kind":"npc","at":[35,48],"label":"忧郁女孩","lp":"t","note":"支线「孩子的心愿」委托人；母亲与继父需同时带来。相对位置示意。"},
      {"kind":"npc","at":[35,54],"label":"女孩的母亲","lp":"b","note":"旅店与武器店之间；用引导／诱惑／雇佣／结交让她同行。"},
      {"kind":"npc","at":[30,32],"label":"大晚上散步的市民","lp":"r","note":"宅邸阶梯下。收买可取得「穿棕色外套的年轻人的情报」。"},
      {"kind":"npc","at":[66,56],"label":"积极的市民（白天）","lp":"l","note":"百货商店前。探查或打听可取得「捡垃圾的巡逻人的情报」。"},
      {"kind":"save","at":[81,56],"label":"存档点","lp":"b"}
    ]
  },
  "alrond_estate": {
    "theme": "manor",
    "size": [100,70],
    "note": "从韦尔格罗夫北侧进宅邸前院，沿中轴向北。过桥后第一处岔口向东，取活力荔枝L。接近正门时沿门前西侧支路绕到屋旁，取灵巧斗篷。米沙在大厅一层的最右侧房间，走主楼梯上层则可到阿尔隆德的房间。帕尔提提欧第3章在该房间迎战萨斯顿。",
    "zones": [
      {"kind":"grass","poly":[[0,51],[24,46],[48,51],[100,48],[100,70],[0,70]]},
      {"kind":"water","rect":[39,53,26,4]},
      {"kind":"garden","rect":[12,38,76,13],"label":"前庭"},
      {"kind":"building","rect":[27,4,46,34],"label":"宅邸"},
      {"kind":"room","rect":[43,3,14,8]}
    ],
    "paths": [
      {"kind":"main","pts":[[50,67],[50,57]],"label":"南口沿前院中轴向北","smooth":false},
      {"kind":"bridge","pts":[[50,57],[50,53],[50,50]],"label":"前院小桥","smooth":false},
      {"kind":"main","pts":[[50,50],[50,37],[50,31]],"label":"沿庭院中轴向北到正门","smooth":false},
      {"kind":"minor","pts":[[50,37],[20,37],[20,29]],"label":"正门前往西，再向北取灵巧斗篷","smooth":false},
      {"kind":"minor","pts":[[50,50],[86,50],[86,38]],"label":"过桥向东，折北取活力荔枝L","smooth":false},
      {"kind":"stairs","pts":[[50,31],[50,24],[50,17],[50,10],[50,6]],"label":"大厅通往最北面的阿尔隆德房间","smooth":false,"route":{"to":"宅邸内","steps":["从南口沿中轴向北，过桥并上石阶进正门。","沿大厅中央红毯上主楼梯，到北面的阿尔隆德房间。"],"sources":[{"label":"水子哥 · 8:02–9:00 宅邸入口、前院与大厅楼梯","url":"https://www.bilibili.com/video/BV1LK411h7rF/?t=482"},{"label":"Shy夏夏 · 宅邸外两个宝箱","url":"https://www.gamersky.com/handbook/202302/1570550_111.shtml"}],"from":"宅邸前院"}},
      {"kind":"minor","pts":[[50,37],[74,37]],"label":"前庭东侧便道","smooth":false},
      {"kind":"minor","pts":[[29,26],[29,31],[50,31],[71,31],[71,26]],"label":"大厅一层两侧短廊","smooth":false,"route":{"from":"大厅中央楼梯脚","to":"管家米尚","steps":["进正门，在大厅楼梯脚向东沿一层短廊走。","进入最右侧的房间，帕尔提提欧的故事全篇完成后可接支线。"],"sources":[{"label":"实录 · 0:56–1:16 下到大厅右侧房间","url":"https://www.bilibili.com/video/BV1bb411Q72o/?p=129&t=56"}]}},
      {"kind":"minor","pts":[[50,24],[36,20],[36,14],[50,14],[64,14],[64,20],[50,24]],"label":"内厅两侧围廊","smooth":false}
    ],
    "pois": [
      {"kind":"exit","at":[50,67],"to":"wellgrove","label":"往韦尔格罗夫","lp":"t"},
      {"kind":"gate","at":[50,62],"label":"宅邸大门","lp":"t"},
      {"kind":"chest","at":[20,29],"tr":[1],"lp":"t","note":"接近正门时向西，再转北取箱。"},
      {"kind":"chest","at":[86,38],"tr":[0],"lp":"l","note":"过桥后第一处岔口向东，折向北取箱。"},
      {"kind":"gate","at":[50,31],"label":"宅邸正门","lp":"r"},
      {"kind":"npc","at":[71,26],"label":"管家米沙（一层最右侧房间）","npc":[0],"lp":"l"},
      {"kind":"boss","at":[50,6],"label":"雾中之敌（萨斯顿）","lp":"r","note":"阿尔隆德的房间"},
      {"kind":"landmark","at":[64,49],"label":"前院","lp":"t"}
    ]
  },
  "secret_forest": {
    "theme": "forest",
    "size": [100,70],
    "note": "从东口往西，先从近入口岔路折北取光之护符。继续向西上火把环路，沿短支路到北侧隐藏横道，取小乌鸦。出环路西口，沿东南岔连过两座小桥再转回取10000叶；西行到下一处分岔，向西折北取清爽果酱，或直接向北到存档点。存档点以西是交易现场与罗将军。",
    "zones": [
      {"kind":"water","poly":[[42,48],[47,51],[50,50],[57,54],[57,58],[49,57],[43,54]]},
      {"kind":"water","poly":[[55,59],[62,62],[63,66],[56,66],[50,62]]},
      {"kind":"forest","poly":[[75,0],[100,0],[100,31],[87,31],[75,20]]},
      {"kind":"forest","poly":[[0,56],[29,56],[34,70],[0,70]]},
      {"kind":"grass","rect":[4,20,17,12],"label":"交易现场"}
    ],
    "paths": [
      {"kind":"main","pts":[[97,54],[78,54],[70,54],[70,50],[57,50],[57,40]],"label":"东口往西至火把环路东侧","smooth":false},
      {"kind":"bridge","pts":[[42,50],[51,55]],"label":"钱箱支路的第一座小桥","smooth":false},
      {"kind":"minor","pts":[[58,60],[61,62],[61,56]],"label":"第二座小桥后转回钱箱","smooth":false,"route":{"to":"10000叶宝箱","steps":["从环路走到西口，走向东南的支路，步行过两座小桥。","下第二座桥后向右拐，沿短路折向北走到藏在树后的宝箱。"],"sources":[{"label":"水子哥 · 12:46–13:05 过小桥取10000叶","url":"https://www.bilibili.com/video/BV1aa4y1C7wx/?t=766"},{"label":"ArrPeeGeeZ · 10000叶宝箱","url":"https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_28.html"},{"label":"桀呐 · 隐秘之森手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}],"from":"火把环路西口的南岔"}},
      {"kind":"hidden","pts":[[47,32],[51,24],[51,16]],"label":"火把环路北面至小乌鸦","smooth":false,"route":{"to":"小乌鸦宝箱","steps":["沿环路的短支路上隐藏横道。","到横道中央以后向北到尽头开箱。"],"sources":[{"label":"ArrPeeGeeZ · 小乌鸦宝箱","url":"https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_28.html"},{"label":"桀呐 · 叶之地手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}],"from":"火把环路"}},
      {"kind":"main","pts":[[42,50],[30,50],[30,36],[30,29]],"label":"环路西口至存档阶前","smooth":false},
      {"kind":"stairs","pts":[[30,50],[19,50],[19,39]],"label":"西侧折向北取清爽果酱","smooth":false},
      {"kind":"main","pts":[[30,29],[24,29],[18,29],[11,29]],"label":"存档点向西至交易现场","smooth":false},
      {"kind":"minor","pts":[[78,54],[78,37],[87,37]],"label":"入口近处折北取光之护符","smooth":false},
      {"kind":"main","pts":[[57,40],[57,36],[47,36],[42,36],[42,50]],"label":"火把环路的西侧出口","smooth":false},
      {"kind":"minor","pts":[[51,55],[54,57]],"label":"钱箱支路桥间短道","smooth":false},
      {"kind":"bridge","pts":[[54,57],[58,60]],"label":"钱箱支路的第二座小桥","smooth":false},
      {"kind":"minor","pts":[[47,36],[47,32]],"label":"从火把环路登上上层","smooth":false},
      {"kind":"hidden","pts":[[51,24],[63,24],[63,40],[57,40]],"label":"上层横道向东折回环路","smooth":false}
    ],
    "pois": [
      {"kind":"exit","at":[97,54],"to":"wellgrove","label":"往韦尔格罗夫","lp":"t"},
      {"kind":"landmark","at":[46.5,52.5],"label":"第一座小桥","lp":"t"},
      {"kind":"chest","at":[61,56],"tr":[2],"lp":"b","note":"从火把环路西口往东南连过两座小桥，再沿短路向北折返开箱。"},
      {"kind":"chest","at":[51,16],"tr":[1],"lp":"r","note":"沿火把环路的短支路上隐藏横道，从横道中央向北走到底。"},
      {"kind":"save","at":[30,29],"label":"存档点","lp":"t"},
      {"kind":"chest","at":[87,37],"tr":[0],"lp":"b","note":"进入后靠近韦尔格罗夫出口、路北侧"},
      {"kind":"chest","at":[19,39],"tr":[3],"lp":"t","note":"存档点西南方台阶上"},
      {"kind":"danger","at":[24,29],"label":"库国士兵×3","lp":"r"},
      {"kind":"landmark","at":[18,29],"label":"交易现场","lp":"l"},
      {"kind":"boss","at":[11,29],"label":"罗将军","lp":"r","note":"白天由光「挑战」单挑"}
    ]
  },
  "road_to_mothers_garden": {
    "theme": "forest",
    "size": [100,70],
    "note": "从韦尔格罗夫南口下到林中横道。横道东端的弯木阶通低处的勇气药草，主路向西再折南。坡脚东侧树后有刺痛短剑。河边岔路向西北走石拱桥，过桥后向南到孤儿院墙外，也可从坡脚南侧的东岸木码头乘独木舟往西岸。河心小岛的木码头旁有醒神李子M。划船从石拱桥下往北，再进岩壁洞口，靠洞内木码头取沉默头巾。上西岸后沿院墙向西，越过门前走到院墙西端取活力荔枝L，再回中央台阶进孤儿院。",
    "zones": [
      {"kind":"water","poly":[[48,21],[53,20],[56,49],[60,51],[60,61],[66,61],[66,66],[60,68],[60,70],[44,70],[44,65],[54,65],[54,57],[49,57]]},
      {"kind":"forest","poly":[[0,0],[76,0],[73,17],[54,17],[42,28],[0,35]]},
      {"kind":"rock","rect":[39,15,11,12],"label":"桥下洞窟"},
      {"kind":"deck","rect":[62,62,5,4],"label":"东岸码头"},
      {"kind":"grass","poly":[[46,51],[50,51],[53,54],[53,59],[46,61]],"label":"河心小岛"},
      {"kind":"cliff","rect":[7,56,6,12],"label":"围墙"},
      {"kind":"deck","rect":[44,66,4,4]},
      {"kind":"deck","rect":[51,53,4,4]},
      {"kind":"deck","rect":[47,22,4,4]}
    ],
    "paths": [
      {"kind":"main","pts":[[88,6],[88,23]],"label":"韦尔格罗夫南口下至横道","smooth":false},
      {"kind":"stairs","pts":[[88,23],[94,23],[94,27],[83,38],[83,31]],"label":"横道东端下弯木阶，在灌木下取勇气药草","smooth":false},
      {"kind":"main","pts":[[88,23],[62,23],[69,37],[69,48]],"label":"横道往西再折向南","smooth":false},
      {"kind":"hidden","pts":[[69,48],[84,48]],"label":"坡脚向东绕过高树取刺痛短剑","smooth":false},
      {"kind":"main","pts":[[69,48],[66,56],[63,64]],"label":"从东岸岔路沿灯旁小路下到木码头","smooth":false},
      {"kind":"boat","pts":[[63,64],[57,64],[57,55],[53,55]],"label":"从东岸渡口划到河心小岛","smooth":false},
      {"kind":"boat","pts":[[53,55],[51,55],[51,24],[49,24]],"label":"从石拱桥下划进岩壁洞口","smooth":false,"route":{"from":"河心小岛旁的水道","to":"沉默头巾宝箱","steps":["从东岸木码头下水。划到河心小岛，可在岛上的木码头靠岸拿醒神李子M。","由小岛继续向北，从石拱桥的桥洞下穿过，再划进正对水道的岩壁洞口。","靠洞内带灯的木码头，登岸打开旁边的红宝箱，沿原水路退回。"],"sources":[{"label":"水子哥 · 小岛上岸、桥下穿行与洞内开箱（3:35–3:51）","url":"https://www.bilibili.com/video/BV1b5411k7GF/?t=215"},{"label":"桀呐 · 通往母爱花园的道路手绘","url":"https://www.bilibili.com/opus/788598902476505095"}]}},
      {"kind":"bridge","pts":[[69,48],[56,48],[56,40],[33,40]],"label":"从东岸岔口折向西北，经石拱桥跨河","smooth":false,"route":{"from":"东岸的木码头岔路","to":"孤儿院外的院墙","steps":["在东岸河边的岔口转向西北，沿河岸小路上石拱桥。","从桥面向西过河。下桥后沿西岸小路向南，转西来到孤儿院正门前。"],"sources":[{"label":"下坡到河边岔口、从桥面步行跨河（3:11–3:19）","url":"https://www.bilibili.com/video/BV1784y1f7T6/?p=29&t=191"}]}},
      {"kind":"main","pts":[[33,40],[33,60],[25,60],[22,60],[22,46]],"label":"西侧主路经存档点往孤儿院","smooth":false},
      {"kind":"hidden","pts":[[22,60],[16,60],[10,60],[10,52]],"label":"经过孤儿院大门，贴院墙西端取活力荔枝L","smooth":false},
      {"kind":"boat","pts":[[57,64],[57,68],[46,68]],"label":"沿南端向西岸码头靠岸","smooth":false},
      {"kind":"minor","pts":[[53,55],[48,55],[48,51]],"label":"河心小岛上岸取醒神李子M","smooth":false},
      {"kind":"minor","pts":[[49,24],[45,24],[45,19]],"label":"洞内码头上岸取沉默头巾","smooth":false},
      {"kind":"minor","pts":[[46,68],[42,68],[42,60],[33,60]],"label":"西岸码头陆路至存档点","smooth":false}
    ],
    "pois": [
      {"kind":"exit","at":[88,6],"to":"wellgrove","label":"往韦尔格罗夫","lp":"r"},
      {"kind":"exit","at":[22,46],"to":"mothers_garden_orphanage","label":"往母亲花园孤儿院","lp":"r"},
      {"kind":"chest","at":[83,31],"tr":[0],"lp":"b"},
      {"kind":"chest","at":[84,48],"tr":[1],"lp":"r"},
      {"kind":"ship","at":[63,64],"label":"东岸码头","lp":"l"},
      {"kind":"chest","at":[48,51],"tr":[2],"lp":"r"},
      {"kind":"landmark","at":[51,40],"label":"桥","lp":"t"},
      {"kind":"chest_red","at":[45,19],"tr":[3],"lp":"r","note":"划过石拱桥下方，再进岩壁洞口。从洞内木码头上岸取箱。"},
      {"kind":"save","at":[25,60],"label":"存档点","lp":"l"},
      {"kind":"chest","at":[10,52],"tr":[4],"lp":"t"},
      {"kind":"ship","at":[46,68],"label":"西岸上岸点","lp":"l"},
      {"kind":"ship","at":[53,55],"label":"河心小岛上岸点","lp":"l"},
      {"kind":"ship","at":[49,24],"label":"洞内码头","lp":"r"}
    ],
    "crossings": [
      {"at":[51,40],"over":7,"under":6,"labelAt":[52,35],"drawBelow":true,"note":"陆路走石拱桥面，独木舟从桥下穿过。"}
    ],
    "sources": [
      {"label":"水子哥 · 勇气药草与刺痛短剑开箱（3:13–3:31）","url":"https://www.bilibili.com/video/BV1b5411k7GF/?t=193"},
      {"label":"水子哥 · 西岸上岸与院墙前存档点（4:01–4:13）","url":"https://www.bilibili.com/video/BV1b5411k7GF/?t=241"},
      {"label":"水子哥 · 院墙西端开箱，再回正门进孤儿院（5:07–5:16）","url":"https://www.bilibili.com/video/BV1b5411k7GF/?t=307"}
    ]
  },
  "mothers_garden_orphanage": {
    "theme": "manor",
    "size": [100, 70],
    "note": "穿修女服从正门进一楼主厅。左侧楼梯上二楼，沿栏杆向右走，进有床铺的卧室见米拉。右侧楼梯通东翼回廊，可进两间卧室；沿一楼地板从右楼梯脚继续往东，尽头门里的房间有长餐桌。回主厅登中央弧形台阶，白天从红毯旁的莫罗佐夫身上偷取钥匙。沿红毯直走，打开尽头的门，换景到母亲花园的南口。",
    "zones": [
      { "kind": "house", "rect": [8, 9, 33, 20], "label": "二楼西翼", "labelAt": [20, 13] },
      { "kind": "plaza", "rect": [9, 41, 82, 21], "label": "一楼主厅", "labelAt": [50, 58] },
      { "kind": "deck", "rect": [45, 24, 10, 16], "label": "红毯走廊", "labelAt": [64, 36] },
      { "kind": "house", "rect": [60, 9, 32, 20], "label": "二楼东翼", "labelAt": [78, 13] },
      { "kind": "room", "rect": [29, 16, 11, 9], "label": "卧室", "labelAt": [34, 18] },
      { "kind": "house", "rect": [25, 33, 11, 9] },
      { "kind": "house", "rect": [64, 33, 11, 9] },
      { "kind": "room", "rect": [61, 16, 12, 9], "label": "卧室", "labelAt": [67, 18] },
      { "kind": "room", "rect": [79, 16, 12, 9], "label": "卧室", "labelAt": [85, 18] },
      { "kind": "room", "rect": [88, 38, 11, 10], "label": "餐厅", "labelAt": [94, 40] }
    ],
    "paths": [
      { "kind": "main", "pts": [[50, 68], [50, 62]], "label": "换上修女服，经正门换景进孤儿院", "route": { "from": "院墙外的中央石阶", "to": "孤儿院一楼主厅", "steps": ["沿院墙走到中央，登石阶穿过大门。", "剧情中换上修女服再进门，换景至一楼主厅。"], "sources": [{ "label": "水子哥 · 换装后从院外进正门（5:11–5:18）", "url": "https://www.bilibili.com/video/BV1b5411k7GF/?t=311" }] } },
      { "kind": "main", "pts": [[50, 62], [50, 51], [50, 46]], "label": "正门到一楼主厅" },
      { "kind": "minor", "pts": [[50, 40], [50, 32]], "label": "台阶顶至莫罗佐夫" },
      { "kind": "minor", "pts": [[50, 32], [50, 24], [50, 18]], "label": "沿红毯直走，经后门换景到花园", "route": { "to": "母亲花园南口", "steps": ["从一楼主厅登中央弧形台阶，在红毯旁找莫罗佐夫。", "白天偷取钥匙，沿红毯直走，打开尽头的门换景到花园。"], "sources": [{ "label": "水子哥 · 偷钥匙、打开后门与花园换景（12:43–12:57）", "url": "https://www.bilibili.com/video/BV1b5411k7GF/?t=763" }, { "label": "鎖屏怪 · 从西楼梯回主厅、经红毯换景（19:49–20:14）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=45&t=1189" }], "from": "一楼中央红毯" }},
      { "kind": "minor", "pts": [[50, 51], [66, 51], [77, 51], [82, 51]], "label": "主厅往东侧楼梯口", "smooth": false },
      { "kind": "stairs", "pts": [[18, 51], [12, 47], [12, 27]], "label": "西侧楼梯上二楼", "smooth": false },
      { "kind": "minor", "pts": [[12, 27], [23, 27], [35, 27], [35, 21]], "label": "沿二楼西翼回廊进右手卧室", "smooth": false, "route": { "from": "西侧楼梯顶", "to": "二楼卧室里的米拉", "steps": ["上西侧楼梯后向右沿栏杆走。", "从右手的房门进入卧室与米拉交谈。"], "sources": [{ "label": "水子哥 · 9:39–9:46 西楼梯与卧室实录", "url": "https://www.bilibili.com/video/BV1b5411k7GF/?t=579" }]}},
      { "kind": "stairs", "pts": [[50, 46], [50, 40]], "label": "中央弧形台阶" },
      { "kind": "minor", "pts": [[50, 51], [34, 51], [23, 51], [18, 51]], "label": "主厅往西侧楼梯口", "smooth": false },
      { "kind": "stairs", "pts": [[82, 51], [88, 47], [88, 27]], "label": "主厅右侧上楼，经转角走到二楼东翼", "smooth": false, "route": { "from": "一楼主厅右侧", "to": "二楼东翼回廊", "steps": ["从中央弧阶前向右到木楼梯，沿栏杆转角上二楼。", "楼梯顶可进正前方的卧室，向左沿回廊还有另一间卧室。"], "sources": [{ "label": "幻幻OvO · 右楼梯、梯顶与东翼两间卧室（24:07–24:29）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=70&t=1447" }] } },
      { "kind": "minor", "pts": [[88, 27], [85, 27], [76, 27], [67, 27], [63, 27]], "label": "二楼东翼沿栏杆向左到内侧卧室", "smooth": false },
      { "kind": "minor", "pts": [[34, 51], [30, 42]], "label": "中央台阶左边的一楼侧室" },
      { "kind": "minor", "pts": [[66, 51], [70, 42]], "label": "中央台阶右边的一楼侧室" },
      { "kind": "minor", "pts": [[85, 27], [85, 21]], "label": "东楼梯顶正前方进卧室", "smooth": false },
      { "kind": "minor", "pts": [[67, 27], [67, 21]], "label": "沿东翼栏杆向左进另一间卧室", "smooth": false },
      { "kind": "minor", "pts": [[82, 51], [94, 51], [94, 44]], "label": "一楼从右楼梯脚继续向东，进餐厅", "smooth": false, "route": { "from": "一楼东侧楼梯脚", "to": "一楼东端餐厅", "steps": ["沿一楼地板从右楼梯脚继续向东。", "从最东端的拱门进入有长餐桌的房间。"], "sources": [{ "label": "鎖屏怪 · 一楼东端餐厅实录（16:17–16:25）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=45&t=977" }] } }
    ],
    "pois": [
      { "kind": "exit", "at": [50, 68], "to": "road_to_mothers_garden", "label": "往通往母亲花园之路", "lp": "l" },
      { "kind": "exit", "at": [50, 18], "to": "mothers_garden", "label": "往母亲花园", "lp": "t" },
      { "kind": "gate", "at": [50, 24], "label": "走廊锁门", "lp": "l" },
      { "kind": "landmark", "at": [50, 51], "label": "一楼主厅", "lp": "r" },
      { "kind": "gate", "at": [50, 62], "label": "孤儿院正门", "lp": "r" },
      { "kind": "npc", "at": [50, 32], "label": "莫罗佐夫（一楼）", "npc": [0], "lp": "l", "note": "在弧阶上方的红毯旁。白天偷钥匙，沿红毯直走开后门。" },
      { "kind": "npc", "at": [77, 51], "label": "孩子们", "lp": "b" },
      { "kind": "npc", "at": [35, 21], "label": "米拉（二楼）", "lp": "l" },
      { "kind": "npc", "at": [23, 51], "label": "孩子们", "lp": "b" }
    ],
    "sources": [
      { "label": "水子哥 · 9:24–9:46 主厅与二楼实录", "url": "https://www.bilibili.com/video/BV1b5411k7GF/?t=564" },
      { "label": "水子哥 · 12:38–12:57 中央走廊、锁门与换景实录", "url": "https://www.bilibili.com/video/BV1b5411k7GF/?t=758" },
      { "label": "鎖屏怪 · 中央台阶两旁的一楼侧室（15:52–16:01）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=45&t=952" }
    ]
  },
  "mothers_garden": {
    "theme": "manor",
    "size": [100,70],
    "note": "打开孤儿院红毯尽头的门后换景，沿花坛间的石道走到入口花台。左侧取治愈葡萄串，右侧小阶通上层横道。沿横道向西绕过玫瑰拱门，可取镇静之石；回拱门穿入树篱迷宫。石雕之间第一条右岔通角盔，继续绕到东北角，沿北侧横道向西取13000叶。走迷宫西口，沿灯间横道到通钟塔的玫瑰拱门。拱门右侧绕过树篱取清爽果酱。过拱门上长阶，在左侧平台存档，再横过平台，从右侧楼梯上钟塔顶层。",
    "zones": [
      {"kind":"garden","rect":[52,32,41,21],"label":"树篱迷宫"},
      {"kind":"building","rect":[33,3,13,10],"label":"黑钟塔"},
      {"kind":"garden","poly":[[70,58],[100,54],[100,70],[64,70]]},
      {"kind":"garden","rect":[4,40,9,9]}
    ],
    "paths": [
      {"kind":"main","pts":[[76,67],[76,59]],"label":"孤儿院门后换景，沿花坛间石道到花台","smooth":false},
      {"kind":"minor","pts":[[76,59],[57,59]],"label":"横道向西取治愈葡萄串","smooth":false},
      {"kind":"stairs","pts":[[76,59],[82,59],[82,54],[72,54]],"label":"花台右侧上短阶，再折回玫瑰拱门","smooth":false},
      {"kind":"minor","pts":[[72,54],[47,54],[41,47]],"label":"在拱门外沿左侧花墙取镇静之石","smooth":false},
      {"kind":"main","pts":[[72,54],[72,50],[72,44],[72,40],[72,35]],"label":"穿玫瑰拱门，沿石雕间小路进树篱迷宫","smooth":false},
      {"kind":"minor","pts":[[72,50],[85,50],[85,43],[92,43]],"label":"过玫瑰拱门后右转取角盔","smooth":false,"route":{"to":"角盔宝箱","steps":["穿过玫瑰拱门，从石雕之间的岔路向右转，沿树篱走到拐角的宝箱。"],"sources":[{"label":"水子哥 · 进拱门后右转取箱（14:00–14:07）","url":"https://www.bilibili.com/video/BV1b5411k7GF/?t=840"},{"label":"桀呐 · 叶之地手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}],"from":"玫瑰拱门"}},
      {"kind":"main","pts":[[72,44],[58,44],[28,44]],"label":"迷宫西口沿烛台横道走到下一处拱门","smooth":false},
      {"kind":"minor","pts":[[72,35],[92,35],[92,30],[58,30]],"label":"树篱北段折廊取13000叶","smooth":false},
      {"kind":"main","pts":[[28,44],[28,40],[28,19]],"label":"从烛台间的玫瑰拱门向北走到长阶","smooth":false},
      {"kind":"minor","pts":[[28,40],[42,36],[42,31]],"label":"在钟塔拱门右侧绕树篱取清爽果酱","smooth":false},
      {"kind":"stairs","pts":[[28,19],[28,17],[16,17],[16,13],[37,13],[37,9]],"label":"上长阶到左侧存档平台，再走右梯上钟塔","smooth":false,"route":{"from":"钟塔下方的玫瑰拱门","to":"黑钟塔顶层","steps":["穿过拱门后的花架，上最前方的石阶，再沿左侧台阶到存档平台。","从存档点走过石墙前的平台，到右侧楼梯上钟塔顶层，触发母亲战的剧情。"],"sources":[{"label":"水子哥 · 玫瑰拱门、存档平台及钟塔右侧楼梯（14:37–14:54）","url":"https://www.bilibili.com/video/BV1b5411k7GF/?t=877"}]}},
      {"kind":"minor","pts":[[72,35],[58,35],[58,44],[58,50],[72,50]],"label":"沿西侧树篱回环，接迷宫北横道","smooth":false,"route":{"from":"入口拱门内的十字岔路","to":"树篱迷宫北侧横道","steps":["在拱门内第一处横道向左，走过石雕再向北，进入西侧树篱间的直道。","经过左侧通迷宫西口的岔路后继续北行，顺横道向右回到迷宫中路。"],"sources":[{"label":"幻幻OvO · 从入口西转，沿树篱北行接回中路（31:47–31:56）","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=70&t=1907"},{"label":"桀呐 · 母爱花园手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}]}},
      {"kind":"minor","pts":[[28,44],[12,44]],"label":"钟塔拱门左侧到花坛尽头","smooth":false,"route":{"from":"钟塔拱门前的烛台横道","to":"西侧花坛","steps":["从拱门前继续向西，沿摆有盆花的横道走到花坛尽头。","沿原路折回拱门前。"],"sources":[{"label":"幻幻OvO · 拱门旁西端花坛和原路折返（34:11–34:17）","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=70&t=2051"},{"label":"桀呐 · 母爱花园手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}]}}
    ],
    "pois": [
      {"kind":"exit","at":[76,67],"to":"mothers_garden_orphanage","label":"往孤儿院","lp":"t"},
      {"kind":"chest","at":[57,59],"tr":[0],"lp":"b"},
      {"kind":"gate","at":[72,54],"label":"树篱拱门","lp":"r"},
      {"kind":"chest_red","at":[41,47],"tr":[1],"lp":"t","note":"从玫瑰拱门外沿左侧花墙走到底。"},
      {"kind":"chest","at":[92,43],"tr":[2],"lp":"r"},
      {"kind":"chest_red","at":[58,30],"tr":[3],"lp":"b"},
      {"kind":"chest","at":[42,31],"tr":[4],"lp":"r"},
      {"kind":"stairs","at":[28,19],"label":"台阶","lp":"l"},
      {"kind":"save","at":[16,13],"label":"存档点（钟塔前）","lp":"b"},
      {"kind":"boss","at":[37,9],"label":"母亲＋母亲的副手","lp":"r","note":"黑钟塔"}
    ],
    "sources": [
      {"label":"水子哥 · 莫罗佐夫身后的门与花园换景（12:52–12:57）","url":"https://www.bilibili.com/video/BV1b5411k7GF/?t=772"},
      {"label":"水子哥 · 入口花台、右侧短阶和镇静之石（13:37–13:54）","url":"https://www.bilibili.com/video/BV1b5411k7GF/?t=817"},
      {"label":"水子哥 · 迷宫北道、13000叶与西口（14:12–14:28）","url":"https://www.bilibili.com/video/BV1b5411k7GF/?t=852"},
      {"label":"水子哥 · 钟塔拱门右侧的清爽果酱（14:28–14:36）","url":"https://www.bilibili.com/video/BV1b5411k7GF/?t=868"}
    ]
  },
  "south_timberain_trail": {
    "theme": "forest",
    "size": [120, 70],
    "note": "东口连北韦尔格罗夫森道，沿南侧主路向西，再经台阶向北到城外桥南的存档点，过桥即到汀巴雷因。由存档点走向西的岔路，再沿台阶南下通往韦罗兹家宅邸。东口北侧支路通往彩虹下的清爽果酱。主路东段上台阶后向左到南岸码头，可乘船到湖心凉亭，或在东北码头上岸，在梯脚旁寻找支线证物。沿梯上行到第二处码头，再乘船穿过彩虹下的瀑布，在洞内木码头上岸取睡神之剑。",
    "zones": [
      { "kind": "water", "poly": [[50, 28], [60, 23], [73, 25], [76, 30], [90, 35], [100, 44], [95, 47], [84, 47], [74, 48], [64, 50], [56, 46]], "label": "湖" },
      { "kind": "water", "poly": [[92, 8], [102, 8], [102, 16], [96, 22], [86, 23], [84, 17]] },
      { "kind": "forest", "poly": [[0, 0], [20, 0], [18, 22], [8, 34], [0, 34]] },
      { "kind": "forest", "poly": [[32, 38], [48, 34], [54, 48], [44, 64], [24, 66], [20, 54]] },
      { "kind": "forest", "poly": [[104, 28], [120, 24], [120, 54], [108, 50]] },
      { "kind": "cliff", "poly": [[60, 14], [82, 12], [88, 20], [76, 30], [66, 26]], "label": "瀑布上层" },
      { "kind": "rock", "rect": [92, 1, 8, 7] },
      { "kind": "deck", "rect": [94, 7, 4, 3] },
      { "kind": "deck", "rect": [66, 38, 8, 7] }
    ],
    "paths": [
      { "kind": "main", "pts": [[118, 62], [104, 62], [82, 62], [64, 58], [52, 52], [44, 44]], "label": "东口沿南侧主路向西" },
      { "kind": "main", "pts": [[44, 44], [36, 36], [28, 28], [28, 24], [28, 14], [28, 2]], "label": "台阶北折，经存档点往汀巴雷因" },
      { "kind": "main", "pts": [[28, 24], [20, 30], [16, 38], [16, 48], [8, 56], [2, 62]], "label": "存档点西岔，南下往韦罗兹家宅邸", "route": { "to": "韦罗兹家宅邸", "steps": ["从汀巴雷因出城过桥，桥南存档点处往西走，沿岔路到宅邸外。"], "sources": [{ "label": "ArrPeeGeeZ · 韦罗兹家宅邸", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_91.html" }], "from": "城外桥南的存档点" }},
      { "kind": "stairs", "pts": [[82, 62], [82, 54], [74, 50], [64, 50]], "label": "主路东段上台阶，向左到南岸码头" },
      {
        "kind": "boat",
        "pts": [[64, 50], [66, 42], [72, 34], [76, 30]],
        "label": "独木舟向东北到对岸码头",
        "route": {
          "from": "汀巴雷因南口",
          "to": "能上岸找被盗之剑的东北码头",
          "steps": [
            "从汀巴雷因南口进入，向南经过存档点并下两段台阶",
            "沿主路向东，上湖畔台阶后向左到南岸码头",
            "乘独木舟向东北到对岸码头。上岸后走到梯脚右手边拾取被盗之剑。"
          ],
          "caution": "需要接取支线「正义的证明」后，证物才会出现。",
          "sources": [
            { "label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html" },
            { "label": "123注销 · P133 靠岸后在梯脚取证物 4:23–4:33", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=133&t=263" }
          ]
        }
      },
      { "kind": "boat", "pts": [[64, 50], [66, 45], [70, 42]], "label": "乘船到湖心凉亭" },
      { "kind": "minor", "pts": [[104, 62], [104, 54], [96, 50], [88, 50]], "label": "东口先向北，再向左到彩虹下" },
      { "kind": "minor", "pts": [[52, 52], [48, 56], [38, 56]], "label": "存档点南侧的隐藏小路（陆路）" },
      { "kind": "minor", "pts": [[28, 14], [20, 14], [20, 8]], "label": "汀巴雷因外第一条北岔路（石墙后）" },
      { "kind": "ladder", "pts": [[76, 30], [72, 24], [72, 22]], "label": "东北码头上岸后爬梯" },
      { "kind": "main", "pts": [[72, 22], [80, 20], [88, 20]], "label": "梯顶向东到第二处码头" },
      {
        "kind": "boat",
        "pts": [[88, 20], [92, 14], [96, 8]],
        "label": "再次乘船穿过瀑布，在洞内靠岸",
        "route": {
          "from": "南岸码头",
          "to": "瀑布后的小码头",
          "steps": [
            "从南岸码头乘独木舟到东北码头并上岸",
            "爬上梯子，沿上层路向东到第二处码头",
            "再次乘独木舟穿过彩虹下的瀑布，在洞内木码头下船。上岸向里一步开启睡神之剑宝箱。"
          ],
          "sources": [
            { "label": "水子哥 · P38 梯子、第二次乘船及洞内上岸 2:22–2:38", "url": "https://www.bilibili.com/video/BV1SC411B7EQ/?t=142" }
          ]
        }
      },
      { "kind": "minor", "pts": [[96, 8], [96, 5], [96, 3]], "label": "洞内码头上岸取睡神之剑", "smooth": false },
      { "kind": "minor", "pts": [[76, 30], [77, 28], [79, 28]], "label": "在梯脚右侧拾取支线证物", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [118, 62], "to": "north_wellgrove_trail", "label": "往北韦尔格罗夫森道", "lp": "t" },
      { "kind": "exit", "at": [28, 2], "to": "timberain", "label": "往汀巴雷因", "lp": "r" },
      { "kind": "exit", "at": [2, 62], "to": "house_wellows_manor", "label": "往韦罗兹家宅邸", "lp": "t" },
      { "kind": "hidden", "at": [79, 28], "tr": [4], "lp": "r", "note": "东北码头上岸后，梯脚右侧。支线「正义的证明」进行中才会出现。" },
      { "kind": "chest", "at": [20, 8], "tr": [0], "lp": "b", "note": "汀巴雷因南口下台阶后向左，第一条北岔路的石墙后" },
      { "kind": "save", "at": [28, 24], "label": "存档点", "lp": "l", "note": "北到汀巴雷因，西南下台阶到宅邸，东南沿主路到东口" },
      { "kind": "chest", "at": [38, 56], "tr": [1], "lp": "b", "note": "存档点南侧；主路向东后拐回左侧的隐藏小路尽头" },
      { "kind": "ship", "at": [64, 50], "label": "南岸码头", "lp": "b" },
      { "kind": "landmark", "at": [70, 42], "label": "湖心凉亭", "lp": "b", "note": "需乘船抵达；完成「神秘的盒子」前夜晚有幽灵少女，完成后出现「破旧的日记」" },
      { "kind": "ship", "at": [76, 30], "label": "东北码头", "lp": "l", "note": "被盗之剑在旁；上岸爬梯可前往瀑布后" },
      { "kind": "stairs", "at": [72, 22], "label": "梯子／上层路", "lp": "l" },
      { "kind": "ship", "at": [88, 20], "label": "第二处码头", "lp": "b" },
      { "kind": "chest", "at": [96, 3], "tr": [2], "lp": "r", "note": "第二次乘船穿过瀑布后，在洞内码头上岸再取箱。" },
      { "kind": "chest", "at": [88, 50], "tr": [3], "lp": "b", "note": "从东口先向北再向左，彩虹下方" },
      { "kind": "ship", "at": [96, 8], "label": "洞内木码头", "lp": "r" }
    ],
    "sources": [
      { "label": "水子哥 · P38 东口、四个宝箱及瀑布船路 1:05–3:17", "url": "https://www.bilibili.com/video/BV1SC411B7EQ/?t=65" },
      { "label": "123注销 · P133 乘舟到东北码头及取证 4:23–4:33", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=133&t=263" },
      { "label": "Shy夏夏 · 四个宝箱简中名与实景", "url": "https://www.gamersky.com/handbook/202302/1570706_37.shtml" }
    ]
  },
  "house_wellows_manor": {
    "theme": "manor",
    "size": [120, 70],
    "note": "穿过前庭铁门后，沿正面石阶前的空地朝画面右侧走，到火把旁爬外墙梯，进入二楼东翼。存档点旁两扇门通往同一间餐厅，右侧长桌旁有宝箱。东翼楼梯下到一楼大厅，再从对面楼梯上二楼西翼。两段楼梯之间，壁炉与钢琴旁是治愈葡萄串；一楼东翼右侧房间有诅咒铠甲。去禁忌之斧，从二楼西翼大房间的地板梯下到一楼，沿蓝绿色地毯穿门，再从左手房门进有红宝箱的房间。夜晚把神秘的盒子交给二楼中央肖像画房间的幽灵女子。",
    "zones": [
      { "kind": "garden", "rect": [105, 19, 14, 13] },
      { "kind": "room", "rect": [64, 13, 38, 18], "label": "2F 东翼" },
      { "kind": "room", "rect": [5, 11, 49, 20], "label": "2F 西翼" },
      { "kind": "room", "rect": [43, 6, 14, 13] },
      { "kind": "room", "rect": [9, 31, 18, 16], "label": "1F 西翼" },
      { "kind": "room", "poly": [[41, 34], [62, 34], [68, 47], [112, 35], [112, 51], [91, 57], [91, 62], [50, 62], [50, 53], [42, 50]], "label": "1F 大厅与东翼" }
    ],
    "paths": [
      { "kind": "main", "pts": [[117, 25], [113, 25], [113, 28], [105, 28]], "label": "进前庭铁门，走到火把旁的外墙梯", "smooth": false },
      { "kind": "main", "pts": [[101, 25], [96, 25], [85, 25], [78, 25], [72, 25], [63, 25]], "label": "2F东翼走廊" },
      { "kind": "minor", "pts": [[95, 44], [95, 40]], "label": "1F东翼中间房门" },
      { "kind": "minor", "pts": [[57, 48], [57, 56], [85, 56], [85, 44], [95, 44], [108, 44], [108, 36]], "label": "1F大厅向东绕到东翼右侧房间", "smooth": false },
      { "kind": "stairs", "pts": [[72, 25], [72, 42], [57, 48]], "label": "东翼沿蓝绿色地毯下阶到1F大厅", "route": { "from": "2F东翼存档点", "to": "2F西翼", "steps": ["沿东翼走廊往里走，顺铺有蓝绿色地毯的楼梯下到大厅。", "走过两侧有栏杆的大厅，从对面楼梯上二楼西翼。"], "sources": [{ "label": "鎖屏怪 · 东西翼楼梯实录（2:44–2:58）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=63&t=164" }] } },
      { "kind": "main", "pts": [[6, 25], [16, 25], [21, 25], [32, 25], [41, 25], [41, 21], [52, 21], [59, 21]], "label": "2F西翼走廊", "smooth": false },
      { "kind": "minor", "pts": [[52, 21], [52, 12]], "label": "从两幅椭圆装饰之间进肖像画房间", "route": { "from": "2F西翼楼梯顶", "to": "肖像画前的幽灵女子", "steps": ["从西翼楼梯顶沿二楼走到中央，进两幅深色椭圆装饰之间的门。", "夜晚走到房间尽头的肖像画前，交还神秘的盒子。"], "sources": [{ "label": "鎖屏怪 · 肖像画房间与交付盒子实录（3:31–3:39）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=63&t=211" }] } },
      { "kind": "minor", "pts": [[16, 25], [16, 15], [21, 15]], "label": "2F西翼大房间", "smooth": false },
      { "kind": "ladder", "pts": [[105, 28], [105, 25], [101, 25]], "label": "爬火把旁的外墙梯上二楼", "route": { "from": "宅邸前庭铁门", "to": "2F东翼存档点", "steps": ["穿过铁门，在正面弧形石阶前朝画面右侧绕行。", "爬火把旁的砖墙直梯，从高台进宅邸，存档点就在东翼走廊。"], "sources": [{ "label": "鎖屏怪 · 前庭、外墙梯及存档点实录（2:24–2:36）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=63&t=144" }] } },
      { "kind": "minor", "pts": [[85, 25], [85, 17], [85, 15], [93, 15]], "label": "进2F东翼餐厅，在右侧长桌旁取箱", "smooth": false, "route": { "from": "2F东翼存档点", "to": "还魂橄榄（特大）宝箱", "steps": ["从存档点沿走廊向里走，进并排两扇门中的任一扇。", "两扇门都通向同一间餐厅，宝箱在右侧长桌旁。"], "sources": [{ "label": "鎖屏怪 · 餐厅双门与宝箱位置（2:40–2:44）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=63&t=160" }] } },
      { "kind": "ladder", "pts": [[21, 15], [21, 25], [21, 38]], "label": "从2F西翼大房间的地板梯下到1F", "route": { "from": "2F西翼大房间", "to": "1F西翼的禁忌之斧宝箱", "steps": ["从二楼西翼走廊进入有壁炉的大房间，从地板露出的梯子下到楼下。", "沿蓝绿色地毯穿门来到一楼西侧，再进左手房间开红宝箱。"], "sources": [{ "label": "鎖屏怪 · 地板梯、下层门与红宝箱实录（3:03–3:13）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=63&t=183" }, { "label": "手绘地图 · 韦罗兹家宅邸", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 韦罗兹家宅邸实走", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_91.html" }] } },
      { "kind": "minor", "pts": [[52, 48], [52, 37], [45, 37]], "label": "两段楼梯之间的平台，壁炉与钢琴旁", "smooth": false },
      { "kind": "stairs", "pts": [[57, 48], [52, 48], [47, 48], [32, 42], [32, 25]], "label": "从1F大厅沿西楼梯上2F" },
      { "kind": "minor", "pts": [[21, 38], [21, 44], [12, 44], [12, 33]], "label": "下梯后沿地毯穿门，左转进红宝箱房间", "smooth": false },
      { "kind": "minor", "pts": [[78, 25], [78, 17], [85, 17]], "label": "从另一扇门进同一间餐厅", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [117, 25], "to": "south_timberain_trail", "label": "往南汀巴雷因森道", "lp": "t" },
      { "kind": "danger", "at": [73, 45], "label": "恶魔鹿（偶遇）", "lp": "b", "note": "宅邸内随机遭遇，可取得原始鹿角药剂。" },
      { "kind": "gate", "at": [101, 25], "label": "宅邸入口", "lp": "b" },
      { "kind": "chest", "at": [45, 37], "tr": [3], "lp": "t", "note": "一楼两段楼梯之间的平台，壁炉与钢琴旁" },
      { "kind": "chest", "at": [93, 15], "tr": [1], "lp": "t", "note": "东翼存档点旁的门通向餐厅，宝箱在餐厅东侧桌旁" },
      { "kind": "stairs", "at": [32, 39], "label": "西翼楼梯", "lp": "l" },
      { "kind": "npc", "at": [52, 12], "label": "幽灵女子（夜）", "lp": "t", "note": "二楼中央被划破肖像画的房间，纹之地支线「神秘的盒子」交付对象" },
      { "kind": "chest_red", "at": [12, 33], "tr": [2], "lp": "l", "note": "从2F西翼大房间下地板梯，沿蓝绿色地毯穿门，再向左进有红宝箱的房间。" },
      { "kind": "chest", "at": [108, 36], "tr": [0], "lp": "r", "note": "1F东翼右侧房间" },
      { "kind": "stairs", "at": [21, 15], "label": "西翼下层梯口", "lp": "t" },
      { "kind": "save", "at": [96, 25], "label": "存档点", "lp": "b", "note": "进入宅邸后的东翼；旁边的两扇门都通往餐厅" },
      { "kind": "stairs", "at": [105, 28], "label": "火把旁的外墙梯", "lp": "r" }
    ],
    "crossings": [
      { "at": [21, 25], "labelAt": [23, 51], "over": 5, "under": 10, "note": "从西翼大房间的梯口下到一楼" }
    ],
    "sources": [
      { "label": "手绘地图 · 韦罗兹家宅邸", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 韦罗兹家宅邸实走", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_91.html" }
    ]
  },
  "timberain": {
    "theme": "city",
    "size": [100,70],
    "note": "从南口向北到入城平台。平台东侧的下街经存档点与酒馆，走两座房子之间的石阶可登上法院前的平台。西侧沿弯路到武器防具店、道具店与旅店一带，中、上两条横街之间也有便道。向北过桥后可到城前广场。法院右侧走下侧阶，再沿城墙下梯，从近岸码头乘船到小岛。上岸后沿草坡折西，开守护项链宝箱。",
    "zones": [
      {"kind":"plaza","rect":[27,53,13,5],"label":"入城平台"},
      {"kind":"water","poly":[[78,27],[100,27],[100,51],[97,53],[90,54],[83,51],[83,44],[84,39],[78,39]]},
      {"kind":"grass","poly":[[90,43],[94,42],[97,43],[99,47],[98,50],[92,52],[85,50],[85,47],[88,46]]},
      {"kind":"building","rect":[60,4,15,9],"label":"法院"},
      {"kind":"building","rect":[10,13,12,7],"label":"旅店"},
      {"kind":"building","rect":[2,29,9,6],"label":"武器防具店"},
      {"kind":"building","rect":[15,31,10,6],"label":"道具店"},
      {"kind":"building","rect":[72,56,14,8],"label":"酒馆"},
      {"kind":"house","rect":[85,53,10,6]}
    ],
    "paths": [
      {"kind":"main","pts":[[34,68],[34,58]],"label":"南口北行到入城平台","smooth":false},
      {"kind":"bridge","pts":[[34,25],[34,19],[34,15]],"label":"北桥通往城广场引道","smooth":false},
      {"kind":"main","pts":[[34,15],[34,5]],"label":"北桥以北的出口引道","smooth":false},
      {"kind":"main","pts":[[9,19],[9,25],[15,25],[34,25],[52,25],[58,20],[64,20],[70,20],[77,25]],"label":"上街经北桥转向法院","smooth":false},
      {"kind":"minor","pts":[[15,25],[15,32],[15,39]],"label":"靠西的小道可穿到中街","smooth":false},
      {"kind":"stairs","pts":[[64,55],[64,45],[64,38],[64,30],[64,20]],"label":"下街两屋之间的石阶通法院前","smooth":false,"route":{"from":"东侧酒馆所在的下街","to":"法院前平台","steps":["从下街走两座绿顶屋子之间的石阶，经过中间平台后继续向上。","登上法院前平台后，向北进法院，或从右侧石阶下到码头梯子。"],"sources":[{"label":"幻幻OvO · P83 13:44–13:52 从下街登上法院前平台","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=83&t=824"}]}},
      {"kind":"ladder","pts":[[77,25],[77,33]],"label":"法院东侧沿城墙下梯","smooth":false},
      {"kind":"boat","pts":[[81,33],[85,35],[88,40],[92,43]],"label":"独木舟由法院码头划到第二个码头","smooth":false,"route":{"from":"法院东侧城墙下的近岸码头","to":"守护项链宝箱","steps":["到法院前的平台右侧，走下几级石阶，再沿城墙下梯。","从梯脚步行到近岸码头，搭独木舟向东南驶到对岸的木码头。","上木码头后走上草坡，折向西开守护项链宝箱。"],"sources":[{"label":"幻幻OvO · P83 13:57–14:06 下梯、乘船、靠岸及开箱","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=83&t=837"},{"label":"ArrPeeGeeZ · 守护项链宝箱","url":"https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_19.html"},{"label":"桀呐 · 汀巴雷因与王宫手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}]}},
      {"kind":"minor","pts":[[6,39],[15,39],[29,39],[34,39],[45,39],[54,45],[64,45]],"label":"中街东西横道","smooth":false},
      {"kind":"minor","pts":[[6,34],[6,39],[6,50],[14,55],[27,55]],"label":"西侧弯道连接平台和商店","smooth":false},
      {"kind":"minor","pts":[[40,55],[48,55],[64,55],[76,55],[85,55]],"label":"东段下街通酒馆一带","smooth":false},
      {"kind":"minor","pts":[[34,53],[34,45]],"label":"平台以北的短梯和横街便道","smooth":false},
      {"kind":"minor","pts":[[92,43],[94,45],[94,47],[90,48],[87,48]],"label":"从岛上码头上草坡折西取守护项链","smooth":false},
      {"kind":"main","pts":[[34,58],[27,58],[27,55],[27,53],[34,53],[40,53],[40,55],[40,58],[34,58]],"label":"沿入城平台两侧绕行","smooth":false},
      {"kind":"stairs","pts":[[15,32],[28,32],[28,27],[34,25]],"label":"中街西端向北进入上街","smooth":false},
      {"kind":"minor","pts":[[76,55],[76,51]],"label":"下街东端北侧短路","smooth":false},
      {"kind":"stairs","pts":[[64,20],[64,12],[64,8]],"label":"法院前平台到法院入口","smooth":false},
      {"kind":"minor","pts":[[77,33],[81,33]],"label":"城墙梯脚到近岸木码头","smooth":false}
    ],
    "pois": [
      {"kind":"exit","at":[34,68],"to":"south_timberain_trail","label":"南口","lp":"r"},
      {"kind":"landmark","at":[34,15],"label":"北侧往城广场的路口","lp":"t"},
      {"kind":"exit","at":[34,5],"to":"timberain_castle_square","label":"往城广场","lp":"l"},
      {"kind":"npc","at":[30,59],"label":"入口处的男孩","npc":[0],"lp":"l"},
      {"kind":"weapon","at":[10,36],"label":"武器防具店","npc":[2],"lp":"t"},
      {"kind":"item","at":[21,38],"label":"道具店","npc":[1],"lp":"t"},
      {"kind":"npc","at":[53,23],"label":"桥东南侧的士兵","npc":[4],"lp":"r"},
      {"kind":"gate","at":[64,12],"label":"法院入口","lp":"r"},
      {"kind":"hidden","at":[61,14],"tr":[3],"lp":"l","note":"探听法院门外左侧男子后出现"},
      {"kind":"npc","at":[61,16],"label":"法官","npc":[5],"lp":"b"},
      {"kind":"npc","at":[67,15],"label":"梅兰","npc":[8],"lp":"b"},
      {"kind":"chest","at":[87,48],"tr":[0],"lp":"b","note":"从法院东侧下梯，从近岸木码头乘独木舟到小岛，上木台阶后沿草坡折西。"},
      {"kind":"tavern","at":[76,57],"label":"酒馆","npc":[7],"lp":"b","note":"店前有支线「有罪的证明」的悔恨的老人"},
      {"kind":"npc","at":[69,55],"label":"士兵（夜）","npc":[6],"lp":"l"},
      {"kind":"hidden","at":[88,56],"tr":[2],"lp":"t","note":"探听道具店内老人后出现在酒馆旁民宅内"},
      {"kind":"inn","at":[14,23],"label":"旅店","lp":"b"},
      {"kind":"hidden","at":[17,24],"tr":[1],"lp":"b","note":"探听入口处的男孩后出现在旅店外"},
      {"kind":"hidden","at":[11,23],"tr":[4],"lp":"l","note":"支线「有罪的证明」中探听后出现在旅店旁"},
      {"kind":"npc","at":[36,20],"label":"病弱女子（北侧桥上）","npc":[3],"lp":"r","note":"支线「无罪的证明」证人；带她回法院外见梅兰。"},
      {"kind":"npc","at":[67,9],"label":"法院内旁听者","lp":"r","note":"完成「有罪的证明」并切换昼夜后接取「正义的证明」；凶器与动机交给他。"},
      {"kind":"npc","at":[69,19],"label":"露比（法院入口左侧）","lp":"r","note":"支线「随波漂来的信」收信人；把灯塔守卫妻子交给你的漂流瓶信件交给她。相对位置示意。"},
      {"kind":"ship","at":[81,33],"label":"法院下方码头","lp":"b"},
      {"kind":"ship","at":[92,43],"label":"小岛上岸点","lp":"r"},
      {"kind":"save","at":[48,55],"label":"存档点","lp":"b"}
    ]
  },
  "timberain_castle_square": {
    "theme": "castle",
    "size": [100, 70],
    "note": "从城里沿石阶进入城前广场。绕过中央喷泉，向北是城门，门前西侧有风之精灵石L。沿喷泉西侧下长阶，在塔门让老兵失去意识。进塔后贴右侧走隐蔽长廊，到尽头拾取生锈的长枪。长廊从城门引道下方通过。喷泉以东的上层栏杆旁可找蒂芙尼，东侧楼梯和城墙边各有一处需要打听情报的隐藏道具。",
    "zones": [
      { "kind": "plaza", "rect": [42, 28, 14, 12], "label": "喷泉" },
      { "kind": "building", "rect": [5, 48, 14, 13], "label": "西侧塔楼" },
      { "kind": "wall", "rect": [40, 0, 18, 4] },
      { "kind": "building", "rect": [70, 22, 11, 6], "label": "右侧建筑" },
      { "kind": "garden", "rect": [77, 44, 20, 12], "label": "花坛" }
    ],
    "paths": [
      { "kind": "main", "pts": [[49, 66], [49, 40]], "label": "南口至喷泉" },
      { "kind": "main", "pts": [[49, 28], [49, 10], [49, 5]], "label": "北侧城门引道" },
      { "kind": "stairs", "pts": [[42, 36], [35, 36], [35, 47], [28, 47], [16, 57], [12, 57]], "label": "沿喷泉西侧下阶去老兵把守的塔楼", "smooth": false },
      { "kind": "stairs", "pts": [[56, 35], [63, 35], [73, 41], [79, 41], [79, 37], [92, 43], [97, 43]], "label": "绕右侧楼梯向东", "smooth": false },
      { "kind": "minor", "pts": [[63, 35], [63, 25], [75, 25], [75, 20]], "label": "右侧建筑支路", "smooth": false },
      { "kind": "hidden", "pts": [[9, 54], [9, 15], [79, 15]], "label": "塔楼内的隐蔽通道", "smooth": false, "route": { "to": "生锈的长枪", "steps": ["从广场西侧下阶到塔门，让把门的老兵失去意识，再进塔。", "贴塔内右侧进入暗道，沿长廊走到底开箱。"], "sources": [{ "label": "水子哥 · 4:21–4:55 西阶、老兵、暗道与长枪", "url": "https://www.bilibili.com/video/BV1SC411B7EQ/?t=261" }, { "label": "Shy夏夏 · 城前广场宝箱和隐藏道具", "url": "https://www.gamersky.com/handbook/202302/1570550_149.shtml" }], "from": "广场西侧的塔楼" }},
      { "kind": "minor", "pts": [[49, 10], [34, 10]], "label": "城门左侧宝箱" },
      { "kind": "minor", "pts": [[12, 57], [9, 57], [9, 54]], "label": "从塔内右侧进暗道" },
      { "kind": "main", "pts": [[49, 40], [42, 40], [42, 36], [42, 28], [49, 28]], "label": "喷泉西侧环道", "smooth": false },
      { "kind": "main", "pts": [[49, 40], [56, 40], [56, 35], [56, 28], [49, 28]], "label": "喷泉东侧环道", "smooth": false },
      { "kind": "minor", "pts": [[35, 36], [23, 36]], "label": "广场西侧短道" }
    ],
    "pois": [
      { "kind": "exit", "at": [49, 66], "to": "timberain", "label": "往汀巴雷因", "lp": "r" },
      { "kind": "gate", "at": [49, 18], "label": "城门", "lp": "l", "note": "卡丝蒂第4章前被铁栅封住，之后由守卫把守，需打昏守卫进城" },
      { "kind": "npc", "at": [13, 57], "label": "老兵", "npc": [0], "lp": "b", "note": "持有驱魔之弓。让他失去意识即可进塔楼。" },
      { "kind": "chest_red", "at": [79, 15], "tr": [0], "lp": "t", "note": "从塔内右侧入暗道，沿长廊走到底。" },
      { "kind": "chest", "at": [34, 10], "tr": [1], "lp": "t", "note": "城门左侧" },
      { "kind": "npc", "at": [58, 29], "label": "喷泉旁的少女", "lp": "r", "note": "可打听右侧楼梯旁的隐藏道具。" },
      { "kind": "hidden", "at": [76, 44], "tr": [2], "label": "属攻坚果（大）", "lp": "b", "note": "向喷泉旁的少女打听，然后到右侧楼梯旁拾取增强属攻的坚果（大）。" },
      { "kind": "npc", "at": [83, 43], "label": "东侧栏杆旁的老人", "npc": [3], "lp": "b", "note": "可打听城门右侧城墙边的金块。" },
      { "kind": "npc", "at": [75, 25], "label": "建筑内士兵", "npc": [4], "lp": "r" },
      { "kind": "npc", "at": [53, 52], "label": "王室园丁", "npc": [1], "lp": "r" },
      { "kind": "npc", "at": [63, 30], "label": "千金蒂芙尼", "npc": [2], "lp": "r", "note": "喷泉东侧的上层栏杆旁，委托「没指望的婚姻」。" },
      { "kind": "npc", "at": [59, 36], "label": "花艺师罗兰（喷泉右侧）", "lp": "t", "note": "支线「少女的心愿」目标。用引导、诱惑、雇佣或收服让花匠同行。" },
      { "kind": "exit", "at": [49, 5], "to": "timberain_castle", "label": "穿过城门进入汀巴雷因城", "lp": "r" },
      { "kind": "npc", "at": [43, 27], "label": "喷泉旁的商人", "lp": "l", "note": "可打听西侧花池的奇特的古董。" },
      { "kind": "hidden", "at": [28, 35], "tr": [3], "lp": "t", "note": "向喷泉旁的商人打听，然后去广场西侧花池拾取。" },
      { "kind": "hidden", "at": [74, 19], "tr": [4], "lp": "l", "note": "向东侧栏杆旁的老人打听，然后去城门右侧的城墙边，在靠近小屋的箱堆旁拾取。" }
    ],
    "crossings": [
      { "at": [49, 15], "over": 1, "under": 5, "labelAt": [57, 14], "note": "城门引道与塔楼暗道之间无出入口。" }
    ]
  },
  "timberain_castle": {
    "theme": "castle",
    "size": [157,74],
    "note": "左图为王宫内，右图为屋顶。城门内右侧是存档点，东侧折返楼梯通扩散血清，西侧多段楼梯通药草精华和上层北厅。中央绿毯通王座前平台。北厅向北登上破灭之刃宝箱所在的阳台，向东下两段楼梯可达三扇门的走廊。中门内取梦幻花，最右门直接换景到右图屋顶入口。屋顶下层沿外墙回廊经石阶到喷汽平台。东北的拱廊内右拐可下隐蔽阶梯取钱。中段梯子下层附近可前往三个宝箱。爬木梯后沿上层回廊到存档点，再走弧形楼梯登上特鲁索的圆形平台。",
    "zones": [
      {"kind":"room","rect":[2,3,73,69],"label":"汀巴雷因王宫"},
      {"kind":"room","rect":[79,3,75,69],"label":"屋顶"},
      {"kind":"water","poly":[[122,41],[123,40],[125,40],[125,43],[122,43]]},
      {"kind":"garden","rect":[83,48,18,6]},
      {"kind":"room","rect":[23,13,22,15],"label":"北厅"},
      {"kind":"water","poly":[[127,41],[129,40],[132,40],[132,43],[127,43]]},
      {"kind":"plaza","rect":[79,19,11,10]},
      {"kind":"room","rect":[29,29,8,6],"label":"王座前"}
    ],
    "paths": [
      {"kind":"main","pts":[[33,70],[33,61],[33,58]],"label":"进门到存档点旁的岔口","smooth":false},
      {"kind":"stairs","pts":[[33,58],[24,58],[17,54],[17,49],[23,49],[23,44],[16,40],[6,40],[6,31]],"label":"入口西边连续楼梯通药草精华所在的露台","smooth":false,"route":{"from":"城门内存档点","to":"药草精华宝箱","steps":["从进门岔口走西边石阶，上第三段后在左侧拱窗外取箱。"],"sources":[{"label":"古老游戏玩家 · P109 8:16–8:32 西侧连续石阶与宝箱","url":"https://www.bilibili.com/video/BV1xM4y1E7M1/?p=109&t=496"}]}},
      {"kind":"stairs","pts":[[33,58],[41,58],[48,54],[48,48],[43,48],[43,42]],"label":"入口存档点右侧折返楼梯取扩散血清","smooth":false,"route":{"from":"城门内右侧存档点","to":"扩散血清宝箱","steps":["从城门内右侧存档点上东侧折返楼梯，取上层平台北端靠墙的宝箱。"],"sources":[{"label":"幻幻OvO · P91 22:55–23:06 右侧折返楼梯与宝箱","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=91&t=1375"}]}},
      {"kind":"stairs","pts":[[6,35],[20,35],[20,28],[14,28],[14,21],[22,21],[22,16],[33,16]],"label":"西侧楼梯转入上层北厅","smooth":false,"route":{"from":"西侧高处露台","to":"上层北厅","steps":["从西侧宝箱露台折回一小段，穿过有绿毯的横廊，再沿折返石阶上行。","出楼梯后向东回到上层中央绿毯，继续往北是破灭之刃。"],"sources":[{"label":"幻幻OvO · P91 23:20–23:40 西边露台转上层北厅","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=91&t=1400"}]}},
      {"kind":"stairs","pts":[[33,16],[33,6]],"label":"登上北厅尽头的外阳台取破灭之刃","smooth":false,"route":{"from":"上层北厅","to":"破灭之刃宝箱","steps":["沿上层北厅绿毯向北登上长阶，取最北端拱窗阳台上的宝箱。"],"sources":[{"label":"古老游戏玩家 · P109 9:45–9:55 登上北端阳台开箱","url":"https://www.bilibili.com/video/BV1xM4y1E7M1/?p=109&t=585"}]}},
      {"kind":"stairs","pts":[[33,16],[43,16],[43,21],[50,21],[50,28],[43,28],[43,35],[55,35],[62,35],[69,35]],"label":"北厅东侧下两段楼梯到三扇门的走廊","smooth":false},
      {"kind":"minor","pts":[[62,35],[62,30]],"label":"进中门上阳台取梦幻花","smooth":false,"route":{"from":"东侧楼梯下方的三门走廊","to":"梦幻花宝箱","steps":["从北厅东侧下两段楼梯，进入三扇门的中门，在小阳台取箱。"],"sources":[{"label":"古老游戏玩家 · P109 10:43–10:49 中门小阳台开箱","url":"https://www.bilibili.com/video/BV1xM4y1E7M1/?p=109&t=643"}]}},
      {"kind":"minor","pts":[[69,35],[69,31]],"label":"最右门换景到屋顶","smooth":false,"route":{"from":"北厅东侧的楼梯","to":"屋顶入口","steps":["从北厅东边下两段折返楼梯，到有三扇门的走廊。","中门内是梦幻花宝箱。最右门直接换景，从右图屋顶入口继续。"],"sources":[{"label":"古老游戏玩家 · P109 10:28–10:56 最右门与屋顶换景","url":"https://www.bilibili.com/video/BV1xM4y1E7M1/?p=109&t=628"},{"label":"幻幻OvO · P91 26:49–26:58 穿最右门进入屋顶","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=91&t=1609"},{"label":"ArrPeeGeeZ · 屋顶入口","url":"https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_57.html"},{"label":"桀呐 · 汀巴雷因与王宫手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}]}},
      {"kind":"main","pts":[[150,53],[150,63],[146,66],[133,66]],"label":"屋顶入口沿外墙回廊到第一段石阶","smooth":false},
      {"kind":"stairs","pts":[[125,54],[117,54],[117,46]],"label":"从屋顶第一处分叉转进窄阶取魔导士长袍","smooth":false,"route":{"from":"屋顶入口石阶上方的分岔","to":"魔导士长袍宝箱","steps":["由屋顶入口绕外墙回廊，上第一段宽阶，沿护墙之间的窄阶取箱。"],"sources":[{"label":"古老游戏玩家 · P109 11:24–11:46 绕外墙回廊上阶取长袍","url":"https://www.bilibili.com/video/BV1xM4y1E7M1/?p=109&t=684"}]}},
      {"kind":"stairs","pts":[[118,38],[113,43],[113,51],[108,57],[98,57]],"label":"从水池旁的分岔下阶到下层外阳台取活力石榴L","smooth":false,"route":{"from":"木梯下层的水池岔口","to":"活力石榴L宝箱","steps":["从水池分岔折南下宽阶，再从城墙外沿转西下窄阶，沿外阳台走到宝箱。"],"sources":[{"label":"古老游戏玩家 · P109 12:43–13:05 下宽阶及窄阶绕外阳台取箱","url":"https://www.bilibili.com/video/BV1xM4y1E7M1/?p=109&t=763"}]}},
      {"kind":"stairs","pts":[[118,31],[111,31],[111,25],[107,22],[100,22]],"label":"木梯底西侧上短阶取强化血清","smooth":false,"route":{"from":"屋顶木梯底部","to":"强化血清宝箱","steps":["从木梯下层入口向西，走短阶进拱廊，沿栏杆取箱。"],"sources":[{"label":"古老游戏玩家 · P109 13:35–13:41 西侧石阶及强化血清宝箱","url":"https://www.bilibili.com/video/BV1xM4y1E7M1/?p=109&t=815"}]}},
      {"kind":"stairs","pts":[[118,38],[122,38],[125,39],[128,38]],"label":"从分岔沿池边石阶进廊亭取龙之头盔","smooth":false,"route":{"from":"木梯南侧下层平台","to":"龙之头盔宝箱","steps":["在木梯南侧沿石板路转进池边廊亭，步行到睡莲水池之间的圆台取箱。"],"sources":[{"label":"古老游戏玩家 · P109 12:24–12:31 沿水池边的铺面到圆台开箱","url":"https://www.bilibili.com/video/BV1xM4y1E7M1/?p=109&t=744"}]}},
      {"kind":"stairs","pts":[[139,31],[139,25],[144,25],[148,31],[153,31]],"label":"东北拱廊内右转，走隐蔽阶梯取23000叶","smooth":false,"route":{"from":"喷汽平台东北的拱廊","to":"23000叶宝箱","steps":["进喷汽平台东北尽头的拱廊，贴右走隐蔽阶梯，下到塔外小阳台取箱。"],"sources":[{"label":"幻幻OvO · P91 29:25–29:35 拱廊右拐下隐蔽阶梯取钱","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=91&t=1765"},{"label":"ArrPeeGeeZ · 隐藏楼梯下的宝箱","url":"https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_57.html"},{"label":"桀呐 · 汀巴雷因与王宫手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}]}},
      {"kind":"main","pts":[[125,54],[131,53],[134,50],[135,44],[139,41],[139,31],[118,31],[118,38]],"label":"经喷汽平台往东北拱廊，再向西折回木梯分岔","smooth":false},
      {"kind":"ladder","pts":[[118,31],[118,23],[118,15]],"label":"从下层爬到屋顶上层","smooth":false,"route":{"from":"屋顶下层木梯","to":"上层外廊","steps":["从有水池和强化血清分叉的下层平台，攀木梯到上面的镂空拱廊。","上梯走到廊道岔口，向西绕去存档点。"],"sources":[{"label":"幻幻OvO · P91 31:24–31:42 从下层攀木梯至外廊","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=91&t=1884"}]}},
      {"kind":"main","pts":[[118,15],[118,12],[94,12],[94,38],[107,38],[107,44],[100,44],[93,44],[88,48],[82,48]],"label":"从木梯上端向西沿上层廊道走到存档点","smooth":false},
      {"kind":"main","pts":[[82,48],[82,34],[87,30],[87,28]],"label":"从存档点沿上层外侧回廊往圆塔","smooth":false},
      {"kind":"stairs","pts":[[33,58],[33,48],[33,36],[33,32]],"label":"从入口沿中央绿毯上台阶到王座前","smooth":false,"route":{"from":"王宫入口","to":"王座前平台","steps":["沿入口中央的绿毯走上台阶，终点是摆了红椅的王座前平台。","回入口的存档点旁，从西侧楼梯登上北厅。"],"sources":[{"label":"古老游戏玩家 · P109 8:50–9:05 沿中央绿毯到红椅平台后折返","url":"https://www.bilibili.com/video/BV1xM4y1E7M1/?p=109&t=530"}]}},
      {"kind":"minor","pts":[[55,35],[55,31]],"label":"东侧走廊第一扇门前的平台","smooth":false},
      {"kind":"stairs","pts":[[133,66],[133,59],[129,56],[125,54]],"label":"屋顶第一段宽石阶通宝箱分岔","smooth":false,"route":{"from":"屋顶入口外墙回廊","to":"屋顶第一块下层平台","steps":["沿外墙回廊到塔角后转向宽石阶，上到第一块下层平台。","可走窄阶找魔导士长袍，或沿主路继续往喷汽口所在的铺面。"],"sources":[{"label":"古老游戏玩家 · P109 11:24–11:32 屋顶入口宽阶","url":"https://www.bilibili.com/video/BV1xM4y1E7M1/?p=109&t=684"}]}},
      {"kind":"stairs","pts":[[87,28],[88,25],[87,23],[82,23]],"label":"走弧形楼梯登上特鲁索的圆形露台","smooth":false,"route":{"from":"屋顶存档点之后","to":"药师特鲁索","steps":["从存档点沿外侧廊道走到圆塔前的石阶。","沿弧形台阶登上露台，触发卡丝蒂最终章剧情。"],"sources":[{"label":"幻幻OvO · P91 33:32–33:42 存档点之后至圆形露台","url":"https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=91&t=2012"}]}}
    ],
    "pois": [
      {"kind":"exit","at":[33,70],"to":"timberain_castle_square","label":"往汀巴雷因城广场","lp":"r"},
      {"kind":"danger","at":[34,47],"label":"守卫机械等","lp":"r"},
      {"kind":"chest","at":[33,6],"tr":[0],"lp":"t","note":"沿上层北厅绿毯向北登上长阶，取最北端拱窗阳台上的宝箱。"},
      {"kind":"chest","at":[43,42],"tr":[1],"lp":"b","note":"从城门内右侧存档点上东侧折返楼梯，取上层平台北端靠墙的宝箱。"},
      {"kind":"stairs","at":[20,29],"label":"楼梯","lp":"b"},
      {"kind":"chest","at":[6,31],"tr":[2],"lp":"b","note":"从进门岔口走西边石阶，上第三段后在左侧拱窗外取箱。"},
      {"kind":"chest","at":[62,30],"tr":[3],"lp":"b","note":"从北厅东侧下两段楼梯，进入三扇门的中门，在小阳台取箱。"},
      {"kind":"gate","at":[150,53],"label":"屋顶入口","lp":"t","note":"从王宫内三门走廊的最右门换景后，从这里继续。"},
      {"kind":"chest","at":[117,46],"tr":[4],"lp":"t","note":"由屋顶入口绕外墙回廊，上第一段宽阶，沿护墙之间的窄阶取箱。"},
      {"kind":"chest","at":[153,31],"tr":[5],"lp":"b","note":"进喷汽平台东北尽头的拱廊，贴右走隐蔽阶梯，下到塔外小阳台取箱。"},
      {"kind":"chest","at":[128,38],"tr":[6],"lp":"t","note":"在木梯南侧沿石板路转进池边廊亭，步行到睡莲水池之间的圆台取箱。"},
      {"kind":"chest","at":[98,57],"tr":[7],"lp":"l","note":"从水池分岔折南下宽阶，再从城墙外沿转西下窄阶，沿外阳台走到宝箱。"},
      {"kind":"chest","at":[100,22],"tr":[8],"lp":"b","note":"从木梯下层入口向西，走短阶进拱廊，沿栏杆取箱。"},
      {"kind":"boss","at":[82,23],"label":"药师特鲁索","lp":"t"},
      {"kind":"save","at":[33,58],"label":"存档点（城门内）","lp":"r"},
      {"kind":"save","at":[100,44],"label":"存档点（特鲁索前）","lp":"l"},
      {"kind":"stairs","at":[118,23],"label":"屋顶中段梯子","lp":"r"},
      {"kind":"gate","at":[69,31],"label":"最右门","lp":"t","note":"穿门后换景到右图的屋顶入口。"}
    ]
  }
});
