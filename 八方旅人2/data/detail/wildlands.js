OT2.addDetail("wildlands", {
  "oresrush": {
    "theme": "town",
    "size": [100, 70],
    "note": "南口进镇后，向西去帕尔提提欧家，沿主街向东可到银矿遗址。中央广场北边的路前往铸造所。要取道具店柜台后的速度增强果实，走旅店后侧楼梯上屋顶，再由道具店屋顶下阶。武器店和酒馆位于东北部，附近可存档。",
    "zones": [
      { "kind": "plaza", "rect": [35, 39, 13, 9] },
      { "kind": "building", "rect": [5, 28, 20, 14], "label": "帕尔提提欧家" },
      { "kind": "building", "rect": [77, 8, 9, 10], "label": "酒馆" },
      { "kind": "building", "rect": [60, 30, 15, 10], "label": "道具店" },
      { "kind": "building", "rect": [88, 9, 10, 12], "label": "武器店" },
      { "kind": "building", "rect": [45, 28, 10, 11], "label": "旅店" },
      { "kind": "grass", "rect": [26, 35, 11, 9], "label": "牧场" }
    ],
    "paths": [
      { "kind": "main", "pts": [[41, 67], [41, 59], [41, 53], [41, 43]], "label": "南口往镇中心" },
      { "kind": "main", "pts": [[41, 43], [48, 43], [55, 43], [63, 43], [77, 43], [94, 43], [98, 43]], "label": "主街东段通银矿遗址", "route": { "from": "欧兹拉修中央主街", "to": "银矿遗址", "steps": ["沿街向东，经过武器店下方与风车旁的岔口。", "沿崖脚继续向东，走到木栅边的矿口换景。"], "sources": [{ "label": "幻幻OvO · P14 镇东岔口到银矿 16:56–17:08", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=14&t=1016" }] } },
      { "kind": "main", "pts": [[41, 43], [41, 23], [41, 14], [41, 5]], "label": "主街北行往铸造所", "route": { "from": "欧兹拉修中央主街", "to": "铸造所入口", "steps": ["从银矿出口旁往西回到中央主街，沿中央岔路向北。", "经过哈里附近继续向北进入铸造所。"], "sources": [{ "label": "手绘地图 · 欧兹拉修", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 欧兹拉修与铸造厂", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_23.html" }] } },
      { "kind": "minor", "pts": [[41, 59], [25, 53], [25, 43], [25, 36], [20, 36]], "label": "入口西北往帕尔提提欧家" },
      { "kind": "minor", "pts": [[20, 36], [13, 36], [13, 31], [8, 31]], "label": "帕尔提提欧家里间" },
      { "kind": "minor", "pts": [[48, 43], [48, 36]], "label": "主街往旅店" },
      { "kind": "stairs", "pts": [[48, 36], [48, 32], [52, 32]], "label": "旅店外的阳台" },
      { "kind": "minor", "pts": [[63, 43], [63, 37]], "label": "道具店前门" },
      { "kind": "stairs", "pts": [[77, 43], [77, 30], [85, 18]], "label": "东北高处的武器店与酒馆" },
      { "kind": "stairs", "pts": [[41, 23], [48, 23], [48, 32], [56, 32], [64, 32], [64, 23], [74, 23]], "label": "从旅店后面的楼梯上屋顶", "route": { "from": "旅店后侧", "to": "道具店屋顶", "steps": ["从旅店后面的楼梯上屋顶，沿相连的坡顶走到道具店屋顶。"], "sources": [{ "label": "手绘地图 · 欧兹拉修", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 欧兹拉修与铸造厂", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_23.html" }] } },
      { "kind": "stairs", "pts": [[74, 23], [74, 31], [69, 31]], "label": "由道具店屋顶下到柜台后", "route": { "from": "道具店屋顶", "to": "道具店的柜台后", "steps": ["从道具店屋顶的阶梯下去，就可到柜台后开速度增强果实宝箱。"], "sources": [{ "label": "手绘地图 · 欧兹拉修", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 欧兹拉修与铸造厂", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_23.html" }] } },
      { "kind": "minor", "pts": [[85, 18], [81, 18], [81, 11]], "label": "东北侧酒馆" },
      { "kind": "minor", "pts": [[25, 43], [33, 43]], "label": "西侧住家旁往牧场" },
      { "kind": "minor", "pts": [[55, 43], [55, 53], [67, 53]], "label": "主街南面短支路" },
      { "kind": "minor", "pts": [[85, 18], [92, 18], [92, 13]], "label": "东北街区武器店门外" }
    ],
    "pois": [
      { "kind": "exit", "at": [41, 67], "to": "south_oresrush_wilds", "label": "南口", "lp": "r" },
      { "kind": "exit", "at": [98, 43], "to": "silver_mine", "label": "东口（往银矿遗址）", "lp": "l" },
      { "kind": "exit", "at": [41, 5], "to": "oresrush_foundry", "label": "往铸造厂", "lp": "r" },
      { "kind": "chest", "at": [8, 31], "tr": [0], "label": "轻钱袋（帕尔提提欧家一楼里间）", "lp": "t" },
      { "kind": "npc", "at": [25, 49], "label": "帕普", "npc": [0], "lp": "b" },
      { "kind": "chest", "at": [69, 31], "tr": [1], "label": "速度增强果实（道具店柜台后）", "lp": "r", "note": "走旅店后侧的楼梯到屋顶，再从道具店屋顶进到柜台后。" },
      { "kind": "landmark", "at": [40, 63], "label": "入口大水桶", "lp": "l", "note": "大水桶下的NPC探听后，北侧出现隐藏物品还魂橄榄。" },
      { "kind": "hidden", "at": [41, 14], "tr": [2], "label": "还魂橄榄（北侧）", "lp": "r", "note": "探听入口大水桶下的NPC后出现；具体位置为示意。" },
      { "kind": "inn", "at": [48, 36], "label": "旅店", "lp": "b" },
      { "kind": "npc", "at": [52, 32], "label": "妮基（旅店二楼外阳台）", "npc": [5], "lp": "r", "note": "从旅店外沿木阶上到二楼阳台。征求好笑话时可向妮基打听。" },
      { "kind": "hidden", "at": [49, 40], "tr": [3], "label": "糖果（旅店外）", "lp": "r", "note": "探听北侧小孩后出现。" },
      { "kind": "tavern", "at": [81, 11], "label": "酒馆", "npc": [3, 5], "lp": "l", "note": "酒馆内女子（白天可偷）与内德在此。" },
      { "kind": "hidden", "at": [77, 37], "tr": [4], "label": "活力戒指", "lp": "b", "note": "夜晚收买酒馆外的男子，位于其南侧。" },
      { "kind": "item", "at": [63, 37], "label": "道具店", "lp": "t" },
      { "kind": "npc", "at": [68, 44], "label": "乔（征求好笑话）", "lp": "l" },
      { "kind": "npc", "at": [63, 46], "label": "道具店南侧的女子", "npc": [1], "lp": "b" },
      { "kind": "weapon", "at": [92, 13], "label": "武器店（退休矿工）", "npc": [4], "lp": "b" },
      { "kind": "npc", "at": [94, 43], "label": "小贩（被盗的货物）", "lp": "b" },
      { "kind": "npc", "at": [33, 43], "label": "牧场主（栅栏另一侧）", "npc": [2], "lp": "t" },
      { "kind": "npc", "at": [43, 16], "label": "哈里（路边）", "npc": [5], "lp": "r" },
      { "kind": "npc", "at": [49, 43], "label": "老人（昼）", "npc": [6], "lp": "b", "note": "探听可得铸造厂的隐藏重钱袋。" },
      { "kind": "npc", "at": [25, 54], "label": "男子（昼）", "npc": [7], "lp": "t", "note": "探听可得铸造厂的隐藏短弓。" },
      { "kind": "save", "at": [85, 18], "label": "东北店铺旁存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "幻幻OvO · P12 南口进镇到东北店铺 27:00–27:46", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=12&t=1620" },
      { "label": "幻幻OvO · P12 东北石阶上方存档 27:27–27:35", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=12&t=1647" },
      { "label": "123注销 · P121 酒馆、旅店阳台与北侧路段 00:17–01:20", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=121&t=17" },
      { "label": "手绘地图 · 欧兹拉修", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 欧兹拉修与铸造厂", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_23.html" }
    ],
    "junctions": [
      { "label": "A", "at": [41, 43], "roads": [0, 1, 2], "note": "东去银矿，沿北路去铸造所。", "labelAt": [39, 37] },
      { "label": "B", "at": [41, 23], "roads": [2, 9], "note": "北去铸造所；东行走屋顶路线进道具店。", "labelAt": [36, 19] }
    ]
  },
  "oresrush_foundry": {
    "theme": "town",
    "size": [100, 70],
    "note": "从欧兹拉修进入铸造所区域，北面是举行「死亡之桌」的主楼。索洛奈第2章先沿西侧废巷的台阶下去，夺取跟踪者的面具，再北上与主楼门口的看守交涉。支线需让挡住房门的粗鲁商人失去行动能力，进屋取回货物。建筑和小巷位置为相对示意。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [30, 0], [26, 10], [10, 16], [0, 14]] },
      { "kind": "cliff", "poly": [[76, 0], [100, 0], [100, 40], [92, 30], [86, 12]] },
      { "kind": "building", "rect": [38, 4, 32, 16], "label": "旧铸造厂" },
      { "kind": "house", "rect": [8, 30, 14, 10], "label": "藏赃物的房屋" },
      { "kind": "house", "rect": [70, 30, 12, 8] },
      { "kind": "plaza", "circle": [52, 40, 7], "label": "铸造厂前空地" },
      { "kind": "rock", "poly": [[0, 54], [30, 50], [56, 58], [70, 70], [0, 70]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[96, 64], [82, 56], [66, 48], [52, 40]], "label": "从欧兹拉修进入" },
      { "kind": "main", "pts": [[52, 40], [52, 30], [52, 22]], "label": "主楼前的门卫", "route": { "from": "铸造所前空地", "to": "北侧主楼入口", "steps": ["先处理西侧小巷的跟踪者，再北上到主楼。", "索洛奈向入口守卫说出暗号后进入主楼参加「死亡之桌」。"], "sources": [{ "label": "ArrPeeGeeZ · 索洛奈第2章母亲篇实走", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_6.html" }, { "label": "NightlyGamingBinge · 西侧下阶与门卫", "url": "https://nightlygamingbinge.com/octopath-traveler-ii-thrones-chapter-2-mothers-route/" }, { "label": "Pro Game Guides · 被偷货物与挡门商人", "url": "https://progameguides.com/octopath-traveler-2/octopath-traveler-2-stolen-goods-side-story-walkthrough/" }, { "label": "Octopath Traveler Wiki · 主楼的开放阶段", "url": "https://octopathtraveler.fandom.com/wiki/Oresrush%3A_Foundry" }] } },
      { "kind": "stairs", "pts": [[52, 22], [52, 14], [60, 12]], "label": "铸造厂内部" },
      { "kind": "minor", "pts": [[52, 40], [38, 42], [26, 42], [26, 38], [26, 36], [16, 36]], "label": "从崖边横路进左侧带木门廊的房屋", "route": { "from": "铸造所前空地", "to": "左侧住屋里的被偷货物", "steps": ["从空地向左到崖边带木门廊的住屋。粗鲁商人挡在正门外。", "让商人失去行动能力，进屋打开宝箱，取走「被偷的货物」。"], "sources": [{ "label": "123注销 · P122 左侧住屋、门口商人及开箱 00:26–00:54", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=122&t=26" }, { "label": "ArrPeeGeeZ · 索洛奈第2章母亲篇实走", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_6.html" }] }, "smooth": false },
      { "kind": "minor", "pts": [[66, 48], [74, 40], [76, 38]] },
      { "kind": "stairs", "pts": [[26, 42], [20, 45], [14, 50]], "label": "西侧下阶的废巷", "route": { "from": "铸造所西侧", "to": "西侧废巷", "steps": ["第2章察觉身后有人后，从入口左侧下阶梯进入废巷。", "白天使用偷窃取走少年的面具，再返回北侧主楼。"], "sources": [{ "label": "ArrPeeGeeZ · 索洛奈第2章母亲篇实走", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_6.html" }, { "label": "NightlyGamingBinge · 西侧下阶与门卫", "url": "https://nightlygamingbinge.com/octopath-traveler-ii-thrones-chapter-2-mothers-route/" }, { "label": "Pro Game Guides · 被偷货物与挡门商人", "url": "https://progameguides.com/octopath-traveler-2/octopath-traveler-2-stolen-goods-side-story-walkthrough/" }, { "label": "Octopath Traveler Wiki · 主楼的开放阶段", "url": "https://octopathtraveler.fandom.com/wiki/Oresrush%3A_Foundry" }] } },
      { "kind": "minor", "pts": [[82, 56], [88, 60], [92, 54]], "label": "东南小巷" }
    ],
    "pois": [
      { "kind": "exit", "at": [96, 64], "to": "oresrush", "label": "往欧兹拉修", "lp": "t" },
      { "kind": "hidden", "at": [14, 50], "tr": [1], "label": "重钱袋（隐藏）", "lp": "r", "note": "探听欧兹拉修镇内白天的老人后出现。" },
      { "kind": "hidden", "at": [92, 54], "tr": [2], "label": "短弓（隐藏）", "lp": "l", "note": "探听欧兹拉修镇内白天的男子后出现。" },
      { "kind": "gate", "at": [52, 22], "label": "铸造厂入口", "lp": "r", "note": "索洛奈第2章前封闭，剧情后到索洛奈全篇完成前再次关闭。" },
      { "kind": "landmark", "at": [52, 14], "label": "死亡之桌", "lp": "l", "note": "索洛奈第2章母亲篇需要进入主楼，使用暗号通过看守。完成该章后建筑会暂时关闭，完成索洛奈故事后可重新进入。" },
      { "kind": "npc", "at": [60, 12], "label": "奴隶商人（剧情对决）", "lp": "r" },
      { "kind": "npc", "at": [26, 36], "label": "粗鲁商人（挡门）", "npc": [0], "lp": "b", "note": "可在夜间用安抚或伏击使他昏睡，再进房取货物。" },
      { "kind": "chest", "at": [16, 36], "tr": [0], "label": "被偷的货物（屋内）", "lp": "t" },
      { "kind": "house", "at": [76, 38], "label": "民宅", "lp": "t" },
      { "kind": "npc", "at": [13, 51], "label": "戴面具的少年（第2章）", "lp": "l", "note": "从入口左转下阶，到西侧废巷以偷窃取走面具。" }
    ],
    "sources": [
      { "label": "123注销 · P122 被盗的货物，左崖边住屋实录", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=122&t=26" },
      { "label": "ArrPeeGeeZ · 索洛奈第2章母亲篇实走", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_6.html" },
      { "label": "NightlyGamingBinge · 西侧下阶与门卫", "url": "https://nightlygamingbinge.com/octopath-traveler-ii-thrones-chapter-2-mothers-route/" },
      { "label": "Pro Game Guides · 被偷货物与挡门商人", "url": "https://progameguides.com/octopath-traveler-2/octopath-traveler-2-stolen-goods-side-story-walkthrough/" },
      { "label": "Octopath Traveler Wiki · 主楼的开放阶段", "url": "https://octopathtraveler.fandom.com/wiki/Oresrush%3A_Foundry" }
    ]
  },
  "silver_mine": {
    "theme": "cave",
    "size": [100, 70],
    "note": "西南入口旁先存档，沿右侧矿车旁的低层小路取500叶。从入口木坡上到第二层，沿平台向右，从破木板的矿口穿过暗道，出洞走木板再爬梯取启迪戒指。折回沿木坡继续上行，铁轨西端的左梯通光之精灵石。沿铁轨跨过峡谷，东端下木坡后向右到凹处取醒神李子，回到桥头再从双火把之间穿隧道，出洞沿弯坡上到吉夫宅邸。回忆时段的治愈葡萄在第二层右侧。",
    "zones": [
      { "kind": "room", "rect": [3, 47, 43, 21], "label": "矿坑入口和坡道" },
      { "kind": "room", "rect": [11, 17, 24, 20] },
      { "kind": "pit", "rect": [34, 29, 27, 10], "label": "峡谷" },
      { "kind": "deck", "rect": [30, 49, 11, 4] },
      { "kind": "room", "rect": [72, 17, 14, 11] },
      { "kind": "building", "rect": [82, 1, 15, 6], "label": "吉夫宅邸" }
    ],
    "paths": [
      { "kind": "main", "pts": [[4, 63], [19, 63], [19, 59], [12, 57], [12, 51], [20, 43], [30, 43], [30, 37], [22, 33], [16, 33]], "label": "入口沿几段木坡到上层铁轨", "smooth": false },
      { "kind": "bridge", "pts": [[16, 33], [34, 33], [55, 33], [73, 33]], "label": "东行越过峡谷铁轨", "smooth": false },
      { "kind": "main", "pts": [[73, 33], [79, 30], [79, 26], [79, 19]], "label": "轨道东端穿双火把照明的隧道", "route": { "from": "铁轨桥东端", "to": "隧道北口", "steps": ["过铁轨后，先沿右边下坡可取醒神李子。回到上层后向北，从两支火把之间进隧道。", "穿过短隧道出到室外，再沿宅邸前的弯坡上行。"], "sources": [{ "label": "123注销 · P18 铁轨东端下坡、折回穿隧道 44:00–44:20", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=18&t=2640" }] }, "smooth": false },
      { "kind": "minor", "pts": [[12, 51], [21, 51]], "label": "第二层向右，回忆时期取治愈葡萄", "route": { "from": "入口木坡上方", "to": "回忆时段的治愈葡萄", "steps": ["回忆时段从欧兹拉修东口进入银矿。沿左侧木坡上到第二层，顺平台朝右到宝箱。"], "sources": [{ "label": "幻幻OvO · P13 回忆时段进矿与葡萄 24:25–24:43", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=13&t=1465" }] }, "smooth": false },
      { "kind": "minor", "pts": [[19, 59], [24, 59], [26, 56]], "label": "低层矿车旁取500叶", "route": { "from": "遗址入口存档点", "to": "500叶宝箱", "steps": ["先走存档点旁通到右侧矿车的小路，在低层取箱。再折回走木坡上第二层。"], "sources": [{ "label": "幻幻OvO · P14 入口存档与500叶 17:07–17:18", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=14&t=1027" }] }, "smooth": false },
      { "kind": "hidden", "pts": [[21, 51], [30, 51]], "label": "第二层最右矿口内向右找暗道", "route": { "from": "自下数第二层的最右矿口", "to": "启迪戒指宝箱", "steps": ["从入口沿木坡上到第二层，沿平台走到最右端，进入木板已破的矿口。", "进矿口后向右穿过隐藏通路，离开矿洞后过木板。", "沿板道尽头的梯子上去开箱，再沿原路返回。"], "sources": [{ "label": "Neoseeker · 启迪戒指暗道实走", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Abandoned_Silver_Mine" }, { "label": "Eliteguias · 破板矿口和宝箱梯实景", "url": "https://www.eliteguias.com/guias/o/ot2/octopath-traveler-ii-p7.php" }, { "label": "Hello Good Day · 帕尔提提欧第一章宝箱位置", "url": "https://hello-good-day.com/ot2-1st-story-westside/3/" }] } },
      { "kind": "ladder", "pts": [[16, 33], [16, 20]], "label": "铁轨西侧左梯上去取光之精灵石", "route": { "from": "铁轨西边的坡道顶层", "to": "光之精灵石宝箱", "steps": ["沿坡道上到铁轨西端，在过桥前爬左手木梯开箱。取完原路下梯回桥头。"], "sources": [{ "label": "幻幻OvO · P14 爬梯取光之精灵石、回梯脚过桥 18:00–18:12", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=14&t=1080" }, { "label": "手绘地图 · 银矿山遗址", "url": "https://www.bilibili.com/opus/788598902476505095" }] } },
      { "kind": "stairs", "pts": [[73, 33], [77, 38], [82, 45]], "label": "越过铁轨向南下木坡", "route": { "from": "铁轨东侧分岔", "to": "醒神李子宝箱", "steps": ["从铁轨东端向南下木坡，坡脚再沿矿壁向右，到凹处开箱。取完原路回桥头。"], "sources": [{ "label": "幻幻OvO · P14 下木坡、转向右侧矿壁取李子 18:44–18:55", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=14&t=1124" }, { "label": "手绘地图 · 银矿山遗址", "url": "https://www.bilibili.com/opus/788598902476505095" }] }, "smooth": false },
      { "kind": "minor", "pts": [[19, 63], [28, 67]], "label": "入口坡道底部短岔" },
      { "kind": "bridge", "pts": [[30, 51], [39, 51]], "label": "暗道右出口的木板道" },
      { "kind": "ladder", "pts": [[39, 51], [39, 43]], "label": "木板道尽头爬梯取戒指" },
      { "kind": "main", "pts": [[79, 19], [76, 15], [82, 13], [89, 10], [89, 6]], "label": "出隧道沿宅邸前弯坡入门", "smooth": false },
      { "kind": "minor", "pts": [[82, 45], [89, 46], [92, 42]], "label": "坡脚右边矿壁凹处", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [4, 63], "to": "oresrush", "label": "往欧兹拉修", "lp": "t" },
      { "kind": "exit", "at": [89, 6], "to": "giffs_manse", "label": "往吉夫宅邸", "lp": "l" },
      { "kind": "chest", "at": [21, 51], "tr": [0], "lp": "t", "note": "帕尔提提欧第1章回忆时期的银矿。位于沿入口斜坡上行的第二层。" },
      { "kind": "chest", "at": [26, 56], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [39, 43], "tr": [2], "lp": "r", "note": "第二层最右矿口进洞向右，出洞后过木板，爬梯到宝箱。暗道用直线示意。" },
      { "kind": "chest", "at": [16, 20], "tr": [3], "lp": "l" },
      { "kind": "chest", "at": [92, 42], "tr": [4], "lp": "l" },
      { "kind": "landmark", "at": [46, 33], "label": "铁轨当桥", "lp": "b" },
      { "kind": "save", "at": [19, 63], "label": "遗址入口存档点", "lp": "l" },
      { "kind": "landmark", "at": [79, 26], "label": "双火把隧道", "lp": "l" }
    ],
    "sources": [
      { "label": "幻幻OvO · P13 回忆期银矿 24:25–24:43", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=13&t=1465" },
      { "label": "幻幻OvO · P14 现代矿道、铁轨两侧宝箱与宅邸入口 17:07–19:11", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=14&t=1027" },
      { "label": "手绘地图 · 银矿山遗址", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 帕尔提提欧第一章银矿遗址", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_21.html" },
      { "label": "Neoseeker · 启迪戒指暗道实走", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Abandoned_Silver_Mine" },
      { "label": "Eliteguias · 破板矿口和宝箱梯实景", "url": "https://www.eliteguias.com/guias/o/ot2/octopath-traveler-ii-p7.php" },
      { "label": "Hello Good Day · 帕尔提提欧第一章宝箱位置", "url": "https://hello-good-day.com/ot2-1st-story-westside/3/" }
    ],
    "junctions": [
      { "label": "A", "at": [12, 51], "roads": [0, 3], "note": "在第二层向右去矿口；上坡继续去铁轨。", "labelAt": [10, 45] },
      { "label": "B", "at": [16, 33], "roads": [0, 1, 6], "note": "左梯取光之精灵石，东过铁轨。", "labelAt": [19, 29] },
      { "label": "C", "at": [73, 33], "roads": [1, 2, 7], "note": "南下取醒神李子，北入隧道去吉夫宅邸。", "labelAt": [79, 37] }
    ]
  },
  "giffs_manse": {
    "theme": "manor",
    "size": [108, 75],
    "note": "入口大厅右侧房间有治愈葡萄，左门穿过短廊到喷水庭院。庭院入口的西侧近端取青铜盾，东北双扇门后取小块银矿。沿庭院东边分两段上楼，二楼走廊向西进入第二间房取皮盔。再向西到门前平台，商人在左，存档点在右。从两者之间穿门进入楼梯厅，上中央长阶去吉夫的房间。",
    "zones": [
      { "kind": "room", "rect": [42, 56, 57, 13], "label": "玄关大厅" },
      { "kind": "garden", "rect": [39, 36, 53, 15], "label": "喷水庭院" },
      { "kind": "room", "rect": [36, 19, 68, 11], "label": "二楼走廊" },
      { "kind": "room", "rect": [5, 4, 23, 28], "label": "楼梯厅" },
      { "kind": "room", "rect": [59, 8, 14, 10] },
      { "kind": "room", "rect": [77, 32, 11, 8] },
      { "kind": "room", "rect": [4, 0, 24, 5], "label": "吉夫的房间" }
    ],
    "paths": [
      { "kind": "main", "pts": [[69, 73], [69, 65], [54, 65]], "label": "从银矿进玄关大厅", "smooth": false },
      { "kind": "main", "pts": [[54, 65], [54, 54], [54, 48], [64, 48], [80, 48], [92, 48]], "label": "从玄关左门穿廊到喷水庭院", "smooth": false },
      { "kind": "stairs", "pts": [[92, 48], [100, 43], [100, 39]], "label": "庭院东侧外阶", "smooth": false },
      { "kind": "main", "pts": [[100, 25], [84, 25], [66, 25], [46, 25], [37, 25], [37, 37], [17, 37]], "label": "从二楼东头向西走", "route": { "from": "庭院东侧二楼阶顶", "to": "二楼西端门厅", "steps": ["沿楼上走廊向西，进第二间房取皮盔。", "继续向西绕过上层阳台，到门厅左右两侧分别找商人和存档点。"], "sources": [{ "label": "123注销 · P18 庭院上楼、皮盔和二楼西端 45:16–46:02", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=18&t=2716" }] }, "smooth": false },
      { "kind": "minor", "pts": [[54, 48], [46, 48], [42, 53], [38, 53]], "label": "庭院入口西侧朝前取青铜盾", "route": { "from": "喷水庭院入口", "to": "青铜盾宝箱", "steps": ["过庭院入口后贴左边栏杆走，到西侧靠前的平台取箱。"], "sources": [{ "label": "幻幻OvO · P14 庭院左前方开箱 20:30–20:43", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=14&t=1230" }] }, "smooth": false },
      { "kind": "minor", "pts": [[69, 65], [86, 65], [86, 57], [92, 57]], "label": "玄关右手房间取治愈葡萄", "route": { "from": "玄关大厅", "to": "治愈葡萄宝箱", "steps": ["从进门的地毯向右走，进入右侧房间取得宝箱。"], "sources": [{ "label": "幻幻OvO · P14 玄关与右侧房 19:12–19:25", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=14&t=1152" }] }, "smooth": false },
      { "kind": "minor", "pts": [[66, 25], [66, 17], [63, 13]], "label": "二楼向西第二间取皮盔", "smooth": false },
      { "kind": "minor", "pts": [[80, 48], [80, 41], [84, 36]], "label": "庭院东北双扇门取小块银矿", "route": { "from": "喷水庭院东侧", "to": "小块银矿宝箱", "steps": ["沿喷泉旁的路去东北门廊，进双扇门取箱。"], "sources": [{ "label": "123注销 · P18 喷泉东北门廊 44:58–45:03、46:12–46:18", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=18&t=2698" }, { "label": "Game8 · 吉夫宅邸宝箱方位", "url": "https://game8.jp/octopathtraveler2/515214" }] }, "smooth": false },
      { "kind": "stairs", "pts": [[17, 28], [17, 15], [17, 4]], "label": "穿门后上楼梯厅中央长阶", "route": { "from": "二楼西端门厅", "to": "吉夫的房间", "steps": ["在西端门厅找左侧商人和右侧存档点。", "从他们之间穿门进入楼梯厅，沿中央长阶上到吉夫房前，再进门。"], "sources": [{ "label": "123注销 · P18 补给平台与吉夫房前长阶 46:27–46:44", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=18&t=2787" }] }, "smooth": false },
      { "kind": "minor", "pts": [[17, 37], [9, 37]], "label": "门厅左侧旅行商人", "smooth": false },
      { "kind": "stairs", "pts": [[100, 39], [100, 25]], "label": "外阶转角继续上到二楼走廊", "smooth": false },
      { "kind": "main", "pts": [[17, 37], [17, 28]], "label": "从门厅穿门进楼梯厅", "smooth": false },
      { "kind": "minor", "pts": [[17, 37], [25, 37]], "label": "门厅右侧存档点", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [69, 73], "to": "silver_mine", "label": "往银矿遗址", "lp": "l" },
      { "kind": "chest", "at": [38, 53], "tr": [2], "label": "青铜盾", "lp": "l" },
      { "kind": "chest", "at": [92, 57], "tr": [0], "label": "治愈葡萄", "lp": "r" },
      { "kind": "chest", "at": [63, 13], "tr": [3], "label": "皮盔", "lp": "t" },
      { "kind": "chest", "at": [84, 36], "tr": [1], "label": "小块银矿", "lp": "l" },
      { "kind": "landmark", "at": [64, 44], "label": "喷泉", "lp": "t" },
      { "kind": "danger", "at": [61, 65], "label": "冰之哨兵出没", "lp": "b", "note": "掉落冰之精灵石（约4%），可补足吉夫的冰弱点。" },
      { "kind": "peddler", "at": [9, 37], "label": "旅行商人", "lp": "b" },
      { "kind": "save", "at": [25, 37], "label": "存档点", "lp": "b" },
      { "kind": "boss", "at": [17, 4], "label": "吉夫＋手下I/II", "lp": "r" },
      { "kind": "gate", "at": [17, 28], "label": "楼梯厅入口", "lp": "r" }
    ],
    "sources": [
      { "label": "123注销 · P18 宅邸实录 44:32–46:44", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=18&t=2672" },
      { "label": "幻幻OvO · P14 宅邸实录 19:12–24:44", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=14&t=1152" },
      { "label": "手绘地图 · 吉夫的宅邸", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 吉夫宅邸章节走法", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_21.html" },
      { "label": "Game8 · 吉夫宅邸宝箱方位", "url": "https://game8.jp/octopathtraveler2/515214" }
    ],
    "junctions": [
      { "label": "A", "at": [80, 48], "roads": [1, 7], "note": "北去双扇门内的银矿宝箱，向东继续至外阶。", "labelAt": [79, 54] },
      { "label": "B", "at": [17, 37], "roads": [3, 9, 11, 12], "note": "左边补给，右边存档，两者之间穿门后上长阶去吉夫。", "labelAt": [17, 45] }
    ]
  },
  "south_oresrush_wilds": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "欧兹拉修出城沿坡走到风车旁的存档点。中央空地左上的崖台有恐惧治疗药草，左下沿与主道并行的小路取无名之刀。往北沙粒大道走时，在南出口内侧从面向镜头的坡道右边绕进岩隙，取雷之精灵石。风车东南的粗石阶旁还有一个洞口，穿进去取 2000 叶币。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [13, 0], [13, 17], [0, 19]] },
      { "kind": "cliff", "poly": [[23, 50], [45, 50], [55, 61], [55, 70], [0, 70], [0, 56]] },
      { "kind": "rock", "poly": [[70, 10], [96, 10], [96, 20], [84, 26], [72, 24]] },
      { "kind": "room", "rect": [74, 13, 9, 9] },
      { "kind": "rock", "rect": [74, 45, 25, 25] }
    ],
    "paths": [
      { "kind": "main", "pts": [[67, 4], [67, 23], [63, 23]], "label": "北口到存档点" },
      { "kind": "main", "pts": [[67, 23], [63, 23], [49, 23], [34, 23], [25, 23], [3, 23]], "label": "从存档点向西至森道出口" },
      { "kind": "minor", "pts": [[67, 23], [67, 32], [77, 32], [77, 29]], "label": "入口南侧去粗石阶旁" },
      { "kind": "minor", "pts": [[25, 23], [25, 39], [16, 39]], "label": "进城坡道西侧平行支路" },
      { "kind": "hidden", "pts": [[67, 42], [71, 42], [80, 42], [83, 42], [83, 38]], "label": "南口以北穿过东侧遮挡岩隙", "route": { "from": "通北琉砂原的南部回环", "to": "雷之精灵石", "steps": ["从南出口向北走，在右边找岩壁遮住的入口。", "穿过短通道，去另一侧取宝箱后原路返回。"], "sources": [{ "label": "手绘地图 · 南欧兹拉修荒道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南欧兹拉修荒道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_38.html" }] } },
      { "kind": "hidden", "pts": [[77, 29], [77, 24], [77, 18], [77, 15]], "label": "粗石阶旁的岩洞", "route": { "from": "欧兹拉修南侧粗石阶旁", "to": "2000叶", "steps": ["从欧兹拉修向南找右手边粗石阶。", "从台阶旁进入像隧道一样的岩洞，走到底取钱。"], "sources": [{ "label": "手绘地图 · 南欧兹拉修荒道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南欧兹拉修荒道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_38.html" }] } },
      { "kind": "minor", "pts": [[34, 23], [34, 6], [20, 6]], "label": "存档点西北的折路" },
      { "kind": "stairs", "pts": [[67, 32], [67, 35], [84, 35], [84, 25], [73, 25]], "label": "岩洞旁的粗石阶" },
      { "kind": "main", "pts": [[49, 23], [49, 38], [49, 44], [56, 50], [64, 50], [64, 67]], "label": "中段南下至北琉砂原" },
      { "kind": "minor", "pts": [[49, 44], [18, 44]], "label": "南路西侧死胡同" },
      { "kind": "minor", "pts": [[49, 38], [63, 38], [67, 42], [67, 50], [64, 50]], "label": "南路东侧回环" }
    ],
    "pois": [
      { "kind": "exit", "at": [67, 4], "to": "oresrush", "label": "往欧兹拉修", "lp": "r" },
      { "kind": "exit", "at": [3, 23], "to": "leaflands/south_cropdale_trail", "label": "往南库罗普提尔森道", "lp": "b" },
      { "kind": "exit", "at": [64, 67], "to": "hinoeuma/northern_ryu_sands", "label": "往北琉砂原", "lp": "r" },
      { "kind": "chest", "at": [83, 38], "tr": [0], "lp": "r", "label": "雷之精灵石", "note": "北琉砂原出口以北，穿过主路东侧被岩壁遮住的小径。" },
      { "kind": "chest", "at": [16, 39], "tr": [1], "lp": "r", "label": "无名之剑", "note": "走进城坡道以西、与坡道并行的小路。" },
      { "kind": "chest", "at": [20, 6], "tr": [2], "lp": "l", "label": "勇气药草", "note": "欧兹拉修门外存档点的西北边。" },
      { "kind": "chest", "at": [77, 15], "tr": [3], "lp": "r", "label": "2000叶币", "note": "在风车东南的粗石阶旁，经石拱进入洞口，从岩壁后方开箱。" },
      { "kind": "npc", "at": [56, 50], "label": "阿尔（仅帕尔提提欧为主角时）", "npc": [0], "lp": "r" },
      { "kind": "save", "at": [63, 23], "label": "风车旁存档点" },
      { "kind": "landmark", "at": [63, 19], "label": "风车", "lp": "t", "note": "从欧兹拉修出城后可见，用来辨认中央空地与东侧岩洞的分岔。" }
    ],
    "sources": [
      { "label": "水子哥 · P8 南口、岩隙和四处取箱路线 0:30–1:38", "url": "https://www.bilibili.com/video/BV11Q4y1w77k/?t=30" },
      { "label": "手绘地图 · 南欧兹拉修荒道", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 南欧兹拉修荒道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_38.html" },
      { "label": "Game8 · 南荒道宝箱清单", "url": "https://game8.jp/octopathtraveler2/515214" }
    ],
    "crossings": [
      { "at": [77, 25], "over": 7, "under": 5, "note": "粗石阶和洞内支路分层，找岩洞从下方折返进入。", "labelAt": [86, 20] }
    ],
    "junctions": [
      { "label": "A", "at": [67, 23], "roads": [0, 1, 2], "note": "向西去森道、向南找粗石阶旁的岩洞。", "labelAt": [72, 21] },
      { "label": "B", "at": [49, 23], "roads": [1, 8], "note": "沿主路西行，或南下去北琉砂原。", "labelAt": [47, 17] },
      { "label": "C", "at": [67, 42], "roads": [4, 10], "note": "沿东侧隐路取雷之精灵石。", "labelAt": [72, 48] }
    ]
  }
});

OT2.addDetail("wildlands", {
  "crackridge_anchorage": {
    "theme": "port",
    "size": [100, 70],
    "note": "从东库罗普提尔森道进图，紧邻的北岔穿岩口取治愈葡萄。中段往东沿崖下到港口木栈桥，北行过大吊桥则通南克拉克里奇荒道。大吊桥西端往北到岔口，再往东过短木桥可取毒粉瓶。继续沿森道主路走到尽头，往南绕至能看见港口的崖台取库克力弯刀。",
    "zones": [
      {"kind": "water", "poly": [[74, 44], [87, 43], [97, 41], [100, 38], [100, 70], [71, 70]], "label": "港湾"},
      {"kind": "cliff", "poly": [[35, 49], [40, 52], [44, 55], [63, 57], [68, 61], [62, 65], [40, 68], [35, 62]]},
      {"kind": "deck", "rect": [78, 39, 20, 4]},
      {"kind": "deck", "rect": [78, 41, 4, 11]},
      {"kind": "pit", "poly": [[21, 28], [27, 24], [33, 25], [36, 29], [33, 33], [24, 34], [19, 32]]}
    ],
    "paths": [
      {"kind": "main", "pts": [[4, 46], [13, 46], [36, 46], [43, 46]], "label": "森道出口至港口分岔"},
      {"kind": "main", "pts": [[36, 46], [36, 33], [36, 27]], "label": "由主路北上到大吊桥", "route": {"from": "森道主路的北向分岔", "to": "南克拉克里奇荒道", "steps": ["从森道主路向北走。港口下坡在右手边，继续北行到大吊桥。", "向西过吊桥，沿崖路向北到岔口。可向东过另一座短木桥取毒粉瓶。", "回到岔口，北行穿过双火把进入南克拉克里奇荒道。"], "sources": [{"label": "123注销 · P21 大吊桥、毒粉瓶小木桥及北口 4:11–4:41", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=251"}, {"label": "手绘地图 · 克拉克里奇港－停泊所", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Game8 · 宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216"}]}},
      {"kind": "minor", "pts": [[80, 39], [80, 41], [80, 46], [80, 51]], "label": "港侧栈桥步道", "badgeAt": [80, 50]},
      {"kind": "minor", "pts": [[21, 17], [26, 17]], "label": "北口岔路向东到短木桥", "smooth": false},
      {"kind": "minor", "pts": [[43, 46], [43, 59], [47, 62], [62, 57]], "label": "沿南岔绕上库克力弯刀崖台", "route": {"from": "森道主路东端", "to": "港口南面的瞭望崖台", "steps": ["沿森道一侧的主路往东，经过通往吊桥的北岔。", "在主路东端转向南，贴着崖边绕到能俯瞰港口的平台。"], "sources": [{"label": "123注销 · P21 从主路南岔到库克力弯刀崖台 3:10–3:32", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=190"}]}, "smooth": false},
      {"kind": "minor", "pts": [[13, 46], [13, 35]], "label": "西口北侧穿岩口取治愈葡萄", "route": {"from": "东库罗普提尔森道出口", "to": "治愈葡萄宝箱", "steps": ["从森道进入港口地图后，立刻在第一岔口向北。", "走进岩口深处，到火把及木栏附近看箱。"], "sources": [{"label": "123注销 · P21 森道入港口地图及治愈葡萄北岔 2:35–2:51", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=155"}]}, "smooth": false},
      {"kind": "boat", "pts": [[97, 41], [100, 44]], "label": "从栈桥乘船出港"},
      {"kind": "bridge", "pts": [[36, 27], [21, 27]], "label": "横跨峡谷的大吊桥", "smooth": false},
      {"kind": "main", "pts": [[21, 17], [21, 4]], "label": "北行从双火把之间进南荒道", "smooth": false},
      {"kind": "main", "pts": [[36, 33], [52, 33], [52, 23], [60, 23], [60, 35]], "label": "沿崖折向港口石阶", "route": {"from": "港口坡道上端", "to": "下港的石阶", "steps": ["从北向主路右转沿崖走。", "循曲折陆路到港口石阶，走到底接存档点和木栈桥。"], "sources": [{"label": "123注销 · P21 沿崖下港、存档点与船栈桥 3:35–4:03", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=215"}]}, "smooth": false},
      {"kind": "minor", "pts": [[80, 41], [97, 41]], "label": "泊船栈桥"},
      {"kind": "minor", "pts": [[21, 27], [21, 17]], "label": "吊桥西端沿崖北行", "smooth": false},
      {"kind": "bridge", "pts": [[26, 17], [33, 17], [36, 13]], "label": "横木短桥到毒粉瓶一侧", "smooth": false},
      {"kind": "minor", "pts": [[36, 13], [30, 9], [25, 9]], "label": "短木桥后沿崖到毒粉瓶", "smooth": false},
      {"kind": "stairs", "pts": [[60, 35], [60, 41], [76, 41], [80, 41]], "label": "沿石阶下到港口木栈桥", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [4, 46], "to": "leaflands/east_cropdale_trail", "label": "往东库罗普提尔森道", "lp": "t"},
      {"kind": "exit", "at": [21, 4], "to": "south_crackridge_wilds", "label": "往南克拉克里奇荒道", "lp": "r"},
      {"kind": "ship", "at": [97, 41], "to": "sundering_sea/anchorage_crackridge", "label": "船（出海）", "lp": "t"},
      {"kind": "chest", "at": [62, 57], "tr": [0], "lp": "r"},
      {"kind": "chest", "at": [13, 35], "tr": [1], "lp": "l"},
      {"kind": "chest", "at": [25, 9], "tr": [2], "lp": "r"},
      {"kind": "npc", "at": [80, 39], "label": "可疑的男子（凤凰扇）", "npc": [0], "lp": "t"},
      {"kind": "npc", "at": [62, 57], "label": "巴雷", "npc": [1], "lp": "b", "note": "奥斯瓦尔德第1、2章完成后出现。"},
      {"kind": "npc", "at": [80, 46], "label": "夜晚：私奔的贵族女子", "lp": "b"},
      {"kind": "save", "at": [76, 41], "label": "码头存档点", "lp": "l", "note": "从崖上走石阶下港后，在木栈桥入口附近。"}
    ],
    "junctions": [
      {"label": "A", "at": [36, 33], "roads": [1, 9], "note": "北去荒道；东下坡去港口。", "labelAt": [42, 29]},
      {"label": "B", "at": [21, 17], "roads": [3, 8, 11], "note": "向东过短木桥取毒粉瓶；北行穿火把去荒道。", "labelAt": [17, 20]}
    ],
    "sources": [
      {"label": "手绘地图 · 克拉克里奇港－停泊所", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216"},
      {"label": "123注销 · P21 森道入港口地图及治愈葡萄北岔 2:35–2:51", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=155"},
      {"label": "123注销 · P21 从主路南岔到库克力弯刀崖台 3:10–3:32", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=190"},
      {"label": "123注销 · P21 沿崖下港、存档点与船栈桥 3:35–4:03", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=215"},
      {"label": "123注销 · P21 大吊桥、毒粉瓶小木桥及北口 4:11–4:41", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=251"},
      {"label": "镜月饼 · 港口步栈桥与凤凰扇 0:48–0:58", "url": "https://www.bilibili.com/video/BV1aL41187TQ/?t=48"}
    ]
  },
  "south_crackridge_wilds": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从港口北口沿两段石阶上到梯脚平台。左侧长梯上去可取活力荔枝，沿右侧石阶继续上行则到工地。工地西南短岔有喧嚣药草，西北监工挡住未完成隧道。沿木结构轨道桥往东，在桥上的木梯下到架空平台取6400叶。回到桥面，从东端岔口北上去西荒道，或沿南侧石阶下到两座矿洞。暗之精灵石和祭坛暗道都在第二座矿洞一侧。",
    "zones": [
      {"kind": "cliff", "poly": [[0, 0], [100, 0], [100, 13], [66, 16], [50, 13], [15, 18], [0, 18]]},
      {"kind": "room", "rect": [74, 37, 20, 12], "label": "矿洞平台", "labelAt": [87, 52]},
      {"kind": "pit", "poly": [[30, 27], [59, 25], [65, 29], [64, 43], [58, 49], [44, 48], [31, 41], [29, 33]], "label": "峡谷", "labelAt": [44, 39]},
      {"kind": "rock", "rect": [0, 57, 16, 13]},
      {"kind": "deck", "rect": [54, 39, 9, 7]}
    ],
    "paths": [
      {"kind": "main", "pts": [[18, 68], [18, 59], [10, 55], [8, 52]], "label": "南口沿崖到第一段石阶", "smooth": false},
      {"kind": "main", "pts": [[16, 27], [16, 24], [5, 24]], "label": "工地西北侧通未完成隧道", "route": {"from": "南克拉克里奇荒道主路中段", "to": "西北未完成隧道入口", "steps": ["从南口沿石阶上工地，走向工人聚集的轨道西端。", "到工地上侧存档点，沿左边短路找到监工。", "用地图指令打昏监工，进入他身后的隧道。"], "caution": "必须先打昏监工才能进入；不要与东北的西克拉克里奇荒道主路混淆。", "sources": [{"label": "123注销 · P21 工地岔路、轨道桥与桥下木平台 5:09–5:42", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=309"}, {"label": "Neoseeker · 未完成隧道入口", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Unfinished_Tunnel"}]}},
      {"kind": "stairs", "pts": [[70, 27], [70, 35], [70, 39]], "label": "轨道桥东端下石阶到矿洞平台", "route": {"from": "轨道桥东端三岔口", "to": "东侧两座矿洞前", "steps": ["从轨道向东到崖脚岔口。", "沿大石阶向南下到矿洞平台，先后可见两处入口。"], "sources": [{"label": "123注销 · P21 轨道东端、两个矿洞与北口 5:46–6:12", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=346"}, {"label": "伊汐清尘丶 · P9 东岔南阶、第二矿洞与祭坛入口 1:22–2:16", "url": "https://www.bilibili.com/video/BV1L54y1c7xA/?p=9&t=82"}]}, "smooth": false},
      {"kind": "hidden", "pts": [[81, 40], [87, 40], [87, 47], [96, 47]], "label": "第二矿洞里的祭坛暗道", "route": {"from": "第二矿洞深处的暗之精灵石宝箱", "to": "绅商伯祭坛", "steps": ["从轨道东端下石阶，从右边第二处矿洞进去。", "到暗之精灵石宝箱旁，继续向右穿过暗处，沿岩壁走进绅商伯祭坛。"], "sources": [{"label": "伊汐清尘丶 · P9 东岔南阶、第二矿洞与祭坛入口 1:22–2:16", "url": "https://www.bilibili.com/video/BV1L54y1c7xA/?p=9&t=82"}, {"label": "手绘地图 · 南克拉克里奇荒道", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Game8 · 宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216"}]}, "smooth": false},
      {"kind": "ladder", "pts": [[13, 47], [13, 40]], "label": "活力荔枝高台的长木梯", "route": {"from": "南口石阶顶的梯脚平台", "to": "活力荔枝宝箱", "steps": ["从南口沿两段弯石阶上去，找左手岩壁上的长木梯。", "爬到上层后朝前走到崖边开箱。取完回原木梯。"], "sources": [{"label": "123注销 · P21 港口北口、长梯及活力荔枝 4:44–5:01", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=284"}]}, "smooth": false},
      {"kind": "minor", "pts": [[16, 27], [16, 31], [6, 31], [6, 34]], "label": "从工地向西南取喧嚣药草", "smooth": false},
      {"kind": "ladder", "pts": [[56, 27], [56, 42]], "label": "从木轨桥下到架空平台的梯子", "route": {"from": "工地以东的轨道桥面", "to": "桥下6400叶宝箱", "steps": ["从工地沿木轨桥往东，找到桥靠南侧的木梯。", "下梯到栈台，沿台面走到靠崖木柱旁开箱。", "沿原木梯回到桥面。"], "sources": [{"label": "123注销 · P21 工地岔路、轨道桥与桥下木平台 5:09–5:42", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=309"}, {"label": "手绘地图 · 南克拉克里奇荒道", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Game8 · 宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216"}]}, "smooth": false},
      {"kind": "stairs", "pts": [[70, 27], [70, 23], [70, 18]], "label": "轨道桥东端北上去西荒道", "route": {"from": "轨道桥东端", "to": "西克拉克里奇荒道", "steps": ["从岔口朝北沿崖路走。", "登上北口石阶出图。"], "sources": [{"label": "123注销 · P21 轨道东端、两个矿洞与北口 5:46–6:12", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=346"}]}, "smooth": false},
      {"kind": "bridge", "pts": [[16, 27], [30, 27], [56, 27], [67, 27], [70, 27]], "label": "沿铁轨跨木结构桥", "badgeAt": [42, 27], "smooth": false},
      {"kind": "stairs", "pts": [[8, 52], [8, 47], [13, 47]], "label": "南口两段弧形石阶上梯脚平台", "smooth": false},
      {"kind": "stairs", "pts": [[13, 47], [21, 47], [24, 42], [24, 36], [16, 33], [16, 27]], "label": "沿梯脚平台右侧石阶上工地", "badgeAt": [24, 39], "smooth": false},
      {"kind": "minor", "pts": [[13, 40], [18, 40]], "label": "长梯上层的活力荔枝", "smooth": false},
      {"kind": "minor", "pts": [[56, 42], [61, 42], [61, 39]], "label": "桥下木栈台的6400叶宝箱", "smooth": false},
      {"kind": "minor", "pts": [[70, 39], [74, 39], [78, 40], [81, 40]], "label": "沿下层崖路到右侧第二矿洞", "smooth": false},
      {"kind": "minor", "pts": [[74, 39], [75, 35]], "label": "下石阶后的第一矿洞", "smooth": false},
      {"kind": "minor", "pts": [[81, 40], [81, 37]], "label": "第二矿洞的暗之精灵石宝箱", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [18, 68], "to": "crackridge_anchorage", "label": "往港口停泊所", "lp": "l"},
      {"kind": "exit", "at": [70, 18], "to": "west_crackridge_wilds", "label": "往西克拉克里奇荒道", "lp": "l"},
      {"kind": "exit", "at": [5, 24], "to": "unfinished_tunnel", "label": "未完成隧道入口", "lp": "t"},
      {"kind": "exit", "at": [96, 47], "to": "altar_of_trader", "label": "往绅商伯祭坛", "lp": "b"},
      {"kind": "npc", "at": [13, 24], "label": "监工（需打昏）", "npc": [0], "lp": "b"},
      {"kind": "gate", "at": [81, 40], "label": "第二矿洞", "lp": "l", "note": "下石阶后沿崖路走过第一座矿洞。第二座矿洞里有暗之精灵石，右侧暗道通祭坛。"},
      {"kind": "chest", "at": [61, 39], "tr": [2], "label": "6400叶（下梯）", "lp": "r", "note": "由轨道桥上的木梯下到架空平台，沿木栈台到桥柱近岩壁的一边开箱。"},
      {"kind": "chest", "at": [18, 40], "tr": [0], "lp": "l"},
      {"kind": "chest", "at": [6, 34], "tr": [1], "lp": "l", "note": "由工地轨道西端转向西南短岔，沿石壁走到头。"},
      {"kind": "chest", "at": [81, 37], "tr": [3], "lp": "r", "note": "在第二座矿洞内侧。向右找通往祭坛的暗道。"},
      {"kind": "danger", "at": [24, 42], "label": "奶油咩咩出没", "lp": "b"},
      {"kind": "save", "at": [16, 24], "label": "工地存档点", "lp": "t"},
      {"kind": "landmark", "at": [75, 35], "label": "第一矿洞", "lp": "t"}
    ],
    "junctions": [
      {"label": "A", "at": [16, 27], "roads": [1, 5, 8, 10], "note": "西北隧道，西南药草，往东过轨道桥。", "labelAt": [19, 22]},
      {"label": "B", "at": [70, 27], "roads": [2, 7, 8], "note": "北上出图；南下石阶到两座矿洞。", "labelAt": [72, 23]}
    ],
    "sources": [
      {"label": "手绘地图 · 南克拉克里奇荒道", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Game8 · 宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216"},
      {"label": "123注销 · P21 港口北口、长梯及活力荔枝 4:44–5:01", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=284"},
      {"label": "123注销 · P21 工地岔路、轨道桥与桥下木平台 5:09–5:42", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=309"},
      {"label": "123注销 · P21 轨道东端、两个矿洞与北口 5:46–6:12", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=346"},
      {"label": "伊汐清尘丶 · P9 东岔南阶、第二矿洞与祭坛入口 1:22–2:16", "url": "https://www.bilibili.com/video/BV1L54y1c7xA/?p=9&t=82"}
    ]
  },
  "unfinished_tunnel": {
    "theme": "cave",
    "size": [100, 70],
    "note": "入口工头北面上坡可取 2100 叶币，向西到主轨尽头再爬梯可取果酱。回到铁轨岔口向西南下行，旧矿车旁离轨向右可取橄榄。去天然磁铁矿时，沿木板坡道下层，贴左壁走到短梯，爬到主轨下方的小平台开红金箱。主铁轨继续向南经分岔和轨道桥到存档处，沿火把进入深处，选择确认后和戴特摩尔战斗。",
    "zones": [
      { "kind": "room", "rect": [34, 26, 64, 8] },
      { "kind": "room", "rect": [42, 7, 17, 21] },
      { "kind": "room", "rect": [42, 43, 45, 24] },
      { "kind": "pit", "rect": [29, 49, 9, 16] },
      { "kind": "room", "rect": [2, 37, 26, 19], "label": "隧道深处" }
    ],
    "paths": [
      { "kind": "main", "pts": [[97, 30], [87, 30], [81, 30], [64, 30], [45, 30], [35, 30]], "label": "主轨由入口向西", "route": { "from": "隧道入口", "to": "上层铁轨西端", "steps": ["进洞后沿主坑道向西，经过工头。", "前往矿车时在北侧回环的西脚转入南下的铁轨。"], "sources": [{ "label": "手绘地图 · 未完工的隧道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 未完工的隧道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_46.html" }] } },
      { "kind": "stairs", "pts": [[64, 30], [55, 43], [55, 46]], "label": "铁轨南下到旧矿车" },
      { "kind": "stairs", "pts": [[55, 46], [62, 46], [64, 49], [67, 49], [67, 53], [63, 53], [61, 55]], "label": "从矿车向右，经木板坡道下层", "route": { "from": "两辆旧矿车旁", "to": "下层木板坡道底", "steps": ["从矿车旁向右离开铁路，到橄榄分岔处。", "沿橄榄岔路西南的木板坡道下到最底层。"], "sources": [{ "label": "手绘地图 · 未完工的隧道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 未完工的隧道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_46.html" }] } },
      { "kind": "minor", "pts": [[61, 55], [56, 55]], "label": "坡底折向左、贴墙找梯" },
      { "kind": "ladder", "pts": [[56, 55], [49, 55], [49, 51]], "label": "上短梯到主轨下层的磁铁矿平台" },
      { "kind": "stairs", "pts": [[81, 30], [81, 20], [72, 20], [64, 20], [64, 30]], "label": "工头北侧上坡取2100叶" },
      { "kind": "ladder", "pts": [[14, 51], [9, 51], [9, 44], [3, 44]], "label": "轨道桥后的梯子去药草精华" },
      { "kind": "main", "pts": [[55, 46], [54, 52], [51, 57], [38, 57]], "label": "铁轨下坡分岔，经轨道桥向西", "route": { "from": "两辆旧矿车旁", "to": "通往深处存档点的轨道桥东端", "steps": ["继续沿铁轨下坡；南岔通清醒之石，向西可到轨道桥。", "过桥后沿西侧的路走向深处存档点。"], "sources": [{ "label": "手绘地图 · 未完工的隧道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 未完工的隧道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_46.html" }] } },
      { "kind": "main", "pts": [[14, 51], [14, 45], [17, 39], [21, 39], [21, 46]], "label": "存档点旁向东南走去万口怪" },
      { "kind": "minor", "pts": [[21, 46], [22, 50]], "label": "戴特摩尔身后的红金箱" },
      { "kind": "ladder", "pts": [[45, 30], [45, 22], [55, 22], [55, 14], [46, 14], [46, 10]], "label": "主轨西端梯子通复苏果酱" },
      { "kind": "minor", "pts": [[67, 49], [82, 49], [82, 43]], "label": "矿车右侧取还魂橄榄", "route": { "from": "矿车右侧木板坡道岔口", "to": "还魂橄榄宝箱", "steps": ["沿上层支路往右走到尽头的还魂橄榄宝箱。"], "sources": [{ "label": "手绘地图 · 未完工的隧道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 未完工的隧道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_46.html" }] } },
      { "kind": "stairs", "pts": [[51, 57], [51, 66], [45, 66], [45, 61]], "label": "下坡分岔向南取清醒之石" },
      { "kind": "minor", "pts": [[28, 55], [28, 49], [28, 43], [28, 38]], "label": "轨道桥北岔取13500叶" },
      { "kind": "hidden", "pts": [[49, 51], [49, 48], [52, 48]], "label": "沿下层岩壁到天然磁铁矿红金箱", "route": { "from": "木板坡道底", "to": "天然磁铁矿宝箱", "steps": ["坡道底向左沿岩壁走，穿过遮挡的短路。", "上短梯，在主轨下方、旧矿具旁的台面开启红金箱。取完沿原路返回矿车处。"], "sources": [{ "label": "777圭的小姐 · 下木坡、短梯与磁铁矿箱 1:45–2:04", "url": "https://www.bilibili.com/video/BV1Dh411V7s4/?t=105" }, { "label": "ArrPeeGeeZ · 从矿车分岔前往磁铁矿", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_46.html" }] } },
      { "kind": "minor", "pts": [[35, 30], [33, 30]], "label": "铁轨西侧的尽头" },
      { "kind": "bridge", "pts": [[38, 57], [35, 57], [28, 57]], "label": "横跨裂谷的轨道桥" },
      { "kind": "main", "pts": [[28, 57], [28, 55], [21, 55], [14, 51]], "label": "过桥向西到存档点" }
    ],
    "pois": [
      { "kind": "exit", "at": [97, 30], "to": "south_crackridge_wilds", "label": "隧道入口", "lp": "t" },
      { "kind": "npc", "at": [87, 30], "label": "工头（自动接取支线）", "npc": [0], "lp": "b" },
      { "kind": "chest_red", "at": [52, 48], "tr": [0], "label": "天然磁石（下层岩壁侧道）", "lp": "l", "note": "从矿车旁沿木板下坡，贴左壁走到短梯，上到矿具旁的台面开红金箱。可在支线首领战前取得。" },
      { "kind": "chest", "at": [72, 20], "tr": [6], "label": "2100叶（工头北侧）", "lp": "l", "note": "和过桥前的13500叶同属进度里原有的叶币条目。" },
      { "kind": "chest", "at": [3, 44], "tr": [5], "lp": "l" },
      { "kind": "chest", "at": [46, 10], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [82, 43], "tr": [3], "lp": "r" },
      { "kind": "chest", "at": [45, 61], "tr": [4], "lp": "r" },
      { "kind": "chest", "at": [28, 38], "tr": [6], "label": "13500叶（轨道桥前北岔）", "lp": "r", "note": "过桥前向北；和工头北侧的2100叶同属进度里原有的叶币条目。" },
      { "kind": "save", "at": [14, 51], "label": "深处存档点", "lp": "r" },
      { "kind": "boss", "at": [21, 46], "label": "万口怪", "lp": "r", "note": "由存档点沿火把走进深处，选择确认后开战。击败后完成「矿道的恶魔」。" },
      { "kind": "chest_red", "at": [22, 50], "tr": [1], "label": "削弱护符", "lp": "r", "note": "击败戴特摩尔后，在洞室的空地上开红金箱。" },
      { "kind": "landmark", "at": [55, 46], "label": "两辆旧矿车" },
      { "kind": "landmark", "at": [35, 57], "label": "轨道桥" }
    ],
    "sources": [
      { "label": "月炎华月光 · 入口工头、轨道桥、存档与首领确认 0:18–2:18", "url": "https://www.bilibili.com/video/BV1LD4y1u7sC/?t=18" },
      { "label": "777圭的小姐 · 天然磁铁矿红箱 1:45–2:04", "url": "https://www.bilibili.com/video/BV1Dh411V7s4/?t=105" },
      { "label": "超高校级的喵士奇 · 支线奖励与首领后红金箱 108:55–109:06", "url": "https://www.bilibili.com/video/BV1dX4y167dC/?t=6535" },
      { "label": "手绘地图 · 未完工的隧道", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 未完工的隧道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_46.html" },
      { "label": "Neoseeker · 磁石下层支路", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Unfinished_Tunnel" },
      { "label": "Game8 · 隧道宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }
    ],
    "junctions": [
      { "label": "A", "at": [64, 30], "roads": [0, 1, 5], "note": "北侧回环可取2100叶，西继续上层，西南随铁轨下坡。", "labelAt": [62, 25] },
      { "label": "B", "at": [55, 46], "roads": [1, 2, 7], "note": "往右去橄榄与磁石，往西南续走铁轨。", "labelAt": [57, 40] },
      { "label": "C", "at": [14, 51], "roads": [6, 8, 17], "note": "存档后往万口怪，左梯通药草精华。", "labelAt": [10, 56] }
    ]
  },
  "altar_of_trader": {
    "theme": "shrine",
    "size": [100, 70],
    "note": "从南克拉克雷吉荒道的轨道桥东端下台阶，进右侧第二座矿洞。沿暗之精灵石宝箱右边的缝隙走到祭坛入口。进入后从长石阶下到柱廊围成的圆台，帕特提欧在队时调查神像可学会「交涉行程」。",
    "zones": [
      { "kind": "rock", "poly": [[0, 0], [100, 0], [100, 21], [66, 23], [45, 17], [0, 16]] },
      { "kind": "rock", "poly": [[0, 38], [35, 40], [62, 61], [100, 62], [100, 70], [0, 70]] },
      { "kind": "room", "circle": [80, 43, 17], "label": "圆形祭坛" }
    ],
    "paths": [
      { "kind": "hidden", "pts": [[2, 25], [16, 25], [28, 25]], "label": "矿洞暗道与换景入口", "route": {"from": "轨道桥东端下石阶后的第二座矿洞", "to": "绅商伯的祭坛", "steps": ["进第二座矿洞，找到里面的暗之精灵石宝箱。", "沿箱子右旁的岩壁继续向东，经暗道换景进入祭坛。"], "sources": [{"label": "伊汐清尘 · P9 第二处矿洞、暗道与载入画面 1:57–2:16", "url": "https://www.bilibili.com/video/BV1L54y1c7xA/?p=9&t=117"}]} },
      { "kind": "main", "pts": [[28, 25], [44, 25], [48, 28]], "label": "洞口至长石阶顶", "smooth": false },
      { "kind": "stairs", "pts": [[48, 28], [58, 35], [65, 43]], "label": "沿长石阶下到祭坛圆台", "smooth": false },
      { "kind": "main", "pts": [[65, 43], [76, 43], [83, 43]], "label": "沿圆台走向神像" }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 25], "to": "south_crackridge_wilds", "label": "往南克拉克雷吉荒道", "lp": "t" },
      { "kind": "gate", "at": [16, 25], "label": "矿洞暗道", "lp": "b" },
      { "kind": "landmark", "at": [44, 25], "label": "长石阶上层", "lp": "t" },
      { "kind": "stairs", "at": [58, 35], "label": "往下走的石阶", "lp": "t" },
      { "kind": "landmark", "at": [76, 43], "label": "圆台", "lp": "b" },
      { "kind": "shrine", "at": [83, 43], "label": "绅商伯神像", "lp": "r", "note": "帕特提欧在队时调查神像，可学会 EX 技能「交涉行程」。" }
    ],
    "sources": [
      { "label": "伊汐清尘 · P9 下长阶和习得交涉行程 2:15–2:39", "url": "https://www.bilibili.com/video/BV1L54y1c7xA/?p=9&t=135" },
      { "label": "绅商伯的祭坛与 EX 技能实景", "url": "https://www.gamersky.com/handbook/202302/1570576_6.shtml" }
    ]
  },
  "west_crackridge_wilds": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从克拉克雷吉走过镇外木桥，再沿山坡往下。靠近镇口的两处崖壁岔路分别通恢复全体SP的李子和复活的橄榄。存档点北面的木梯口，右侧岩隙通帽盔，往下则去骸骨锁子甲。西北的商人公会在高处的帐篷旁，西侧取雷之精灵石。营地南边沿木台下梯取 8500 叶币。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [82, 0], [78, 8], [63, 9], [53, 13], [38, 12], [29, 19], [15, 20], [0, 15]] },
      { "kind": "building", "rect": [17, 10, 14, 10], "label": "商人公会" },
      { "kind": "rock", "rect": [64, 39, 11, 14] },
      { "kind": "cliff", "rect": [14, 33, 13, 12] },
      { "kind": "rock", "rect": [45, 49, 11, 14] }
    ],
    "paths": [
      { "kind": "stairs", "pts": [[96, 44], [83, 44], [79, 39], [73, 31], [63, 31], [55, 28]], "label": "克拉克里奇方向的两段坡道", "route": { "from": "克拉克里奇镇口／存档点", "to": "南克拉克里奇荒道出口", "steps": ["从镇口附近存档点辨认上下楼梯", "沿主路向西南；中段可分往北侧荒道或西北公会"], "sources": [{ "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" }, { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" }] } },
      { "kind": "main", "pts": [[55, 28], [39, 28], [39, 16], [39, 3]], "label": "中央岔口北行到西格拉维尔荒道", "route": { "from": "主路岔路 A", "to": "西格拉维尔荒道出口", "steps": ["在主路中段转向北侧道路", "继续到西格拉维尔荒道；梯子宝箱路线在途中分出"], "sources": [{ "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" }, { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" }] } },
      { "kind": "stairs", "pts": [[39, 28], [33, 28], [25, 25], [23, 20], [28, 15]], "label": "向西北上木架去商人公会", "route": { "from": "北去格拉维尔的岔路", "to": "商人公会", "steps": ["由镇口往西到存档点，继续到北路分岔，再走西侧木架和台阶上高处。"], "sources": [{ "label": "手绘地图 · 西克拉克里奇荒道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" }, { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" }, { "label": "Game8 · 商人公会路线", "url": "https://game8.jp/octopathtraveler2/514522" }] } },
      { "kind": "minor", "pts": [[28, 15], [22, 15]], "label": "公会帐篷旁的商人", "route": { "from": "商人公会 B", "to": "帐篷左侧商人", "steps": ["在会长旁寻找左侧帐篷", "白天和夜晚由不同商人站在这里出售商品"], "sources": [{ "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" }, { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" }], "caution": "商人昼夜替换；不能据此把公会本身筛掉" } },
      { "kind": "hidden", "pts": [[79, 39], [72, 39], [70, 43]], "label": "第一段下坡左侧岩壁通路", "route": { "from": "镇口第一段下坡", "to": "醒神李子篮宝箱", "steps": ["朝镇口下第一段坡，就检查左边岩壁；穿过暗道可开箱。"], "sources": [{ "label": "手绘地图 · 西克拉克里奇荒道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" }, { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" }, { "label": "Game8 · 商人公会路线", "url": "https://game8.jp/octopathtraveler2/514522" }], "caution": "这里不是楼梯最下方的小隧道" } },
      { "kind": "hidden", "pts": [[83, 44], [77, 49], [72, 49]], "label": "镇口坡底的左侧小隧道", "route": { "from": "镇口坡道最底部", "to": "还魂橄榄宝箱", "steps": ["下到坡道最底部，在左边找小隧道并穿过去。"], "sources": [{ "label": "手绘地图 · 西克拉克里奇荒道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" }, { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" }, { "label": "Game8 · 商人公会路线", "url": "https://game8.jp/octopathtraveler2/514522" }], "caution": "与楼梯上段的李子篮隐藏路分开寻找" } },
      { "kind": "minor", "pts": [[63, 31], [62, 22], [54, 22], [54, 17], [46, 17]], "label": "从存档点附近向北去梯口", "route": { "from": "北行道路", "to": "北侧梯口 C", "steps": ["从存档点附近向北寻找梯子", "在梯口选择右侧岩壁隐藏路或向下的梯子"], "sources": [{ "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" }, { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" }], "caution": "梯右隐藏路取头巾；下梯是另一件骨铠" } },
      { "kind": "ladder", "pts": [[46, 17], [46, 33], [49, 33], [49, 40]], "label": "下北侧梯子到骨铠宝箱", "route": { "from": "存档点北边的梯口", "to": "骨铠宝箱", "steps": ["到存档点以北找梯子，沿梯下到最底层取箱。"], "sources": [{ "label": "手绘地图 · 西克拉克里奇荒道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" }, { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" }, { "label": "Game8 · 商人公会路线", "url": "https://game8.jp/octopathtraveler2/514522" }], "caution": "与上层道路在图上交叉处不能直接换层" } },
      { "kind": "ladder", "pts": [[25, 25], [20, 32], [20, 42]], "label": "公会南边木台梯通8500叶", "route": { "from": "公会营地南侧木台", "to": "8500叶宝箱", "steps": ["从公会向南找依崖建造的木台，沿梯下去取箱。"], "sources": [{ "label": "手绘地图 · 西克拉克里奇荒道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" }, { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" }, { "label": "Game8 · 商人公会路线", "url": "https://game8.jp/octopathtraveler2/514522" }], "caution": "这是公会南侧梯子，与存档点北侧梯子不同" } },
      { "kind": "minor", "pts": [[22, 15], [11, 18]], "label": "帐篷以左取雷之精灵石", "route": { "from": "商人公会 B", "to": "雷之精灵石M宝箱", "steps": ["到商人公会营地", "检查营地左边的宝箱，取箱后返回会长处"], "sources": [{ "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" }, { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" }] } },
      { "kind": "hidden", "pts": [[46, 17], [54, 18], [54, 13], [62, 13]], "label": "梯口右侧的隐道去头巾", "route": { "from": "存档点北边的梯口", "to": "头巾宝箱", "steps": ["在梯口查右边的岩壁，进入侧面的隐藏通路。"], "caution": "头巾在上层隐藏通道；骨铠需要另从梯口下梯。", "sources": [{ "label": "手绘地图 · 西克拉克里奇荒道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" }, { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" }, { "label": "Game8 · 商人公会路线", "url": "https://game8.jp/octopathtraveler2/514522" }] } },
      { "kind": "main", "pts": [[55, 28], [55, 38], [59, 50], [59, 66]], "label": "中岔沿下坡往南克拉克里奇荒道" }
    ],
    "pois": [
      { "kind": "exit", "at": [96, 44], "to": "crackridge", "label": "东口（往克拉克里奇）", "lp": "l" },
      { "kind": "exit", "at": [39, 3], "to": "west_gravell_wilds", "label": "往西格拉维尔荒道", "lp": "r", "dir": "东北" },
      { "kind": "exit", "at": [59, 66], "to": "south_crackridge_wilds", "label": "往南克拉克里奇荒道", "lp": "r" },
      { "kind": "guild", "at": [28, 15], "label": "商人公会（会长）", "npc": [0], "lp": "r" },
      { "kind": "peddler", "at": [22, 15], "label": "昼/夜商人", "npc": [1, 2], "lp": "b" },
      { "kind": "chest", "at": [70, 43], "tr": [0], "lp": "l", "note": "检查左侧隐藏通道，进去取箱；图上为攻略相对位置。" },
      { "kind": "chest", "at": [72, 49], "tr": [1], "lp": "r", "note": "检查左侧小隧道，穿过后取箱；图上为攻略相对位置。" },
      { "kind": "chest", "at": [62, 13], "tr": [2], "lp": "l", "note": "从北侧梯口右侧岩壁的缝隙穿到亮处，在岩壁旁取帽盔。" },
      { "kind": "chest", "at": [49, 40], "tr": [3], "lp": "l", "note": "沿梯子下到底部，绕到崖壁拱门内的木平台取骸骨锁子甲。" },
      { "kind": "chest", "at": [20, 42], "tr": [4], "lp": "b", "note": "沿平台梯子下行到宝箱；图上为攻略相对位置。" },
      { "kind": "chest", "at": [11, 18], "tr": [5], "label": "雷之精灵石（大）", "lp": "l", "note": "顺着营地前缘走到帐篷左侧的火把旁开箱。" },
      { "kind": "save", "at": [62, 32], "label": "镇口附近存档点", "lp": "t" },
      { "kind": "stairs", "at": [46, 17], "label": "存档点北侧梯口", "lp": "t" }
    ],
    "junctions": [
      { "label": "A", "at": [55, 28], "roads": [0, 1, 11], "note": "北去格拉维尔，南去南克拉克里奇，东去镇口。", "labelAt": [52, 35] },
      { "label": "B", "at": [46, 17], "roads": [6, 7, 10], "note": "下梯取骨铠，检查右壁取头巾。", "labelAt": [44, 12] },
      { "label": "C", "at": [39, 28], "roads": [1, 2], "note": "西侧木架通公会。", "labelAt": [36, 23] }
    ],
    "crossings": [
      { "at": [46, 28], "labelAt": [33, 51], "over": 1, "under": 7, "note": "骸骨锁子甲在下层，需从北面的梯口下去。" }
    ],
    "sources": [
      { "label": "123注销 · P21 西荒道载入、石道、木梯和取箱 6:15–7:00", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=375" },
      { "label": "123注销 · P21 镇外木桥、崖壁岔路与商人公会 7:25–8:25", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=21&t=445" },
      { "label": "777圭的小姐 · P7 商人公会及许可证 5:24–5:51", "url": "https://www.bilibili.com/video/BV1ny4y1f76t/?p=7&t=324" },
      { "label": "Shy夏夏 · 西荒道六处宝箱的实景与简中名", "url": "https://www.gamersky.com/handbook/202302/1570706_28.shtml" },
      { "label": "ArrPeeGeeZ · 六处宝箱与梯子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html" },
      { "label": "Neoseeker · 隐藏入口及下梯交叉核对", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds" },
      { "label": "Game8 · 商人公会路线", "url": "https://game8.jp/octopathtraveler2/514522" }
    ]
  }
});

OT2.addDetail("wildlands", {
  "crackridge": {
    "theme": "town",
    "size": [100, 70],
    "note": "西口先到存档点。存档点东南独立岩台上有复活的橄榄（大），旅店内床边柜上可拾取薄暗之花。由城镇东段主街转向南，分往峡谷入口和东南民宅。去民宅时走贴岩壁的右侧梯子，落到屋前木台。门外的学者挡着入口，使他昏倒后进屋开箱拿《边狱之书》。火之精灵石在同一木台的屋外左侧。",
    "zones": [
      { "kind": "plaza", "rect": [28, 27, 24, 10] },
      { "kind": "building", "rect": [17, 23, 11, 8], "label": "旅店" },
      { "kind": "building", "rect": [43, 4, 11, 9], "label": "酒馆" },
      { "kind": "building", "rect": [49, 22, 9, 5], "label": "武器防具店" },
      { "kind": "building", "rect": [70, 14, 8, 7], "label": "道具店" },
      { "kind": "pit", "poly": [[69, 42], [98, 41], [99, 66], [69, 70]] },
      { "kind": "house", "rect": [85, 53, 8, 10] },
      { "kind": "deck", "rect": [83, 62, 14, 5] },
      { "kind": "house", "rect": [53, 12, 10, 6] }
    ],
    "paths": [
      { "kind": "main", "pts": [[3, 31], [24, 31], [35, 31], [47, 29], [52, 29], [60, 29], [67, 23], [74, 23], [81, 23], [97, 23]], "label": "西口存档点沿城镇主道往废弃道路" },
      { "kind": "minor", "pts": [[24, 31], [22, 27]], "label": "入口附近的旅店" },
      { "kind": "minor", "pts": [[35, 31], [34, 37]], "label": "存档点台阶旁" },
      { "kind": "stairs", "pts": [[47, 29], [47, 20], [47, 14], [47, 7]], "label": "主道西段北向楼梯往酒馆" },
      { "kind": "minor", "pts": [[47, 20], [55, 20], [58, 20], [58, 17]], "label": "石阶旁的房屋入口" },
      { "kind": "minor", "pts": [[52, 29], [52, 25]], "label": "朝北去武器防具店" },
      { "kind": "minor", "pts": [[74, 23], [74, 18]], "label": "东段道具店" },
      { "kind": "ladder", "pts": [[94, 48], [94, 63]], "label": "沿岩壁右侧梯子下到民宅木台", "route": { "from": "镇东南的梯口", "to": "学者民宅外的木台", "steps": ["沿东段主街南下，绕到民宅右侧岩壁的梯口。", "顺梯子下到木台，向左找门前的学者。"], "sources": [{ "label": "水子哥 · 04:42–04:57（木栈道、贴壁梯与门前学者）", "url": "https://www.bilibili.com/video/BV1Bc411v76M/?t=282" }] } },
      { "kind": "minor", "pts": [[94, 63], [89, 63], [89, 60], [89, 56]], "label": "木台经过学者进屋开箱", "route": { "from": "东南民宅门外的木台", "to": "屋内的《来自地狱尽头》宝箱", "steps": ["在木台上绕到屋门前，对守门学者使用能使他昏倒的地图指令。", "进屋后开宝箱，取得《来自地狱尽头》。"], "sources": [{ "label": "水子哥 · 04:52–05:04（守门学者与开箱）", "url": "https://www.bilibili.com/video/BV1Bc411v76M/?t=292" }, { "label": "游民星空 · 简中宝箱与屋外隐藏物", "url": "https://www.gamersky.com/handbook/202302/1570550_105.shtml" }] } },
      { "kind": "ladder", "pts": [[78, 49], [78, 59]], "label": "向下走进地神寝床之路", "route": { "from": "城镇东侧峡谷梯口", "to": "地神寝床之路", "steps": ["从东段主街南下到峡谷边，沿梯子下到通往地神寝床的区域。"], "sources": [{ "label": "手绘地图 · 克拉克里奇", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 克拉克里奇的出口与学者民宅", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_5.html" }] } },
      { "kind": "minor", "pts": [[81, 23], [81, 32], [88, 35], [88, 40], [83, 40], [78, 45], [78, 49]], "label": "东段主路折向南，走到峡谷梯口" },
      { "kind": "minor", "pts": [[88, 40], [92, 43], [94, 48]], "label": "木栈道往东南民宅梯口", "smooth": false },
      { "kind": "stairs", "pts": [[35, 31], [43, 40], [50, 40]], "label": "存档点东南的独立平台", "route": { "from": "存档点东南岔路", "to": "还魂橄榄宝箱", "steps": ["由存档点沿旁边的小路朝东南走，到独立岩台取箱。"], "sources": [{ "label": "手绘地图 · 克拉克里奇", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 克拉克里奇的出口与学者民宅", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_5.html" }] } },
      { "kind": "minor", "pts": [[22, 27], [23, 24], [25, 24]], "label": "进旅店后到里侧床柜", "smooth": false },
      { "kind": "minor", "pts": [[47, 7], [49, 8], [51, 9]], "label": "进酒馆找坐在桌旁的商人", "smooth": false },
      { "kind": "minor", "pts": [[58, 17], [61, 14]], "label": "进门到北侧房屋的内桌", "smooth": false },
      { "kind": "minor", "pts": [[74, 18], [78, 19], [81, 18]], "label": "道具店右侧的石块", "smooth": false },
      { "kind": "minor", "pts": [[89, 63], [85, 64], [83, 63]], "label": "民宅前沿木台走到左侧栏杆", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [3, 31], "to": "west_crackridge_wilds", "label": "西口", "lp": "t" },
      { "kind": "exit", "at": [97, 23], "to": "abandoned_road", "label": "东口（往废弃道路）", "lp": "b" },
      { "kind": "exit", "at": [78, 59], "to": "path_to_bed_of_titan", "label": "往地神寝床之路", "lp": "r" },
      { "kind": "npc", "at": [20, 31], "label": "吉他手", "npc": [0], "lp": "b" },
      { "kind": "inn", "at": [22, 27], "label": "旅店", "lp": "l" },
      { "kind": "npc", "at": [22, 30], "label": "旅店外的女子", "npc": [7], "lp": "t" },
      { "kind": "npc", "at": [34, 37], "label": "年轻男子（夜晚）", "npc": [8], "lp": "l" },
      { "kind": "chest", "at": [50, 40], "tr": [0], "label": "还魂橄榄M（存档点东南平台）", "lp": "b" },
      { "kind": "npc", "at": [40, 29], "label": "老人", "npc": [1], "lp": "t" },
      { "kind": "tavern", "at": [47, 7], "label": "酒馆", "lp": "r" },
      { "kind": "npc", "at": [51, 30], "label": "中段的男子（夜）", "npc": [2], "lp": "t" },
      { "kind": "npc", "at": [59, 29], "label": "中段的女子（夜）", "npc": [3], "lp": "b" },
      { "kind": "weapon", "at": [52, 25], "label": "武器防具店（士兵）", "npc": [4], "lp": "t" },
      { "kind": "hidden", "at": [51, 22], "tr": [3], "label": "钢之弓（武器店外）", "lp": "b", "note": "夜晚探听中段三位老人中右边的女子后出现。" },
      { "kind": "item", "at": [74, 18], "label": "道具店", "lp": "t" },
      { "kind": "npc", "at": [70, 23], "label": "石匠", "npc": [6], "lp": "t" },
      { "kind": "npc", "at": [83, 23], "label": "可疑商人", "npc": [5], "lp": "b" },
      { "kind": "hidden", "at": [61, 14], "tr": [2], "label": "物攻增强果实L", "lp": "t", "note": "探听石匠后进入石阶旁的房屋，在室内桌上找。" },
      { "kind": "save", "at": [32, 31], "label": "存档点", "lp": "t" },
      { "kind": "npc", "at": [34, 29], "label": "学者（存档点旁）", "npc": [11], "lp": "b" },
      { "kind": "hidden", "at": [49, 20], "tr": [4], "label": "银盾", "lp": "b", "note": "探听入口的吉他手后，到存档点东北方的石阶旁，在火把脚下找。" },
      { "kind": "hidden", "at": [25, 24], "tr": [5], "label": "薄暗之花", "lp": "t", "note": "探听存档点旁的学者后，进旅店，到里侧靠墙的床边小柜拾取。" },
      { "kind": "npc", "at": [51, 9], "label": "酒馆内的商人（昼）", "npc": [12], "lp": "r" },
      { "kind": "hidden", "at": [58, 20], "tr": [6], "label": "睡眠粉瓶", "lp": "b", "note": "向存档点东侧树旁的老人探听后，在石阶旁房屋外墙脚拾取。" },
      { "kind": "hidden", "at": [81, 18], "tr": [7], "label": "石块", "lp": "r", "note": "探听较靠右的男孩后，到道具店右边的木箱边拾取。" },
      { "kind": "hidden", "at": [83, 63], "tr": [8], "label": "火之精灵石L", "lp": "l", "note": "探听酒馆内的商人后，从东南梯到民宅外木台，在屋左侧木栏杆旁拾取。" },
      { "kind": "npc", "at": [81, 46], "label": "男孩（昼）", "npc": [13], "lp": "l" },
      { "kind": "npc", "at": [78, 47], "label": "峡谷边的舞者", "npc": [9], "lp": "r" },
      { "kind": "npc", "at": [89, 63], "label": "守门学者", "npc": [10], "lp": "b", "note": "在独立木台的房门外。使他昏倒后进屋。" },
      { "kind": "chest", "at": [89, 56], "tr": [1], "label": "来自地狱尽头（屋内）", "lp": "t", "note": "从右侧岩壁梯下到木台，经过守门学者进入房内。" }
    ],
    "sources": [
      { "label": "手绘地图 · 克拉克里奇", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "游民星空 · 隐藏物与学者民宅截图", "url": "https://www.gamersky.com/handbook/202302/1570550_105.shtml" },
      { "label": "ArrPeeGeeZ · 克拉克里奇的出口与学者民宅", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_5.html" }
    ],
    "junctions": [
      { "label": "A", "at": [81, 23], "roads": [0, 10], "note": "向东去废弃道路，向南进峡谷。", "labelAt": [82, 16] },
      { "label": "B", "at": [88, 40], "roads": [10, 11], "note": "西南梯下通寝床，另一段梯子下通学者家。", "labelAt": [89, 45] }
    ]
  },
  "path_to_bed_of_titan": {
    "theme": "mountain",
    "size": [100, 98],
    "note": "从城镇下入口梯，向右沿木架和短木阶先取石榴。沿主路再下梯，左转沿火把绕到有两个下行梯的平台。左侧长梯下去后沿横向木架走到守护手环箱。右侧高一点的台面有骑士大弓，旁边的梯子通向存档平台。存档点右边还有短木阶通火之辟邪符箱。回到存档平台前侧，下最后一架梯子进入地神的床铺。",
    "zones": [
      { "kind": "cliff", "rect": [24, 13, 38, 29] },
      { "kind": "cliff", "rect": [18, 37, 35, 30] },
      { "kind": "pit", "rect": [27, 67, 32, 22] },
      { "kind": "room", "rect": [33, 90, 23, 8], "label": "地神寝床" }
    ],
    "paths": [
      { "kind": "ladder", "pts": [[41, 4], [41, 14]], "label": "克拉克里奇入口梯" },
      { "kind": "bridge", "pts": [[41, 14], [50, 14], [59, 20]], "label": "沿峭壁木架到第一架长梯" },
      { "kind": "ladder", "pts": [[59, 20], [59, 29], [55, 29], [55, 39]], "label": "东坡木架的下行梯" },
      { "kind": "minor", "pts": [[55, 39], [49, 39], [49, 32], [35, 32], [35, 38], [25, 38], [25, 50], [31, 50], [31, 61], [44, 61]], "label": "下梯后向西沿火把折向双梯" },
      { "kind": "ladder", "pts": [[44, 61], [44, 74]], "label": "右边梯子下到存档平台", "route": { "from": "火把小路尽头的双梯平台", "to": "下层存档点", "steps": ["下第一架梯子后向西沿火把走到双梯。", "左梯下去取守护手镯，再爬回平台；右梯旁有骑士巨弓，从右梯下到存档点。"], "sources": [{ "label": "ArrPeeGeeZ · 下层存档点", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_2.html" }] } },
      { "kind": "ladder", "pts": [[48, 82], [48, 91]], "label": "存档点南面再下梯前往寝床" },
      { "kind": "main", "pts": [[48, 91], [47, 95], [40, 95]], "label": "进入地神寝床区域" },
      { "kind": "minor", "pts": [[59, 20], [65, 20], [72, 24], [78, 24]], "label": "上层东侧活力石榴支路" },
      { "kind": "ladder", "pts": [[31, 61], [31, 85]], "label": "左侧长梯通下层木架", "route": { "from": "火把小路的左侧梯口", "to": "守护手环所在的下层木架", "steps": ["从左侧下长梯，到梯底后向右走横向木架，开守护手环宝箱。", "取完回左梯，向上回到两处梯口所在的平台。"], "sources": [{ "label": "水子哥 · P22 下长梯、沿木架取守护手环 15:06–15:21", "url": "https://www.bilibili.com/video/BV1og4y1Y75K/?t=906" }] }, "smooth": false },
      { "kind": "minor", "pts": [[44, 61], [47, 61], [47, 53]], "label": "右边梯口上方取骑士巨弓", "route": { "from": "右梯上方岔点", "to": "骑士巨弓宝箱", "steps": ["先在右边梯子上方的短路取巨弓，再回到梯口下行。"], "sources": [{ "label": "手绘地图 · 通往地神寝床的道路与地神寝床", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 泰拉篇（梯子与四个宝箱）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_2.html" }, { "label": "Game8 · 地神寝床之路宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }] } },
      { "kind": "stairs", "pts": [[44, 74], [55, 74], [58, 69], [62, 69]], "label": "存档平台右侧上短木阶取火之护符", "route": { "from": "深处存档点", "to": "火之护符宝箱", "steps": ["从右边梯子下到存档平台，往右上靠岩壁的短木阶，到小平台开箱。"], "sources": [{ "label": "水子哥 · P22 右侧梯、存档点与宝箱木阶 14:47–14:55", "url": "https://www.bilibili.com/video/BV1og4y1Y75K/?t=887" }] }, "smooth": false },
      { "kind": "minor", "pts": [[44, 74], [49, 75], [48, 82]], "label": "存档点转向南面的下行梯" },
      { "kind": "bridge", "pts": [[31, 85], [43, 85], [57, 85], [61, 85]], "label": "左梯底沿木架到守护手镯宝箱", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [41, 4], "to": "crackridge", "label": "往克拉克里奇", "lp": "r" },
      { "kind": "chest", "at": [78, 24], "tr": [0], "label": "活力石榴M（下来后一直向东）", "lp": "l" },
      { "kind": "chest_red", "at": [61, 85], "tr": [1], "label": "守护手镯（左梯底）", "lp": "r", "note": "从左边长梯下去，在梯脚沿木架向右开箱。" },
      { "kind": "chest_red", "at": [47, 53], "tr": [2], "label": "骑士巨弓（右梯附近）", "lp": "l", "note": "在下右梯前，在梯口旁的台面上开红金箱。" },
      { "kind": "save", "at": [44, 74], "label": "存档点（右梯下）", "lp": "b" },
      { "kind": "chest", "at": [62, 69], "tr": [3], "label": "火之护符（存档点右侧）", "lp": "b", "note": "从存档点右边上短木阶，到岩壁边的小平台开箱。" },
      { "kind": "danger", "at": [25, 50], "label": "毛蜘蛛出没（弱短剑/斧/杖/冰）", "lp": "r" },
      { "kind": "danger", "at": [49, 75], "label": "吸血蝙蝠、王秃鹫出没", "lp": "r" },
      { "kind": "landmark", "at": [48, 91], "label": "地神寝床入口", "lp": "l" },
      { "kind": "boss", "at": [40, 95], "label": "地神泰拉", "lp": "r" }
    ],
    "sources": [
      { "label": "水子哥 · P22 入口下梯、石榴与火把木架 14:04–14:33", "url": "https://www.bilibili.com/video/BV1og4y1Y75K/?t=844" },
      { "label": "水子哥 · P22 骑士大弓、右梯和存档点 14:35–14:55", "url": "https://www.bilibili.com/video/BV1og4y1Y75K/?t=875" },
      { "label": "水子哥 · P22 左梯开箱和下行换景 15:06–15:42", "url": "https://www.bilibili.com/video/BV1og4y1Y75K/?t=906" },
      { "label": "Shy夏夏 · 地神的床铺外四处宝箱简中名与实景", "url": "https://www.gamersky.com/handbook/202302/1570550_103.shtml" },
      { "label": "ArrPeeGeeZ · 泰拉篇（梯子与四个宝箱）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_2.html" },
      { "label": "Game8 · 地神寝床之路宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }
    ],
    "junctions": [
      { "label": "A", "at": [59, 20], "roads": [1, 2, 7], "note": "东支取石榴，随后由梯子下行。", "labelAt": [58, 15] },
      { "label": "B", "at": [31, 61], "roads": [3, 8], "note": "左边下梯通守护手镯；向东去另一部梯子。", "labelAt": [26, 65] },
      { "label": "C", "at": [44, 74], "roads": [4, 10, 11], "note": "右侧取火之护符；南面下梯往寝床。", "labelAt": [40, 77] }
    ],
    "crossings": [
      { "at": [48, 85], "over": 12, "under": 5, "note": "取守护手环的横向木架与前往地神的床铺的梯子分层。" }
    ]
  },
  "abandoned_road": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "由西口向东，过入口存档点后可上北侧短阶取治愈葡萄。主路往东逐段上行；双拱前可下短阶，从左拱穿入，在右拱里取9200叶。继续往东经过两间小屋，蕾萨所在的空地右侧有下行石阶，走到底切换到落日遗迹。小屋剧情结束后可向西折回，在左屋取瓶装噩梦。",
    "zones": [
      { "kind": "rock", "rect": [21, 49, 28, 13] },
      { "kind": "rock", "rect": [48, 34, 35, 13] },
      { "kind": "house", "rect": [73, 6, 7, 9], "label": "两间小屋" },
      { "kind": "house", "rect": [82, 7, 5, 7] },
      { "kind": "wall", "rect": [65, 25, 8, 8], "label": "两道拱门" }
    ],
    "paths": [
      { "kind": "main", "pts": [[3, 54], [14, 54], [21, 54], [29, 59], [44, 59], [44, 45], [53, 45], [53, 37], [59, 37], [59, 41], [65, 41], [65, 37], [80, 37], [80, 20], [84, 20], [98, 20]], "label": "从克拉克里奇经过拱门和小屋前往落日遗迹", "route": {"from": "克拉克里奇东口", "to": "落日遗迹入口", "steps": ["从克拉克里奇东口进入废弃道路，沿主路向东经过存档点、双拱和两间小屋。", "从蕾萨所在的空地向右，沿下行石阶到底换图。"], "sources": [{"label": "实机 · DY-Sunflower 第41集 12:00–12:14", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=41&t=720"}, {"label": "实机 · DY-Sunflower 第41集 18:24–18:32", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=41&t=1104"}]} },
      { "kind": "stairs", "pts": [[21, 54], [21, 44], [21, 41]], "label": "入口存档点旁向北取治愈葡萄", "route": {"from": "入口存档点以东", "to": "治愈葡萄M宝箱", "steps": ["在存档点稍东处往北上短阶，箱子就在阶顶的崖壁前。"], "sources": [{"label": "实机 · DY-Sunflower 第41集 12:05–12:08，宝箱位置", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=41&t=725"}]} },
      { "kind": "minor", "pts": [[65, 30], [69, 30], [72, 30]], "label": "从左拱进入，取右拱中的9200叶", "route": { "from": "东段拱门旁短阶", "to": "9200叶宝箱", "steps": ["下双拱旁的短阶后，从左侧拱门进去，沿拱门内侧走向右拱，在右边的拱框里开箱。"], "sources": [{"label": "实机 · 幻幻 第62集 15:38–15:43", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=62&t=938"}, { "label": "手绘地图 · 废弃的道路", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 泰米诺斯克拉克里奇篇（废弃道路与落日遗迹）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_17.html" }, { "label": "Game8 · 废弃道路及遗迹宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }] } },
      { "kind": "minor", "pts": [[80, 20], [77, 20], [77, 11]], "label": "落日遗迹入口以西的左侧小屋", "route": { "from": "遗迹入口西侧", "to": "左侧小屋的瓶装噩梦", "steps": ["小屋剧情结束后，从遗迹入口一带向西折回，到两间小屋前进左屋，箱子就在屋内。"], "sources": [{"label": "实机 · 幻幻 第62集 21:08–21:16", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=62&t=1268"}, { "label": "手绘地图 · 废弃的道路", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 泰米诺斯克拉克里奇篇（废弃道路与落日遗迹）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_17.html" }, { "label": "Game8 · 废弃道路及遗迹宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }] } },
      { "kind": "stairs", "pts": [[65, 37], [65, 30]], "label": "东段拱门旁短阶", "route": {"from": "废弃道路东段主路", "to": "双拱前的低处", "steps": ["沿主路上石台，再从双拱旁的短阶下去，到左拱门前接道路3。"], "sources": [{"label": "实机 · 幻幻 第62集 15:31–15:43", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=62&t=931"}]} },
      { "kind": "minor", "pts": [[84, 20], [84, 10]], "label": "靠遗迹的另一间小屋" }
    ],
    "pois": [
      { "kind": "exit", "at": [3, 54], "to": "crackridge", "label": "往克拉克里奇", "lp": "t" },
      { "kind": "exit", "at": [98, 20], "to": "fellsun_ruins", "label": "往落日遗迹", "lp": "t" },
      { "kind": "chest", "at": [21, 41], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [72, 30], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [77, 11], "tr": [2], "lp": "l", "label": "瓶装噩梦", "note": "剧情结束后往西折返回两间小屋，进入左屋。" },
      { "kind": "landmark", "at": [14, 54], "label": "小女孩消失处（剧情）", "lp": "b" },
      { "kind": "npc", "at": [86, 22], "label": "蕾萨（泰米诺斯第3章）", "lp": "b" },
      { "kind": "save", "at": [19, 54], "label": "入口存档点", "lp": "b" }
    ],
    "sources": [
      { "label": "手绘地图 · 废弃的道路", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 泰米诺斯克拉克里奇篇（废弃道路与落日遗迹）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_17.html" },
      { "label": "Game8 · 废弃道路及遗迹宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }
    ]
  },
  "fellsun_ruins": {
    "theme": "ruins",
    "size": [100, 70],
    "note": "从入口存档点向东，沿数段折返石阶下到笔记桌；刚下第一段时可在右侧拱门旁取活力石榴L。从笔记桌西北侧再下阶，沿上层遮住的通道取元素长袍；从桌旁向北走到尽头、右转进窄路可取翡翠之杖。笔记桌东侧经有拱券的石廊通向壁画，最终章可穿过被破坏的壁画处前往圣火台。",
    "zones": [
      { "kind": "room", "rect": [4, 11, 33, 15] },
      { "kind": "rock", "rect": [12, 28, 33, 20] },
      { "kind": "room", "rect": [20, 45, 11, 12] },
      { "kind": "room", "rect": [46, 40, 34, 14], "label": "笔记桌一带" }
    ],
    "paths": [
      { "kind": "main", "pts": [[3, 15], [17, 15], [26, 15]], "label": "遗迹入口到存档点" },
      { "kind": "main", "pts": [[94, 39], [94, 32], [94, 26]], "label": "壁画背后的圣火", "route": {"from": "遗迹深处的壁画位置", "to": "圣火台", "steps": ["最终章开始后，从被破坏的壁画处进入后方的圣火室。", "队伍中带上帕特提欧和奥兹巴尔多，在圣火台前使用闪亮的镜子。"], "sources": [{"label": "实机 · 幻幻 第129集 24:20–29:00", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=129&t=1460"}]} },
      { "kind": "minor", "pts": [[26, 23], [34, 23], [34, 17]], "label": "东侧台阶旁的宝箱", "route": {"from": "入口存档点东侧第一段石阶", "to": "活力石榴L宝箱", "steps": ["下第一段石阶后先往画面右侧走，在拱门右边开箱。"], "sources": [{"label": "实机 · DY-Sunflower 第41集 20:02–20:18", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=41&t=1202"}]} },
      { "kind": "hidden", "pts": [[34, 45], [23, 45], [23, 53]], "label": "下层暗道取元素长袍", "route": { "from": "笔记桌西北侧阶梯底", "to": "元素长袍宝箱", "steps": ["从台阶底向西进入被上层遮住的通道，再往南到红箱前。", "取箱后沿暗道折返，经原阶回到上层。"], "sources": [{"label": "实机 · 幻幻 第62集 27:57–28:03", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=62&t=1677"}, {"label": "实机 · DY-Sunflower 第41集 21:59–22:11", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=41&t=1319"}, { "label": "手绘地图 · 落日遗迹", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 泰米诺斯克拉克里奇篇（废弃道路与落日遗迹）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_17.html" }, { "label": "Game8 · 废弃道路及遗迹宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }] } },
      { "kind": "stairs", "pts": [[35, 39], [34, 45]], "label": "从笔记桌西北的台阶转入下层", "route": { "from": "笔记桌西北岔口", "to": "下层暗道入口", "steps": ["从笔记桌西北侧转下石阶，走到阶底，再向西接道路4的下层暗道。"], "sources": [{"label": "实机 · 幻幻 第62集 27:57–28:03", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=62&t=1677"}, { "label": "手绘地图 · 落日遗迹", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 泰米诺斯克拉克里奇篇（废弃道路与落日遗迹）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_17.html" }, { "label": "Game8 · 废弃道路及遗迹宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }] } },
      { "kind": "minor", "pts": [[69, 42], [73, 42], [73, 34], [79, 34]], "label": "笔记桌北侧尽头向右取翡翠之杖", "route": {"from": "笔记桌北侧岔口", "to": "翡翠之杖宝箱", "steps": ["沿北侧路走到尽头，再向右拐进窄路取箱。"], "sources": [{"label": "实机 · DY-Sunflower 第41集 23:04–23:11", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=41&t=1384"}]} },
      { "kind": "stairs", "pts": [[26, 15], [26, 23], [16, 23], [16, 30], [21, 34], [21, 39], [35, 39], [39, 39], [39, 49], [48, 51]], "label": "入口东侧下行台阶", "route": {"from": "遗迹入口存档点", "to": "笔记桌", "steps": ["从存档点向东，走下第一段石阶，再沿数段折返的石阶下到放笔记桌的空地。"], "sources": [{"label": "实机 · 幻幻 第62集 23:28–23:46", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=62&t=1408"}]} },
      { "kind": "main", "pts": [[48, 51], [69, 51], [69, 42], [78, 42], [94, 42], [94, 39]], "label": "从笔记桌向东到壁画", "route": {"from": "笔记桌", "to": "遗迹壁画", "steps": ["从笔记桌向东沿拱券石廊前行，再转到壁画前。"], "sources": [{"label": "实机 · DY-Sunflower 第41集 26:22–26:31", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=41&t=1582"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [3, 15], "to": "abandoned_road", "label": "往废弃道路", "lp": "t" },
      { "kind": "save", "at": [26, 15], "label": "存档点", "lp": "t" },
      { "kind": "chest", "at": [34, 17], "tr": [0], "label": "活力石榴L（东下台阶旁）", "lp": "t" },
      { "kind": "chest_red", "at": [23, 53], "tr": [1], "label": "元素长袍（下层西南）", "lp": "l" },
      { "kind": "chest", "at": [79, 34], "tr": [2], "label": "翡翠之杖（东北窄路）", "lp": "r" },
      { "kind": "danger", "at": [77, 42], "label": "古代遗物（光兽）、吸血蝙蝠出没", "lp": "b" },
      { "kind": "danger", "at": [17, 15], "label": "傀儡骷髅等", "lp": "b" },
      { "kind": "landmark", "at": [94, 39], "label": "壁画", "lp": "l" },
      { "kind": "shrine", "at": [94, 26], "label": "圣火（最终章后）", "lp": "l" },
      { "kind": "landmark", "at": [48, 51], "label": "笔记桌（剧情）" }
    ],
    "sources": [
      { "label": "手绘地图 · 落日遗迹", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 泰米诺斯克拉克里奇篇（废弃道路与落日遗迹）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_17.html" },
      { "label": "Game8 · 废弃道路及遗迹宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }
    ],
    "junctions": [
      { "label": "A", "at": [26, 23], "roads": [2, 6], "note": "向东到石榴宝箱，转下阶梯去空地。", "labelAt": [23, 30] },
      { "label": "B", "at": [35, 39], "roads": [4, 6], "note": "下阶后进入暗道取元素长袍。", "labelAt": [40, 34] },
      { "label": "C", "at": [69, 42], "roads": [5, 7], "note": "窄路北边取翡翠之杖，东去壁画。", "labelAt": [65, 42] }
    ]
  }
});

OT2.addDetail("wildlands", {
  "west_gravell_wilds": {
    "theme": "mountain",
    "size": [100, 76],
    "note": "从格拉维尔西口下阶，连续向西过两座吊桥，桥间经过一段宽石阶。第二座桥西端下阶，向东过南侧小桥，绕过岩壁后折回西侧，在桥下连下两段梯进入白色幽谷。近村第一座桥东端另有下阶和梯子，梯底向西可取23500叶。南口其余宝箱可沿图中各取箱支路前往。",
    "zones": [
      { "kind": "pit", "poly": [[61, 19], [73, 19], [74, 28], [58, 31], [56, 25]] },
      { "kind": "pit", "rect": [25, 21, 12, 8] },
      { "kind": "pit", "rect": [31, 32, 10, 12] },
      { "kind": "cliff", "rect": [15, 24, 10, 7] },
      { "kind": "rock", "rect": [65, 66, 29, 10] }
    ],
    "paths": [
      { "kind": "main", "pts": [[97, 13], [83, 13], [83, 20], [78, 20], [78, 23]], "label": "格拉维尔西口与桥头" },
      { "kind": "bridge", "pts": [[78, 23], [65, 23], [58, 27], [53, 27]], "label": "近村第一座吊桥", "route": { "from": "格拉维尔西口", "to": "第一座吊桥西端", "steps": ["从格拉维尔西口进入荒道，沿短主路向西下阶", "通过第一座吊桥到西端，再沿宽石阶下到下一座吊桥"], "sources": [{ "label": "实况 · 失踪的女儿 0:22–1:04", "url": "https://www.bilibili.com/video/BV1sY411B7Wd/?t=22" }] } },
      { "kind": "stairs", "pts": [[53, 27], [53, 22], [42, 22], [39, 25]], "label": "第一座桥西端沿宽石阶去第二座桥" },
      { "kind": "minor", "pts": [[83, 13], [81, 12], [80, 10]], "label": "村口外影之少年" },
      { "kind": "stairs", "pts": [[23, 25], [23, 35], [36, 35]], "label": "第二座桥西端下阶到南侧小桥" },
      { "kind": "bridge", "pts": [[36, 35], [49, 35], [54, 35]], "label": "南侧小桥向东折返", "route": { "from": "第二座吊桥西端", "to": "南侧小桥东端平台", "steps": ["从第二座吊桥西端下宽石阶。", "在阶下转向东，走过南侧小桥。", "到东端平台后沿道路绕过岩壁，再向西回到桥下的梯口。"], "sources": [{ "label": "实况 · 失踪的女儿 1:00–1:19", "url": "https://www.bilibili.com/video/BV1sY411B7Wd/?t=60" }] } },
      { "kind": "minor", "pts": [[54, 35], [55, 38], [53, 40], [49, 40]], "label": "小桥东端绕过岩壁折向桥下梯口" },
      { "kind": "ladder", "pts": [[49, 40], [49, 47]], "label": "下第一段梯到桥下木台", "route": { "from": "南侧小桥东端下方", "to": "白色幽谷入口", "steps": ["过南侧小桥后，沿东端平台绕过岩壁，再往左到桥下的梯口。", "下第一段梯，走过木台的短阶，再下第二段长梯进入白色幽谷。"], "sources": [{ "label": "实况 · 碎星剑与白色幽谷入口 5:38–5:51", "url": "https://www.bilibili.com/video/BV1uM4y1f7iN/?t=338" }] } },
      { "kind": "minor", "pts": [[61, 46], [59, 49], [55, 49]], "label": "小桥东侧宽阶下方的雷之精灵石", "route": { "from": "南侧小桥东端", "to": "雷之精灵石L", "steps": ["从南侧小桥东端沿宽石阶向南下行。", "到阶脚往左，在临崖的树下开箱。"], "sources": [{ "label": "游民星空 · 宽阶下雷之精灵石实机位置", "url": "https://img1.gamersky.com/image2023/03/20230330_xdj_187_3/11266.jpg" }] } },
      { "kind": "minor", "pts": [[23, 25], [16, 25], [13, 29], [10, 29], [10, 33]], "label": "第二座桥西端往左绕到树后", "route": { "from": "第二座吊桥西端", "to": "宁静药草", "steps": ["从南侧小桥西端登宽阶，到第二座吊桥西端。", "向左绕过桥头的树，到岩壁小径尽头开箱。"], "sources": [{ "label": "游民星空 · 桥头向左的宝箱支路", "url": "https://img1.gamersky.com/image2023/03/20230330_xdj_187_3/11303.jpg" }, { "label": "Neoseeker · 西格拉维尔荒道宝箱实走", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Gravell_Wilds" }] } },
      { "kind": "hidden", "pts": [[39, 25], [39, 17], [47, 13], [53, 13], [53, 6]], "label": "第二座桥东端穿岩洞上梯取碎星剑", "route": { "from": "第二座吊桥东端", "to": "碎星剑", "steps": ["向北穿过拱形岩洞。", "沿洞后的梯子上到岩台开箱，再原路折回。"], "sources": [{ "label": "实况 · 从小桥到碎星剑 4:33–4:54", "url": "https://www.bilibili.com/video/BV1uM4y1f7iN/?t=273" }] } },
      { "kind": "ladder", "pts": [[86, 29], [86, 36]], "label": "近村桥东端下梯取23500叶", "route": { "from": "近村吊桥东端", "to": "23500叶", "steps": ["从桥东平台沿南侧石阶下到木架平台。", "沿平台边缘的梯子下去，再往西走到下层树旁开箱。"], "sources": [{ "label": "实况 · 西格拉维尔荒道 0:29–0:44", "url": "https://www.bilibili.com/video/BV1sY411B7Wd/?t=29" }, { "label": "游民星空 · 23500叶宝箱与梯子实机位置", "url": "https://img1.gamersky.com/image2023/03/20230330_xdj_187_3/11373.jpg" }] } },
      { "kind": "ladder", "pts": [[37, 60], [21, 60], [21, 47], [31, 47], [31, 53], [35, 53]], "label": "存档点向左绕到下梯取石榴", "route": { "from": "南口存档点", "to": "活力石榴L", "steps": ["从南口的存档点向左，沿支路绕到梯口。", "下梯后开箱，再折回存档点。"], "sources": [{ "label": "Neoseeker · 西格拉维尔荒道宝箱实走", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Gravell_Wilds" }] } },
      { "kind": "main", "pts": [[37, 73], [37, 60], [45, 63], [53, 63], [53, 55], [61, 46]], "label": "南口存档点到谷口方向的宽阶阶脚" },
      { "kind": "ladder", "pts": [[45, 63], [45, 68], [57, 68], [68, 63], [68, 52], [77, 52], [77, 42], [77, 39], [70, 39], [70, 46], [61, 46]], "label": "存档点右侧下路经梯子回到主路" },
      { "kind": "minor", "pts": [[77, 42], [84, 42], [84, 58], [75, 58], [75, 54]], "label": "上梯后右坡尽头的粉瓶", "route": { "from": "南口存档点", "to": "致盲粉瓶", "steps": ["向右到岔路，沿下方道路走至梯口并上梯。", "到上层后走右坡下去，在回转支路的末端开箱。"], "sources": [{ "label": "Neoseeker · 西格拉维尔荒道宝箱实走", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Gravell_Wilds" }] } },
      { "kind": "minor", "pts": [[83, 20], [80, 24]], "label": "狩猎委托商人所在的悬崖" },
      { "kind": "bridge", "pts": [[39, 25], [23, 25]], "label": "西行过第二座吊桥" },
      { "kind": "stairs", "pts": [[49, 47], [46, 47], [45, 49], [45, 51]], "label": "第一段梯底沿木台短阶下到长梯" },
      { "kind": "ladder", "pts": [[45, 51], [45, 58]], "label": "第二段长梯下到白色幽谷入口" },
      { "kind": "stairs", "pts": [[83, 20], [86, 20], [86, 29]], "label": "近村桥头南侧石阶" },
      { "kind": "minor", "pts": [[86, 36], [72, 36]], "label": "梯底沿木架往西到宝箱" },
      { "kind": "stairs", "pts": [[61, 46], [62, 44], [62, 41], [58, 37], [54, 35]], "label": "南口主路沿宽阶到小桥东端" }
    ],
    "pois": [
      { "kind": "exit", "at": [97, 13], "to": "gravell", "label": "往格拉维尔", "lp": "b" },
      { "kind": "exit", "at": [45, 58], "to": "ivory_ravine", "label": "往白色幽谷", "lp": "t" },
      { "kind": "exit", "at": [37, 73], "to": "west_crackridge_wilds", "label": "往西克拉克里奇荒道", "lp": "t" },
      { "kind": "npc", "at": [80, 24], "label": "桥边商人（狩猎委托）", "npc": [0], "lp": "b" },
      { "kind": "boss", "at": [81, 12], "label": "影之少年（隐藏）", "lp": "l", "note": "夜晚在格拉维尔村口外等到黎明，对出现的少年用泰米诺斯「胁迫」触发。" },
      { "kind": "hidden", "at": [80, 10], "tr": [6], "label": "日影之杖", "lp": "t", "note": "击败影之少年后出现。" },
      { "kind": "chest", "at": [53, 6], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [72, 36], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [35, 53], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [55, 49], "tr": [3], "lp": "l" },
      { "kind": "chest", "at": [10, 33], "tr": [4], "lp": "b" },
      { "kind": "chest", "at": [75, 54], "tr": [5], "lp": "l" },
      { "kind": "save", "at": [37, 60], "label": "南口存档点", "lp": "r" }
    ],
    "junctions": [
      { "label": "A", "at": [37, 60], "roads": [12, 13], "note": "左面走回环下梯取石榴，向右去谷口和剩下的宝箱。", "labelAt": [31, 58] },
      { "label": "B", "at": [54, 35], "roads": [5, 6, 22], "note": "向西过小桥，绕岩壁去谷口，向南下阶通南口。", "labelAt": [55, 30] },
      { "label": "C", "at": [39, 25], "roads": [2, 10, 17], "note": "北侧穿岩洞上梯取碎星剑。", "labelAt": [34, 19] }
    ],
    "sources": [
      { "label": "实况 · 从格拉维尔到白色幽谷 0:22–1:21", "url": "https://www.bilibili.com/video/BV1sY411B7Wd/?t=22" },
      { "label": "游民星空 · 西格拉维尔荒道六个宝箱", "url": "https://www.gamersky.com/handbook/202302/1570706_35.shtml" },
      { "label": "手绘地图 · 西格拉维尔荒道", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "Game8 · 宝箱清单", "url": "https://game8.jp/octopathtraveler2/515218" },
      { "label": "Neoseeker · 西格拉维尔荒道宝箱实走", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Gravell_Wilds" },
      { "label": "ArrPeeGeeZ · 白色幽谷入口", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html" }
    ]
  },
  "ivory_ravine": {
    "theme": "cave",
    "size": [100, 80],
    "note": "入口先下梯，西侧下阶、下梯可取失落部族之斧。回入口岔口向东过第一座吊桥，沿石阶下到第二座桥前；东侧双梯通混乱粉瓶。回桥前平台，向西过第二座桥，绕下短阶后再向西过第三座桥。桥西向北上阶取暮霭，南侧经存档点下到谷底。谷底向西取巨人之棍，向东到码头乘舟，驶向少女所在的小岛时触发深渊之物战。",
    "zones": [
      { "kind": "pit", "rect": [38, 13, 20, 9] },
      { "kind": "pit", "rect": [54, 41, 20, 9] },
      { "kind": "pit", "rect": [31, 52, 10, 7] },
      { "kind": "water", "poly": [[46, 57], [58, 56], [60, 62], [58, 65], [54, 65], [56, 72], [56, 80], [43, 80], [43, 74], [47, 71], [46, 65], [47, 61]], "label": "谷底水域" },
      { "kind": "rock", "poly": [[54, 57], [60, 55], [61, 60], [57, 62], [54, 62]], "label": "小岛" }
    ],
    "paths": [
      { "kind": "ladder", "pts": [[35, 2], [35, 13], [35, 18]], "label": "入口长梯" },
      { "kind": "stairs", "pts": [[35, 18], [25, 18], [22, 22], [22, 31]], "label": "入口西侧下木阶到取斧梯口" },
      { "kind": "ladder", "pts": [[22, 31], [22, 40]], "label": "取斧的竖梯" },
      { "kind": "bridge", "pts": [[35, 18], [58, 18], [62, 18]], "label": "第一座吊桥向东", "route": { "from": "白色幽谷入口", "to": "第二座吊桥前岔口", "steps": ["从入口梯子向南到第一处分岔", "走右侧第一座吊桥向东；左侧下行支路通往失落部族之斧", "过桥后到第二座吊桥与下行梯子所在的岔口"], "sources": [{ "label": "ArrPeeGeeZ · 白色幽谷主路", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html" }] } },
      { "kind": "stairs", "pts": [[62, 18], [62, 28], [71, 34], [76, 34], [76, 46]], "label": "第一座吊桥东端连续下阶到第二座桥" },
      { "kind": "ladder", "pts": [[76, 46], [84, 46], [84, 54], [84, 57], [84, 63]], "label": "第二座桥前右边梯子" },
      { "kind": "bridge", "pts": [[76, 46], [56, 46], [52, 46]], "label": "第二座吊桥向西", "route": { "from": "第二座吊桥东端岔口", "to": "第二座吊桥西端", "steps": ["东侧的两段梯可先下去取混乱粉瓶，随后折返桥前平台。", "通过第二座吊桥到西端，顺短阶绕向第三座吊桥。"], "sources": [{ "label": "实况 · 混乱粉瓶与两座吊桥 6:38–6:58", "url": "https://www.bilibili.com/video/BV1uM4y1f7iN/?t=398" }] } },
      { "kind": "stairs", "pts": [[27, 56], [19, 56], [19, 48], [16, 43]], "label": "第三座桥西端向北上阶取暮霭" },
      { "kind": "stairs", "pts": [[52, 46], [47, 50], [43, 53], [43, 56]], "label": "第二座桥西端绕下短阶到第三座桥" },
      { "kind": "stairs", "pts": [[27, 56], [23, 59], [23, 63], [20, 66]], "label": "第三座桥西侧平台向南下阶到存档点" },
      { "kind": "stairs", "pts": [[20, 66], [28, 66], [32, 69], [36, 69], [36, 76]], "label": "存档点右侧下到谷底", "route": { "from": "暮霭所在平台以南的存档点", "to": "谷底水域南岸", "steps": ["过第三座吊桥，从桥西平台向南下到存档点。", "沿存档点右侧斜阶和末段木阶下到谷底。", "落地后向西可取巨人之棍，向东到码头乘舟。"], "sources": [{ "label": "实况 · 第三座吊桥到谷底登船 1:55–2:14", "url": "https://www.bilibili.com/video/BV1sY411B7Wd/?t=115" }] } },
      { "kind": "minor", "pts": [[36, 76], [21, 76], [21, 72]], "label": "谷底西侧巨人之棍", "route": { "from": "谷底末段木阶的阶脚", "to": "巨人之棍宝箱", "steps": ["下到谷底后转西，沿岩壁走到码头左侧的宝箱。"], "sources": [{ "label": "Altema · 巨人之棍宝箱实景", "url": "https://img.altema.jp/octopathtraveler2/kakudaiyou/kyojinnokonbou.jpg" }] } },
      { "kind": "minor", "pts": [[36, 76], [45, 76]], "label": "谷底东侧码头" },
      { "kind": "boat", "pts": [[45, 76], [50, 76], [50, 68], [50, 62], [54, 62]], "label": "乘小舟向北过水", "route": { "from": "谷底东侧码头", "to": "少女所在小岛", "steps": ["从谷底码头乘独木舟向北，去水中的小岛。", "途中触发深渊之物战。击败后划到岛边，靠岸步行去找迷路的少女。"], "caution": "Boss 会依次施放灾厄；第六灾厄后需迅速击破或击倒，避免大灾厄造成团灭。", "sources": [{ "label": "手绘地图 · 白色幽谷", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 白色幽谷", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html" }] } },
      { "kind": "minor", "pts": [[22, 40], [30, 40], [30, 33], [41, 33]], "label": "梯下折向东取斧" },
      { "kind": "minor", "pts": [[84, 63], [91, 63]], "label": "梯底向东取混乱粉瓶" },
      { "kind": "minor", "pts": [[54, 62], [57, 62], [57, 58]], "label": "小岛靠岸后步行至迷路的少女" },
      { "kind": "bridge", "pts": [[43, 56], [31, 56], [27, 56]], "label": "第三座吊桥向西到暮霭平台", "route": { "from": "第二座桥西边短阶下方", "to": "暮霭所在平台", "steps": ["绕下短阶后向西过第三座吊桥。", "过桥后往北上阶到暮霭宝箱，往南下阶到存档点。"], "sources": [{ "label": "实况 · 第三座吊桥与暮霭宝箱 6:54–7:05", "url": "https://www.bilibili.com/video/BV1uM4y1f7iN/?t=414" }] } }
    ],
    "pois": [
      { "kind": "exit", "at": [35, 2], "to": "west_gravell_wilds", "label": "往西格拉维尔荒道", "lp": "r" },
      { "kind": "chest", "at": [41, 33], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [91, 63], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [16, 43], "tr": [2], "lp": "l" },
      { "kind": "save", "at": [20, 66], "label": "存档点", "lp": "l" },
      { "kind": "danger", "at": [62, 18], "label": "古代遗物·黑兵、大鼹鼠、古之大鸟人出没", "lp": "t" },
      { "kind": "chest_red", "at": [21, 72], "tr": [3], "lp": "t" },
      { "kind": "ship", "at": [45, 76], "label": "小舟", "lp": "b" },
      { "kind": "boss", "at": [50, 68], "label": "深渊之物", "lp": "r" },
      { "kind": "npc", "at": [57, 58], "label": "迷路的少女（小岛）", "npc": [0], "lp": "r" },
      { "kind": "ship", "at": [54, 62], "label": "小岛靠岸处", "lp": "r" }
    ],
    "junctions": [
      { "label": "A", "at": [35, 18], "roads": [0, 1, 3], "note": "西下取斧，东过第一座桥。", "labelAt": [38, 12] },
      { "label": "B", "at": [76, 46], "roads": [4, 5, 6], "note": "东侧下梯取粉瓶，西侧过第二座桥。", "labelAt": [74, 51] },
      { "label": "C", "at": [36, 76], "roads": [10, 11, 12], "note": "谷底向西取棍，向东到码头。", "labelAt": [32, 73] },
      { "label": "D", "at": [27, 56], "roads": [7, 9, 17], "note": "第三座桥西端向北上阶取暮霭，向南下阶到存档点。", "labelAt": [25, 51] }
    ],
    "sources": [
      { "label": "实况 · 白色幽谷的三座桥与取箱支路 5:52–7:05", "url": "https://www.bilibili.com/video/BV1uM4y1f7iN/?t=352" },
      { "label": "实况 · 谷底乘舟与小岛上岸 1:54–2:18、4:06–4:20", "url": "https://www.bilibili.com/video/BV1sY411B7Wd/?t=114" },
      { "label": "手绘地图 · 白色幽谷", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 白色幽谷", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html" }
    ]
  },
  "gravell": {
    "theme": "village",
    "size": [100, 70],
    "note": "由西口进村，沿村道走到存档点。波尔塔的铁匠铺靠近入口，讨债人挡在门外。村道向东经过几个商铺，最东通达斯克鲁因灵殿之路。武具店以东的梯子通上层，旅店以北最高处住屋的右边有石英盾。",
    "zones": [
      { "kind": "plaza", "rect": [15, 38, 29, 10] },
      { "kind": "house", "rect": [26, 31, 10, 7], "label": "铁匠铺" },
      { "kind": "building", "rect": [38, 35, 10, 6], "label": "道具店" },
      { "kind": "building", "rect": [54, 30, 11, 7], "label": "武具店" },
      { "kind": "building", "rect": [71, 20, 9, 7], "label": "旅店" },
      { "kind": "house", "rect": [74, 13, 9, 7] },
      { "kind": "building", "rect": [44, 48, 9, 8], "label": "酒馆" },
      { "kind": "cliff", "rect": [29, 15, 57, 14], "label": "上层平台" }
    ],
    "paths": [
      { "kind": "main", "pts": [[3, 42], [19, 42], [26, 42], [30, 42], [44, 42], [58, 42], [69, 42], [78, 42], [98, 42]], "label": "西口沿村道走到最东出口", "route": {"from": "格拉维尔西口", "to": "通往达斯克鲁因灵殿之路", "steps": ["从西口沿低处的村道向东，经过存档点和商铺。", "沿村道继续向东，经过东端屋群和崖边石柱，出村换图到荒道。"], "sources": [{"label": "实机录像 · 格拉维尔东段村道与荒道出口（8:24–8:28）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=504"}]} },
      { "kind": "minor", "pts": [[30, 42], [30, 36]], "label": "入口附近的波尔塔铁匠铺", "route": { "from": "村口存档点一带", "to": "波尔塔的铁匠铺", "steps": ["打倒挡住房门的讨债人，进屋把一把生锈的武器交给波尔塔，解锁武器大师。"], "sources": [{ "label": "手绘地图 · 格拉维尔", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 格拉维尔", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_16.html" }] } },
      { "kind": "minor", "pts": [[30, 42], [30, 54], [41, 54], [41, 49]], "label": "波尔塔家南面的住家小路" },
      { "kind": "minor", "pts": [[58, 42], [58, 36]], "label": "村道往武具店" },
      { "kind": "minor", "pts": [[58, 36], [65, 36]], "label": "武具店外的道旁隐藏物" },
      { "kind": "minor", "pts": [[44, 42], [44, 39]], "label": "村道旁的道具店" },
      { "kind": "minor", "pts": [[48, 23], [63, 23], [69, 17], [75, 17], [75, 23]], "label": "村子上层通旅店一带" },
      { "kind": "ladder", "pts": [[69, 42], [69, 17]], "label": "武具店以东上梯到高处民房", "route": { "from": "武具店以东的村道", "to": "最高处房屋外", "steps": ["沿武具店东面的梯子上行，在青年附近继续朝最高处民宅走。"], "sources": [{ "label": "手绘地图 · 格拉维尔", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 格拉维尔", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_16.html" }] } },
      { "kind": "minor", "pts": [[75, 17], [82, 17], [82, 7]], "label": "最高处房屋右侧取石英盾", "route": { "from": "上层最高处房屋", "to": "石英盾宝箱", "steps": ["到旅店以北的最高处房屋，在房屋右手侧取石英盾。"], "sources": [{ "label": "手绘地图 · 格拉维尔", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 格拉维尔", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_16.html" }] } },
      { "kind": "stairs", "pts": [[40, 42], [40, 52], [47, 52]], "label": "向南下阶到酒馆" },
      { "kind": "minor", "pts": [[78, 42], [78, 34]], "label": "东段村道北侧短路" },
      { "kind": "stairs", "pts": [[26, 42], [26, 34], [15, 30], [15, 25], [32, 25], [32, 20], [48, 23]], "label": "从存档点附近沿弯坡登上村子上层" }
    ],
    "pois": [
      { "kind": "exit", "at": [3, 42], "to": "west_gravell_wilds", "label": "西口", "lp": "t" },
      { "kind": "exit", "at": [98, 42], "to": "path_to_duskruin", "label": "东口", "lp": "t" },
      { "kind": "npc", "at": [12, 42], "label": "入口老人/夜晚士兵", "npc": [2, 3], "lp": "b" },
      { "kind": "save", "at": [23, 42], "label": "存档点", "lp": "t" },
      { "kind": "guild", "at": [30, 36], "label": "波尔塔家（武器大师）", "npc": [0], "lp": "l" },
      { "kind": "npc", "at": [30, 39], "label": "讨债人（需打昏）", "npc": [1], "lp": "r" },
      { "kind": "npc", "at": [30, 50], "label": "担忧的母亲（失踪的少女）", "lp": "b" },
      { "kind": "weapon", "at": [58, 36], "label": "武器防具店", "npc": [4], "lp": "l" },
      { "kind": "hidden", "at": [65, 36], "tr": [1], "label": "活力荔枝L（武器店旁）", "lp": "r", "note": "探听入口处穿蓝衣的人后出现。" },
      { "kind": "item", "at": [44, 39], "label": "道具店", "lp": "l" },
      { "kind": "npc", "at": [45, 42], "label": "商店外的男子", "npc": [5], "lp": "r" },
      { "kind": "inn", "at": [75, 23], "label": "旅店", "lp": "l" },
      { "kind": "npc", "at": [73, 42], "label": "阿尔皮欧涅", "npc": [6], "lp": "b" },
      { "kind": "npc", "at": [71, 17], "label": "志向远大的青年", "lp": "l" },
      { "kind": "chest", "at": [82, 7], "tr": [0], "label": "石英盾（青年身后）", "lp": "r" },
      { "kind": "tavern", "at": [47, 52], "label": "酒馆", "lp": "l" },
      { "kind": "hidden", "at": [47, 54], "tr": [2], "label": "魔力果实M（酒馆内）", "lp": "r", "note": "探听右侧最右边的小孩后出现。" },
      { "kind": "npc", "at": [78, 34], "label": "抱玩偶的少年", "npc": [7], "lp": "l" },
      { "kind": "npc", "at": [41, 49], "label": "两名村民（夜晚，伸手摘星）", "lp": "r", "note": "支线要求夜晚打昏旅店南侧这两名村民。" }
    ],
    "junctions": [
      { "label": "A", "at": [30, 42], "roads": [0, 1, 2], "note": "往北是铁匠铺，南侧是村民支路。", "labelAt": [34, 47] },
      { "label": "B", "at": [69, 42], "roads": [0, 7], "note": "上梯去上方房屋和石英盾，向东去灵殿外侧道路。", "labelAt": [68, 47] }
    ],
    "sources": [
      { "label": "手绘地图 · 格拉维尔", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 格拉维尔", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_16.html" }
    ]
  },
  "path_to_duskruin": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从格拉维尔向东经过存档点，存档点以东先走北侧阶梯取治愈葡萄串。主路向东后下到圆形岔口。沿岔口北边穿过岩缝，在岔道尽头向右进入暗道取得古代外套。折回圆岔口，从右侧阶梯向北上行；上层向东，在入口前的南侧路取活力石榴，再进灵殿。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [100, 0], [100, 5], [61, 8], [49, 21], [25, 25], [0, 22]] },
      { "kind": "rock", "poly": [[0, 58], [25, 54], [37, 61], [54, 64], [59, 70], [0, 70]] },
      { "kind": "plaza", "circle": [46, 58, 4], "label": "圆形岔口" },
      { "kind": "rock", "rect": [41, 28, 16, 20] }
    ],
    "paths": [
      { "kind": "main", "pts": [[3, 51], [17, 51], [26, 51], [34, 51], [40, 58], [46, 58], [51, 58]], "label": "格拉维尔东行至低处圆岔口", "route": {"from": "格拉维尔东口", "to": "低处圆形岔口", "steps": ["进荒道后沿崖边向东，在坡前经过存档点。", "继续向东，下宽石阶到圆形岔口。第5章的第一名失神工人在岩缝前。"], "sources": [{"label": "实机录像 · 存档点至低处圆岔口（11:36–11:48）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=696"}]} },
      { "kind": "hidden", "pts": [[46, 58], [46, 52], [46, 24], [63, 24], [75, 24]], "label": "圆岔口北侧岩缝及尽头右拐的暗道", "route": { "from": "圆形岔口", "to": "古代外套宝箱", "steps": ["观察岔口北面的狭窄岩缝，穿过去。", "走到尽头向右拐进暗道。取箱后沿原路回圆岔口。"], "sources": [{"label": "实机录像 · 穿岩缝到阶梯下方的外套箱台（14:22–14:59）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=862"}, { "label": "手绘地图 · 通往达斯克鲁因灵殿的道路", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 奥斯瓦尔德第5章（宝箱岔路与楼层）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_10.html" }, { "label": "Game8 · 达斯克鲁因灵殿物品清单", "url": "https://game8.jp/octopathtraveler2/517148" }] } },
      { "kind": "minor", "pts": [[84, 12], [89, 19], [94, 19]], "label": "灵殿前南侧支路取活力石榴", "route": { "from": "灵殿入口前", "to": "活力石榴宝箱", "steps": ["沿入口前的短岔向南折下，沿支路抵达宝箱。"], "sources": [{ "label": "手绘地图 · 通往达斯克鲁因灵殿的道路", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 奥斯瓦尔德第5章（宝箱岔路与楼层）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_10.html" }, { "label": "Game8 · 达斯克鲁因灵殿物品清单", "url": "https://game8.jp/octopathtraveler2/517148" }] } },
      { "kind": "stairs", "pts": [[51, 58], [56, 45], [59, 45], [63, 24], [66, 12]], "label": "圆岔口右侧的上行阶梯", "route": { "from": "圆形岔口右侧", "to": "灵殿前的上层道路", "steps": ["从圆岔口右侧上阶。第5章需要在夜间向受影响的村民和信徒强夺黑水晶。"], "sources": [{"label": "实机录像 · 圆岔口右边的上行阶梯（14:59、17:13）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=899"}, { "label": "手绘地图 · 通往达斯克鲁因灵殿的道路", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 奥斯瓦尔德第5章（宝箱岔路与楼层）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_10.html" }, { "label": "Game8 · 达斯克鲁因灵殿物品清单", "url": "https://game8.jp/octopathtraveler2/517148" }] } },
      { "kind": "stairs", "pts": [[26, 51], [26, 35], [37, 35]], "label": "存档点以东的北侧阶梯", "route": { "from": "存档点以东的向北岔路", "to": "治愈葡萄串宝箱", "steps": ["从存档点向东，在通往岩壁的北侧阶梯处上行，拐向东取箱。"], "sources": [{ "label": "手绘地图 · 通往达斯克鲁因灵殿的道路", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 奥斯瓦尔德第5章（宝箱岔路与楼层）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_10.html" }, { "label": "Game8 · 达斯克鲁因灵殿物品清单", "url": "https://game8.jp/octopathtraveler2/517148" }] } },
      { "kind": "main", "pts": [[66, 12], [84, 12], [98, 12]], "label": "上阶后向东到灵殿", "route": {"from": "圆岔口右侧阶梯的顶部", "to": "达斯克鲁因灵殿", "steps": ["出阶梯后沿上层崖边路向东，经过石拱和火把。", "继续向东到岩壁尽头，换图进入灵殿。"], "sources": [{"label": "实机录像 · 上层外侧道路与灵殿换图口（20:24–20:32）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=1224"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [3, 51], "to": "gravell", "label": "往格拉维尔", "lp": "t" },
      { "kind": "exit", "at": [98, 12], "to": "duskruin_shrine", "label": "往达斯克鲁因灵殿", "lp": "t" },
      { "kind": "chest", "at": [75, 24], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [94, 19], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [37, 35], "tr": [2], "lp": "r" },
      { "kind": "npc", "at": [46, 58], "label": "失神的工人（夜晚强夺）", "lp": "b" },
      { "kind": "npc", "at": [56, 45], "label": "失神村民（楼梯上）", "lp": "l" },
      { "kind": "danger", "at": [64, 19], "label": "黑雾（第5章）", "lp": "l" },
      { "kind": "save", "at": [17, 51], "label": "存档点" },
      { "kind": "npc", "at": [66, 12], "label": "信徒（夜晚强夺）" }
    ],
    "sources": [
      { "label": "手绘地图 · 通往达斯克鲁因灵殿的道路", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 奥斯瓦尔德第5章（宝箱岔路与楼层）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_10.html" },
      { "label": "Game8 · 达斯克鲁因灵殿物品清单", "url": "https://game8.jp/octopathtraveler2/517148" }
    ],
    "crossings": [
      { "at": [63, 24], "over": 3, "under": 1, "drawBelow": true, "note": "阶梯在岩缝暗道上方，换路须回圆形岔口。", "labelAt": [79, 37] }
    ],
    "junctions": [
      { "label": "A", "at": [46, 58], "roads": [0, 1], "note": "向北绕进岩缝暗道；右侧上阶主路去灵殿。", "labelAt": [44, 64] },
      { "label": "B", "at": [84, 12], "roads": [2, 5], "note": "向南取活力石榴，再继续东行进灵殿。", "labelAt": [84, 7] }
    ]
  },
  "duskruin_shrine": {
    "theme": "ruins",
    "size": [120, 76],
    "note": "左图是灵殿，右图是最深处。从左图「去最深处」换图，到右图「回灵殿」的位置。入口存档点西南小路取橄榄。光束左边下梯，向北并绕到右边岩石后取项链；折回主路下弧形阶梯，半途进左边圆房取冰精灵石。梯下右路取25000叶，左路再下一段石阶到换图口。进入最深处后先下入口石阶，在第一座北行长桥前后分别向右取荔枝和深渊之杖。第二桥前先取葡萄串并存档；沿桥向北，在抵达祭坛前台阶之前向右走到门廊前取暗之精灵石，再返回桥上去见哈维。",
    "zones": [
      { "kind": "room", "rect": [2, 3, 54, 70], "label": "灵殿" },
      { "kind": "room", "rect": [66, 3, 51, 70], "label": "最深处" },
      { "kind": "room", "circle": [35, 39, 4], "label": "圆房" },
      { "kind": "pit", "rect": [91, 47, 8, 16] },
      { "kind": "pit", "rect": [98, 13, 7, 15] }
    ],
    "paths": [
      { "kind": "main", "pts": [[4, 7], [17, 7], [23, 12], [30, 12], [30, 22]], "label": "进灵殿后经过存档点，沿主路走向弧阶" },
      { "kind": "minor", "pts": [[23, 12], [21, 18], [15, 18]], "label": "入口存档点西南小路取橄榄" },
      { "kind": "ladder", "pts": [[30, 22], [23, 22], [23, 30]], "label": "光束左边沿有火把的梯子下层", "route": {"from": "弧阶上方的光束", "to": "通往会心项链的下层", "steps": ["从光束左侧转到火把旁，下短梯到岩壁旁的低处。", "沿下层暗路继续绕行即可去会心项链宝箱。"], "sources": [{"label": "实机录像 · 光束左侧火把梯（1:40–1:43）", "url": "https://www.bilibili.com/video/BV1yv4y1a7Gc/?t=100"}]} },
      { "kind": "minor", "pts": [[40, 43], [35, 43], [35, 39]], "label": "弧梯途中进左边圆房取冰之精灵石", "route": {"from": "弧形石阶中段", "to": "左侧圆房的冰之精灵石宝箱", "steps": ["下弧阶到中段的火把旁，从左侧门洞进入圆房。", "取箱后沿原路回到弧阶继续下行。"], "sources": [{"label": "实机录像 · 弧阶中段进圆房开箱（7:14–7:23）", "url": "https://www.bilibili.com/video/BV1yv4y1a7Gc/?t=434"}]} },
      { "kind": "minor", "pts": [[27, 56], [38, 56], [38, 65], [31, 65], [31, 61]], "label": "阶梯底部往右绕行取25000叶" },
      { "kind": "minor", "pts": [[27, 56], [24, 56], [24, 66], [38, 69]], "label": "弧形阶梯底部走左路往换图口", "route": { "from": "弧形阶梯底部", "to": "灵殿最深处入口", "steps": ["台阶下到底后在分岔走左路，再下接近出口的石阶。", "经过换图口切换到最深处，从右图的换图口下入口石阶，再往第一座长桥。"], "sources": [{ "label": "实机录像 · 灵殿换图与最深处入口（23:56）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=1436" }, { "label": "手绘地图 · 达斯克鲁因灵殿", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 奥斯瓦尔德第5章（宝箱岔路与楼层）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_10.html" }, { "label": "Game8 · 达斯克鲁因灵殿物品清单", "url": "https://game8.jp/octopathtraveler2/517148" }] } },
      { "kind": "main", "pts": [[76, 69], [95, 69]], "label": "最深处入口阶底往第一座桥桥头" },
      { "kind": "minor", "pts": [[95, 41], [102, 42], [110, 42]], "label": "过第一座桥后右边取深渊之杖" },
      { "kind": "minor", "pts": [[95, 69], [110, 69], [110, 64]], "label": "第一座桥前向右取活力荔枝" },
      { "kind": "minor", "pts": [[91, 33], [86, 32], [82, 32]], "label": "第二座桥前的治愈葡萄串" },
      { "kind": "minor", "pts": [[101, 18], [107, 18], [107, 19]], "label": "第二座桥北端右侧门廊前取暗之精灵石", "route": { "from": "第二座桥靠北的一端", "to": "右侧门廊前的暗之精灵石宝箱", "steps": ["存档后沿第二桥向北，在祭坛前台阶之前走右岔。", "在门廊前开箱，然后沿原路返回桥上，再登阶去祭坛。"], "sources": [{ "label": "实机录像 · 暗之精灵石与祭坛入口（26:28）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=1588" }, { "label": "手绘地图 · 达斯克鲁因灵殿", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 奥斯瓦尔德第5章（宝箱岔路与楼层）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_10.html" }, { "label": "Game8 · 达斯克鲁因灵殿物品清单", "url": "https://game8.jp/octopathtraveler2/517148" }] } },
      { "kind": "hidden", "pts": [[23, 30], [16, 30], [16, 24], [37, 24], [40, 24]], "label": "梯下向北绕右边岩壁取得会心项链", "route": { "from": "光束左边的梯子底部", "to": "会心项链宝箱", "steps": ["沿有火把的梯子下去，向北走，再绕到右侧岩石背后。"], "sources": [{"label": "实机录像 · 梯下绕过岩壁到会心项链宝箱（2:52–2:57）", "url": "https://www.bilibili.com/video/BV1yv4y1a7Gc/?t=172"}, { "label": "手绘地图 · 达斯克鲁因灵殿", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 奥斯瓦尔德第5章（宝箱岔路与楼层）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_10.html" }, { "label": "Game8 · 达斯克鲁因灵殿物品清单", "url": "https://game8.jp/octopathtraveler2/517148" }] } },
      { "kind": "stairs", "pts": [[30, 22], [34, 29], [29, 29], [29, 35], [34, 35], [40, 43], [40, 46], [27, 54], [27, 56]], "label": "沿弧形阶梯走至底部分路", "route": {"from": "入口存档点后方的光束", "to": "弧形石阶底部", "steps": ["从光束旁继续沿主路下弧形石阶，中段的左岔通冰之精灵石宝箱。", "下到石阶底部后，右路去25000叶宝箱，左路下阶去最深处。"], "sources": [{"label": "实机录像 · 灵殿弧形阶梯（22:50–23:05）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=1370"}]} },
      { "kind": "bridge", "pts": [[95, 69], [95, 55], [95, 41]], "label": "最深处第一座向北的长桥", "route": {"from": "最深处第一座长桥南端", "to": "第一桥北端的石台", "steps": ["从南端石阶登桥向北，桥南另有一条取活力荔枝的右侧岔路。", "过桥后右侧通深渊之杖，沿主路折向前方的存档点和第二座桥。"], "sources": [{"label": "实机录像 · 第一座长桥与桥后右侧岔路（25:11–25:20）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=1511"}]} },
      { "kind": "main", "pts": [[95, 41], [91, 41], [91, 33], [91, 28], [101, 28]], "label": "两座桥之间的折路和存档点" },
      { "kind": "bridge", "pts": [[101, 28], [101, 18], [101, 15]], "label": "最深处第二座向北的桥", "route": {"from": "第二座桥南端的存档点", "to": "祭坛前的石阶", "steps": ["由存档点向北过桥。在桥北端、石阶之前向右走到门廊前可取暗之精灵石。", "回桥北端后继续北行，登阶去祭坛。"], "sources": [{"label": "实机录像 · 第二桥的存档点与北端（25:56、26:27）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=1556"}]} },
      { "kind": "stairs", "pts": [[101, 15], [101, 7]], "label": "第二桥后登阶到哈维的祭坛", "route": {"from": "第二座桥北端", "to": "哈维教授所在的祭坛", "steps": ["沿桥北端的正面石阶向上，到达祭坛平台。"], "sources": [{"label": "实机录像 · 从第二桥北端登上祭坛（26:34–26:38）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=1594"}]} },
      { "kind": "stairs", "pts": [[69, 65], [76, 69]], "label": "最深处换图后下入口石阶", "smooth": false, "route": {"from": "最深处换图口", "to": "入口石阶底部", "steps": ["进入最深处后顺火把旁的入口石阶下行，沿阶底的路往第一座桥。"], "sources": [{"label": "实机录像 · 进入最深处后下入口石阶（24:06–24:10）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=1446"}]} },
      { "kind": "stairs", "pts": [[38, 69], [54, 70]], "label": "下石阶到换图口", "smooth": false, "route": {"from": "灵殿弧阶底部左岔的末端", "to": "去最深处的换图口", "steps": ["从左岔的尽头沿石阶走到底，经过门口换图，到最深处的入口石阶。"], "sources": [{"label": "实机录像 · 灵殿末段下阶换图（23:59–24:05）", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=70&t=1439"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [4, 7], "to": "path_to_duskruin", "label": "灵殿入口", "lp": "t" },
      { "kind": "chest", "at": [15, 18], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [40, 24], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [35, 39], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [31, 61], "tr": [3], "lp": "r" },
      { "kind": "danger", "at": [35, 35], "label": "火/冰残骸等", "lp": "r" },
      { "kind": "stairs", "at": [40, 43], "label": "楼梯", "lp": "b" },
      { "kind": "chest", "at": [110, 42], "tr": [4], "lp": "r" },
      { "kind": "chest", "at": [110, 64], "tr": [5], "lp": "r" },
      { "kind": "chest", "at": [82, 32], "tr": [6], "lp": "r" },
      { "kind": "chest", "at": [107, 19], "tr": [7], "lp": "l" },
      { "kind": "save", "at": [101, 28], "label": "第二座桥前的存档点", "lp": "l" },
      { "kind": "boss", "at": [101, 7], "label": "哈维教授（祭坛）", "lp": "l" },
      { "kind": "save", "at": [21, 10], "label": "入口内存档点" },
      { "kind": "landmark", "at": [28, 22], "label": "光束" },
      { "kind": "gate", "at": [54, 70], "label": "去最深处", "lp": "t", "note": "经此切换场景后，从右图的换图口下入口石阶。" },
      { "kind": "gate", "at": [69, 65], "label": "回灵殿", "lp": "t", "note": "从灵殿进入最深处后由此出发。要回灵殿可沿入口石阶上行，经此返回左图。" }
    ],
    "sources": [
      { "label": "手绘地图 · 达斯克鲁因灵殿", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 奥斯瓦尔德第5章（宝箱岔路与楼层）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_10.html" },
      { "label": "Game8 · 达斯克鲁因灵殿物品清单", "url": "https://game8.jp/octopathtraveler2/517148" }
    ],
    "crossings": [
      { "at": [31.14, 24], "over": 12, "under": 11, "note": "弧阶跨过下层暗道。取项链从光束左边下梯。", "labelAt": [30, 17] }
    ],
    "junctions": [
      { "label": "A", "at": [27, 56], "roads": [4, 5, 12], "note": "右绕取25000叶，左路去最深处。", "labelAt": [24, 60] },
      { "label": "B", "at": [95, 69], "roads": [6, 8, 13], "note": "向北走第一座桥，向右取荔枝。", "labelAt": [94, 73] },
      { "label": "C", "at": [101, 28], "roads": [14, 15], "note": "存档后上第二座桥，靠北端的右侧门廊前可取暗之精灵石。", "labelAt": [99, 32] }
    ]
  }
});
