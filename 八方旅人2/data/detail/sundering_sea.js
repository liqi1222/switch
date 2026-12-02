OT2.addDetail("sundering_sea", {
  "anchorage_crackridge": {
    "theme": "port",
    "size": [100, 70],
    "note": "沿港口东侧岸边步道走上栈桥。与船夫交谈可花2,500叶币乘定期船直达新德尔斯塔港-停泊处。买下大特莉号后可自行出航，向东找女帝的船骸，沿岸向北找漂浮宝箱。海上航线为示意。",
    "zones": [
      {"kind": "water", "rect": [0, 0, 100, 70]},
      {"kind": "sand", "poly": [[0, 0], [47, 0], [44, 19], [42, 31], [42, 47], [35, 61], [32, 70], [0, 70]], "label": "荒野之地海岸"},
      {"kind": "deck", "rect": [36, 34, 27, 6], "label": "栈桥"}
    ],
    "paths": [
      {"kind": "main", "pts": [[4, 37], [18, 37], [33, 37]], "label": "往克拉克雷吉港岸边"},
      {"kind": "main", "pts": [[33, 37], [43, 37], [56, 37]], "label": "栈桥"},
      {"kind": "minor", "pts": [[56, 37], [62, 37]], "label": "共用登船栈桥"},
      {"kind": "minor", "pts": [[43, 37], [38, 44], [38, 49]], "label": "港边步道"},
      {"kind": "boat", "pts": [[62, 37], [76, 24], [98, 10]], "label": "自己的船出航：海上"},
      {"kind": "boat", "pts": [[76, 24], [88, 27], [98, 30]], "label": "东行：女帝的船骸", "route": {"from": "克拉克雷吉港外海", "to": "女帝的船骸", "steps": ["买下大特莉号后从港口出航。", "向东寻找停在浅滩上的船骸，靠船进入迷宫。"], "mode": "驾驶自己的船", "sources": [{"label": "ArrPeeGeeZ · 分隔之海", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_4.html"}]}},
      {"kind": "boat", "pts": [[56, 37], [69, 42], [83, 47], [98, 56]], "label": "定期船：往新德尔斯塔港（2,500叶币）"}
    ],
    "pois": [
      {"kind": "exit", "at": [4, 37], "to": "wildlands/crackridge_anchorage", "label": "往克拉克雷吉港停泊所", "lp": "r", "dir": "西"},
      {"kind": "exit", "at": [98, 10], "to": "on_the_water", "label": "出航（海上）", "lp": "l", "note": "买船后调查自己的船即可出航；沿荒野之地海岸北上可拾取白金护盾、增强活力的坚果（大）等海上宝箱。"},
      {"kind": "exit", "at": [98, 30], "to": "shipwreck_empress", "label": "女帝的船骸（正东）", "lp": "l", "note": "本停泊处是前往船骸最近的出航点。"},
      {"kind": "exit", "at": [98, 56], "to": "anchorage_new_delsta", "label": "定期船→新德尔斯塔港", "lp": "l"},
      {"kind": "ship", "at": [62, 37], "label": "大特莉号（买船后）", "lp": "l"},
      {"kind": "ship", "at": [56, 37], "label": "定期船", "lp": "r", "note": "定期船往返新德尔斯塔港-停泊处，船费2,500叶币。"},
      {"kind": "npc", "at": [43, 37], "label": "船夫", "lp": "t", "note": "交谈后选择新德尔斯塔港-停泊处，支付2,500叶币乘船。"}
    ],
    "sources": [
      {"label": "ArrPeeGeeZ · 分隔之海航线与海面宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_4.html"},
      {"label": "哔哩哔哩 · 克拉克雷吉港停泊所", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "神ゲー攻略 · 克拉克雷吉港的船费与目的地", "url": "https://kamigame.jp/octopathtraveler2/page/251391137275763691.html"},
      {"label": "实机 · 新德尔斯塔港去克拉克雷吉港的船票选项", "url": "https://www.youtube.com/watch?v=fD3giJQafw0&t=54s"}
    ]
  },
  "anchorage_new_delsta": {
    "theme": "port",
    "size": [100, 70],
    "note": "从港口广场向西走到栈桥。定期船可去克拉克雷吉港-停泊处（2,500叶币）或兽人之滨-停泊处（1,500叶币）。驾驶自己的船向北可到灯塔守卫之岛，东北方向是弗利吉特岛，向南可取20,000叶币浮箱。",
    "zones": [
      {"kind": "water", "rect": [0, 0, 100, 70]},
      {"kind": "grass", "poly": [[100, 20], [82, 29], [71, 40], [63, 54], [59, 70], [100, 70]], "label": "明之地"},
      {"kind": "deck", "poly": [[45, 31], [49, 27], [74, 43], [70, 48]], "label": "栈桥"}
    ],
    "paths": [
      {"kind": "main", "pts": [[96, 52], [84, 52], [72, 44]], "label": "往新德尔斯塔港"},
      {"kind": "main", "pts": [[72, 44], [60, 37], [52, 32]], "label": "栈桥"},
      {"kind": "minor", "pts": [[52, 32], [47, 29]], "label": "共用登船处"},
      {"kind": "minor", "pts": [[72, 44], [68, 52], [67, 57]], "label": "广场南侧"},
      {"kind": "boat", "pts": [[47, 29], [30, 24], [2, 24]], "label": "自己的船出航：海上"},
      {"kind": "boat", "pts": [[30, 24], [30, 12], [30, 2]], "label": "北上：灯塔守卫之岛", "route": {"from": "新德尔斯塔港停泊所（自己的船）", "to": "灯塔守卫之岛", "steps": ["完成「商机的气息：特洛甫霍普篇」后，在停泊所登上自己的船", "出航后保持向北航行", "抵达停泊所正北方的灯塔守卫之岛，从南侧栈桥登岛"], "mode": "驾驶自己的船", "sources": [{"label": "ArrPeeGeeZ · 港湾之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_50.html"}]}},
      {"kind": "boat", "pts": [[30, 12], [50, 8], [62, 2]], "label": "往弗利吉特岛（监狱岛）"},
      {"kind": "boat", "pts": [[52, 32], [43, 35], [24, 44], [2, 44]], "label": "定期船：往克拉克雷吉港（2,500叶币）"},
      {"kind": "boat", "pts": [[52, 32], [43, 44], [30, 54], [14, 61], [2, 66]], "label": "定期船：往兽人之滨（1,500叶币）"},
      {"kind": "boat", "pts": [[47, 29], [30, 24], [29, 39], [34, 53], [45, 58]], "label": "驾驶自己的船绕向正南方海面"}
    ],
    "pois": [
      {"kind": "exit", "at": [96, 52], "to": "brightlands/nd_harbor", "label": "往新德尔斯塔港-停泊处（明之地）", "lp": "l", "dir": "东"},
      {"kind": "exit", "at": [2, 66], "to": "anchorage_beasting_bay", "label": "定期船→兽人之滨", "lp": "r", "dir": "西南"},
      {"kind": "exit", "at": [62, 2], "to": "winterlands/frigit_isle_anchorage", "label": "往弗利吉特岛停泊所", "lp": "r", "dir": "北"},
      {"kind": "exit", "at": [30, 2], "to": "lighthouse_island", "label": "灯塔守卫之岛", "lp": "r", "note": "做「修复灯塔」「随波漂来的信」时从这里出航最近。"},
      {"kind": "exit", "at": [2, 24], "to": "on_the_water", "label": "出航（海上）", "lp": "b"},
      {"kind": "exit", "at": [2, 44], "to": "anchorage_crackridge", "label": "定期船→克拉克雷吉港", "lp": "b"},
      {"kind": "ship", "at": [47, 29], "label": "大特莉号（买船后）", "lp": "r"},
      {"kind": "ship", "at": [52, 32], "label": "定期船", "lp": "r", "note": "向船夫选目的地。克拉克雷吉港-停泊处单程2,500叶币，兽人之滨-停泊处单程1,500叶币。"},
      {"kind": "npc", "at": [72, 44], "label": "船夫", "lp": "t", "note": "交谈后选择克拉克雷吉港-停泊处或兽人之滨-停泊处。"},
      {"kind": "landmark", "at": [45, 58], "label": "海上宝箱：20,000叶币", "lp": "b", "note": "驾驶自己的船离开停泊处，绕到正南方海面取漂浮宝箱。该箱收录在「海上」地图。"}
    ],
    "sources": [
      {"label": "ArrPeeGeeZ · 分隔之海航线与海面宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_4.html"},
      {"label": "哔哩哔哩 · 新德尔斯塔港停泊所", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "神ゲー攻略 · 新德尔斯塔港的船费与目的地", "url": "https://kamigame.jp/octopathtraveler2/page/251391137275763691.html"},
      {"label": "实机 · 新德尔斯塔港船票选项 0:54", "url": "https://www.youtube.com/watch?v=fD3giJQafw0&t=54s"}
    ]
  },
  "anchorage_canalbrine": {
    "theme": "port",
    "size": [100, 70],
    "note": "城内主街向东南到渡船码头。向船夫支付1,000叶币可乘定期船直达兽人之滨-停泊处。要到镇里的灯塔，从主街往西北，到道具店旁改乘独木舟，再在北岸上台阶。去洛克岛与历战狂鲨海湾则驾驶大特莉号从渡船码头南下。",
    "zones": [
      {"kind": "water", "rect": [0, 0, 100, 70]},
      {"kind": "sand", "poly": [[0, 0], [62, 0], [64, 11], [58, 21], [53, 28], [50, 38], [44, 43], [39, 54], [32, 63], [0, 66]], "label": "港湾之地城镇"},
      {"kind": "water", "poly": [[11, 32], [10, 20], [13, 10], [17, 5], [30, 4], [43, 5], [51, 8], [54, 11], [51, 16], [38, 12], [27, 11], [20, 13], [17, 24], [17, 32]]},
      {"kind": "deck", "rect": [13, 29, 6, 5], "label": "道具店旁码头"},
      {"kind": "building", "rect": [20, 29, 8, 5], "label": "道具店"},
      {"kind": "building", "rect": [52, 5, 8, 8], "label": "灯塔"},
      {"kind": "deck", "poly": [[38, 38], [41, 34], [60, 46], [57, 51]], "label": "渡船栈桥"}
    ],
    "paths": [
      {"kind": "main", "pts": [[4, 40], [23, 40], [32, 40], [40, 36]], "label": "市街→码头"},
      {"kind": "main", "pts": [[40, 36], [56, 46]], "label": "栈桥"},
      {"kind": "minor", "pts": [[56, 46], [60, 48]], "label": "共用登船处"},
      {"kind": "minor", "pts": [[23, 40], [23, 32], [16, 32]], "label": "北去道具店旁码头"},
      {"kind": "boat", "pts": [[16, 32], [13, 24], [16, 12], [22, 8], [34, 8], [48, 10], [52, 11]], "label": "道具店旁码头乘独木舟到灯塔", "route": {"from": "市街道具店旁码头", "to": "镇里的灯塔", "steps": ["从船坞回到市街，找到道具店旁可下水的小码头。", "换独木舟沿水道先北后东，到灯塔靠岸，找镇里的灯塔守。"], "mode": "乘独木舟", "sources": [{"label": "ArrPeeGeeZ · 港湾之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_50.html"}]}},
      {"kind": "boat", "pts": [[60, 48], [69, 32], [75, 16], [82, 2]], "label": "北上：女帝的船骸"},
      {"kind": "boat", "pts": [[69, 32], [84, 20], [98, 14]], "label": "东北：维达尼亚岛（最终章）"},
      {"kind": "boat", "pts": [[69, 32], [98, 30]], "label": "出航：海上"},
      {"kind": "boat", "pts": [[56, 46], [65, 49], [76, 56], [96, 66]], "label": "定期船：往兽人之滨（1,000叶币）"},
      {"kind": "boat", "pts": [[60, 48], [62, 56], [53, 59], [46, 68]], "label": "南下：洛克岛", "route": {"from": "卡纳尔布莱恩自有船泊位", "to": "洛克岛停泊所", "steps": ["从大特莉号的泊位出航，沿西大陆岸外向南。", "接近洛克岛后靠岸进入停泊所；定期船只去兽人之滨。"], "mode": "驾驶自己的船", "sources": [{"label": "ArrPeeGeeZ · 分隔之海", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_4.html"}]}},
      {"kind": "boat", "pts": [[53, 59], [35, 66], [17, 68], [4, 68]], "label": "西南：海湾入口（历战狂鲨）"},
      {"kind": "stairs", "pts": [[52, 11], [55, 8]], "label": "靠岸登上灯塔"}
    ],
    "pois": [
      {"kind": "exit", "at": [4, 40], "to": "harborlands/canalbrine", "label": "往卡纳尔布来因市街", "lp": "r", "dir": "西"},
      {"kind": "exit", "at": [82, 2], "to": "shipwreck_empress", "label": "女帝的船骸（北）", "lp": "l", "note": "途中北方海面有还魂橄榄（特大），东北有兽之领巾（均属「海上」）。"},
      {"kind": "exit", "at": [98, 14], "to": "vidania", "label": "维达尼亚岛（最终章）", "lp": "l", "note": "最终章才会在海域中央浮现，本停泊处距离最近。"},
      {"kind": "exit", "at": [98, 30], "to": "on_the_water", "label": "出航（海上）", "lp": "l"},
      {"kind": "exit", "at": [96, 66], "to": "anchorage_beasting_bay", "label": "定期船→兽人之滨", "lp": "l", "dir": "东南"},
      {"kind": "exit", "at": [46, 68], "to": "harborlands/roque_island_anchorage", "label": "往洛克岛停泊所", "lp": "r", "dir": "南", "note": "帕尔提提欧第4章需自己的船从这里南下。"},
      {"kind": "exit", "at": [4, 68], "to": "shark_bay", "label": "海湾入口的鲨鱼鳍", "lp": "t"},
      {"kind": "ship", "at": [60, 48], "label": "大特莉号（买船后）", "lp": "r"},
      {"kind": "ship", "at": [56, 46], "label": "定期船", "lp": "r", "note": "与码头船夫交谈，选择兽人之滨-停泊处，支付1,000叶币。"},
      {"kind": "landmark", "at": [55, 8], "label": "北侧灯塔（修复灯塔）", "lp": "b", "note": "支线「修复灯塔」的委托人「镇里的灯塔守卫」在此。"}
    ],
    "sources": [
      {"label": "ArrPeeGeeZ · 分隔之海航线与海面宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_4.html"},
      {"label": "哔哩哔哩 · 卡纳尔布来因市街和灯塔", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "神ゲー攻略 · 卡纳尔布来因的船费与目的地", "url": "https://kamigame.jp/octopathtraveler2/page/251391137275763691.html"},
      {"label": "实机 · 从兽人之滨搭船抵达卡纳尔布来因", "url": "https://www.youtube.com/watch?v=fD3giJQafw0&t=81s"}
    ]
  },
  "anchorage_beasting_bay": {
    "theme": "port",
    "size": [100, 70],
    "note": "沿托托哈哈北岸的海滩走到西侧栈桥。定期船可去卡纳尔布来因（1,000叶币）或新德尔斯塔港-停泊处（1,500叶币）。驾驶自己的船向北去无名孤岛，沿北岸向东通大漩涡。上岸后沿海滩往东，经西特洛甫霍普古道前往造船所。",
    "zones": [
      {"kind": "water", "rect": [0, 0, 100, 70]},
      {"kind": "sand", "poly": [[0, 51], [23, 43], [45, 48], [64, 50], [84, 51], [100, 48], [100, 70], [0, 70]], "label": "托托哈哈岛北岸"},
      {"kind": "forest", "poly": [[0, 63], [24, 60], [34, 70], [0, 70]]},
      {"kind": "deck", "poly": [[20, 43], [20, 30], [9, 30], [9, 24], [25, 24], [25, 46]], "label": "西侧栈桥"}
    ],
    "paths": [
      {"kind": "main", "pts": [[52, 64], [52, 54], [45, 50], [23, 46]], "label": "往兽人之滨停泊所"},
      {"kind": "main", "pts": [[23, 46], [23, 28], [16, 28], [11, 28]], "label": "西侧栈桥"},
      {"kind": "minor", "pts": [[23, 46], [53, 50], [69, 52], [92, 52]], "label": "向东沿岸去特洛甫霍普方向"},
      {"kind": "boat", "pts": [[11, 28], [7, 18], [2, 4]], "label": "定期船：往卡纳尔布来因（1,000叶币）"},
      {"kind": "boat", "pts": [[11, 28], [13, 19], [28, 16], [56, 12], [98, 4]], "label": "定期船：往新德尔斯塔港（1,500叶币）"},
      {"kind": "boat", "pts": [[16, 28], [23, 17], [46, 2]], "label": "正北：无名孤岛", "route": {"from": "兽人之滨外海", "to": "无名孤岛南岸", "steps": ["从停泊所驾驶自己的船向北出海。", "在无名孤岛南岸靠泊，上岸后改走沙滩去内湖。"], "mode": "驾驶自己的船", "sources": [{"label": "ArrPeeGeeZ · 分隔之海", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_4.html"}]}},
      {"kind": "boat", "pts": [[16, 28], [32, 31], [67, 34], [98, 37]], "label": "东行：大漩涡（海坊主；击败后可再南下「？？？」岛）"}
    ],
    "pois": [
      {"kind": "exit", "at": [52, 64], "to": "totohaha/beasting_bay_anchorage", "label": "往兽人之滨停泊所（托托哈哈岛）", "lp": "l", "dir": "南"},
      {"kind": "exit", "at": [2, 4], "to": "anchorage_canalbrine", "label": "定期船→卡纳尔布来因", "lp": "r", "dir": "西北"},
      {"kind": "exit", "at": [98, 4], "to": "anchorage_new_delsta", "label": "定期船→新德尔斯塔港", "lp": "l", "dir": "东北"},
      {"kind": "exit", "at": [46, 2], "to": "nameless_isle", "label": "无名孤岛（正北）", "lp": "r"},
      {"kind": "exit", "at": [98, 37], "to": "whirlpool", "label": "大漩涡（海坊主）", "lp": "l"},
      {"kind": "ship", "at": [11, 28], "label": "定期船", "lp": "l", "note": "向船夫选目的地。卡纳尔布来因单程1,000叶币，新德尔斯塔港-停泊处单程1,500叶币。"},
      {"kind": "ship", "at": [16, 28], "label": "大特莉号（买船后）", "lp": "b"},
      {"kind": "npc", "at": [23, 42], "label": "船夫", "lp": "r"},
      {"kind": "landmark", "at": [92, 52], "label": "东去特洛甫霍普-造船所", "lp": "b", "note": "买船所在的造船所位于特洛甫霍普城镇东侧，经西特洛甫霍普道可达。"},
      {"kind": "exit", "at": [67, 34], "to": "on_the_water", "label": "出航（海上）", "lp": "b"}
    ],
    "sources": [
      {"label": "ArrPeeGeeZ · 分隔之海航线与海面宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_4.html"},
      {"label": "哔哩哔哩 · 兽人之滨停泊所", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "神ゲー攻略 · 兽人之滨的船费与目的地", "url": "https://kamigame.jp/octopathtraveler2/page/251391137275763691.html"},
      {"label": "实机 · 兽人之滨船票选项 1:21", "url": "https://www.youtube.com/watch?v=fD3giJQafw0&t=81s"}
    ]
  }
});

OT2.addDetail("sundering_sea", {
  "on_the_water": {
    "theme": "sea",
    "size": [120, 80],
    "note": "海图上北下南。三条班轮航线连接四处港口。买船后可从港口登上自己的船，自由航行和拾取浮箱。靠近西南湾口的鲨鱼鳍或东南海峡的大漩涡后，选择「是」才会开始首领战。图上按实机地标标注相对航向。",
    "zones": [
      {"kind": "water", "rect": [0, 0, 120, 80]},
      {"kind": "grass", "poly": [[0, 0], [50, 0], [50, 2], [41, 4], [30, 5], [20, 7], [12, 11], [7, 17], [6, 25], [6, 31], [11, 34], [17, 38], [24, 41], [30, 44], [27, 47], [16, 48], [7, 46], [0, 48]], "label": "荒野之地·港湾之地"},
      {"kind": "grass", "poly": [[0, 56], [6, 56], [12, 60], [14, 66], [10, 70], [6, 76], [4, 80], [0, 80]]},
      {"kind": "grass", "poly": [[120, 13], [94, 13], [83, 14], [76, 17], [72, 22], [73, 27], [75, 33], [78, 40], [81, 49], [84, 54], [91, 57], [100, 52], [110, 46], [120, 44]], "label": "明之地"},
      {"kind": "forest", "poly": [[38, 80], [42, 74], [47, 70], [50, 67], [57, 68], [64, 69], [72, 71], [76, 76], [76, 80]], "label": "托托哈哈岛"},
      {"kind": "snow", "poly": [[74, 3], [82, 2], [85, 6], [81, 10], [75, 9]], "label": "弗利吉特岛"},
      {"kind": "snow", "poly": [[61, 6], [66, 5], [68, 9], [64, 11], [60, 10]]},
      {"kind": "rock", "poly": [[69, 13], [72, 13], [72, 16], [69, 16]]},
      {"kind": "deck", "rect": [23, 20, 7, 3]},
      {"kind": "rock", "poly": [[40, 28], [47, 28], [49, 32], [45, 35], [40, 34]]},
      {"kind": "forest", "poly": [[44, 49], [52, 48], [54, 53], [51, 57], [45, 56]]},
      {"kind": "sand", "poly": [[26, 66], [33, 65], [35, 70], [30, 73], [26, 71]]},
      {"kind": "rock", "poly": [[3, 50], [8, 50], [9, 54], [4, 55]]},
      {"kind": "water", "circle": [80, 64, 3]},
      {"kind": "rock", "poly": [[105, 57], [113, 56], [116, 62], [111, 67], [105, 66]]},
      {"kind": "sand", "poly": [[90, 72], [99, 71], [101, 77], [94, 79], [89, 77]]}
    ],
    "paths": [
      {"kind": "boat", "pts": [[8, 26], [18, 26], [27, 26], [36, 25], [50, 22], [62, 20], [72, 22]], "label": "班轮：克拉克雷吉⇄新德尔斯塔", "route": {"from": "克拉克雷吉港或新德尔斯塔港", "to": "对岸停泊处", "steps": ["在码头向船夫买单程船票，票价为 2500 叶币。", "班轮直接到达对岸停泊处。"], "mode": "乘坐班轮", "sources": [{"label": "水子哥 · 新德尔斯塔港的班轮票价 9:36", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=576"}]}},
      {"kind": "boat", "pts": [[72, 22], [71, 30], [70, 36], [62, 48], [58, 54], [54, 60], [50, 67]], "label": "班轮：新德尔斯塔⇄兽人之滨", "route": {"from": "新德尔斯塔港或兽人之滨", "to": "对岸停泊处", "steps": ["在码头向船夫买单程船票，票价为 1500 叶币。", "班轮直接到达对岸停泊处。"], "mode": "乘坐班轮", "sources": [{"label": "水子哥 · 新德尔斯塔港的船票选项 9:38", "url": "https://www.bilibili.com/video/BV19w411J7ZG/?t=578"}]}},
      {"kind": "boat", "pts": [[50, 67], [42, 58], [36, 50], [31, 44]], "label": "定期船：兽人之滨⇄卡纳尔布来因", "smooth": false},
      {"kind": "boat", "pts": [[8, 26], [10, 20], [16, 13], [27, 10], [40, 7], [56, 4], [59, 11], [62, 13], [64, 11], [67, 18], [72, 22]], "label": "自有船：沿荒野之地海岸北上"},
      {"kind": "boat", "pts": [[27, 26], [27, 23]], "label": "自有船：女帝的船骸", "route": {"from": "克拉克雷吉港以东海面", "to": "女帝的船骸前的木码头", "steps": ["驶近断裂的帆船。", "在带灯木码头旁选择「登陆」，进入船骸。"], "mode": "驾驶自己的船", "sources": [{"label": "水子哥 · 木码头登陆与船骸入口 17:49–17:57", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=1069"}]}},
      {"kind": "boat", "pts": [[36, 25], [36, 20]], "label": "自有船：船骸东侧"},
      {"kind": "boat", "pts": [[31, 44], [24, 36], [22, 32], [20, 28], [18, 26]], "label": "卡纳尔布来因北上"},
      {"kind": "boat", "pts": [[24, 36], [17, 34], [14, 34]], "label": "自有船：断桥旁"},
      {"kind": "boat", "pts": [[31, 44], [38, 40], [43, 36]], "label": "自有船：维达尼亚岛（最终章）"},
      {"kind": "boat", "pts": [[31, 44], [28, 52], [21, 59], [14, 55], [11, 53]], "label": "南下海湾，经鲨鱼鳍到恶食之巢", "route": {"from": "卡纳尔布来因以南海面", "to": "历战之鲛把守的海湾", "steps": ["沿西大陆海岸南下，找到卡纳尔布来因和康宁湾之间的海湾。", "靠近湾口的鲨鱼鳍并选择「是」。击败历战之鲛后驶入湾内。", "贴着西岸绕进内湾取魔术眼镜。去恶食之巢时，到湾内北侧的小岛旁选择进入。"], "mode": "驾驶自己的船", "sources": [{"label": "水子哥 · 鲨鱼鳍前的开战确认 0:45–0:55", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=45"}, {"label": "锁屏怪 · 进入恶食之巢 28:28–28:41", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=79&t=1708"}]}},
      {"kind": "boat", "pts": [[28, 52], [31, 58], [30, 64]], "label": "自有船：洛克岛"},
      {"kind": "boat", "pts": [[30, 64], [39, 66], [45, 61], [48, 58]], "label": "自有船：洛克岛与无名孤岛之间"},
      {"kind": "boat", "pts": [[30, 64], [24, 66], [22, 70], [24, 75], [16, 78], [10, 77]], "label": "自有船：洛克岛西南至日之野外海"},
      {"kind": "boat", "pts": [[50, 67], [48, 58]], "label": "自有船正北航线：无名孤岛", "route": {"from": "兽人之滨停泊处（自己的船）", "to": "无名孤岛登岛处", "steps": ["从兽人之滨停泊处驾驶自己的船驶入海上", "向正北航行，靠近无名孤岛南侧登岛处上岸"], "mode": "驾驶自己的船", "sources": [{"label": "ArrPeeGeeZ · 海上地点与航向", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_4.html"}]}},
      {"kind": "boat", "pts": [[72, 22], [74, 17], [78, 12], [89, 9]], "label": "弗利吉特岛与近岸浮箱", "route": {"from": "新德尔斯塔港出海后的北侧水面", "to": "弗里吉特监狱岛东侧的 EXP 增幅器", "steps": ["向东北驶往雪岛，在灯塔守卫之岛以东找带木码头的监狱岛。", "绕到监狱岛的东侧，在雪崖外的水面靠近并开启宝箱。"], "mode": "驾驶自己的船", "sources": [{"label": "水子哥 · 雪岸、绕监狱岛及取箱 17:11–17:20", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=1031"}]}},
      {"kind": "boat", "pts": [[50, 67], [60, 65], [70, 66], [80, 64]], "label": "自有船：往大漩涡", "route": {"from": "兽人之滨-停泊处", "to": "托托哈哈岛和东大陆之间的狭窄海峡", "steps": ["驾自己的船向东，沿托托哈哈岸线走到半岛和对面的岩壁之间。", "靠近大漩涡后，在确认窗口选择「是」。"], "mode": "驾驶自己的船", "sources": [{"label": "水子哥 · 海峡入口与开战确认 6:11–6:24", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=371"}]}},
      {"kind": "boat", "pts": [[80, 64], [88, 70], [92, 71]], "label": "自有船：击败海坊主后南下"},
      {"kind": "boat", "pts": [[80, 64], [94, 61], [104, 62]], "label": "自有船：击败海坊主后东行"},
      {"kind": "boat", "pts": [[72, 22], [71, 27], [71, 30]], "label": "港口正南的漂浮宝箱", "route": {"from": "新德尔斯塔港", "to": "港口正南的漂浮宝箱", "steps": ["驾驶自己的船从新德尔斯塔港出航，沿港口海岸向南。", "在港口南面的尖礁旁拾取 20000 叶币浮箱。"], "mode": "驾驶自己的船", "sources": [{"label": "水子哥 · 港口南边的水面和 20000 叶币浮箱 16:37–16:50", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=997"}]}},
      {"kind": "boat", "pts": [[48, 58], [54, 57], [58, 54]], "label": "无名孤岛东面的浮箱", "route": {"from": "无名孤岛", "to": "无名孤岛东面的浮箱", "steps": ["从无名孤岛南侧登船，在岛南绕向东面。", "沿岛东水面航行，拾取恢复BP/潜力的果酱。"], "mode": "驾驶自己的船", "sources": [{"label": "水子哥 · 岛旁果酱及洛克岛方向 14:02–14:13", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=842"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [8, 26], "to": "anchorage_crackridge", "label": "往克拉克雷吉港-停泊处", "lp": "b"},
      {"kind": "exit", "at": [31, 44], "to": "anchorage_canalbrine", "label": "往卡纳尔布来因", "lp": "r"},
      {"kind": "exit", "at": [72, 22], "to": "anchorage_new_delsta", "label": "往新德尔斯塔港-停泊处", "lp": "r"},
      {"kind": "exit", "at": [50, 67], "to": "anchorage_beasting_bay", "label": "往兽人之滨-停泊处", "lp": "b"},
      {"kind": "exit", "at": [27, 23], "to": "shipwreck_empress", "label": "女帝的船骸", "lp": "t"},
      {"kind": "exit", "at": [64, 11], "to": "lighthouse_island", "label": "灯塔守卫之岛", "lp": "t"},
      {"kind": "exit", "at": [78, 12], "to": "winterlands/frigit_isle_anchorage", "label": "往弗里吉特监狱岛-停泊处", "lp": "r"},
      {"kind": "exit", "at": [43, 36], "to": "vidania", "label": "维达尼亚岛（最终章）", "lp": "t"},
      {"kind": "exit", "at": [48, 58], "to": "nameless_isle", "label": "无名孤岛", "lp": "l"},
      {"kind": "exit", "at": [30, 64], "label": "洛克岛停泊所", "lp": "b", "note": "帕尔提提欧第4章目的地；从卡纳尔布来因驾驶自己的船南下。", "to": "harborlands/roque_island_anchorage"},
      {"kind": "exit", "at": [21, 59], "to": "shark_bay", "label": "鲨鱼鳍（历战狂鲨）", "lp": "r"},
      {"kind": "exit", "at": [11, 53], "to": "curious_nest", "label": "恶食之巢", "lp": "t"},
      {"kind": "exit", "at": [80, 64], "to": "whirlpool", "label": "大漩涡（海坊主）", "lp": "b"},
      {"kind": "exit", "at": [92, 71], "to": "gate_of_finis", "label": "往？？？岛", "lp": "r"},
      {"kind": "exit", "at": [104, 62], "to": "lost_isle", "label": "魔途之岛", "lp": "t"},
      {"kind": "chest", "at": [27, 10], "tr": [0], "lp": "t"},
      {"kind": "chest", "at": [16, 13], "tr": [1], "lp": "r"},
      {"kind": "chest", "at": [56, 4], "tr": [2], "lp": "b", "note": "荒野之地最东端的海角外。"},
      {"kind": "chest", "at": [36, 20], "tr": [3], "lp": "r"},
      {"kind": "chest", "at": [22, 32], "tr": [4], "lp": "r"},
      {"kind": "chest", "at": [38, 40], "tr": [5], "lp": "r"},
      {"kind": "chest", "at": [14, 34], "tr": [6], "lp": "b", "note": "卡纳尔布来因西北侧近岸、克拉克雷吉方向一座断桥附近。"},
      {"kind": "chest", "at": [89, 9], "tr": [7], "lp": "r"},
      {"kind": "chest", "at": [67, 18], "tr": [8], "lp": "l", "note": "灯塔守卫之岛与弗利吉特岛南方，紧挨一座无名小岛。"},
      {"kind": "chest", "at": [71, 30], "tr": [9], "lp": "l", "note": "新德尔斯塔港正南，需驾驶自己的船到浮箱旁。"},
      {"kind": "chest", "at": [58, 54], "tr": [10], "lp": "r", "note": "从无名孤岛南侧出发，沿岛边绕向东面。"},
      {"kind": "chest", "at": [39, 66], "tr": [11], "lp": "b"},
      {"kind": "chest", "at": [24, 75], "tr": [12], "lp": "r"},
      {"kind": "chest", "at": [10, 77], "tr": [13], "lp": "r"},
      {"kind": "landmark", "at": [66, 68], "label": "特洛甫霍普（造船所）", "lp": "b", "note": "托托哈哈岛东北部，帕尔提提欧在此花10万叶币买船。"}
    ],
    "sources": [
      {"label": "水子哥 · 自有船出海、鲨鱼鳍与大漩涡 0:15–6:24", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=15"},
      {"label": "水子哥 · 无名孤岛、洛克岛与西南外海浮箱 14:02–14:54", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=842"},
      {"label": "水子哥 · 东岸、雪岛和荒野海岸浮箱 16:37–17:55", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=997"},
      {"label": "123注销 · P27 买船后在港口登船的游戏教学 12:44", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=27&t=764"},
      {"label": "ArrPeeGeeZ · 其余浮箱与近岸地标", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_4.html"}
    ]
  },
  "lighthouse_island": {
    "theme": "snow",
    "size": [100, 70],
    "note": "从西南栈桥下船上岸，过存档点登石阶。路口 A 向西，经过灯塔门口后继续到枯树旁取 12,000 叶。向东折南到崖边可取章鱼罐。灯塔守卫的妻子站在塔右侧，夜间可在塔门前找岛上的灯塔守卫。",
    "zones": [
      {"kind": "water", "poly": [[0, 59], [22, 59], [33, 62], [38, 68], [0, 70]]},
      {"kind": "snow", "poly": [[10, 22], [22, 10], [36, 5], [68, 9], [79, 19], [83, 50], [71, 60], [54, 66], [41, 65], [31, 61], [11, 56], [6, 43]]},
      {"kind": "building", "rect": [33, 4, 16, 15], "label": "灯塔"},
      {"kind": "deck", "rect": [10, 61, 33, 6]}
    ],
    "paths": [
      { "kind": "main", "pts": [[11, 64], [42, 64], [42, 48]], "label": "登岛至存档", "smooth": false,
        "route": {
          "from": "西南栈桥",
          "to": "存档点",
          "steps": ["从西南登岛处沿栈桥向东。", "在岸上转北，走到坡道边的存档点。"],
          "sources": [{"label": "庸人自扰的阿扰 · 1:50–2:11 靠栈桥、上阶、走东侧岔路", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=144&t=110"}, {"label": "桀呐 · 灯塔守卫之岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "minor", "pts": [[20, 64], [20, 67]], "label": "大船泊位", "smooth": false,
        "route": {
          "from": "登岛栈桥",
          "to": "大特莉号",
          "steps": ["从岛上返回时走原路回到栈桥的船边。"],
          "sources": [{"label": "桀呐 · 灯塔守卫之岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "stairs", "pts": [[42, 48], [42, 24]], "label": "存档点向北上阶", "smooth": false,
        "route": {
          "from": "存档点",
          "to": "高处岔路 A",
          "steps": ["沿存档点以北的台阶一路上去，到东西向横路。", "向西可找塔梯和钱箱，向东后折南可取章鱼罐。"],
          "sources": [{"label": "桀呐 · 灯塔守卫之岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 灯塔支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_50.html"}]
        }
      },
      { "kind": "main", "pts": [[42, 24], [31, 24], [31, 18], [38, 18]], "label": "去灯塔所在支路", "smooth": false,
        "route": {
          "from": "高处岔路 A",
          "to": "灯塔门前",
          "steps": ["在 A 向西，走北向支路到灯塔门前。", "夜间在塔门前可找守卫。妻子在塔右侧空地。"],
          "sources": [{"label": "桀呐 · 灯塔守卫之岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 灯塔支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_50.html"}]
        }
      },
      { "kind": "minor", "pts": [[31, 24], [20, 24]], "label": "西端取钱箱", "smooth": false,
        "route": {
          "from": "灯塔支路口",
          "to": "12,000 叶宝箱",
          "steps": ["从灯塔门口向西，沿雪地到枯树旁开箱。", "原路折返至 A。"],
          "sources": [{"label": "庸人自扰的阿扰 · 2:53–3:05 西侧钱箱到塔门", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=144&t=173"}, {"label": "3DM · 两处宝箱实景", "url": "https://www.3dmgame.com/gl/3874204_105.html"}]
        }
      },
      { "kind": "minor", "pts": [[42, 24], [70, 24], [70, 43]], "label": "东路折南取章鱼罐", "smooth": false,
        "route": {
          "from": "高处岔路 A",
          "to": "章鱼罐宝箱",
          "steps": ["在 A 往东走过空地，再沿崖边向南。", "到下方的尽头开箱，沿原路返回。"],
          "sources": [{"label": "桀呐 · 灯塔守卫之岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "3DM · 两处宝箱实景", "url": "https://www.3dmgame.com/gl/3874204_105.html"}]
        }
      },
      { "kind": "ladder", "pts": [[38, 18], [38, 8]], "label": "灯塔梯子", "smooth": false,
        "route": {
          "from": "灯塔门前",
          "to": "灯塔上层",
          "steps": ["夜间可在塔门前对岛上的守卫用「恳求」拿反射板。"],
          "sources": [{"label": "庸人自扰的阿扰 · 3:03–3:43 塔门前夜间地图指令", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=144&t=183"}]
        }
      },
      { "kind": "minor", "pts": [[42, 24], [48, 22], [48, 18]], "label": "去塔右侧的守卫妻子", "smooth": false }
    ],
    "pois": [
      {"kind": "exit", "at": [11, 64], "to": "on_the_water", "label": "栈桥（返回海上）", "lp": "t", "note": "从新德尔斯塔港-停泊处出航一路向北即达。"},
      {"kind": "ship", "at": [20, 67], "label": "大特莉号", "lp": "r"},
      {"kind": "save", "at": [42, 48], "label": "存档点", "lp": "r"},
      {"kind": "chest", "at": [70, 43], "tr": [0], "lp": "r"},
      {"kind": "chest", "at": [20, 24], "tr": [1], "lp": "l"},
      {"kind": "npc", "at": [38, 18], "label": "岛上的灯塔守卫", "npc": [0], "lp": "l", "note": "夜间在灯塔门前。" },
      {"kind": "npc", "at": [48, 18], "label": "灯塔守卫的妻子", "npc": [1], "lp": "r"}
    ],
    "junctions": [
      {"label": "A", "at": [42, 24], "labelAt": [45, 28], "roads": [2, 3, 5, 7], "note": "向西到灯塔门前和钱箱，向东再折南到章鱼罐，也可从岔口直接去塔右侧。"}
    ]
  },
  "shipwreck_empress": {
    "theme": "dungeon",
    "size": [134, 84],
    "note": "从海上接近船骸东侧有灯的木栈桥，确认进入后，大特莉号停在栈桥旁。向西沿破旧栈桥到转角，再北上存档。到存档点西侧的 A 后，可以走东侧陆路绕上甲板，也可以下阶乘独木舟。水上岔口 B 向南到李子篮的靠岸处，向西到梯子下方的码头。上岸爬梯后先向北取雷之精灵石，再沿斜道回到桅杆。桅杆向东爬梯取枪，向西跨到船尾。船尾岔口 E 向南是尽头，沿西侧甲板向北可绕下去取诅咒之盾，向西到船长室一带。船长室下方暗室有青色宝玉，进船长室到遗骸背后拿生锈的短剑。",
    "zones": [
      {"kind": "room", "rect": [5, 16, 19, 12]},
      {"kind": "room", "rect": [17, 31, 13, 9]},
      {"kind": "room", "rect": [47, 24, 19, 9]},
      {"kind": "deck", "rect": [11, 26, 32, 5]},
      {"kind": "deck", "rect": [72, 11, 21, 7]},
      {"kind": "water", "rect": [95, 60, 39, 24]},
      {"kind": "deck", "rect": [97, 66, 26, 8]},
      {"kind": "water", "poly": [[46, 45], [78, 45], [82, 47], [76, 53], [77, 60], [73, 70], [63, 78], [51, 78], [44, 57]]},
      {"kind": "deck", "rect": [45, 54, 9, 5]},
      {"kind": "deck", "rect": [62, 68, 9, 6]}
    ],
    "paths": [
      { "kind": "main", "pts": [[122, 71], [99, 71], [99, 59]], "label": "从破旧栈桥到存档点", "smooth": false,
        "route": {
          "from": "东侧登船栈桥",
          "to": "存档点",
          "steps": ["海图上驶到船骸东侧有灯的木栈桥，确认进入。", "场景切换后沿破旧木栈桥向西，转向北到存档点。"],
          "sources": [{"label": "锁屏怪Channel · 靠船与上栈桥（3:24–3:50）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=53&t=204"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "stairs", "pts": [[82, 53], [82, 47]], "label": "下阶到东侧码头", "smooth": false,
        "route": {
          "from": "岔路 A",
          "to": "东侧下水处",
          "steps": ["从存档点向西到 A。想坐独木舟时，在此下石阶到水边再上船。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "main", "pts": [[82, 53], [107, 42], [118, 42], [118, 36], [101, 36], [91, 29], [91, 25]], "label": "东侧陆路绕行", "smooth": false,
        "route": {
          "from": "岔路 A",
          "to": "桅杆东侧岔口 D",
          "steps": ["从 A 沿斜道向东北，走到东端折返。", "沿上层甲板向西，在梯脚到 D。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "boat", "pts": [[82, 47], [68, 47], [57, 47], [54, 50], [54, 56], [50, 56]], "label": "浅滩向西", "smooth": false,
        "route": {
          "from": "东侧下水处",
          "to": "西侧梯下码头",
          "steps": ["由东侧下水处向西划。B 处若往南可去李子篮。", "继续向西，沿水道折向南到梯下小码头，上岸。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}],
          "mode": "乘独木舟"
        }
      },
      { "kind": "boat", "pts": [[68, 47], [68, 71], [66, 71]], "label": "浅滩向南", "smooth": false,
        "route": {
          "from": "水上岔口 B",
          "to": "李子篮靠岸处",
          "steps": ["从 B 朝画面前方划到浅滩南端，靠岸后走到宝箱。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}],
          "mode": "乘独木舟"
        }
      },
      { "kind": "ladder", "pts": [[50, 56], [50, 39]], "label": "西码头爬梯", "smooth": false,
        "route": {
          "from": "西侧梯下码头",
          "to": "船内岔口 C",
          "steps": ["上岸后爬梯回船内。梯顶向北是雷之精灵石，向东北可回桅杆。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "minor", "pts": [[50, 39], [50, 29], [59, 29]], "label": "梯顶北侧小室", "smooth": false,
        "route": {
          "from": "船内岔口 C",
          "to": "雷之精灵石宝箱",
          "steps": ["从梯顶沿墙向北，转右到小室里面开箱，再折返。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "main", "pts": [[50, 39], [66, 32], [66, 25]], "label": "西侧斜道回桅杆", "smooth": false,
        "route": {
          "from": "船内岔口 C",
          "to": "桅杆",
          "steps": ["取完雷之精灵石回 C，沿斜道往东北并转北，与东侧陆路在桅杆附近会合。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "minor", "pts": [[66, 25], [91, 25]], "label": "桅杆至东侧梯脚", "smooth": false,
        "route": {
          "from": "桅杆",
          "to": "桅杆东侧岔口 D",
          "steps": ["在桅杆处向东沿甲板走，留意通向上方小平台的梯脚。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "ladder", "pts": [[91, 25], [91, 14], [76, 14]], "label": "东梯上层取枪", "smooth": false,
        "route": {
          "from": "桅杆东侧岔口 D",
          "to": "落幕种族之枪宝箱",
          "steps": ["顺东侧竖梯上一层，向左走到独立平台尽头开箱，再原梯回 D。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "stairs", "pts": [[66, 25], [50, 17]], "label": "桅杆西侧上阶", "smooth": false,
        "route": {
          "from": "桅杆",
          "to": "西侧上层甲板",
          "steps": ["回桅杆后走向西北的楼梯，前往船尾上层。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "stairs", "pts": [[40, 24], [35, 24], [35, 29]], "label": "西侧岔口换层", "smooth": false,
        "route": {
          "from": "船尾岔口 E",
          "to": "船尾横向甲板",
          "steps": ["从 E 向西跨过短连接，再沿左侧小段楼梯到横向甲板。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "main", "pts": [[50, 17], [40, 17], [40, 24]], "label": "上层甲板向西", "smooth": false,
        "route": {
          "from": "西侧上层甲板",
          "to": "船尾岔口 E",
          "steps": ["沿上层甲板向西，遇转角下行到 E。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "minor", "pts": [[40, 24], [40, 38], [32, 38]], "label": "船尾南侧尽头", "smooth": false,
        "route": {
          "from": "船尾岔口 E",
          "to": "南端封闭平台",
          "steps": ["从 E 向南走到尽头，平台无宝箱。原路返回 E。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "stairs", "pts": [[35, 29], [35, 18], [30, 20], [24, 23]], "label": "船尾北侧回下层", "smooth": false,
        "route": {
          "from": "船尾横向甲板",
          "to": "北侧下层梯口",
          "steps": ["在船尾横向甲板东端向北绕，到北侧梯口向下，去较低一层。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "minor", "pts": [[24, 38], [19, 38]], "label": "下层短廊取盾", "smooth": false,
        "route": {
          "from": "北侧楼梯下方",
          "to": "诅咒之盾宝箱",
          "steps": ["下到较低一层后往短廊左侧开箱。取完从原楼梯回到船尾。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "stairs", "pts": [[20, 29], [20, 20], [10, 20]], "label": "进船长室", "smooth": false,
        "route": {
          "from": "船长室外甲板",
          "to": "船长室内",
          "steps": ["在西侧横向甲板找到往船长室的上行楼梯。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "main", "pts": [[10, 20], [8, 16]], "label": "绕到船长遗骸身后", "smooth": false,
        "route": {
          "from": "船长室内",
          "to": "生锈的短剑宝箱",
          "steps": ["进入船长室，绕到遗骸身后开箱。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "hidden", "pts": [[18, 29], [11, 29], [11, 25]], "label": "船长室下方暗室", "smooth": false,
        "route": {
          "from": "船长室外甲板",
          "to": "盗贼王的青色宝玉宝箱",
          "steps": ["从船长室外的甲板查看房间正下方的暗门，进昏暗小室开箱，再回甲板。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "main", "pts": [[99, 59], [82, 59], [82, 53]], "label": "存档点西行至分岔", "smooth": false,
        "route": {
          "from": "存档点",
          "to": "岔路 A",
          "steps": ["从存档点向西到转角，再向北几步到 A。这里可选择陆路或下水。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "minor", "pts": [[66, 71], [73, 71]], "label": "李子篮靠岸后步行", "smooth": false,
        "route": {
          "from": "浅滩南端靠岸处",
          "to": "一篮SP恢复梅子宝箱",
          "steps": ["在浅滩南端靠岸后走向画面右侧开箱，回到原处可再下水。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "main", "pts": [[35, 29], [20, 29], [18, 29]], "label": "船尾横向甲板", "smooth": false,
        "route": {
          "from": "船尾横向甲板",
          "to": "船长室外甲板",
          "steps": ["沿横甲板向西，找通往船长室的楼梯和楼梯下的暗室。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "stairs", "pts": [[24, 23], [24, 38]], "label": "北侧楼梯下到短廊", "smooth": false,
        "route": {
          "from": "北侧下层梯口",
          "to": "下层短廊入口",
          "steps": ["下楼梯到短廊，从楼梯底端向左去取盾。上层横向甲板从这里的上方经过。"],
          "sources": [{"label": "ArrPeeGeeZ · 女帝的船骸走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_60.html"}, {"label": "桀呐 · 女帝的船骸手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      }
    ],
    "junctions": [
      {"label": "A", "at": [82, 53], "labelAt": [87, 54], "roads": [1, 2, 19], "note": "往北下阶乘小舟，或沿东侧斜道步行绕上甲板。"},
      {"label": "B", "at": [68, 47], "labelAt": [66, 43], "roads": [3, 4], "note": "独木舟向南到李子篮，向西到梯子下的码头。"},
      {"label": "C", "at": [50, 39], "labelAt": [45, 38], "roads": [5, 6, 7], "note": "梯顶北面是雷之精灵石，走东北斜道可回桅杆。"},
      {"label": "D", "at": [91, 25], "labelAt": [95, 22], "roads": [2, 8, 9], "note": "爬东梯去落幕种族之枪，或向西回桅杆。"},
      {"label": "E", "at": [40, 24], "labelAt": [42, 21], "roads": [11, 12, 13], "note": "向南是死路，往西换层可到船尾横向甲板。"}
    ],
    "crossings": [
      {"at": [24, 29], "labelAt": [23, 44], "over": 21, "under": 22, "note": "楼梯与上层甲板分层"}
    ],
    "pois": [
      {"kind": "exit", "at": [122, 71], "lp": "b", "to": "on_the_water", "label": "东侧栈桥（返回海上）", "note": "栈桥东端有灯。从克拉克雷吉港-停泊处向东，或从卡纳尔布来因向北航行。"},
      {"kind": "ship", "at": [123, 65], "lp": "t", "label": "大特莉号（栈桥旁）", "note": "确认进入后停在栈桥旁；沿道路01向西可去存档点。"},
      {"kind": "save", "at": [99, 59], "lp": "r", "label": "存档点"},
      {"kind": "chest", "at": [73, 71], "lp": "b", "tr": [0], "note": "独木舟从浅滩向南，到南端靠岸后沿短路开箱。"},
      {"kind": "landmark", "at": [50, 56], "lp": "l", "label": "西侧梯下码头"},
      {"kind": "chest", "at": [59, 29], "lp": "b", "tr": [1], "note": "从西侧码头爬梯，在梯顶往北进入小室。"},
      {"kind": "landmark", "at": [66, 25], "lp": "t", "label": "桅杆（两路会合）"},
      {"kind": "chest", "at": [76, 14], "lp": "t", "tr": [2], "note": "桅杆以东爬梯后向左走到小平台尽头。"},
      {"kind": "landmark", "at": [32, 38], "lp": "b", "label": "南侧尽头"},
      {"kind": "chest", "at": [19, 38], "lp": "l", "tr": [3], "note": "从船尾横向甲板绕北侧楼梯下行，底端向左。"},
      {"kind": "chest", "at": [11, 25], "lp": "l", "tr": [4], "note": "船长室下方的昏暗小房间。"},
      {"kind": "chest", "at": [8, 16], "lp": "t", "tr": [5], "note": "船长遗骸身后。"},
      {"kind": "landmark", "at": [82, 47], "lp": "t", "label": "东侧下水处"}
    ]
  },
  "vidania": {
    "theme": "ruins",
    "size": [100, 76],
    "note": "重燃四处圣火后，维达尼亚岛从海域中央浮现。驾驶大特莉号从岛南侧靠近中央入口，出现「登岛」提示时确认。切换场景后直接到短阶前的空地，存档点在短阶左侧。回到中央，登短阶至四座火台之间的平台。看完剧情继续走正中的长阶，进入贝达尼亚城，在圆盘祭坛前与维德的两个形态连战。海岸轮廓为示意。",
    "zones": [
      {"kind": "water", "rect": [0, 62, 100, 14]},
      {"kind": "rock", "poly": [[25, 2], [75, 2], [78, 17], [70, 24], [76, 38], [83, 49], [76, 59], [64, 64], [37, 64], [23, 59], [17, 49], [24, 38], [30, 24], [22, 17]]},
      {"kind": "room", "poly": [[37, 51], [62, 51], [68, 56], [66, 62], [34, 62], [31, 57]]},
      {"kind": "room", "rect": [30, 35, 40, 9], "label": "火台平台", "labelAt": [70, 43]},
      {"kind": "wall", "rect": [36, 36.5, 3, 2.5]},
      {"kind": "wall", "rect": [61, 36.5, 3, 2.5]},
      {"kind": "wall", "rect": [36, 40.5, 3, 2.5]},
      {"kind": "wall", "rect": [61, 40.5, 3, 2.5]},
      {"kind": "room", "rect": [27, 3, 46, 17]},
      {"kind": "plaza", "circle": [50, 5, 2.6], "label": "圆盘祭坛"}
    ],
    "paths": [
      {"kind": "main", "pts": [[50, 63], [50, 53]], "label": "岛口至短阶下", "smooth": false},
      {"kind": "minor", "pts": [[50, 53], [39, 53]], "label": "短阶左侧存档支路", "smooth": false},
      {"kind": "stairs", "pts": [[50, 53], [50, 44]], "label": "第一段短阶", "smooth": false,
        "route": {
          "from": "短阶脚下",
          "to": "四座火台之间的平台",
          "steps": ["先在短阶左侧的存档点整备，返回中央再沿短阶向上。", "到四座火台之间的平台会触发对话。对话后继续走前方长阶。"],
          "sources": [{"label": "哔哩哔哩 · 登岛、存档与短阶平台（1:50 起）", "url": "https://www.bilibili.com/video/BV13F411D7fX/?t=110"}]
        }
      },
      {"kind": "main", "pts": [[50, 19], [50, 11]], "label": "城内圆盘祭坛决战", "smooth": false,
        "route": {
          "from": "贝达尼亚城入口",
          "to": "圆盘祭坛前",
          "steps": ["进入城内后，剧情在圆盘祭坛前展开。", "维德与邪神维德在这里接续交战。"],
          "sources": [{"label": "哔哩哔哩 · 贝达尼亚城（3:06 起）", "url": "https://www.bilibili.com/video/BV13F411D7fX/?t=186"}, {"label": "哔哩哔哩 · 同一祭坛转入第二形态（14:00 起）", "url": "https://www.bilibili.com/video/BV1784y1f7T6/?p=50&t=840"}]
        }
      },
      {"kind": "stairs", "pts": [[50, 35], [50, 19]], "badgeAt": [50, 29], "label": "拱门下长阶进城", "smooth": false,
        "route": {
          "from": "火台平台北侧拱门",
          "to": "贝达尼亚城入口",
          "steps": ["从平台直行到拱门下，登中央长阶。", "长阶尽头加载贝达尼亚城。"],
          "sources": [{"label": "哔哩哔哩 · 登长阶进城（2:59 起）", "url": "https://www.bilibili.com/video/BV13F411D7fX/?t=179"}]
        }
      },
      {"kind": "main", "pts": [[50, 44], [50, 35]], "label": "穿过四座火台之间的平台", "smooth": false, "note": "登上短阶到平台时触发剧情，对话后向北至长阶。"},
      {"kind": "boat", "pts": [[50, 73], [50, 63]], "badgeAt": [46, 69], "label": "南侧海面触发登岛", "smooth": false,
        "route": {
          "from": "岛南侧海域的大特莉号",
          "to": "岛口短阶前空地",
          "mode": "驾驶大特莉号",
          "steps": ["从南侧驶向岛中央的石崖开口，在前方海面确认「登岛」。", "画面切换后直接到短阶前的空地。沿道路01往前，去左侧道路02尽头存档。"],
          "sources": [{"label": "哔哩哔哩 · 从海上确认登岛（1:44–1:53）", "url": "https://www.bilibili.com/video/BV13F411D7fX/?t=104"}, {"label": "哔哩哔哩 · 登岛提示与落点（2:29–2:36）", "url": "https://www.bilibili.com/video/BV1784y1f7T6/?p=50&t=149"}]
        }
      }
    ],
    "pois": [
      {"kind": "exit", "at": [50, 63], "to": "on_the_water", "label": "岛口（返回海上）", "lp": "l", "note": "从大特莉号确认登岛后，直接出现在短阶前的空地。"},
      {"kind": "ship", "at": [50, 73], "label": "大特莉号（海上登岛处）", "lp": "r", "note": "在岛南侧海面接近石崖开口，确认「登岛」切换场景。"},
      {"kind": "save", "at": [39, 53], "label": "存档点（短阶左侧）", "lp": "l"},
      {"kind": "stairs", "at": [50, 48], "label": "短阶", "lp": "r"},
      {"kind": "landmark", "at": [50, 19], "label": "贝达尼亚城入口", "lp": "r"},
      {"kind": "boss", "at": [50, 11], "label": "维德 → 邪神维德", "lp": "r", "note": "在同一处圆盘祭坛连战。第一形态半血后吞噬前排4人，换后排上场。第二形态8人全员参战，需先击破左右臂。"}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 登岛、存档与上阶实况", "url": "https://www.bilibili.com/video/BV13F411D7fX/"},
      {"label": "哔哩哔哩 · 维德两形态接战实况", "url": "https://www.bilibili.com/video/BV1784y1f7T6/?p=50"},
      {"label": "ArrPeeGeeZ · 最终章：登岛与存档", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-extra.html"}
    ]
  }
});

OT2.addDetail("sundering_sea", {
  "nameless_isle": {
    "theme": "forest",
    "size": [110, 86],
    "note": "大特莉号停在岛南侧木栈桥。下船后沿栈桥向西到转角，再沿栈桥向北走到沙滩，继续向西北到存档点。转东在湖边换独木舟，沿水道向北从吊桥下通过，再向东靠岸。上岸后沿台阶折回西侧，到 A 可先爬火把旁的梯子取晕厥耐性石。沿主路南下至 B，西侧下阶取一串 HP 恢复葡萄，东侧过吊桥到 C。这里向东南下坡、下梯去小沙滩取石英斧，沿主路向东北绕到巨树则会遇到基加提亚斯。打完开树下的箱，并可在树旁找历史学家。",
    "zones": [
      {"kind": "water", "rect": [21, 66, 82, 20]},
      {"kind": "grass", "poly": [[3, 5], [95, 4], [106, 20], [109, 67], [89, 70], [65, 72], [21, 76], [7, 70], [2, 40]]},
      {"kind": "forest", "circle": [85, 12, 6]},
      {"kind": "water", "poly": [[48, 55], [50, 32], [55, 27], [80, 27], [81, 34], [62, 38], [62, 57], [58, 62], [48, 62]], "label": "内湖"},
      {"kind": "sand", "poly": [[40, 59], [49, 58], [61, 64], [63, 72], [45, 73], [39, 67]]},
      {"kind": "deck", "rect": [55, 77, 25, 4]},
      {"kind": "deck", "rect": [55, 70, 6, 9]},
      {"kind": "sand", "rect": [68, 60, 21, 7]}
    ],
    "paths": [
      { "kind": "main", "pts": [[78, 79], [58, 79], [58, 71], [45, 63], [45, 58]], "label": "沿南侧栈桥上岛后到存档点", "smooth": false,
        "route": {
          "from": "大特莉号旁的南侧木栈桥",
          "to": "存档点",
          "steps": ["从岛南侧靠近木栈桥并进入。下船先沿栈桥向西，转北走到沙滩。", "穿过沙滩向西北到存档点；右边带灯的小码头可换独木舟。"],
          "sources": [{"label": "锁屏怪Channel · 靠船、沿栈桥上岛（5:01–5:10、6:20–6:30）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=47&t=301"}, {"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "minor", "pts": [[45, 58], [49, 58]], "badgeAt": [47, 54], "label": "存档点东侧码头", "smooth": false,
        "route": {
          "from": "存档点",
          "to": "湖边下水处",
          "steps": ["走存档点右侧的小路，到内湖边换独木舟。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}]
        }
      },
      { "kind": "boat", "pts": [[49, 58], [56, 58], [56, 32], [76, 32]], "label": "从吊桥下划过", "smooth": false,
        "route": {
          "from": "湖边下水处",
          "to": "内湖落脚处",
          "steps": ["在存档点旁下水后，向北划过吊桥下方。", "再向东划到对岸的台阶旁，下船后步行转上石道。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}],
          "mode": "乘独木舟"
        }
      },
      { "kind": "stairs", "pts": [[76, 32], [83, 32], [71, 20], [38, 20], [24, 15], [16, 15]], "label": "对岸石阶折向西", "smooth": false,
        "route": {
          "from": "北岸码头",
          "to": "北部岔路 A",
          "steps": ["上岸后沿阶道向东北绕上去，遇拐角转西。", "继续沿道路到西端，留意火把旁的梯子。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}]
        }
      },
      { "kind": "ladder", "pts": [[16, 15], [16, 7], [8, 7]], "label": "火把旁爬梯", "smooth": false,
        "route": {
          "from": "北部岔路 A",
          "to": "晕厥耐性石宝箱",
          "steps": ["爬火把旁的梯子，上层往左开箱，再原路回到 A。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}]
        }
      },
      { "kind": "main", "pts": [[16, 15], [16, 36], [16, 43]], "label": "西侧石道南下", "smooth": false,
        "route": {
          "from": "北部岔路 A",
          "to": "桥西岔路 B",
          "steps": ["从 A 沿石道向南走，下方有去葡萄宝箱的短岔路。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}]
        }
      },
      { "kind": "stairs", "pts": [[16, 36], [8, 36], [8, 56], [15, 56]], "label": "桥西的葡萄支路", "smooth": false,
        "route": {
          "from": "桥西岔路 B",
          "to": "一串HP恢复葡萄宝箱",
          "steps": ["到桥西入口一带，转向左边的岔路下阶。", "沿小路至尽头开箱，再回桥头。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}]
        }
      },
      { "kind": "bridge", "pts": [[16, 43], [69, 43]], "label": "向东横过吊桥", "smooth": false,
        "route": {
          "from": "西侧桥头",
          "to": "桥东岔路 C",
          "steps": ["从桥西向东过吊桥。桥下有水道，在桥面上一路向东。", "到东端后可向东南下到石英斧小沙滩，或向东北去巨树。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}]
        }
      },
      { "kind": "main", "pts": [[69, 43], [80, 43], [98, 27], [98, 17], [86, 17], [86, 11]], "label": "绕东北坡到巨树", "smooth": false,
        "route": {
          "from": "桥东岔路 C",
          "to": "基加提亚斯",
          "steps": ["过桥沿上行石道绕向东北端。", "在石道折回后接近巨树，靠近树下宝箱会触发基加提亚斯战斗。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}]
        }
      },
      { "kind": "stairs", "pts": [[69, 43], [76, 51], [82, 51]], "label": "桥东南侧下坡", "smooth": false,
        "route": {
          "from": "桥东岔路 C",
          "to": "小沙滩上方梯口",
          "steps": ["在桥东走向右下方的坡路，尽头找到梯子。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}]
        }
      },
      { "kind": "ladder", "pts": [[82, 51], [82, 60]], "label": "下梯到小沙滩", "smooth": false,
        "route": {
          "from": "小沙滩上方梯口",
          "to": "小沙滩梯脚",
          "steps": ["爬到梯底落脚，沿短径走到沙滩尽头。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}]
        }
      },
      { "kind": "minor", "pts": [[86, 11], [82, 8], [77, 10]], "label": "树下宝箱与历史学家", "smooth": false,
        "route": {
          "from": "基加提亚斯",
          "to": "历史学家乔治斯",
          "steps": ["击败基加提亚斯后先开树下宝箱，取得一气呵成之爪。", "再到树旁找乔治斯·拉兹里，通过情报类地图指令取得支线情报。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}]
        }
      },
      { "kind": "minor", "pts": [[82, 60], [75, 60], [75, 65], [89, 65]], "label": "小沙滩取石英斧", "smooth": false,
        "route": {
          "from": "小沙滩梯脚",
          "to": "石英斧宝箱",
          "steps": ["沿梯脚下的短径到沙滩尽头取箱。回程走原梯和同一段下坡路。"],
          "sources": [{"label": "桀呐 · 无名孤岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 无名孤岛逐段走法", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_20.html"}]
        }
      }
    ],
    "pois": [
      {"kind": "exit", "at": [78, 79], "to": "on_the_water", "label": "南侧木栈桥（返回海上）", "lp": "r", "note": "从兽人之滨-停泊处向北航行，接近岛南木栈桥。"},
      {"kind": "ship", "at": [78, 83.5], "label": "大特莉号（栈桥旁）", "lp": "l", "note": "从船旁沿道路01向西走栈桥，再折北上沙滩。"},
      {"kind": "save", "at": [45, 58], "label": "存档点", "lp": "t"},
      {"kind": "landmark", "at": [49, 58], "label": "湖边下水处", "lp": "b"},
      {"kind": "chest", "at": [8, 7], "tr": [0], "lp": "t"},
      {"kind": "chest", "at": [15, 56], "tr": [2], "lp": "b", "note": "登岛时从沙滩就能望见的宝箱。"},
      {"kind": "chest", "at": [89, 65], "tr": [1], "lp": "l"},
      {"kind": "boss", "at": [86, 11], "label": "基加提亚斯", "lp": "r", "note": "靠近巨树下的宝箱时触发。"},
      {"kind": "chest", "at": [82, 8], "tr": [3], "lp": "r", "note": "击败基加提亚斯后才能打开。"},
      {"kind": "npc", "at": [77, 10], "label": "乔治斯·拉兹里", "npc": [0, 1], "lp": "l", "note": "击败基加提亚斯后出现在树后。"},
      {"kind": "landmark", "at": [76, 32], "label": "内湖对岸码头", "lp": "t"}
    ],
    "junctions": [
      {"label": "A", "at": [16, 15], "labelAt": [20, 11], "roads": [3, 4, 5], "note": "上火把旁的梯子取晕厥耐性石，或者沿主路向南。"},
      {"label": "B", "at": [16, 36], "labelAt": [20, 34], "roads": [5, 6], "note": "向西走阶道取葡萄。继续向南几步才到桥头，过桥向东。"},
      {"label": "C", "at": [69, 43], "labelAt": [71, 38], "roads": [7, 8, 9], "note": "东北去巨树和基加提亚斯，东南下坡和梯子去石英斧小沙滩。"}
    ],
    "crossings": [
      {"at": [56, 43], "labelAt": [56, 50], "over": 7, "under": 2, "drawBelow": true, "note": "吊桥从水道上方经过"}
    ]
  },
  "shark_bay": {
    "theme": "sea",
    "size": [100, 70],
    "note": "从卡纳尔布来因沿西大陆海岸南下，抵达卡纳尔布来因和康宁湾之间的湾口。驾船接近巡游的鲨鱼鳍并战胜历战狂鲨后，才能进入湾内。向西可取魔术眼镜。前往恶食之巢时，驶近湾北小岛的洞口并确认进入，切换后在洞内乘独木舟。赴洛克岛可从湾外直接南下。",
    "zones": [
      {"kind": "water", "rect": [0, 0, 100, 70]},
      {"kind": "grass", "poly": [[0, 0], [100, 0], [100, 8], [70, 14], [56, 22], [48, 28], [30, 26], [10, 22], [0, 24]], "label": "港湾之地（卡纳尔布来因一带）"},
      {"kind": "grass", "poly": [[0, 46], [24, 44], [42, 46], [54, 42], [60, 50], [50, 70], [0, 70]], "label": "康宁湾一带"},
      {"kind": "rock", "poly": [[15, 27], [24, 26], [28, 29], [25, 33], [20, 34], [16, 32]], "label": "恶食之巢所在小岛"},
      {"kind": "sand", "poly": [[74, 52], [86, 50], [90, 58], [80, 62], [72, 58]], "label": "洛克岛"}
    ],
    "paths": [
      {"kind": "boat", "pts": [[98, 16], [80, 26], [66, 32], [54, 34]], "label": "从卡纳尔布来因南下"},
      {"kind": "boat", "pts": [[54, 34], [40, 36], [28, 38], [20, 41], [6, 36]], "label": "海湾内（击败狂鲨后可入）", "route": {"from": "击败狂鲨的湾口", "to": "海湾西侧漂浮宝箱", "steps": ["驾船穿过原先被鲨鱼鳍封住的湾口。", "沿湾内向西取魔术眼镜。前往恶食之巢时则在湾内转北，驶向小岛洞口。"], "mode": "驾驶自己的船", "sources": [{"label": "ArrPeeGeeZ · 分隔之海", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_4.html"}]}},
      {"kind": "boat", "pts": [[66, 32], [74, 44], [80, 50]], "label": "南下：洛克岛"},
      {"kind": "boat", "pts": [[66, 32], [84, 40], [98, 44]], "label": "东：海域中央"},
      {"kind": "boat", "pts": [[20, 41], [20, 34]], "badgeAt": [17, 37.5], "label": "恶食之巢洞口水路", "route": {"from": "狂鲨湾内", "to": "恶食之巢洞口", "steps": ["击败历战狂鲨后驾船深入湾内。", "驶向北侧小岛洞口并确认进入。切换后直接在洞内乘独木舟，划向右前方有灯的木码头上岸。"], "mode": "驾驶自己的船", "sources": [{"label": "锁屏怪Channel · 从海上进入恶食之巢（28:28–28:41）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=79&t=1708"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [98, 16], "to": "anchorage_canalbrine", "label": "往卡纳尔布来因（出航点）", "lp": "l"},
      {"kind": "boss", "at": [54, 34], "label": "历战狂鲨（鲨鱼鳍）", "lp": "t", "note": "驶近鲨鱼鳍后选择「是」开战。击败后白天出海时有机会再遇并捕获。"},
      {"kind": "danger", "at": [48, 37], "label": "鲨鱼鳍巡游区", "lp": "b"},
      {"kind": "exit", "at": [20, 34], "to": "curious_nest", "label": "恶食之巢洞口", "lp": "t", "note": "从大特莉号确认进入后，切换到洞内独木舟。"},
      {"kind": "chest", "at": [6, 36], "tr": [0], "lp": "t", "note": "击败历战狂鲨后驶入海湾，在海湾西侧海面。"},
      {"kind": "exit", "at": [80, 50], "label": "洛克岛停泊所", "lp": "l", "note": "由湾外南下，不必经过历战狂鲨。", "to": "harborlands/roque_island_anchorage"},
      {"kind": "exit", "at": [98, 44], "to": "on_the_water", "label": "海上（海域中央）", "lp": "l"}
    ],
    "sources": [
      {"label": "ArrPeeGeeZ · 航线与海面宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_4.html"}
    ]
  },
  "curious_nest": {
    "theme": "cave",
    "size": [102, 88],
    "note": "从湾北洞口确认进入后，队伍已在洞内的独木舟上。向北划到右前方点灯的木码头，上岸后向左前方穿过空地，到石阶继续深入。到岔路 A 可先往东然后向北取熟睡草。折回 A，沿西北斜坡上到折角，转向东走到存档点。存档点北面通向翼蜥蜴重种。从南口进巢穴看，近侧右手与远侧左手各有一箱腐龙精华，右后方是龙卷长柄刀，最里面是进化之獠牙，落幕种族之弓在左侧石壁旁。",
    "zones": [
      {"kind": "water", "poly": [[42, 72], [47, 70], [52, 68], [58, 70], [58, 80], [57, 88], [40, 88]]},
      {"kind": "deck", "rect": [48, 71, 8, 4]},
      {"kind": "room", "poly": [[35, 5], [78, 5], [84, 15], [81, 28], [73, 34], [50, 35], [35, 27], [28, 15]]},
      {"kind": "rock", "poly": [[70, 62], [88, 58], [95, 61], [97, 72], [75, 78]]}
    ],
    "paths": [
      { "kind": "boat", "pts": [[49, 84], [49, 73], [52, 73]], "badgeAt": [45, 77], "label": "入口水道", "smooth": false,
        "route": {
          "from": "洞内入口水面",
          "to": "右前方点灯的木码头",
          "steps": ["从狂鲨海湾的北侧用大特莉号接近洞口并确认进入。", "场景切换后已在独木舟上，向北划到右前方点灯的木码头上岸。"],
          "sources": [{"label": "锁屏怪Channel · 海上进洞及码头上岸（28:28–28:41）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=79&t=1708"}, {"label": "桀呐 · 恶食之巢手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}],
          "mode": "乘独木舟"
        }
      },
      { "kind": "main", "pts": [[52, 73], [52, 70], [48, 67], [48, 63], [56, 60], [50, 53]], "label": "上岸穿过空地到岔路 A", "smooth": false,
        "route": {
          "from": "洞内靠岸处",
          "to": "岔路 A",
          "steps": ["从木码头上岸后往左前方穿过空地，在岩壁间上石阶。", "接洞内石路到横向岔路口，右支可取熟睡草，斜坡通向存档点。"],
          "sources": [{"label": "锁屏怪Channel · 木码头与前方石阶（28:38–28:43）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=79&t=1718"}, {"label": "桀呐 · 恶食之巢手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "minor", "pts": [[50, 53], [74, 53], [74, 46]], "label": "东侧熟睡草", "smooth": false,
        "route": {
          "from": "岔路 A",
          "to": "熟睡草宝箱",
          "steps": ["从岔路 A 向右走，转北到岩壁前开箱。", "原路回 A，转走西北斜坡。"],
          "sources": [{"label": "桀呐 · 恶食之巢手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "3DM · 恶食之巢实景及宝箱位置", "url": "https://www.3dmgame.com/gl/3874204_121.html"}]
        }
      },
      { "kind": "stairs", "pts": [[50, 53], [31, 41]], "label": "西北石阶", "smooth": false,
        "route": {
          "from": "岔路 A",
          "to": "西侧折角",
          "steps": ["从 A 走左上方的石阶，到西侧高处折角。"],
          "sources": [{"label": "桀呐 · 恶食之巢手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "3DM · 恶食之巢实景及宝箱位置", "url": "https://www.3dmgame.com/gl/3874204_121.html"}]
        }
      },
      { "kind": "main", "pts": [[31, 41], [59, 41]], "label": "折向东至存档点", "smooth": false,
        "route": {
          "from": "西侧折角",
          "to": "存档点",
          "steps": ["从折角向右走过横向石道，在转北前存档。"],
          "sources": [{"label": "桀呐 · 恶食之巢手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "3DM · 恶食之巢实景及宝箱位置", "url": "https://www.3dmgame.com/gl/3874204_121.html"}]
        }
      },
      { "kind": "stairs", "pts": [[59, 41], [59, 30]], "label": "存档点北阶", "smooth": false,
        "route": {
          "from": "存档点",
          "to": "巢穴南侧",
          "steps": ["在存档点转北上阶，进巢穴南缘后准备迎战。"],
          "sources": [{"label": "桀呐 · 恶食之巢手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "3DM · 恶食之巢实景及宝箱位置", "url": "https://www.3dmgame.com/gl/3874204_121.html"}]
        }
      },
      { "kind": "main", "pts": [[59, 30], [59, 21], [59, 9]], "label": "巢穴纵向通道", "smooth": false,
        "route": {
          "from": "巢穴南侧",
          "to": "进化之獠牙宝箱",
          "steps": ["从南侧接近中央守卫。击败翼蜥蜴重种后，沿中央向北开最里的宝箱。"],
          "sources": [{"label": "桀呐 · 恶食之巢手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "3DM · 恶食之巢实景及宝箱位置", "url": "https://www.3dmgame.com/gl/3874204_121.html"}]
        }
      },
      { "kind": "minor", "pts": [[59, 21], [43, 17], [35, 21]], "label": "沿左壁去弓箱", "smooth": false,
        "route": {
          "from": "巢穴中央",
          "to": "落幕种族之弓宝箱",
          "steps": ["在巢穴中央向左，沿西侧石壁找落幕种族之弓。"],
          "sources": [{"label": "桀呐 · 恶食之巢手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "3DM · 恶食之巢实景及宝箱位置", "url": "https://www.3dmgame.com/gl/3874204_121.html"}]
        }
      },
      { "kind": "minor", "pts": [[59, 21], [46, 12]], "label": "左后方的腐龙精华", "smooth": false,
        "route": {
          "from": "巢穴中央",
          "to": "左后方宝箱",
          "steps": ["从场地中央向左后方走，开靠岩壁的腐龙精华宝箱。"],
          "sources": [{"label": "桀呐 · 恶食之巢手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "3DM · 恶食之巢实景及宝箱位置", "url": "https://www.3dmgame.com/gl/3874204_121.html"}]
        }
      },
      { "kind": "minor", "pts": [[59, 21], [75, 13]], "label": "右后方的长柄刀", "smooth": false,
        "route": {
          "from": "巢穴中央",
          "to": "龙卷长柄刀宝箱",
          "steps": ["转向右后，看右侧远端的宝箱。"],
          "sources": [{"label": "桀呐 · 恶食之巢手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "3DM · 恶食之巢实景及宝箱位置", "url": "https://www.3dmgame.com/gl/3874204_121.html"}]
        }
      },
      { "kind": "minor", "pts": [[59, 21], [67, 25]], "label": "近右腐龙精华", "smooth": false,
        "route": {
          "from": "巢穴中央",
          "to": "进巢后右手宝箱",
          "steps": ["返回巢穴南侧前，检查进门时靠右的第一只宝箱。"],
          "sources": [{"label": "桀呐 · 恶食之巢手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "3DM · 恶食之巢实景及宝箱位置", "url": "https://www.3dmgame.com/gl/3874204_121.html"}]
        }
      }
    ],
    "junctions": [
      {"label": "A", "at": [50, 53], "labelAt": [46, 48], "roads": [1, 2, 3], "note": "往东再转北取熟睡草，往西北沿台阶去存档点。"}
    ],
    "pois": [
      {"kind": "exit", "at": [49, 84], "lp": "l", "to": "on_the_water", "label": "水路返回海上", "note": "击败湾口的历战狂鲨后，从湾内北侧小岛进洞。"},
      {"kind": "ship", "at": [49, 78], "lp": "r", "label": "独木舟（入洞后）", "note": "从海上确认进入后，直接换到洞内独木舟。"},
      {"kind": "landmark", "at": [52, 73], "lp": "r", "label": "点灯木码头", "note": "划到右前方的木码头上岸。"},
      {"kind": "chest", "at": [74, 46], "lp": "r", "tr": [4], "label": "熟睡草"},
      {"kind": "save", "at": [59, 41], "lp": "r", "label": "存档点"},
      {"kind": "boss", "at": [59, 21], "lp": "b", "label": "翼蜥蜴重种"},
      {"kind": "chest", "at": [75, 13], "lp": "r", "tr": [0]},
      {"kind": "chest", "at": [35, 21], "lp": "l", "tr": [1]},
      {"kind": "chest", "at": [59, 9], "lp": "t", "tr": [2]},
      {"kind": "chest", "at": [46, 12], "lp": "l", "tr": [3], "label": "腐龙精华（左后）"},
      {"kind": "chest", "at": [67, 25], "lp": "r", "tr": [3], "label": "腐龙精华（近右）"}
    ]
  }
});

OT2.addDetail("sundering_sea", {
  "whirlpool": {
    "theme": "sea",
    "size": [120, 80],
    "note": "从兽人之滨沿托托哈哈北岸向东，到半岛与高岩岸夹成的海峡。靠近大漩涡后选择「是」，迎战海坊主。胜利后穿过海峡，在出口附近取海兽大弓。此处向东去魔途之岛，向南去「？？？」岛，驶近各岛木码头后选择「登陆」。",
    "zones": [
      {"kind": "water", "rect": [0, 0, 120, 80]},
      {"kind": "forest", "poly": [[0, 50], [14, 46], [30, 48], [40, 54], [44, 62], [40, 72], [34, 80], [0, 80]], "label": "托托哈哈岛（东北岸为特洛甫霍普）"},
      {"kind": "grass", "poly": [[44, 0], [120, 0], [120, 34], [104, 36], [88, 32], [74, 30], [64, 26], [60, 18], [56, 8]], "label": "明之地"},
      {"kind": "water", "circle": [50, 40, 5], "label": "大漩涡"},
      {"kind": "rock", "poly": [[96, 46], [108, 45], [112, 52], [104, 58], [96, 56]], "label": "魔途之岛"},
      {"kind": "sand", "poly": [[62, 67], [65, 65], [76, 62], [80, 70], [72, 76], [62, 72]]}
    ],
    "paths": [
      {"kind": "boat", "pts": [[2, 40], [20, 40], [36, 40], [50, 40]], "label": "从兽人之滨沿托托哈哈北岸东行"},
      {"kind": "boat", "pts": [[50, 40], [60, 44]], "label": "击败海坊主后穿过海峡", "route": {"from": "海峡大漩涡", "to": "海峡出口附近的海兽大弓", "steps": ["在确认窗口选择「是」，开始海坊主战斗。", "胜利后继续航行，经过海峡两侧的岩岬。", "在海峡出口附近直接从船上开启漂浮的红金箱。"], "mode": "驾驶自己的船", "sources": [{"label": "水子哥 · 开战确认 6:20", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=380"}, {"label": "水子哥 · 海坊主战利品、驶出海峡与开箱 11:10–11:42", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=670"}]}},
      {"kind": "boat", "pts": [[60, 44], [56, 33], [54, 26], [52, 18], [50, 12], [46, 7], [45, 2]], "label": "穿过漩涡后沿明之地海岸北上", "route": {"from": "海峡外侧的海兽大弓浮箱附近", "to": "新德尔斯塔一带水湾中的恢复全体SP的李子", "steps": ["驶出海峡后，沿东大陆海岸北上。", "在新德尔斯塔一带找红顶房屋南侧的狭长水湾，驾船进湾开箱。"], "mode": "驾驶自己的船", "sources": [{"label": "水子哥 · 沿东岸入湾取李子 13:09–13:22", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=789"}]}},
      {"kind": "boat", "pts": [[60, 44], [80, 44], [96, 50]], "label": "东行：驶至魔途之岛木码头", "route": {"from": "大漩涡外侧海面", "to": "魔途之岛西侧木码头", "steps": ["从海峡外继续向东，找木码头前有古老石建筑的小岛。", "让自己的船靠近木码头，在提示处选择「登陆」。"], "mode": "驾驶自己的船", "sources": [{"label": "水子哥 · 魔途之岛岸外与登岛 12:34–12:42", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=754"}]}},
      {"kind": "boat", "pts": [[80, 44], [92, 40], [102, 40]], "label": "岛北取至高装饰甲胄"},
      {"kind": "boat", "pts": [[96, 50], [92, 57], [100, 64], [114, 76]], "label": "绕岛西岸南下至东南角"},
      {"kind": "boat", "pts": [[60, 44], [62, 56], [65, 65]], "label": "南下：？？？岛", "route": {"from": "击败海坊主后的东侧水域", "to": "「？？？」岛的木码头", "steps": ["穿过漩涡后转向南边，驶往小岛。", "靠近带灯的木码头后选择「登陆」，到异界之门外围。"], "mode": "驾驶自己的船", "sources": [{"label": "水子哥 · 驶近「？？？」岛和登陆提示 11:56–12:11", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=716"}]}},
      {"kind": "boat", "pts": [[62, 56], [54, 60], [50, 64]], "label": "特洛甫霍普南方浮箱"}
    ],
    "pois": [
      {"kind": "exit", "at": [2, 40], "to": "anchorage_beasting_bay", "label": "往兽人之滨-停泊处", "lp": "b"},
      {"kind": "exit", "at": [20, 40], "to": "on_the_water", "label": "返回海上总图", "lp": "t"},
      {"kind": "boss", "at": [50, 40], "label": "海坊主（大漩涡）", "lp": "b", "note": "驶近漩涡后选择「是」开战。掉落「大海魔物的触须」，用于领取额外的猎人许可证。"},
      {"kind": "chest_red", "at": [60, 44], "tr": [0], "lp": "t", "note": "海峡出口附近的漂浮红金箱，直接从船上开启。"},
      {"kind": "chest", "at": [50, 12], "tr": [1], "lp": "l"},
      {"kind": "exit", "at": [45, 2], "to": "anchorage_new_delsta", "label": "往新德尔斯塔港-停泊处", "lp": "r"},
      {"kind": "exit", "at": [96, 50], "to": "lost_isle", "label": "魔途之岛", "lp": "b"},
      {"kind": "chest", "at": [102, 40], "tr": [2], "lp": "t"},
      {"kind": "chest", "at": [114, 76], "tr": [3], "lp": "l"},
      {"kind": "exit", "at": [65, 65], "to": "gate_of_finis", "label": "往？？？岛", "lp": "r", "note": "靠近小岛木码头后选择「登陆」。岛上另有通往异界之门的剧情条件。"},
      {"kind": "chest", "at": [50, 64], "tr": [4], "lp": "l"}
    ],
    "sources": [
      {"label": "水子哥 · 海峡开战确认 6:20", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=380"},
      {"label": "水子哥 · 胜利报酬、海峡出口、东南两座岛与浮箱 11:10–13:22", "url": "https://www.bilibili.com/video/BV1Hy421a7rw/?t=670"},
      {"label": "123注销 · 魔途之岛领取传承之证【魔导士】0:32–0:40", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=73&t=32"}
    ]
  },
  "lost_isle": {
    "theme": "ruins",
    "size": [186,189],
    "note": "从西南码头向东再向北，过存档点后折向长梯。爬梯后沿直石道北行，到入口告示牌。告示牌左边有一条夜间泛蓝光的隐形步道，向西直达魔术师后裔。要开迷宫里的箱子，从梯顶石道的东岔绕行，先取两只古代诅咒护符，再沿北面回廊绕到告示牌背后。后方岔路向南通返咒项圈，向西南通第三只护符，向北绕行到第四只。第四只护符以东的岔路，向西去大贤者之杖，向东找落幕种族短剑。继续沿外围折回北端，登宽阶到终点告示牌。",
    "zones": [
      {"kind":"room","rect":[46.5,19.5,135,94.5],"label":"露天迷宫"},
      {"kind":"grass","poly":[[46.5,112.5],[180,112.5],[180,135],[127.5,141],[126,162],[79.5,165],[79.5,184.5],[43.5,184.5],[42,144]]},
      {"kind":"room","rect":[6,72,19.5,16.5],"label":"孤塔"},
      {"kind":"water","rect":[0,174,54,15]},
      {"kind":"deck","rect":[12,177,60,7.5]}
    ],
    "paths": [
      {"kind":"main","pts":[[19.5,181.5],[34.5,181.5],[76.5,181.5],[76.5,156],[114,156],[114,136.5]],"label":"西南码头至存档点","smooth":false},
      {"kind":"minor","pts":[[34.5,181.5],[34.5,186]],"label":"停泊处","smooth":false},
      {"kind":"ladder","pts":[[114,136.5],[114,112.5]],"label":"长梯通迷宫入口","smooth":false},
      {"kind":"main","pts":[[114,108],[148.5,108],[148.5,100.5],[123,100.5],[123,91.5],[127.5,91.5],[139.5,91.5],[139.5,87],[133.5,87],[133.5,79.5],[145.5,79.5],[145.5,96]],"label":"东侧折廊至第一只护符","smooth":false},
      {"kind":"minor","pts":[[145.5,96],[154.5,96],[154.5,108],[177,108],[177,100.5],[177,84],[153,84],[153,78],[153,76.5]],"label":"绕东缘至第二只护符","smooth":false},
      {"kind":"main","pts":[[153,78],[177,78],[177,75],[171,75],[171,70.5],[133.5,70.5],[133.5,66],[124.5,66],[124.5,75],[102,75],[102,84],[102,88.5],[91.5,88.5],[91.5,84],[84,84]],"label":"北侧折回告示牌背后","smooth":false},
      {"kind":"minor","pts":[[84,84],[84,93],[106.5,93],[106.5,100.5],[102,100.5],[102,106.5],[85.5,106.5]],"label":"南侧回折取返咒项圈","smooth":false},
      {"kind":"minor","pts":[[84,84],[76.5,84],[66,84],[66,88.5],[54,88.5],[54,108],[51,109.5]],"label":"绕至西南角取第三只护符","smooth":false},
      {"kind":"main","pts":[[84,84],[84,76.5],[66,76.5],[66,70.5],[54,70.5],[54,64.5],[73.5,64.5],[73.5,58.5],[84,58.5],[90,58.5]],"label":"从告示牌背后的岔路向北绕行","smooth":false},
      {"kind":"main","pts":[[90,58.5],[96,58.5]],"label":"第四只护符至北侧分道","smooth":false},
      {"kind":"minor","pts":[[96,58.5],[96,49.5],[78,49.5],[78,42],[85.5,42],[85.5,30],[61.5,30],[61.5,57],[54,57],[54,43.5]],"label":"西北回廊至大贤者之杖","smooth":false},
      {"kind":"main","pts":[[96,58.5],[114,58.5],[114,49.5],[126,49.5],[126,57],[147,57],[147,64.5],[177,64.5],[177,57],[156,57],[156,48]],"label":"沿东侧长回廊至短剑岔路","smooth":false},
      {"kind":"main","pts":[[156,48],[156,42],[177,42],[177,33],[177,25.5],[168,25.5],[168,28.5],[162,28.5],[162,37.5],[145.5,37.5],[145.5,42],[126,42],[93,42],[93,34.5],[105,34.5],[120,34.5],[120,28.5],[142.5,28.5],[142.5,24],[115.5,24]],"label":"东缘绕回北侧终点宽阶","smooth":false},
      {"kind":"hidden","pts":[[114,84],[102,82.5],[84,82.5],[54,82.5],[22.5,84],[10.5,84],[10.5,76.5]],"label":"隐形步道通魔术师后裔","smooth":false,"route":{"from":"入口告示牌「寻找真正的道路」的左侧","to":"孤塔上的魔术师后裔","steps":["从码头后方爬长梯，沿梯顶石道直走到第一块告示牌。","切到夜间，在告示牌左侧找淡蓝光。沿同一方向一直向西，跨过下层折廊，走出迷宫西缘后仍继续直走。","抵达孤塔后与魔术师的后裔对话，取得魔术师之证。"],"mode":"步行","sources":[{"label":"锁屏怪 · 从入口告示牌向西到孤塔（24:40–25:04）","url":"https://www.bilibili.com/video/BV13N411m7ud/?p=48&t=1480"},{"label":"ArrPeeGeeZ · 魔途之岛实走攻略","url":"https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_97.html"},{"label":"桀呐 · 魔途之岛手绘路网","url":"https://www.bilibili.com/opus/788598902476505095"}]}},
      {"kind":"minor","pts":[[145.5,96],[129,96]],"label":"第一只古代诅咒护符","smooth":false},
      {"kind":"minor","pts":[[156,48],[133.5,48]],"label":"短剑宝箱支路","smooth":false},
      {"kind":"minor","pts":[[127.5,91.5],[127.5,75],[124.5,75]],"label":"东侧折廊的北向短路","smooth":false},
      {"kind":"minor","pts":[[177,100.5],[162,100.5],[162,94.5],[169.5,94.5],[169.5,88.5],[153,88.5],[153,84]],"label":"东缘局部支路","smooth":false},
      {"kind":"minor","pts":[[54,108],[69,108],[69,99],[61.5,99],[61.5,93],[76.5,93],[76.5,84]],"label":"西南角台阶的折返支路","smooth":false},
      {"kind":"minor","pts":[[102,100.5],[78,100.5],[78,108]],"label":"返咒项圈前的西折短路","smooth":false},
      {"kind":"minor","pts":[[84,58.5],[84,63],[91.5,63],[118.5,63]],"label":"西中部两条短巷","smooth":false},
      {"kind":"minor","pts":[[91.5,63],[91.5,78]],"label":"西中部南向短巷","smooth":false},
      {"kind":"minor","pts":[[85.5,30],[85.5,25.5],[61.5,25.5],[54,25.5],[54,34.5]],"label":"西北最上方折返支路","smooth":false},
      {"kind":"minor","pts":[[78,49.5],[69,49.5],[69,36],[78,36]],"label":"西北回廊内的小路","smooth":false},
      {"kind":"minor","pts":[[105,34.5],[105,28.5],[94.5,28.5],[94.5,25.5],[100.5,25.5]],"label":"北侧石廊的一条西向回折","smooth":false},
      {"kind":"minor","pts":[[126,42],[126,33],[138,33]],"label":"北侧石廊的一条东向短路","smooth":false},
      {"kind":"minor","pts":[[142.5,24],[157.5,24],[157.5,33]],"label":"北边告示牌前的支路","smooth":false},
      {"kind":"minor","pts":[[120,28.5],[111,28.5]],"label":"北侧横廊的短边","smooth":false},
      {"kind":"minor","pts":[[177,33],[168,33]],"label":"东北角折返支路","smooth":false},
      {"kind":"main","pts":[[114,112.5],[114,108],[114,84]],"label":"梯顶直达入口告示牌","route":{"from":"入口长梯顶","to":"入口告示牌","steps":["爬到两座火盆之间的梯顶，沿直石道向北。","途中向右可进东侧迷宫，直走到较高处的第一块告示牌。"],"sources":[{"label":"锁屏怪 · 登长梯后走直石道到告示牌（07:31–07:44）","url":"https://www.bilibili.com/video/BV13N411m7ud/?p=48&t=451"}]}},
      {"kind":"stairs","pts":[[115.5,24],[115.5,12]],"label":"北端双火盆间的终点宽阶","smooth":false,"route":{"from":"北端石廊","to":"终点告示牌","steps":["绕到北端后，沿两侧有火盆的宽石阶上到独立平台。","阅读终点告示牌后沿同一段宽阶回到迷宫。"],"sources":[{"label":"锁屏怪 · 登北端宽阶阅读告示牌（16:52–17:02）","url":"https://www.bilibili.com/video/BV13N411m7ud/?p=48&t=1012"}]}}
    ],
    "pois": [
      {"kind":"exit","at":[19.5,181.5],"to":"on_the_water","label":"码头（返回海上）","lp":"l","note":"需先击败大漩涡的海坊主，再向东航行即达。"},
      {"kind":"ship","at":[34.5,186],"label":"大特莉号","lp":"r"},
      {"kind":"save","at":[76.5,156],"label":"存档点","lp":"r"},
      {"kind":"landmark","at":[114,84],"label":"告示牌「寻找真正的道路」","lp":"r"},
      {"kind":"chest","at":[129,96],"tr":[0],"lp":"r"},
      {"kind":"chest","at":[153,76.5],"tr":[1],"lp":"l"},
      {"kind":"chest","at":[85.5,106.5],"tr":[2],"lp":"l"},
      {"kind":"chest","at":[51,109.5],"tr":[3],"lp":"r"},
      {"kind":"chest","at":[90,58.5],"tr":[4],"lp":"t"},
      {"kind":"chest","at":[133.5,48],"tr":[5],"lp":"t"},
      {"kind":"chest","at":[54,43.5],"tr":[6],"lp":"r"},
      {"kind":"landmark","at":[115.5,12],"label":"终点告示牌","lp":"b","note":"告示牌提示以心眼辨认正道。回到入口告示牌找向西的隐形路。"},
      {"kind":"landmark","at":[114,112.5],"label":"双火盆梯顶","lp":"l","note":"从两座火盆之间踏上石道，往北走到入口告示牌。"},
      {"kind":"npc","at":[10.5,76.5],"label":"魔术师的后裔","npc":[0],"lp":"t","note":"孤塔上，对话获得魔术师之证，之后此人消失。"}
    ],
    "crossings": [
      {"at":[102,82.5],"labelAt":[90,70.5],"over":13,"under":5,"note":"隐形步道与下层折廊不相通。"},
      {"at":[84,82.5],"labelAt":[66,73.5],"over":13,"under":8,"note":"此处只能沿所在层通过，不相通。"}
    ]
  },
  "gate_of_finis": {
    "theme": "ruins",
    "size": [108, 135],
    "note": "从西南码头沿木栈桥向东，转北上沙滩到存档点。往西从两处残台之间穿入，折西取天空石；往东再转北，在登中央宽石阶前向西折南，取断圆柱间的龙之领巾。沿南道继续向东，转北绕过断墙，树下三只银箱各有一枚芸香花蕾（复苏草之芽）。中央宽石阶和西侧石拱旁的台阶都通到巨门外平台。完成「边狱之书」后从巨门进入，与受伤的阿尔对话，登两段宽阶，穿过红色内门存档，再走北侧窄长石阶进入连战。",
    "zones": [
      { "kind": "water", "rect": [0, 117, 28, 18] },
      { "kind": "sand", "poly": [[8, 82], [27, 73], [80, 74], [99, 71], [104, 90], [88, 109], [37, 108], [35, 119], [28, 119], [25, 109], [12, 105]] },
      { "kind": "rock", "rect": [22, 85, 9, 6], "label": "西侧遗迹" },
      { "kind": "rock", "rect": [48, 87, 8, 6] },
      { "kind": "room", "rect": [27, 73, 54, 7] },
      { "kind": "wall", "rect": [56, 69, 13, 3] },
      { "kind": "room", "rect": [26, 52, 72, 7], "label": "下层平台", "labelAt": [35, 55] },
      { "kind": "room", "rect": [28, 42, 68, 7], "label": "中层平台", "labelAt": [35, 45] },
      { "kind": "room", "rect": [46, 33, 32, 6] },
      { "kind": "wall", "rect": [55, 30, 14, 3] },
      { "kind": "room", "rect": [48, 22, 28, 7], "label": "上层平台", "labelAt": [46, 25] },
      { "kind": "deck", "rect": [5, 119, 27, 8] },
      { "kind": "deck", "rect": [26, 115, 6, 5] }
    ],
    "paths": [
      { "kind": "main", "pts": [[9, 122], [23, 122], [29, 122], [29, 115], [29, 100], [36, 100], [46, 100], [66, 100]], "label": "西南码头至南道与存档点", "smooth": false,
        "route": {
          "from": "西南码头", "to": "岛上存档点与南道东侧岔口",
          "steps": ["沿木栈桥向东，到栈桥末端转北，从短阶上沙滩。", "沿沙地走到存档点。西侧通倒柱宝箱，东侧可去中央石阶或东岸。"],
          "sources": [{"label": "幻幻OvO · 码头上岸与存档点（37:32–37:44）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=119&t=2252"}]
        }
      },
      { "kind": "minor", "pts": [[23, 122], [23, 126]], "label": "大特莉号停靠处" },
      { "kind": "minor", "pts": [[29, 100], [17, 100], [17, 86], [36, 86], [36, 93], [36, 100]], "label": "西侧遗迹回环", "smooth": false },
      { "kind": "minor", "pts": [[66, 100], [80, 100], [90, 92], [93, 87], [93, 79]], "label": "南道向东，绕断墙上东岸坡", "smooth": false,
        "route": {
          "from": "南道东侧岔口", "to": "东岸树下的三只银箱",
          "steps": ["沿沙滩继续向东，到岸边转北，经过断墙和碎石。", "快到坡尽头时看树下。左右各有一只银箱，中间一只稍靠后，每箱一枚芸香花蕾。"],
          "sources": [{"label": "幻幻OvO · 东岸小径与三只银箱（37:46–37:58）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=119&t=2266"}]
        }
      },
      { "kind": "main", "pts": [[62, 71], [62, 62], [62, 55]], "label": "进巨门到阿尔所在的石桥", "smooth": false,
        "route": {
          "from": "已开启的巨门",
          "to": "门内下层平台",
          "steps": ["完成「边狱之书」后回到岛上的巨门，从门口进入。", "在石桥上与受伤的阿尔对话，再向北到第一段宽石阶脚下。"],
          "sources": [{"label": "实机录像 · 进入异界之门（4:11）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=135&t=251"}, {"label": "ArrPeeGeeZ · 异界之门", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_83.html"}]
        }
      },
      { "kind": "stairs", "pts": [[62, 25], [62, 5]], "label": "上层窄长石阶通往决战", "smooth": false,
        "route": {
          "from": "门内存档点",
          "to": "加尔德拉战斗触发点",
          "steps": ["在上层平台存档并做好八人的战斗准备。", "登上北侧窄长石阶，按提示把八人分成两队，进入连战。"],
          "sources": [{"label": "实机录像 · 存档与分队（6:26）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=135&t=386"}]
        }
      },
      { "kind": "minor", "pts": [[36, 93], [28, 93]], "label": "西侧内廊取天空石",
        "route": {
          "from": "西侧遗迹内廊", "to": "西侧倒柱旁的银箱",
          "steps": ["从存档点往西，从两处残台之间向北穿入。", "转西踏上石板平台，在倒柱旁开银箱。"],
          "sources": [{"label": "幻幻OvO · 西侧遗迹银箱（38:10–38:20）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=119&t=2290"}, {"label": "桀呐 · ？？？岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "main", "pts": [[66, 100], [66, 92], [66, 84]], "label": "中央石板道至宽阶下", "smooth": false },
      { "kind": "stairs", "pts": [[17, 86], [18, 83], [22, 81], [26, 81]], "label": "西岸弧形阶至独立石拱", "smooth": false,
        "route": {
          "from": "西侧遗迹回环", "to": "独立石拱旁的落脚处",
          "steps": ["沿西侧遗迹走到海边，登弧形石阶到石拱旁。", "再向东登短石阶，接门外上层平台。"],
          "sources": [{"label": "幻幻OvO · 沿西侧台阶下到海岸（39:12–39:20）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=119&t=2352"}]
        }
      },
      { "kind": "minor", "pts": [[66, 77], [79, 77]], "label": "北侧长廊东端" },
      { "kind": "minor", "pts": [[66, 92], [55, 92], [55, 97]], "label": "从北行横廊折回取龙之领巾", "smooth": false,
        "route": {
          "from": "存档点东侧的中央石板道",
          "to": "龙之领巾宝箱",
          "steps": ["从存档点沿南道向东，过岔口转北。", "在登中央宽阶前向西进残台，再折南到两根断圆柱之间的红箱。"],
          "sources": [{"label": "幻幻OvO · 断圆柱间的红箱（38:24–38:28）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=119&t=2304"}, {"label": "桀呐 · ？？？岛手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}]
        }
      },
      { "kind": "minor", "pts": [[93, 79], [87, 79]], "label": "东北坡顶左侧宝箱" },
      { "kind": "minor", "pts": [[93, 79], [93, 73]], "label": "东北坡顶前方宝箱" },
      { "kind": "minor", "pts": [[93, 79], [99, 79]], "label": "东北坡顶右侧宝箱" },
      { "kind": "stairs", "pts": [[62, 55], [62, 45]], "label": "第一段宽石阶通往中层平台", "badgeAt": [54, 50], "smooth": false },
      { "kind": "stairs", "pts": [[62, 45], [62, 36]], "label": "第二段宽石阶通往红色内门前", "badgeAt": [54, 40], "smooth": false },
      { "kind": "main", "pts": [[62, 36], [62, 31], [62, 25]], "label": "穿红色内门到上层存档点", "badgeAt": [70, 32], "smooth": false,
        "route": {
          "from": "第二段宽石阶顶",
          "to": "门内存档点",
          "steps": ["从阿尔所在的石桥向北，连续登上两段中央宽石阶。", "从石阶顶穿过红色内门，到上层平台存档。"],
          "sources": [{"label": "实机录像 · 两段石阶与红色内门（5:02）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=135&t=302"}, {"label": "ArrPeeGeeZ · 异界之门", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_83.html"}]
        }
      },
      { "kind": "minor", "pts": [[30, 55], [62, 55], [94, 55]], "label": "下层平台东西两侧", "badgeAt": [81, 55], "smooth": false },
      { "kind": "minor", "pts": [[32, 45], [62, 45], [92, 45]], "label": "中层平台东西两侧", "badgeAt": [81, 45], "smooth": false },
      { "kind": "stairs", "pts": [[66, 84], [66, 77]], "label": "方柱间的中央宽石阶", "badgeAt": [72, 83], "smooth": false,
        "route": {
          "from": "中央石板道北端", "to": "巨门外上层平台",
          "steps": ["沿中央石板道向北走到底。", "从两座方形柱座之间登宽石阶，上到巨门外的平台。"],
          "sources": [{"label": "幻幻OvO · 登中央宽石阶（39:04–39:12）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=119&t=2344"}]
        }
      },
      { "kind": "stairs", "pts": [[26, 81], [30, 77]], "label": "西侧石拱旁的短石阶", "badgeAt": [32, 82], "smooth": false },
      { "kind": "main", "pts": [[30, 77], [62, 77], [66, 77]], "label": "巨门外上层平台", "badgeAt": [48, 76], "smooth": false },
      { "kind": "main", "pts": [[62, 77], [62, 71]], "label": "由门外平台走到巨门", "badgeAt": [57, 78], "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [9, 122], "to": "on_the_water", "label": "西南码头（返回海上）", "lp": "t", "note": "需先击败海坊主；从兽人之滨-停泊处出航经大漩涡南下最近。" },
      { "kind": "ship", "at": [23, 126], "label": "大特莉号", "lp": "r" },
      { "kind": "save", "at": [46, 100], "label": "岛上存档点", "lp": "b" },
      { "kind": "chest", "at": [28, 93], "tr": [0], "lp": "l" },
      { "kind": "chest_red", "at": [55, 97], "tr": [1], "lp": "t" },
      { "kind": "chest", "at": [87, 79], "tr": [2], "label": "复苏草之芽①", "lp": "b" },
      { "kind": "chest", "at": [99, 79], "tr": [2], "label": "复苏草之芽③", "lp": "r" },
      { "kind": "chest", "at": [93, 73], "tr": [2], "label": "复苏草之芽②", "lp": "t" },
      { "kind": "gate", "at": [62, 71], "label": "异界之门（巨门）", "lp": "l", "note": "完成「旅人的行囊」「收集稀有书籍」「边狱之书」后开启。门未开时也能取岛上的宝箱。" },
      { "kind": "npc", "at": [62, 62], "label": "旅行者 阿尔", "npc": [0], "lp": "r" },
      { "kind": "save", "at": [62, 25], "label": "门内存档点", "lp": "r" },
      { "kind": "boss", "at": [62, 5], "label": "全知之眼 → 黑咒帝加尔德拉", "lp": "l", "note": "8人分两队连战，建议80级以上。奖励隔离缎带。" },
      { "kind": "gate", "at": [62, 31], "label": "红色内门", "lp": "l" }
    ]
  }
});
