OT2.addDetail("brightlands", {
  "new_delsta": {
    "theme": "city",
    "size": [120, 80],
    "note": "花都分主城区（东、中部）与后街（西南）两片：东门通往东新德尔斯塔街道，入口第一段台阶上是酒馆，中央广场向西北经武器防具店、道具店到大剧场，东北是达蒙特宅邸，南侧街道有旅店；西南巷尽头是下水道入口。后街有两条街口，分别接主城西南小巷与剧场街西侧，后街北侧是被水渠环绕的游戏厅（黑蛇老巢）。",
    "zones": [
      { "kind": "room", "rect": [0, 24, 44, 56], "label": "后街" },
      { "kind": "water", "poly": [[2, 24], [8, 24], [10, 25.5], [14, 24], [41, 24], [41, 40], [39, 40], [39, 27], [8, 27], [8, 46], [2, 46]] },
      { "kind": "building", "rect": [10, 28, 21, 12], "label": "游戏厅" },
      { "kind": "building", "rect": [14, 3, 26, 12], "label": "大剧场" },
      { "kind": "building", "rect": [80, 3, 20, 8], "label": "达蒙特宅邸" },
      { "kind": "building", "rect": [102, 13, 12, 7] },
      { "kind": "building", "rect": [60, 14, 10, 6] },
      { "kind": "building", "rect": [42, 22, 9, 6] },
      { "kind": "plaza", "circle": [66, 32, 6], "label": "中央广场" },
      { "kind": "building", "rect": [74, 48, 12, 7] },
      { "kind": "house", "rect": [58, 48, 8, 6] },
      { "kind": "house", "rect": [50, 58, 10, 8] },
      { "kind": "house", "rect": [94, 36, 10, 7] },
      { "kind": "house", "rect": [98, 50, 10, 7] },
      { "kind": "building", "rect": [12, 48, 10, 6] },
      { "kind": "garden", "rect": [2, 60, 12, 10], "label": "黑蛇墓地" },
      { "kind": "building", "rect": [24, 66, 10, 7] }
    ],
    "paths": [
      { "kind": "main", "pts": [[118, 26], [104, 28], [86, 32], [66, 32]] },
      { "kind": "stairs", "pts": [[104, 28], [108, 21]], "label": "入口第一段台阶（酒馆）" },
      { "kind": "minor", "pts": [[108, 21], [116, 20], [116, 12]], "label": "酒馆东侧道路尽头" },
      { "kind": "main", "pts": [[86, 32], [88, 20], [90, 12], [90, 2]], "label": "往达蒙特宅邸" },
      { "kind": "main", "pts": [[66, 32], [60, 24], [52, 18], [40, 18], [27, 17], [27, 2]], "label": "往大剧场（商店街）",
        "route": {"from": "主城区中央街道", "to": "大剧场正门", "steps": ["从店铺间的长台阶向北上行。", "到剧场门前广场后沿正面的石道走到门卫处。"], "sources": [{"label": "水子哥 · 02:22–02:45 从主街经长台阶到大剧场", "url": "https://www.bilibili.com/video/BV1vT4y1h7Ur/?t=142"}]}},
      {"kind": "main", "pts": [[66, 32], [52, 36], [46, 46], [46, 58], [46, 68], [46, 70], [46, 78]], "label": "西南小巷（下水道）"},
      { "kind": "minor", "pts": [[86, 32], [84, 46], [62, 46], [60, 46], [46, 46]], "label": "南侧街道（旅店）" },
      { "kind": "ladder", "pts": [[46, 68], [55, 64]], "label": "梯子上屋顶",
        "route": {"from": "主城区西南下水道支巷", "to": "屋顶治愈葡萄", "steps": ["走到下水道支巷附近，找到沿外墙竖起的梯子。", "爬到上层，向右走到屋顶箱子。"], "sources": [{"label": "水子哥 · 10:30 主城区西南巷外墙梯", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=630"}, {"label": "ArrPeeGeeZ · 新德尔斯塔宝箱走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_25.html"}]}},
      { "kind": "minor", "pts": [[46, 58], [38, 58], [30, 58]], "label": "往后街" },
      {
        "kind": "minor",
        "pts": [[30, 58], [30, 48], [20, 44], [20, 41]],
        "label": "往游戏厅",
        "route": {
          "from": "后街存档点",
          "to": "游戏厅入口",
          "steps": [
            "从后街存档点向北进入窄巷",
            "沿巷道向西北走到水渠旁的游戏厅",
            "进入游戏厅后，夜晚到后方赌桌找荷官"
          ],
          "caution": "游戏厅背后的宝箱走大门左侧码头的水路，不要与大厅入口混淆。",
          "sources": [
            { "label": "ArrPeeGeeZ · 流连于游戏厅的男子", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_13.html" }
          ]
        }
      },
      { "kind": "minor", "pts": [[20, 44], [7, 44]], "label": "游戏厅大门左侧码头" },
      {"kind": "boat", "pts": [[7, 44], [5, 44], [5, 25.5], [10, 25.5]], "label": "乘船绕到游戏厅背后", "smooth": false,
        "route": {"from": "游戏厅大门左侧木码头", "to": "游戏厅背后上岸点", "steps": ["从门前街道向左走到木码头。", "乘小艇向北绕过游戏厅西侧，靠上建筑背后的岸边。"], "sources": [{"label": "DY-Sunflower · 23:25–23:31 从左侧码头划船绕到楼后", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=3&t=1405"}]}},
      {"kind": "stairs", "pts": [[37, 28], [37, 36], [33, 36]], "label": "游戏厅东侧阶梯和宝箱", "smooth": false},
      { "kind": "minor", "pts": [[20, 41], [20, 36], [14, 34]], "label": "游戏厅大厅" },
      { "kind": "minor", "pts": [[20, 36], [24, 36], [28, 31]], "label": "游戏厅东侧金库",
        "route": {"from": "游戏厅大厅", "to": "东侧金库三箱", "steps": ["进大厅后向右走，找到铁栏门前的金库守卫。", "让看守昏厥后进铁栏门，开三个宝箱。"], "sources": [{"label": "Demo 实机 · 00:00–00:16 大厅右侧铁栏门与看守", "url": "https://www.bilibili.com/video/BV1cY411q7Ah/?t=0"}, {"label": "DY-Sunflower · 27:20 金库看守前开门提示", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=3&t=1640"}]} },
      { "kind": "minor", "pts": [[30, 58], [20, 57], [12, 62]], "label": "往墓地" },
      { "kind": "minor", "pts": [[20, 57], [10, 55], [8, 50]], "label": "酒馆左侧小巷" },
      { "kind": "minor", "pts": [[30, 58], [29, 64], [29, 67], [29, 70]], "label": "守卫把守的屋子",
        "route": {"from": "后街存档点", "to": "守卫把守屋内的匕首", "steps": ["到后街中央广场，找守在房门口的人。", "让守卫昏厥后进门，走到屋内左侧开箱。"], "sources": [{"label": "DY-Sunflower · 21:46–22:20 守卫与屋内左侧宝箱", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=3&t=1306"}]} },
      { "kind": "minor", "pts": [[60, 24], [63, 20]] },
      { "kind": "minor", "pts": [[66, 32], [72, 26]], "label": "存档点北侧" },
      { "kind": "minor", "pts": [[27, 17], [18, 19]], "label": "剧场门前" },
      { "kind": "minor", "pts": [[27, 10], [18, 8]], "label": "剧场内" },
      {"kind": "main", "pts": [[30, 58], [35, 50], [43, 43], [43, 26], [40, 18]], "label": "后街北口接剧场街"},
      {"kind": "minor", "pts": [[10, 25.5], [14, 22], [37, 22], [37, 28]], "label": "上岸沿游戏厅背后往东", "smooth": false,
        "route": {"from": "游戏厅背后上岸点", "to": "游戏厅东侧阶梯", "steps": ["从背后上岸后沿建筑背面的窄道一路向东。", "绕到建筑东侧，接箱子旁的短阶。"], "sources": [{"label": "DY-Sunflower · 23:29–23:37 绕到东侧开会心坚果箱", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=3&t=1409"}]}},
      {"kind": "minor", "pts": [[62, 46], [62, 48], [62, 51]], "label": "从旅店左侧进入富家子弟的住宅", "smooth": false,
        "route": {"from": "主城区南街旅店外", "to": "任性的富家子弟", "steps": ["沿南街走到旅店，面向街边房屋时往左走。", "从旁边住宅的正门入内，在屋里与委托人交谈。"], "sources": [{"label": "水子哥 · 支线实机开头", "url": "https://www.youtube.com/watch?v=nmTTIFcpAkY"}, {"label": "游民星空 · 委托人房屋实景", "url": "https://www.gamersky.com/handbook/202303/1572068_45.shtml"}]}}
    ],
    "pois": [
      { "kind": "exit", "at": [118, 26], "to": "eastern_nd_highroad", "label": "东门", "lp": "l", "dir": "东北" },
      { "kind": "exit", "at": [27, 2], "to": "theater_backstage", "label": "大剧场-后台", "lp": "r" },
      { "kind": "exit", "at": [90, 2], "to": "diamante_estate", "label": "宅邸大门", "lp": "r" },
      { "kind": "exit", "at": [46, 78], "to": "underground_waterway", "label": "下水道入口", "lp": "r" },
      { "kind": "tavern", "at": [108, 21], "label": "酒馆", "npc": [13, 19], "lp": "t", "note": "入口第一段台阶上；厨师是支线「招牌菜」委托人，夜晚门外女性可恳求大剧场门票。" },
      { "kind": "chest", "at": [116, 12], "tr": [1], "lp": "l" },
      { "kind": "hidden", "at": [87, 17], "tr": [9], "label": "旅行者斗篷（宅邸门外）", "lp": "l", "note": "情报来自酒馆内的商人。" },
      { "kind": "weapon", "at": [63, 20], "label": "武器防具店", "npc": [0], "lp": "t" },
      { "kind": "item", "at": [48, 20], "label": "道具店", "npc": [5], "lp": "r" },
      { "kind": "save", "at": [70, 35], "label": "存档点", "lp": "b" },
      { "kind": "npc", "at": [72, 26], "label": "画家", "npc": [3], "lp": "r" },
      { "kind": "hidden", "at": [58, 34], "tr": [10], "label": "隐藏道具（主城区）", "lp": "l", "note": "金戒指、毒瓶、长枪（旅店内）、果酱、忘却之花（道具店内）等分散在主城区，需分别向北侧夫人（夜）、观众（夜）、入口商人、青年（夜）探听。" },
      { "kind": "npc", "at": [20, 19], "label": "门卫 / 拉·马尼", "npc": [1, 17], "lp": "b" },
      { "kind": "npc", "at": [38, 20], "label": "可丽饼店 / 观众（夜）", "npc": [14, 11], "lp": "b" },
      { "kind": "npc", "at": [18, 8], "label": "多尔西妮娅", "npc": [16], "lp": "b", "note": "完成支线「保镖贝萝妮卡的后续」后出现在大剧场。" },
      { "kind": "inn", "at": [80, 47], "label": "旅店", "lp": "b" },
      { "kind": "npc", "at": [86, 40], "label": "家庭教师", "npc": [2], "lp": "r" },
      { "kind": "hidden", "at": [74, 45], "tr": [8], "npc": [10], "label": "精灵曲剑（旅店门外）", "lp": "t", "note": "从旅店外的青年（夜）处探听/收买情报后出现。" },
      { "kind": "npc", "at": [68, 47], "label": "贝萝妮卡", "npc": [15], "lp": "b" },
      { "kind": "npc", "at": [56, 46], "label": "三人组", "npc": [4], "lp": "t" },
      { "kind": "chest", "at": [55, 64], "tr": [0], "lp": "r", "note": "下水道入口右侧的梯子爬上屋顶。" },
      { "kind": "save", "at": [30, 58], "label": "后街存档点", "lp": "b" },
      { "kind": "npc", "at": [36, 58], "label": "妓女", "npc": [6], "lp": "t" },
      { "kind": "npc", "at": [29, 64], "label": "后街守卫", "npc": [7], "lp": "r" },
      { "kind": "chest", "at": [29, 70], "tr": [3], "npc": [9], "lp": "r", "note": "守卫把守的妓院内，先让守卫昏厥（如索洛奈夜间「偷袭」）。" },
      { "kind": "tavern", "at": [17, 55], "label": "蒙特雷恩酒馆", "npc": [8], "lp": "t" },
      { "kind": "chest", "at": [8, 50], "tr": [2], "lp": "t", "note": "酒馆左侧小巷，墓地上方尽头。" },
      { "kind": "hidden", "at": [14, 63], "tr": [11], "label": "隐藏道具（后街）", "lp": "b", "note": "尖锋匕首、狙击耳环、扩散剂、睡眠治疗药草，情报分别来自墓地少年、妓院附近女性（夜）、花贩、中央高楼老人。" },
      {"kind": "ship", "at": [7, 44], "label": "码头（乘船）", "lp": "t"},
      { "kind": "chest", "at": [33, 36], "tr": [4], "lp": "b", "note": "从游戏厅大门左侧码头乘船，绕到游戏厅背后上岸，沿楼背窄道向东至栏杆旁的宝箱。" },
      { "kind": "hidden", "at": [14, 34], "tr": [12], "npc": [12, 18], "label": "客人 / 荷官", "lp": "t", "note": "游戏厅内隐藏道具（还魂橄榄、火之精灵石、SP李子）情报来自客人（夜）与总管。" },
      { "kind": "danger", "at": [24, 37], "label": "金库看守", "lp": "b" },
      { "kind": "chest_red", "at": [28, 31], "tr": [5, 6, 7], "label": "金库（3箱）", "lp": "t", "note": "禁忌短剑、物理腰带、40000叶，需先让金库看守昏厥。" },
      { "kind": "npc", "at": [18, 20], "label": "精疲力尽的男性", "lp": "b", "note": "大剧场对面，支线「心累！」委托人；相对位置示意。" },
      { "kind": "npc", "at": [22, 23], "label": "树后的胡搅蛮缠女性", "lp": "r", "note": "让男性疲惫的源头；可击晕她，也可用奇迹石替代。" },
      { "kind": "npc", "at": [62, 51], "label": "任性的富家子弟", "lp": "b", "note": "旅店在南街，委托人在旅店左侧住宅内。带父亲回来后也在屋内交付。" },
      { "kind": "npc", "at": [32, 55], "label": "担心丈夫的妻子", "lp": "b", "note": "后街道路中段，支线「流连于游戏厅的男子」委托人。" },
      { "kind": "npc", "at": [24, 47], "label": "阴郁的老妇人", "lp": "r", "note": "后街通往游戏厅的道路；探查／探听取得「正义的证明」所需「杀手的动机」。相对位置示意。" },
      {"kind": "ship", "at": [10, 25.5], "label": "游戏厅背后上岸点", "lp": "r"}
    ],
    "junctions": [
      {"label": "A", "at": [20, 44], "roads": [9, 10], "note": "朝北进游戏厅，可在厅内找荷官或金库看守；门外向西到码头，绕到背后上岸，沿楼背窄道到东侧取会心坚果。", "labelAt": [14, 47]}
    ],
    "sources": [
      {"label": "ArrPeeGeeZ · 新德尔斯塔游戏厅、码头及宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_25.html"}
    ]
  },
  "underground_waterway": {
    "theme": "dungeon",
    "size": [100, 70],
    "note": "第1章从开场红门前向东取守护戒指，再折向西。在岔口朝南下阶，走桥道跨过水沟，在低处平台左端取治愈葡萄。回主道继续西行，从两名同伴之间的梯子爬上横廊，沿另一架梯子下到看守背后。偷袭后过铁门向北，打完出口前的伏击战才回到新德尔斯塔。第4章从新德尔斯塔进下水道，经铁门沿主道向东，返回开场红门用两把钥匙开门，下梯去废弃街道。",
    "zones": [
      {"kind": "water", "rect": [31, 49, 32, 8], "label": "水沟"},
      {"kind": "room", "rect": [64, 26, 34, 16]},
      {"kind": "deck", "rect": [6, 17, 36, 8], "label": "上层横廊", "labelAt": [44, 17]},
      {"kind": "room", "rect": [29, 55, 27, 11]},
      {"kind": "room", "rect": [70, 14, 28, 18], "label": "红门后（第4章）", "labelAt": [86, 11]},
      {"kind": "wall", "rect": [15, 28, 10, 2]}
    ],
    "paths": [
      {"kind": "main", "pts": [[74, 36], [64, 36]], "label": "开场红门前向西到短阶", "smooth": false, "route": {"from": "开场红门前", "to": "西行短阶顶", "steps": ["从红门前沿靠墙的石道向西，走到向下的短阶。"], "sources": [{"label": "实机 · 幻幻 第1集 08:46–08:51", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=1&t=526"}, {"label": "实机 · 幻幻 第1集 09:55–10:02", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=1&t=595"}]}},
      {"kind": "minor", "pts": [[74, 36], [85, 36], [92, 38]], "label": "开场东侧尽头取守护戒指", "smooth": false, "route": {"from": "开场红门前", "to": "守护戒指宝箱", "steps": ["先向东沿来时的通道走到尽头取箱，再向西折回红门前。"], "sources": [{"label": "ArrPeeGeeZ · 索洛奈第一章下水道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough.html"}]}},
      {"kind": "stairs", "pts": [[48, 43], [48, 49]], "label": "从主通道向南下短阶", "smooth": false, "route": {"from": "西行主通道岔口", "to": "治愈葡萄支路的桥头", "steps": ["在西行主通道的岔口朝南下短阶，接下方桥道。"], "sources": [{"label": "实机 · 幻幻 第1集 10:53–11:02", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=1&t=653"}, {"label": "实机 · DY-Sunflower 第3集 11:13–11:26", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=3&t=673"}]}},
      {"kind": "main", "pts": [[48, 43], [42, 43], [42, 38], [38, 38]], "label": "西行至两名同伴之间的梯口", "smooth": false, "route": {"from": "治愈葡萄岔口", "to": "皮尔洛与斯基拉奇之间的梯口", "steps": ["沿靠墙的下层石道继续往西，找到站在梯子两边的同伴。"], "sources": [{"label": "实机 · 幻幻 第1集 10:58–11:10", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=1&t=658"}, {"label": "实机 · DY-Sunflower 第3集 12:28–12:44", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=3&t=748"}]}},
      {"kind": "ladder", "pts": [[38, 38], [38, 21]], "label": "爬第一架梯到上层横廊", "smooth": false, "route": {"from": "皮尔洛与斯基拉奇之间的梯口", "to": "上层横廊东端", "steps": ["从两名同伴之间爬直梯上去，转进上层横廊。"], "sources": [{"label": "实机 · DY-Sunflower 第3集 12:28–12:44", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=3&t=748"}, {"label": "ArrPeeGeeZ · 索洛奈第一章下水道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough.html"}]}},
      {"kind": "main", "pts": [[20, 38], [20, 31], [20, 9]], "label": "通过看守把守的铁门回新德尔斯塔", "smooth": false, "route": {"from": "看守把守的铁门", "to": "新德尔斯塔出口", "steps": ["索洛奈从背面偷袭看守后，穿过铁门并沿两侧有火把的通道向北走。"], "sources": [{"label": "实机 · 幻幻 第1集 12:32–12:44", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=1&t=752"}, {"label": "实机 · 水子哥 08:18–08:27", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=498"}]}},
      {"kind": "main", "pts": [[74, 36], [74, 20], [84, 20]], "label": "第4章用钥匙打开开场红门", "smooth": false, "route": {"from": "开场红门前", "to": "红门后的梯口", "steps": ["第4章从新德尔斯塔回到开场红门，用蛇父和蛇母的两把钥匙开门。", "进门后沿短廊到尽头的梯口。"], "sources": [{"label": "实机 · 水子哥 08:18–09:15", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=498"}]}},
      {"kind": "main", "pts": [[38, 21], [8, 21]], "label": "沿上层横廊绕过看守", "smooth": false, "route": {"from": "第一架梯顶", "to": "看守另一侧的梯顶", "steps": ["沿横廊跨过铁门所在位置，走到另一端的梯子。"], "sources": [{"label": "实机 · DY-Sunflower 第3集 12:28–12:44", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=3&t=748"}]}},
      {"kind": "ladder", "pts": [[8, 21], [8, 38]], "label": "从第二架梯下到铁门西侧", "smooth": false, "route": {"from": "上层横廊西端", "to": "看守身后", "steps": ["顺第二架梯下到铁门另一侧，转向门前并对看守使用「偷袭」。"], "sources": [{"label": "实机 · DY-Sunflower 第3集 12:28–12:44", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=3&t=748"}]}},
      {"kind": "ladder", "pts": [[84, 20], [84, 27]], "label": "红门后下梯去废弃街道", "smooth": false, "route": {"from": "开场红门后的梯口", "to": "废弃街道", "steps": ["沿红门后尽头的梯子向下，到底后朝通道的亮处走，切换到废弃街道。"], "sources": [{"label": "实机 · 水子哥 09:04–09:15", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=544"}]}},
      {"kind": "bridge", "pts": [[48, 49], [48, 59], [34, 59]], "label": "走下层桥道取治愈葡萄", "smooth": false, "route": {"from": "南岔口台阶下的桥头", "to": "治愈葡萄宝箱", "steps": ["沿桥道越过水沟到下层平台，向左到平台边开箱。", "取箱后从原来的桥道和短阶回到主通道。"], "sources": [{"label": "实机 · 幻幻 第1集 10:53–11:02", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=1&t=653"}, {"label": "实机 · DY-Sunflower 第3集 11:13–11:26", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=3&t=673"}, {"label": "ArrPeeGeeZ · 索洛奈第一章下水道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough.html"}]}},
      {"kind": "main", "pts": [[8, 38], [20, 38]], "label": "沿墙走到看守背后", "smooth": false},
      {"kind": "main", "pts": [[84, 27], [96, 27]], "label": "红门后从梯底去废弃街道", "smooth": false},
      {"kind": "stairs", "pts": [[64, 36], [57, 43], [48, 43]], "label": "从红门一侧下短阶到南岔口", "smooth": false}
    ],
    "pois": [
      {"kind": "landmark", "at": [74, 36], "label": "开场（被追兵包围）", "lp": "b"},
      {"kind": "chest", "at": [92, 38], "tr": [0], "lp": "l"},
      {"kind": "chest", "at": [34, 59], "tr": [1], "lp": "b"},
      {"kind": "stairs", "at": [38, 21], "label": "第一架梯顶", "lp": "r"},
      {"kind": "danger", "at": [20, 38], "label": "看守（偷袭教学）", "lp": "b"},
      {"kind": "danger", "at": [20, 15], "label": "出口埋伏（第1章）", "lp": "l", "note": "第1章过铁门后触发伏击战，战后剧情接新德尔斯塔。第4章从该端折回时沿石道进铁门。"},
      {"kind": "exit", "at": [20, 9], "label": "往新德尔斯塔", "lp": "r", "to": "new_delsta"},
      {"kind": "gate", "at": [74, 20], "label": "开场红门（第4章）", "lp": "t", "note": "和第1章开场是同一扇门。第4章用蛇父与蛇母的钥匙打开。"},
      {"kind": "exit", "at": [96, 27], "label": "往废弃街道", "lp": "l", "to": "deserted_highroad"}
    ],
    "crossings": [
      {"at": [20, 21], "over": 7, "under": 5, "drawBelow": true, "labelAt": [53, 25], "note": "横廊从铁门上方经过"}
    ],
    "sources": [
      {"label": "ArrPeeGeeZ · 索洛奈第一章下水道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough.html"},
      {"label": "实机 · 幻幻 第1集 10:53–11:02", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=1&t=653"},
      {"label": "实机 · 幻幻 第1集 12:39–16:27（出口伏击至回城）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=1&t=759"},
      {"label": "实机 · DY-Sunflower 第3集 12:28–12:44", "url": "https://www.bilibili.com/video/BV1XM4y1d7Pr/?p=3&t=748"},
      {"label": "实机 · 水子哥 08:18–09:15", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=498"}
    ]
  },
  "diamante_estate": {
    "theme": "manor",
    "size": [100, 70],
    "note": "南侧正门通新德尔斯塔，东侧小房间是索洛奈潜入的剧情起点，房门向南有瞭望守卫。沿一楼横廊西行，途中经过入口存档点，厅左侧短岔有叶币。大厅双梯汇到二楼，中间亮灯房有暗之精灵石。由二楼西端绕上北侧走廊，可下短梯取长剑；然后一路向东，经过第二个存档点与行商，东端取李子，北边进到破窗房与皮尔洛交战。",
    "zones": [
      {"kind": "garden", "rect": [38, 58, 33, 10], "label": "正门"},
      {"kind": "room", "rect": [16, 45, 70, 13], "label": "一楼大厅"},
      {"kind": "room", "rect": [10, 27, 80, 13], "label": "二楼走廊"},
      {"kind": "room", "rect": [67, 11, 21, 9], "label": "破窗房"},
      {"kind": "room", "rect": [77, 40, 18, 10], "label": "剧情起点"}
    ],
    "paths": [
      {"kind": "main", "pts": [[51, 67], [51, 55], [51, 49]], "smooth": false},
      {"kind": "minor", "pts": [[51, 55], [24, 55], [24, 48]], "label": "大厅主楼梯左侧", "smooth": false,
        "route": {
          "from": "红毯大厅的楼梯脚",
          "to": "1200叶宝箱",
          "steps": ["沿一楼横廊先到大厅。", "在红毯楼梯脚向西，沿墙走到西侧小间开箱，再返回楼梯。"],
          "sources": [{"label": "水子哥 · 45:45–46:04 大厅西侧宝箱及上楼", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=2745"}]
        }
      },
      {"kind": "stairs", "pts": [[51, 49], [41, 43], [41, 35]], "label": "大厅西侧楼梯", "smooth": false},
      {"kind": "minor", "pts": [[51, 35], [51, 29], [43, 29]], "label": "二楼亮灯房间", "smooth": false,
        "route": {
          "from": "大厅主楼梯上层",
          "to": "亮灯房间的暗之精灵石",
          "steps": ["从大厅登上主楼梯，在上层走廊寻找亮灯的房间。", "进屋取暗之精灵石，再回到走廊继续探索。"],
          "sources": [{"label": "水子哥 · 45:57–46:17 二楼支路与回到主楼梯", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=2757"}, {"label": "桀呐 · 达蒙特宅邸（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      {"kind": "main", "pts": [[41, 35], [20, 35], [16, 35], [16, 21], [29, 21]], "smooth": false, "label": "从二楼西端绕到北侧"},
      {"kind": "stairs", "pts": [[29, 21], [29, 29]], "label": "走下短楼梯", "smooth": false},
      {"kind": "minor", "pts": [[76, 21], [88, 21]], "label": "北侧走廊东端", "smooth": false},
      {"kind": "minor", "pts": [[76, 21], [82, 25]], "smooth": false},
      {"kind": "main", "pts": [[76, 21], [76, 11]], "label": "往 Boss 房", "smooth": false},
      {"kind": "stairs", "pts": [[51, 49], [63, 43], [63, 35]], "label": "大厅东侧楼梯", "smooth": false},
      {"kind": "main", "pts": [[41, 35], [51, 35], [63, 35], [76, 35]], "label": "二楼横廊", "smooth": false},
      {"kind": "main", "pts": [[29, 21], [61, 21], [76, 21]], "label": "北侧走廊通存档点", "smooth": false},
      {"kind": "main", "pts": [[51, 55], [68, 55], [86, 55], [86, 49], [86, 43]], "label": "一楼东侧横廊通潜入起点", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [51, 67], "to": "new_delsta", "label": "正门", "lp": "r"},
      {"kind": "danger", "at": [86, 49], "label": "瞭望守卫（偷袭）", "lp": "l"},
      {"kind": "chest", "at": [24, 48], "tr": [0], "lp": "l"},
      {"kind": "chest", "at": [43, 29], "tr": [1], "lp": "l"},
      {"kind": "landmark", "at": [29, 21], "label": "倒地守卫", "lp": "t"},
      {"kind": "chest_red", "at": [29, 29], "tr": [2], "lp": "l"},
      {"kind": "save", "at": [76, 21], "label": "存档点", "lp": "t"},
      {"kind": "peddler", "at": [82, 25], "label": "行商", "lp": "r"},
      {"kind": "chest", "at": [88, 21], "tr": [3], "lp": "r"},
      {"kind": "boss", "at": [76, 11], "label": "皮尔洛", "lp": "t"},
      {"kind": "save", "at": [68, 55], "label": "一楼存档点", "lp": "b"},
      {"kind": "landmark", "at": [86, 43], "label": "剧情起点", "lp": "t"}
    ]
  },
  "theater_backstage": {
    "theme": "manor",
    "size": [100, 70],
    "note": "东侧由大剧场进入。入口楼梯下面绕到西边回环尽头拿回春果酱；转进上层走廊，沿两段楼梯上到三楼，西侧房间有雷电辟邪符，东侧行人通道去后半区。后半区先可取东边的演出服，再沿右侧楼梯下降，折向西取猎鹰匕首；从下层穿过拱门下方的通道往北到存档点，旁边的梯子上去有葡萄，舞台入口在存档点左边。",
    "zones": [
      {"kind": "room", "rect": [4, 49, 42, 17], "label": "前厅一楼"},
      {"kind": "room", "rect": [6, 30, 38, 13], "label": "前厅二楼"},
      {"kind": "room", "rect": [18, 14, 36, 11], "label": "行人通道"},
      {"kind": "room", "rect": [56, 24, 40, 13], "label": "后台上层"},
      {"kind": "room", "rect": [62, 45, 33, 16], "label": "后台下层"},
      {"kind": "room", "rect": [58, 6, 16, 10], "label": "舞台"}
    ],
    "paths": [
      {"kind": "main", "pts": [[46, 62], [39, 62], [31, 62]], "smooth": false},
      {"kind": "minor", "pts": [[31, 62], [31, 66], [9, 66], [9, 53], [15, 53]], "label": "一直向左（不上楼梯）", "smooth": false,
        "route": {
          "from": "后台入口楼梯前",
          "to": "最西房间的回春果酱",
          "steps": ["进入后台，在第一架楼梯前保持在本层。", "绕到楼梯后面，走进最西侧的房间取箱，再折回楼梯上楼。"],
          "sources": [{"label": "桀呐 · 大剧场后台（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 大剧场后台", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-agneas_25.html"}, {"label": "水子哥 · 30:26–30:34 一楼绕楼梯开回春果酱箱", "url": "https://www.bilibili.com/video/BV1vT4y1h7Ur/?t=1826"}]
        }
      },
      {"kind": "stairs", "pts": [[31, 62], [23, 56], [19, 56], [19, 41]], "label": "入口旁楼梯到前厅二楼", "smooth": false},
      {"kind": "stairs", "pts": [[19, 41], [32, 41], [41, 37], [45, 37], [45, 21]], "label": "前厅二楼沿上层楼梯到三楼", "smooth": false},
      {"kind": "minor", "pts": [[45, 21], [29, 21], [29, 16], [35, 16]], "label": "3F 向左的房间", "smooth": false,
        "route": {"from": "前厅三楼楼梯口", "to": "雷之辟邪符", "steps": ["从一楼经两段转角楼梯到三楼。", "从楼梯顶向左进有壁炉和两扇窗的房间，开房间右侧的宝箱。"], "sources": [{"label": "水子哥 · 30:36–30:50 两段楼梯与雷之辟邪符", "url": "https://www.bilibili.com/video/BV1vT4y1h7Ur/?t=1836"}]}},
      {"kind": "main", "pts": [[45, 21], [52, 21], [56, 25], [62, 32]], "label": "过行人通道进入后台东侧", "smooth": false,
        "route": {"from": "前厅三楼", "to": "后台东侧上层", "steps": ["回到三楼楼梯顶，向右进入行人通道。", "沿剧场上方的弧形走廊走到另一头，进门回到后台上层。"], "sources": [{"label": "水子哥 · 30:51–31:27 穿过行人通道", "url": "https://www.bilibili.com/video/BV1vT4y1h7Ur/?t=1851"}]}},
      {"kind": "minor", "pts": [[62, 32], [69, 32], [80, 32], [90, 32], [90, 27], [84, 27]], "label": "先不下楼，去右侧房间", "smooth": false,
        "route": {"from": "后台东侧上层", "to": "朴素的演出服", "steps": ["沿上层往右走，经过折返楼梯的入口后进最右边的房间。", "到房间左侧的桌旁开箱，再退回楼梯口。"], "sources": [{"label": "水子哥 · 31:27–31:36 上层右侧房间的演出服", "url": "https://www.bilibili.com/video/BV1vT4y1h7Ur/?t=1887"}]}},
      {"kind": "stairs", "pts": [[80, 32], [80, 40], [89, 45], [89, 51], [80, 55], [69, 55]], "label": "右侧楼梯下到后台下层", "smooth": false},
      {"kind": "minor", "pts": [[69, 55], [73, 55], [73, 48]], "label": "下楼后的房间", "smooth": false,
        "route": {"from": "后台右侧楼梯底", "to": "猎鹰匕首", "steps": ["走完两段折返楼梯，到下层后向左。", "进楼梯左边、拱门右边的小房间开箱。"], "sources": [{"label": "水子哥 · 31:37–31:47 折返楼梯与猎鹰匕首", "url": "https://www.bilibili.com/video/BV1vT4y1h7Ur/?t=1897"}]}},
      {"kind": "minor", "pts": [[69, 55], [69, 44], [69, 32], [69, 22], [69, 14]], "smooth": false, "label": "后台下层穿拱门到存档点"},
      {"kind": "ladder", "pts": [[69, 14], [69, 7], [75, 7]], "label": "存档点旁的梯子（取葡萄）", "smooth": false,
        "route": {"from": "后台下层拱门", "to": "治愈葡萄（大）", "steps": ["从匕首房间出来往左到拱门，穿过去继续向北。", "爬存档点旁的道具架梯子，走到平台右边开箱。", "原路下梯，向左从红地毯出口进舞台。"], "sources": [{"label": "水子哥 · 31:49–32:05 存档点旁爬梯开箱与下梯进舞台", "url": "https://www.bilibili.com/video/BV1vT4y1h7Ur/?t=1909"}]}},
      {"kind": "main", "pts": [[69, 14], [59, 14]], "label": "往拉·马尼", "smooth": false},
      {"kind": "minor", "pts": [[39, 62], [39, 55]], "label": "前厅入口北侧短路", "smooth": false},
      {"kind": "minor", "pts": [[19, 41], [8, 41], [8, 36]], "label": "二楼西侧尽头", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [46, 62], "to": "new_delsta", "label": "入口（大剧场）", "lp": "r"},
      {"kind": "chest", "at": [15, 53], "tr": [0], "lp": "t"},
      {"kind": "stairs", "at": [22, 55], "label": "楼梯", "lp": "r"},
      {"kind": "chest", "at": [35, 16], "tr": [1], "lp": "b"},
      {"kind": "chest", "at": [84, 27], "tr": [2], "lp": "r"},
      {"kind": "stairs", "at": [80, 37], "label": "下楼", "lp": "r"},
      {"kind": "chest", "at": [73, 48], "tr": [3], "lp": "r"},
      {"kind": "save", "at": [69, 14], "label": "存档点", "lp": "r"},
      {"kind": "chest", "at": [75, 7], "tr": [4], "lp": "r"},
      {"kind": "boss", "at": [59, 14], "label": "总管拉·马尼", "lp": "l"}
    ],
    "crossings": [
      {"at": [69, 32], "over": 6, "under": 9, "labelAt": [53, 34], "note": "上层走廊跨过下层拱门通道。"}
    ]
  }
});

OT2.addDetail("brightlands", {
  "eastern_nd_highroad": {
    "theme": "field",
    "size": [100, 70],
    "note": "从新德尔斯塔进入街道西端，沿南面陆路向东。靠东口从灯柱和双木桶旁往北转，绕到矮石墙后取铁刃。存档点旁的北路通新德尔斯塔平原，西侧两段支路都通葡萄箱，从下方支路过去要上短石阶。走北侧横路向东，下石阶过木桥，到阿卡尔的风车屋和岸边 700 叶宝箱。北路中段另有木栈台，可在这里登船去西轮敦街道。",
    "zones": [
      {"kind": "water", "poly": [[48, 28], [59, 28], [62, 36], [64, 43], [68, 43], [69, 38], [72, 29], [77, 29], [79, 34], [80, 40], [85, 42], [98, 41], [100, 54], [67, 55], [58, 50], [55, 39], [47, 38]], "label": "水域", "labelAt": [73, 44]},
      {"kind": "deck", "rect": [42, 32, 7, 4]},
      {"kind": "building", "rect": [78, 14, 13, 9], "label": "阿卡尔之家"},
      {"kind": "forest", "rect": [3, 16, 16, 15]},
      {"kind": "forest", "rect": [44, 4, 15, 11]},
      {"kind": "grass", "rect": [40, 51, 28, 9]}
    ],
    "paths": [
      {"kind": "main", "pts": [[2, 65], [20, 65], [39, 65]], "smooth": false},
      {"kind": "main", "pts": [[39, 65], [39, 55], [26, 54], [26, 37], [26, 24], [57, 24], [57, 5]], "label": "往新德尔斯塔平原", "smooth": false,
        "route": {
          "from": "中央路标",
          "to": "新德尔斯塔平原北口",
          "steps": ["从路标转入北上道路", "经过有篝火、货车和箱子的小空地；夜晚可在此找到偷阿尔背包的盗贼", "继续向北即进入新德尔斯塔平原"],
          "sources": [{"label": "桀呐 · 东新德尔斯塔街道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "Siliconera · 旅人的包", "url": "https://www.siliconera.com/how-to-retrieve-the-traveler-als-bag-in-octopath-traveler-2/"}, {"label": "ArrPeeGeeZ · 东新德尔斯塔街道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area.html"}]
        }
      },
      {"kind": "main", "pts": [[39, 65], [66, 65], [95, 65]], "label": "南侧陆路往西轮敦街道", "smooth": false},
      {"kind": "minor", "pts": [[26, 24], [8, 24]], "label": "北路西侧上方支路", "smooth": false},
      {"kind": "minor", "pts": [[57, 24], [68, 24]], "label": "走北侧横路到风车屋前的石阶", "smooth": false,
        "route": {
          "from": "北侧平原路口",
          "to": "阿卡尔之家",
          "steps": ["走北路到平原出口下方的路口。", "从路口沿横路向东，下石阶再过木桥，往北走到风车屋门口。"],
          "sources": [{"label": "水子哥 · 实录 03:30–03:43", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=210"}, {"label": "ArrPeeGeeZ · 发明家位置", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_28.html"}]
        }
      },
      {"kind": "minor", "pts": [[84, 32], [89, 34], [91, 37]], "label": "风车屋前东南侧栏杆旁的 700 叶", "smooth": false},
      {"kind": "minor", "pts": [[66, 65], [66, 59], [60, 56], [55, 56]], "label": "东口前从灯柱和双木桶旁绕到铁刃箱", "smooth": false},
      {"kind": "minor", "pts": [[26, 37], [8, 37], [8, 31]], "label": "北路西侧下方支路到葡萄箱前", "smooth": false},
      {"kind": "minor", "pts": [[26, 37], [38, 34], [49, 34]], "label": "北路往东到登船木栈台", "smooth": false},
      {"kind": "boat", "pts": [[49, 34], [57, 34], [60, 48], [73, 48], [98, 47]], "label": "乘独木舟往西轮敦街道", "smooth": false,
        "route": {
          "from": "北路中段码头",
          "to": "西轮敦街道水上边界",
          "steps": ["从北路中段转东到码头。", "乘独木舟沿水域先向南折，再向东驶出当前地图。"],
          "sources": [{"label": "水子哥 · 实录 01:40–01:50", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=100"}, {"label": "桀呐 · 东新德尔斯塔街道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 东新德尔斯塔街道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area.html"}],
          "mode": "乘独木舟"
        }
      },
      {"kind": "stairs", "pts": [[68, 24], [70, 32]], "label": "去风车屋先下石阶", "smooth": false},
      {"kind": "bridge", "pts": [[70, 32], [79, 32]], "label": "通往风车屋的步行木桥", "smooth": false},
      {"kind": "minor", "pts": [[79, 32], [84, 32], [84, 23]], "label": "过桥后往北到风车屋门口", "smooth": false},
      {"kind": "stairs", "pts": [[8, 31], [8, 24]], "label": "从下方支路上短石阶取葡萄", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [2, 65], "to": "new_delsta", "label": "往新德尔斯塔", "lp": "t"},
      {"kind": "exit", "at": [57, 5], "to": "nd_flats", "label": "往新德尔斯塔平原", "lp": "r"},
      {"kind": "exit", "at": [95, 65], "to": "western_cb_highroad", "label": "往西轮敦街道（陆路）", "lp": "l"},
      {"kind": "landmark", "at": [39, 65], "label": "路标", "lp": "b"},
      {"kind": "chest", "at": [8, 24], "tr": [1], "lp": "t", "note": "树林中的小平台，从北路下方支路向西走到短石阶再上去。"},
      {"kind": "house", "at": [84, 23], "label": "阿卡尔之家（发明家）", "npc": [0], "lp": "t", "note": "过步行木桥后向北进屋，与阿卡尔对话即获得发明家职业证，并接下支线「天才发明家」。"},
      {"kind": "chest", "at": [91, 37], "tr": [2], "lp": "r", "note": "过木桥后，往风车屋前东南侧的岸边栏杆走。"},
      {"kind": "chest", "at": [55, 56], "tr": [0], "lp": "t", "note": "从东口前的灯柱、双木桶旁绕到矮石墙后取箱。"},
      {"kind": "npc", "at": [20, 65], "label": "旅行者阿尔", "npc": [1], "lp": "t", "note": "仅以索洛奈开局时出现，支线「旅人的包」。"},
      {"kind": "danger", "at": [29, 19], "label": "篝火旁的盗贼（夜）", "lp": "r", "note": "货车与箱子旁的小空地；交谈后战斗，弱短剑。位置为相对示意。"},
      {"kind": "save", "at": [41, 65], "lp": "r", "label": "存档点"},
      {"kind": "ship", "at": [49, 34], "lp": "t", "label": "码头"},
      {"kind": "exit", "at": [98, 47], "to": "western_cb_highroad", "lp": "t", "dir": "东", "label": "往西轮敦街道（水路）"}
    ],
    "sources": [{"label": "水子哥 · 实录 02:55–03:43", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=175"}, {"label": "水子哥 · 实录 05:50–06:12", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=350"}, {"label": "桀呐 · 东新德尔斯塔街道（图 34）", "url": "https://www.bilibili.com/opus/788598902476505095"}]
  },
  "nd_flats": {
    "theme": "field",
    "size": [100, 70],
    "note": "南口北上到存档点，向西直达港口。沿存档点以东的回路继续北上，走下方横路到最东端，向南转入石坡旁的空地可取活力石榴。沿上方横路向西可到被遗弃的水路，洞门上方的鸢形盾要先从横路边的矮石墙缺口绕上草坡。夜间黑市在拱门遗迹前，从摊位右侧走到贴墙的直梯，爬上拱墙后向左取熟睡草。",
    "zones": [
      {"kind": "rock", "rect": [7, 20, 13, 11], "label": "洞口下层", "labelAt": [11, 30]},
      {"kind": "rock", "poly": [[17, 13], [32, 11], [38, 14], [36, 18], [26, 20], [21, 18], [17, 19]], "label": "洞顶草坡", "labelAt": [31, 10]},
      {"kind": "rock", "rect": [64, 10, 17, 12], "label": "拱门遗迹", "labelAt": [78, 10]},
      {"kind": "plaza", "circle": [62, 27, 4]},
      {"kind": "grass", "rect": [66, 47, 19, 12]},
      {"kind": "field", "rect": [13, 41, 23, 16]},
      {"kind": "forest", "rect": [83, 7, 12, 15]}
    ],
    "paths": [
      {"kind": "main", "pts": [[48, 68], [48, 55], [54, 55], [59, 52], [59, 41]], "smooth": false},
      {"kind": "main", "pts": [[48, 55], [39, 55], [17, 55], [3, 55]], "label": "往港口", "smooth": false},
      {"kind": "main", "pts": [[17, 26], [24, 26], [43, 26], [59, 26], [72, 26], [78, 26], [97, 25]], "label": "往无人村", "smooth": false},
      {"kind": "minor", "pts": [[17, 26], [17, 21]], "label": "横路西端进阴影处山洞", "smooth": false,
        "route": {
          "from": "平原南侧存档点",
          "to": "被遗弃的水路入口",
          "steps": ["从南口存档点沿回路向北，走到上方横路。", "向西走到横路尽头，进入阴影里的洞口。"],
          "sources": [{"label": "桀呐 · 新德尔斯塔平原（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 被遗弃的水路入口", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_80.html"}]
        }
      },
      {"kind": "minor", "pts": [[43, 26], [39, 23], [34, 17], [27, 15], [20, 16]], "label": "从石墙缺口沿草坡上到洞门上方", "smooth": false,
        "route": {
          "from": "上方横路西段的矮石墙缺口",
          "to": "洞门上方的鸢形盾红箱",
          "steps": ["从黑市沿上方横路往西，找矮石墙之间能上坡的缺口。", "从缺口上草坡，向左绕到高台边的红箱。"],
          "sources": [{"label": "水子哥 · 实录 06:42–06:57", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=402"}, {"label": "桀呐 · 新德尔斯塔平原（图 34）", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      {"kind": "ladder", "pts": [[73, 22], [73, 13]], "label": "爬拱墙正面的直梯", "smooth": false},
      {"kind": "minor", "pts": [[78, 26], [86, 41]], "label": "无人村岔路接下方横路东端", "smooth": false},
      {"kind": "main", "pts": [[17, 55], [17, 41], [24, 41], [59, 41], [86, 41]], "label": "存档点北侧横路", "smooth": false},
      {"kind": "main", "pts": [[24, 41], [24, 26]], "label": "上方横路西侧连接", "smooth": false},
      {"kind": "main", "pts": [[59, 26], [59, 3]], "label": "往冬之地的北口", "smooth": false},
      {"kind": "minor", "pts": [[86, 41], [86, 47], [90, 49]], "label": "横路东端向南到石坡旁的草地", "smooth": false},
      {"kind": "minor", "pts": [[72, 26], [73, 22]], "label": "从摊位右侧走到拱墙梯脚", "smooth": false},
      {"kind": "minor", "pts": [[73, 13], [67, 13]], "label": "拱墙顶沿残砖向左取熟睡草", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [59, 3], "to": "winterlands/southern_cape_cold_snows", "label": "往南科尔德凯普雪道", "lp": "l"},
      {"kind": "exit", "at": [48, 68], "to": "eastern_nd_highroad", "label": "往东新德尔斯塔街道", "lp": "r"},
      {"kind": "exit", "at": [3, 55], "to": "nd_harbor", "label": "往新德尔斯塔港", "lp": "r"},
      {"kind": "exit", "at": [17, 21], "to": "abandoned_waterway", "label": "被遗弃的水路", "lp": "b"},
      {"kind": "exit", "at": [97, 25], "to": "abandoned_village", "label": "往无人村", "lp": "l"},
      {"kind": "save", "at": [45, 55], "label": "存档点", "lp": "b"},
      {"kind": "npc", "at": [52, 55], "label": "商人（白天）", "npc": [2], "lp": "r"},
      {"kind": "shop", "at": [60, 26], "label": "黑市（仅夜晚）", "npc": [0, 1], "lp": "l", "note": "商品随机，切换昼夜可刷新。"},
      {"kind": "chest_red", "at": [20, 16], "tr": [0], "lp": "l", "note": "位置在洞门正上方的草坡高台。从横路石墙缺口绕上去。"},
      {"kind": "chest_red", "at": [67, 13], "tr": [1], "lp": "t", "note": "拱墙顶的残砖旁，从梯顶向左。"},
      {"kind": "chest", "at": [90, 49], "tr": [2], "lp": "l", "note": "沿下方横路走到东端，向南转进石坡旁的空地。"}
    ],
    "sources": [{"label": "水子哥 · 实录 06:12–06:57", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=372"}, {"label": "水子哥 · 实录 09:00–09:23", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=540"}, {"label": "桀呐 · 新德尔斯塔平原（图 34）", "url": "https://www.bilibili.com/opus/788598902476505095"}]
  },
  "nd_harbor": {
    "theme": "port",
    "size": [100, 70],
    "note": "从新德尔斯塔平原向西下石阶，经存档点到港口广场。向北走到海边草坡的大树下取安眠草。广场向西走上方的石码头，可向船夫购票去克拉克雷吉港或兽人之滨。去毒瓶时，从广场向南沿水边下阶，在下方码头左端的木箱旁开箱。",
    "zones": [
      { "kind": "water", "poly": [[0, 0], [100, 0], [100, 12], [90, 14], [74, 18], [66, 22], [57, 22], [46, 26], [39, 32], [37, 50], [35, 65], [36, 70], [0, 70]] },
      { "kind": "deck", "rect": [12, 25, 26, 7] },
      { "kind": "deck", "rect": [12, 60, 23, 7] },
      { "kind": "forest", "rect": [59, 23, 12, 7] },
      { "kind": "house", "rect": [47, 49, 12, 8] },
      { "kind": "grass", "rect": [78, 20, 18, 8] },
      { "kind": "plaza", "circle": [40, 38, 5] }
    ],
    "paths": [
      { "kind": "main", "pts": [[98, 40], [80, 40], [65, 40], [60, 40], [40, 38], [39, 29], [34, 29]], "smooth": false },
      { "kind": "main", "pts": [[34, 29], [24, 29], [18, 29]], "label": "上方石码头", "smooth": false },
      { "kind": "boat", "pts": [[18, 29], [10, 23], [2, 12]], "label": "班轮及自有船的出航方向", "smooth": false,
        "route": {
          "from": "上方石码头的船夫",
          "to": "克拉克雷吉港或兽人之滨",
          "steps": ["走到上方石码头，与大船前的船夫交谈。", "选往克拉克雷吉港的班轮，票价为 2500 叶币。选往兽人之滨的班轮，票价为 1500 叶币。", "买船后从港口登上自己的船可自由出海。"],
          "sources": [{ "label": "水子哥 · P4 上方码头、两个班轮选项与票价 9:32–9:39", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=572" }]
        }
      },
      { "kind": "minor", "pts": [[60, 40], [60, 32], [64, 28]], "label": "北侧海边草坡",
        "route": {
          "from": "港口存档点",
          "to": "树旁的安眠草",
          "steps": [
            "从新德尔斯塔平原进港，下台阶到存档点。",
            "从存档点向北走到树旁，打开安眠草宝箱。"
          ],
          "sources": [
            {
              "label": "水子哥 · P4 下阶到港口、走到海边大树 9:17–9:30",
              "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=557"
            }
          ]
        }
      },
      { "kind": "minor", "pts": [[35, 63], [24, 63], [14, 63]], "label": "下方石码头向西取毒瓶", "smooth": false,
        "route": {
          "from": "港口广场",
          "to": "下方石码头左端的毒瓶",
          "steps": ["从广场沿水边的石阶下到南侧，转向画面左边的短码头。", "沿石码头走到尽头，在木箱与小艇旁开启红金箱。"],
          "sources": [{ "label": "水子哥 · P4 沿水边下阶走到毒瓶箱 9:42–9:49", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=582" }]
        }
      },
      { "kind": "minor", "pts": [[40, 50], [47, 50]], "label": "码头木棚旁", "smooth": false },
      { "kind": "stairs", "pts": [[40, 38], [40, 50], [40, 57], [35, 63]], "label": "沿水边下阶到下方石码头", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [98, 40], "to": "nd_flats", "label": "往新德尔斯塔平原", "lp": "l" },
      { "kind": "ship", "at": [18, 29], "to": "sundering_sea/anchorage_new_delsta", "label": "班轮（付费出航）", "lp": "t", "note": "向船夫购票。去克拉克雷吉港 2500 叶币，去兽人之滨 1500 叶币。" },
      { "kind": "save", "at": [60, 40], "label": "存档点", "lp": "b" },
      { "kind": "chest", "at": [64, 28], "tr": [0], "lp": "r", "note": "由存档点向北到海边草坡，宝箱在大树下。" },
      { "kind": "chest_red", "at": [14, 63], "tr": [1], "lp": "t", "note": "广场沿水边下阶，走到下方石码头的左端。" },
      { "kind": "landmark", "at": [40, 38], "label": "港口广场", "lp": "b" },
      { "kind": "landmark", "at": [47, 50], "label": "码头木棚", "lp": "r" },
      { "kind": "npc", "at": [88, 37], "label": "吉赛尔的剧团", "lp": "t", "note": "白天可见。完成爱格妮娅第5章后，可在东侧港口入口一带见到团长吉赛尔和两位团员。" }
    ],
    "sources": [
      { "label": "水子哥 · P4 进港、两处宝箱和班轮选项 9:17–9:53", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=557" },
      { "label": "Shy夏夏 · 港口左下侧宝箱实景", "url": "https://www.gamersky.com/handbook/202302/1570550_16.shtml" },
      { "label": "新德尔斯塔港角色资料 · 舞娘终章后的剧团", "url": "https://hyperwiki.jp/octra2/map4/area39/" }
    ]
  },
  "abandoned_waterway": {
    "theme": "ruins",
    "size": [120, 70],
    "note": "东口上石阶，在阶顶右侧火把旁取蠕动之根，再向西上到高架水道。水道南支有万病治疗药草，西端下阶再取一箱蠕动之根。由上层分岔下到火把平台，沿左墙暗道到石拱上方开 8000 叶币红金箱。主路绕到东侧，沿格栅右侧的石阶下到东码头，从闸门前水面向西划。西岸上岸可取箱、上阶存档，再折向西上阶到蠢动的大花与冰霜之斧。去瀑布宝箱时，在抵达西岸前从两座台基之间北转，到第三码头上岸，向右穿过遗迹下方。",
    "zones": [
      {"kind": "room", "rect": [14, 4, 66, 17], "label": "上层遗迹"},
      {"kind": "room", "rect": [6, 26, 18, 13], "label": "花妖高台", "labelAt": [14, 28]},
      {"kind": "room", "rect": [68, 23, 48, 30], "label": "火把通道"},
      {"kind": "water", "poly": [[39, 41], [48, 41], [48, 52], [67, 52], [77, 49], [85, 50], [81, 55], [69, 57], [69, 64], [31, 64], [32, 57], [38, 54]], "label": "下层水域", "labelAt": [54, 65]},
      {"kind": "rock", "rect": [39, 34, 7, 5]},
      {"kind": "room", "rect": [33, 36, 7, 9]},
      {"kind": "water", "rect": [83, 31, 3, 7]}
    ],
    "paths": [
      {"kind": "main", "pts": [[115, 60], [115, 44]]},
      {"kind": "minor", "pts": [[115, 37], [117, 35], [117, 32]], "label": "入口阶顶右侧火把旁"},
      {"kind": "main", "pts": [[115, 37], [101, 37], [101, 20], [83, 20], [83, 10]], "label": "入口火把路至上下层分岔"},
      {"kind": "main", "pts": [[83, 10], [65, 10], [35, 10]], "label": "上层西向通道"},
      {"kind": "stairs", "pts": [[35, 10], [32, 15], [32, 20]], "label": "上层最西端下阶取蠕动之根"},
      {"kind": "stairs", "pts": [[83, 10], [74, 15], [74, 29]], "label": "先下斜阶，再沿长阶到火把平台", "smooth": false},
      {"kind": "hidden", "pts": [[74, 29], [70, 31], [64, 31], [60, 27], [55, 27]], "label": "火把平台左墙后的暗道（8000叶）",
        "route": {
          "from": "上层水道旁的楼梯",
          "to": "拱门上方的 8000 叶宝箱",
          "steps": ["从上层走斜阶及长阶，下到火把平台。", "在梯底贴左墙绕进暗道，到第三码头拱门上方的平台取 8000 叶，再从暗道折返。"],
          "sources": [{"label": "哔哩哔哩 · 上层支路、长阶与 8000 叶 06:02–06:50", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=30&t=362"}]
        }
      },
      {"kind": "main", "pts": [[74, 29], [74, 40], [93, 40], [93, 47]], "label": "沿火把东行至水池边楼梯", "smooth": false},
      {"kind": "stairs", "pts": [[93, 47], [93, 53], [88, 54]], "label": "格栅拱门右侧下阶", "smooth": false},
      {"kind": "main", "pts": [[76, 60], [63, 60]], "label": "阶脚沿岸往东码头"},
      {"kind": "minor", "pts": [[27, 57], [20, 57]]},
      {"kind": "boat", "pts": [[63, 60], [42, 60], [42, 57], [32, 57]], "label": "乘船向西到西岸码头",
        "route": {
          "from": "东码头",
          "to": "西岸码头",
          "steps": ["从格栅拱门右侧下石阶，再折向西下到东码头。", "上舟后沿格栅前水面向西，到西岸码头靠泊。去瀑布宝箱时，在抵达西岸前从两座遗迹台基之间的缺口往北划。"],
          "sources": [{"label": "哔哩哔哩 · 东码头与水道分岔 07:22–07:44", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=30&t=442"}],
          "mode": "乘独木舟"
        }
      },
      {"kind": "hidden", "pts": [[46, 42], [49, 40], [49, 35], [74, 35], [85, 35]], "label": "第三码头上岸，向东穿入遗迹下暗道",
        "route": {
          "from": "第三码头",
          "to": "第一道瀑布后的宝箱",
          "steps": ["从水路分岔向北穿过两座台基之间的缺口，在右侧第三码头上岸。", "踏上拱门下的平台，贴北壁向右走进遗迹下方的暗道。", "沿下层干地走到遇到的第一道瀑布，进入水幕后开箱。"],
          "sources": [{"label": "哔哩哔哩 · 第三码头至瀑布宝箱 07:39–07:58", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=30&t=459"}]
        }
      },
      {"kind": "stairs", "pts": [[27, 54], [37, 44]], "label": "西岸向右上到存档平台"},
      {"kind": "stairs", "pts": [[37, 44], [30, 40], [22, 33]], "label": "存档平台折向西再上阶至花妖高台", "smooth": false},
      {"kind": "boat", "pts": [[42, 57], [42, 42], [46, 42]], "label": "水路北支：通往第三码头", "smooth": false},
      {"kind": "minor", "pts": [[65, 10], [65, 22]], "label": "上层向南的独立平台（万病治疗药草）"},
      {"kind": "stairs", "pts": [[115, 44], [115, 37]], "label": "东口向北登石阶"},
      {"kind": "stairs", "pts": [[88, 54], [76, 60]], "label": "平台向西下第二段石阶"},
      {"kind": "minor", "pts": [[32, 57], [27, 57], [27, 54]], "label": "西岸码头往箱子与楼梯的岔口", "smooth": false},
      {"kind": "minor", "pts": [[37, 44], [37, 38]], "label": "平台向北到存档点"},
      {"kind": "minor", "pts": [[22, 33], [16, 33], [9, 33]], "label": "高台上先遇蠢动的大花，西端是冰霜之斧"}
    ],
    "pois": [
      {"kind": "exit", "at": [115, 60], "to": "nd_flats", "label": "入口", "lp": "l"},
      {"kind": "chest", "at": [117, 32], "tr": [0], "label": "蠕动之根（入口阶顶）", "lp": "l"},
      {"kind": "chest", "at": [65, 22], "tr": [1], "lp": "l"},
      {"kind": "chest", "at": [32, 20], "tr": [0], "label": "蠕动之根（高架水道西端）", "lp": "l"},
      {"kind": "stairs", "at": [74, 15], "label": "下到火把平台", "lp": "r"},
      {"kind": "chest_red", "at": [55, 27], "tr": [2], "lp": "l"},
      {"kind": "stairs", "at": [88, 54], "label": "折向西下到东码头", "lp": "b"},
      {"kind": "ship", "at": [32, 57], "label": "西侧上岸点", "lp": "r"},
      {"kind": "chest", "at": [20, 57], "tr": [0], "label": "蠕动之根（西码头附近）", "lp": "l"},
      {"kind": "ship", "at": [46, 42], "label": "第三码头", "lp": "r"},
      {"kind": "chest", "at": [85, 35], "tr": [3], "lp": "t"},
      {"kind": "save", "at": [37, 38], "label": "存档点", "lp": "t"},
      {"kind": "chest_red", "at": [9, 33], "tr": [4], "lp": "b", "note": "击败蠢动的大花后，走到高台西端开红金箱。"},
      {"kind": "boss", "at": [16, 33], "label": "蠢动的大花", "lp": "t"},
      {"kind": "ship", "at": [63, 60], "label": "东侧上船点", "lp": "b"},
      {"kind": "landmark", "at": [86, 50], "label": "水面上方的格栅拱门", "lp": "t", "note": "这是沿水墙的地标。往东码头从格栅右侧走石阶。上舟后沿格栅前的水面向西，去瀑布时再从靠西的两座台基间北转。"}
    ],
    "crossings": [
      {"at": [74, 35], "over": 7, "under": 12, "drawBelow": true, "note": "瀑布暗道与火把通道分层", "labelAt": [89, 29]}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 格栅旁下阶、东码头与西向水路 07:23–07:40", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=30&t=443"},
      {"label": "哔哩哔哩 · 西岸取箱、存档及向西上阶 09:52–10:05", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=30&t=592"},
      {"label": "哔哩哔哩 · 战后在高台西侧取冰霜之斧 13:12–13:20", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=30&t=792"}
    ]
  },
  "abandoned_village": {
    "theme": "village",
    "size": [100, 70],
    "note": "荒废的希尔里克：西口进村即是存档点（玛莱娅在右侧），村口东侧是酒馆，主街向东经旅店到中央广场，靠近马厩的屋内有隐藏扩散剂、东侧放梯凳的屋子住着有家谱的村民，南侧是马厩与杂货店；白天向旅行者取得情报后，可在村子最左侧屋内拾到守护耳环，东北出口上山。",
    "zones": [
      { "kind": "cliff", "poly": [[20, 0], [84, 0], [80, 12], [60, 18], [40, 16], [26, 10]] },
      { "kind": "building", "rect": [4, 18, 10, 8], "label": "最左侧民宅" },
      { "kind": "building", "rect": [24, 30, 10, 7] },
      { "kind": "building", "rect": [40, 26, 10, 7] },
      { "kind": "plaza", "circle": [50, 40, 6], "label": "广场" },
      { "kind": "house", "rect": [58, 28, 10, 7] },
      { "kind": "building", "rect": [52, 49, 10, 6] },
      { "kind": "house", "rect": [70, 42, 10, 7] },
      { "kind": "building", "rect": [34, 52, 14, 8], "label": "马厩" },
      { "kind": "farm", "rect": [6, 52, 20, 12], "label": "荒田" }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 44], [12, 44], [16, 44], [28, 43], [36, 42], [40, 42], [44, 41], [50, 40]] },
      { "kind": "main", "pts": [[50, 40], [52, 40], [56, 40], [66, 40], [80, 30], [88, 18], [96, 4]], "label": "往利菲亚山",
        "route": {"from": "无人村广场", "to": "东侧山道出口", "steps": ["从广场向右，经过东侧民房。", "沿最东的上坡走向村外，换区进入通往利菲亚山的路。"], "sources": [{"label": "实机 · 25:30–25:38 从村广场往东进入山道", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1530"}]}
      },
      { "kind": "minor", "pts": [[12, 44], [10, 30], [9, 27]], "label": "往最左侧民宅",
        "route": {
          "from": "村西入口",
          "to": "最西民宅中的守护耳环",
          "steps": [
            "白天在村北找到旅行者，取得隐藏道具的情报。",
            "回到村西，进入最靠西的房屋，在发光处拾取守护耳环。"
          ],
          "sources": [
            {
              "label": "ArrPeeGeeZ · 无人村与西侧民宅",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_53.html"
            }
          ]
        }
      },
      { "kind": "minor", "pts": [[28, 43], [28, 38]] },
      { "kind": "minor", "pts": [[44, 41], [44, 34]] },
      { "kind": "minor", "pts": [[56, 40], [62, 35]], "label": "马厩附近的屋子" },
      { "kind": "minor", "pts": [[52, 40], [56, 48]] },
      { "kind": "minor", "pts": [[66, 40], [75, 41]], "label": "东侧放梯凳的屋子" },
      { "kind": "minor", "pts": [[40, 42], [41, 52]], "label": "往马厩" }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 44], "to": "nd_flats", "label": "往新德尔斯塔平原", "lp": "t" },
      { "kind": "exit", "at": [96, 4], "to": "path_to_liphia", "label": "往利菲亚山的路", "lp": "l" },
      { "kind": "save", "at": [16, 44], "label": "存档点", "lp": "b" },
      { "kind": "npc", "at": [22, 45], "label": "玛莱娅", "lp": "t", "note": "卡丝蒂第3章：白天对她「打听」进入回忆，之后到广场再次打听。" },
      { "kind": "tavern", "at": [28, 37], "label": "酒馆", "lp": "t", "note": "酒馆老板处可手动开始卡丝蒂第3章。" },
      { "kind": "hidden", "at": [9, 27], "tr": [0], "lp": "r", "note": "先向白天的旅行者取得隐藏道具情报。" },
      { "kind": "inn", "at": [44, 33], "label": "旅店", "lp": "t" },
      { "kind": "npc", "at": [36, 42], "label": "旅行者（白天）", "npc": [1], "lp": "b" },
      { "kind": "hidden", "at": [62, 35], "tr": [1], "lp": "t", "note": "村中央靠近马厩的屋内，情报来自东侧民居的村民。" },
      { "kind": "shop", "at": [56, 48], "label": "杂货店", "lp": "b" },
      { "kind": "npc", "at": [75, 41], "label": "村民（家谱）", "npc": [0], "lp": "r" }
    ]
  },
  "path_to_liphia": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从无人村东侧进山道，经过石块和枯树之间的弯道，再沿山坡向东走到崖边。存档点在洞口前木栅栏旁，进洞后到利菲亚山。山道沿途无宝箱。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [100, 0], [100, 20], [70, 24], [40, 30], [0, 34]] },
      { "kind": "cliff", "poly": [[40, 70], [60, 56], [100, 50], [100, 70]] },
      { "kind": "rock", "rect": [86, 22, 12, 14], "label": "山洞口" },
      { "kind": "grass", "rect": [6, 46, 18, 12] }
    ],
    "paths": [
      { "kind": "main", "pts": [[2, 66], [14, 58], [26, 54], [34, 46]],
        "route": {"from": "无人村东侧出口", "to": "山道第一个弯道", "steps": ["进山道沿石块旁的土路往东，到枯树和倒木附近转弯。"], "sources": [{"label": "实机 · 25:32–25:42 出村，经过山道第一个弯道", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1532"}]}
      },
      { "kind": "main", "pts": [[34, 46], [42, 40], [50, 40]], "label": "上坡" },
      { "kind": "main", "pts": [[50, 40], [62, 38], [72, 34]] },
      { "kind": "main", "pts": [[72, 34], [84, 32], [90, 30]],
        "route": {"from": "山道上坡", "to": "崖边洞口和存档点", "steps": ["沿上坡向东，走到岩壁下的空地。", "存档点在洞口前、临崖木栅栏旁。"], "sources": [{"label": "实机 · 25:46–25:55 东侧上坡和山洞外空地", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1546"}, {"label": "幻幻0v0 · 37:03–37:08 木栅栏旁存档", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=69&t=2223"}]}
      },
      { "kind": "main", "pts": [[90, 30], [98, 30]], "label": "进入山洞",
        "route": {
          "from": "无人村往东的山道",
          "to": "利菲亚山洞口",
          "steps": [
            "从无人村东侧沿山道上行。",
            "这段山道沿途没有宝箱，走到尽头进入洞窟，宝箱从洞内开始。"
          ],
          "sources": [
            {"label": "幻幻0v0 · 37:03–37:13 洞外存档及进入利菲亚山", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=69&t=2223"},
            {
              "label": "ArrPeeGeeZ · 卡丝蒂第三章上山路线",
              "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_63.html"
            }
          ]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [2, 66], "to": "abandoned_village", "label": "往无人村", "dir": "西", "lp": "t" },
      { "kind": "exit", "at": [98, 30], "to": "mount_liphia", "label": "利菲亚山", "dir": "东", "lp": "l" },
      { "kind": "save", "at": [90, 30], "label": "山洞门口存档点", "lp": "b" },
      { "kind": "landmark", "at": [34, 46], "label": "坡下", "lp": "l" },
      { "kind": "landmark", "at": [50, 40], "label": "坡顶", "lp": "t" },
      { "kind": "danger", "at": [62, 38], "label": "危险度30", "lp": "b" }
    ]
  },
  "mount_liphia": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从西口进洞后，上左侧短石阶取扩散剂。回正路向东过木吊桥，在东侧向右下短石阶，再沿梯子下到码头。乘船向西靠岸取还魂橄榄，回船后从木吊桥下往北，在北端码头上岸爬梯，取石榴后沿高处岩道向东回主路。往回下石阶转入岩拱下方的北向步道，取元素守护者。东侧受光的洞口通向 12500 叶所在露台，北侧石阶走到顶后，从出口左边取全体醒神李子，再出洞去山顶。",
    "zones": [
      {"kind": "rock", "rect": [2, 49, 19, 14]},
      {"kind": "water", "poly": [[40, 39], [45, 40], [49, 38], [52, 43], [54, 49], [53, 56], [55, 59], [57, 62], [57, 67], [37, 67], [37, 64], [40, 62], [40, 58], [44, 54], [43, 48]], "label": "桥下水域", "labelAt": [44, 66]},
      {"kind": "snow", "rect": [55, 3, 18, 8], "label": "山顶", "labelAt": [70, 6]},
      {"kind": "cliff", "poly": [[82, 31], [95, 30], [97, 35], [96, 40], [84, 41]], "label": "洞外露台", "labelAt": [89, 40]}
    ],
    "paths": [
      {"kind": "main", "pts": [[2, 57], [20, 57], [32, 57], [32, 48], [41, 48]], "smooth": false},
      {"kind": "stairs", "pts": [[20, 57], [20, 51], [28, 51]], "label": "进洞不远的台阶支路", "smooth": false,
        "route": {"from": "进洞后第一组火把", "to": "短石阶顶的扩散剂", "steps": ["沿洞口主路往右走，在火把旁上左侧的短石阶。", "到小平台开箱，再退回原路。"], "sources": [{"label": "实机 · 26:34–26:41 入口短阶和扩散剂开箱", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1594"}]}
      },
      {"kind": "bridge", "pts": [[41, 48], [51, 48], [57, 48]], "label": "木桥", "smooth": false,
        "route": {"from": "吊桥西端", "to": "吊桥东端", "steps": ["从扩散剂支路回主路继续向东，沿木吊桥过到东侧。"], "sources": [{"label": "实机 · 26:43–26:49 由西向东过木吊桥", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1603"}]}
      },
      {"kind": "ladder", "pts": [[57, 48], [61, 50], [60, 54], [56, 54], [56, 60], [57, 62]], "label": "桥东下短阶及梯子至码头", "smooth": false,
        "route": {"from": "吊桥东端", "to": "东岸码头", "steps": ["过桥后下靠南的短石阶到崖边。", "从火把旁沿长梯下降，走下方平台几步到木码头。"], "sources": [{"label": "实机 · 26:49–26:53 过桥后下石阶、长梯到木码头", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1609"}]}
      },
      {"kind": "boat", "pts": [[57, 62], [49, 62], [40, 62]], "label": "乘船向西到对岸", "smooth": false,
        "route": {"from": "东岸梯下木码头", "to": "西岸木码头", "steps": ["下梯后登船向西，靠到木吊桥另一侧岩台前的短木码头。"], "sources": [{"label": "实机 · 26:52–26:56 划至西岸码头并开箱", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1612"}], "mode": "乘独木舟"}
      },
      {"kind": "minor", "pts": [[40, 62], [36, 62], [36, 58]], "label": "西侧上岸取还魂橄榄", "smooth": false,
        "route": {"from": "西岸码头", "to": "还魂橄榄（特大）", "steps": ["靠木码头上岸，走到码头后的小岩台开箱。"], "sources": [{"label": "实机 · 26:54–26:56 西岸上岸开橄榄箱", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1614"}]}
      },
      {"kind": "main", "pts": [[57, 48], [57, 35], [68, 35]], "smooth": false},
      {"kind": "ladder", "pts": [[45, 40], [40, 40], [40, 32], [40, 27]], "label": "北侧码头爬梯子上崖", "smooth": false,
        "route": {"from": "北端木码头", "to": "长梯上端的岩阶", "steps": ["靠北端码头上岸，沿火把旁的长梯上到岩台。", "往右上短石阶通石榴箱和上层岩道。"], "sources": [{"label": "实机 · 27:11–27:17 北端上岸爬梯和短阶", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1631"}]}
      },
      {"kind": "minor", "pts": [[57, 35], [53, 35], [53, 31], [57, 29], [57, 22]], "label": "东岸下阶后向北穿岩拱", "smooth": false,
        "route": {"from": "东岸通往木吊桥的石阶", "to": "岩拱下的元素守护者", "steps": ["从上层主路沿弯石阶往回下到火把旁。", "朝北穿进上层岩道下的天然岩拱，在尽头开箱。"], "sources": [{"label": "水子哥 · 24:39–24:46 下弯石阶穿岩拱开箱", "url": "https://www.bilibili.com/video/BV1A541117Et/?t=1479"}, {"label": "实机 · 27:26–27:35 岩拱与箱子所在下层", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1646"}]}
      },
      {"kind": "minor", "pts": [[68, 35], [92, 35]], "label": "发光小路通洞外", "smooth": false,
        "route": {"from": "东侧宽石阶脚", "to": "洞外露台的 12500 叶", "steps": ["在宽石阶脚转向右，穿过光照很强的侧洞口。", "沿洞外崖边走到露台尽头开箱。"], "sources": [{"label": "实机 · 27:45–27:54 侧洞口和露台钱箱", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1665"}]}
      },
      {"kind": "main", "pts": [[68, 35], [68, 29], [68, 22], [59, 15], [58, 7]], "label": "往山顶", "smooth": false,
        "route": {"from": "东侧宽石阶脚", "to": "北侧洞口外的山顶", "steps": ["从宽石阶向北上行，沿火把之间的洞道推进。", "最后一处洞口左侧可开李子箱，回主路直行出洞到山顶。"], "sources": [{"label": "实机 · 27:57–28:14 最后石阶、出洞和山顶", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1677"}]}
      },
      {"kind": "boat", "pts": [[49, 62], [49, 48], [49, 40], [45, 40]], "label": "从西侧码头乘船向北到梯子", "smooth": false,
        "route": {
          "from": "木桥下方水域的西侧码头",
          "to": "北侧梯子与活力石榴",
          "steps": ["过木桥后从桥南侧下梯，乘船向西靠岸取还魂橄榄。", "从西侧码头重新登船，向北从木吊桥下划过，在水道尽头的木码头上岸。沿梯子和短石阶上去取石榴，继续沿高处向东回主路。"],
          "mode": "乘独木舟",
          "sources": [{"label": "实机 · 27:07–27:20 从木吊桥下划过，上岸开石榴箱", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1627"}, {"label": "桀呐 · 利菲亚山（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 利菲亚山桥下航线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_63.html"}]
        }
      },
      {"kind": "minor", "pts": [[40, 27], [48, 27], [55, 27], [55, 29], [68, 29]], "label": "崖上通道向东接回主路", "smooth": false,
        "route": {"from": "北端长梯顶", "to": "东侧主路石阶", "steps": ["从石榴所在的崖道继续往右，沿岩拱上方横过低路。", "在东头接回靠近光亮侧洞口的主路。"], "sources": [{"label": "实机 · 27:20–27:27 石榴岔道回到东岸石阶", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1640"}]}
      },
      {"kind": "minor", "pts": [[48, 27], [48, 31]], "label": "梯子上方石榴宝箱", "smooth": false,
        "route": {"from": "北端长梯上方的短石阶", "to": "活力石榴宝箱", "steps": ["上短石阶后往右，转到崖边的小支台开箱。"], "sources": [{"label": "实机 · 27:15–27:20 崖上石榴箱", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1635"}]}
      },
      {"kind": "minor", "pts": [[59, 15], [53, 15]], "label": "出洞前向左取全体醒神李子", "smooth": false,
        "route": {"from": "山顶洞口内的最后岔路", "to": "恢复全体 SP 的李子", "steps": ["到最后一处透光的北洞口，向左走到火把旁的小平台。", "开箱后退回洞口，向北出洞。"], "sources": [{"label": "实机 · 28:04–28:11 开李子箱后上山顶", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=40&t=1684"}]}
      }
    ],
    "pois": [
      {"kind": "exit", "at": [2, 57], "to": "path_to_liphia", "label": "洞口", "dir": "西", "lp": "t"},
      {"kind": "chest", "at": [28, 51], "tr": [0], "lp": "r"},
      {"kind": "ship", "at": [57, 62], "label": "东岸梯下码头", "lp": "r"},
      {"kind": "landmark", "at": [46, 48], "label": "木吊桥", "lp": "t"},
      {"kind": "chest", "at": [36, 58], "tr": [1], "lp": "t"},
      {"kind": "chest", "at": [48, 31], "tr": [2], "lp": "r"},
      {"kind": "chest", "at": [57, 22], "tr": [3], "lp": "l", "note": "从东岸弯石阶脚向北穿天然岩拱，走到下层尽头。"},
      {"kind": "chest", "at": [92, 35], "tr": [4], "lp": "l"},
      {"kind": "chest", "at": [53, 15], "tr": [5], "lp": "l"},
      {"kind": "landmark", "at": [58, 7], "label": "山顶（紫色之雨源头）", "lp": "r"},
      {"kind": "ship", "at": [40, 62], "label": "西侧上岸点", "lp": "b"},
      {"kind": "ship", "at": [45, 40], "label": "北侧梯子下的上岸点", "lp": "r"}
    ],
    "crossings": [
      {"at": [49, 48], "over": 2, "under": 11, "labelAt": [33, 42], "drawBelow": true, "note": "乘船从木吊桥下方通过。"},
      {"at": [57, 29], "over": 12, "under": 8, "labelAt": [71, 24], "drawBelow": true, "note": "元素守护者在岩拱下方步道。"}
    ]
  }
});

OT2.addDetail("brightlands", {
  "western_cb_highroad": {
    "theme": "field",
    "size": [100, 70],
    "note": "西通东新德尔斯塔街道，东通南轮敦街道，两端都有陆路和水路出口。从西陆口沿铺石路向东，先见木路牌和北岔，再到存档点和南侧石桥。过石桥后从黄色树旁向北上坡，抵达弧形木栏平台，取混乱治疗药草。木路牌的北岔通北桥，过桥后向西下到草台可取恢复全体 SP 的李子，北行通纹之地。回到北桥南端，可沿右手石阶下到中央码头。乘船绕过水中浅石到对岸，沿北岸绕到岩壁西侧取羽毛帽；沿水路向南穿南侧石桥，则到噬船之口。",
    "zones": [
      {"kind": "water", "poly": [[10, 31], [65, 31], [78, 31], [81, 36], [70, 39], [68, 43], [100, 43], [100, 49], [69, 49], [69, 69], [62, 69], [62, 49], [10, 49], [10, 45], [1, 45], [1, 39], [10, 39]], "label": "水域", "labelAt": [67, 61]},
      {"kind": "rock", "rect": [65, 20, 23, 9], "label": "遮住小路的岩壁", "labelAt": [72, 21]},
      {"kind": "grass", "rect": [5, 53, 43, 12]},
      {"kind": "forest", "rect": [20, 5, 18, 12]},
      {"kind": "grass", "poly": [[16, 35], [60, 35], [61, 42], [60, 44], [16, 44], [12, 41]]}
    ],
    "paths": [
      {"kind": "main", "pts": [[2, 60], [22, 60], [37, 59], [37, 53], [49, 53], [55, 53], [61, 53]], "smooth": false},
      {"kind": "bridge", "pts": [[61, 53], [65, 53], [69, 53]], "label": "南侧桥（桥下去噬船之口）", "smooth": false},
      {"kind": "main", "pts": [[37, 53], [29, 53], [29, 41], [43, 41], [43, 38]], "smooth": false},
      {"kind": "bridge", "pts": [[43, 38], [43, 33], [43, 29]], "label": "北侧桥（北去纹之地）", "smooth": false},
      {"kind": "main", "pts": [[69, 53], [74, 57], [79, 60], [91, 60], [97, 59]], "smooth": false},
      {"kind": "main", "pts": [[43, 29], [43, 25], [43, 18], [75, 18], [75, 4]], "label": "往纹之地", "smooth": false},
      {"kind": "minor", "pts": [[43, 25], [36, 25], [29, 20]], "label": "北桥后向西下到草台", "smooth": false,
        "route": {
          "from": "北桥以北的石路",
          "to": "恢复全体 SP 的李子宝箱",
          "steps": ["从北桥北端沿石阶走到上方石路，转向左侧。", "从石路边下到绿色棚子前方较低的草台，找到树旁的宝箱。"],
          "sources": [{"label": "水子哥 · 北桥北侧下到草台开箱（01:03–01:09）", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=63"}]
        }
      },
      {"kind": "minor", "pts": [[79, 60], [79, 54], [85, 52]], "label": "南桥以东，从黄色树旁北上，到弧形木栏平台", "smooth": false,
        "route": {
          "from": "南侧石桥东边的铺石主路",
          "to": "混乱治疗药草宝箱",
          "steps": ["从存档点向东过南侧石桥", "沿主路到黄色树旁，从岔口向北上坡", "在弧形木栏围出的平台取宝箱，回主路后可继续向东"],
          "sources": [{"label": "实机 · 西口、路牌与石桥（第48集 00:48–01:09）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=48&t=48"}, {"label": "实机 · 上岔路取药草（第48集 03:16–03:32）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=48&t=196"}]
        }
      },
      {"kind": "stairs", "pts": [[43, 41], [51, 43], [55, 44], [57, 44]], "label": "北桥南端右侧下阶到中央码头", "smooth": false,
        "route": {
          "from": "北桥南端",
          "to": "中央码头",
          "steps": ["走到北桥南面的铺石岔口，转到桥东侧的短石阶。", "下阶后顺着低处的弧形木栏，走到带灯的木码头。"],
          "sources": [{"label": "水子哥 · 北桥桥面转下阶到木码头（01:10–01:15）", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=70"}]
        }
      },
      {"kind": "boat", "pts": [[57, 44], [65, 44], [65, 33], [78, 33]], "label": "中央码头渡水到北岸码头", "smooth": false,
        "route": {
          "from": "中央码头",
          "to": "北岸木码头",
          "steps": ["在中央码头乘独木舟，绕过水面露出的浅石向北划。", "在岩壁下带灯的木码头靠岸，走道路 16 离开水边。"],
          "sources": [{"label": "水子哥 · 乘舟绕浅石到对岸（01:14–01:19）", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=74"}]
        }
      },
      {"kind": "hidden", "pts": [[81, 29], [81, 25], [65, 25]], "label": "从岩壁后向西穿过窄路", "smooth": false,
        "route": {
          "from": "北岸岩壁脚",
          "to": "岩壁西侧草台",
          "steps": ["从码头上岸走到岩壁脚，贴着岩壁向左穿过被遮住的窄路。", "走出遮挡后沿道路 17 到木料堆旁的宝箱。"],
          "sources": [{"label": "水子哥 · 北岸上岸后绕岩壁取羽毛帽（01:18–01:25）", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=78"}]
        }
      },
      {"kind": "boat", "pts": [[57, 44], [65, 44], [65, 47], [65, 53], [65, 68]], "label": "南下穿过桥下", "smooth": false,
        "route": {
          "from": "中央码头",
          "to": "噬船之口入口",
          "steps": ["从两座桥之间的中央码头乘船。", "到水路交会处向南，从南侧桥下穿过。", "继续向南，从地图南端驶出进入噬船之口。"],
          "caution": "洞口没有单独的陆上入口；不要在北行对岸码头下船。",
          "sources": [{"label": "实机 · 从中央码头前向南穿石桥（第115集 03:38–04:13）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=115&t=218"}, {"label": "桀呐 · 西轮敦街道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      {"kind": "boat", "pts": [[2, 42], [13, 42], [13, 33], [43, 33], [65, 33]], "label": "西侧水上出口与北水道", "smooth": false},
      {"kind": "boat", "pts": [[13, 42], [13, 46], [13, 47], [65, 47]], "label": "西侧水上出口与南水道", "smooth": false},
      {"kind": "boat", "pts": [[65, 44], [65, 47], [98, 46]], "label": "东侧水上出口往南轮敦街道", "smooth": false},
      {"kind": "minor", "pts": [[78, 33], [81, 30], [81, 29]], "label": "北岸码头上岸到岩壁脚", "smooth": false},
      {"kind": "minor", "pts": [[65, 25], [59, 25]], "label": "岩壁西侧草台取羽毛帽", "smooth": false,
        "route": {
          "from": "窄路西口",
          "to": "羽毛帽宝箱",
          "steps": ["从岩壁后走出来，向左到堆木料的草台开箱。", "取完沿岩壁窄路返回北岸码头。"],
          "sources": [{"label": "水子哥 · 羽毛帽开箱后返回码头（01:21–01:27）", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=81"}]
        }
      }
    ],
    "pois": [
      {"kind": "exit", "at": [2, 60], "to": "eastern_nd_highroad", "label": "往东新德尔斯塔街道（陆路）", "lp": "b"},
      {"kind": "exit", "at": [97, 59], "to": "southern_cb_highroad", "label": "往南轮敦街道（陆路）", "lp": "l"},
      {"kind": "exit", "at": [75, 4], "to": "crestlands/eastern_flamechurch_pass", "label": "往东弗拉姆教堂山道", "lp": "r"},
      {"kind": "exit", "at": [65, 68], "to": "ships_maw", "label": "往噬船之口（乘船）", "lp": "r"},
      {"kind": "save", "at": [55, 53], "label": "存档点", "lp": "b"},
      {"kind": "chest", "at": [29, 20], "tr": [0], "lp": "r"},
      {"kind": "chest", "at": [85, 52], "tr": [2], "lp": "t"},
      {"kind": "ship", "at": [57, 44], "label": "中央码头", "lp": "l"},
      {"kind": "ship", "at": [78, 33], "label": "北岸木码头", "lp": "r"},
      {"kind": "chest", "at": [59, 25], "tr": [1], "lp": "b", "note": "北岸靠泊后，穿过岩壁后的窄路，在西侧草台的木料堆旁开箱。"},
      {"kind": "npc", "at": [29, 41], "label": "微笑的女性（夜）", "npc": [0], "lp": "l"},
      {"kind": "exit", "at": [2, 42], "to": "eastern_nd_highroad", "label": "往东新德尔斯塔街道（水路）", "dir": "西", "lp": "b"},
      {"kind": "exit", "at": [98, 46], "to": "southern_cb_highroad", "label": "往南轮敦街道（水路）", "dir": "东", "lp": "t"},
      {"kind": "landmark", "navigation": "signpost", "at": [37, 53], "label": "木路牌", "lp": "t"}
    ],
    "crossings": [
      {"at": [65, 53], "labelAt": [57, 60], "over": 1, "under": 11, "drawBelow": true, "note": "南侧桥下水路"},
      {"at": [43, 33], "labelAt": [33, 31], "over": 3, "under": 12, "drawBelow": true, "note": "北侧桥下水路"},
      {"at": [29, 47], "labelAt": [21, 50], "over": 2, "under": 13, "drawBelow": true, "note": "陆路跨水道"}
    ]
  },
  "ships_maw": {
    "theme": "cave",
    "size": [120, 88],
    "note": "从洞口沿 03 乘舟进洞，在第一码头上岸。入口西侧水岔可靠另一座码头，取恢复SP的李子（大）。沿 01 陆路下两段石阶，经火把平台到 02 码头换船；上岸后沿 07 到存档点。04 是存档点旁梯子，05 上层陆路向右通 13500 叶；取鱼饵则从上层码头沿 06 渡过水池，到小屋岸边上岸。下层水域可向南靠岸取寂静之盾，向东可到德鲁斯塔鱼出没处及石英杖的北岸码头。",
    "zones": [
      { "kind": "water", "poly": [[56, 0], [64, 0], [64, 15], [54, 20], [42, 25], [33, 31], [25, 31], [20, 26], [16, 25], [16, 16], [18, 14], [27, 13], [35, 16], [45, 12], [56, 10]] },
      { "kind": "rock", "rect": [6, 14, 9, 9] },
      { "kind": "room", "rect": [52, 3, 64, 42], "label": "上层平台", "labelAt": [111, 7] },
      { "kind": "building", "rect": [69, 6, 12, 10], "label": "小屋" },
      { "kind": "water", "poly": [[67, 15], [82, 15], [84, 30], [76, 35], [66, 35], [66, 26]] },
      { "kind": "water", "poly": [[20, 55], [28, 54], [33, 59], [45, 59], [54, 60], [58, 64], [66, 67], [72, 70], [67, 73], [58, 73], [42, 69], [28, 69], [20, 65]] },
      { "kind": "water", "poly": [[8, 69], [22, 66], [40, 67], [56, 66], [72, 70], [92, 68], [112, 72], [119, 67], [119, 81], [112, 83], [92, 82], [72, 81], [56, 80], [48, 81], [40, 79], [24, 76], [8, 78]], "label": "水域", "labelAt": [22, 72] },
      { "kind": "rock", "rect": [42, 82, 12, 5] },
      { "kind": "rock", "rect": [108, 62, 10, 9] }
    ],
    "paths": [
      { "kind": "main", "pts": [[30, 30], [32, 36], [27, 40], [26, 47], [29, 51], [26, 55], [22, 58]], "badgeAt": [32, 36], "label": "第一码头到 02 换船点", "smooth": false,
        "route": {
          "from": "洞口内第一码头",
          "to": "下层火把旁码头",
          "steps": ["上岸后沿弯曲岩台走到第一段石阶", "过火把平台后继续下第二段石阶", "到下层火把旁的带灯木码头，沿 02 换船"],
          "sources": [{"label": "实机 · 入口靠泊及下两段石阶（第115集 05:47–06:13）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=115&t=347"}]
        }
      },
      {
        "kind": "boat",
        "pts": [[22, 58], [24, 64], [40, 64], [54, 62], [58, 67], [62, 69]],
        "badgeAt": [22, 58],
        "label": "水路：02 换船至 07 下方上岸点",
        "route": {
          "from": "02 换船点",
          "to": "07 下方上岸点",
          "steps": [
            "在 02 处自动换船",
            "沿水域行进至 07 下方的上岸点",
            "上岸后沿 07 陆路前往存档点"
          ]
        }
      },
      { "kind": "boat", "pts": [[60, 2], [60, 13], [50, 18], [40, 24], [30, 30]], "badgeAt": [60, 13], "label": "洞口水路，中途西岔往入口宝箱岸边" },
      {
        "kind": "ladder",
        "pts": [[64, 60], [64, 45]],
        "label": "存档点旁梯子",
        "route": {
          "from": "存档点",
          "to": "右上方的上层岔路",
          "steps": [
            "从 01 沿陆路到 02，换船后在 07 下方上岸，再沿 07 到存档点",
            "保存后爬旁边的梯子，沿右侧陆路取红箱13500叶",
            "找鱼饵则到北侧码头，穿过中间水池进入小屋"
          ],
          "sources": [
            { "label": "实机 · 爬梯取钱及乘船进小屋（第115集 08:23–09:49）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=115&t=503" },
            { "label": "ArrPeeGeeZ · 存档点岔路", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_64.html" }
          ]
        }
      },
      { "kind": "minor", "pts": [[64, 45], [64, 38], [70, 34], [84, 38], [100, 35], [108, 28], [105, 20]], "label": "上层右侧陆路：通往13500叶" },
      {
        "kind": "boat",
        "pts": [[70, 34], [70, 28], [75, 24], [75, 16]],
        "label": "穿过中间水池往小屋",
        "route": {
          "from": "上层北侧码头",
          "to": "老钓鱼迷的小屋",
          "steps": [
            "从梯子上方的北侧码头乘船",
            "向北穿过中间水池到对岸",
            "进入小屋，从老钓鱼迷处取得特制鱼饵"
          ],
          "sources": [
            { "label": "IGN · 特制鱼饵", "url": "https://www.ign.com/wikis/octopath-traveler-2/A_Devilishly_Delicious_Dish" }
          ]
        }
      },
      { "kind": "minor", "pts": [[62, 69], [60, 63], [60, 59], [64, 60]], "label": "陆路：07 下方上岸点至存档点" },
      {
        "kind": "boat",
        "pts": [[62, 69], [62, 75], [76, 75], [90, 76], [100, 79], [108, 76], [112, 72]],
        "label": "下方水域：向东通往石英杖与鱼影",
        "route": {
          "from": "存档点下方码头",
          "to": "东部鱼影水域",
          "steps": [
            "取得鱼饵后回存档点，从下方码头乘船进入水域",
            "沿水域向东航行，可靠北岸登陆开启石英杖宝箱",
            "继续到附近巨大鱼影处，使用鱼饵挑战德鲁斯塔鱼"
          ],
          "sources": [
            { "label": "ArrPeeGeeZ · 东部水域与鱼影", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_64.html" }
          ]
        }
      },
      { "kind": "boat", "pts": [[62, 75], [58, 78], [52, 80], [48, 81]], "label": "渡水到对岸（南岸）：寂静之盾" },
      {"kind": "minor", "pts": [[18, 22], [15, 20], [10, 18]], "label": "入口西侧上岸取大李子"},
      {"kind": "minor", "pts": [[75, 16], [75, 11]], "label": "渡水上岸后进小屋"},
      {"kind": "minor", "pts": [[112, 72], [113, 66]], "label": "东段北岸登岸取石英杖"},
      {"kind": "minor", "pts": [[48, 81], [52, 85]], "label": "南岸靠泊后向右取寂静之盾"},
      {"kind": "boat", "pts": [[50, 18], [34, 18], [24, 20], [18, 22]], "label": "03 向西分岔，到入口宝箱码头"}
    ],
    "pois": [
      { "kind": "exit", "at": [60, 2], "to": "western_cb_highroad", "label": "洞口（乘船）", "lp": "r" },
      { "kind": "ship", "at": [18, 22], "label": "西侧码头", "lp": "b" },
      { "kind": "chest", "at": [10, 18], "tr": [3], "label": "恢复SP的李子·大", "lp": "t", "note": "入口左侧岸边宝箱：恢复SP的李子（大）。" },
      { "kind": "save", "at": [60, 59], "label": "存档点", "lp": "l" },
      { "kind": "chest_red", "at": [105, 20], "tr": [2], "lp": "r" },
      { "kind": "npc", "at": [75, 11], "label": "老钓鱼迷", "npc": [0], "lp": "r", "note": "偷窃/购买/强夺「特制的鱼饵」。" },
      { "kind": "ship", "at": [62, 69], "label": "下方北侧码头", "lp": "t" },
      { "kind": "chest_red", "at": [113, 66], "tr": [1], "lp": "l", "note": "石英杖：到下层水域东段，向北靠泊后登上窄岩台。" },
      { "kind": "chest_red", "at": [52, 85], "tr": [0], "lp": "r", "note": "寂静之盾／静寂之盾：从下层水域靠南岸码头，上岸向右。" },
      { "kind": "boss", "at": [100, 79], "label": "德鲁斯塔鱼（鱼影）", "lp": "r", "note": "在鱼影处使用特制的鱼饵触发战斗。" },
      { "kind": "ship", "at": [70, 34], "label": "上层北侧码头", "lp": "l" },
      {"kind": "ship", "at": [112, 72], "label": "石英杖岸边", "lp": "r"},
      {"kind": "ship", "at": [48, 81], "label": "寂静之盾岸边", "lp": "l"},
      {"kind": "ship", "at": [30, 30], "label": "洞口内第一码头", "lp": "r"},
      {"kind": "ship", "at": [22, 58], "label": "下层火把旁码头", "lp": "b"},
      {"kind": "ship", "at": [75, 16], "label": "小屋码头", "lp": "r"},
      {"kind": "landmark", "at": [26, 47], "label": "两段石阶之间的火把平台", "lp": "l"}
    ]
  },
  "southern_cb_highroad": {
    "theme": "field",
    "size": [100, 70],
    "note": "西陆口遇第一岔，右上石阶到木栅栏旁取光之精灵石。主路经过存档点，向北过下方木桥。北桥头向西上阶，再向西过红栏木桥，沿两段石阶下到西码头和石榴箱。东、西两处码头均可乘船去前景小岛：向西沿岛的北边划行，绕到岛西端的带灯木码头上岸，向右取 6300 叶。去幻象之弓时，从西码头外沿峡谷北上，在岩洞内靠泊，再步行到右侧草台。下方木桥北桥头向东通东码头，再往北过石桥入轮敦；从东码头下水，往东南经粉色莲花进入盗公子祭坛。",
    "zones": [
      {"kind": "water", "poly": [[1, 49], [18, 47], [18, 30], [13, 24], [13, 10], [21, 10], [22, 22], [27, 28], [28, 39], [33, 44], [42, 44], [41, 21], [47, 21], [47, 40], [64, 40], [75, 42], [85, 41], [96, 45], [98, 55], [97, 61], [90, 61], [89, 55], [81, 53], [67, 49], [53, 49], [42, 52], [40, 61], [36, 63], [25, 62], [20, 59], [18, 56], [1, 56]], "label": "水域", "labelAt": [46, 47]},
      {"kind": "rock", "poly": [[11, 7], [26, 7], [30, 12], [29, 19], [22, 19], [22, 10], [13, 10]], "label": "岩洞", "labelAt": [25, 9]},
      {"kind": "water", "poly": [[69, 21], [96, 19], [99, 25], [94, 30], [73, 29]]},
      {"kind": "cliff", "rect": [6, 10, 6, 24]},
      {"kind": "grass", "poly": [[26, 54], [33, 53.5], [37, 55], [38, 58], [34, 61], [28, 60], [26, 58]]},
      {"kind": "grass", "rect": [70, 56, 16, 9]}
    ],
    "paths": [
      {"kind": "main", "pts": [[34, 66], [46, 66], [51, 60], [54, 54], [58, 51]], "smooth": false},
      {"kind": "stairs", "pts": [[51, 60], [62, 60], [68, 56], [77, 56]], "label": "入口第一岔右上石阶，取光之精灵石", "smooth": false},
      {"kind": "bridge", "pts": [[58, 51], [58, 45], [58, 38]], "label": "存档点北侧的下方木桥", "smooth": false},
      {"kind": "main", "pts": [[58, 38], [69, 38], [77, 38], [87, 38], [87, 32]], "label": "木桥北端向东，往轮敦与东码头", "smooth": false},
      {"kind": "minor", "pts": [[58, 38], [53, 38], [50, 34]], "label": "木桥北端向西，往红栏桥和西码头", "smooth": false,
        "route": {
          "from": "下方木桥北端",
          "to": "西码头",
          "steps": ["向西走到石阶，向北上到红栏木桥东端", "向西过桥，沿西岸连续下两段石阶", "在带灯的西码头旁取活力石榴（大），也可从这里乘船进峡谷"],
          "sources": [{"label": "实机 · 过两座木桥及下阶到西码头（第48集 05:09–05:29）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=48&t=309"}]
        }
      },
      {"kind": "minor", "pts": [[37, 41], [44, 41]], "badgeAt": [41, 41], "label": "西码头旁取活力石榴（大）", "smooth": false},
      {"kind": "minor", "pts": [[37, 41], [36, 45]], "badgeAt": [36.5, 42.9], "smooth": false},
      {"kind": "boat", "pts": [[36, 45], [26, 48], [22, 52], [25, 55]], "label": "从西码头驶向西南小岛", "smooth": false,
        "route": {
          "from": "西码头（东码头出发时先走道路 16）",
          "to": "6300 叶的小岛码头",
          "steps": ["从石榴箱旁的西码头向西划。若从东码头上船，先向西穿过下方木桥的桥洞。", "沿小岛北侧继续向西，到岛的左端折向南，在带灯的木码头靠岸。"],
          "sources": [{"label": "水子哥 · 过桥下、绕到小岛西端靠泊（01:25–01:33）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=85"}, {"label": "放下阿斗 · 南轮敦街道小岛取钱箱（00:29–00:42）", "url": "https://www.bilibili.com/video/BV1tE421j7iT/?t=29"}]
        }
      },
      {"kind": "minor", "pts": [[25, 55], [28, 56], [32, 57]], "label": "从小岛木码头往右取 6300 叶", "smooth": false,
        "route": {
          "from": "小岛西端带灯的木码头",
          "to": "6300 叶宝箱",
          "steps": ["靠泊后从木码头往右走几步，开岛上的宝箱。", "从原码头上船离开；去取石榴时划向对面有两段石阶的西码头。"],
          "sources": [{"label": "水子哥 · 小岛上岸开箱后驶向对岸（01:31–01:40）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=91"}, {"label": "放下阿斗 · 南轮敦街道小岛钱箱（00:36–00:42）", "url": "https://www.bilibili.com/video/BV1tE421j7iT/?t=36"}, {"label": "游民星空 · 小岛宝箱内的 6300 叶", "url": "https://www.gamersky.com/handbook/202302/1570550_75.shtml"}]
        }
      },
      {"kind": "boat", "pts": [[26, 48], [23, 41], [23, 30], [18, 23], [17, 14]], "label": "向北驶入峡谷，到洞内木码头", "smooth": false,
        "route": {
          "from": "西码头外水路分岔",
          "to": "峡谷岩洞内的木码头",
          "steps": ["从石榴箱旁的西码头下水，先往左，再折向北进入峡谷。", "保持乘船状态划过岩拱，在洞内木码头上岸。"],
          "sources": [{"label": "实机 · 峡谷靠泊并取幻象之弓（第48集 05:27–05:44）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=48&t=327"}]
        }
      },
      {"kind": "minor", "pts": [[17, 14], [21, 15], [25, 17]], "label": "洞内上岸后去拱口右侧草台", "smooth": false},
      {"kind": "minor", "pts": [[77, 38], [77, 44]], "label": "入城石桥西南侧的东码头", "smooth": false},
      {"kind": "boat", "pts": [[77, 44], [77, 48], [86, 49], [92, 53]], "label": "从东码头向东南驶往莲花", "smooth": false},
      {"kind": "boat", "pts": [[92, 53], [94, 59]], "label": "乘船向南穿过粉色莲花间的入口", "smooth": false,
        "route": {
          "from": "下游粉色莲花",
          "to": "盗公子祭坛入口",
          "steps": ["向北过下方木桥后向东，在入城石桥下方的东码头下水", "向东南找到粉色莲花，继续向画面下方划过缺口", "进祭坛后再上岸"],
          "sources": [{"label": "实机 · 轮敦南口、东码头及莲花入口（00:08–00:20）", "url": "https://www.bilibili.com/video/BV1A1LyzsEDd/?t=8"}, {"label": "Game8 · 盗贼祭坛实机入口", "url": "https://game8.jp/octopathtraveler2/513621"}]
        }
      },
      {"kind": "boat", "pts": [[22, 52], [13, 52], [2, 53]], "label": "西侧水路通往西轮敦街道", "smooth": false},
      {"kind": "boat", "pts": [[36, 45], [44, 46], [58, 45], [68, 45], [77, 48]], "label": "穿下方木桥桥洞往东码头", "smooth": false},
      {"kind": "stairs", "pts": [[50, 34], [50, 25]], "label": "中间岸台上阶到红栏桥", "smooth": false},
      {"kind": "bridge", "pts": [[50, 25], [43, 24], [36, 25]], "label": "东西向红栏木桥", "smooth": false},
      {"kind": "minor", "pts": [[36, 25], [32, 25], [32, 28]], "label": "红栏桥西端转南下阶", "smooth": false},
      {"kind": "stairs", "pts": [[32, 28], [34, 33]], "label": "西岸上段石阶", "smooth": false},
      {"kind": "stairs", "pts": [[34, 33], [37, 36], [37, 41]], "label": "西岸下段石阶", "smooth": false},
      {"kind": "bridge", "pts": [[87, 32], [87, 24], [87, 16]], "label": "轮敦入口前的石桥", "smooth": false},
      {"kind": "main", "pts": [[87, 16], [90, 8]], "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [34, 66], "to": "western_cb_highroad", "label": "往西轮敦街道（陆路）", "lp": "t"},
      {"kind": "exit", "at": [90, 8], "to": "clockbank", "label": "往轮敦", "lp": "r"},
      {"kind": "exit", "at": [94, 59], "to": "altar_thief", "label": "盗公子祭坛", "lp": "l", "dir": "南"},
      {"kind": "chest", "at": [77, 56], "tr": [0], "lp": "b"},
      {"kind": "save", "at": [58, 51], "label": "存档点（下方木桥南）", "lp": "r"},
      {"kind": "ship", "at": [36, 45], "label": "西码头", "lp": "l"},
      {"kind": "chest", "at": [44, 41], "tr": [1], "lp": "t"},
      {"kind": "chest", "at": [32, 57], "tr": [2], "lp": "r"},
      {"kind": "chest", "at": [25, 17], "tr": [3], "lp": "r"},
      {"kind": "ship", "at": [77, 44], "label": "东码头", "lp": "r"},
      {"kind": "landmark", "at": [92, 53], "label": "粉色莲花", "lp": "r"},
      {"kind": "landmark", "at": [91, 47], "label": "东侧瀑布", "lp": "t"},
      {"kind": "exit", "at": [2, 53], "to": "western_cb_highroad", "label": "往西轮敦街道（水路）", "dir": "西", "lp": "t"},
      {"kind": "ship", "at": [17, 14], "label": "峡谷洞内码头", "lp": "l"},
      {"kind": "ship", "at": [25, 55], "label": "叶币小岛码头", "lp": "b"},
      {"kind": "landmark", "at": [77, 54], "label": "木栅栏", "lp": "r"},
      {"kind": "landmark", "at": [43, 20], "label": "红栏桥后瀑布", "lp": "t"}
    ],
    "crossings": [
      {"at": [58, 45], "labelAt": [63.5, 42.2], "over": 2, "under": 15, "drawBelow": true, "note": "桥下水路"}
    ]
  },
  "altar_thief": {
    "theme": "shrine",
    "size": [100, 70],
    "note": "从南轮敦街道的莲花缺口划进水洞，沿洞中水道向南。到八角石坛，从左侧绕到坛南带灯的木码头上岸。过外圈石台，下环形短阶到中央，再登神像基座。索洛奈在队时调查盗公子艾贝尔像，可习得 EX 技能「夜之帷幕」。无宝箱、无守护者。",
    "zones": [
      { "kind": "water", "poly": [[43, 0], [57, 0], [60, 15], [76, 21], [85, 31], [87, 48], [77, 60], [61, 65], [39, 66], [25, 60], [15, 48], [17, 31], [29, 22], [42, 16]], "label": "洞内水域", "labelAt": [72, 57] },
      { "kind": "room", "poly": [[39, 25], [61, 25], [71, 34], [71, 44], [61, 53], [39, 53], [31, 44], [31, 34]], "label": "八角石坛", "labelAt": [63, 33] },
      { "kind": "deck", "rect": [46, 53, 8, 5] },
      { "kind": "cliff", "poly": [[0, 0], [43, 0], [42, 16], [29, 22], [17, 31], [0, 34]] },
      { "kind": "cliff", "poly": [[57, 0], [100, 0], [100, 36], [85, 31], [76, 21], [60, 15]] }
    ],
    "paths": [
      { "kind": "boat", "pts": [[50, 3], [50, 17], [43, 22], [29, 27], [23, 36], [23, 46], [31, 56], [39, 61], [50, 61], [50, 57]], "label": "划过岩洞，从左绕到坛南木码头", "smooth": false,
        "route": {
          "from": "南轮敦街道的莲花水域",
          "to": "八角石坛南侧木码头",
          "steps": [
            "从南轮敦街道的东码头乘舟穿过粉色莲花间的缺口。",
            "沿岩洞水道向南，到八角石坛北缘向左绕行。",
            "绕至石坛南侧，在带灯的木码头靠泊上岸。"
          ],
          "mode": "乘独木舟",
          "sources": [
            {"label": "实机 · 从岩洞划到坛南码头（01:10–01:26）", "url": "https://www.bilibili.com/video/BV1A1LyzsEDd/?t=70"}
          ]
        }
      },
      { "kind": "main", "pts": [[50, 57], [50, 50.5]], "label": "上岸走到石坛外圈" },
      { "kind": "stairs", "pts": [[50, 50.5], [50, 44.5]], "label": "下环形短阶到石坛内圈" },
      { "kind": "main", "pts": [[50, 44.5], [50, 38.5]], "label": "从坛南走到神像基座" },
      { "kind": "stairs", "pts": [[50, 38.5], [50, 32.5]], "label": "神像基座短阶" }
    ],
    "pois": [
      { "kind": "exit", "at": [50, 3], "to": "southern_cb_highroad", "label": "往南轮敦街道（水路）", "dir": "北", "lp": "r" },
      { "kind": "ship", "at": [50, 57], "label": "坛南木码头", "lp": "r" },
      { "kind": "landmark", "at": [50, 15], "label": "岩洞水道", "lp": "r" },
      { "kind": "stairs", "at": [46, 46.5], "label": "环形短阶", "lp": "l" },
      { "kind": "landmark", "at": [56, 51], "label": "码头灯杆", "lp": "r" },
      { "kind": "shrine", "at": [50, 32.5], "label": "盗公子艾贝尔像", "npc": [0], "lp": "t", "note": "需索洛奈在队；习得「夜之帷幕」。" }
    ]
  }
});

OT2.addDetail("brightlands", {
  "clockbank": {
    "theme": "city",
    "size": [120, 80],
    "note": "南侧过入口大桥到喷泉广场，左侧小屋可取睡眠瓶。喷泉左右各有一段弧形台阶，左边通酒馆，右边可沿房屋绕到断桥西岸找钟楼技师。要住宿，沿主街往北到工厂街，登入口石阶找绿篷旅店。由酒馆前路灯旁下到码头，乘船向南后折东穿过入口大桥。东侧小桥南面、往东依次是尖帽子岛和李子岛，两处都要分别靠泊。取完绕回小桥前，往北穿桥洞，在断桥东岸靠泊。上石阶右转可进旧钟楼；沿门右侧外梯上阳台，向左取饰章大盾。",
    "zones": [
      { "kind": "water", "rect": [92, 14, 8, 54] },
      { "kind": "water", "poly": [[28, 60], [90, 60], [93, 57], [98, 56], [107, 57], [114, 61], [115, 72], [108, 78], [98, 77], [92, 77], [82, 74], [76, 68], [28, 68]] },
      { "kind": "water", "rect": [28, 24, 6, 36] },
      { "kind": "building", "rect": [101, 7, 15, 9], "label": "旧钟楼", "labelAt": [108, 9] },
      { "kind": "building", "rect": [36, 24, 12, 8], "label": "酒馆" },
      { "kind": "house", "rect": [38, 46, 8, 6] },
      { "kind": "house", "rect": [62, 46, 8, 6] },
      { "kind": "plaza", "circle": [54, 50, 5], "label": "喷泉广场" },
      { "kind": "building", "rect": [80, 48, 10, 6] },
      { "kind": "grass", "poly": [[85, 67], [88, 65], [92, 65], [95, 67], [94, 72], [90, 74], [85, 72]] },
      { "kind": "grass", "poly": [[103, 69], [106, 67], [110, 68], [112, 70], [110, 73], [104, 73]] },
      { "kind": "house", "rect": [60, 26, 12, 8] },
      { "kind": "house", "rect": [74, 30, 10, 8] },
      { "kind": "house", "rect": [36, 12, 14, 6] },
      { "kind": "house", "rect": [62, 14, 8, 5] }
    ],
    "paths": [
      { "kind": "main", "pts": [[54, 78], [54, 70]] },
      { "kind": "bridge", "pts": [[54, 70], [54, 58]], "label": "入口大桥" },
      { "kind": "main", "pts": [[54, 58], [54, 56], [54, 50], [54, 40], [54, 34], [54, 24], [63, 21]], "smooth": false },
      { "kind": "minor", "pts": [[54, 50], [42, 49]], "label": "喷泉左侧小屋取睡眠瓶",
        "route": {
          "from": "入口喷泉广场",
          "to": "左侧小屋内的睡眠瓶宝箱",
          "steps": ["从广场向左走到左弧梯脚边的小屋，进门。", "沿屋内两张并排的床向里，打开靠内的宝箱。"],
          "sources": [{ "label": "水子哥 · 进屋取睡眠瓶（02:51–02:58）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=171" }]
        }
      },
      { "kind": "minor", "pts": [[54, 50], [66, 49]], "label": "广场右侧空屋" },
      { "kind": "minor", "pts": [[54, 56], [72, 56], [86, 56]], "label": "入口东侧小路" },
      { "kind": "minor", "pts": [[86, 56], [88, 56], [88, 40]] },
      { "kind": "bridge", "pts": [[88, 40], [104, 40]], "label": "小桥" },
      { "kind": "minor", "pts": [[104, 40], [104, 34], [104, 30], [99, 30]] },
      {
        "kind": "stairs",
        "pts": [[42, 34], [37, 35], [31, 36]],
        "label": "路灯旁的隐藏楼梯",
        "route": {
          "from": "轮敦酒馆前",
          "to": "旧钟楼航线码头",
          "steps": [
            "从喷泉北面的台阶向左上到酒馆前",
            "在酒馆前路灯附近寻找向下楼梯",
            "沿楼梯下到水边码头"
          ],
          "caution": "楼梯不显眼；不要尝试从已经断掉的桥直接前往旧钟楼。",
          "sources": [
            { "label": "水子哥 · 喷泉左梯到酒馆下方码头（02:59–03:07）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=179" }
          ]
        }
      },
      {
        "kind": "boat",
        "pts": [[31, 36], [31, 63], [54, 63], [78, 62], [86, 63], [95, 63], [96, 40], [96, 29], [100, 25]],
        "label": "穿过两座桥到旧钟楼码头",
        "route": {
          "from": "酒馆下方码头",
          "to": "断桥东岸码头",
          "steps": [
            "在酒馆下方码头乘独木舟向南。若要修钟，先带上断桥旁的钟楼技师",
            "转向东，从入口大桥下穿过",
            "在东面小桥桥洞的南侧，可分别去木码头旁的两座宝箱小岛。取箱后回到小桥前",
            "到东侧后转向北，再穿过小桥下方",
            "出小桥后继续往北，在断桥东岸右手边的木码头上岸。上石阶，右转进塔"
          ],
          "caution": "桥面与桥下水路是两层；必须按南→东→北绕行，不能在大桥处上岸穿城。",
          "sources": [
            { "label": "水子哥 · 两座桥下的船路、两岛和旧钟楼（03:04–03:33）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=184" },
            { "label": "哔哩哔哩 · 轮敦渡船与上岸实机 00:25–00:39", "url": "https://www.bilibili.com/video/BV1tj411u7Fp/?t=25" }
          ]
        }
      },
      { "kind": "boat", "pts": [[95, 63], [100, 65], [101.5, 72], [104, 75], [107, 75], [107, 73]], "label": "向东绕到第二座小岛的南码头", "smooth": false },
      { "kind": "stairs", "pts": [[63, 21], [74, 17], [86, 12]], "label": "北侧台阶（往工厂街）" },
      { "kind": "bridge", "pts": [[86, 12], [88, 2]], "label": "北口步行往工厂街旅店",
        "route": {
          "from": "轮敦市街北端",
          "to": "工厂街南口的绿篷旅店",
          "steps": ["从喷泉广场沿主街往北，登右侧的宽石阶，沿北口道路换景。", "在工厂街南口登阶，到入口平台正面的绿篷建筑。"],
          "sources": [{ "label": "水子哥 · 从市街到工厂街绿篷旅店（04:00–04:15）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=240" }, { "label": "游民星空 · 轮敦工厂街旅店实机资料", "url": "https://www.gamersky.com/handbook/202302/1570550_78.shtml" }]
        }
      },
      { "kind": "minor", "pts": [[67, 35], [73, 32], [73, 24], [63, 21], [78, 20], [86, 19]], "label": "绕过右侧楼房往断桥西岸" },
      { "kind": "bridge", "pts": [[86, 19], [91, 19]], "label": "断桥西端（到此折返）" },
      { "kind": "stairs", "pts": [[100, 25], [101, 17]], "label": "登岸上石阶", "smooth": false },
      { "kind": "ladder", "pts": [[114, 16], [114, 6]], "label": "旧钟楼门右侧外梯通阳台" },
      { "kind": "boat", "pts": [[86, 63], [82, 68], [85, 74], [90, 74]], "label": "绕到尖帽子小岛的南码头", "smooth": false },
      { "kind": "minor", "pts": [[90, 74], [90, 69], [88, 68]], "label": "小桥前岛上取尖帽子", "smooth": false,
        "route": {
          "from": "小桥南面第一座岛的木码头",
          "to": "尖帽子宝箱",
          "steps": ["从南面的木码头上岛，沿灯柱左侧往里走几步，到小桥洞前的草台开箱。", "回到同一码头下水，往东去第二座小岛。"],
          "sources": [{ "label": "水子哥 · 小桥前第一座岛取尖帽子（03:11–03:17）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=191" }]
        }
      },
      { "kind": "minor", "pts": [[107, 73], [107, 70]], "label": "东面第二座岛上取醒神李子（大）", "smooth": false,
        "route": {
          "from": "东面第二座岛的木码头",
          "to": "醒神李子（大）宝箱",
          "steps": ["从第一座岛向东划，到临墙一侧的另一座小岛，在南面木码头靠泊。", "上岸在岛上灯柱旁开箱，再从同一码头乘舟折回小桥洞。"],
          "sources": [{ "label": "水子哥 · 东面小岛开箱与折回小桥（03:18–03:27）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=198" }]
        }
      },
      { "kind": "stairs", "pts": [[54, 40], [60, 37], [67, 35]], "label": "喷泉北侧右梯（往钟楼技师）" },
      { "kind": "stairs", "pts": [[54, 40], [48, 37], [42, 34]], "label": "喷泉北侧左梯（往酒馆）" },
      {"kind": "minor", "pts": [[54, 56], [47, 55], [45, 48], [45, 42], [51, 38], [51, 40], [54, 40]], "label": "广场西侧回路接酒馆台阶", "smooth": false},
      {"kind": "minor", "pts": [[54, 56], [62, 54], [64, 48], [63, 43], [60, 37]], "label": "广场东侧回路接技师台阶", "smooth": false},
      { "kind": "minor", "pts": [[101, 17], [107, 16], [114, 16]], "label": "门前平台与阳台梯脚", "smooth": false },
      { "kind": "bridge", "pts": [[101, 17], [101, 19], [99, 19]], "label": "断桥东端残段", "smooth": false },
      { "kind": "minor", "pts": [[114, 6], [107, 6]], "label": "从外梯顶沿阳台向左取饰章大盾", "smooth": false,
        "route": {
          "from": "旧钟楼外梯顶",
          "to": "阳台上的饰章大盾宝箱",
          "steps": ["从旧钟楼门右边爬外梯，在钟面下方的阳台上向左走到宝箱。", "开箱后从原梯下到门前。"],
          "sources": [{ "label": "水子哥 · 旧钟楼外梯和阳台宝箱（03:37–03:44）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=217" }]
        }
      }
    ],
    "pois": [
      { "kind": "exit", "at": [54, 78], "to": "southern_cb_highroad", "label": "入口", "lp": "r" },
      { "kind": "exit", "at": [88, 2], "to": "clockbank_industrial", "label": "往工厂街（旅店）", "lp": "l", "dir": "东北", "note": "换景后登上入口石阶，旅店是南口平台正面的绿篷建筑。" },
      { "kind": "exit", "at": [107, 16], "to": "old_clocktower", "label": "旧钟楼入口", "lp": "b", "dir": "东北" },
      { "kind": "chest", "at": [107, 6], "tr": [3], "lp": "l", "note": "从旧钟楼门右侧的外梯登上阳台，再沿阳台往左开箱。" },
      { "kind": "npc", "at": [51, 56], "label": "入口的镇民", "npc": [0, 1, 7], "lp": "l", "note": "秃头老人（盗贼的宝石）、女孩、憔悴的男性（支线「可爱的凯瑟琳」）。" },
      { "kind": "chest", "at": [42, 49], "tr": [0], "lp": "l" },
      { "kind": "hidden", "at": [66, 49], "tr": [4], "label": "隐藏道具（多处）", "lp": "t", "note": "精神坚果（广场右侧空屋）等，情报分别来自广场右侧屋内少女、广场左侧警备兵、酒馆内工厂员工等。" },
      { "kind": "npc", "at": [64, 56], "label": "红发镇民", "npc": [3], "lp": "t", "note": "白天在右侧、夜晚在入口。" },
      { "kind": "save", "at": [72, 56], "label": "存档点", "lp": "b" },
      { "kind": "item", "at": [84, 55], "label": "道具店", "lp": "b" },
      { "kind": "npc", "at": [104, 34], "label": "送货员", "npc": [2], "lp": "l" },
      { "kind": "tavern", "at": [42, 34], "label": "酒馆", "npc": [4, 5], "lp": "t", "note": "二楼阳台老人有收割者之刃；夜晚可雇佣钟表匠。" },
      { "kind": "ship", "at": [31, 36], "label": "码头（往旧钟楼）", "lp": "b" },
      { "kind": "npc", "at": [86, 19], "label": "钟楼技师（断桥西岸）", "npc": [6], "lp": "b" },
      { "kind": "chest", "at": [88, 68], "tr": [1], "lp": "l", "note": "小桥洞南面第一座岛，从南面的独立木码头上岸。" },
      { "kind": "chest", "at": [107, 70], "tr": [2], "lp": "r", "note": "由第一座岛往东划，从另一座岛的南面木码头上岸。" },
      { "kind": "ship", "at": [90, 74], "label": "尖帽子岛码头", "lp": "b" },
      { "kind": "ship", "at": [107, 73], "label": "李子岛码头", "lp": "b" },
      { "kind": "ship", "at": [100, 25], "label": "旧钟楼码头", "lp": "r" }
    ],
    "sources": [{ "label": "ArrPeeGeeZ · 酒馆、断桥技师与钟楼码头", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_42.html" }, { "label": "哔哩哔哩 · 断桥与旧钟楼东岸码头 00:34–00:39", "url": "https://www.bilibili.com/video/BV1tj411u7Fp/?t=34" }],
    "crossings": [
      { "at": [54, 63], "labelAt": [49, 68], "over": 1, "under": 10, "drawBelow": true, "note": "入口大桥桥面与桥下水路不相通。" },
      { "at": [96, 40], "labelAt": [102, 43], "over": 7, "under": 10, "drawBelow": true, "note": "小桥桥面与桥下水路不相通。" }
    ]
  },
  "clockbank_industrial": {
    "theme": "city",
    "size": [100, 70],
    "note": "从轮敦上南口宽阶，正对入口的绿篷是旅店。向西穿过拱楼下阶，沿拱楼左侧的小阶上栏杆台取治愈葡萄串；往西南下到民居街，再从民居旁的窄阶上到木箱掩住的小门，入内爬梯到盗贼公会（仅夜晚有人）。旅店右侧两段石阶上到总部与工厂共用的上街。金饰大门通总部，一楼从大厅右门进小间取猛砍长柄刀；红砖大门通工厂，门前向东下阶到武具店。",
    "zones": [
      {"kind": "building", "rect": [72, 0, 28, 20], "label": "洛克公司工厂"},
      {"kind": "building", "rect": [48, 7, 23, 15], "label": "洛克公司总部", "labelAt": [59, 9]},
      {"kind": "room", "rect": [5, 11, 20, 15]},
      {"kind": "house", "rect": [4, 57, 7, 8]},
      {"kind": "building", "rect": [25, 47, 13, 10], "label": "拱楼", "labelAt": [32, 45]},
      {"kind": "plaza", "rect": [19, 35, 11, 10]},
      {"kind": "building", "rect": [77, 34, 12, 8]},
      {"kind": "building", "rect": [41, 37, 13, 9]},
      {"kind": "house", "rect": [92, 28, 8, 8]},
      {"kind": "building", "rect": [11, 46, 8, 8]},
      {"kind": "rock", "rect": [11, 52, 4, 4]}
    ],
    "paths": [
      {"kind": "main", "pts": [[58, 53], [55, 48], [47, 48], [39, 48], [32, 48]], "label": "绿篷旅店前向西到拱楼", "smooth": false},
      {"kind": "stairs", "pts": [[58, 53], [64, 46], [70, 39]], "label": "旅店右侧斜向宽阶", "smooth": false,
        "route": {"from": "南口宽阶上方的旅店前", "to": "工厂前街", "steps": ["从绿篷旅店正面向右上斜向宽阶。", "穿过护栏平台，接着上第二段正对红砖厂区的短阶。", "在上街往西见总部金饰大门，往东见工厂的红砖大门。"], "sources": [{"label": "水子哥 · 旅店右侧两段楼梯和工厂前街（04:24–04:34）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=264"}]}
      },
      {"kind": "main", "pts": [[59, 24], [70, 24], [87, 24], [88, 15]], "label": "沿总部与工厂共用的上街向东", "smooth": false},
      {"kind": "minor", "pts": [[59, 24], [59, 20], [59, 17], [66, 17], [66, 13]], "label": "总部一楼大厅右侧小间", "smooth": false,
        "route": {"from": "工厂前街的总部金饰大门", "to": "猛砍长柄刀宝箱", "steps": ["从工厂前向西走到金饰大门，进入洛克公司总部。", "在大厅一楼绕过桌椅，从右墙的门进小间，向里开箱。"], "sources": [{"label": "水子哥 · 总部金饰大门、一楼右门和开箱（18:46–18:57）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=1126"}]}
      },
      {"kind": "stairs", "pts": [[32, 48], [32, 53], [30, 57]], "label": "向南下穿拱楼，抵达楼前石台", "smooth": false},
      {"kind": "stairs", "pts": [[30, 57], [28, 60], [24, 66], [15, 66]], "label": "沿石台外缘下到西南民居街", "smooth": false},
      {"kind": "hidden", "pts": [[15, 53], [15, 49], [15, 41]], "label": "木箱后的小门", "smooth": false,
        "route": {"from": "西南民居旁窄阶上的木箱", "to": "盗贼公会门内的梯脚", "steps": ["从民居旁的窄阶往北上，看到一叠木箱。", "从木箱右侧穿进其后的窄门，再沿道路 14 爬梯上楼。"], "sources": [{"label": "实机 · 下拱楼、上窄阶并进木箱后的门（01:11–01:21）", "url": "https://www.bilibili.com/video/BV1vv4y1h7sR/?t=71"}, {"label": "ArrPeeGeeZ · 木箱后暗门和室内梯子", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_42.html"}]}
      },
      {"kind": "stairs", "pts": [[30, 57], [26, 54], [26, 46], [24, 42]], "label": "拱楼左侧的小阶通栏杆台葡萄箱", "smooth": false,
        "route": {"from": "西侧拱楼前的石台", "to": "治愈葡萄串宝箱", "steps": ["从旅店往西穿过拱楼，下到石台。", "面朝拱楼，沿左侧短阶到栏杆边的侧台开箱。"], "sources": [{"label": "水子哥 · 拱楼左边的台阶和栏杆旁宝箱（04:16–04:22）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=256"}, {"label": "ArrPeeGeeZ · 拱楼左侧葡萄箱", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_42.html"}]}
      },
      {"kind": "minor", "pts": [[39, 48], [39, 49], [39, 54]], "label": "西侧屋前", "smooth": false},
      {"kind": "stairs", "pts": [[87, 24], [91, 28], [91, 35], [91, 41], [82, 41]], "smooth": false, "label": "工厂门前向东下阶到武具店",
        "route": {"from": "工厂红砖大门外", "to": "武具店", "steps": ["从工厂门前沿围栏往右走。", "到石栏旁下靠右的楼梯，再左转进入店面。"], "sources": [{"label": "水子哥 · 厂门右侧楼梯和武具店（23:08–23:15）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=1388"}]}
      },
      {"kind": "minor", "pts": [[15, 66], [8, 66], [8, 59]], "label": "工厂街西南民居", "smooth": false},
      {"kind": "minor", "pts": [[91, 28], [97, 28]], "label": "工厂东侧屋前", "smooth": false},
      {"kind": "stairs", "pts": [[15, 66], [15, 59], [15, 53]], "label": "西南民居旁上窄阶到木箱", "smooth": false},
      {"kind": "ladder", "pts": [[15, 41], [15, 25]], "label": "暗门里爬梯上盗贼公会", "smooth": false},
      {"kind": "stairs", "pts": [[58, 67], [58, 60], [58, 53]], "label": "从轮敦上南口宽阶", "smooth": false},
      {"kind": "minor", "pts": [[70, 39], [73, 36], [73, 33]], "label": "斜阶与正面短阶之间的护栏平台", "smooth": false},
      {"kind": "stairs", "pts": [[73, 33], [73, 28], [70, 24]], "label": "从护栏平台上正对工厂的短阶", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [58, 67], "to": "clockbank", "label": "往轮敦", "lp": "t", "dir": "南"},
      {"kind": "exit", "at": [88, 15], "to": "roque_factory", "label": "洛克公司-工厂", "lp": "r"},
      {"kind": "npc", "at": [55, 53], "label": "入口员工 / 律师（夜）", "npc": [3, 4, 6], "lp": "b"},
      {"kind": "inn", "at": [47, 48], "label": "旅店（绿篷）", "lp": "t"},
      {"kind": "npc", "at": [39, 49], "label": "孤单的猫", "npc": [8], "lp": "t"},
      {"kind": "stairs", "at": [30, 57], "label": "拱楼下阶脚", "lp": "r"},
      {"kind": "chest", "at": [24, 42], "tr": [0], "lp": "t", "note": "在旅店西侧拱楼左边的栏杆小台，沿道路 08 上去。"},
      {"kind": "guild", "at": [15, 25], "label": "盗贼公会（夜）", "npc": [0, 1, 2], "lp": "t", "note": "从西南民居旁的窄阶上去，穿过木箱半掩的小门，再爬室内梯子，夜间找会长取得盗贼职业证。"},
      {"kind": "landmark", "at": [15, 53], "label": "三个木箱", "lp": "l"},
      {"kind": "npc", "at": [97, 28], "label": "王族的后裔 / 恋人", "npc": [7], "lp": "b"},
      {"kind": "landmark", "at": [59, 24], "label": "总部金饰大门", "lp": "l"},
      {"kind": "chest", "at": [66, 13], "tr": [1], "lp": "r", "note": "帕尔提提欧第2章可进入总部，通关后亦可回来。宝箱在一楼大厅右门内。"},
      {"kind": "weapon", "at": [82, 41], "label": "武具店", "npc": [5], "lp": "b"},
      {"kind": "hidden", "at": [60, 50], "tr": [2], "label": "隐藏道具（多处）", "lp": "b", "note": "暗之精灵石（特大）、破剑者、鼓鼓的钱包等，情报分别来自左下角屋外少年、武器店外男性、乞丐旁警卫兵、各处工厂员工与市民。"}
    ]
  },
  "roque_factory": {
    "theme": "dungeon",
    "size": [100, 70],
    "note": "从南门进去，剧情中会遇到两名警备员。向左经过三台圆罐，从西墙楼梯上二层，沿栏杆向右，在门右侧的锅炉上方取荔枝。穿门到屋外走上亮灯短阶；从屋顶岔口沿水罐左边往北，绕到罐后往东，下到水罐右侧的小平台取 7000 叶。返回岔口向西，过两段屋顶衔接处，从长拱窗之间的门回厂房。沿左墙到存档点，折回沿大楼梯和短阶下到加耐特所在的地面。第二章结束后，去战斗区右墙爬梯，从上层门进小间取繁盛的护身符。",
    "zones": [
      {"kind": "room", "rect": [48, 48, 44, 17], "label": "一楼"},
      {"kind": "room", "rect": [62, 28, 34, 16], "label": "二楼"},
      {"kind": "room", "rect": [17, 25, 58, 19], "label": "屋顶", "labelAt": [42, 37]},
      {"kind": "room", "rect": [12, 7, 46, 23], "label": "厂房深处", "labelAt": [34, 9]},
      {"kind": "room", "rect": [49, 4, 12, 12]}
    ],
    "paths": [
      {"kind": "main", "pts": [[80, 67], [80, 59], [65, 59], [55, 53]], "label": "一楼经三台圆罐向西", "smooth": false},
      {"kind": "ladder", "pts": [[46, 26], [46, 12]], "label": "战后沿右墙爬梯", "smooth": false,
        "route": {
          "from": "加耐特战斗场地",
          "to": "上层房间的繁盛护身符",
          "steps": ["帕尔提提欧第二章结束后回到工厂战斗场地，走道路 12 到右墙梯脚。", "爬到上层，沿道路 13 进门开箱。"],
          "sources": [{"label": "桀呐 · 洛克公司工厂（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 洛克工厂战后宝箱", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_26.html"}]
        }
      },
      {"kind": "stairs", "pts": [[55, 53], [55, 44]], "label": "沿西墙楼梯上二层", "smooth": false},
      {"kind": "main", "pts": [[55, 44], [78, 44]], "label": "二层栏杆走廊向右", "smooth": false},
      {"kind": "minor", "pts": [[78, 44], [90, 44], [90, 41]], "label": "二层门右侧、锅炉上方的宝箱", "smooth": false,
        "route": {"from": "南口与三台圆罐", "to": "二层门右侧的荔枝宝箱", "steps": ["穿过一楼圆罐前的通道，走最左侧的楼梯。", "上到二层沿铁栏向右，先过屋顶门，在锅炉上方的栏边开箱，再折返到门。"], "sources": [{"label": "水子哥 · 左墙楼梯、二层门与荔枝开箱（38:12–38:24）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=2292"}]}
      },
      {"kind": "stairs", "pts": [[78, 44], [78, 40], [71, 40], [71, 36]], "label": "穿二层门后，从亮灯短阶登屋顶", "smooth": false},
      {"kind": "main", "pts": [[59, 36], [53, 36], [49, 41], [35, 41], [23, 41]], "label": "从屋顶岔口过西侧相邻屋檐", "smooth": false},
      {"kind": "main", "pts": [[23, 41], [23, 34], [19, 34], [19, 19], [23, 15], [28, 13]], "label": "从长拱窗之间的门回厂房，沿左墙去存档", "smooth": false,
        "route": {"from": "屋顶西行通道", "to": "厂房内存档点", "steps": ["从水罐旁岔口往西，通过屋顶之间的短道。", "到高墙后，继续贴着一排长拱窗向左，从窗间带灯的门进厂房。", "进门沿左墙走到大楼梯上端的存档点。"], "sources": [{"label": "水子哥 · 西侧屋檐、长窗之间的门与厂内存档点（38:36–38:51）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=2316"}]}
      },
      {"kind": "stairs", "pts": [[28, 13], [30, 17], [30, 23], [32, 26], [36, 26]], "smooth": false, "label": "存档点旁从大楼梯与短阶下到战斗层"},
      {"kind": "hidden", "pts": [[59, 36], [59, 28], [72, 28], [74, 31]], "label": "沿水罐左边北上，绕到罐后向右", "smooth": false,
        "route": {
          "from": "屋顶岔路",
          "to": "7000 叶宝箱",
          "steps": ["从二层门出来，走亮灯短阶，向左到水罐西侧的屋顶岔口。", "沿水罐左侧往北走，绕到罐后向右，从道路 15 下到东侧树旁的小平台开箱。", "原路绕回屋顶岔口，再向西走主路。"],
          "sources": [{"label": "水子哥 · 短阶、水罐后支路与 7000 叶开箱（38:26–38:36）", "url": "https://www.bilibili.com/video/BV19V411Q7kf/?t=2306"}, {"label": "ArrPeeGeeZ · 洛克公司工厂", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_26.html"}]
        }
      },
      {"kind": "minor", "pts": [[80, 59], [89, 59]], "label": "入口右侧止于厂壁", "smooth": false},
      {"kind": "minor", "pts": [[36, 26], [42, 26], [46, 26]], "label": "战斗区地面通右墙梯脚", "smooth": false},
      {"kind": "minor", "pts": [[46, 12], [53, 12], [53, 8]], "label": "梯顶上层门与护身符小间", "smooth": false},
      {"kind": "main", "pts": [[71, 36], [59, 36]], "label": "屋顶阶顶向左到水罐西侧", "smooth": false},
      {"kind": "stairs", "pts": [[74, 31], [77, 32], [77, 35]], "label": "下到水罐右侧独立平台取 7000 叶", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [80, 67], "to": "clockbank_industrial", "label": "入口", "lp": "r", "dir": "南"},
      {"kind": "danger", "at": [80, 62], "label": "警备员×2", "lp": "b"},
      {"kind": "stairs", "at": [46, 21], "label": "战后可用的梯子", "lp": "r"},
      {"kind": "chest", "at": [53, 8], "tr": [2], "lp": "r", "note": "帕尔提提欧第2章通关后，从战斗区右墙爬梯进上层门开箱。"},
      {"kind": "stairs", "at": [55, 49], "label": "楼梯", "lp": "r"},
      {"kind": "landmark", "at": [78, 44], "label": "二层门", "lp": "b"},
      {"kind": "chest", "at": [90, 41], "tr": [0], "lp": "l"},
      {"kind": "stairs", "at": [71, 39], "label": "往屋顶的亮灯短阶", "lp": "l"},
      {"kind": "chest", "at": [77, 35], "tr": [1], "lp": "r", "note": "绕到屋顶水罐后方往右，下到树旁的小平台开箱。"},
      {"kind": "boss", "at": [36, 26], "label": "看门狗加耐特", "lp": "b"},
      {"kind": "save", "at": [28, 13], "label": "厂房存档点", "lp": "l"},
      {"kind": "landmark", "at": [66, 31], "label": "屋顶水罐", "lp": "t"},
      {"kind": "landmark", "at": [19, 34], "label": "长拱窗间的门", "lp": "l"}
    ],
    "junctions": [
      {"label": "A", "at": [78, 44], "roads": [3, 4, 5], "labelAt": [82, 50], "note": "门右侧取荔枝；另一支登屋顶。"},
      {"label": "B", "at": [59, 36], "roads": [6, 9, 13], "labelAt": [56, 32], "note": "沿水罐左边往北绕到罐后取叶币，向西继续回厂房。"}
    ]
  },
  "old_clocktower": {
    "theme": "tower",
    "size": [100, 70],
    "note": "入口爬梯到大钟层。左侧短岔是火焰护符，右侧木廊绕到钟后，先向左上一段楼梯，到中转平台再折向右上楼到存档层。存档点左边下短阶再爬梯，绕过机关轴取炽天使之枪。存档点旁的梯子直通顶层，从梯口向左走到亚耶罗巴特与修钟齿轮所在的平台。",
    "zones": [
      {"kind": "room", "rect": [34, 39, 36, 10], "label": "大钟层"},
      {"kind": "room", "rect": [30, 1, 37, 15], "label": "机关上层"},
      {"kind": "room", "rect": [43, 19, 34, 6], "label": "存档层"},
      {"kind": "room", "rect": [63, 2, 21, 9], "label": "顶层", "labelAt": [76, 4]},
      {"kind": "room", "rect": [41, 30, 15, 4], "label": "中转平台", "labelAt": [45, 32]}
    ],
    "paths": [
      {"kind": "main", "pts": [[49, 68], [49, 61]]},
      {"kind": "ladder", "pts": [[49, 61], [49, 46]], "label": "入口梯子"},
      {"kind": "minor", "pts": [[49, 46], [39, 46], [39, 40]], "label": "大钟左侧的短岔"},
      {"kind": "stairs", "pts": [[65, 39], [54, 34], [49, 32]], "label": "钟后向左登中转平台", "smooth": false,
        "route": {
          "from": "大钟右后方",
          "to": "两段楼梯之间的中转平台",
          "steps": ["从入口梯顶向右，沿木廊向北绕到钟后。", "第一段楼梯朝左上。到中转平台后折向右上第二段楼梯，沿木廊到存档点。"],
          "sources": [{"label": "哔哩哔哩 · 大钟至存档点实机 00:19–00:25", "url": "https://www.bilibili.com/video/BV1go4y1e7LZ/?t=19"}]
        }
      },
      {"kind": "ladder", "pts": [[68, 20], [73, 20], [73, 8]], "label": "存档点旁的梯子（往顶层）", "smooth": false},
      {"kind": "stairs", "pts": [[68, 20], [57, 23], [44, 23]], "label": "存档点左侧楼梯"},
      {"kind": "ladder", "pts": [[44, 23], [44, 13], [44, 4]], "label": "梯子到机关顶部"},
      {"kind": "bridge", "pts": [[44, 4], [32, 4], [32, 14]], "label": "机关顶部绕轴向南", "smooth": false},
      {"kind": "bridge", "pts": [[32, 14], [44, 14], [56, 14]], "label": "右转穿过中央齿轮"},
      {"kind": "bridge", "pts": [[56, 14], [56, 19]], "label": "沿齿轮轴向南到宝箱"},
      {"kind": "minor", "pts": [[73, 8], [68, 8], [64, 8]], "label": "顶层梯口向左经 Boss 到修钟齿轮"},
      {"kind": "minor", "pts": [[49, 46], [65, 46], [65, 39]], "label": "沿大钟右侧木廊往钟后", "smooth": false},
      {"kind": "stairs", "pts": [[53, 31], [63, 25], [66, 23]], "label": "中转平台折向右上第二段楼梯", "smooth": false},
      {"kind": "minor", "pts": [[49, 32], [49, 31], [53, 31]], "label": "两段楼梯之间的平台", "smooth": false},
      {"kind": "minor", "pts": [[66, 23], [68, 23], [68, 20]], "label": "第二段楼梯顶部往存档点", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [49, 68], "to": "clockbank", "label": "入口（轮敦）", "lp": "l"},
      {"kind": "stairs", "at": [49, 56], "label": "梯子", "lp": "r"},
      {"kind": "landmark", "at": [49, 46], "label": "大钟", "lp": "b"},
      {"kind": "chest", "at": [39, 40], "tr": [0], "lp": "b"},
      {"kind": "save", "at": [68, 20], "label": "存档点", "lp": "r"},
      {"kind": "boss", "at": [68, 8], "label": "亚耶罗巴特", "lp": "r"},
      {"kind": "stairs", "at": [44, 4], "label": "机关顶部", "lp": "t"},
      {"kind": "landmark", "at": [49, 14], "label": "取枪路径的中央齿轮", "lp": "t"},
      {"kind": "chest", "at": [56, 19], "tr": [1], "lp": "r"},
      {"kind": "landmark", "at": [64, 8], "label": "战后修理的齿轮", "lp": "l", "note": "击败亚耶罗巴特后，带钟楼技师走到顶层地板中央的齿轮旁触发修理剧情。"}
    ],
    "junctions": [
      {"label": "A", "at": [68, 20], "roads": [4, 5, 14], "note": "从大钟上两段楼梯来到存档点。左侧下楼去机关取枪，眼前的梯子向上通顶层。", "labelAt": [77, 27]}
    ],
    "crossings": [
      {"at": [44, 14], "over": 8, "under": 6, "note": "齿轮轴与梯子分层", "labelAt": [36, 20]}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 存档点分岔与炽天使之枪 00:25–00:39", "url": "https://www.bilibili.com/video/BV1go4y1e7LZ/?t=25"},
      {"label": "哔哩哔哩 · 存档点至顶层与修钟 00:55–01:20", "url": "https://www.bilibili.com/video/BV1tj411u7Fp/?t=55"}
    ]
  }
});

OT2.addDetail("brightlands", {
  "deserted_highroad": {
    "theme": "ruins",
    "size": [100, 70],
    "note": "从下水道上锁的门出来，朝东到存档点并下旁边梯子，梯底往西取龙之锁子甲。折回梯底向东过木索桥，再折南去缆车东站，站旁东南支路有安眠草。乘缆车到西站，离开泊位后从近处岔路下短阶取石榴，向西绕山路再上台阶，中途向右可取还魂橄榄，最后登阶进入洛斯特席德。",
    "zones": [
      {"kind": "pit", "poly": [[39, 47], [65, 47], [65, 65], [48, 65], [48, 57], [39, 57]], "label": "深谷", "labelAt": [53, 51]},
      {"kind": "building", "rect": [67, 50, 13, 6], "label": "缆车东站"},
      {"kind": "building", "rect": [24, 51, 14, 6], "label": "缆车西站"},
      {"kind": "rock", "rect": [9, 15, 18, 10]},
      {"kind": "rock", "rect": [82, 18, 12, 9]}
    ],
    "paths": [
      {"kind": "main", "pts": [[49, 4], [49, 11], [57, 11]], "smooth": false},
      {"kind": "stairs", "pts": [[57, 11], [62, 17], [67, 17]], "label": "通往存档点的台阶", "smooth": false},
      {"kind": "main", "pts": [[67, 17], [67, 22]], "smooth": false, "label": "存档点旁往梯子"},
      {"kind": "ladder", "pts": [[67, 22], [67, 34]], "label": "从存档点旁下梯子", "smooth": false, "route": {"from": "存档点旁的木平台", "to": "木架下层平台", "steps": ["从木阶下来到存档点，再到木平台前沿，抓住显眼的长木梯降到下层。"], "sources": [{"label": "实机 · 水子哥 09:35–09:42", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=575"}, {"label": "实机 · 幻幻 第89集 26:25–26:36", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=89&t=1585"}]}},
      {"kind": "minor", "pts": [[67, 34], [51, 34], [46, 34]], "label": "梯底向左（龙之锁子甲）", "smooth": false, "route": {"from": "长木梯底", "to": "龙之锁子甲宝箱", "steps": ["离开梯口朝左沿木板平台走到底，在临崖的箱前停下。", "原路向右回到梯底岔口。"], "sources": [{"label": "实机 · 水子哥 09:41–09:51", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=581"}, {"label": "实机 · 幻幻 第89集 27:02–27:11", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=89&t=1622"}]}},
      {"kind": "main", "pts": [[67, 34], [67, 39], [71, 39]], "label": "梯底向东到木索桥", "smooth": false},
      {"kind": "minor", "pts": [[86, 54], [90, 57], [95, 59]], "label": "缆车东站外的东南支路", "smooth": false, "route": {"from": "缆车东站外的石坪岔口", "to": "安眠草宝箱", "steps": ["向东南沿低处石路和短台阶走到崖边开箱。", "取箱后折回石坪，再向西进缆车站。"], "sources": [{"label": "实机 · 水子哥 09:59–10:10", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=599"}, {"label": "实机 · 幻幻 第89集 29:50–29:57", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=89&t=1790"}]}},
      {"kind": "cable", "pts": [[74, 54], [56, 54], [33, 54]], "label": "缆车越谷（不能步行）", "smooth": false,
        "route": {
          "from": "废弃街道缆车站",
          "to": "洛斯特席德",
          "steps": ["带着韦尔格罗夫的老卫兵到废弃街道缆车站", "先与负责缆车的向导交谈", "按向导的指引乘缆车跨过深谷，下缆车后向西上楼梯进入洛斯特席德"],
          "caution": "「米拉与老卫兵的后续」不要直接传送到洛斯特席德，需经过缆车向导。",
          "sources": [{"label": "实机 · 幻幻 第89集 31:55–32:13", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=89&t=1915"}, {"label": "桀呐 · 废弃街道（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 叶之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_17.html"}]
        }
      },
      {"kind": "stairs", "pts": [[26, 54], [26, 61]], "label": "西站泊位外下短阶", "smooth": false},
      {"kind": "main", "pts": [[26, 54], [26, 49], [22, 45], [15, 45], [15, 37], [24, 37], [31, 32]], "label": "往洛斯特席德", "smooth": false},
      {"kind": "stairs", "pts": [[31, 32], [31, 27], [27, 24], [20, 24], [20, 18], [11, 18]], "label": "下缆车后向西上楼梯", "smooth": false, "route": {"from": "西站上坡中段", "to": "洛斯特席德", "steps": ["从枯树平台岔口回主道，沿上行台阶绕过石拱，再上最后一段石阶换图。"], "sources": [{"label": "实机 · 水子哥 17:00–17:12", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=1020"}]}},
      {"kind": "minor", "pts": [[31, 32], [38, 32], [44, 29]], "label": "西站上坡途中到枯树平台取还魂橄榄", "smooth": false, "route": {"from": "通往洛斯特席德的上坡岔口", "to": "还魂橄榄（特大）宝箱", "steps": ["在继续登阶前先向右到枯树旁的石台取箱。", "取箱后按原路回主路向上。"], "sources": [{"label": "实机 · 水子哥 16:56–17:05", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=1016"}, {"label": "实机 · 幻幻 第89集 39:22–39:42", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=89&t=2362"}]}},
      {"kind": "minor", "pts": [[67, 17], [85, 17]], "label": "上层东侧死路", "smooth": false},
      {"kind": "bridge", "pts": [[71, 39], [80, 39]], "label": "梯底东侧木索桥", "smooth": false, "route": {"from": "长木梯底东边", "to": "木索桥对岸", "steps": ["从下层木平台向东，踏过横跨深谷的木索桥，到对岸后沿石路去缆车东站。"], "sources": [{"label": "实机 · 水子哥 09:51–09:59", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=591"}, {"label": "实机 · 幻幻 第89集 27:12–27:19", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=89&t=1632"}]}},
      {"kind": "main", "pts": [[80, 39], [86, 39], [86, 54], [74, 54]], "label": "过桥后沿石路折南，到缆车东站", "smooth": false},
      {"kind": "main", "pts": [[33, 54], [26, 54]], "label": "缆车西站泊位外岔路", "smooth": false},
      {"kind": "minor", "pts": [[26, 61], [43, 61]], "label": "西站下阶后沿下方平台取石榴", "smooth": false, "route": {"from": "西站泊位外短阶脚", "to": "活力石榴（大）宝箱", "steps": ["沿下方石台往右到尽头开箱，之后折回原来的短阶上到西站岔路。"], "sources": [{"label": "实机 · 水子哥 16:46–16:54", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=1006"}, {"label": "实机 · 幻幻 第89集 37:45–37:54", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=89&t=2265"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [49, 4], "to": "underground_waterway", "label": "往下水道（上锁之门）", "lp": "l"},
      {"kind": "chest", "at": [44, 29], "tr": [3], "lp": "t"},
      {"kind": "save", "at": [67, 17], "label": "存档点", "lp": "t"},
      {"kind": "chest", "at": [46, 34], "tr": [0], "lp": "l"},
      {"kind": "danger", "at": [85, 27], "label": "随机遇敌：凶猛的大鼠王", "lp": "l", "note": "全段随机遇敌提醒。一击可打掉七八成血，护盾仅3，优先破防。"},
      {"kind": "landmark", "at": [74, 54], "label": "缆车东站", "lp": "t"},
      {"kind": "chest", "at": [95, 59], "tr": [1], "lp": "l"},
      {"kind": "chest", "at": [43, 61], "tr": [2], "lp": "r"},
      {"kind": "exit", "at": [11, 18], "to": "lostseed", "label": "往洛斯特席德", "lp": "t"},
      {"kind": "landmark", "at": [33, 54], "label": "缆车西站", "lp": "l"}
    ],
    "sources": [{"label": "水子哥 · 游戏实录 09:35–10:12", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=575"}, {"label": "水子哥 · 游戏实录 16:39–17:09", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=999"}, {"label": "桀呐 · 废弃街道（图 28）", "url": "https://www.bilibili.com/opus/788598902476505095"}]
  },
  "lostseed": {
    "theme": "town",
    "size": [100, 70],
    "note": "从东边缆车站入镇，先遇到破败之器与存档点。沿主街向西到北塔，上入口短阶后爬墙上的长直梯。塔顶梯口左侧有果酱，右侧站着纯粹之器。沿主街向西可到城门；从塔底往东下到民居一侧，等少女让开门口，进屋取诅咒的头盔。",
    "zones": [
      {"kind": "building", "rect": [86, 45, 12, 10], "label": "缆车站"},
      {"kind": "plaza", "circle": [56, 42, 6], "label": "广场"},
      {"kind": "building", "rect": [49, 33, 8, 6], "label": "旅店"},
      {"kind": "building", "rect": [60, 32, 9, 6], "label": "杂货店"},
      {"kind": "building", "rect": [36, 53, 7, 6], "label": "道具店"},
      {"kind": "building", "rect": [2, 23, 9, 9], "label": "城门"},
      {"kind": "house", "rect": [44, 45, 8, 10]},
      {"kind": "building", "rect": [27, 15, 10, 17]},
      {"kind": "deck", "rect": [22, 7, 22, 10], "label": "北塔楼顶", "labelAt": [33, 5]}
    ],
    "paths": [
      {"kind": "main", "pts": [[98, 50], [88, 50], [81, 46], [73, 46], [67, 42], [61, 42], [57, 42], [53, 42], [46, 38], [39, 38]], "smooth": false},
      {"kind": "main", "pts": [[39, 38], [32, 38], [18, 38], [11, 31], [4, 31]], "label": "主街向西往洛斯特席德城", "smooth": false},
      {"kind": "minor", "pts": [[53, 42], [53, 38]], "smooth": false},
      {"kind": "minor", "pts": [[61, 42], [63, 38]], "smooth": false},
      {"kind": "minor", "pts": [[39, 38], [39, 50], [42, 54]], "smooth": false},
      {"kind": "minor", "pts": [[48, 59], [48, 54]], "label": "民居前的小路通少女挡住的门", "smooth": false,
        "route": {
          "from": "北塔以东的民居小广场",
          "to": "少女守着的房门",
          "steps": ["从北塔回到主街后往东下到民居一侧。", "在少女挡住的门前切换到夜晚，等到她让开，进屋取箱。"],
          "sources": [{"label": "水子哥 · 实录 44:33–44:53", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=2673"}, {"label": "桀呐 · 遗种镇（图 28）", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      {"kind": "stairs", "pts": [[32, 38], [32, 30]], "label": "从街面上北塔入口短阶", "smooth": false,
        "route": {
          "from": "城镇北侧塔楼",
          "to": "塔顶果酱宝箱",
          "steps": ["从街面上入口短阶，走到塔墙前的长直梯。", "爬到屋顶，从梯口向左到栏杆旁取果酱。"],
          "sources": [{"label": "水子哥 · 实录 44:23–44:33", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=2663"}, {"label": "桀呐 · 遗种镇（图 28）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 洛斯特席德镇内宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_65.html"}]
        }
      },
      {"kind": "minor", "pts": [[42, 54], [48, 59], [55, 57], [57, 50], [57, 42]], "label": "民居一侧回主街", "smooth": false},
      {"kind": "ladder", "pts": [[32, 30], [32, 15]], "label": "北塔长直梯", "smooth": false},
      {"kind": "minor", "pts": [[32, 15], [32, 11], [25, 11]], "label": "梯顶左侧栏杆旁取果酱", "smooth": false},
      {"kind": "minor", "pts": [[32, 11], [41, 11]], "label": "塔顶右侧走到纯粹之器", "smooth": false},
      {"kind": "minor", "pts": [[48, 54], [48, 47]], "label": "穿过少女让开的门进屋取箱", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [98, 50], "to": "deserted_highroad", "label": "缆车站（往废弃街道）", "lp": "l"},
      {"kind": "npc", "at": [81, 46], "label": "破败之器", "npc": [0], "lp": "t", "note": "身上有月蚀短剑。"},
      {"kind": "inn", "at": [53, 38], "label": "旅店", "lp": "b"},
      {"kind": "shop", "at": [63, 38], "label": "杂货/武具店", "lp": "r"},
      {"kind": "item", "at": [42, 54], "label": "道具店", "lp": "r"},
      {"kind": "hidden", "at": [61, 42], "tr": [2], "label": "隐藏道具（多处）", "lp": "t", "note": "古代之杖、炫目的美术品、破布、双面之叶、苏醒药草，情报来自古之器、破碎之器等居民。"},
      {"kind": "npc", "at": [48, 54], "label": "挡门的少女", "lp": "r", "note": "切换到夜晚并等到天明，少女会从门口让开。"},
      {"kind": "chest", "at": [48, 47], "tr": [0], "lp": "l", "note": "等少女让开后进民居，宝箱在房间中间。"},
      {"kind": "chest", "at": [25, 11], "tr": [1], "lp": "l", "note": "上入口短阶后爬墙边长直梯，从塔顶梯口向左到栏杆旁。"},
      {"kind": "npc", "at": [12, 32], "label": "古之器（城堡出口旁）", "npc": [1], "lp": "r"},
      {"kind": "exit", "at": [4, 31], "to": "lostseed_castle", "label": "往洛斯特席德城", "lp": "r"},
      {"kind": "save", "at": [73, 46], "label": "存档点", "lp": "b"},
      {"kind": "npc", "at": [41, 11], "label": "纯粹之器", "lp": "r", "note": "在屋顶梯口右侧，和果酱宝箱在同一层。"}
    ],
    "sources": [{"label": "水子哥 · 实录 44:23–44:53", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=2663"}, {"label": "桀呐 · 遗种镇（图 28）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 洛斯特席德镇内宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_65.html"}]
  },
  "lostseed_castle": {
    "theme": "castle",
    "size": [120, 70],
    "note": "入口存档后向西，先过荔枝支路。分岔向北到长梯，梯底左边的暗路通灵敏项链，爬梯后从上层独立走廊向西取破灭凶刃。折回下层，走南侧短阶到暗之精灵石侧室，再绕到红毯大楼梯。登阶前，从楼梯右侧绕到下方取药草。上层瓦砾旁有石榴，南下到废墟小房间右边取 27500 叶。折回上右侧楼梯到木板平台，继续过木板去果酱梯，或在平台向西，上短石阶到存档平台。存档点往左有光之精灵石，往北上阶见克洛德。",
    "zones": [
      {"kind": "room", "rect": [2, 14, 55, 53], "label": "下层"},
      {"kind": "room", "rect": [60, 4, 56, 62], "label": "上层"},
      {"kind": "rock", "rect": [76, 34, 9, 6], "label": "瓦砾"},
      {"kind": "deck", "rect": [86, 21, 23, 16], "label": "木板区域"},
      {"kind": "room", "rect": [65, 57, 12, 9], "label": "废墟小房间", "labelAt": [67, 67]},
      {"kind": "room", "rect": [36, 17, 17, 11], "label": "大楼梯"},
      {"kind": "room", "rect": [23, 32, 13, 7], "label": "长梯上层走廊", "labelAt": [27, 30]}
    ],
    "paths": [
      {"kind": "main", "pts": [[55, 51], [50, 51], [46, 51]], "smooth": false},
      {"kind": "minor", "pts": [[46, 51], [42, 47], [38, 47]], "label": "进城向左", "smooth": false},
      {"kind": "main", "pts": [[46, 51], [46, 55], [40, 55], [35, 59], [32, 59]], "smooth": false, "label": "大厅向西进入下层"},
      {"kind": "minor", "pts": [[20, 62], [20, 56]], "label": "下层拱门侧室内的暗之精灵石", "smooth": false},
      {"kind": "ladder", "pts": [[32, 45], [32, 36]], "label": "长梯通独立的上层走廊", "smooth": false},
      {"kind": "hidden", "pts": [[32, 45], [26, 45], [20, 45]], "label": "梯子左侧隐蔽小路", "route": {"from": "下层长梯底部", "to": "灵敏项链宝箱", "steps": ["进城向西，遇到分岔后往北来到长梯底部。", "先沿梯子左边摸进隐藏小路，到尽头取灵敏项链。回梯口爬长梯另取破灭凶刃。"], "sources": [{"label": "桀呐 · 洛斯特席德城（2023-04-26）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 索洛奈第 4 章", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_65.html"}]}, "smooth": false},
      {"kind": "main", "pts": [[15, 46], [15, 35], [12, 31], [12, 23], [30, 23], [41, 18]], "label": "绕西侧回廊，到红毯大楼梯", "smooth": false},
      {"kind": "hidden", "pts": [[30, 23], [28, 27], [25, 27], [18, 28]], "label": "从大楼梯右侧绕到下方取药草", "smooth": false},
      {"kind": "stairs", "pts": [[41, 18], [52, 18], [60, 36]], "label": "大楼梯（往上层）", "smooth": false},
      {"kind": "main", "pts": [[60, 36], [64, 27], [72, 27], [81, 33]], "smooth": false, "label": "上层入口向北，再向东走到瓦砾"},
      {"kind": "minor", "pts": [[81, 33], [78, 30]], "label": "瓦砾附近", "smooth": false},
      {"kind": "stairs", "pts": [[81, 33], [81, 43]], "label": "从瓦砾岔路向南下楼", "smooth": false, "route": {"from": "上层瓦砾与石榴岔路", "to": "废墟小房间的 27500 叶", "steps": ["回到石榴宝箱下方的分岔，从楼梯继续向南。", "下楼后沿废墟向西，穿入小房间，在门内右侧开箱。"], "sources": [{"label": "水子哥 · 游戏实录 22:30–22:45", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=1350"}, {"label": "桀呐 · 洛斯特席德城（图 29）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 索洛奈第 4 章", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_65.html"}]}},
      {"kind": "stairs", "pts": [[81, 33], [87, 31], [91, 31]], "label": "右侧楼梯上木板区域", "smooth": false},
      {"kind": "ladder", "pts": [[103, 23], [103, 13]], "label": "木板东北侧梯子", "smooth": false},
      {"kind": "main", "pts": [[96, 26], [92, 26], [89, 24]], "label": "从木板平台向西，走到短石阶前", "smooth": false},
      {"kind": "minor", "pts": [[72, 9], [66, 9], [61, 9]], "label": "存档点最左侧", "smooth": false},
      {"kind": "stairs", "pts": [[72, 9], [72, 4]], "label": "存档点北侧登红毯台阶", "smooth": false},
      {"kind": "main", "pts": [[32, 59], [28, 59]], "smooth": false, "label": "下层南侧走廊"},
      {"kind": "main", "pts": [[32, 59], [32, 51], [32, 45]], "smooth": false, "label": "下层分岔向北到长梯底部"},
      {"kind": "main", "pts": [[32, 51], [27, 51], [24, 48], [15, 46]], "smooth": false, "label": "下层北侧回廊"},
      {"kind": "stairs", "pts": [[28, 59], [25, 62]], "label": "南侧短阶", "smooth": false},
      {"kind": "main", "pts": [[25, 62], [20, 62], [15, 58], [15, 46]], "label": "下短阶后沿南侧回廊绕向大楼梯", "smooth": false},
      {"kind": "minor", "pts": [[32, 36], [25, 36]], "label": "梯顶向西取破灭凶刃", "smooth": false},
      {"kind": "bridge", "pts": [[91, 31], [96, 26]], "label": "第一段窄木板通中间平台", "smooth": false},
      {"kind": "bridge", "pts": [[96, 26], [101, 23], [103, 23]], "label": "第二段窄木板通果酱梯", "smooth": false},
      {"kind": "minor", "pts": [[103, 13], [108, 13]], "label": "梯顶向右取果酱", "smooth": false},
      {"kind": "minor", "pts": [[81, 43], [77, 48], [72, 48], [67, 54], [67, 61], [73, 61]], "label": "沿废墟向西，进小房间后向右取 27500 叶", "smooth": false},
      {"kind": "stairs", "pts": [[89, 24], [89, 21], [87, 17]], "label": "木板西侧的短石阶", "smooth": false},
      {"kind": "main", "pts": [[87, 17], [81, 15], [81, 9], [72, 9]], "label": "沿上层墙边走廊向西去存档点", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [55, 51], "to": "lostseed", "label": "城门", "lp": "r"},
      {"kind": "chest", "at": [38, 47], "tr": [0], "lp": "t"},
      {"kind": "landmark", "at": [32, 59], "label": "三岔口", "lp": "b"},
      {"kind": "chest", "at": [20, 56], "tr": [1], "lp": "l"},
      {"kind": "chest_red", "at": [25, 36], "tr": [2], "lp": "l"},
      {"kind": "chest", "at": [20, 45], "tr": [3], "lp": "l"},
      {"kind": "stairs", "at": [41, 18], "label": "大楼梯", "lp": "t"},
      {"kind": "chest", "at": [18, 28], "tr": [4], "lp": "l"},
      {"kind": "chest", "at": [78, 30], "tr": [5], "lp": "l"},
      {"kind": "chest", "at": [73, 61], "tr": [6], "lp": "r"},
      {"kind": "chest", "at": [108, 13], "tr": [7], "lp": "r"},
      {"kind": "save", "at": [72, 9], "label": "存档点", "lp": "b"},
      {"kind": "chest", "at": [61, 9], "tr": [8], "lp": "l"},
      {"kind": "boss", "at": [72, 4], "label": "克洛德", "lp": "r"},
      {"kind": "save", "at": [50, 51], "label": "入口存档点", "lp": "b"}
    ],
    "junctions": [
      {"label": "A", "at": [32, 59], "roads": [2, 17, 18], "labelAt": [36, 64], "note": "北行去长梯；继续向西可到大楼梯。"},
      {"label": "B", "at": [32, 45], "roads": [4, 5, 18], "labelAt": [35, 42], "note": "上梯取破灭凶刃；左侧暗道取灵敏项链。"},
      {"label": "C", "at": [81, 33], "roads": [9, 10, 11, 12], "labelAt": [85, 40], "note": "南降到 27500 叶，右侧上木板，北侧短支路取石榴。"}
    ],
    "sources": [{"label": "水子哥 · 游戏实录 20:15–22:18", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=1215"}, {"label": "水子哥 · 游戏实录 22:18–23:34", "url": "https://www.bilibili.com/video/BV1KJ4m14794/?t=1338"}, {"label": "桀呐 · 洛斯特席德城（图 29）", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 索洛奈第 4 章", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_65.html"}]
  }
});
