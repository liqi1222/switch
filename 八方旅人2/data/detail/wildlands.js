OT2.addDetail("wildlands", {
  "oresrush": {
    "theme": "town",
    "size": [100, 70],
    "note": "银矿小镇：南口通往南欧兹拉修荒道，中央广场向东北是通往银矿遗址的东侧大路，向西北是通往铸造厂的路（哈里在路边）；帕尔提提欧家在西南，旅店与道具店在广场东侧，牧场在西。速度增强果实宝箱在武器店内，需从旅店后方的楼梯上去。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [36, 0], [30, 6], [18, 4], [0, 2]] },
      { "kind": "cliff", "poly": [[60, 0], [100, 0], [100, 4], [84, 8], [70, 6]] },
      { "kind": "plaza", "circle": [50, 38, 5] },
      { "kind": "building", "rect": [14, 41, 14, 8], "label": "帕尔提提欧家" },
      { "kind": "building", "rect": [38, 15, 12, 8], "label": "酒馆" },
      { "kind": "building", "rect": [58, 19, 12, 8], "label": "道具店" },
      { "kind": "building", "rect": [78, 32, 12, 8], "label": "武器店" },
      { "kind": "building", "rect": [58, 45, 12, 7], "label": "旅店" },
      { "kind": "grass", "rect": [3, 22, 22, 16], "label": "牧场" },
      { "kind": "house", "rect": [30, 44, 8, 6] },
      { "kind": "house", "rect": [56, 58, 8, 6] },
      { "kind": "house", "rect": [74, 46, 8, 6] }
    ],
    "paths": [
      { "kind": "main", "pts": [[50, 68], [50, 62], [50, 56], [50, 44], [50, 38]], "label": "南口大街" },
      { "kind": "main", "pts": [[50, 38], [62, 34], [76, 26], [88, 16], [98, 8]], "label": "东侧大路（往银矿遗址）" },
      {
        "kind": "main",
        "pts": [[50, 38], [42, 32], [32, 24], [24, 16], [14, 10], [2, 6]],
        "label": "通往铸造厂的路",
        "route": {
          "from": "中央广场（可由东口小贩处向西返回）",
          "to": "西北欧兹拉修铸造厂出口",
          "steps": [
            "从中央广场转入西北道路",
            "经过哈里所在的路边，继续沿坡道向西北",
            "从西北出口进入欧兹拉修铸造厂"
          ],
          "caution": "铸造厂在西北；东侧大路通往银矿遗址，不要混淆两个出口。",
          "sources": [
            {
              "label": "ArrPeeGeeZ · 被盗的货物路线",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_16.html"
            },
            {
              "label": "Neoseeker · 欧兹拉修道路与NPC",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Town_Orerush"
            }
          ]
        }
      },
      { "kind": "minor", "pts": [[50, 56], [38, 54], [28, 52], [22, 50]], "label": "往帕尔提提欧家" },
      { "kind": "minor", "pts": [[22, 50], [14, 56], [8, 60]] },
      { "kind": "minor", "pts": [[50, 56], [58, 55], [64, 54], [72, 57]], "label": "旅店前" },
      { "kind": "stairs", "pts": [[64, 54], [67, 48]], "label": "旅店阳台" },
      { "kind": "minor", "pts": [[62, 34], [63, 29]] },
      { "kind": "minor", "pts": [[76, 26], [80, 31]] },
      { "kind": "stairs", "pts": [[72, 57], [76, 48], [80, 40]], "label": "旅店后方楼梯（通往武器店）" },
      { "kind": "minor", "pts": [[80, 40], [84, 37]], "label": "武器店内" },
      { "kind": "minor", "pts": [[42, 32], [40, 27]] },
      { "kind": "minor", "pts": [[50, 38], [42, 39], [34, 38], [26, 36], [19, 34], [12, 30]], "label": "往牧场" },
      { "kind": "minor", "pts": [[50, 38], [52, 26], [56, 14]], "label": "北侧小路" }
    ],
    "pois": [
      { "kind": "exit", "at": [50, 68], "to": "south_oresrush_wilds", "label": "南口", "lp": "r" },
      { "kind": "exit", "at": [98, 8], "to": "silver_mine", "label": "东口（往银矿遗址）", "lp": "l" },
      { "kind": "exit", "at": [2, 6], "to": "oresrush_foundry", "label": "往铸造厂", "lp": "r" },
      { "kind": "chest", "at": [21, 48], "tr": [0], "label": "轻钱袋（帕尔提提欧家一楼里间）", "lp": "t" },
      { "kind": "npc", "at": [28, 52], "label": "帕普", "npc": [0], "lp": "b" },
      { "kind": "chest", "at": [84, 37], "tr": [1], "label": "速度增强果实（武器店内）", "lp": "r", "note": "宿屋（旅店）后方楼梯上去，进入武器店内。" },
      { "kind": "landmark", "at": [48, 62], "label": "入口大水桶", "lp": "l", "note": "大水桶下的NPC探听后，北侧出现隐藏物品还魂橄榄。" },
      { "kind": "hidden", "at": [56, 14], "tr": [2], "label": "还魂橄榄（北侧）", "lp": "r", "note": "探听入口大水桶下的NPC后出现；具体位置为示意。" },
      { "kind": "inn", "at": [64, 54], "label": "旅店", "lp": "b" },
      { "kind": "npc", "at": [67, 48], "label": "妮基（阳台）", "npc": [5], "lp": "r" },
      { "kind": "hidden", "at": [72, 57], "tr": [3], "label": "糖果（旅店外）", "lp": "r", "note": "探听北侧小孩后出现。" },
      { "kind": "tavern", "at": [40, 27], "label": "酒馆", "npc": [3, 5], "lp": "l", "note": "酒馆内女子（白天可偷）与内德在此。" },
      { "kind": "hidden", "at": [34, 38], "tr": [4], "label": "活力戒指", "lp": "b", "note": "夜晚收买酒馆外的男子，位于其南侧。" },
      { "kind": "item", "at": [63, 29], "label": "道具店", "lp": "t" },
      { "kind": "npc", "at": [56, 33], "label": "乔（征求好笑话）", "lp": "l" },
      { "kind": "npc", "at": [64, 36], "label": "道具店南侧的女子", "npc": [1], "lp": "b" },
      { "kind": "weapon", "at": [80, 31], "label": "武器店（退休矿工）", "npc": [4], "lp": "b" },
      { "kind": "npc", "at": [90, 14], "label": "小贩（被盗的货物）", "lp": "b" },
      { "kind": "npc", "at": [12, 30], "label": "牧场主（栅栏另一侧）", "npc": [2], "lp": "t" },
      { "kind": "npc", "at": [24, 16], "label": "哈里（路边）", "npc": [5], "lp": "r" },
      { "kind": "npc", "at": [62, 56], "label": "老人（昼）", "npc": [6], "lp": "b", "note": "探听可得铸造厂的隐藏重钱袋。" },
      { "kind": "npc", "at": [42, 39], "label": "男子（昼）", "npc": [7], "lp": "t", "note": "探听可得铸造厂的隐藏短弓。" }
    ]
  },
  "oresrush_foundry": {
    "theme": "town",
    "size": [100, 70],
    "note": "镇北的旧铸造厂：从东南的欧兹拉修进入，铸造厂前空地向北是举行「死亡之桌」的铸造厂主楼，向左是被粗鲁商人挡住的藏赃物房屋。索洛奈第2章前与通关后入口关闭。",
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
      { "kind": "main", "pts": [[52, 40], [52, 30], [52, 22]] },
      { "kind": "stairs", "pts": [[52, 22], [52, 14], [60, 12]], "label": "铸造厂内部" },
      {
        "kind": "minor",
        "pts": [[52, 40], [38, 38], [26, 36], [16, 36]],
        "label": "左侧房屋",
        "route": {
          "from": "铸造厂前空地",
          "to": "藏赃物的房屋",
          "steps": [
            "从东南入口沿主路走到铸造厂前空地",
            "在空地转左侧支路，找到挡住房的粗鲁商人",
            "打昏商人后进入房屋，开启屋内宝箱"
          ],
          "caution": "货物在左侧房屋，不在北侧铸造厂主楼；索洛奈剧情期间注意铸造厂入口开放状态。",
          "sources": [
            {
              "label": "ArrPeeGeeZ · 粗鲁商人与货物宝箱",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_16.html"
            }
          ]
        }
      },
      { "kind": "minor", "pts": [[66, 48], [74, 40], [76, 38]] },
      { "kind": "minor", "pts": [[26, 36], [20, 44], [14, 50]], "label": "西侧后巷" },
      { "kind": "minor", "pts": [[82, 56], [88, 60], [92, 54]], "label": "东南小巷" }
    ],
    "pois": [
      { "kind": "exit", "at": [96, 64], "to": "oresrush", "label": "往欧兹拉修", "lp": "t" },
      { "kind": "hidden", "at": [14, 50], "tr": [1], "label": "重钱袋（隐藏）", "lp": "r", "note": "探听欧兹拉修镇内白天的老人后出现。" },
      { "kind": "hidden", "at": [92, 54], "tr": [2], "label": "短弓（隐藏）", "lp": "l", "note": "探听欧兹拉修镇内白天的男子后出现。" },
      { "kind": "gate", "at": [52, 22], "label": "铸造厂入口", "lp": "r", "note": "索洛奈第2章前封闭，剧情后到索洛奈全篇完成前再次关闭。" },
      { "kind": "landmark", "at": [52, 14], "label": "死亡之桌", "lp": "l" },
      { "kind": "npc", "at": [60, 12], "label": "奴隶商人（剧情对决）", "lp": "r" },
      { "kind": "npc", "at": [26, 36], "label": "粗鲁商人（挑战打昏）", "npc": [0], "lp": "b" },
      { "kind": "chest", "at": [16, 36], "tr": [0], "label": "被偷的货物（屋内）", "lp": "t" },
      { "kind": "house", "at": [76, 38], "label": "民宅", "lp": "t" }
    ]
  },
  "silver_mine": {
    "theme": "cave",
    "size": [100, 70],
    "note": "从西南的欧兹拉修进入矿坑，一路向上走到可当桥用的铁轨，跨过峡谷后经隧道抵达东北的吉夫宅邸。回忆时期（夜晚）的「银矿」只有入口一带；现代「银矿遗址」结构扩大，4个宝箱分布在各条支坑道，具体位置为示意。",
    "zones": [
      { "kind": "room", "rect": [2, 42, 34, 26], "label": "矿坑入口" },
      { "kind": "room", "rect": [16, 18, 42, 26], "label": "上层坑道" },
      { "kind": "pit", "poly": [[58, 0], [70, 0], [72, 30], [68, 70], [58, 70], [62, 34]], "label": "峡谷" },
      { "kind": "room", "rect": [72, 2, 26, 30], "label": "隧道" }
    ],
    "paths": [
      { "kind": "main", "pts": [[4, 64], [16, 58], [28, 54], [36, 46], [44, 38], [54, 32], [60, 30]], "label": "向上的主坑道" },
      { "kind": "bridge", "pts": [[60, 30], [72, 26]], "label": "铁轨桥" },
      { "kind": "main", "pts": [[72, 26], [80, 18], [88, 12], [96, 6]], "label": "隧道（往吉夫宅邸）" },
      { "kind": "minor", "pts": [[16, 58], [18, 50], [14, 46]], "label": "入口左侧坑道" },
      { "kind": "minor", "pts": [[28, 54], [40, 60], [48, 62]], "label": "入口右侧坑道" },
      { "kind": "minor", "pts": [[36, 46], [26, 36], [20, 30]], "label": "上层左岔" },
      { "kind": "ladder", "pts": [[44, 38], [46, 28], [50, 22]], "label": "上层右岔（梯子）" },
      { "kind": "minor", "pts": [[80, 18], [84, 26], [86, 28]] }
    ],
    "pois": [
      { "kind": "exit", "at": [4, 64], "to": "oresrush", "label": "往欧兹拉修", "lp": "t" },
      { "kind": "exit", "at": [96, 6], "to": "giffs_manse", "label": "往吉夫宅邸", "lp": "l" },
      { "kind": "chest", "at": [14, 46], "tr": [0], "lp": "t", "note": "仅回忆时期的银矿；位置为示意。" },
      { "kind": "chest", "at": [48, 62], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [20, 30], "tr": [2], "lp": "t" },
      { "kind": "chest", "at": [50, 22], "tr": [3], "lp": "l" },
      { "kind": "chest", "at": [86, 28], "tr": [4], "lp": "l" },
      { "kind": "landmark", "at": [66, 28], "label": "铁轨当桥", "lp": "b" }
    ]
  },
  "giffs_manse": {
    "theme": "manor",
    "size": [100, 70],
    "note": "帕尔提提欧第1章：从入口大厅右侧房间拿葡萄；左门通喷水庭院，青铜盾在庭院左侧、小块银矿在东北双扇门后。庭院东侧上楼，往西第二间拿皮盔，走到最西有存档和商人，最后从此处北上打吉夫。",
    "zones": [
      { "kind": "garden", "rect": [16, 30, 47, 29], "label": "喷水庭院" },
      { "kind": "room", "rect": [26, 61, 49, 8], "label": "入口大厅" },
      { "kind": "room", "rect": [11, 10, 77, 14], "label": "二楼走廊" },
      { "kind": "room", "rect": [6, 0, 17, 10], "label": "Boss房" }
    ],
    "paths": [
      { "kind": "main", "pts": [[5, 67], [30, 66], [43, 65]], "label": "进入玄关大厅" },
      { "kind": "main", "pts": [[43, 65], [36, 59], [28, 54], [35, 48], [47, 48], [61, 43]], "label": "从玄关左门进喷水庭院" },
      { "kind": "stairs", "pts": [[61, 43], [65, 34], [69, 22]], "label": "庭院东侧阶梯上二楼" },
      { "kind": "main", "pts": [[69, 22], [56, 22], [42, 21], [28, 20], [14, 18]], "label": "二楼走廊向西" },
      { "kind": "minor", "pts": [[35, 48], [26, 44], [23, 38]], "label": "庭院左侧（青铜盾）" },
      { "kind": "minor", "pts": [[43, 65], [53, 62], [64, 64]], "label": "玄关右门（治愈葡萄）" },
      { "kind": "minor", "pts": [[42, 21], [41, 12]], "label": "二楼向西第二间（皮盔）" },
      { "kind": "minor", "pts": [[61, 43], [61, 35], [54, 31]], "label": "庭院东北双扇门（小块银矿）" },
      { "kind": "stairs", "pts": [[14, 18], [14, 5]], "label": "存档处向北上阶去Boss房" }
    ],
    "pois": [
      { "kind": "exit", "at": [5, 67], "to": "silver_mine", "label": "往银矿遗址", "lp": "t" },
      { "kind": "chest", "at": [23, 38], "tr": [2], "label": "青铜盾（喷水广场左手靠前）", "lp": "t" },
      { "kind": "chest", "at": [64, 64], "tr": [0], "label": "治愈葡萄（玄关右手房间）", "lp": "r" },
      { "kind": "chest", "at": [41, 12], "tr": [3], "label": "皮盔（二楼向西第二间）", "lp": "l" },
      { "kind": "chest", "at": [54, 31], "tr": [1], "label": "小块银矿（庭院东北双扇门）", "lp": "l" },
      { "kind": "landmark", "at": [35, 48], "label": "喷水广场", "lp": "b" },
      { "kind": "danger", "at": [30, 66], "label": "冰之哨兵出没", "lp": "b", "note": "掉落冰之精灵石（约4%），可补足吉夫的冰弱点。" },
      { "kind": "peddler", "at": [21, 19], "label": "商人", "lp": "b" },
      { "kind": "save", "at": [14, 18], "label": "存档点", "lp": "b" },
      { "kind": "boss", "at": [14, 5], "label": "吉夫＋手下I/II", "lp": "b" }
    ],
    "sources": [
      { "label": "ArrPeeGeeZ · 吉夫宅邸章节走法", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_21.html" },
      { "label": "Game8 · 吉夫宅邸宝箱方位", "url": "https://game8.jp/octopathtraveler2/515214" }
    ]
  },
  "south_oresrush_wilds": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "北口通往欧兹拉修，西岔通往南库罗普提尔森道，南端接北琉砂原。入口存档点西北有勇气药草；沿进城坡道西侧支路取无名之剑。东侧石阶旁的岩洞与南口以北的岩隙各通往一箱，不是贯通捷径。",
    "zones": [
      { "kind": "cliff", "poly": [[60, 0], [100, 0], [100, 70], [66, 70], [70, 55], [63, 35], [74, 24], [69, 10]] },
      { "kind": "rock", "rect": [65, 29, 15, 10] },
      { "kind": "rock", "rect": [43, 53, 18, 14] }
    ],
    "paths": [
      { "kind": "main", "pts": [[50, 2], [50, 15], [47, 25], [45, 33], [39, 44], [37, 55], [31, 69]], "label": "北口至北琉砂原" },
      { "kind": "main", "pts": [[45, 33], [29, 33], [17, 30], [2, 27]], "label": "向西往南库罗普提尔森道" },
      { "kind": "minor", "pts": [[47, 25], [57, 27], [65, 31]], "label": "入口南边通往石阶的岔路" },
      { "kind": "minor", "pts": [[45, 33], [34, 25], [31, 17]], "label": "进城坡道西侧小路" },
      { "kind": "hidden", "pts": [[37, 55], [45, 58], [54, 58]], "label": "北琉砂原出口以北的岩隙" },
      { "kind": "hidden", "pts": [[65, 31], [71, 35], [79, 36]], "label": "石阶旁的岩洞" },
      { "kind": "minor", "pts": [[50, 15], [43, 12], [36, 9]], "label": "存档点西北侧短岔" },
      { "kind": "stairs", "pts": [[65, 31], [66, 24]], "label": "粗石阶（取叶币不走此段）" }
    ],
    "pois": [
      { "kind": "exit", "at": [50, 2], "to": "oresrush", "label": "往欧兹拉修", "lp": "r" },
      { "kind": "exit", "at": [2, 27], "to": "leaflands/south_cropdale_trail", "label": "往南库罗普提尔森道", "lp": "b" },
      { "kind": "exit", "at": [31, 69], "to": "hinoeuma/northern_ryu_sands", "label": "往北琉砂原", "lp": "r" },
      { "kind": "chest", "at": [54, 58], "tr": [0], "lp": "b", "label": "雷之精灵石", "note": "北琉砂原出口以北，穿过主路东侧被岩壁遮住的小径。" },
      { "kind": "chest", "at": [31, 17], "tr": [1], "lp": "r", "label": "无名之剑", "note": "走进城坡道以西、与坡道并行的小路。" },
      { "kind": "chest", "at": [36, 9], "tr": [2], "lp": "l", "label": "勇气药草", "note": "欧兹拉修门外存档点的西北边。" },
      { "kind": "chest", "at": [79, 36], "tr": [3], "lp": "r", "label": "2000叶", "note": "在欧兹拉修以南的粗石阶旁，穿过岩洞，不必走上石阶。" },
      { "kind": "npc", "at": [39, 44], "label": "阿尔（仅帕尔提提欧为主角时）", "npc": [0], "lp": "r" },
      { "kind": "save", "at": [50, 15], "label": "欧兹拉修外存档点" }
    ],
    "sources": [
      { "label": "ArrPeeGeeZ · 四个宝箱及区域出口", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_38.html" },
      { "label": "Game8 · 南荒道宝箱清单", "url": "https://game8.jp/octopathtraveler2/515214" }
    ]
  }
});

OT2.addDetail("wildlands", {
  "crackridge_anchorage": {
    "theme": "port",
    "size": [100, 70],
    "note": "荒野之地的港口：西口接叶之地东库罗普提尔森道，入口处向北的坡路通往南克拉克里奇荒道；港口大路向东南延伸到栈桥与船只（出海点）。3个宝箱位置资料只写「宝箱」，为示意。",
    "zones": [
      { "kind": "cliff", "poly": [[20, 0], [100, 0], [100, 22], [80, 26], [60, 18], [46, 14], [28, 8]] },
      { "kind": "water", "poly": [[56, 70], [70, 60], [86, 52], [100, 46], [100, 70]] },
      { "kind": "deck", "rect": [70, 52, 22, 8], "label": "栈桥" },
      { "kind": "building", "rect": [36, 50, 12, 8], "label": "仓库" },
      { "kind": "house", "rect": [22, 26, 10, 7] },
      { "kind": "house", "rect": [54, 32, 10, 7] }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 36], [18, 38], [26, 39], [34, 40], [50, 44], [56, 47], [62, 50], [72, 54]], "label": "港口大路" },
      { "kind": "main", "pts": [[18, 38], [14, 24], [10, 12], [6, 4]], "label": "北上往南克拉克里奇荒道" },
      { "kind": "minor", "pts": [[72, 54], [78, 56], [88, 60]], "label": "栈桥" },
      { "kind": "minor", "pts": [[34, 40], [38, 28], [44, 22]], "label": "北侧坡道" },
      { "kind": "minor", "pts": [[50, 44], [46, 56], [40, 62]], "label": "仓库后" },
      { "kind": "minor", "pts": [[62, 50], [66, 40], [72, 36]] },
      { "kind": "boat", "pts": [[88, 60], [98, 68]], "label": "出航航线" }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 36], "to": "leaflands/east_cropdale_trail", "label": "往东库罗普提尔森道", "lp": "t" },
      { "kind": "exit", "at": [6, 4], "to": "south_crackridge_wilds", "label": "往南克拉克里奇荒道", "lp": "r" },
      { "kind": "ship", "at": [88, 60], "to": "sundering_sea/anchorage_crackridge", "label": "船（出海）", "lp": "t" },
      { "kind": "chest", "at": [44, 22], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [40, 62], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [72, 36], "tr": [2], "lp": "r" },
      { "kind": "npc", "at": [56, 47], "label": "可疑的男子（凤凰扇）", "npc": [0], "lp": "b" },
      { "kind": "npc", "at": [78, 56], "label": "巴雷", "npc": [1], "lp": "t", "note": "奥斯瓦尔德第1、2章完成后出现。" },
      { "kind": "npc", "at": [26, 39], "label": "夜晚：私奔的贵族女子", "lp": "b" }
    ]
  },
  "south_crackridge_wilds": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从东南的港口北上，主路折向东北通往西克拉克里奇荒道；中段向西北的岔路尽头是未完成隧道（监工挡路）。西荒道入口以南有一条矿道，其中的隐藏通道（内有6400叶宝箱）向东通往绅商伯祭坛。其余宝箱位置为示意。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [30, 0], [26, 8], [10, 14], [0, 12]] },
      { "kind": "cliff", "poly": [[0, 60], [14, 62], [30, 70], [0, 70]] },
      { "kind": "rock", "rect": [76, 22, 16, 16], "label": "矿道" },
      { "kind": "cliff", "poly": [[86, 40], [100, 42], [100, 58], [90, 52]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[96, 66], [80, 58], [71, 55], [62, 52], [48, 44], [50, 30], [62, 20], [78, 12], [96, 4]], "label": "主路" },
      {
        "kind": "main",
        "pts": [[48, 44], [34, 36], [20, 26], [10, 24], [2, 22]],
        "label": "往未完成隧道（西北）",
        "route": {
          "from": "南克拉克里奇荒道主路中段",
          "to": "西北未完成隧道入口",
          "steps": [
            "离开通往港口与西克拉克里奇荒道的主路，转入西北岔路",
            "沿带铁轨的桥面向西，经过存档点与工人",
            "在道路左上方找到监工把守的隧道入口"
          ],
          "caution": "必须先打昏监工才能进入；不要与东北的西克拉克里奇荒道主路混淆。",
          "sources": [
            {
              "label": "Neoseeker · 未完成隧道入口",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Unfinished_Tunnel"
            }
          ]
        }
      },
      { "kind": "minor", "pts": [[78, 12], [80, 22], [82, 30]], "label": "西荒道入口以南的矿道" },
      { "kind": "hidden", "pts": [[82, 30], [90, 34], [98, 36]], "label": "矿道内隐藏通道（往祭坛）" },
      { "kind": "minor", "pts": [[62, 52], [60, 62], [54, 66]] },
      { "kind": "minor", "pts": [[34, 36], [30, 46], [24, 52]] },
      { "kind": "minor", "pts": [[50, 30], [38, 18], [34, 10]] }
    ],
    "pois": [
      { "kind": "exit", "at": [96, 66], "to": "crackridge_anchorage", "label": "往港口停泊所", "lp": "l" },
      { "kind": "exit", "at": [96, 4], "to": "west_crackridge_wilds", "label": "往西克拉克里奇荒道", "lp": "l" },
      { "kind": "exit", "at": [2, 22], "to": "unfinished_tunnel", "label": "未完成隧道入口", "lp": "t" },
      { "kind": "exit", "at": [98, 36], "to": "altar_of_trader", "label": "往绅商伯祭坛", "lp": "b" },
      { "kind": "npc", "at": [10, 24], "label": "监工（需打昏）", "npc": [0], "lp": "b" },
      { "kind": "gate", "at": [82, 30], "label": "矿道", "lp": "l" },
      { "kind": "chest", "at": [90, 34], "tr": [2], "label": "6400叶（隐藏通道内）", "lp": "t" },
      { "kind": "chest", "at": [54, 66], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [24, 52], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [34, 10], "tr": [3], "lp": "r" },
      { "kind": "danger", "at": [71, 55], "label": "奶油咩咩出没", "lp": "b" }
    ]
  },
  "unfinished_tunnel": {
    "theme": "cave",
    "size": [100, 70],
    "note": "进门遇工头；往西再沿铁轨南下。矿车附近从右边岔出可分别取橄榄与天然磁石（走木板坡道、梯子和隐蔽侧道，不必打万口怪）。返回铁轨，经过下坡分岔和轨道桥，找到深处存档点，再向南接近万口怪。每笔叶币单独标位，进度仍沿用原有合并条目。",
    "zones": [
      { "kind": "room", "rect": [61, 1, 37, 22], "label": "入口坑道" },
      { "kind": "room", "rect": [15, 3, 44, 20], "label": "西侧铁轨" },
      { "kind": "room", "rect": [64, 31, 34, 37], "label": "矿车旁的下层岔路" },
      { "kind": "room", "rect": [2, 46, 30, 22], "label": "万口怪所在深处" },
      { "kind": "pit", "poly": [[37, 44], [48, 43], [51, 54], [41, 59], [32, 57]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 12], [90, 12], [78, 14], [60, 16], [53, 20], [55, 29], [55, 35]], "label": "工头以西的铁轨（随后南下）", "route": {
          "from": "工头",
          "to": "旧矿车",
          "steps": [
            "向西沿主坑道，见铁轨转向南时沿轨道走",
            "见到两辆旧矿车时，右边是橄榄和磁石支路；主铁轨继续通向深处"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 逐箱及主轨道走法",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_46.html"
            },
            {
              "label": "Neoseeker · 磁石下层支路",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Unfinished_Tunnel"
            },
            {
              "label": "Game8 · 隧道宝箱清单",
              "url": "https://game8.jp/octopathtraveler2/515216"
            }
          ]
        }
      },
      { "kind": "stairs", "pts": [[55, 35], [66, 36], [73, 43]], "label": "矿车右侧木板坡道" },
      { "kind": "stairs", "pts": [[73, 43], [76, 52], [75, 60]], "label": "往下层的木板坡道" },
      { "kind": "minor", "pts": [[75, 60], [70, 63], [66, 63]], "label": "坡底向左找梯口" },
      { "kind": "ladder", "pts": [[66, 63], [65, 56]], "label": "磁石支路梯子" },
      { "kind": "stairs", "pts": [[90, 12], [89, 5], [82, 4]], "label": "工头北侧上坡（2100叶）" },
      { "kind": "ladder", "pts": [[30, 56], [30, 66]], "label": "过轨道桥后的梯子（药草精华）" },
      { "kind": "main", "pts": [[55, 35], [54, 40], [50, 42], [40, 42], [35, 46], [32, 52], [30, 56], [24, 53], [19, 49]], "label": "南下、过轨道桥到存档点", "route": {
          "from": "旧矿车",
          "to": "深处存档点",
          "steps": [
            "从矿车处沿铁轨向南，下一处坡道分岔往西",
            "在轨道桥前可往北取13500叶；过桥后有通往药草精华的梯子",
            "在铁轨北侧找到存档点，在此存档后走道路09"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 逐箱及主轨道走法",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_46.html"
            },
            {
              "label": "Neoseeker · 磁石下层支路",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Unfinished_Tunnel"
            },
            {
              "label": "Game8 · 隧道宝箱清单",
              "url": "https://game8.jp/octopathtraveler2/515216"
            }
          ]
        }
      },
      { "kind": "main", "pts": [[19, 49], [15, 56], [13, 61]], "label": "存档点向南到万口怪" },
      { "kind": "minor", "pts": [[13, 61], [8, 66]], "label": "Boss身后（削弱护符）" },
      { "kind": "ladder", "pts": [[22, 17], [18, 10]], "label": "西尽头的梯子（复苏果酱）" },
      { "kind": "minor", "pts": [[73, 43], [83, 41], [91, 40]], "label": "矿车右侧上坡旁（还魂橄榄M）" },
      { "kind": "stairs", "pts": [[50, 42], [53, 48], [54, 55]], "label": "下坡分岔向南（清醒之石）" },
      { "kind": "minor", "pts": [[40, 42], [38, 36], [32, 34]], "label": "桥前往北（13500叶）" },
      { "kind": "hidden", "pts": [[65, 56], [61, 54], [61, 49]], "label": "下层岩壁侧道（天然磁石）" },
      { "kind": "minor", "pts": [[53, 20], [39, 17], [22, 17]], "label": "起始铁轨不转南的西尽头" }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 12], "to": "south_crackridge_wilds", "label": "隧道入口", "lp": "t" },
      { "kind": "npc", "at": [90, 12], "label": "工头（自动接取支线）", "npc": [0], "lp": "b" },
      { "kind": "chest", "at": [61, 49], "tr": [0], "label": "天然磁石（下层岩壁侧道）", "lp": "l", "note": "从矿车附近离开主铁轨，沿木板下到下层，查看坡底左手边岩壁。绕过主线 Boss 即可取得。" },
      { "kind": "chest", "at": [82, 4], "tr": [6], "label": "2100叶（工头北侧）", "lp": "l", "note": "和过桥前的13500叶同属进度里原有的叶币条目。" },
      { "kind": "chest", "at": [30, 66], "tr": [5], "lp": "l" },
      { "kind": "chest", "at": [18, 10], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [91, 40], "tr": [3], "lp": "r" },
      { "kind": "chest", "at": [54, 55], "tr": [4], "lp": "r" },
      { "kind": "chest", "at": [32, 34], "tr": [6], "label": "13500叶（轨道桥前北岔）", "lp": "r", "note": "过桥前向北；和工头北侧的2100叶同属进度里原有的叶币条目。" },
      { "kind": "save", "at": [19, 49], "label": "深处存档点", "lp": "r" },
      { "kind": "boss", "at": [13, 61], "label": "万口怪", "lp": "r" },
      { "kind": "chest", "at": [8, 66], "tr": [1], "label": "削弱护符", "lp": "r" },
      { "kind": "landmark", "at": [55, 35], "label": "两辆旧矿车" },
      { "kind": "landmark", "at": [34, 48], "label": "轨道桥" }
    ],
    "sources": [
      { "label": "ArrPeeGeeZ · 逐箱及主轨道走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_46.html" },
      { "label": "Neoseeker · 磁石下层支路", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Unfinished_Tunnel" },
      { "label": "Game8 · 隧道宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }
    ]
  },
  "altar_of_trader": {
    "theme": "shrine",
    "size": [100, 70],
    "note": "入口在西侧：从南克拉克里奇荒道的矿道走隐藏通道进入，沿通道东行登上台阶即是供奉绅商伯比菲尔冈的祭坛。帕尔提提欧在队时调查神像可解锁EX技能。本地点没有宝箱（6400叶宝箱在荒道一侧的隐藏通道内）。",
    "zones": [
      { "kind": "rock", "poly": [[0, 0], [100, 0], [100, 18], [60, 22], [30, 28], [0, 26]] },
      { "kind": "rock", "poly": [[0, 48], [30, 50], [60, 46], [100, 44], [100, 70], [0, 70]] },
      { "kind": "room", "rect": [70, 22, 26, 20], "label": "祭坛" }
    ],
    "paths": [
      { "kind": "hidden", "pts": [[2, 36], [16, 36], [28, 40]], "label": "隐藏通道（来自矿道）" },
      { "kind": "main", "pts": [[28, 40], [44, 40], [56, 36]] },
      { "kind": "stairs", "pts": [[56, 36], [66, 32], [74, 32]], "label": "祭坛前台阶" },
      { "kind": "main", "pts": [[74, 32], [80, 32], [88, 32]] }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 36], "to": "south_crackridge_wilds", "label": "往南克拉克里奇荒道", "lp": "t" },
      { "kind": "gate", "at": [16, 36], "label": "隐藏入口", "lp": "b" },
      { "kind": "landmark", "at": [44, 40], "label": "通道", "lp": "b" },
      { "kind": "stairs", "at": [66, 32], "label": "台阶", "lp": "t" },
      { "kind": "landmark", "at": [80, 32], "label": "调查神像解锁EX技能", "lp": "b" },
      { "kind": "shrine", "at": [88, 32], "label": "绅商伯神像", "lp": "l" }
    ]
  },
  "west_crackridge_wilds": {
    "theme": "mountain",
    "size": [
      100,
      70
    ],
    "note": "东侧镇口与存档点相邻，主路向西南接南克拉克里奇荒道，中段北行接西格拉维尔荒道；西北台阶上是商人公会。公会南侧下梯取8500叶、公会左侧取雷之精灵石；存档点北侧另有梯子，梯旁隐藏路取头巾，下梯取骨铠。镇口楼梯旁还有李子篮隐藏路和橄榄小隧道。位置按攻略相对关系示意，未作实机像素校准。",
    "zones": [
      {
        "kind": "cliff",
        "poly": [
          [
            0,
            16
          ],
          [
            20,
            18
          ],
          [
            30,
            26
          ],
          [
            40,
            36
          ],
          [
            30,
            40
          ],
          [
            10,
            34
          ],
          [
            0,
            30
          ]
        ],
        "label": "北侧悬崖"
      },
      {
        "kind": "building",
        "rect": [
          4,
          2,
          22,
          8
        ],
        "label": "商人公会"
      },
      {
        "kind": "cliff",
        "poly": [
          [
            84,
            0
          ],
          [
            100,
            0
          ],
          [
            100,
            30
          ],
          [
            92,
            20
          ]
        ]
      },
      {
        "kind": "rock",
        "poly": [
          [
            60,
            58
          ],
          [
            80,
            64
          ],
          [
            84,
            70
          ],
          [
            56,
            70
          ]
        ]
      }
    ],
    "paths": [
      {
        "kind": "main",
        "pts": [
          [
            98,
            40
          ],
          [
            90,
            40
          ],
          [
            84,
            40
          ],
          [
            78,
            36
          ],
          [
            68,
            36
          ],
          [
            56,
            42
          ],
          [
            42,
            48
          ],
          [
            20,
            56
          ],
          [
            2,
            64
          ]
        ],
        "label": "镇口楼梯至西南主路",
        "route": {
          "from": "克拉克里奇镇口／存档点",
          "to": "南克拉克里奇荒道出口",
          "steps": [
            "从镇口附近存档点辨认上下楼梯",
            "沿主路向西南；中段可分往北侧荒道或西北公会"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 六处宝箱与梯子",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
            },
            {
              "label": "Neoseeker · 隐藏入口及下梯交叉核对",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
            }
          ]
        }
      },
      {
        "kind": "main",
        "pts": [
          [
            68,
            36
          ],
          [
            70,
            28
          ],
          [
            74,
            14
          ],
          [
            72,
            2
          ]
        ],
        "label": "主路北行去格拉维尔",
        "route": {
          "from": "主路岔路 A",
          "to": "西格拉维尔荒道出口",
          "steps": [
            "在主路中段转向北侧道路",
            "继续到西格拉维尔荒道；梯子宝箱路线在途中分出"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 六处宝箱与梯子",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
            },
            {
              "label": "Neoseeker · 隐藏入口及下梯交叉核对",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
            }
          ]
        }
      },
      {
        "kind": "stairs",
        "pts": [
          [
            42,
            48
          ],
          [
            36,
            34
          ],
          [
            24,
            18
          ],
          [
            16,
            12
          ]
        ],
        "label": "上台阶去商人公会",
        "route": {
          "from": "主路岔路 A 西侧",
          "to": "西北商人公会 B",
          "steps": [
            "离开主路，沿台阶上到西北悬崖",
            "在营地与会长交谈领取商人职业证"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 六处宝箱与梯子",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
            },
            {
              "label": "Neoseeker · 隐藏入口及下梯交叉核对",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
            }
          ]
        }
      },
      {
        "kind": "minor",
        "pts": [
          [
            16,
            12
          ],
          [
            8,
            14
          ]
        ],
        "label": "公会帐篷旁昼夜商人",
        "route": {
          "from": "商人公会 B",
          "to": "帐篷左侧商人",
          "steps": [
            "在会长旁寻找左侧帐篷",
            "白天和夜晚由不同商人站在这里出售商品"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 六处宝箱与梯子",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
            },
            {
              "label": "Neoseeker · 隐藏入口及下梯交叉核对",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
            }
          ],
          "caution": "商人昼夜替换；不能据此把公会本身筛掉"
        }
      },
      {
        "kind": "hidden",
        "pts": [
          [
            84,
            40
          ],
          [
            86,
            48
          ],
          [
            92,
            52
          ]
        ],
        "label": "镇口第一段楼梯旁隐藏路",
        "route": {
          "from": "镇口楼梯上段",
          "to": "醒神李子篮",
          "steps": [
            "沿通往镇口的楼梯下第一段",
            "检查左侧隐藏通道，进去取箱"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 六处宝箱与梯子",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
            },
            {
              "label": "Neoseeker · 隐藏入口及下梯交叉核对",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
            }
          ],
          "caution": "这里不是楼梯最下方的小隧道"
        }
      },
      {
        "kind": "hidden",
        "pts": [
          [
            90,
            40
          ],
          [
            94,
            46
          ],
          [
            94,
            60
          ]
        ],
        "label": "镇口楼梯底部的小隧道",
        "route": {
          "from": "镇口楼梯底部",
          "to": "还魂橄榄",
          "steps": [
            "到通往克拉克里奇楼梯的底部",
            "检查左侧小隧道，穿过后取箱"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 六处宝箱与梯子",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
            },
            {
              "label": "Neoseeker · 隐藏入口及下梯交叉核对",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
            }
          ],
          "caution": "与楼梯上段的李子篮隐藏路分开寻找"
        }
      },
      {
        "kind": "minor",
        "pts": [
          [
            70,
            28
          ],
          [
            82,
            28
          ]
        ],
        "label": "北行道路至梯口",
        "route": {
          "from": "北行道路",
          "to": "北侧梯口 C",
          "steps": [
            "从存档点附近向北寻找梯子",
            "在梯口选择右侧岩壁隐藏路或向下的梯子"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 六处宝箱与梯子",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
            },
            {
              "label": "Neoseeker · 隐藏入口及下梯交叉核对",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
            }
          ],
          "caution": "梯右隐藏路取头巾；下梯是另一件骨铠"
        }
      },
      {
        "kind": "ladder",
        "pts": [
          [
            82,
            28
          ],
          [
            82,
            40
          ],
          [
            76,
            54
          ]
        ],
        "label": "北侧梯子下到骨铠",
        "route": {
          "from": "北侧梯口 C",
          "to": "梯底骨铠宝箱",
          "steps": [
            "回到存档点北侧梯子",
            "沿梯子下到底部取骨铠"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 六处宝箱与梯子",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
            },
            {
              "label": "Neoseeker · 隐藏入口及下梯交叉核对",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
            }
          ],
          "caution": "与上层道路在图上交叉处不能直接换层"
        }
      },
      {
        "kind": "ladder",
        "pts": [
          [
            16,
            12
          ],
          [
            16,
            26
          ],
          [
            10,
            36
          ],
          [
            10,
            44
          ]
        ],
        "label": "公会南侧平台下梯",
        "route": {
          "from": "商人公会 B",
          "to": "8500叶宝箱",
          "steps": [
            "检查公会营地南面的崖边木平台",
            "沿平台梯子下行到宝箱"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 六处宝箱与梯子",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
            },
            {
              "label": "Neoseeker · 隐藏入口及下梯交叉核对",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
            }
          ],
          "caution": "这是公会南侧梯子，与存档点北侧梯子不同"
        }
      },
      {
        "kind": "minor",
        "pts": [
          [
            16,
            12
          ],
          [
            8,
            10
          ],
          [
            4,
            8
          ]
        ],
        "label": "公会营地向左取精灵石",
        "route": {
          "from": "商人公会 B",
          "to": "雷之精灵石M宝箱",
          "steps": [
            "到商人公会营地",
            "检查营地左边的宝箱，取箱后返回会长处"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 六处宝箱与梯子",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
            },
            {
              "label": "Neoseeker · 隐藏入口及下梯交叉核对",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
            }
          ]
        }
      },
      {
        "kind": "hidden",
        "pts": [
          [
            82,
            28
          ],
          [
            86,
            26
          ],
          [
            90,
            24
          ]
        ],
        "label": "梯口右侧岩壁隐藏路",
        "route": {
          "from": "北侧梯口 C",
          "to": "头巾宝箱",
          "steps": [
            "在梯口检查右侧岩壁中的隐蔽开口",
            "沿隐藏通道到头巾宝箱，取完回到梯口"
          ],
          "caution": "头巾在上层隐藏通道；骨铠需要另从梯口下梯。",
          "sources": [
            {
              "label": "ArrPeeGeeZ · 六处宝箱与梯子",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
            },
            {
              "label": "Neoseeker · 隐藏入口及下梯交叉核对",
              "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
            }
          ]
        }
      }
    ],
    "pois": [
      {
        "kind": "exit",
        "at": [
          98,
          40
        ],
        "to": "crackridge",
        "label": "东口（往克拉克里奇）",
        "lp": "l"
      },
      {
        "kind": "exit",
        "at": [
          72,
          2
        ],
        "to": "west_gravell_wilds",
        "label": "往西格拉维尔荒道",
        "lp": "r",
        "dir": "东北"
      },
      {
        "kind": "exit",
        "at": [
          2,
          64
        ],
        "to": "south_crackridge_wilds",
        "label": "往南克拉克里奇荒道",
        "lp": "r"
      },
      {
        "kind": "guild",
        "at": [
          16,
          12
        ],
        "label": "商人公会（会长）",
        "npc": [
          0
        ],
        "lp": "r"
      },
      {
        "kind": "peddler",
        "at": [
          8,
          14
        ],
        "label": "昼/夜商人",
        "npc": [
          1,
          2
        ],
        "lp": "b"
      },
      {
        "kind": "chest",
        "at": [
          92,
          52
        ],
        "tr": [
          0
        ],
        "lp": "l",
        "note": "检查左侧隐藏通道，进去取箱；图上为攻略相对位置。"
      },
      {
        "kind": "chest",
        "at": [
          94,
          60
        ],
        "tr": [
          1
        ],
        "lp": "r",
        "note": "检查左侧小隧道，穿过后取箱；图上为攻略相对位置。"
      },
      {
        "kind": "chest",
        "at": [
          90,
          24
        ],
        "tr": [
          2
        ],
        "lp": "l",
        "note": "从北侧梯口右侧岩壁隐藏入口取头巾；图上为攻略相对位置。"
      },
      {
        "kind": "chest",
        "at": [
          76,
          54
        ],
        "tr": [
          3
        ],
        "lp": "l",
        "note": "沿梯子下到底部取骨铠；图上为攻略相对位置。"
      },
      {
        "kind": "chest",
        "at": [
          10,
          44
        ],
        "tr": [
          4
        ],
        "lp": "b",
        "note": "沿平台梯子下行到宝箱；图上为攻略相对位置。"
      },
      {
        "kind": "chest",
        "at": [
          4,
          8
        ],
        "tr": [
          5
        ],
        "lp": "l",
        "note": "检查营地左边的宝箱，取箱后返回会长处；图上为攻略相对位置。"
      },
      {
        "kind": "save",
        "at": [
          90,
          38
        ],
        "label": "镇口附近存档点",
        "lp": "t"
      },
      {
        "kind": "stairs",
        "at": [
          82,
          28
        ],
        "label": "存档点北侧梯口",
        "lp": "t"
      }
    ],
    "junctions": [
      {
        "label": "A",
        "at": [
          68,
          36
        ],
        "roads": [
          0,
          1
        ],
        "note": "北行去西格拉维尔荒道，西南继续沿主路；公会在主路更西侧另分台阶。"
      },
      {
        "label": "B",
        "at": [
          16,
          12
        ],
        "labelAt": [
          22,
          10
        ],
        "roads": [
          2,
          3,
          8,
          9
        ],
        "note": "商人公会营地：南侧平台下梯取8500叶，左侧取雷之精灵石，帐篷旁为昼夜商人。"
      },
      {
        "label": "C",
        "at": [
          82,
          28
        ],
        "labelAt": [
          78,
          22
        ],
        "roads": [
          6,
          7,
          10
        ],
        "note": "存档点北侧梯口：右侧隐藏入口取头巾，下梯到骨铠。"
      }
    ],
    "crossings": [
      {
        "at": [
          82,
          38.67
        ],
        "labelAt": [
          58,
          60
        ],
        "over": 0,
        "under": 7,
        "note": "上层主路／下梯不在交叉处换层"
      }
    ],
    "sources": [
      {
        "label": "ArrPeeGeeZ · 六处宝箱与梯子",
        "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_3.html"
      },
      {
        "label": "Neoseeker · 隐藏入口及下梯交叉核对",
        "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Crackridge_Wilds"
      }
    ]
  }
});

OT2.addDetail("wildlands", {
  "crackridge": {
    "theme": "town",
    "size": [100, 70],
    "note": "建在峡谷边的小镇：西口（往西克拉克里奇荒道）进来是旅店与入口楼梯，镇内大道向东经过中段广场、武器防具店、道具店后出东口通往废弃道路。中段向南的梯子下是学者把守的房屋，再沿梯子下到谷底即通往地神寝床之路；坡下民宅与舞者在东南峡谷边。",
    "zones": [
      { "kind": "pit", "poly": [[0, 60], [30, 56], [52, 60], [70, 54], [100, 52], [100, 70], [0, 70]], "label": "峡谷" },
      { "kind": "cliff", "poly": [[0, 0], [6, 0], [4, 12], [0, 14]] },
      { "kind": "building", "rect": [6, 3, 14, 9], "label": "旅店" },
      { "kind": "building", "rect": [32, 4, 12, 8], "label": "酒馆" },
      { "kind": "building", "rect": [55, 9, 14, 9], "label": "武器防具店" },
      { "kind": "building", "rect": [76, 9, 12, 9], "label": "道具店" },
      { "kind": "plaza", "circle": [50, 28, 5] },
      { "kind": "house", "rect": [30, 46, 10, 8], "label": "学者守的房屋" },
      { "kind": "house", "rect": [68, 38, 10, 7], "label": "坡下民宅" },
      { "kind": "house", "rect": [84, 36, 10, 7] }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 18], [8, 18], [14, 18], [26, 18], [32, 20], [38, 22], [46, 26], [50, 28], [56, 29], [62, 30], [74, 29], [76, 28], [82, 28], [88, 28], [98, 28]], "label": "镇内大道" },
      { "kind": "minor", "pts": [[14, 18], [14, 14]] },
      { "kind": "minor", "pts": [[14, 18], [20, 24]] },
      { "kind": "stairs", "pts": [[26, 18], [28, 26], [30, 32]], "label": "入口附近楼梯" },
      { "kind": "minor", "pts": [[38, 22], [38, 14]] },
      { "kind": "minor", "pts": [[62, 30], [62, 20], [68, 20]] },
      { "kind": "minor", "pts": [[82, 28], [82, 20]] },
      { "kind": "ladder", "pts": [[50, 28], [50, 38]], "label": "南侧梯子" },
      { "kind": "minor", "pts": [[50, 38], [44, 46], [38, 50]], "label": "梯下的房屋" },
      { "kind": "ladder", "pts": [[50, 38], [58, 46], [58, 60], [56, 68]], "label": "下到谷底的梯子" },
      { "kind": "minor", "pts": [[76, 28], [78, 40], [80, 48]], "label": "往峡谷边" },
      { "kind": "minor", "pts": [[78, 40], [74, 42]] }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 18], "to": "west_crackridge_wilds", "label": "西口", "lp": "t" },
      { "kind": "exit", "at": [98, 28], "to": "abandoned_road", "label": "东口（往废弃道路）", "lp": "b" },
      { "kind": "exit", "at": [56, 68], "to": "path_to_bed_of_titan", "label": "往地神寝床之路", "lp": "r" },
      { "kind": "npc", "at": [8, 18], "label": "吉他手", "npc": [0], "lp": "b" },
      { "kind": "inn", "at": [14, 14], "label": "旅店", "lp": "l" },
      { "kind": "npc", "at": [20, 16], "label": "旅店外的女子", "npc": [7], "lp": "t" },
      { "kind": "npc", "at": [20, 24], "label": "年轻男子（夜晚）", "npc": [8], "lp": "l" },
      { "kind": "chest", "at": [26, 28], "tr": [0], "label": "还魂橄榄M（楼梯下）", "lp": "b" },
      { "kind": "npc", "at": [32, 20], "label": "老人", "npc": [1], "lp": "t" },
      { "kind": "tavern", "at": [38, 14], "label": "酒馆", "lp": "r" },
      { "kind": "npc", "at": [46, 26], "label": "中段的男子（夜）", "npc": [2], "lp": "t" },
      { "kind": "npc", "at": [56, 29], "label": "中段的女子（夜）", "npc": [3], "lp": "b" },
      { "kind": "weapon", "at": [62, 20], "label": "武器防具店（士兵）", "npc": [4], "lp": "t" },
      { "kind": "hidden", "at": [68, 20], "tr": [3], "label": "钢之弓（武器店外）", "lp": "b", "note": "夜晚探听中段三位老人中右边的女子后出现。" },
      { "kind": "item", "at": [82, 20], "label": "道具店", "lp": "t" },
      { "kind": "npc", "at": [88, 26], "label": "石匠", "npc": [6], "lp": "t" },
      { "kind": "npc", "at": [74, 29], "label": "可疑商人", "npc": [5], "lp": "b" },
      { "kind": "hidden", "at": [74, 42], "tr": [2], "label": "物攻增强果实L（东侧空房子）", "lp": "l", "note": "探听石匠后出现。" },
      { "kind": "save", "at": [18, 18], "label": "存档点", "lp": "t" },
      { "kind": "npc", "at": [22, 18], "label": "学者（存档点旁）", "npc": [11], "lp": "b" },
      { "kind": "hidden", "at": [17, 21], "tr": [4], "label": "银盾（入口东北小路，大致位置）", "lp": "b", "note": "探听入口的吉他手后出现。" },
      { "kind": "hidden", "at": [11, 16], "tr": [5], "label": "薄暗之花（旅店内）", "lp": "r", "note": "探听存档点旁的学者后出现。" },
      { "kind": "npc", "at": [38, 22], "label": "酒馆内的商人（昼）", "npc": [12], "lp": "b" },
      { "kind": "hidden", "at": [85, 28], "tr": [6], "label": "睡眠粉瓶（北侧空房子旁，大致位置）", "lp": "t", "note": "探听存档点东侧树旁的老人后出现。" },
      { "kind": "hidden", "at": [62, 24], "tr": [7], "label": "石头（道具店与旅店之间，大致位置）", "lp": "r", "note": "探听右边的男孩后出现。" },
      { "kind": "hidden", "at": [78, 40], "tr": [8], "label": "火之精灵石L（东南角房屋外）", "lp": "r", "note": "探听酒馆内的商人后出现。" },
      { "kind": "npc", "at": [78, 46], "label": "男孩（昼）", "npc": [13], "lp": "l" },
      { "kind": "npc", "at": [80, 48], "label": "峡谷边的舞者", "npc": [9], "lp": "r" },
      { "kind": "npc", "at": [44, 46], "label": "学者（需打昏）", "npc": [10], "lp": "r" },
      { "kind": "chest", "at": [38, 50], "tr": [1], "label": "来自地狱尽头（屋内）", "lp": "l" }
    ]
  },
  "path_to_bed_of_titan": {
    "theme": "mountain",
    "size": [70, 100],
    "note": "从克拉克里奇下入口梯：向东支路取活力石榴M。沿峭壁下梯后向西到两部梯子，左梯下去取守护手镯；骑士巨弓在右梯附近，之后从右梯下到存档点，在其右边取火之护符。存档点以南继续下梯到地神寝床。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [24, 0], [8, 14], [4, 40], [0, 50]] },
      { "kind": "cliff", "poly": [[48, 0], [70, 0], [70, 40], [64, 30], [58, 22]] },
      { "kind": "pit", "poly": [[22, 26], [42, 24], [44, 38], [30, 40]] },
      { "kind": "room", "rect": [6, 84, 58, 14] }
    ],
    "paths": [
      { "kind": "ladder", "pts": [[35, 2], [35, 10]], "label": "从克拉克里奇下来的梯子" },
      { "kind": "bridge", "pts": [[35, 10], [20, 18], [14, 28]], "label": "峭壁木架" },
      { "kind": "ladder", "pts": [[14, 28], [14, 38]] },
      { "kind": "bridge", "pts": [[14, 38], [20, 44], [31, 44], [48, 48]], "label": "峭壁木架" },
      { "kind": "ladder", "pts": [[48, 48], [50, 58]], "label": "右梯下到存档点" },
      { "kind": "ladder", "pts": [[50, 58], [48, 69], [48, 79]], "label": "存档点以南下梯" },
      { "kind": "main", "pts": [[48, 79], [43, 86], [35, 94]], "label": "地神寝床" },
      { "kind": "minor", "pts": [[35, 10], [54, 14], [62, 18]] },
      { "kind": "ladder", "pts": [[20, 44], [20, 59]], "label": "左梯下往守护手镯" },
      { "kind": "minor", "pts": [[48, 48], [58, 46]], "label": "右梯上方的骑士巨弓" },
      { "kind": "minor", "pts": [[50, 58], [59, 60]], "label": "存档点右侧（火之护符）" }
    ],
    "pois": [
      { "kind": "exit", "at": [35, 2], "to": "crackridge", "label": "往克拉克里奇", "lp": "r" },
      { "kind": "chest", "at": [62, 18], "tr": [0], "label": "活力石榴M（下来后一直向东）", "lp": "l" },
      { "kind": "chest", "at": [20, 59], "tr": [1], "label": "守护手镯（左梯底）", "lp": "r", "note": "走到两部梯子时，从左梯下去，拿完需原路上梯。" },
      { "kind": "chest", "at": [58, 46], "tr": [2], "label": "骑士巨弓（右梯附近）", "lp": "l", "note": "在下右梯前领取，宝箱不在存档点下方。" },
      { "kind": "save", "at": [50, 58], "label": "存档点（右梯下）", "lp": "b" },
      { "kind": "chest", "at": [59, 60], "tr": [3], "label": "火之护符（存档点右侧）", "lp": "b", "note": "泰拉后期多火属性攻击，务必装备。" },
      { "kind": "danger", "at": [31, 44], "label": "毛蜘蛛出没（弱短剑/斧/杖/冰）", "lp": "r" },
      { "kind": "danger", "at": [48, 69], "label": "吸血蝙蝠、王秃鹫出没", "lp": "r" },
      { "kind": "landmark", "at": [48, 79], "label": "地神寝床入口", "lp": "l" },
      { "kind": "boss", "at": [35, 94], "label": "地神泰拉", "lp": "r" }
    ],
    "sources": [
      { "label": "ArrPeeGeeZ · 泰拉篇（梯子与四个宝箱）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_2.html" },
      { "label": "Game8 · 地神寝床之路宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }
    ]
  },
  "abandoned_road": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从克拉克里奇向东通往落日遗迹：入口稍东有北侧宝箱；石阶旁的拱门支路通往9200叶；剧情后可回到两间小屋的左屋取瓶装噩梦。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [100, 0], [100, 12], [70, 16], [50, 8], [28, 6], [0, 14]] },
      { "kind": "rock", "poly": [[0, 54], [20, 50], [36, 62], [40, 70], [0, 70]] },
      { "kind": "rock", "poly": [[66, 62], [100, 62], [100, 70], [70, 70]] },
      { "kind": "house", "rect": [66, 51, 8, 10], "label": "左屋" },
      { "kind": "house", "rect": [77, 51, 8, 10], "label": "右屋" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 34], [16, 36], [30, 30], [46, 32], [60, 40], [76, 38], [88, 32], [98, 30]], "label": "废弃道路" },
      { "kind": "minor", "pts": [[30, 30], [34, 18], [40, 10]], "label": "入口往东后转北" },
      { "kind": "minor", "pts": [[55, 48], [53, 54], [50, 60]], "label": "穿左侧拱门至宝箱" },
      { "kind": "minor", "pts": [[76, 38], [73, 47], [70, 56]], "label": "两间小屋的左屋" },
      { "kind": "stairs", "pts": [[60, 40], [55, 48]], "label": "往拱门下阶" }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 34], "to": "crackridge", "label": "往克拉克里奇", "lp": "t" },
      { "kind": "exit", "at": [98, 30], "to": "fellsun_ruins", "label": "往落日遗迹", "lp": "t" },
      { "kind": "chest", "at": [40, 10], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [50, 60], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [70, 56], "tr": [2], "lp": "l", "label": "瓶装噩梦", "note": "剧情结束后往西折返回两间小屋，进入左屋。" },
      { "kind": "landmark", "at": [16, 36], "label": "小女孩消失处（剧情）", "lp": "b" },
      { "kind": "npc", "at": [80, 36], "label": "蕾萨（泰米诺斯第3章）", "lp": "b" }
    ],
    "sources": [
      { "label": "ArrPeeGeeZ · 泰米诺斯克拉克里奇篇（废弃道路与落日遗迹）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_17.html" },
      { "label": "Game8 · 废弃道路及遗迹宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }
    ]
  },
  "fellsun_ruins": {
    "theme": "ruins",
    "size": [100, 70],
    "note": "沿入口东侧台阶下到大空地的笔记桌；途中右手边可取活力石榴L。笔记桌西北下阶进入暗道可取元素长袍；桌北走到尽头向右可取翡翠之杖。东侧主路前往壁画，最终章可调查壁画后的圣火。",
    "zones": [
      { "kind": "room", "rect": [2, 20, 26, 29], "label": "入口" },
      { "kind": "room", "rect": [34, 35, 38, 24], "label": "大空地" },
      { "kind": "room", "rect": [76, 23, 22, 15], "label": "壁画之间" },
      { "kind": "room", "rect": [17, 54, 26, 13], "label": "下层暗道" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 32], [12, 32], [24, 31], [32, 28]], "label": "遗迹入口" },
      { "kind": "main", "pts": [[86, 31], [93, 31]], "label": "壁画背后" },
      { "kind": "minor", "pts": [[40, 38], [44, 31]], "label": "东侧台阶旁的宝箱" },
      { "kind": "hidden", "pts": [[39, 51], [33, 59], [22, 60]], "label": "下层暗道（元素长袍）" },
      { "kind": "stairs", "pts": [[47, 43], [43, 45], [39, 51]], "label": "笔记桌西北的下行台阶" },
      { "kind": "minor", "pts": [[55, 50], [56, 32], [56, 16], [67, 16]], "label": "笔记桌北侧尽头向右" },
      { "kind": "stairs", "pts": [[32, 28], [40, 38], [47, 43], [55, 50]], "label": "入口东侧下行台阶" },
      { "kind": "main", "pts": [[55, 50], [65, 49], [77, 41], [86, 31]], "label": "从空地东进通往壁画" }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 32], "to": "abandoned_road", "label": "往废弃道路", "lp": "t" },
      { "kind": "save", "at": [12, 32], "label": "存档点", "lp": "t" },
      { "kind": "chest", "at": [44, 31], "tr": [0], "label": "活力石榴L（东下台阶旁）", "lp": "t" },
      { "kind": "chest", "at": [22, 60], "tr": [1], "label": "元素长袍（下层西南）", "lp": "l" },
      { "kind": "chest", "at": [67, 16], "tr": [2], "label": "翡翠之杖（东北窄路）", "lp": "r" },
      { "kind": "danger", "at": [65, 49], "label": "古代遗物（光兽）、吸血蝙蝠出没", "lp": "b" },
      { "kind": "danger", "at": [24, 31], "label": "傀儡骷髅等", "lp": "b" },
      { "kind": "landmark", "at": [86, 31], "label": "壁画", "lp": "l" },
      { "kind": "shrine", "at": [93, 31], "label": "圣火（最终章后）", "lp": "l" },
      { "kind": "landmark", "at": [55, 50], "label": "笔记桌（剧情）" }
    ],
    "sources": [
      { "label": "ArrPeeGeeZ · 泰米诺斯克拉克里奇篇（废弃道路与落日遗迹）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_17.html" },
      { "label": "Game8 · 废弃道路及遗迹宝箱清单", "url": "https://game8.jp/octopathtraveler2/515216" }
    ]
  }
});

OT2.addDetail("wildlands", {
  "west_gravell_wilds": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "格拉维尔西口出来（东侧）先过第一座吊桥，主路一路向西南通往西克拉克里奇荒道。过桥后向南再沿南边的桥折回，在桥下找到梯子一路下行即进入白色幽谷。村口外是影之少年隐藏事件的地点。6个普通宝箱位置资料只写「宝箱」，为示意。",
    "zones": [
      { "kind": "pit", "poly": [[62, 28], [76, 26], [92, 38], [90, 70], [66, 70], [62, 46]], "label": "深谷" },
      { "kind": "cliff", "poly": [[0, 0], [24, 0], [20, 8], [6, 16], [0, 14]] },
      { "kind": "cliff", "poly": [[0, 66], [20, 62], [44, 66], [48, 70], [0, 70]] },
      { "kind": "rock", "poly": [[56, 0], [72, 0], [74, 14], [60, 16]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 24], [90, 24], [86, 24], [84, 24]], "label": "往格拉维尔" },
      {
        "kind": "bridge",
        "pts": [[84, 24], [70, 24]],
        "label": "第一座吊桥",
        "route": {
          "from": "格拉维尔西口",
          "to": "第一座吊桥西岸岔口",
          "steps": [
            "从格拉维尔西口进入荒道，沿短主路向西",
            "通过第一座吊桥到西岸",
            "去白色幽谷时在此向南，不要继续沿西南主路离开"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 白色幽谷入口",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html"
            }
          ]
        }
      },
      { "kind": "main", "pts": [[70, 24], [60, 22], [50, 22], [42, 26], [34, 30], [26, 36], [20, 44], [10, 54], [2, 62]], "label": "主路" },
      { "kind": "minor", "pts": [[90, 24], [92, 16], [84, 10]], "label": "村口外" },
      { "kind": "minor", "pts": [[70, 24], [66, 32], [66, 38]], "label": "过桥后向南" },
      {
        "kind": "bridge",
        "pts": [[66, 38], [80, 44]],
        "label": "南边的桥（折回）",
        "route": {
          "from": "第一座吊桥西岸岔口",
          "to": "长梯顶部",
          "steps": [
            "从第一座吊桥西端沿岔路向南",
            "通过第二座较小的桥，向东折回深谷上方",
            "下桥后继续前行到长梯顶部"
          ],
          "caution": "第二座桥是进入白色幽谷的关键岔路；西南主路通往西克拉克里奇荒道。",
          "sources": [
            {
              "label": "ArrPeeGeeZ · 第二座桥与长梯",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html"
            }
          ]
        }
      },
      { "kind": "minor", "pts": [[80, 44], [84, 50]] },
      {
        "kind": "ladder",
        "pts": [[84, 50], [78, 58], [74, 68]],
        "label": "桥下的梯子（一路下行）",
        "route": {
          "from": "南侧小桥头长梯顶部",
          "to": "白色幽谷入口",
          "steps": [
            "沿长梯下到下一层",
            "继续走紧接着的第二段梯子",
            "到底后进入白色幽谷"
          ],
          "caution": "需要连续下两段梯子；第一段结束还没有进入迷宫。",
          "sources": [
            {
              "label": "ArrPeeGeeZ · 连续下梯进入白色幽谷",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html"
            }
          ]
        }
      },
      { "kind": "minor", "pts": [[84, 50], [94, 56]] },
      { "kind": "minor", "pts": [[66, 38], [58, 40]] },
      { "kind": "minor", "pts": [[50, 22], [48, 8]] },
      { "kind": "minor", "pts": [[34, 30], [30, 14]] },
      { "kind": "minor", "pts": [[20, 44], [10, 32]] },
      { "kind": "minor", "pts": [[20, 44], [32, 54], [40, 56]] }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 24], "to": "gravell", "label": "往格拉维尔", "lp": "b" },
      { "kind": "exit", "at": [74, 68], "to": "ivory_ravine", "label": "往白色幽谷", "lp": "l" },
      { "kind": "exit", "at": [2, 62], "to": "west_crackridge_wilds", "label": "往西克拉克里奇荒道", "lp": "t" },
      { "kind": "npc", "at": [86, 24], "label": "桥边商人（狩猎委托）", "npc": [0], "lp": "b" },
      { "kind": "boss", "at": [92, 16], "label": "影之少年（隐藏）", "lp": "l", "note": "夜晚在格拉维尔村口外等到黎明，对出现的少年用泰米诺斯「胁迫」触发。" },
      { "kind": "hidden", "at": [84, 10], "tr": [6], "label": "日影之杖", "lp": "t", "note": "击败影之少年后出现。" },
      { "kind": "chest", "at": [48, 8], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [30, 14], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [10, 32], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [40, 56], "tr": [3], "lp": "r" },
      { "kind": "chest", "at": [58, 40], "tr": [4], "lp": "l" },
      { "kind": "chest", "at": [94, 56], "tr": [5], "lp": "l" }
    ]
  },
  "ivory_ravine": {
    "theme": "cave",
    "size": [100, 70],
    "note": "极其黑暗的峡谷迷宫：入口南侧不过吊桥沿左侧楼梯与梯子下去有失落部族之斧；过第一座桥，在第二座桥前沿梯子下去有混乱粉瓶；过第二座桥北侧是暮霭。之后梯子下行到存档点，右侧楼梯到底左侧是巨人之棍，再从码头乘小舟驶向小岛时触发深渊之物战。",
    "zones": [
      { "kind": "pit", "poly": [[44, 0], [56, 0], [58, 30], [46, 34]] },
      { "kind": "pit", "poly": [[66, 0], [80, 0], [80, 38], [68, 38]] },
      { "kind": "water", "poly": [[0, 40], [30, 38], [56, 50], [70, 58], [72, 70], [0, 70]], "label": "谷底水域" },
      { "kind": "rock", "circle": [26, 52, 5] },
      { "kind": "cliff", "poly": [[0, 0], [30, 0], [16, 12], [6, 36], [0, 38]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[40, 2], [40, 14]], "label": "入口" },
      { "kind": "stairs", "pts": [[40, 14], [28, 18]], "label": "左侧楼梯（不过桥）" },
      { "kind": "ladder", "pts": [[28, 18], [22, 30]], "label": "梯子下行" },
      {
        "kind": "bridge",
        "pts": [[40, 14], [58, 16]],
        "label": "第一座吊桥",
        "route": {
          "from": "白色幽谷入口",
          "to": "第二座吊桥前岔口",
          "steps": [
            "从入口梯子向南到第一处分岔",
            "走右侧第一座吊桥向东；左侧下行支路通往失落部族之斧",
            "过桥后到第二座吊桥与下行梯子所在的岔口"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 白色幽谷主路",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html"
            }
          ]
        }
      },
      { "kind": "main", "pts": [[58, 16], [64, 22]] },
      { "kind": "ladder", "pts": [[64, 22], [60, 34]], "label": "第二座桥前的梯子" },
      {
        "kind": "bridge",
        "pts": [[64, 22], [82, 22]],
        "label": "第二座吊桥",
        "route": {
          "from": "第一座吊桥东端岔口",
          "to": "第二座吊桥东岸",
          "steps": [
            "先下岔口旁梯子可取混乱粉瓶，再原路返回",
            "通过第二座吊桥继续主线道路",
            "过桥后北侧可取暮霭，向南下梯前往谷底"
          ],
          "caution": "第二座桥前的梯子通往宝箱，不是前往谷底的路线。",
          "sources": [
            {
              "label": "ArrPeeGeeZ · 第二座桥与宝箱岔路",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html"
            }
          ]
        }
      },
      { "kind": "minor", "pts": [[82, 22], [84, 10]], "label": "过桥后北侧" },
      { "kind": "ladder", "pts": [[82, 22], [88, 32], [86, 42]], "label": "梯子下行" },
      { "kind": "main", "pts": [[86, 42], [74, 50]] },
      {
        "kind": "stairs",
        "pts": [[74, 50], [86, 54], [88, 62]],
        "label": "存档点右侧楼梯",
        "route": {
          "from": "第二座吊桥东岸",
          "to": "谷底水域南岸",
          "steps": [
            "从第二座吊桥东岸向南下梯",
            "继续到暮霭宝箱南侧的存档点，建议在此存档",
            "走存档点右侧楼梯下到谷底",
            "落地后向西到水边；途中西侧宝箱为巨人之棍"
          ],
          "caution": "少女在北侧小岛，必须到码头乘舟；接近小岛会触发深渊之物战。",
          "sources": [
            {
              "label": "ArrPeeGeeZ · 谷底与存档点路线",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html"
            }
          ]
        }
      },
      { "kind": "minor", "pts": [[88, 62], [80, 64]] },
      { "kind": "minor", "pts": [[80, 64], [68, 62]], "label": "码头" },
      {
        "kind": "boat",
        "pts": [[68, 62], [50, 60], [44, 57], [36, 54], [28, 51]],
        "label": "乘小舟驶向小岛",
        "route": {
          "from": "谷底水域南岸码头",
          "to": "北侧少女所在小岛",
          "steps": [
            "在南岸码头乘小舟，向北驶向小岛",
            "途中触发深渊之物战，击败后取得浑浊水晶手镯",
            "继续到小岛，把手镯交给迷路的少女并让她同行"
          ],
          "caution": "Boss 会依次施放灾厄；第六灾厄后需迅速击破或击倒，避免大灾厄造成团灭。",
          "sources": [
            {
              "label": "ArrPeeGeeZ · 小舟、Boss与少女",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_16.html"
            },
            {
              "label": "IGN · 深渊之物等级与弱点",
              "url": "https://www.ign.com/wikis/octopath-traveler-2/Deep_One_and_The_Missing_Girl"
            }
          ]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [40, 2], "to": "west_gravell_wilds", "label": "往西格拉维尔荒道", "lp": "r" },
      { "kind": "chest", "at": [22, 30], "tr": [0], "lp": "l" },
      { "kind": "chest", "at": [60, 34], "tr": [1], "lp": "l" },
      { "kind": "chest", "at": [84, 10], "tr": [2], "lp": "l" },
      { "kind": "save", "at": [74, 50], "label": "存档点", "lp": "l" },
      { "kind": "danger", "at": [58, 16], "label": "古代遗物·黑兵、大鼹鼠、古之大鸟人出没", "lp": "t" },
      { "kind": "chest", "at": [80, 64], "tr": [3], "lp": "t" },
      { "kind": "ship", "at": [68, 62], "label": "小舟", "lp": "b" },
      { "kind": "boss", "at": [44, 57], "label": "深渊之物", "lp": "b" },
      { "kind": "npc", "at": [28, 51], "label": "迷路的少女（小岛）", "npc": [0], "lp": "t" }
    ]
  },
  "gravell": {
    "theme": "village",
    "size": [100, 70],
    "note": "偏远小村：西口进村是存档点，其右侧是讨债人把守的波尔塔家（武器大师）；村道东行经过武器防具店、道具店与旅店，旅店旁的梯子上方平台是志向远大的青年与石英盾宝箱，酒馆在南侧，东口通往达斯克鲁因灵殿之路。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [70, 0], [62, 10], [40, 14], [16, 12], [0, 18]] },
      { "kind": "cliff", "poly": [[0, 60], [30, 62], [50, 66], [54, 70], [0, 70]] },
      { "kind": "building", "rect": [22, 22, 12, 8] },
      { "kind": "building", "rect": [40, 22, 12, 9], "label": "武器防具店" },
      { "kind": "building", "rect": [40, 47, 12, 8], "label": "道具店" },
      { "kind": "building", "rect": [64, 20, 14, 9], "label": "旅店" },
      { "kind": "building", "rect": [60, 49, 14, 9] },
      { "kind": "deck", "rect": [76, 8, 16, 10] },
      { "kind": "house", "rect": [86, 42, 9, 7] }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 40], [10, 40], [20, 40], [26, 40], [40, 38], [46, 38], [54, 38], [68, 36], [76, 35], [82, 34], [98, 32]], "label": "村道" },
      { "kind": "minor", "pts": [[26, 40], [28, 36], [28, 30]], "label": "存档点右侧房屋" },
      { "kind": "minor", "pts": [[26, 40], [28, 46]] },
      { "kind": "minor", "pts": [[46, 38], [46, 33]] },
      { "kind": "minor", "pts": [[54, 38], [54, 30]] },
      { "kind": "minor", "pts": [[46, 38], [46, 44], [52, 44]] },
      { "kind": "minor", "pts": [[68, 36], [70, 31]] },
      {
        "kind": "ladder",
        "pts": [[82, 34], [80, 24], [80, 16]],
        "label": "旅店旁梯子（上坡）",
        "route": {
          "from": "格拉维尔旅店旁村道",
          "to": "上层平台志向远大的青年",
          "steps": [
            "沿村道到旅店东侧的梯口",
            "沿梯子与坡道上到上层平台",
            "在平台上找到志向远大的青年；其身后宝箱为石英盾"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 伸手摘星委托人",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_16.html"
            }
          ]
        }
      },
      { "kind": "minor", "pts": [[80, 16], [86, 12]] },
      { "kind": "minor", "pts": [[68, 36], [68, 44], [66, 48], [70, 54]], "label": "往南侧酒馆" },
      { "kind": "minor", "pts": [[82, 34], [88, 42]] }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 40], "to": "west_gravell_wilds", "label": "西口", "lp": "t" },
      { "kind": "exit", "at": [98, 32], "to": "path_to_duskruin", "label": "东口", "lp": "t" },
      { "kind": "npc", "at": [10, 40], "label": "入口老人/夜晚士兵", "npc": [2, 3], "lp": "b" },
      { "kind": "save", "at": [20, 40], "label": "存档点", "lp": "t" },
      { "kind": "guild", "at": [28, 30], "label": "波尔塔家（武器大师）", "npc": [0], "lp": "l" },
      { "kind": "npc", "at": [28, 36], "label": "讨债人（需打昏）", "npc": [1], "lp": "r" },
      { "kind": "npc", "at": [28, 46], "label": "担忧的母亲（失踪的少女）", "lp": "b" },
      { "kind": "weapon", "at": [46, 33], "label": "武器防具店", "npc": [4], "lp": "l" },
      { "kind": "hidden", "at": [54, 30], "tr": [1], "label": "活力荔枝L（武器店旁）", "lp": "r", "note": "探听入口处穿蓝衣的人后出现。" },
      { "kind": "item", "at": [46, 44], "label": "道具店", "lp": "l" },
      { "kind": "npc", "at": [52, 44], "label": "商店外的男子", "npc": [5], "lp": "r" },
      { "kind": "inn", "at": [70, 31], "label": "旅店", "lp": "l" },
      { "kind": "npc", "at": [76, 35], "label": "阿尔皮欧涅", "npc": [6], "lp": "b" },
      { "kind": "npc", "at": [80, 16], "label": "志向远大的青年", "lp": "l" },
      { "kind": "chest", "at": [86, 12], "tr": [0], "label": "石英盾（青年身后）", "lp": "r" },
      { "kind": "tavern", "at": [66, 48], "label": "酒馆", "lp": "l" },
      { "kind": "hidden", "at": [70, 54], "tr": [2], "label": "魔力果实M（酒馆内）", "lp": "r", "note": "探听右侧最右边的小孩后出现。" },
      { "kind": "npc", "at": [88, 42], "label": "抱玩偶的少年", "npc": [7], "lp": "l" },
      { "kind": "npc", "at": [68, 44], "label": "两名村民（夜晚，伸手摘星）", "lp": "r", "note": "支线要求夜晚打昏旅店南侧这两名村民。" }
    ]
  },
  "path_to_duskruin": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从格拉维尔东行：存档点以东的北侧楼梯通往治愈葡萄串；圆形岔口北边穿岩缝后再右转取古代外套。原路回到圆岔口，从右侧上阶，沿途在第5章夜间向村民强夺黑水晶。继续东行，进灵殿前可从侧路取活力石榴M。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [100, 0], [100, 14], [74, 20], [50, 6], [24, 10], [0, 18]] },
      { "kind": "rock", "poly": [[0, 54], [24, 52], [30, 70], [0, 70]] },
      { "kind": "rock", "poly": [[60, 60], [100, 52], [100, 70], [56, 70]] },
      { "kind": "plaza", "circle": [39, 42, 5], "label": "圆形岔口" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 40], [12, 39], [24, 41], [39, 42]], "label": "格拉维尔到圆岔口" },
      { "kind": "hidden", "pts": [[39, 42], [40, 25], [40, 16], [53, 14]], "label": "圆岔口北侧的岩缝（终点向右）" },
      { "kind": "minor", "pts": [[85, 31], [82, 20], [88, 18]], "label": "灵殿入口前侧路" },
      { "kind": "stairs", "pts": [[39, 42], [51, 38], [60, 30], [74, 34]], "label": "圆岔口向右上阶" },
      { "kind": "stairs", "pts": [[24, 41], [25, 31], [24, 23]], "label": "存档点东侧的北向台阶" },
      { "kind": "main", "pts": [[74, 34], [85, 31], [88, 30], [98, 28]], "label": "上阶后继续东往灵殿" }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 40], "to": "gravell", "label": "往格拉维尔", "lp": "t" },
      { "kind": "exit", "at": [98, 28], "to": "duskruin_shrine", "label": "往达斯克鲁因灵殿", "lp": "t" },
      { "kind": "chest", "at": [53, 14], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [88, 18], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [24, 23], "tr": [2], "lp": "r" },
      { "kind": "npc", "at": [39, 42], "label": "失神的工人（夜晚强夺）", "lp": "b" },
      { "kind": "npc", "at": [60, 30], "label": "失神村民（楼梯上）", "lp": "l" },
      { "kind": "danger", "at": [88, 30], "label": "黑雾（第5章）", "lp": "b" },
      { "kind": "save", "at": [12, 39], "label": "存档点" },
      { "kind": "npc", "at": [74, 34], "label": "信徒（夜晚强夺）" }
    ],
    "sources": [
      { "label": "ArrPeeGeeZ · 奥斯瓦尔德第5章（宝箱岔路与楼层）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_10.html" },
      { "label": "Game8 · 达斯克鲁因灵殿物品清单", "url": "https://game8.jp/octopathtraveler2/517148" }
    ]
  },
  "duskruin_shrine": {
    "theme": "ruins",
    "size": [120, 70],
    "note": "左侧为灵殿，右侧为最深处。入口存档点西南可取橄榄；光束左边的梯子下去可绕岩取项链。走弧形阶梯时进左门取冰之精灵石，梯底分岔往右取25000叶，往左进入最深处。最深处有两座向北的桥，最后一座桥前有存档点；暗之精灵石在过完第二座桥之前的右岔。",
    "zones": [
      { "kind": "room", "rect": [2, 4, 53, 64], "label": "灵殿" },
      { "kind": "room", "rect": [60, 4, 58, 64], "label": "最深处" },
      { "kind": "room", "circle": [28, 22, 5], "label": "圆形房间" },
      { "kind": "pit", "rect": [64, 42, 50, 7] },
      { "kind": "pit", "rect": [70, 14, 44, 6] }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 35], [14, 35], [21, 39], [28, 51], [38, 53]], "label": "灵殿入口到弧形阶梯" },
      { "kind": "minor", "pts": [[14, 35], [11, 44], [7, 50]], "label": "入口存档点西南岔" },
      { "kind": "ladder", "pts": [[21, 39], [21, 31], [18, 27]], "label": "光束左边的梯子" },
      { "kind": "minor", "pts": [[36, 32], [28, 23]], "label": "弧形阶梯中段的左门" },
      { "kind": "minor", "pts": [[44, 29], [46, 36], [50, 39]], "label": "阶梯底部右岔（叶币）" },
      { "kind": "minor", "pts": [[44, 29], [41, 23], [50, 12], [57.5, 18], [57.5, 62], [62, 64], [80, 62], [83, 52]], "label": "左岔通往最深处（两区换图）" },
      { "kind": "main", "pts": [[83, 52], [83, 50]], "label": "最深处至第一座长桥" },
      { "kind": "minor", "pts": [[83, 40], [96, 41], [101, 38]], "label": "第一座桥过后右边" },
      { "kind": "minor", "pts": [[83, 52], [95, 53], [101, 56]], "label": "第一座桥前右边" },
      { "kind": "minor", "pts": [[89, 28], [101, 29], [106, 30]], "label": "第二座桥前小路" },
      { "kind": "minor", "pts": [[90, 18], [98, 20], [106, 19]], "label": "尚未过完第二座桥的右岔" },
      { "kind": "hidden", "pts": [[18, 27], [16, 18], [24, 16]], "label": "梯下往北，再在右手边绕石" },
      { "kind": "stairs", "pts": [[38, 53], [39, 42], [36, 32], [44, 29]], "label": "走下弧形阶梯" },
      { "kind": "bridge", "pts": [[83, 50], [83, 40]], "label": "最深处第一座北行长桥" },
      { "kind": "main", "pts": [[83, 40], [83, 33], [89, 28], [90, 23]], "label": "两座桥之间（含存档点）" },
      { "kind": "bridge", "pts": [[90, 23], [90, 18], [90, 11]], "label": "最深处第二座北行桥" },
      { "kind": "main", "pts": [[90, 11], [90, 6]], "label": "哈维教授前" }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 35], "to": "path_to_duskruin", "label": "灵殿入口", "lp": "t" },
      { "kind": "chest", "at": [7, 50], "tr": [0], "lp": "r" },
      { "kind": "chest", "at": [24, 16], "tr": [1], "lp": "r" },
      { "kind": "chest", "at": [28, 23], "tr": [2], "lp": "r" },
      { "kind": "chest", "at": [50, 39], "tr": [3], "lp": "r" },
      { "kind": "danger", "at": [28, 51], "label": "火/冰残骸等", "lp": "r" },
      { "kind": "stairs", "at": [36, 32], "label": "楼梯", "lp": "b" },
      { "kind": "chest", "at": [101, 38], "tr": [4], "lp": "r" },
      { "kind": "chest", "at": [101, 56], "tr": [5], "lp": "r" },
      { "kind": "chest", "at": [106, 30], "tr": [6], "lp": "r" },
      { "kind": "chest", "at": [106, 19], "tr": [7], "lp": "l" },
      { "kind": "save", "at": [90, 23], "label": "第二座桥前的存档点", "lp": "l" },
      { "kind": "boss", "at": [90, 6], "label": "哈维教授（祭坛）", "lp": "l" },
      { "kind": "save", "at": [14, 35], "label": "入口内存档点" },
      { "kind": "landmark", "at": [25, 45], "label": "光束" }
    ],
    "sources": [
      { "label": "ArrPeeGeeZ · 奥斯瓦尔德第5章（宝箱岔路与楼层）", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_10.html" },
      { "label": "Game8 · 达斯克鲁因灵殿物品清单", "url": "https://game8.jp/octopathtraveler2/517148" }
    ]
  }
});
