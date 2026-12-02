OT2.addDetail("winterlands", {
  "frigit_isle": {
    "theme": "castle",
    "size": [100, 70],
    "note": "从南面沿长阶上到入口，穿过铁门才到广场。大监狱在广场北面，右上并列示意二楼和三楼。广场向东去食堂，艾美拉德在食堂东北角。先观察门外的囚犯，再找广场中央的贝尔取防寒衣。图书室在食堂旁，劳动报告在室内北侧第一个书架。第四天在食堂后面的仓库会合，夜里从广场西端建筑进地下道。",
    "zones": [
      { "kind": "water", "poly": [[0, 56], [30, 60], [45, 62], [45, 70], [0, 70]] },
      { "kind": "water", "poly": [[55, 62], [70, 60], [100, 56], [100, 70], [55, 70]] },
      { "kind": "building", "rect": [28, 4, 26, 14], "label": "大监狱（1F）" },
      { "kind": "room", "rect": [60, 2, 18, 12], "label": "2F" },
      { "kind": "room", "rect": [80, 2, 18, 10], "label": "3F" },
      { "kind": "plaza", "circle": [50, 38, 7], "label": "广场" },
      { "kind": "building", "rect": [70, 40, 14, 6], "label": "食堂" },
      { "kind": "building", "rect": [57, 27, 11, 6], "label": "图书室" },
      { "kind": "building", "rect": [1, 30, 7, 6] },
      { "kind": "rock", "rect": [84, 24, 14, 10], "label": "采掘场" },
      { "kind": "wall", "rect": [74, 50, 3, 10] },
      { "kind": "snow", "rect": [60, 44, 12, 10] }
    ],
    "paths": [
      { "kind": "stairs", "pts": [[50, 68], [50, 58]], "label": "南面上行到监狱铁门", "route": { "from": "弗里吉特监狱岛入口一侧", "to": "监狱广场", "steps": ["过港区后沿长阶向上，来到铁门外。", "过正门，沿雪地进入广场。"], "sources": [{ "label": "庸人自扰的阿扰 · 1:03–1:22 南侧长阶、铁门及广场", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=143&t=63" }] } },
      { "kind": "main", "pts": [[50, 58], [50, 45], [50, 38], [50, 26], [48, 18]], "label": "广场—大监狱正路" },
      { "kind": "main", "pts": [[50, 38], [34, 38], [16, 38], [6, 38]], "label": "广场往西端越狱入口", "smooth": false, "route": { "to": "西端建筑的地下道入口", "steps": ["办完三件事后去食堂后方的仓库会合。", "夜间与艾美拉德同行，向西进入广场尽头的建筑，发现地下道。"], "sources": [{ "label": "ArrPeeGeeZ · 奥斯瓦尔德第1章逐步流程", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_23.html" }, { "label": "AppMedia · 监狱设施与地下道入口实拍", "url": "https://appmedia.jp/octopathtraveler2/76513352" }, { "label": "Game8 · 监狱岛宝箱清单", "url": "https://game8.jp/octopathtraveler2/515213" }], "from": "大监狱广场" } },
      { "kind": "minor", "pts": [[64, 38], [62, 34]], "label": "食堂旁往图书室", "route": { "from": "食堂旁的东侧路段", "to": "图书室的劳动报告", "steps": ["先调查大监狱二楼楼梯口的囚犯，拿到劳动报告所在位置的情报。", "到食堂旁的图书室，查北侧第一个书架。"], "sources": [{ "label": "ArrPeeGeeZ · 奥斯瓦尔德第1章逐步流程", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_23.html" }, { "label": "AppMedia · 监狱设施与地下道入口实拍", "url": "https://appmedia.jp/octopathtraveler2/76513352" }, { "label": "Game8 · 监狱岛宝箱清单", "url": "https://game8.jp/octopathtraveler2/515213" }] } },
      { "kind": "main", "pts": [[50, 38], [64, 38], [68, 38], [78, 38], [89, 36]], "label": "广场往东经食堂至采掘场" },
      { "kind": "minor", "pts": [[68, 38], [70, 50], [80, 54]], "label": "东门" },
      { "kind": "minor", "pts": [[48, 18], [42, 16]], "label": "1F牢房" },
      { "kind": "stairs", "pts": [[48, 18], [54, 12], [62, 10]], "label": "楼梯上2F" },
      { "kind": "minor", "pts": [[62, 10], [76, 10]], "label": "2F走廊" },
      { "kind": "minor", "pts": [[62, 10], [62, 5]], "label": "2F西北牢房", "route": { "from": "大监狱二楼走廊", "to": "二楼西北牢房", "steps": ["上到二楼后查看西北牢房里的宝箱。"], "sources": [{ "label": "ArrPeeGeeZ · 奥斯瓦尔德第1章逐步流程", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_23.html" }, { "label": "AppMedia · 监狱设施与地下道入口实拍", "url": "https://appmedia.jp/octopathtraveler2/76513352" }, { "label": "Game8 · 监狱岛宝箱清单", "url": "https://game8.jp/octopathtraveler2/515213" }] } },
      { "kind": "stairs", "pts": [[76, 10], [84, 10]], "label": "楼梯上3F" },
      { "kind": "minor", "pts": [[84, 10], [92, 12], [95, 14]], "label": "3F东侧阳台", "route": { "from": "大监狱三楼", "to": "东侧阳台", "steps": ["上楼后向东，沿走廊到阳台取醒神李子。"], "sources": [{ "label": "ArrPeeGeeZ · 奥斯瓦尔德第1章逐步流程", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_23.html" }, { "label": "AppMedia · 监狱设施与地下道入口实拍", "url": "https://appmedia.jp/octopathtraveler2/76513352" }, { "label": "Game8 · 监狱岛宝箱清单", "url": "https://game8.jp/octopathtraveler2/515213" }] } },
      { "kind": "minor", "pts": [[50, 58], [58, 58]], "label": "正门（通关后开放）" }
    ],
    "pois": [
      { "kind": "exit", "at": [50, 68], "to": "frigit_isle_anchorage", "label": "往入口/停泊所", "lp": "r", "dir": "南" },
      { "kind": "exit", "at": [6, 38], "to": "prison_underground_passage", "label": "逃生路线", "lp": "t", "dir": "西", "note": "第四天夜晚调查广场西端建筑打开逃生路线，进入监狱地下道。" },
      { "kind": "npc", "at": [48, 62], "label": "186666号囚犯（通关后夜晚）", "npc": [5], "lp": "l" },
      { "kind": "hidden", "at": [58, 58], "label": "铁壁坚果（通关后）", "lp": "r", "note": "奥斯瓦尔德全章通关后乘船重返，正门开放后可拿到的隐藏道具；具体位置以正门附近示意。" },
      { "kind": "npc", "at": [56, 41], "label": "广场中央的囚犯们/贝尔", "npc": [2], "lp": "r", "note": "与贝尔交涉拿防寒衣；先观察食堂门外的囚犯得知贝尔的弱点。" },
      { "kind": "npc", "at": [78, 38], "label": "食堂的囚犯们", "npc": [1], "lp": "b", "note": "食堂右上角观察艾美拉德拉入伙；食堂门外的囚犯知道贝尔的弱点。" },
      { "kind": "npc", "at": [62, 34], "label": "图书室的狱卒", "npc": [3], "lp": "t", "note": "图书室北侧第一个书架取「劳动报告」；左上角躲着带火之精灵石的囚犯。" },
      { "kind": "npc", "at": [80, 54], "label": "东门狱卒", "npc": [4], "lp": "r" },
      { "kind": "npc", "at": [42, 16], "label": "开场的囚犯", "npc": [0], "lp": "l", "note": "第1章开场夜晚强夺夺回笔记；2楼楼梯口另有可观察的囚犯（知道劳动报告位置）。" },
      { "kind": "chest", "at": [62, 5], "tr": [0], "label": "黑暗之瓶", "lp": "l" },
      { "kind": "chest", "at": [95, 14], "tr": [1], "label": "醒神李子", "lp": "l" }
    ],
    "sources": [
      { "label": "庸人自扰的阿扰 · 3:46–5:34 监狱正门、楼梯与牢房", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=143&t=226" },
      { "label": "ArrPeeGeeZ · 奥斯瓦尔德第1章逐步流程", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_23.html" },
      { "label": "AppMedia · 监狱设施与地下道入口实拍", "url": "https://appmedia.jp/octopathtraveler2/76513352" },
      { "label": "Game8 · 监狱岛宝箱清单", "url": "https://game8.jp/octopathtraveler2/515213" }
    ]
  },
  "prison_underground_passage": {
    "theme": "dungeon",
    "size": [100, 75],
    "note": "从广场西端建筑换景后沿弧形石阶下行。治愈葡萄在上层平台右手牢房，梯子就在该平台前缘。下梯后进右手拱门，再沿内廊向左绕到梯子背后取醒神李子。回到梯脚，往西从断阶下找罪人之杖，往东下宽阶到断头台。断头台背后贴北墙入暗道向西取项链。折返后往东搜牢房取橄榄，经商人和存档点，下东斜阶进入战场。典狱长战后打穿战场中央北墙，剧情前往监狱岛入口。",
    "zones": [
      {"kind": "room", "rect": [11, 4, 15, 11]},
      {"kind": "room", "rect": [37, 11, 34, 10]},
      {"kind": "room", "rect": [50, 26, 30, 15]},
      {"kind": "room", "rect": [11, 35, 41, 8]},
      {"kind": "room", "rect": [10, 48, 38, 14]},
      {"kind": "room", "rect": [44, 51, 35, 11]},
      {"kind": "room", "rect": [79, 57, 19, 16]}
    ],
    "paths": [
      {"kind": "main", "pts": [[18, 7], [22, 7], [24, 11]], "label": "西端建筑换景后进入上层", "smooth": false},
      {"kind": "stairs", "pts": [[24, 11], [30, 17], [38, 20]], "label": "弧形石阶下到上层牢房平台", "smooth": false, "route": {"from": "换景入口", "to": "上层牢房平台", "steps": ["沿弧形楼梯下行，到了楼梯下的平台往右进囚室。"], "sources": [{"label": "阿扰实录 · P3 4:49–5:02，建筑换景、弧形石阶与治愈葡萄囚室", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=289"}]}},
      {"kind": "minor", "pts": [[53, 20], [53, 15], [56, 12]], "label": "上层右手牢房取治愈葡萄", "smooth": false, "route": {"from": "上层平台", "to": "治愈葡萄", "steps": ["沿上层平台往右，进围栏后的牢房取箱，折回外廊。"], "sources": [{"label": "阿扰实录 · P3 4:49–5:02，建筑换景、弧形石阶与治愈葡萄囚室", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=289"}]}},
      {"kind": "main", "pts": [[38, 20], [53, 20], [65, 20]], "label": "上层外廊走到前缘梯口", "smooth": false},
      {"kind": "ladder", "pts": [[65, 20], [65, 39]], "label": "牢房平台前缘下直梯", "smooth": false, "route": {"from": "上层外廊前缘", "to": "下层囚室外廊", "steps": ["走到囚室外廊的栏杆缺口，下直梯到下一层。"], "sources": [{"label": "阿扰实录 · P3 6:56–7:01，上层平台与梯子", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=416"}]}},
      {"kind": "minor", "pts": [[76, 39], [76, 30], [70, 28], [65, 28], [59, 28]], "label": "从下层右拱门绕到梯背取醒神李子", "smooth": false, "route": {"from": "梯脚右侧拱门", "to": "醒神李子", "steps": ["下梯后向右走，从右手拱门往里走。", "进门后沿内廊向左，绕到梯子后方取箱，原路回外廊。"], "sources": [{"label": "阿扰实录 · P3 7:49–7:55，从右侧拱门绕入内廊取醒神李子", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=469"}]}},
      {"kind": "main", "pts": [[47, 39], [65, 39], [76, 39]], "label": "梯脚外廊向西到断阶、向东到宽阶", "smooth": false},
      {"kind": "hidden", "pts": [[47, 39], [36, 39], [25, 39], [20, 39], [20, 35]], "label": "从前景断阶下向西取罪人之杖", "smooth": false, "route": {"from": "梯脚西侧断阶下", "to": "罪人之杖", "steps": ["下梯后沿外廊往西，从前景断楼梯遮住的路走过去。", "到西面牢房后向里取杖，循原路回外廊。"], "sources": [{"label": "阿扰实录 · P3 7:56–8:03，梯脚往西穿断阶暗道取罪人之杖", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=476"}]}},
      {"kind": "stairs", "pts": [[76, 39], [76, 46], [69, 54]], "label": "外廊东侧宽石阶下到断头台层", "smooth": false, "route": {"from": "下层外廊东侧", "to": "最低层", "steps": ["取完西侧宝箱后沿外廊向东，从大拱门前的宽石阶下到最底层。"], "sources": [{"label": "阿扰实录 · P3 8:44–8:55，右侧大阶、断头台北侧暗道", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=524"}]}},
      {"kind": "main", "pts": [[69, 54], [69, 58], [75, 58], [79, 58]], "label": "最低层向东经过牢房、商人与存档点", "smooth": false},
      {"kind": "hidden", "pts": [[69, 54], [60, 54], [60, 49], [45, 49], [35, 49], [35, 55], [23, 55], [23, 51]], "label": "从断头台北墙向西入暗道取项链", "smooth": false, "route": {"from": "最底层断头台旁", "to": "古旧的项链", "steps": ["从宽阶下到底层，往左到断头台后方，贴北墙进入暗道。", "沿暗道往西，在末端小牢房取项链，再原路返回。"], "sources": [{"label": "阿扰实录 · P3 9:45–10:06，古旧的项链与暗道折返", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=585"}]}},
      {"kind": "stairs", "pts": [[79, 58], [83, 61], [89, 67], [93, 67]], "label": "存档后下东斜阶进入宽阔战场", "smooth": false, "route": {"from": "存档平台", "to": "典狱长戴维斯", "steps": ["在商人旁存档，再从东侧斜石阶往右下。进入宽阔厅室即触发战斗。"], "sources": [{"label": "阿扰实录 · P3 11:32–11:44，从存档台沿东斜阶进入战场", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=692"}]}},
      {"kind": "minor", "pts": [[69, 58], [69, 51], [73, 50]], "label": "东侧牢房取还魂橄榄", "smooth": false, "route": {"from": "下层东侧廊道", "to": "还魂橄榄", "steps": ["从断头台折回后往东，进这一侧的牢房取箱，出门继续向东就是商人。"], "sources": [{"label": "阿扰实录 · P3 10:56–11:06，还魂橄榄、商人与存档平台", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=656"}]}},
      {"kind": "hidden", "pts": [[93, 67], [93, 62], [93, 56]], "label": "典狱长战后打通中央北墙", "smooth": false, "route": {"from": "典狱长战场", "to": "监狱岛入口东侧崖道", "steps": ["击败戴维斯后，剧情中奥斯瓦尔德打穿战场正对的中央拱墙。", "第2章剧情接到监狱岛入口东侧的雪崖洞口。"], "sources": [{"label": "阿扰实录 · P3 29:30–29:57，奥斯瓦尔德打穿战场北墙", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=1770"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [18, 7], "to": "frigit_isle", "label": "广场西端入口", "lp": "r", "dir": "北"},
      {"kind": "danger", "at": [31, 17], "label": "霜冻鼹鼠·冰之精灵", "lp": "b", "note": "敌人都怕火/光，适合先练到4级左右。"},
      {"kind": "stairs", "at": [33, 18], "label": "弧形石阶", "lp": "r"},
      {"kind": "chest", "at": [56, 12], "tr": [0], "label": "治愈葡萄", "lp": "t"},
      {"kind": "stairs", "at": [65, 23], "label": "直梯", "lp": "r"},
      {"kind": "chest", "at": [59, 28], "tr": [1], "label": "醒神李子", "lp": "l"},
      {"kind": "landmark", "at": [43, 38], "label": "前景断楼梯", "lp": "t", "note": "这段旧楼梯在前景遮住下层西行暗道。"},
      {"kind": "chest", "at": [20, 35], "tr": [2], "label": "罪人之杖", "lp": "l"},
      {"kind": "landmark", "at": [64, 54], "label": "断头台", "lp": "b"},
      {"kind": "chest", "at": [23, 51], "tr": [3], "label": "古旧的项链", "lp": "l"},
      {"kind": "chest", "at": [73, 50], "tr": [4], "label": "还魂橄榄", "lp": "t"},
      {"kind": "peddler", "at": [75, 60], "label": "神秘囚犯商店", "npc": [0], "lp": "b"},
      {"kind": "save", "at": [79, 58], "label": "存档点", "lp": "r"},
      {"kind": "boss", "at": [93, 67], "label": "典狱长戴维斯", "lp": "b"},
      {"kind": "exit", "at": [93, 56], "to": "frigit_isle_anchorage", "label": "打通北墙", "lp": "t", "dir": "北", "note": "击败戴维斯后打穿战场北面的中央拱墙，随剧情换景。"}
    ],
    "crossings": [
      {"at": [65, 28], "over": 4, "under": 5, "note": "梯背内廊", "labelAt": [88, 28]}
    ],
    "junctions": [
      {"label": "A", "at": [76, 39], "roads": [5, 6, 8], "note": "从右侧拱门绕取李子，向西找断阶暗道，宽阶向下去断头台。", "labelAt": [83, 39]},
      {"label": "B", "at": [69, 54], "roads": [8, 9, 10], "note": "贴断头台北墙往西取项链，往东找牢房、商人和存档。", "labelAt": [59, 62]}
    ],
    "sources": [
      {"label": "阿扰实录 · P3 4:49–5:02，建筑换景、弧形石阶与治愈葡萄囚室", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=289"},
      {"label": "阿扰实录 · P3 6:56–7:01，上层平台与梯子", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=416"},
      {"label": "阿扰实录 · P3 7:49–7:55，从右侧拱门绕入内廊取醒神李子", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=469"},
      {"label": "阿扰实录 · P3 7:56–8:03，梯脚往西穿断阶暗道取罪人之杖", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=476"},
      {"label": "阿扰实录 · P3 8:44–8:55，右侧大阶、断头台北侧暗道", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=524"},
      {"label": "阿扰实录 · P3 9:45–10:06，古旧的项链与暗道折返", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=585"},
      {"label": "阿扰实录 · P3 10:56–11:06，还魂橄榄、商人与存档平台", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=656"},
      {"label": "阿扰实录 · P3 11:32–11:44，从存档台沿东斜阶进入战场", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=692"},
      {"label": "阿扰实录 · P3 29:30–29:57，奥斯瓦尔德打穿战场北墙", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=3&t=1770"},
      {"label": "手绘地图 · 监狱地下道", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "ArrPeeGeeZ · 监狱地下道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_23.html"}
    ]
  },
  "frigit_isle_anchorage": {
    "theme": "port",
    "size": [100, 85],
    "note": "第2章从入口东侧的崖洞出来，沿雪崖向西，在正门前岔出的崖边高处取治愈葡萄。正门剧情后可在门前存档，从南面的长石桥换景到停泊所。主路向西，上左边长阶取魔导坚果。折回下横阶后靠右，绕到前景岩石后的台地取醒神李子。过存档点后遇增援，战后到临水小屋做冰舟。先靠上方小岛，走弧形石阶取冰之精灵石，再乘冰舟靠下方岛东埠。登陆后沿同一座岛的雪路步行向西到西埠，触发出海与科尔德凯普剧情。全章通关后，自己的大船靠停泊所主岸西侧码头，沿陆路向东折回石桥可从开放的正门进入大监狱。",
    "zones": [
      {"kind": "water", "poly": [[0, 48], [16, 46], [30, 52], [47, 56], [53, 60], [63, 61], [70, 57], [84, 53], [100, 55], [100, 85], [0, 85]]},
      {"kind": "snow", "poly": [[30, 17], [40, 11], [54, 12], [63, 5], [81, 5], [83, 13], [97, 8], [97, 20], [82, 22], [73, 24], [70, 26], [63, 25], [54, 22], [44, 24], [33, 23]]},
      {"kind": "snow", "poly": [[59, 30], [73, 30], [79, 36], [89, 41], [88, 51], [75, 54], [68, 56], [61, 60], [51, 61], [49, 57], [39, 52], [26, 49], [22, 44], [30, 43], [46, 38], [46, 29], [55, 30]]},
      {"kind": "cliff", "rect": [48, 40, 13, 7]},
      {"kind": "house", "rect": [45, 53, 8, 6]},
      {"kind": "deck", "rect": [50, 60, 7, 4]},
      {"kind": "deck", "rect": [35, 68, 4, 3]},
      {"kind": "deck", "rect": [20, 75, 5, 4]},
      {"kind": "deck", "rect": [10, 75, 4, 4]},
      {"kind": "deck", "rect": [19, 49, 8, 4]},
      {"kind": "snow", "poly": [[22, 67], [26, 60], [32, 60], [35, 63], [36, 68], [35, 71], [28, 73], [21, 71]]},
      {"kind": "snow", "poly": [[13, 74], [19, 73], [22, 75], [22, 78], [18, 81], [13, 80], [11, 78]]}
    ],
    "paths": [
      {"kind": "main", "pts": [[96, 12], [91, 17], [77, 17], [62, 21], [47, 21], [53, 16], [60, 16], [68, 20], [71, 20], [71, 9]], "label": "东崖洞沿崖绕到大监狱正门", "smooth": false, "route": {"from": "地下道崖洞出口", "to": "正门与门前存档", "steps": ["出洞后不能再从洞口折回。", "沿崖道向西走，经坡脚折回上坡，进入大监狱正门前的空地。"], "sources": [{"label": "阿扰实录 · P4 2:54–3:27，东侧洞口出来后无法返回", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=174"}]}},
      {"kind": "minor", "pts": [[47, 21], [42, 20], [38, 17]], "label": "门前崖道西侧平台取治愈葡萄", "smooth": false, "route": {"from": "正门前崖道", "to": "治愈葡萄", "steps": ["经过火把石洞，来到向正门上坡前的分岔。", "往左走到崖边平台取葡萄，再折回上坡。"], "sources": [{"label": "阿扰实录 · P4 4:40–4:50，沿崖道向西取葡萄及正门剧情", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=280"}]}},
      {"kind": "stairs", "pts": [[71, 20], [76, 22], [71, 26], [71, 29], [71, 32], [71, 35]], "label": "正门南面的长石桥下到停泊所", "smooth": false, "route": {"from": "正门外双火盆", "to": "停泊所北端桥头", "steps": ["在正门外的存档点补存后，到双火盆之间往南下长阶石桥。", "桥上换景，抵达画面北缘的停泊所桥头。"], "sources": [{"label": "阿扰实录 · P4 6:58–7:16，从正门南侧下石桥换到停泊所", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=418"}]}},
      {"kind": "main", "pts": [[71, 35], [76, 37], [73, 40], [64, 42]], "label": "从停泊所桥头绕平台向西", "smooth": false},
      {"kind": "stairs", "pts": [[64, 42], [68, 46], [66, 49]], "label": "下到停泊所主路的短横阶", "smooth": false},
      {"kind": "minor", "pts": [[66, 49], [74, 48], [79, 49], [83, 51]], "label": "横阶后向右绕岩石取醒神李子", "smooth": false, "route": {"from": "横阶下岔路", "to": "醒神李子", "steps": ["下双火盆旁的横向石阶。", "在阶下向右绕过前景岩石，到独立台地取李子，原路折回主路。"], "sources": [{"label": "阿扰实录 · P4 8:29–9:22，回到主路、下横阶走右侧岩后取李子", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=509"}]}},
      {"kind": "main", "pts": [[66, 49], [57, 47], [53, 48], [48, 50], [40, 49], [34, 49]], "label": "沿主路下坡经过存档与增援狱卒", "smooth": false, "route": {"from": "取李子岔路", "to": "靠近大船的狱卒", "steps": ["折回阶下，沿雪路往西南下坡，经存档台到靠大船的路段。", "越狱剧情在这里遭遇狱卒增援。"], "sources": [{"label": "阿扰实录 · P4 10:15–10:44，主路西面大船与狱卒增援", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=615"}]}},
      {"kind": "stairs", "pts": [[64, 42], [58, 42], [53, 37], [50, 32], [43, 32]], "label": "西侧长石阶上崖取魔导坚果", "smooth": false, "route": {"from": "横阶上方的主路", "to": "魔导坚果", "steps": ["上北面的长石阶，到了崖顶沿平台往左取坚果。", "沿同一段长石阶回主路。"], "sources": [{"label": "阿扰实录 · P4 7:52–7:57，西侧长阶上崖取魔导坚果", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=472"}]}},
      {"kind": "boat", "pts": [[53, 63], [49, 67], [43, 70], [40, 73], [34, 75]], "label": "小屋侧木埠乘冰舟向西", "smooth": false, "route": {"from": "小屋旁的木埠", "to": "西侧两个岛之间", "steps": ["战后在小屋避难，剧情做出冰舟。", "从屋外的木埠下水，向西划到两个岛之间。"], "sources": [{"label": "阿扰实录 · P4 17:04–17:16，小屋外木埠下水", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1024"}]}},
      {"kind": "boat", "pts": [[34, 75], [35, 73], [39, 71], [37, 70]], "label": "绕到上方小岛东侧木埠", "smooth": false, "route": {"from": "两个小岛之间的水面", "to": "上方小岛东埠", "steps": ["先朝上方小岛划，在小岛东侧靠有灯柱的木埠。"], "sources": [{"label": "阿扰实录 · P4 17:50–17:57，冰舟靠上方岛，再走弧形石阶取冰之精灵石", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1070"}]}},
      {"kind": "boat", "pts": [[34, 75], [30, 76], [27, 78], [23, 77]], "label": "从水面往下方剧情岛东埠", "smooth": false, "route": {"from": "小岛之间的水面", "to": "下方岛东侧码头", "steps": ["从取宝小岛回到水面，向西南划到下方岛，靠东岸木埠触发剧情。"], "sources": [{"label": "阿扰实录 · P4 18:57–19:07，上方岛下阶重新乘冰舟，往下方岛东埠", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1137"}]}},
      {"kind": "minor", "pts": [[53, 48], [50, 53], [49, 58], [53, 63]], "label": "临水小屋通屋外的下水木埠", "smooth": false, "route": {"from": "增援战后折向的小屋", "to": "下水木埠", "steps": ["战后返回雪坡下方的临水小屋。完成小屋剧情，从屋门出来沿岸到旁边木埠。"], "sources": [{"label": "阿扰实录 · P4 13:10–13:23，往临水小屋避难", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=790"}]}},
      {"kind": "stairs", "pts": [[37, 70], [34, 70], [32, 68], [31, 66], [26, 66]], "label": "上岸走弧形石阶取冰之精灵石", "smooth": false, "route": {"from": "上方小岛东埠", "to": "冰之精灵石", "steps": ["上岸后沿右缘的弧形石阶上去，向左走到宝箱。", "取箱后原路下阶回东侧木埠，再乘冰舟去下方岛。"], "sources": [{"label": "阿扰实录 · P4 17:50–17:57，冰舟靠上方岛，再走弧形石阶取冰之精灵石", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1070"}]}},
      {"kind": "boat", "pts": [[12, 77], [7, 77], [4, 79]], "label": "由岛西码头进入出海剧情", "smooth": false, "route": {"from": "下方岛西侧码头", "to": "剧情抵达科尔德凯普", "steps": ["从西侧木埠接入出海剧情，奥斯瓦尔德乘冰舟离岛，之后抵达科尔德凯普。"], "sources": [{"label": "阿扰实录 · P4 26:25–26:44，出海剧情", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1585"}]}},
      {"kind": "main", "pts": [[23, 77], [20, 76], [17, 76], [15, 76], [12, 77]], "label": "下方岛东埠沿雪路步行往西埠", "smooth": false, "route": {"from": "下方岛东侧码头", "to": "下方岛西侧码头", "steps": ["东埠上岸，剧情后从东埠一侧向西步行穿过岛上雪地。", "走到西侧灯柱旁的另一处木埠才触发出海剧情。"], "sources": [{"label": "阿扰实录 · P4 24:27–24:33，从下方岛东埠沿雪路走到西埠", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1467"}]}},
      {"kind": "main", "pts": [[34, 49], [29, 49], [25, 51], [22, 51]], "label": "通关后大船从主岸西侧码头靠岸", "smooth": false, "route": {"from": "停泊所主路西端", "to": "大船码头", "steps": ["奥斯瓦尔德全章通关后乘自己的船抵达大船码头。", "从西侧码头向东，沿主路折回长石桥。正门开放，可以进入大监狱。"], "sources": [{"label": "幻幻实录 · P133 0:28–1:14，通关后在停泊所西面大船码头登岛", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=133&t=28"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [96, 12], "to": "prison_underground_passage", "label": "地下道崖洞出口", "lp": "l", "dir": "东", "note": "第2章从此出来，洞口无法折返地下道。"},
      {"kind": "exit", "at": [71, 9], "to": "frigit_isle", "label": "监狱正门", "lp": "t", "dir": "北", "note": "第2章正门紧闭。全章通关后，可从停泊所过长石桥，经开放的正门进入广场。"},
      {"kind": "chest", "at": [38, 17], "tr": [0], "label": "治愈葡萄", "lp": "t"},
      {"kind": "chest", "at": [43, 32], "tr": [1], "label": "魔导坚果", "lp": "l"},
      {"kind": "chest", "at": [83, 51], "tr": [2], "label": "醒神李子", "lp": "r"},
      {"kind": "save", "at": [53, 48], "label": "停泊所存档", "lp": "t"},
      {"kind": "danger", "at": [40, 49], "label": "增援狱卒", "lp": "t", "note": "狱卒弱短剑、冰、雷。战后折回临水小屋，剧情造出冰舟。"},
      {"kind": "chest", "at": [26, 66], "tr": [3], "label": "冰之精灵石", "lp": "t", "note": "冰舟靠上方岛东埠后上岸，沿弧形石阶登台取箱。"},
      {"kind": "landmark", "at": [23, 77], "label": "下方岛东埠", "lp": "r", "note": "从水面靠东埠触发剧情，继续沿岛上雪路向西步行到西埠。"},
      {"kind": "ship", "at": [22, 51], "to": "sundering_sea/anchorage_new_delsta", "label": "大船码头（通关后）", "lp": "l", "dir": "西", "note": "自己的大船在主岸西侧靠岸。"},
      {"kind": "ship", "at": [37, 70], "label": "上方岛东埠", "lp": "r"},
      {"kind": "ship", "at": [53, 63], "label": "冰舟下水处", "lp": "b"},
      {"kind": "landmark", "at": [4, 79], "label": "离岛剧情（第2章）", "lp": "b", "note": "在西埠触发离岛剧情，之后奥兹巴尔多在寒岬村醒来。重返监狱岛须通关他的全部章节，再驾驶自己的船从海上靠泊。"},
      {"kind": "save", "at": [76, 22], "label": "正门外存档", "lp": "r"},
      {"kind": "landmark", "at": [49, 58], "label": "临水小屋", "lp": "l"},
      {"kind": "ship", "at": [12, 77], "label": "下方岛西埠", "lp": "t"},
      {"kind": "landmark", "at": [71, 29], "label": "桥上换景", "lp": "r", "note": "向北是监狱岛入口，向南是停泊所。"}
    ],
    "junctions": [
      {"label": "A", "at": [66, 49], "roads": [4, 5, 6], "note": "向右绕岩石取李子，向西南继续到存档点。", "labelAt": [69, 53]},
      {"label": "B", "at": [34, 75], "roads": [8, 9, 10], "note": "先靠上方岛东埠取冰之精灵石，再去下方岛东埠。", "labelAt": [40, 78]}
    ],
    "sources": [
      {"label": "阿扰实录 · P4 2:54–3:27，东侧洞口出来后无法返回", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=174"},
      {"label": "阿扰实录 · P4 4:40–4:50，沿崖道向西取葡萄及正门剧情", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=280"},
      {"label": "阿扰实录 · P4 6:58–7:16，从正门南侧下石桥换到停泊所", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=418"},
      {"label": "阿扰实录 · P4 7:52–7:57，西侧长阶上崖取魔导坚果", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=472"},
      {"label": "阿扰实录 · P4 8:29–9:22，回到主路、下横阶走右侧岩后取李子", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=509"},
      {"label": "阿扰实录 · P4 10:15–10:44，主路西面大船与狱卒增援", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=615"},
      {"label": "阿扰实录 · P4 13:10–13:23，往临水小屋避难", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=790"},
      {"label": "阿扰实录 · P4 17:04–17:16，小屋外木埠下水", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1024"},
      {"label": "阿扰实录 · P4 17:50–17:57，冰舟靠上方岛，再走弧形石阶取冰之精灵石", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1070"},
      {"label": "阿扰实录 · P4 18:57–19:07，上方岛下阶重新乘冰舟，往下方岛东埠", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1137"},
      {"label": "阿扰实录 · P4 24:27–24:33，从下方岛东埠沿雪路走到西埠", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1467"},
      {"label": "阿扰实录 · P4 26:25–26:44，出海剧情", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1585"},
      {"label": "幻幻实录 · P133 0:28–1:14，通关后在停泊所西面大船码头登岛", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=133&t=28"},
      {"label": "阿扰实录 · P143 1:02–1:15，过石桥及开放的正门进入监狱广场", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=143&t=62"},
      {"label": "手绘地图 · 弗里吉特监狱岛停泊所", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "ArrPeeGeeZ · 弗里吉特监狱岛停泊所", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_30.html"}
    ]
  },
  "cape_cold": {
    "theme": "village",
    "size": [100, 70],
    "note": "北侧是海滩，南侧是雪道入口。沿南口窄坡进村到篝火旁，再走上主街。主街北侧一栋建筑设有旅店和酒馆，店内相通，杂货店在它东边。从主街西岔口上坡、登短石阶可到退休学者民宅；沿岔口的低路走向北侧海滩。北路右侧民房有2000叶，海滩篝火往西、晒鱼架后有活力石榴。入夜可在沙滩的小船旁找退休学者。",
    "zones": [
      { "kind": "water", "poly": [[0, 0], [100, 0], [100, 12], [80, 12], [64, 11], [51, 13], [30, 11], [12, 12], [0, 10]] },
      { "kind": "sand", "poly": [[23, 13], [31, 11.5], [49, 13], [57, 12], [60, 17], [52, 21], [39, 22], [33, 25], [24, 22], [21, 18]], "label": "北侧海滩", "labelAt": [27, 23] },
      { "kind": "house", "rect": [8, 20, 10, 10] },
      { "kind": "house", "rect": [43, 24, 9, 10] },
      { "kind": "building", "rect": [43, 35, 17, 9] },
      { "kind": "building", "rect": [73, 34, 13, 10] }
    ],
    "paths": [
      { "kind": "main", "pts": [[47, 67], [47, 61], [46, 55], [47, 48], [56, 48], [73, 48], [79, 48], [90, 48], [96, 48]], "label": "南口上坡，到主街向东", "route": { "from": "南科尔德凯普雪道入口", "to": "村内主街东端", "steps": ["从雪道沿窄坡上行，过矮石柱，到篝火旁的主街岔口。", "继续向东可依次到旅店、酒馆和独立的杂货店。"], "sources": [{ "label": "幻幻0v0 实机 P25 07:55 · 海滩折返并从村南换图", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=475" }, { "label": "幻幻0v0 实机 P26 03:02 · 南口火堆与雪道衔接", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=182" }, { "label": "幻幻0v0 实机 P25 06:56 · 沿街向东到杂货店", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=416" }] } },
      { "kind": "main", "pts": [[47, 48], [37, 48], [33, 44], [34, 37], [37, 32], [38, 25], [38, 18]], "label": "主街西岔口走低路去海滩", "route": { "from": "村口篝火旁的主街", "to": "北侧沙滩", "steps": ["从篝火旁朝左上走，到西侧分岔。沿右手边的低路穿过木屋之间，下到北侧海滩的篝火。"], "sources": [{ "label": "幻幻0v0 实机 P25 07:18 · 沿低处雪道走到北侧沙滩", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=438" }] } },
      { "kind": "minor", "pts": [[38, 18], [32, 18], [26, 16]], "label": "海滩西边晒鱼架的宝箱", "route": { "from": "北侧海滩", "to": "活力石榴宝箱", "steps": ["到北侧海滩后，沿沙地从篝火旁向西，绕到晒鱼架后开箱。"], "sources": [{ "label": "手绘地图 · 科尔德凯普", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "Game8 · 科尔德凯普宝箱清单", "url": "https://game8.jp/octopathtraveler2/515205" }, { "label": "Neoseeker · 民房与海滩宝箱", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Town_Cape_Cold" }] } },
      { "kind": "minor", "pts": [[38, 18], [45, 17], [52, 17]], "label": "由沙滩篝火步行到小船旁", "route": { "from": "海滩篝火", "to": "东侧靠岸小船", "steps": ["从沙滩篝火向东沿岸走，遇到停在沙滩上的几只小船。", "夜间可在小船旁找到退休学者。"], "sources": [{ "label": "幻幻0v0 实机 P25 07:22 · 夜间沙滩的退休学者", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=442" }, { "label": "幻幻0v0 实机 P25 07:29 · 查看银羽毛笔", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=449" }] } },
      { "kind": "minor", "pts": [[37, 32], [45, 32], [47, 31], [47, 27]], "label": "向北路右边的民房取2000叶", "route": { "from": "通往海滩的北路", "to": "2000叶宝箱", "steps": ["沿北路走向海边，到沙滩前从右侧分岔转上民房的短坡，打开木屋南门。", "进屋后在壁炉旁查看宝箱。"], "sources": [{ "label": "手绘地图 · 科尔德凯普", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "Game8 · 科尔德凯普宝箱清单", "url": "https://game8.jp/octopathtraveler2/515205" }, { "label": "幻幻0v0 实机 P25 02:20 · 北路右边民房入室", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=140" }] } },
      { "kind": "minor", "pts": [[56, 48], [56, 42]], "label": "主街北侧的酒馆右门", "route": { "from": "村内主街", "to": "酒馆右门", "steps": ["从主街进入旅店和酒馆共用建筑的右侧门，到酒馆柜台。"], "sources": [{ "label": "幻幻0v0 实机 P25 06:53 · 酒馆内横穿到旅店及左侧门", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=413" }] } },
      { "kind": "minor", "pts": [[47, 48], [47, 42]], "label": "主街北侧的旅店左门", "route": { "from": "村内主街", "to": "旅店左门", "steps": ["沿主街到篝火北面的大木屋，左侧门通旅店。"], "sources": [{ "label": "幻幻0v0 实机 P25 06:53 · 酒馆内横穿到旅店及左侧门", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=413" }] } },
      { "kind": "minor", "pts": [[37, 48], [28, 44], [23, 38], [18, 32], [13, 29], [12, 25]], "smooth": false, "label": "经西侧斜坡和短阶到高处民宅", "route": { "to": "退休学者的民宅", "steps": ["从篝火旁沿主街向西北走。在通海滩的低路旁，走左边的斜坡，再登矮石墙之间的短阶，到高处独栋木屋。", "白天可找屋内退休学者。入夜可绕回低路，到海滩小船旁找他。"], "sources": [{ "label": "幻幻0v0 · 西侧斜坡和民宅（7:09–7:15）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=429" }, { "label": "ArrPeeGeeZ · 退休学者的民宅", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_14.html" }, { "label": "庸人自扰的阿扰 实机 P4 29:24 · 奥斯瓦尔德在西侧民宅醒来", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1764" }], "from": "村内主街" } },
      { "kind": "minor", "pts": [[79, 48], [79, 42]], "label": "由主街东段进杂货店", "route": { "from": "主街东段", "to": "杂货店", "steps": ["沿主街向东，从独栋小木屋的正门进杂货店。"], "sources": [{ "label": "幻幻0v0 实机 P25 06:56 · 沿街向东到杂货店", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=416" }] } },
      { "kind": "minor", "pts": [[73, 48], [73, 44]], "label": "杂货店外的木桶", "route": { "from": "主街东段", "to": "杂货店外隐藏道具", "steps": ["从杂货店一侧走到屋外的木桶。先探听入口处夜间男子的情报，才可拾取隐藏道具。"], "sources": [{ "label": "幻幻0v0 实机 P25 06:56 · 沿街向东到杂货店", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=416" }, { "label": "ArrPeeGeeZ · 科尔德凯普", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_9.html" }] } },
      { "kind": "minor", "pts": [[47, 42], [51, 40], [56, 42]], "label": "旅店和酒馆的室内通路", "route": { "from": "左门内旅店", "to": "右门内酒馆", "steps": ["从左门进入，经过旅店柜台后沿室内向右走到酒馆。酒馆一端的右门也接回主街。"], "sources": [{ "label": "幻幻0v0 实机 P25 06:53 · 酒馆内横穿到旅店及左侧门", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=413" }] } }
    ],
    "pois": [
      { "kind": "exit", "at": [47, 67], "to": "southern_cape_cold_snows", "label": "往南科尔德凯普雪道", "lp": "r", "dir": "南" },
      { "kind": "npc", "at": [49, 55], "label": "入口处的男人（夜）", "npc": [0], "lp": "r", "note": "HP低、带重钱袋/金怀表；探听可知杂货店附近木桶上的战争长柄刀。" },
      { "kind": "npc", "at": [50, 50], "label": "旅店南侧的孩子", "npc": [4], "lp": "l" },
      { "kind": "inn", "at": [47, 42], "label": "旅店", "lp": "l", "note": "主街北面共用建筑的左门通旅店，室内向右通酒馆。" },
      { "kind": "tavern", "at": [56, 42], "label": "酒馆", "lp": "l", "note": "同一栋建筑的右门通酒馆，室内往左可去旅店。" },
      { "kind": "npc", "at": [62, 44], "label": "酒馆门口的粗暴村民", "npc": [2], "lp": "r" },
      { "kind": "hidden", "at": [56, 45], "label": "活力石榴（酒馆外·隐藏）", "lp": "b", "note": "海边民房的老妇人透露。" },
      { "kind": "chest", "at": [47, 27], "tr": [0], "label": "2000叶（民房内）", "lp": "r", "note": "从通海滩的低路转进右手边独栋木屋，宝箱在壁炉旁。" },
      { "kind": "hidden", "at": [37, 29], "label": "隐藏道具（去海滩路上）", "lp": "l", "note": "旅店南侧的男孩透露。" },
      { "kind": "chest", "at": [26, 16], "tr": [1], "label": "活力石榴", "lp": "b", "note": "北侧海滩西边、晒鱼架后面。" },
      { "kind": "npc", "at": [33, 18], "label": "海滩的渔夫们（日）", "npc": [6], "lp": "b" },
      { "kind": "hidden", "at": [46, 16], "label": "魔导坚果（小船里）", "lp": "t", "note": "探听退休学者得知隐藏道具。沿沙滩走到靠岸小船旁调查。" },
      { "kind": "npc", "at": [50, 31], "label": "海边民房的老妇人", "npc": [5], "lp": "r", "note": "在通海滩的道路右侧木屋内。" },
      { "kind": "npc", "at": [12, 25], "label": "退休学者（白天·西侧民宅）", "npc": [1], "lp": "r", "note": "从主街西岔口上坡登短阶。入夜可在沙滩的小船旁找到他。" },
      { "kind": "shop", "at": [79, 42], "label": "杂货店", "npc": [3, 7], "lp": "r" },
      { "kind": "hidden", "at": [73, 44], "label": "战争长柄刀（隐藏）", "lp": "b", "note": "杂货店附近木桶上。" },
      { "kind": "npc", "at": [57, 54], "label": "光的挑战对象", "npc": [8], "lp": "r", "note": "初为人父者、村民、老渔夫可用「挑战」学习技能；初为人父者也是支线「婴儿要出生了」委托人（位置示意）。" },
      { "kind": "save", "at": [47, 49], "label": "入村存档点", "lp": "b" },
      { "kind": "npc", "at": [43, 18], "label": "退休学者（夜·海滩）", "npc": [1], "lp": "b", "note": "沙滩篝火往东、小船旁。阿格妮娅可用「撒娇」取得银羽毛笔，需求等级25。" }
    ],
    "junctions": [
      { "label": "A", "at": [47, 48], "roads": [0, 1, 6], "note": "向南下坡出村，向西去高处民宅及海滩，北面左门通旅店。", "labelAt": [40, 54] },
      { "label": "B", "at": [37, 32], "roads": [1, 4], "note": "右边民房有2000叶，北面海滩西边有石榴。", "labelAt": [32, 29] },
      { "label": "C", "at": [37, 48], "roads": [1, 7], "note": "左边上坡去退休学者民宅，右边走低路到海滩。", "labelAt": [28, 53] }
    ],
    "sources": [
      { "label": "手绘地图 · 科尔德凯普", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 科尔德凯普", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_9.html" },
      { "label": "Neoseeker · 民房与海滩宝箱", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Town_Cape_Cold" },
      { "label": "幻幻0v0 实机 P25 07:55 · 海滩折返并从村南换图", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=475" },
      { "label": "幻幻0v0 实机 P26 03:02 · 南口火堆与雪道衔接", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=182" },
      { "label": "幻幻0v0 实机 P25 02:20 · 北路右边民房入室", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=140" },
      { "label": "幻幻0v0 实机 P25 06:53 · 酒馆内横穿到旅店及左侧门", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=413" },
      { "label": "幻幻0v0 实机 P25 06:56 · 沿街向东到杂货店", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=416" },
      { "label": "幻幻0v0 实机 P25 07:18 · 沿低处雪道走到北侧沙滩", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=438" },
      { "label": "幻幻0v0 实机 P25 07:22 · 夜间沙滩的退休学者", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=442" },
      { "label": "幻幻0v0 实机 P25 07:29 · 查看银羽毛笔", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=449" },
      { "label": "庸人自扰的阿扰 实机 P4 29:24 · 奥斯瓦尔德在西侧民宅醒来", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=4&t=1764" }
    ]
  },
});

OT2.addDetail("winterlands", {
  "southern_cape_cold_snows": {
    "theme": "snow",
    "size": [100, 70],
    "note": "从科尔德凯普村口南下，随峡谷转到路标与存档点。岔口向西取底力回复荔枝，往西南过桥到新德尔斯塔平原。向东先过第一座石桥，两桥之间往南取醒神李子。过第二座石桥后到东岸，陆路可继续往东，也可在木码头换独木舟。向北在对岸上岸取还魂橄榄，向西绕过第一座石桥的桥洞后在西南登岸取朝圣者长袍，向东可全程乘船进入东科尔德凯普雪道。",
    "zones": [
      { "kind": "water", "poly": [[30, 26], [42, 24], [55, 24], [66, 22], [77, 21], [85, 22], [91, 25], [100, 25], [100, 33], [93, 33], [87, 36], [86, 38], [82, 38], [79, 41], [78, 47], [75, 52], [72, 51], [72, 46], [70, 40], [71, 35], [67, 31], [53, 31], [43, 30], [39, 33], [38, 43], [39, 48], [34, 53], [29, 54], [26, 54], [21, 51], [15, 55], [7, 55], [5, 50], [14, 49], [20, 47], [26, 48], [30, 50], [33, 46], [31, 40]] },
      { "kind": "snow", "rect": [6, 59, 39, 11] },
      { "kind": "snow", "rect": [36, 3, 21, 17] }
    ],
    "paths": [
      { "kind": "main", "pts": [[43, 4], [43, 16], [43, 21], [36, 21], [29, 26], [24, 29], [24, 34]], "label": "由村口沿峡谷到中央岔口", "route": { "from": "科尔德凯普村口", "to": "中央路标与存档点", "steps": ["离开村口后沿峡谷南行，随雪道向西折到路标旁的岔口。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "幻幻0v0 实机 P26 03:07 · 村口到中央岔口", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=187" }, { "label": "庸人自扰的阿扰 实机 P5 00:39 · 阿尔与中央岔口", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=5&t=39" }] } },
      { "kind": "main", "pts": [[79, 44], [84, 44], [90, 47], [97, 46]], "label": "东岸陆路通东科尔德凯普雪道", "route": { "from": "第二座石桥东端", "to": "东科尔德凯普雪道陆路出口", "steps": ["过第二座石桥后，在灯柱木码头的岔口沿陆路向东南继续走。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "幻幻0v0 实机 P26 03:23 · 两座石桥及东岸码头", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=203" }] } },
      { "kind": "minor", "pts": [[24, 34], [17, 34], [11, 35], [8, 34]], "label": "向西短岔取荔枝", "route": { "from": "中央路标", "to": "底力回复荔枝宝箱", "steps": ["从路标顺着雪地向西，走到树旁、火把北侧开箱。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "庸人自扰的阿扰 实机 P5 01:20 · 路标西侧荔枝宝箱", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=5&t=80" }] } },
      { "kind": "main", "pts": [[24, 34], [19, 38], [16, 42], [15, 49]], "label": "中央岔口往西南桥", "route": { "from": "中央路标与存档点", "to": "西南桥北端", "steps": ["从路标旁向西南转入通往平原的雪道，沿着木栏下到桥头。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "庸人自扰的阿扰 实机 P5 01:58 · 西南桥往新德尔斯塔平原", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=5&t=118" }] } },
      { "kind": "bridge", "pts": [[15, 49], [15, 57]], "label": "沿西南桥过水", "route": { "from": "西南桥北端", "to": "西南桥南端", "steps": ["沿桥步行过水，到南岸继续去平原。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "庸人自扰的阿扰 实机 P5 01:58 · 西南桥往新德尔斯塔平原", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=5&t=118" }] } },
      { "kind": "main", "pts": [[42, 34], [47, 39], [51, 44], [62, 44], [68, 44]], "label": "两座石桥之间的雪道", "route": { "from": "第一座石桥东端", "to": "第二座石桥西端", "steps": ["过第一座石桥后转向东南，沿两桥间的雪地向东走。", "要取醒神李子就在第二座桥前转南，继续东行则到第二座桥头。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "幻幻0v0 实机 P26 03:23 · 两座石桥及东岸码头", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=203" }, { "label": "幻幻0v0 实机 P25 09:19 · 两桥之间南岔的李子宝箱", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=559" }] } },
      { "kind": "bridge", "pts": [[24, 34], [33, 34], [42, 34]], "label": "向东过第一座石桥", "route": { "from": "中央路标与存档点", "to": "第一座石桥东端", "steps": ["从路标右边的火把旁上第一座石桥，向东过桥。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "幻幻0v0 实机 P26 03:23 · 两座石桥及东岸码头", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=203" }], "caution": "桥面与桥下水道不能直接换层。" } },
      { "kind": "main", "pts": [[15, 57], [15, 63], [17, 67]], "label": "南端往新德尔斯塔平原", "route": { "from": "西南桥南端", "to": "新德尔斯塔平原出口", "steps": ["过桥后沿南岸雪道继续向南，进入新德尔斯塔平原。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "庸人自扰的阿扰 实机 P5 02:47 · 进入新德尔斯塔平原", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=5&t=167" }] } },
      { "kind": "minor", "pts": [[62, 44], [62, 50], [67, 54], [71, 55]], "label": "两桥之间向南取李子", "route": { "from": "第二座石桥前的南岔", "to": "醒神李子（大）宝箱", "steps": ["在第二座石桥前向南转到雪地空地，绕到篝火旁的宝箱。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "幻幻0v0 实机 P25 09:19 · 两桥之间南岔的李子宝箱", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=559" }] } },
      { "kind": "minor", "pts": [[84, 44], [87, 41], [86, 37]], "label": "第二座桥后转往木码头", "route": { "from": "第二座石桥东岸岔口", "to": "东侧独木舟码头", "steps": ["过第二座石桥后在东岸岔路折向北侧水边，到灯柱旁的木码头换乘独木舟。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "幻幻0v0 实机 P26 03:34 · 东岸上船进入下一张雪道", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=214" }] } },
      { "kind": "boat", "pts": [[86, 37], [82, 34], [81, 29], [80, 23]], "label": "横渡到北岸码头", "route": { "from": "东侧独木舟码头", "to": "北侧码头", "steps": ["从东侧码头下水，向北横渡到对岸的灯柱木码头，再上岸。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "幻幻0v0 实机 P25 09:34 · 横渡到北岸码头并上岸", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=574" }], "mode": "乘独木舟" } },
      { "kind": "boat", "pts": [[81, 29], [64, 28], [43, 28], [36, 29], [34, 34], [35, 43], [35, 47], [29, 52]], "label": "向西从第一座石桥下绕到西南", "route": { "from": "水面三岔口", "to": "西南码头", "steps": ["从东侧码头下水，到水面三岔口转西。", "沿水路从第一座石桥桥洞下穿过，向西南绕到木码头上岸。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }], "mode": "乘独木舟" } },
      { "kind": "boat", "pts": [[81, 29], [89, 31], [97, 29]], "label": "向东划入东科尔德凯普雪道", "route": { "from": "水面三岔口", "to": "东科尔德凯普雪道水路口", "steps": ["从东侧码头下水后转东，沿岸继续划进下一片雪道。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "幻幻0v0 实机 P26 03:34 · 东岸上船进入下一张雪道", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=214" }], "mode": "乘独木舟" } },
      { "kind": "minor", "pts": [[80, 23], [80, 20], [76, 19], [76, 16]], "label": "北码头上岸取橄榄", "route": { "from": "北侧码头", "to": "还魂橄榄（大）宝箱", "steps": ["在北岸木码头上岸，走登岸后的短路取箱。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "幻幻0v0 实机 P25 09:34 · 横渡到北岸码头并上岸", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=574" }] } },
      { "kind": "minor", "pts": [[29, 52], [33, 52], [33, 57]], "label": "西南码头上岸取长袍", "route": { "from": "西南码头", "to": "朝圣者长袍宝箱", "steps": ["在西南码头上岸后沿短路东行，转南到箱前。"], "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }] } },
      { "kind": "bridge", "pts": [[68, 44], [74, 44], [79, 44]], "label": "向东过第二座石桥", "route": { "sources": [{ "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" }, { "label": "幻幻0v0 实机 P26 03:23 · 两座石桥及东岸码头", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=203" }], "from": "两桥之间的东端", "to": "第二座石桥东岸", "steps": ["经过李子宝箱的南岔后继续向东，从第二座石桥过水到东岸。", "过桥后可沿陆路东行，或在岔口向北转去独木舟码头。"] } }
    ],
    "pois": [
      { "kind": "exit", "at": [43, 4], "to": "cape_cold", "label": "往科尔德凯普", "lp": "l", "dir": "东北" },
      { "kind": "exit", "at": [97, 46], "to": "eastern_cape_cold_snows", "label": "往东科尔德凯普雪道", "lp": "l", "dir": "东" },
      { "kind": "exit", "at": [17, 67], "to": "brightlands/nd_flats", "label": "往新德尔斯塔平原", "lp": "r", "dir": "南" },
      { "kind": "npc", "at": [42, 16], "label": "奥斯瓦尔德（非开局时）", "npc": [0], "lp": "r" },
      { "kind": "npc", "at": [22, 34], "label": "阿尔（奥斯瓦尔德开局）", "npc": [1], "lp": "t", "note": "支线「旅人的行囊」；夜晚雪道上还有面色阴沉的男人。" },
      { "kind": "save", "at": [25, 33], "label": "存档点", "lp": "r" },
      { "kind": "chest", "at": [8, 34], "tr": [0], "label": "底力回复荔枝", "lp": "l" },
      { "kind": "chest", "at": [71, 55], "tr": [1], "label": "醒神李子（大）", "lp": "r", "note": "第一座石桥走完，在第二座石桥前转南到篝火旁取箱。" },
      { "kind": "ship", "at": [86, 37], "label": "东岸木码头", "lp": "r" },
      { "kind": "chest", "at": [76, 16], "tr": [2], "label": "还魂橄榄（大）", "lp": "r", "note": "从东侧码头乘独木舟直渡北岸，靠岸后走短路。" },
      { "kind": "chest", "at": [33, 57], "tr": [3], "label": "朝圣者长袍", "lp": "t", "note": "东侧码头下水后向西，从第一座石桥下绕至西南码头，再上岸步行取箱。" },
      { "kind": "npc", "at": [82, 44], "label": "篝火旁的面色阴沉男子（夜）", "lp": "t", "note": "支线「旅人的行囊」：从阿尔处向东走陆路，过第二座石桥后在篝火旁夜间出现。位置为相对示意。" },
      { "kind": "ship", "at": [97, 29], "label": "水路接东科尔德凯普", "lp": "l" },
      { "kind": "ship", "at": [80, 23], "label": "北侧码头", "lp": "l" },
      { "kind": "ship", "at": [29, 52], "label": "西南码头", "lp": "l" }
    ],
    "sources": [
      { "label": "手绘地图 · 南科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 南科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_24.html" },
      { "label": "幻幻0v0 实机 P26 03:07 · 村口到中央岔口", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=187" },
      { "label": "幻幻0v0 实机 P26 03:23 · 两座石桥及东岸码头", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=203" },
      { "label": "幻幻0v0 实机 P26 03:34 · 东岸上船进入下一张雪道", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=214" },
      { "label": "幻幻0v0 实机 P25 09:19 · 两桥之间南岔的李子宝箱", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=559" },
      { "label": "幻幻0v0 实机 P25 09:34 · 横渡到北岸码头并上岸", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=574" },
      { "label": "庸人自扰的阿扰 实机 P5 00:39 · 阿尔与中央岔口", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=5&t=39" },
      { "label": "庸人自扰的阿扰 实机 P5 01:20 · 路标西侧荔枝宝箱", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=5&t=80" },
      { "label": "庸人自扰的阿扰 实机 P5 01:58 · 西南桥往新德尔斯塔平原", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=5&t=118" }
    ],
    "junctions": [
      { "label": "A", "at": [24, 34], "roads": [0, 2, 3, 6], "note": "西侧短路取荔枝，西南往平原，向东先过第一座石桥。", "labelAt": [19, 26] },
      { "label": "B", "at": [81, 29], "roads": [10, 11, 12], "note": "向北靠岸取橄榄，向西绕取长袍，向东划进下一张雪道。", "labelAt": [88, 20] },
      { "label": "C", "at": [62, 44], "roads": [5, 8], "note": "转南取李子，直行去第二座石桥。", "labelAt": [57, 38] },
      { "label": "D", "at": [84, 44], "roads": [1, 9], "note": "东岸陆路继续向东，朝北折下去到木码头。", "labelAt": [81, 52] }
    ],
    "crossings": [
      { "at": [34, 34], "over": 6, "under": 11, "drawBelow": true, "note": "第一座石桥的桥面与桥下水路不互通。", "labelAt": [50, 52] }
    ]
  },
  "eastern_cape_cold_snows": {
    "theme": "snow",
    "size": [100, 70],
    "note": "西边陆路到中央存档点，旁边的木路标处有行商。由存档点往东南分岔，东通无赖据点陆路口，南通东弗雷姆恰奇。过石桥后沿北岸向东，再走两段台阶到西温特布鲁姆雪道。船可从桥下穿过，西、东两个北岸码头各有宝箱。由东码头沿水道继续向东可进无赖据点。",
    "zones": [
      { "kind": "water", "poly": [[0, 26], [15, 25], [20, 24], [24, 22], [29, 23], [35, 24], [44, 24], [52, 25], [61, 25], [69, 24], [73, 23], [75, 22], [80, 22], [85, 21], [91, 17], [96, 13], [100, 12], [100, 20], [95, 23], [88, 26], [81, 29], [73, 32], [61, 32], [52, 31], [44, 31], [35, 32], [25, 32], [16, 31], [8, 32], [0, 32]], "label": "雪道河面", "labelAt": [56, 31] },
      { "kind": "deck", "rect": [23, 21, 3, 2] },
      { "kind": "deck", "rect": [74, 21, 3, 2] },
      { "kind": "snow", "rect": [20, 46, 28, 14] }
    ],
    "paths": [
      { "kind": "main", "pts": [[3, 34], [21, 34], [34, 34], [42, 34]], "label": "西口到中央存档点", "route": {"from": "南科尔德凯普雪道陆路口", "to": "中央存档点", "steps": ["沿南岸雪路向东，行到桥南端的路口。", "存档点在路口东南侧的雪岩旁，木路标和行商在北边几步。"], "sources": [{"label": "幻幻0v0 · 经过存档点及行商（5:28–5:36）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=328"}, {"label": "幻幻0v0 · 从无赖据点陆路折返（22:59–23:14）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=1379"}]} },
      { "kind": "bridge", "pts": [[42, 34], [42, 29], [42, 22]], "label": "中央石桥横跨河道", "smooth": false, "route": {"from": "存档点北侧的桥头", "to": "北岸雪路", "steps": ["从路标向东到火盆旁的石桥。", "沿桥向北过河，落到北岸再右转。"], "sources": [{"label": "幻幻0v0 · 过石桥并沿北岸东行（25:00–25:07）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=1500"}]} },
      { "kind": "main", "pts": [[40, 36], [40, 43], [48, 47], [62, 47], [62, 43], [80, 43]], "label": "陆路往无赖据点", "route": {"from": "中央存档点", "to": "无赖据点陆路入口", "steps": ["先在存档点西北的路标旁找委托人。", "存档点东南分岔向东沿陆路，到据点门口用地图指令放倒看守。"], "caution": "陆路入口有守卫；桥东码头的独木舟路线可绕开守卫。", "sources": [{"label": "幻幻0v0 · 从无赖据点陆路折返（22:59–23:14）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=1379"}, {"label": "手绘地图 · 东科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 东科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_14.html"}]} },
      { "kind": "stairs", "pts": [[69, 22], [69, 18], [66, 16], [66, 12], [72, 12], [76, 12], [76, 8], [75, 6], [75, 3]], "label": "经两段石阶上西温特布鲁姆雪道", "smooth": false, "route": {"from": "北岸东行雪路的石阶口", "to": "西温特布鲁姆雪道", "steps": ["在桥东码头西侧火盆旁转北，登第一段雪阶。", "沿中间台地向东到第二段石阶，登上后继续向北过图。"], "sources": [{"label": "幻幻0v0 · 北岸两段石阶与地图出口（25:07–25:17）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=1507"}]} },
      { "kind": "main", "pts": [[48, 47], [48, 51], [42, 55], [38, 55], [30, 55], [30, 60], [18, 60], [18, 68]], "label": "南下往东弗雷姆丘奇" },
      { "kind": "minor", "pts": [[34, 34], [36, 31], [40, 31]], "label": "路标及行商", "route": {"from": "中央石桥南侧雪路", "to": "木路标和行商", "steps": ["到存档点附近向西北几步，木路标和行商相邻。"], "sources": [{"label": "幻幻0v0 · 经过存档点及行商（5:28–5:36）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=328"}, {"label": "幻幻0v0 · 木路标与过桥走法（24:56–25:03）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=1496"}]} },
      { "kind": "minor", "pts": [[21, 34], [21, 43]], "label": "存档点以西的小围栏" },
      { "kind": "minor", "pts": [[75, 22], [78, 19], [81, 18], [84, 18]], "label": "桥东码头上岸向东取冰之精灵石", "smooth": false, "route": {"from": "桥东的北岸码头", "to": "冰之精灵石宝箱", "steps": ["从有灯的木码头上到北岸，沿雪地向东走几步，在岩台前开箱。", "从存档点走陆路时，过石桥后沿北岸向东也能到这个码头。"], "sources": [{"label": "幻幻0v0 · 穿过石桥下方并靠东码头取冰之精灵石（11:16–11:27）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=676"}, {"label": "幻幻0v0 · 过石桥并沿北岸东行（25:00–25:07）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=1500"}]} },
      { "kind": "minor", "pts": [[38, 55], [38, 60]], "label": "南坡边的宝箱" },
      { "kind": "minor", "pts": [[42, 22], [53, 22], [61, 23], [69, 22], [73, 21], [75, 22]], "label": "过桥沿北岸东走至石阶口和木码头", "smooth": false, "route": {"from": "中央石桥北端", "to": "石阶口与桥东码头", "steps": ["过桥后沿北岸向东，火盆旁的岔口往北上石阶。", "沿下层雪路再向东走几步，到有灯的木码头。"], "sources": [{"label": "幻幻0v0 · 过石桥并沿北岸东行（25:00–25:07）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=1500"}]} },
      { "kind": "boat", "pts": [[75, 22], [78, 25], [84, 25], [89, 23], [93, 20], [98, 16]], "smooth": false, "label": "由桥东码头划往无赖据点", "route": {"from": "桥东码头", "to": "无赖据点水路口", "steps": ["在桥东码头下水，沿河往东。", "沿水道折向东北，仍在小船上时进入无赖据点。"], "mode": "乘独木舟", "caution": "可经水路绕过陆路守卫。", "sources": [{"label": "幻幻0v0 · 从桥东码头下水划入无赖据点（11:30–11:35）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=690"}, {"label": "幻幻0v0 · 划入据点时的场景切换（4:27–4:37）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=267"}, {"label": "手绘地图 · 东科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095"}]} },
      { "kind": "boat", "pts": [[3, 29], [27, 29], [42, 29], [57, 29], [68, 29], [74, 28], [78, 25], [75, 22]], "smooth": false, "label": "水路从西边到桥东", "route": {"from": "南科尔德凯普雪道的水路出口", "to": "东科尔德凯普雪道桥东一带", "steps": ["从南科尔德凯普雪道沿水道东划，切换地图后仍在船上。", "沿河从桥下划到东侧。去无赖据点需继续往东乘船。"], "mode": "乘独木舟", "sources": [{"label": "幻幻0v0 · 穿过石桥下方并靠东码头取冰之精灵石（11:16–11:27）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=676"}, {"label": "幻幻0v0 · 从南雪道乘船进入东雪道（3:32–3:44）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=212"}, {"label": "手绘地图 · 东科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095"}]} },
      { "kind": "boat", "pts": [[27, 29], [28, 25], [24, 22]], "label": "河道西段转向北岸木码头", "smooth": false, "route": {"from": "雪道河面西段", "to": "西侧宝箱码头", "steps": ["从南雪道乘舟过图，向东划至火盆对岸。", "朝北岸的灯柱转弯，在木码头下船。"], "mode": "乘独木舟", "sources": [{"label": "幻幻0v0 · 从南雪道乘舟及靠岸取毛皮帽（9:44–9:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=584"}]} },
      { "kind": "minor", "pts": [[24, 22], [23, 20], [20, 19]], "label": "西码头上岸向西取毛皮帽子", "smooth": false, "route": {"from": "西侧宝箱码头", "to": "毛皮帽子宝箱", "steps": ["靠岸以后，在雪台上向西走几步开箱。"], "sources": [{"label": "幻幻0v0 · 从南雪道乘舟及靠岸取毛皮帽（9:44–9:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=584"}]}, "badgeAt": [19, 23] },
      { "kind": "minor", "pts": [[42, 34], [40, 36]], "label": "中央存档点岔口", "badgeAt": [46, 39] }
    ],
    "pois": [
      { "kind": "exit", "at": [3, 34], "to": "southern_cape_cold_snows", "label": "往南科尔德凯普雪道", "lp": "r", "dir": "西" },
      { "kind": "exit", "at": [75, 3], "to": "western_winterbloom_snows", "label": "往西温特布鲁姆雪道", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [80, 43], "to": "ruffians_hideout", "label": "无赖据点", "lp": "l", "dir": "东" },
      { "kind": "exit", "at": [18, 68], "to": "crestlands/eastern_flamechurch_pass", "label": "往东弗雷姆丘奇山道", "lp": "l", "dir": "南" },
      { "kind": "ship", "at": [98, 16], "to": "ruffians_hideout", "label": "乘船直达无赖据点", "lp": "l", "dir": "东" },
      { "kind": "danger", "at": [77, 43], "label": "门口的无赖", "lp": "b", "note": "从存档点往东会被他挡路，可挑战/偷袭；或改走码头乘船进入。" },
      { "kind": "ship", "at": [75, 22], "label": "桥东码头", "lp": "t" },
      { "kind": "save", "at": [41, 35], "label": "存档点", "lp": "b" },
      { "kind": "peddler", "at": [36, 31], "label": "行商（路标旁）", "npc": [0], "lp": "t", "note": "支线「无赖的据点」委托人。" },
      { "kind": "chest", "at": [21, 43], "tr": [2], "label": "600叶", "lp": "b" },
      { "kind": "chest", "at": [84, 18], "tr": [1], "label": "冰之精灵石", "lp": "r", "note": "从桥东有灯的北岸木码头上岸向东几步。" },
      { "kind": "chest", "at": [38, 60], "tr": [3], "label": "尖锋匕首", "lp": "r", "note": "位于向东弗雷姆丘奇去的南路旁支；手绘图标出宝箱支路。" },
      { "kind": "ship", "at": [24, 22], "label": "西侧宝箱码头", "lp": "l" },
      { "kind": "chest", "at": [20, 19], "tr": [0], "label": "毛皮帽子", "lp": "t" },
      { "kind": "landmark", "navigation": "signpost", "at": [40, 31], "label": "路标（存档点西北）", "lp": "l", "note": "存档点西北的实体路牌，旁边是行商；去无赖据点应从存档点向东。相对位置示意。" },
      { "kind": "ship", "at": [3, 29], "label": "往南雪道（水路）", "lp": "t" }
    ],
    "sources": [
      { "label": "手绘地图 · 东科尔德凯普雪道", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 东科尔德凯普雪道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_14.html" },
      { "label": "幻幻0v0 · 从南雪道乘舟及靠岸取毛皮帽（9:44–9:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=584" },
      { "label": "幻幻0v0 · 穿过石桥下方并靠东码头取冰之精灵石（11:16–11:27）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=25&t=676" },
      { "label": "幻幻0v0 · 从无赖据点陆路折返（22:59–23:14）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=1379" },
      { "label": "幻幻0v0 · 过石桥并沿北岸东行（25:00–25:07）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=1500" },
      { "label": "幻幻0v0 · 北岸两段石阶与地图出口（25:07–25:17）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=1507" }
    ],
    "crossings": [
      { "at": [42, 29], "over": 1, "under": 11, "drawBelow": true, "note": "桥面与桥下水路分层。", "labelAt": [48, 26] }
    ],
    "junctions": [
      { "label": "A", "at": [42, 34], "roads": [0, 1, 14], "note": "向北跨桥上山，往东南分去无赖据点或弗雷姆丘奇。", "labelAt": [48, 35] },
      { "label": "B", "at": [48, 47], "roads": [2, 4], "note": "向东到据点陆路口；南下是弗雷姆丘奇。", "labelAt": [54, 51] },
      { "label": "C", "at": [69, 22], "roads": [3, 9], "note": "北上两段雪阶到西温特布鲁姆；直行到码头。", "labelAt": [64, 17] },
      { "label": "D", "at": [75, 22], "roads": [7, 9, 10, 11], "note": "可沿岸取箱，或乘舟经桥下往西、往东进无赖据点。", "labelAt": [78, 29] }
    ]
  },

  "ruffians_hideout": {
    "theme": "cave",
    "size": [100, 70],
    "note": "陆路从西口过守卫到存档点。由存档点向南转进东侧短岔取黑暗之瓶；沿南路往东，在松树旁的短岔取1000叶，再往东登弧形石阶到冰崖凹处取异端大剑。去头目处可从南岸码头下水，也可从东科尔德凯普雪道直接划入据点。到北岸亮灯的木码头上岸，左上短阶向西取还魂橄榄（大）；由短阶折回低路再向西打头目，战后到同一条路的西端取风之装束。",
    "zones": [
      { "kind": "water", "poly": [[0, 25], [18, 25], [34, 26], [52, 25], [64, 25], [73, 23], [79, 21], [82, 19], [87, 20], [87, 29], [82, 36], [73, 39], [63, 42], [58, 41], [57, 37], [51, 35], [30, 34], [14, 35], [0, 34]], "label": "据点水道", "labelAt": [34, 32] },
      { "kind": "deck", "rect": [55, 39, 5, 3] },
      { "kind": "deck", "rect": [75, 20, 5, 3] },
      { "kind": "cliff", "rect": [91, 13, 8, 8], "label": "冰崖凹处", "labelAt": [94, 11] },
      { "kind": "room", "rect": [41, 16, 16, 9] }
    ],
    "paths": [
      { "kind": "main", "pts": [[3, 48], [18, 48], [25, 48], [25, 37], [35, 37], [44, 44], [55, 44]], "label": "过守卫到存档点，绕往南岸", "route": { "from": "雪道陆路入口", "to": "南岸码头陆路岔口", "steps": ["处理门口挡路的无赖后沿道路向东。", "到火把旁的存档点，再沿陆路去南岸码头。"], "sources": [{ "label": "幻幻0v0 · 过守卫入据点至存档（9:53–10:10）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=593" }, { "label": "ArrPeeGeeZ · 无赖据点内部路线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_14.html" }] } },
      { "kind": "boat", "pts": [[58, 40], [64, 38], [67, 33], [71, 30], [76, 28], [81, 25], [80, 23], [77, 21]], "smooth": false, "label": "南岸乘舟向东北，再回头靠北岸", "route": { "from": "中部南岸码头", "to": "北岸木码头", "steps": ["从存档点沿陆路到南岸亮灯的木码头。", "乘船先向东离岸，再向东北横渡。看见对岸灯杆后，从右侧折回到木码头上岸。"], "mode": "乘独木舟", "sources": [{ "label": "幻幻0v0 · 南岸下水和北岸靠岸（13:42–14:03）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=822" }] } },
      { "kind": "main", "pts": [[77, 21], [75, 19], [73, 19], [69, 20], [62, 20], [58, 21], [49, 21]], "smooth": false, "label": "北岸上岸沿较低的雪道西行到头目", "route": { "from": "北岸码头", "to": "无赖头目与两名手下", "steps": ["从亮灯的木码头上岸。到弧形石阶附近，沿较低的雪道向西，绕过松树到头目处。", "打倒三人后继续向西几步，在同一片雪地开箱取得风之装束。"], "sources": [{ "label": "幻幻0v0 · 下北岸短阶后西行（14:09–14:31）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=849" }, { "label": "幻幻0v0 · 战前路线与战后取风之装束", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=995" }] } },
      { "kind": "minor", "pts": [[49, 21], [44, 21], [43, 20]], "smooth": false, "label": "头目西边的风之装束宝箱", "route": { "from": "头目所在雪道", "to": "风之装束宝箱", "steps": ["打倒头目后，在同一条路向西走几步，打开左侧的宝箱。"], "sources": [{ "label": "幻幻0v0 · 风之装束开箱（20:18–20:21）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=1218" }] } },
      { "kind": "stairs", "pts": [[73, 19], [71, 15], [67, 12], [61, 12]], "smooth": false, "label": "北岸弧形短阶登上冰壁前的台地", "route": { "from": "北岸码头西侧的弧形短阶", "to": "还魂橄榄（大）宝箱", "steps": ["从码头上岸左转，登弧形短阶，再沿冰壁前的台地向西开箱。", "回到阶脚沿低路向西可继续找头目。"], "sources": [{ "label": "幻幻0v0 · 北岸上阶取橄榄（14:02–14:13）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=842" }] } },
      { "kind": "main", "pts": [[44, 60], [60, 53], [70, 49], [70, 43], [77, 43], [88, 43], [88, 35], [93, 29], [95, 27], [96, 19]], "smooth": false, "label": "沿东侧雪道上弧形石阶到冰崖凹处", "route": { "from": "据点南岸的东行雪道", "to": "异端大剑宝箱", "steps": ["走南岸雪道往东，经过通往1000叶箱的松树附近。", "通往冰崖的路向北折，上弧形石阶后沿火把前的雪路往里。", "在冰崖下的凹处开箱。"], "sources": [{ "label": "幻幻0v0 · 弧形石阶及大剑开箱（10:44–11:03）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=644" }] } },
      { "kind": "minor", "pts": [[25, 48], [25, 56], [25, 60], [30, 62], [40, 62], [44, 60], [44, 44]], "smooth": false, "label": "存档点东面的陆路回环" },
      { "kind": "minor", "pts": [[25, 56], [29, 55], [33, 56]], "label": "存档点南边转向东侧树旁", "route": { "from": "入口存档点东南", "to": "黑暗之瓶宝箱", "steps": ["从存档点往南走几步，在树和岩台旁转东，打开短支路里的箱子。"], "sources": [{ "label": "幻幻0v0 · 存档后到黑暗之瓶宝箱（10:10–10:16）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=610" }] } },
      { "kind": "boat", "pts": [[3, 30], [25, 30], [45, 29], [61, 30], [71, 30]], "smooth": false, "label": "由雪道入口沿河向东至水上分岔", "route": { "from": "西侧水路入口", "to": "据点中部水上分岔", "steps": ["从东科尔德凯普雪道沿水道划入据点，保留乘船状态。", "沿河向东经过南岸码头附近，可继续划往北岸。"], "mode": "乘独木舟", "sources": [{ "label": "幻幻0v0 · 从雪道直接乘船进入据点（4:32–4:45）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=272" }] } },
      { "kind": "minor", "pts": [[55, 44], [58, 49], [60, 53]], "label": "中部短支路接南侧东行路" },
      { "kind": "minor", "pts": [[70, 49], [73, 50], [78, 50]], "smooth": false, "label": "沿松树旁的东向短岔取1000叶", "route": { "from": "据点南岸东段", "to": "1000叶宝箱", "steps": ["沿南侧道路往东，经过火把时走松树前的东向短岔，在岩台前取箱。"], "sources": [{ "label": "幻幻0v0 · 1000叶开箱（10:35–10:42）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=26&t=635" }] } },
      { "kind": "minor", "pts": [[55, 44], [55, 40], [58, 40]], "label": "从陆路下到南岸码头" },
      { "kind": "minor", "pts": [[77, 43], [77, 38]], "label": "东侧小路分岔" }
    ],
    "pois": [
      { "kind": "exit", "at": [3, 48], "to": "eastern_cape_cold_snows", "label": "雪道入口", "lp": "r", "dir": "西" },
      { "kind": "ship", "at": [3, 30], "to": "eastern_cape_cold_snows", "label": "山口水路（往东科尔德凯普雪道）", "lp": "r", "dir": "西" },
      { "kind": "npc", "at": [13, 48], "label": "门口的无赖", "npc": [0], "lp": "b" },
      { "kind": "save", "at": [22, 47], "label": "存档点", "lp": "t" },
      { "kind": "chest", "at": [33, 56], "tr": [0], "label": "黑暗之瓶", "lp": "b", "note": "从存档点向南折，东侧岩台旁的短岔内。" },
      { "kind": "chest", "at": [78, 50], "tr": [1], "label": "1000叶", "lp": "b" },
      { "kind": "chest", "at": [96, 19], "tr": [2], "label": "异端大剑", "lp": "l" },
      { "kind": "ship", "at": [58, 40], "label": "南岸码头", "lp": "l" },
      { "kind": "ship", "at": [77, 21], "label": "北岸码头", "lp": "r" },
      { "kind": "chest", "at": [61, 12], "tr": [3], "label": "还魂橄榄（大）", "lp": "t" },
      { "kind": "boss", "at": [49, 21], "label": "无赖头目＋无赖×2", "lp": "l" },
      { "kind": "chest", "at": [43, 20], "tr": [4], "label": "风之装束", "lp": "l" }
    ],
    "junctions": [
      { "label": "A", "at": [25, 48], "roads": [0, 6], "note": "东面的陆路有回环，往码头从北边折进。", "labelAt": [24, 41] },
      { "label": "B", "at": [71, 30], "roads": [1, 8], "note": "向西走水路回雪道，向西南靠南岸码头，向东北可到北岸。", "labelAt": [67, 27] },
      { "label": "C", "at": [73, 19], "roads": [2, 4], "note": "上短阶去冰壁边取橄榄；走低处雪道向西可到头目。", "labelAt": [77, 13] }
    ],
    "sources": [
      { "label": "手绘地图 · 无赖据点", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 无赖据点", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_14.html" }
    ]
  },
  "western_winterbloom_snows": {
    "theme": "snow",
    "size": [100, 70],
    "note": "南口可沿上层去温特布鲁姆，或从较南面的侧道往东后北上结冰湖面。石桥西端北路经折角抵达学者公会。从温特布鲁姆回头时，可在石桥东侧从矮石墙的开口沿雪坡下到冰面，再向左钻过桥拱遮住的入口进学者王祭坛。结冰湖面可步行，和桥面分层。冰之精灵石在桥下湖面的东侧支路。",
    "zones": [
      { "kind": "ice", "poly": [[15, 53], [26, 44], [30, 33], [50, 35], [59, 42], [76, 44], [74, 51], [52, 55], [25, 63]], "label": "结冰湖面" },
      { "kind": "cliff", "rect": [9, 9, 14, 14] },
      { "kind": "rock", "rect": [75, 19, 21, 7] }
    ],
    "paths": [
      { "kind": "main", "pts": [[14, 67], [14, 61], [14, 52], [14, 45], [27, 45], [27, 37], [27, 31]], "label": "南口沿主路走到桥头" },
      { "kind": "bridge", "pts": [[27, 31], [42, 31], [51, 31]], "label": "从西往东步行过石桥" },
      { "kind": "main", "pts": [[27, 31], [18, 26], [18, 10], [14, 10], [14, 7], [19, 7], [19, 3]], "label": "西北折路上学者公会" },
      { "kind": "main", "pts": [[51, 31], [56, 31], [61, 32], [75, 35], [80, 35], [97, 35]], "label": "桥东通温特布鲁姆" },
      { "kind": "stairs", "pts": [[14, 61], [42, 61], [42, 49]], "label": "南侧入口岔路下上坡至结冰湖面" },
      { "kind": "minor", "pts": [[42, 49], [42, 35]], "label": "沿湖面向北走" },
      { "kind": "minor", "pts": [[42, 35], [51, 35], [51, 40], [51, 49], [72, 49], [72, 44]], "label": "桥下靠东的支路" },
      { "kind": "hidden", "pts": [[42, 35], [42, 32]], "badgeAt": [46.5, 37], "label": "探桥拱遮住的入口", "route": { "to": "学者王祭坛入口", "steps": ["从南口沿冰面向北，或从温特布鲁姆回头走道路13下到冰面。", "从镇侧下坡时向左转，钻进桥拱遮住的暗处，即可切换到祭坛。"], "sources": [{ "label": "锁屏怪Channel · 从冰面钻进桥拱（16:57–17:00）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=33&t=1017" }, { "label": "手绘地图 · 西温特布鲁姆雪道", "url": "https://www.bilibili.com/opus/788598902476505095" }], "from": "西温特布鲁姆雪道石桥下" } },
      { "kind": "minor", "pts": [[42, 32], [42, 25]], "badgeAt": [38.5, 28.5], "label": "桥下层祭坛入口" },
      { "kind": "stairs", "pts": [[27, 37], [14, 37], [14, 40]], "label": "祭坛侧沿岩脚绕到西侧宝箱" },
      { "kind": "stairs", "pts": [[80, 35], [80, 26], [67, 26], [63, 26]], "label": "城外台阶往西取扩散剂" },
      { "kind": "minor", "pts": [[27, 37], [32, 35], [42, 35]], "label": "桥下湖面西侧接回外路" },
      { "kind": "minor", "pts": [[61, 32], [60, 36], [56, 40], [51, 40]], "label": "镇侧矮墙开口下坡到冰面", "route": { "from": "石桥东侧的镇外道路", "to": "桥东冰面", "steps": ["从镇西出来往石桥走，留意东侧矮石墙之间的开口。", "顺雪坡走到冰面，向左贴近石桥，进桥拱下的暗处可到学者王祭坛。"], "sources": [{ "label": "锁屏怪Channel · 出祭坛经坡道上岸（13:42–13:51）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=33&t=822" }, { "label": "锁屏怪Channel · 从镇侧下坡进祭坛（16:57–17:00）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=33&t=1017" }] } }
    ],
    "pois": [
      { "kind": "exit", "at": [14, 67], "to": "eastern_cape_cold_snows", "label": "往东科尔德凯普雪道", "lp": "l", "dir": "南" },
      { "kind": "exit", "at": [97, 35], "to": "winterbloom", "label": "往温特布鲁姆", "lp": "l", "dir": "东" },
      { "kind": "exit", "at": [42, 25], "to": "altar_of_the_scholarking", "label": "桥下学者王祭坛", "lp": "t", "dir": "北" },
      { "kind": "guild", "at": [19, 3], "label": "学者公会（会长）", "npc": [0], "lp": "r", "note": "熔炉旁头顶盾牌图标的男人，对话即得学者职业证。" },
      { "kind": "chest", "at": [63, 26], "tr": [2], "label": "扩散剂", "lp": "r" },
      { "kind": "chest", "at": [14, 40], "tr": [1], "label": "游隼戒指", "lp": "b", "note": "不走上坡，继续向左爬坡绕到岩石后；从入口北望能看到。" },
      { "kind": "chest", "at": [72, 44], "tr": [0], "label": "冰之精灵石（大）", "lp": "r" },
      { "kind": "landmark", "at": [42, 39], "label": "桥拱前的冰面", "lp": "b", "note": "从镇侧坡道走到冰面后，向左钻进桥拱遮住的暗处，切换进入祭坛。" }
    ],
    "crossings": [
      { "at": [42, 31], "over": 1, "under": 8, "note": "石桥在上层，祭坛入口从下层冰面进入。", "labelAt": [61, 20] }
    ],
    "junctions": [
      { "label": "A", "at": [27, 31], "roads": [0, 1, 2], "note": "向北上公会，向东过桥入城。", "labelAt": [29, 24] },
      { "label": "B", "at": [42, 35], "roads": [5, 6, 7, 11], "note": "桥下层东去精灵石，桥拱下的暗处通祭坛。", "labelAt": [36, 42] }
    ],
    "sources": [
      { "label": "手绘地图 · 西温特布鲁姆雪道", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 西温特布鲁姆雪道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-ex.html" },
      { "label": "锁屏怪Channel · 镇侧雪坡与桥拱入口（13:42–13:51、16:57–17:00）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=33&t=822" }
    ]
  },
  "altar_of_the_scholarking": {
    "theme": "shrine",
    "size": [100, 70],
    "note": "从雪道冰面钻入桥拱，切换后沿石阶和架空石道直走，抵达有石柱的多边形祭台。面对祭台中央石座上的雕像，用队伍里的奥斯瓦尔德触发「传授」。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [30, 0], [30, 70], [0, 70]] },
      { "kind": "cliff", "poly": [[70, 0], [100, 0], [100, 70], [70, 70]] },
      { "kind": "pit", "rect": [30, 5, 40, 57] },
      { "kind": "room", "rect": [44, 24, 12, 44] },
      { "kind": "room", "poly": [[42, 6], [58, 6], [67, 12], [67, 21], [58, 28], [42, 28], [33, 21], [33, 12]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[50, 68], [50, 56]], "label": "桥下入口通道", "route": { "to": "学者王祭坛", "steps": ["从雪道冰面钻进桥拱遮住的入口。", "切换后沿石阶和架空石道直走到多边形祭台，带奥斯瓦尔德调查中央石座上的雕像。"], "sources": [{ "label": "锁屏怪Channel · 石道、祭台与雕像（17:06–17:18）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=33&t=1026" }], "from": "西温特布鲁姆雪道桥下" }},
      { "kind": "stairs", "pts": [[50, 56], [50, 44]], "label": "石阶" },
      { "kind": "main", "pts": [[50, 44], [50, 26]], "label": "架空石道" },
      { "kind": "main", "pts": [[50, 26], [50, 20], [50, 14]], "label": "祭台中央石座前" },
      { "kind": "minor", "pts": [[50, 20], [38, 18]] },
      { "kind": "minor", "pts": [[50, 20], [62, 18]] }
    ],
    "pois": [
      { "kind": "exit", "at": [50, 68], "to": "western_winterbloom_snows", "label": "往西温特布鲁姆雪道", "lp": "r", "dir": "南" },
      { "kind": "landmark", "at": [50, 60], "label": "桥拱下的入口", "lp": "l" },
      { "kind": "stairs", "at": [50, 50], "label": "石阶", "lp": "r" },
      { "kind": "landmark", "at": [38, 18], "label": "火盆", "lp": "l" },
      { "kind": "landmark", "at": [62, 18], "label": "火盆", "lp": "r" },
      { "kind": "shrine", "at": [50, 12], "label": "学者王像（传授 Teach）", "lp": "t", "note": "带奥斯瓦尔德调查中央雕像，学会EX技能「传授」。" }
    ]
  }
});

OT2.addDetail("winterlands", {
  "winterbloom": {
    "theme": "town",
    "size": [100, 70],
    "note": "从西口沿街进镇，存档点在镇口酒馆左侧。沿主街往北上阶后，西侧通罗莎宅邸和药草园，继续向北是盗贼区。在北口前向东转入道路07可到「给儿子的礼物」委托人的家，三只宝箱都在屋内。镇东还有道具店和奥德利家，奥德利家后面有冰之精灵石。",
    "zones": [
      { "kind": "building", "rect": [12, 10, 17, 14], "label": "罗莎宅邸" },
      { "kind": "garden", "rect": [34, 13, 12, 10], "label": "药草园" },
      { "kind": "building", "rect": [8, 49, 10, 7], "label": "酒馆" },
      { "kind": "building", "rect": [38, 30, 9, 8], "label": "旅店" },
      { "kind": "house", "rect": [63, 25, 11, 12], "label": "父亲家（三只宝箱）" },
      { "kind": "building", "rect": [75, 30, 12, 9], "label": "道具店" },
      { "kind": "house", "rect": [73, 61, 9, 7], "label": "奥德利家" }
    ],
    "paths": [
      { "kind": "main", "pts": [[3, 59], [17, 59], [41, 59], [50, 59], [50, 49], [65, 49], [78, 49], [87, 49]], "label": "西口入镇，沿主街再转向东" },
      { "kind": "stairs", "pts": [[50, 49], [50, 37]], "label": "主街北侧台阶" },
      { "kind": "main", "pts": [[50, 37], [57, 37], [57, 24], [57, 9]], "label": "罗莎宅邸东面的北口往盗贼区" },
      { "kind": "minor", "pts": [[50, 37], [37, 37], [32, 37], [32, 19], [20, 19]], "label": "向西北去罗莎宅邸", "route": { "from": "北侧台阶上方", "to": "罗莎宅邸", "steps": ["台阶上方转西，沿路到西北大宅。", "在宅邸二楼左侧找增强剂；药草园紧靠宅邸右侧。"], "sources": [{ "label": "手绘地图 · 温特布鲁姆", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 温特布鲁姆", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_31.html" }, { "label": "Game8 · 温特布鲁姆宝箱清单", "url": "https://game8.jp/octopathtraveler2/515197" }, { "label": "ArrPeeGeeZ · 温特布鲁姆支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_14.html" }] } },
      { "kind": "stairs", "pts": [[20, 19], [20, 12], [14, 12]], "label": "罗莎宅邸二楼左侧取增强剂" },
      { "kind": "minor", "pts": [[17, 59], [16, 53], [13, 53]], "label": "西口附近的酒馆" },
      { "kind": "minor", "pts": [[57, 37], [62, 39], [69, 39], [69, 37]], "label": "盗贼区北口东侧的父亲家", "route": { "from": "北口前的街口", "to": "父亲家的正门", "steps": ["从主街走道路02上台阶，接道路03到北口前的街口。", "向东到旁边的小屋，从门前短台阶上去，门口站着「给儿子的礼物」的委托人。", "让父亲暂时失去行动能力，再从正门进屋。壁炉旁银箱有150叶币，进门右手红金箱有老旧盔甲，右后侧箱有恢复HP的葡萄。"], "sources": [{ "label": "B站 · 给儿子的礼物路线 00:41–00:48", "url": "https://www.bilibili.com/video/BV1Rx4y1V7Fb?p=23&t=41" }, { "label": "幻幻OvO · 凛芬镇实机开箱 10:29–10:33", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=34&t=628" }, { "label": "游民星空 · 凛芬镇屋内三宝箱截图", "url": "https://www.gamersky.com/handbook/202302/1570550_70.shtml" }] } },
      { "kind": "minor", "pts": [[78, 49], [78, 33], [84, 33]], "label": "东侧道具店与田地", "route": { "from": "镇东侧主街", "to": "道具店旁插剑田地", "steps": ["从主街东段向南进入道具店一带", "在店旁田地与困扰的女子交谈"], "sources": [{ "label": "ArrPeeGeeZ · 剑与石位置", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_14.html" }] } },
      { "kind": "minor", "pts": [[50, 59], [58, 59], [58, 65], [79, 65]], "label": "主街偏南的奥德利家", "route": { "from": "主街最东段", "to": "奥德利家", "steps": ["沿主街走到镇东侧", "帕尔提提欧在队时进入民房，调查留声机发出的求救录音"], "sources": [{ "label": "ArrPeeGeeZ · 奥德利与留声机", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-scent.html" }, { "label": "Neoseeker · 温特布鲁姆乐手路线", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Scent_of_Commerce_Winterbloom_Route" }] } },
      { "kind": "minor", "pts": [[79, 65], [84, 65], [84, 59]], "label": "沿小路绕到奥德利家后方", "route": { "from": "奥德利家", "to": "冰之精灵石宝箱", "steps": ["到奥德利家后沿外侧小路绕到房子背后取箱。"], "sources": [{ "label": "手绘地图 · 温特布鲁姆", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 温特布鲁姆", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_31.html" }, { "label": "Game8 · 温特布鲁姆宝箱清单", "url": "https://game8.jp/octopathtraveler2/515197" }, { "label": "ArrPeeGeeZ · 温特布鲁姆支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_14.html" }] } },
      { "kind": "minor", "pts": [[32, 19], [36, 19], [40, 17]], "label": "罗莎宅邸右侧的药草园" },
      { "kind": "minor", "pts": [[69, 37], [69, 32], [69, 28], [65, 28]], "badgeAt": [67.5, 31.5], "label": "沿屋内走到后墙，向左到壁炉边银箱", "smooth": false,
        "route": { "from": "父亲家的正门", "to": "壁炉旁银箱（150叶币）", "steps": ["先让挡在正门的父亲暂时失去行动能力，再进屋。", "走到屋内后侧，开左边壁炉旁的银箱。"], "sources": [{ "label": "幻幻OvO · 银箱开出150叶币", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=34&t=628" }] } },
      { "kind": "minor", "pts": [[69, 28], [72, 28]], "badgeAt": [70, 24], "label": "屋内右后侧宝箱（恢复HP的葡萄）", "smooth": false },
      { "kind": "minor", "pts": [[69, 37], [72, 34]], "badgeAt": [73, 39.5], "label": "进门右手红金箱（老旧盔甲）", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [3, 59], "to": "western_winterbloom_snows", "label": "西口", "lp": "r", "dir": "西" },
      { "kind": "exit", "at": [57, 9], "to": "winterbloom_thieves_quarter", "label": "往盗贼区（北口）", "lp": "r", "dir": "东北" },
      { "kind": "tavern", "at": [13, 53], "label": "镇口酒馆", "npc": [6], "lp": "t", "note": "卡丝蒂、索洛奈第2章都在这里「听故事」触发。" },
      { "kind": "hidden", "at": [16, 53], "label": "石榴叶（酒馆外·隐藏）", "lp": "r", "note": "酒馆的老人透露。" },
      { "kind": "chest", "at": [14, 12], "tr": [0], "label": "增强剂", "lp": "b", "note": "罗莎宅邸2楼左侧。" },
      { "kind": "npc", "at": [57, 17], "label": "持枪男子（日）", "npc": [0], "lp": "l" },
      { "kind": "inn", "at": [42, 37], "label": "旅店", "lp": "r" },
      { "kind": "npc", "at": [45, 42], "label": "旅店下方台阶的NPC", "npc": [4], "lp": "r" },
      { "kind": "npc", "at": [48, 53], "label": "台阶前的男人（日）", "npc": [3], "lp": "l" },
      { "kind": "npc", "at": [52, 51], "label": "岔路口的士兵（夜）", "npc": [1], "lp": "b" },
      { "kind": "npc", "at": [56, 50], "label": "岔路口的男子（夜）", "npc": [2], "lp": "t" },
      { "kind": "hidden", "at": [60, 48], "label": "银剑（隐藏）", "lp": "r", "note": "探听/收买岔路口的士兵（夜）可知，在其右侧。" },
      { "kind": "npc", "at": [69, 37], "label": "父亲（正门）", "npc": [7], "lp": "b", "note": "「给儿子的礼物」委托人。取三只宝箱需让父亲暂时失去行动能力，由身后的正门入屋。可使用夜间地图指令，也可令他在日间战斗中气绝。" },
      { "kind": "chest", "at": [65, 28], "tr": [1], "label": "150叶币", "lp": "l", "note": "沿道路07经父亲守着的正门入屋，银箱在左后侧壁炉旁。" },
      { "kind": "chest_red", "at": [72, 34], "tr": [2], "label": "老旧盔甲", "lp": "l", "note": "沿道路07进屋，右手边桌子下方的红金箱。" },
      { "kind": "chest", "at": [72, 28], "tr": [3], "label": "恢复HP的葡萄", "lp": "r", "note": "沿道路07进屋，到右后侧桌旁取箱。箱中道具由三箱清单及另外两箱的开箱录像交叉确定。" },
      { "kind": "item", "at": [78, 36], "label": "道具店", "npc": [5], "lp": "b" },
      { "kind": "landmark", "at": [84, 33], "label": "剑与石（田里的剑）", "lp": "b", "note": "道具店旁困扰的女子，支线「剑与石」。" },
      { "kind": "house", "at": [79, 65], "label": "奥德利家（留声机）", "lp": "l", "note": "帕尔提提欧带队来镇东侧触发「商机的气息：温特布鲁姆篇」。" },
      { "kind": "chest", "at": [84, 59], "tr": [4], "label": "冰之精灵石（大）", "lp": "b" },
      { "kind": "npc", "at": [20, 12], "label": "梅莉亚（罗莎宅邸上层）", "lp": "r", "note": "完成卡丝蒂全篇后出现，支线「梅莉亚的后续」委托人；位置为宅邸上层示意。" },
      { "kind": "save", "at": [9, 59], "label": "镇口存档点", "lp": "b", "note": "温特布鲁姆镇内，镇口酒馆门外左侧的街边。" }
    ],
    "junctions": [
      { "label": "A", "at": [50, 49], "roads": [0, 1], "note": "北上到罗莎宅邸与盗贼区，沿主街往东。", "labelAt": [47, 46] },
      { "label": "B", "at": [50, 37], "roads": [1, 2, 3], "note": "西去罗莎宅邸，东折向北到盗贼区。", "labelAt": [49, 32] },
      { "label": "C", "at": [57, 37], "roads": [2, 6], "note": "北走到盗贼区，东侧小屋是父亲家。", "labelAt": [56, 44] }
    ],
    "sources": [
      { "label": "手绘地图 · 温特布鲁姆", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 温特布鲁姆", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_31.html" },
      { "label": "Game8 · 温特布鲁姆宝箱清单", "url": "https://game8.jp/octopathtraveler2/515197" },
      { "label": "ArrPeeGeeZ · 温特布鲁姆支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_14.html" },
      { "label": "游民星空 · 凛芬镇宝箱与镇口实机截图", "url": "https://www.gamersky.com/handbook/202302/1570550_70.shtml" },
      { "label": "幻幻OvO · 凛芬镇父亲家开箱 10:29–10:33", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=34&t=628" }
    ]
  },
  "winterbloom_thieves_quarter": {
    "theme": "town",
    "size": [100, 70],
    "note": "从温特布鲁姆沿街向北到岔路。上西北侧台阶可直接进入旧酒馆，卡丝蒂第2章在店内触发三人组战斗。沿主路向东过武具店，从矮墙右端下白色短台阶到低处。向南折西到墙下取荔枝，向北上另一道阶梯到雪兔帮总部，从一楼后屋进入雪兔巢穴。",
    "zones": [
      { "kind": "building", "rect": [18, 24, 13, 10], "label": "旧酒馆" },
      { "kind": "house", "rect": [26, 11, 10, 9] },
      { "kind": "building", "rect": [53, 34, 12, 6], "label": "武具店" },
      { "kind": "building", "rect": [81, 3, 16, 11], "label": "雪兔帮总部" },
      { "kind": "rock", "rect": [53, 49, 16, 2], "label": "矮石墙" }
    ],
    "paths": [
      { "kind": "main", "pts": [[41, 66], [41, 53], [41, 44], [60, 44], [70, 44]], "badgeAt": [49, 44], "label": "入口沿街向北，在岔路处向东往武具店与短台阶" },
      { "kind": "minor", "pts": [[41, 44], [35, 30], [24, 30]], "label": "分岔向西北去旧酒馆", "route": { "from": "入口北侧岔路", "to": "西北破旧酒馆", "steps": ["从入口北上，沿左前方的台阶到旧酒馆门口。", "开门进入酒馆，推进卡丝蒂第2章的剧情并触发三人组战斗。"], "sources": [{ "label": "懒虫猫宁 · 卡丝蒂第2章 12:08–12:16", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=12&t=728" }, { "label": "ArrPeeGeeZ · 温特布鲁姆盗贼区", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_31.html" }] } },
      { "kind": "minor", "pts": [[24, 30], [17, 40], [17, 45], [24, 45], [24, 40]], "label": "旧酒馆西侧的折返小巷" },
      { "kind": "minor", "pts": [[29, 30], [29, 20], [29, 16]], "label": "西边街道往北侧建筑" },
      { "kind": "minor", "pts": [[35, 30], [35, 23]], "label": "北侧建筑外的短巷" },
      { "kind": "stairs", "pts": [[70, 44], [73, 50]], "label": "从武具店东侧下白色短台阶", "route": { "from": "武具店东侧主路", "to": "矮石墙东端的低处", "steps": ["过武具店，在矮石墙右端沿白色短台阶下到低处。", "接道路10，绕到矮石墙下方打开宝箱。"], "sources": [{ "label": "游民星空 · 盗贼街宝箱截图", "url": "https://www.gamersky.com/handbook/202302/1570550_71.shtml" }] } },
      { "kind": "minor", "pts": [[60, 44], [60, 39], [55, 39]], "label": "主路旁武具店短岔" },
      { "kind": "hidden", "pts": [[89, 9], [95, 5]], "label": "雪兔帮总部一楼后屋进巢穴", "route": { "from": "雪兔帮总部", "to": "雪兔巢穴", "steps": ["到总部后进一楼后屋，沿通道进入雪兔巢穴。"], "sources": [{ "label": "手绘地图 · 温特布鲁姆盗贼区", "url": "https://www.bilibili.com/opus/788598902476505095" }] } },
      { "kind": "stairs", "pts": [[73, 50], [77, 44], [77, 18], [83, 18], [83, 10], [89, 9]], "label": "从低处向北上雪兔帮总部", "route": { "from": "武具店东侧短台阶底", "to": "雪兔帮总部门口", "steps": ["从武具店东侧沿道路06下短台阶，到了阶底转向北。", "沿东北侧阶梯上行，到总部正门的看守面前。", "索洛奈第2章夜间偷袭门口看守后入内。"], "sources": [{ "label": "懒虫猫宁 · 索洛奈第2章 05:49–05:53、07:29–07:42", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=349" }] } },
      { "kind": "minor", "pts": [[73, 50], [73, 55], [60, 55]], "label": "从短台阶底向南再折西取底力回复荔枝" }
    ],
    "pois": [
      { "kind": "exit", "at": [41, 66], "to": "winterbloom", "label": "往温特布鲁姆", "lp": "r", "dir": "西南" },
      { "kind": "npc", "at": [41, 58], "label": "入口的盗贼二人组（夜）", "npc": [5], "lp": "t" },
      { "kind": "tavern", "at": [24, 30], "label": "破旧酒馆", "lp": "b", "note": "卡丝蒂第2章、索洛奈第2章的剧情地点。" },
      { "kind": "boss", "at": [24, 25], "label": "普拉克、米克、马克", "npc": [7], "lp": "t", "note": "进入旧酒馆后由卡丝蒂第2章的剧情触发战斗。" },
      { "kind": "npc", "at": [29, 16], "label": "北侧建筑里的盗贼/女人（夜）", "npc": [3, 4], "lp": "t" },
      { "kind": "npc", "at": [35, 23], "label": "右边的盗贼（夜）", "npc": [1], "lp": "r", "note": "北侧建筑外右边，带小鸦剑。" },
      { "kind": "npc", "at": [17, 41], "label": "左侧盗贼（夜）", "npc": [2], "lp": "l", "note": "带毒刃。" },
      { "kind": "chest", "at": [60, 55], "tr": [0], "label": "底力回复荔枝（大）", "lp": "b", "note": "在武具店正南、矮石墙下方的低处。由矮墙东端下白色短台阶后向西折。" },
      { "kind": "weapon", "at": [60, 39], "label": "武具店", "npc": [0, 6], "lp": "b" },
      { "kind": "hidden", "at": [55, 39], "label": "尖刺盾（隐藏）", "lp": "r", "note": "右边的盗贼透露，在武具店外。" },
      { "kind": "landmark", "at": [89, 9], "label": "雪兔帮总部", "lp": "b", "note": "夜晚偷袭门口看守后进入，调查1楼后屋。" },
      { "kind": "exit", "at": [95, 5], "to": "snowhares_den", "label": "雪兔巢穴（总部后屋）", "lp": "l", "dir": "东" },
      { "kind": "gate", "at": [83, 12], "label": "总部正门看守（剧情）", "lp": "l", "note": "索洛奈第2章的看守在总部正门。夜间用「偷袭」清门后，再进一楼后屋。" }
    ],
    "junctions": [
      { "label": "A", "at": [41, 44], "roads": [0, 1], "note": "西北去破旧酒馆；东北走向总部。", "labelAt": [43, 49] },
      { "label": "B", "at": [70, 44], "roads": [0, 5], "note": "从武具店东侧的白色短台阶下到低处。", "labelAt": [65, 35] },
      { "label": "C", "at": [73, 50], "roads": [5, 8, 9], "note": "向北上阶到总部，向南折西到荔枝宝箱。", "labelAt": [83, 51] }
    ],
    "sources": [
      { "label": "手绘地图 · 温特布鲁姆盗贼区", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 温特布鲁姆盗贼区", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_31.html" },
      { "label": "游民星空 · 盗贼街宝箱截图", "url": "https://www.gamersky.com/handbook/202302/1570550_71.shtml" },
      { "label": "懒虫猫宁 · 卡丝蒂第2章 12:08–12:16", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=12&t=728" },
      { "label": "懒虫猫宁 · 索洛奈第2章 05:49–05:53、07:29–07:42", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=349" }
    ]
  },
  "snowhares_den": {
    "theme": "dungeon",
    "size": [100, 70],
    "note": "从盗贼区总部后屋下楼，先到疲惫女子所在的石平台。沿南侧陆路下石阶、过石拱桥可到东端存档点。取水边宝箱时从西侧有灯的码头入水，钻过石拱进入南水道，两端都要先靠码头再上岸开箱。东侧码头可上梯到李子宝箱，铁栅后的暗水道另有码头和通往体力手环的长梯。存档点北面的宽台阶通往贝尔戈米的会餐处。",
    "zones": [
      { "kind": "rock", "rect": [0, 0, 100, 4] },
      { "kind": "room", "rect": [80, 38, 18, 15], "label": "会餐处" },
      { "kind": "water", "poly": [[38, 16], [47, 14], [69, 14], [80, 15], [83, 20], [82, 29], [83, 42], [82, 53], [79, 58], [76, 58], [77, 50], [76, 40], [76, 29], [75, 22], [69, 21], [50, 21], [46, 22], [45, 29], [45, 38], [44, 43], [40, 45], [38, 40]] },
      { "kind": "water", "poly": [[38, 41], [46, 41], [56, 42], [59, 46], [58, 53], [59, 61], [55, 65], [51, 64], [51, 55], [52, 49], [50, 48], [42, 49], [39, 46]] },
      { "kind": "water", "poly": [[47, 64], [51, 62], [62, 63], [72, 63], [77, 62], [86, 63], [93, 62], [95, 65], [93, 68], [79, 69], [62, 69], [49, 69], [46, 67]] },
      { "kind": "water", "poly": [[75, 51], [79, 52], [82, 56], [79, 60], [79, 65], [73, 66], [72, 62], [72, 56]] },
      { "kind": "water", "poly": [[61, 27], [67, 25], [75, 25], [79, 26], [80, 29], [76, 31], [68, 31], [63, 30], [61, 29]] },
      { "kind": "deck", "rect": [43, 39, 3, 2] },
      { "kind": "deck", "rect": [73, 54, 3, 2] },
      { "kind": "deck", "rect": [48, 64, 3, 2] },
      { "kind": "deck", "rect": [92, 64, 3, 2] },
      { "kind": "deck", "rect": [60, 27, 3, 2] }
    ],
    "paths": [
      { "kind": "main", "pts": [[4, 32], [17, 39], [29, 39]], "label": "从总部后屋下楼到疲惫女子", "route": {"from": "盗贼区总部后屋", "to": "疲惫女子所在的石平台", "steps": ["在总部一楼穿过后门、下长石阶，经过火盆到疲惫女子面前。"], "sources": [{"label": "幻幻0v0 · 从总部后屋下到疲惫女子处（17:27–17:36）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1047"}]} },
      { "kind": "minor", "pts": [[29, 39], [29, 55], [45, 55], [45, 49], [62, 49]], "label": "从疲惫女子处下石阶走南侧陆路", "route": {"from": "疲惫女子所在的石平台", "to": "东段陆路路口", "steps": ["从女子旁的石平台下宽石阶，沿砖石平台向东南走。", "穿到石拱上方时仍沿上层陆路前进。"], "sources": [{"label": "懒虫猫宁 · 入口石阶和葡萄宝箱（11:37–11:47）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=697"}, {"label": "幻幻0v0 · 从石拱上层沿石阶和桥到会餐处存档点（30:35–31:06）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1835"}, {"label": "懒虫猫宁 · 沿南侧陆路经过石拱桥和存档点（12:36–12:58）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=756"}]} },
      { "kind": "main", "pts": [[62, 49], [62, 61], [74, 61]], "label": "沿东陆路去存档点" },
      { "kind": "bridge", "pts": [[74, 61], [77, 61]], "label": "在东段从水道上方过石拱桥", "route": {"from": "东段陆路", "to": "会餐处阶前的存档平台", "steps": ["在桥面沿石栏向东走，水下拱道另从码头乘舟经过。"], "sources": [{"label": "幻幻0v0 · 从石拱上层沿石阶和桥到会餐处存档点（30:35–31:06）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1835"}, {"label": "懒虫猫宁 · 沿南侧陆路经过石拱桥和存档点（12:36–12:58）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=756"}]}, "smooth": false, "badgeAt": [75, 63] },
      { "kind": "main", "pts": [[77, 61], [81, 61], [86, 61], [86, 46]], "label": "经火盆和存档点爬石阶去会餐处", "route": {"from": "东段石拱桥", "to": "贝尔戈米的会餐处", "steps": ["过桥后到火盆和存档点。", "从存档点沿北边的宽石阶登上会餐处。"], "sources": [{"label": "幻幻0v0 · 从石拱上层沿石阶和桥到会餐处存档点（30:35–31:06）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1835"}, {"label": "懒虫猫宁 · 沿南侧陆路经过石拱桥和存档点（12:36–12:58）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=756"}]}, "smooth": false },
      { "kind": "minor", "pts": [[29, 39], [29, 26], [43, 26], [47, 26], [51, 26], [51, 29]], "label": "东侧上层通道" },
      { "kind": "ladder", "pts": [[47, 26], [47, 38], [44, 40]], "label": "从西侧上层下到有灯的木码头", "route": {"from": "西侧上层通道", "to": "西侧码头", "steps": ["在上层石栏旁转入下行的楼梯，走到水边木码头，从有灯的一端下水。"], "sources": [{"label": "幻幻0v0 · 西侧台地和码头间的石阶（26:45–26:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1605"}]}, "smooth": false },
      { "kind": "boat", "pts": [[44, 40], [42, 40], [42, 45], [55, 45], [55, 49], [55, 65]], "label": "从西侧码头向南穿过石拱", "route": {"from": "西侧码头", "to": "南侧横向水道", "steps": ["在灯柱旁上船，向南划，经右手边的石拱进入横向水道。", "船从陆路下方通过，出拱后可分别往两端靠岸开箱。"], "mode": "乘独木舟", "sources": [{"label": "幻幻0v0 · 从西侧码头出发，经南向石拱进入横向水道（26:53–26:58）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1613"}]}, "smooth": false },
      { "kind": "boat", "pts": [[55, 65], [50, 65]], "label": "去横向水道西端石台的木码头", "route": {"from": "南侧横向水道", "to": "西端宝箱码头", "steps": ["向西划到伸进水里的石台，从石台右侧有灯的木码头靠岸。"], "mode": "乘独木舟", "sources": [{"label": "幻幻0v0 · 沿南水道退回西端石台取暗之精灵石（27:15–27:26）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1635"}]}, "smooth": false, "badgeAt": [54, 67] },
      { "kind": "boat", "pts": [[42, 40], [42, 26], [42, 18], [79, 18], [79, 28], [79, 55], [75, 55]], "label": "乘舟经石拱绕行至东侧码头", "route": {"from": "西侧码头附近的分水处", "to": "东侧码头", "steps": ["沿绕行水道行进，靠近东侧时走灯柱旁的拱道。", "东侧有码头可上梯，继续乘舟可去铁栅后的隐藏支水道。"], "mode": "乘独木舟", "sources": [{"label": "幻幻0v0 · 从西端沿北向石拱划至东梯并上岸（27:46–28:03）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1666"}, {"label": "懒虫猫宁 · 划入铁栅后面的暗水道，从木码头走石阶、爬梯（18:51–19:17）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=1131"}]}, "smooth": false },
      { "kind": "ladder", "pts": [[75, 55], [70, 55], [70, 42]], "label": "东侧木码头靠岸后爬梯", "route": {"from": "东侧码头", "to": "东梯上层石台", "steps": ["从石拱旁、有灯的木码头上岸，爬墙边的梯子到上层石台。"], "sources": [{"label": "幻幻0v0 · 从西端沿北向石拱划至东梯并上岸（27:46–28:03）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1666"}]}, "smooth": false },
      { "kind": "minor", "pts": [[70, 42], [70, 32], [63, 32]], "label": "东梯上方沿护栏走到李子宝箱", "route": {"from": "东梯上层石台", "to": "醒神李子（大）宝箱", "steps": ["抵达上层后转向护栏旁较高的石台，再向西取箱。"], "sources": [{"label": "懒虫猫宁 · 上东梯，在护栏旁台地取醒神李子（18:35–18:42）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=1115"}]}, "smooth": false },
      { "kind": "boat", "pts": [[79, 28], [62, 28]], "label": "划进铁栅遮住的隐藏水道", "route": {"from": "东侧码头附近的水道", "to": "隐藏水道木码头", "steps": ["沿东侧水道向北，沿铁栅后面的窄水道转入。", "找到藏在铁栅与墙体后面的灯柱，在木码头下船。"], "mode": "乘独木舟", "sources": [{"label": "懒虫猫宁 · 划入铁栅后面的暗水道，从木码头走石阶、爬梯（18:51–19:17）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=1131"}]}, "smooth": false },
      { "kind": "ladder", "pts": [[62, 28], [60, 28], [60, 18], [60, 8]], "label": "上阶并爬长梯到手环宝箱所在平台", "route": {"from": "隐藏水道木码头", "to": "体力手环宝箱所在平台", "steps": ["靠岸以后走完短石阶，再沿墙上长梯爬到上层平台。", "沿上层短路向西到箱子。"], "sources": [{"label": "懒虫猫宁 · 划入铁栅后面的暗水道，从木码头走石阶、爬梯（18:51–19:17）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=1131"}, {"label": "懒虫猫宁 · 沿上层短路取体力手环（19:43–19:46）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=1183"}]}, "smooth": false, "badgeAt": [61, 11] },
      { "kind": "minor", "pts": [[70, 42], [62, 42], [62, 49]], "label": "东侧梯口接回陆路" },
      { "kind": "boat", "pts": [[55, 65], [75, 65], [93, 65]], "label": "横向水道向东划至角落的木码头", "route": {"from": "南侧横向水道", "to": "东端宝箱码头", "steps": ["沿水道一直向东，划到墙边带灯的短木码头。", "在码头下船再开箱。"], "mode": "乘独木舟", "sources": [{"label": "幻幻0v0 · 在横向水道东端上岸取石英匕首（26:56–27:04）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1616"}]}, "smooth": false, "badgeAt": [86, 66.5] },
      { "kind": "boat", "pts": [[79, 55], [79, 58], [75, 58], [75, 65]], "label": "经较低的石拱接回南侧横向水道", "route": {"from": "东侧码头外的水道", "to": "南侧横向水道", "steps": ["留在船上，继续沿拱道折回横向水道。"], "mode": "乘独木舟", "sources": [{"label": "幻幻0v0 · 乘舟穿过东段石拱回南水道（30:08–30:20）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1808"}]}, "smooth": false, "badgeAt": [79, 59] },
      { "kind": "minor", "pts": [[50, 65], [46, 65], [46, 61]], "label": "西端码头上岸向左到石台宝箱", "route": {"from": "西端宝箱码头", "to": "暗之精灵石（大）宝箱", "steps": ["从木码头走上石台，向左几步，在倒塌石块旁开箱。"], "sources": [{"label": "幻幻0v0 · 沿南水道退回西端石台取暗之精灵石（27:15–27:26）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1635"}]}, "smooth": false, "badgeAt": [45, 65] },
      { "kind": "minor", "pts": [[93, 65], [97, 65], [97, 60]], "label": "东端码头上岸取石英匕首", "route": {"from": "东端宝箱码头", "to": "石英匕首宝箱", "steps": ["在墙角的短木码头下船，走到灯柱旁的箱子。"], "sources": [{"label": "幻幻0v0 · 在横向水道东端上岸取石英匕首（26:56–27:04）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1616"}]}, "smooth": false, "badgeAt": [97, 65] },
      { "kind": "minor", "pts": [[29, 39], [26, 43], [24, 43]], "label": "下石阶去疲惫女子以南的石台宝箱", "route": {"from": "疲惫女子所在的石平台", "to": "治愈葡萄（大）宝箱", "steps": ["先下平台的大石阶，再沿南面的短岔走到下一层石台开箱。"], "sources": [{"label": "懒虫猫宁 · 入口石阶和葡萄宝箱（11:37–11:47）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=697"}]}, "smooth": false },
      { "kind": "minor", "pts": [[60, 8], [56, 8], [51, 8]], "smooth": false, "badgeAt": [55, 9], "label": "长梯顶端沿上层平台向西取体力手环", "route": {"from": "隐藏水道长梯顶部", "to": "体力手环宝箱", "steps": ["从长梯上到栏柱之间的平台，再向西几步到砖墙前开箱。"], "sources": [{"label": "懒虫猫宁 · 沿上层短路取体力手环（19:43–19:46）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=1183"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [4, 32], "to": "winterbloom_thieves_quarter", "label": "往盗贼区（总部后屋）", "lp": "r", "dir": "西" },
      { "kind": "npc", "at": [29, 39], "label": "疲惫的女子", "lp": "t" },
      { "kind": "chest", "at": [24, 43], "tr": [0], "label": "治愈葡萄（大）", "lp": "r" },
      { "kind": "ship", "at": [44, 40], "label": "西侧码头", "lp": "l" },
      { "kind": "chest", "at": [46, 61], "tr": [1], "label": "暗之精灵石（大）", "lp": "l", "note": "靠灯柱处的木码头上岸，向左几步取箱。" },
      { "kind": "ship", "at": [75, 55], "label": "东侧码头", "lp": "r" },
      { "kind": "chest", "at": [63, 32], "tr": [3], "label": "醒神李子（大）", "lp": "r" },
      { "kind": "chest", "at": [51, 8], "tr": [2], "label": "体力手环", "lp": "l", "note": "沿暗水道靠岸，走短石阶并爬长梯，沿上层台地取箱。" },
      { "kind": "save", "at": [81, 61], "label": "存档点", "lp": "t" },
      { "kind": "boss", "at": [86, 46], "label": "贝尔戈米", "lp": "t" },
      { "kind": "chest", "at": [97, 60], "tr": [4], "label": "石英匕首", "lp": "l", "note": "南侧水道东端，在墙角的带灯码头上岸取箱。" },
      { "kind": "ship", "at": [50, 65], "label": "西端码头", "lp": "b" },
      { "kind": "ship", "at": [93, 65], "label": "东端码头", "lp": "t", "labelAt": [95, 57] },
      { "kind": "ship", "at": [62, 28], "label": "隐藏水道码头", "lp": "b" }
    ],
    "crossings": [
      { "at": [42, 26], "labelAt": [43, 32], "over": 5, "under": 9, "note": "从石拱下方乘舟。", "drawBelow": true },
      { "at": [55, 49], "labelAt": [51, 53], "over": 1, "under": 7, "note": "南侧陆路在水道上方。", "drawBelow": true },
      { "at": [75, 61], "labelAt": [77, 50], "over": 3, "under": 16, "note": "东段桥面与桥下水道分层。", "drawBelow": true },
      { "at": [60, 18], "labelAt": [59, 15], "over": 13, "under": 9, "note": "需从暗水道码头上梯。", "drawBelow": true }
    ],
    "junctions": [
      { "label": "A", "at": [29, 39], "roads": [0, 1, 5, 19], "note": "南侧陆路去会餐处，东侧楼梯可下水。", "labelAt": [24, 33] },
      { "label": "B", "at": [79, 28], "roads": [9, 12], "note": "转西入隐藏水道去手环。", "labelAt": [84, 26] },
      { "label": "C", "at": [55, 65], "roads": [7, 8, 15], "note": "南水道向西和东各有一个靠岸取箱点。", "labelAt": [58, 59] }
    ],
    "sources": [
      { "label": "手绘地图 · 雪兔基地", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 雪兔基地", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough.html" },
      { "label": "幻幻0v0 · 从总部后屋下到疲惫女子处（17:27–17:36）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1047" },
      { "label": "懒虫猫宁 · 入口石阶和葡萄宝箱（11:37–11:47）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=697" },
      { "label": "幻幻0v0 · 从西侧码头出发，经南向石拱进入横向水道（26:53–26:58）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1613" },
      { "label": "幻幻0v0 · 在横向水道东端上岸取石英匕首（26:56–27:04）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1616" },
      { "label": "幻幻0v0 · 沿南水道退回西端石台取暗之精灵石（27:15–27:26）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1635" },
      { "label": "幻幻0v0 · 从西端沿北向石拱划至东梯并上岸（27:46–28:03）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1666" },
      { "label": "懒虫猫宁 · 上东梯，在护栏旁台地取醒神李子（18:35–18:42）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=1115" },
      { "label": "懒虫猫宁 · 划入铁栅后面的暗水道，从木码头走石阶、爬梯（18:51–19:17）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=1131" },
      { "label": "幻幻0v0 · 从石拱上层沿石阶和桥到会餐处存档点（30:35–31:06）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=32&t=1835" },
      { "label": "懒虫猫宁 · 沿南侧陆路经过石拱桥和存档点（12:36–12:58）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=756" },
      { "label": "懒虫猫宁 · 沿上层短路取体力手环（19:43–19:46）", "url": "https://www.bilibili.com/video/BV1tx4y1F7nB?p=17&t=1183" }
    ]
  },

  "southern_stormhail_snows": {
    "theme": "snow",
    "size": [100, 70],
    "note": "从北蒙特维斯山道上双火盆之间的石阶，在南口存档。向西折到北墙裂口，穿墙向西取15000叶，折返再沿两段阶梯下到巨壁铺石道。东端上雪台取猛兽之弓，西侧走圣堂骑士旁的梯和小木阶取冰之精灵石（特大）。往北，铺石道西边进巨壁地下洞，东边上梯到木架找老练的助手，再经斜木阶和第二段直梯登墙顶。回到底路，穿过木架下方继续北上，城门西侧铁栏里是复活草。",
    "zones": [
      { "kind": "wall", "rect": [37, 18, 53, 12], "label": "巨壁" },
      { "kind": "cliff", "poly": [[0, 28], [12, 28], [23, 39], [18, 49], [0, 49]] },
      { "kind": "room", "rect": [7, 38, 13, 10] },
      { "kind": "snow", "rect": [43, 55, 28, 12] }
    ],
    "paths": [
      { "kind": "stairs", "pts": [[52, 68], [52, 63]], "label": "南口双火盆之间上阶到存档点", "badgeAt": [47, 66], "route": {"from": "北蒙特维斯山道侧入口", "to": "南口存档点", "steps": ["换景后沿双火盆之间的短石阶上到存档台。"], "sources": [{"label": "雪道实录 · P46 南口到存档点（6:23–6:26）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=383"}, {"label": "幻幻 · P80 存档台和右侧考古学家（14:58–15:26）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=80&t=898"}]} },
      { "kind": "minor", "pts": [[52, 63], [62, 63]], "label": "存档点右侧" },
      { "kind": "main", "pts": [[52, 63], [33, 63], [33, 36]], "label": "从存档点向西折到墙缝岔口" },
      { "kind": "hidden", "pts": [[33, 36], [33, 33], [12, 33], [12, 42]], "label": "从折角北墙裂口向西到林间平台", "route": {"from": "存档点以西的折角", "to": "15000叶宝箱", "steps": ["沿雪路抵达巨壁高处，在下阶前找折角北侧的墙缝。", "钻进去后向左，沿窄缝走到底，再朝前出墙到林间平台开箱。", "原路返回折角，沿右侧石阶继续下行。"], "sources": [{"label": "雪道实录 · P46 穿墙取15000叶、折返下阶（6:58–7:25）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=418"}]} },
      { "kind": "stairs", "pts": [[33, 36], [40, 36], [49, 41], [52, 41], [52, 45], [56, 45], [61, 48]], "label": "沿右斜长阶及短阶下到巨壁铺石道", "route": {"from": "北墙裂口旁的折角", "to": "巨壁铺石道", "steps": ["从折角往右下长石阶。", "沿下一段短石阶下到巨壁脚下的铺石道。"], "sources": [{"label": "雪道实录 · P46 穿墙取15000叶、折返下阶（6:58–7:25）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=418"}]} },
      { "kind": "main", "pts": [[61, 48], [70, 48], [82, 48]], "label": "巨壁南脚的底路" },
      { "kind": "stairs", "pts": [[82, 48], [82, 45], [84, 43], [88, 42], [92, 43], [92, 49]], "label": "沿弧形石阶上雪台，绕凸岩取猛兽之弓", "route": {"from": "巨壁铺石道东端", "to": "猛兽之弓宝箱", "steps": ["向东经过树，沿弧形石阶上雪台。", "贴凸岩后侧绕向右下，到雪台尽头开箱。"], "sources": [{"label": "雪道实录 · P46 东侧弧形石阶和雪台（8:06–8:21）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=486"}, {"label": "阿扰 · P82 猛兽之弓（9:55–10:07）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=82&t=595"}]} },
      { "kind": "main", "pts": [[70, 48], [70, 29]], "label": "沿巨壁下往地下洞岔口" },
      { "kind": "minor", "pts": [[70, 27], [62, 27]], "label": "城墙下西岔通巨壁地下洞", "route": {"from": "巨壁底层向北的铺石道", "to": "巨壁地下洞", "steps": ["找铺石道西侧火盆旁的洞口。", "进出走同一道口。回到铺石道后，对面木架的东梯可上墙。"], "sources": [{"label": "雪道实录 · P46 西侧火盆旁进出巨壁地下洞（7:31–7:52）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=451"}]} },
      { "kind": "minor", "pts": [[70, 29], [78, 29]], "label": "隔着铺石道向东到梯脚", "route": {"from": "巨壁地下洞对面的木架", "to": "闪电盔甲宝箱", "steps": ["在铺石道东边爬第一段直梯，到跨路木架。", "从中层木架折返上斜木阶，再爬第二段直梯登墙顶。", "上去向右走到墙顶空地开箱。"], "sources": [{"label": "雪道实录 · P46 东梯经木架登墙顶（8:23–8:43）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=503"}, {"label": "幻幻 · P80 梯脚和中层木架的两名助手（20:09–20:39）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=80&t=1209"}]} },
      { "kind": "ladder", "pts": [[61, 48], [61, 42], [61, 37]], "label": "圣堂骑士旁西侧木架的第一段直梯", "route": {"from": "巨壁铺石道南端左侧火盆", "to": "西侧木架平台", "steps": ["走圣堂骑士身旁的直梯，到上层木架平台。", "沿向左上方的小木阶走到破墙平台。"], "sources": [{"label": "幻幻 · P80 与圣堂骑士交易、走西梯和木阶（19:28–19:56）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=80&t=1168"}]} },
      { "kind": "stairs", "pts": [[70, 29], [70, 27], [70, 21], [70, 11], [63, 9], [63, 7], [70, 7], [70, 3]], "label": "从木架下沿铺石道向北，上前庭宽阶进城", "route": {"from": "东梯旁的底层铺石道", "to": "斯托姆黑尔", "steps": ["回到地面，从木架下方沿铺石道向北。", "上城外前庭的宽石阶，到带铁栏的门外平台。", "从灯柱之间的中央石道继续向北进城。"], "sources": [{"label": "雪道实录 · P46 城门外前庭、复活草及进城（8:48–9:13）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=528"}]} },
      { "kind": "minor", "pts": [[63, 7], [48, 7], [48, 10], [57, 10]], "label": "城门前西侧铁栏里取复活草", "route": {"from": "城门外平台", "to": "复活草宝箱", "steps": ["从平台向西，沿铁栏转入西侧小平台开箱，再返回门前。"], "sources": [{"label": "雪道实录 · P46 城门外前庭、复活草及进城（8:48–9:13）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=528"}]} },
      { "kind": "main", "pts": [[70, 11], [77, 9], [77, 7], [70, 7]], "label": "城门前东侧回环" },
      { "kind": "ladder", "pts": [[78, 29], [78, 23]], "label": "东侧木架直梯到中层" },
      { "kind": "bridge", "pts": [[78, 23], [66, 21], [66, 25], [73, 21.2], [79, 18], [85, 18]], "label": "沿跨路木架和斜木阶到第二段直梯", "route": {"from": "东侧第一段直梯顶端", "to": "老练的助手与上行斜木阶", "steps": ["沿横跨铺石道的木架走到中层平台，与老练的助手交涉。", "折返向东上斜木阶，到更高平台的第二段直梯。"], "sources": [{"label": "雪道实录 · P46 东梯经木架登墙顶（8:23–8:43）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=503"}, {"label": "幻幻 · P80 梯脚和中层木架的两名助手（20:09–20:39）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=80&t=1209"}]} },
      { "kind": "ladder", "pts": [[85, 18], [85, 14]], "label": "第二段直梯到墙顶" },
      { "kind": "minor", "pts": [[85, 14], [95, 14]], "label": "墙顶右转取闪电盔甲" },
      { "kind": "stairs", "pts": [[61, 37], [61, 35], [52, 32], [52, 29]], "label": "沿西侧小斜木阶到破墙平台", "route": {"from": "圣堂骑士上方的西侧木架", "to": "冰之精灵石（特大）宝箱", "steps": ["沿平台上的小斜木阶往左上走，到破墙平台开箱。"], "sources": [{"label": "幻幻 · P80 与圣堂骑士交易、走西梯和木阶（19:28–19:56）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=80&t=1168"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [52, 68], "to": "crestlands/northern_montwise_pass", "label": "往北蒙特维斯山道", "lp": "r", "dir": "南" },
      { "kind": "save", "at": [52, 63], "label": "存档点", "lp": "l" },
      { "kind": "npc", "at": [62, 63], "label": "考古学家（日）", "npc": [0], "lp": "r", "note": "身上有《巨壁的奇妙传说》，隐藏Boss支线链必需。" },
      { "kind": "chest", "at": [12, 42], "tr": [0], "label": "15000叶", "lp": "r" },
      { "kind": "chest", "at": [92, 49], "tr": [1], "label": "猛兽之弓", "lp": "l" },
      { "kind": "exit", "at": [62, 27], "to": "beneath_the_wall", "label": "巨壁地下洞", "lp": "l", "dir": "西", "note": "城墙下左侧的洞口；奈落之城的入口。" },
      { "kind": "chest", "at": [95, 14], "tr": [3], "label": "闪电盔甲", "lp": "l" },
      { "kind": "chest", "at": [52, 29], "tr": [2], "label": "冰之精灵石（特大）", "lp": "l" },
      { "kind": "npc", "at": [67.5, 24.19], "label": "老练的助手", "npc": [1], "lp": "b", "note": "先从巨壁地下洞对面的东梯爬到跨路木架。老练的助手持有杂技斗篷。" },
      { "kind": "landmark", "at": [61, 48], "label": "圣堂骑士", "lp": "l", "note": "在巨壁铺石道南端的左侧火盆旁。身旁的西梯通冰之精灵石（特大）。" },
      { "kind": "chest", "at": [57, 10], "tr": [4], "label": "复活草", "lp": "l" },
      { "kind": "exit", "at": [70, 3], "to": "stormhail", "label": "往斯托姆黑尔", "lp": "r", "dir": "北" },
      { "kind": "landmark", "at": [78, 29], "label": "新人的助手", "lp": "r", "note": "在巨壁地下洞对面的东梯脚，持有补给。" }
    ],
    "crossings": [
      { "at": [70, 22.8], "over": 15, "under": 11, "note": "中层木架步道跨越城墙下通道。", "labelAt": [67, 14] }
    ],
    "junctions": [
      { "label": "A", "at": [33, 36], "roads": [2, 3, 4], "note": "西侧墙缝取钱，回到折路继续下行。", "labelAt": [29, 41] },
      { "label": "B", "at": [70, 29], "roads": [7, 9, 11], "note": "东梯通中层木架与墙顶，沿铺石道稍向北后往西进巨壁地下洞。", "labelAt": [75, 35] },
      { "label": "C", "at": [63, 7], "roads": [11, 12], "note": "城北方向，西岔取复活草。", "labelAt": [59, 3] }
    ],
    "sources": [
      { "label": "手绘地图 · 南斯托姆黑尔雪道", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "雪道实录 · P46 南口到存档点（6:23–6:26）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=383" },
      { "label": "雪道实录 · P46 穿墙取15000叶、折返下阶（6:58–7:25）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=418" },
      { "label": "雪道实录 · P46 东侧弧形石阶和雪台（8:06–8:21）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=486" },
      { "label": "雪道实录 · P46 西侧火盆旁进出巨壁地下洞（7:31–7:52）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=451" },
      { "label": "雪道实录 · P46 东梯经木架登墙顶（8:23–8:43）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=503" },
      { "label": "雪道实录 · P46 城门外前庭、复活草及进城（8:48–9:13）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=528" },
      { "label": "幻幻 · P80 与圣堂骑士交易、走西梯和木阶（19:28–19:56）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=80&t=1168" },
      { "label": "幻幻 · P80 梯脚和中层木架的两名助手（20:09–20:39）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=80&t=1209" }
    ]
  },
  "beneath_the_wall": {
    "theme": "cave",
    "size": [100, 70],
    "note": "从东口下石阶，经存档点向西到并排的火盆。队员与随行者合计未满七人时可走完整座吊桥，在南端平台取石头。达到七人时走到桥中段会坠入奈落之城。北半截的木板和绳索垂下来成为绳梯，从奈落之城金柱后爬上可回到本洞北桥头，也可沿这截绳梯再下去。",
    "zones": [
      { "kind": "rock", "rect": [0, 0, 100, 11] },
      { "kind": "pit", "poly": [[28, 34], [69, 31], [79, 64], [28, 70]], "label": "深渊" },
      { "kind": "room", "rect": [20, 19, 78, 10] },
      { "kind": "room", "rect": [46, 54, 15, 9] }
    ],
    "paths": [
      { "kind": "main", "pts": [[96, 15], [88, 20], [84, 23], [75, 23], [54, 23]], "smooth": false, "label": "东口沿台阶下到存档点及双火盆桥头", "route": {"from": "南斯托姆黑尔雪道侧入口", "to": "木吊桥北端", "steps": ["进洞后沿右侧的石阶下到石铺台地。", "过右侧火盆后在旁边存档，继续向西到两座火盆夹着的吊桥桥头。"], "sources": [{"label": "普天之下 · 入洞下阶至存档点（18:03–18:11）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1083"}]} },
      { "kind": "bridge", "pts": [[54, 23], [54, 30], [54, 37], [54, 53]], "smooth": false, "label": "从双火盆间向南走木吊桥", "route": {"from": "北侧双火盆之间", "to": "吊桥南桥头", "steps": ["人数少于七人时，过整座吊桥到南边的两座火盆。", "可再走几步到南端的宝箱平台。"], "sources": [{"label": "庸人自扰的阿扰 · 队伍未凑足七人时走到南桥头宝箱平台（3:22–3:30）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=202"}]} },
      { "kind": "minor", "pts": [[54, 53], [54, 60]], "label": "吊桥南端的宝箱", "route": {"from": "吊桥南端", "to": "石头宝箱", "steps": ["在吊桥还完好时过桥，从南桥头向南几步到地砖平台中央的宝箱。"], "sources": [{"label": "庸人自扰的阿扰 · 队伍未凑足七人时走到南桥头宝箱平台（3:22–3:30）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=202"}]} },
      { "kind": "hidden", "pts": [[54, 37], [60, 45], [64, 56], [75, 64]], "smooth": false, "label": "七人踏到桥中段后坠落", "route": {"from": "木吊桥中段", "to": "奈落之城金柱前的落台", "steps": ["让队员与用雇佣、引导、诱惑或结交带上的随行者合计达到七人。", "从火盆之间上桥，走到中段触发断桥，队伍落在下层两根金柱前。"], "mode": "坠落", "sources": [{"label": "普天之下 · 踏到桥中段，木板断裂并落到金柱前（18:14–18:27）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1094"}, {"label": "奈落之城入口实录 · 从上桥到落地（00:15–00:28）", "url": "https://www.bilibili.com/video/BV1Pv4y1h7tn/?t=15"}]}, "badgeAt": [61, 51] },
      { "kind": "ladder", "pts": [[75, 64], [75, 57], [75, 48], [75, 39], [66, 31], [54, 30]], "label": "断桥北半截垂成绳梯，可攀回北桥头", "smooth": false, "badgeAt": [75, 45], "route": {"from": "奈落之城两根金柱后方", "to": "巨壁地下洞北桥头", "steps": ["从落地处往北，穿过两根金柱，到垂下的桥板脚下。", "向上爬到巨壁地下洞的北桥头。也可沿同一截绳梯再次下到奈落之城。"], "mode": "攀爬", "sources": [{"label": "普天之下 · 金柱后爬断桥返巨壁、再下回奈落之城（22:04–22:18）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1324"}]} },
      { "kind": "minor", "pts": [[54, 23], [24, 23]], "label": "洞口通道的西端" }
    ],
    "pois": [
      { "kind": "exit", "at": [96, 15], "to": "southern_stormhail_snows", "label": "往南斯托姆黑尔雪道", "lp": "l", "dir": "东" },
      { "kind": "save", "at": [75, 23], "label": "存档点", "lp": "b" },
      { "kind": "landmark", "at": [54, 37], "label": "吊桥（7人同行会断）", "lp": "t", "note": "至少七名队员和随行者一起踏到桥中段才会断裂。" },
      { "kind": "chest", "at": [54, 60], "tr": [0], "label": "石头", "lp": "l", "note": "吊桥还完好时，过桥到南端双火盆外的地砖平台。" },
      { "kind": "landmark", "at": [75, 38], "label": "北段断桥垂成绳梯", "lp": "r", "note": "下层入口在奈落之城两根金柱后。" },
      { "kind": "exit", "at": [75, 64], "to": "infernal_castle", "label": "下层 · 奈落之城", "lp": "t", "dir": "南", "note": "坠落到金柱前，继续向北到断桥绳梯；此段在图上以侧向示意上下层。" }
    ],
    "junctions": [
      { "label": "A", "at": [54, 23], "roads": [0, 1, 5], "note": "找到两座火盆，走中间的木吊桥向南。", "labelAt": [49, 16] }
    ],
    "sources": [
      { "label": "手绘地图 · 巨壁地下洞", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 巨壁地下洞", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_33.html" },
      { "label": "普天之下 · 踏到桥中段，木板断裂并落到金柱前（18:14–18:27）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1094" },
      { "label": "庸人自扰的阿扰 · 队伍未凑足七人时走到南桥头宝箱平台（3:22–3:30）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=202" },
      { "label": "普天之下 · 金柱后爬断桥返巨壁、再下回奈落之城（22:04–22:18）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1324" }
    ]
  },

  "infernal_castle": {
    "theme": "ruins",
    "size": [100, 82],
    "note": "坠落地点在两根金柱南侧。穿过金柱可到断桥绳梯脚下，往上爬回巨壁地下洞。梯脚前的横向平台向西可取醒神李子篮。由落点向南，第一处右岔下阶取冰冻避邪符。沿主路折向西，在长石阶脚下分别走左侧小室取杖、右侧凹廊取石榴。回上层主路向西再转南，十字口左下楼并爬梯取剑，右路经存档点通往恐狼。",
    "zones": [
      { "kind": "room", "rect": [43, 9, 40, 17], "label": "断桥下层平台", "labelAt": [81, 18] },
      { "kind": "room", "rect": [83, 27, 14, 13] },
      { "kind": "room", "rect": [36, 39, 12, 12] },
      { "kind": "room", "rect": [54, 40, 13, 12] },
      { "kind": "room", "rect": [9, 63, 21, 17], "label": "恐狼大厅" }
    ],
    "paths": [
      { "kind": "ladder", "pts": [[64, 3], [64, 6], [64, 11]], "label": "从金柱后沿断桥木板与绳索爬回北桥头", "route": {"from": "金柱后断桥绳梯脚下", "to": "巨壁地下洞北桥头", "steps": ["从绳梯脚下向上攀，途中切换到巨壁地下洞。", "从巨壁地下洞下同一截断桥木梯，也能抵达奈落之城。"], "mode": "攀爬", "sources": [{"label": "普天之下 · 金柱后爬断桥返巨壁、再下回奈落之城（22:04–22:18）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1324"}]}, "smooth": false, "badgeAt": [69, 7] },
      { "kind": "minor", "pts": [[64, 22], [73, 22], [76, 18], [76, 11], [64, 11], [53, 11], [48, 13], [48, 20]], "label": "经断桥梯脚前的横向台地，到西侧突出平台", "route": {"from": "金柱南面的岔口", "to": "醒神李子篮宝箱", "steps": ["若从下方南路折返，走右侧宽石阶上到断桥下层平台。", "在绳梯脚前向西经过碎石，然后折向南，在突出平台的末端开箱。"], "sources": [{"label": "普天之下 · 从落点右侧上阶，从断桥梯脚前走至西侧平台开箱（24:35–24:53）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1475"}]}, "smooth": false, "badgeAt": [55, 11] },
      { "kind": "main", "pts": [[64, 17], [64, 22], [64, 26]], "label": "从金柱前的落地点向南走到第一处岔路", "route": {"from": "金柱南侧的落地点", "to": "南侧右阶岔口", "steps": ["从落地点沿石铺大道向南到火盆间的岔路。", "向右下阶到避邪符箱，主路继续向南再折向西。"], "sources": [{"label": "普天之下 · 踏到桥中段，木板断裂并落到金柱前（18:14–18:27）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1094"}, {"label": "普天之下 · 起点南面右岔下阶，开箱取冰冻避邪符（21:39–21:45）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1299"}]}, "smooth": false },
      { "kind": "stairs", "pts": [[64, 26], [81, 26], [86, 28], [86, 31], [91, 36]], "label": "沿起点南面右阶到角落红箱", "route": {"from": "南侧右阶岔口", "to": "冰冻避邪符宝箱", "steps": ["到火盆间的岔路先往右，行到靠右的石阶，下到堆着碎石的角落。", "打开红箱后，回同一段石阶上到岔路。"], "sources": [{"label": "普天之下 · 起点南面右岔下阶，开箱取冰冻避邪符（21:39–21:45）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1299"}, {"label": "庸人自扰的阿扰 · 右侧楼梯下开避邪符箱后返回（15:02–15:10）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=902"}]}, "smooth": false },
      { "kind": "main", "pts": [[64, 26], [64, 31], [59, 34], [50, 34]], "label": "落台南路折向西，接长石阶上方平台", "route": {"from": "南侧右阶岔口", "to": "长石阶上方平台", "steps": ["顺主路过火盆间的石阶，绕过相邻石室外侧，再沿上层向西到长石阶。"], "sources": [{"label": "普天之下 · 从起点南路转入中层主路（4:47–5:02、6:03–6:15）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=287"}, {"label": "庸人自扰的阿扰 · 沿西向通道下长石阶，在阶脚检查两侧（18:11–18:31）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=1091"}]}, "smooth": false },
      { "kind": "stairs", "pts": [[50, 34], [50, 40], [50, 47]], "label": "长石阶下至左右宝箱共用阶脚", "route": {"from": "长石阶上方平台", "to": "长石阶下的两处宝箱岔口", "steps": ["来到向南的宽石阶，从上层一直下到宽地砖平台。", "从阶脚左侧查小室，右侧查石墙旁的凹廊。"], "sources": [{"label": "庸人自扰的阿扰 · 沿西向通道下长石阶，在阶脚检查两侧（18:11–18:31）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=1091"}]}, "smooth": false },
      { "kind": "hidden", "pts": [[50, 47], [39, 47], [39, 43], [44, 43]], "label": "长石阶左侧窄路，向北折入低处小室", "route": {"from": "长石阶脚下", "to": "落幕种族之杖宝箱", "steps": ["到阶脚后转左，贴着石墙沿窄路折向北，进入阶梯左侧半隐的小室。", "箱子在室内靠长阶那一侧，出小室原路回阶脚。"], "sources": [{"label": "普天之下 · 沿长石阶左侧窄路折入小室，开箱取杖（7:35–7:43）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=455"}, {"label": "庸人自扰的阿扰 · 沿西向通道下长石阶，在阶脚检查两侧（18:11–18:31）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=1091"}]}, "smooth": false, "badgeAt": [39, 45] },
      { "kind": "minor", "pts": [[50, 47], [57, 47], [62, 45], [62, 43]], "label": "长石阶右侧凹廊取石榴", "route": {"from": "长石阶脚下", "to": "活力石榴（大）宝箱", "steps": ["从阶脚向右，沿石墙走到拐角后折向北，进入被转角挡住的凹廊。", "开箱后回到长阶脚下，再沿阶梯上去续走主路。"], "sources": [{"label": "庸人自扰的阿扰 · 从长阶底右转，沿石墙折进相邻凹廊取石榴（18:24–18:31）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=1104"}]}, "smooth": false },
      { "kind": "main", "pts": [[50, 34], [39, 34], [32, 37], [24, 37], [21, 40], [17, 43], [12, 48], [12, 52], [21, 55], [21, 59]], "label": "回长石阶上层后向西、转南到十字口", "route": {"from": "长石阶上方平台", "to": "下层十字路口", "steps": ["取完两个宝箱沿原长阶回上层，继续向西。", "沿靠立柱的斜石阶折向南，再过火盆间的通道到十字口。"], "sources": [{"label": "庸人自扰的阿扰 · 返回长阶上方，沿主路西行再转南（18:29–18:44）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=1109"}, {"label": "普天之下 · 靠立柱走斜石阶到下层十字口（10:08–10:25）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=608"}]}, "smooth": false, "badgeAt": [24, 40] },
      { "kind": "stairs", "pts": [[21, 59], [14, 62], [14, 66], [4, 66]], "label": "十字口左下石阶，去独立木梯脚下", "route": {"from": "十字路口", "to": "巨剑箱下的独立木梯", "steps": ["先走左侧石阶下到窄平台，向左几步到贴墙的竖木梯。"], "sources": [{"label": "普天之下 · 十字口左下，爬独立木梯到上层取蚺斩巨剑（12:56–13:06）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=776"}]}, "smooth": false },
      { "kind": "ladder", "pts": [[4, 66], [4, 56]], "label": "攀独立木梯上高台取蚺斩巨剑", "route": {"from": "巨剑箱下的独立木梯", "to": "蚺斩巨剑宝箱", "steps": ["沿贴墙木梯爬上方的塔台，走几步到红箱。", "原路下木梯并爬回石阶，回十字口。"], "mode": "攀爬", "sources": [{"label": "普天之下 · 十字口左下，爬独立木梯到上层取蚺斩巨剑（12:56–13:06）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=776"}, {"label": "庸人自扰的阿扰 · 从巨剑宝箱台沿木梯下来，折回对向石阶（19:35–19:44）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=1175"}]}, "smooth": false },
      { "kind": "main", "pts": [[21, 59], [27, 59], [33, 61], [33, 75], [24, 78], [19, 78], [19, 71]], "label": "十字口右侧走石阶，经存档点到恐狼", "route": {"from": "十字路口", "to": "恐狼大厅入口", "steps": ["从十字口右行，沿石阶下到存档点。", "继续绕到大厅入口，经右侧短石阶进入恐狼所在的地砖平台。"], "sources": [{"label": "普天之下 · 经右侧台阶到恐狼地砖平台（22:28–22:38）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=1348"}, {"label": "普天之下 · 从恐狼平台沿相邻台阶退回存档点（47:40–47:54）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=2860"}, {"label": "庸人自扰的阿扰 · 从巨剑宝箱台沿木梯下来，折回对向石阶（19:35–19:44）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=1175"}]}, "smooth": false },
      { "kind": "minor", "pts": [[19, 71], [19, 67]], "badgeAt": [25, 72], "label": "击败恐狼后，向北到双柱后的宝箱", "route": {"from": "恐狼交战平台", "to": "真理之秘石宝箱", "steps": ["战胜恐狼后，朝北面的两根火盆柱走，到柱间最里面开箱。"], "sources": [{"label": "普天之下 · 恐狼战后从交战站位向北开真理之秘石宝箱（47:22–47:29）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=2842"}]}, "smooth": false },
      { "kind": "minor", "pts": [[39, 34], [31, 32], [24, 32]], "label": "长阶上方西侧石廊短岔", "smooth": false },
      { "kind": "minor", "pts": [[64, 17], [64, 14], [64, 11]], "smooth": false, "badgeAt": [59, 14], "label": "穿过两根金柱到断桥梯脚", "route": {"from": "金柱南侧的落地点", "to": "金柱后断桥绳梯脚下", "steps": ["转身往北穿过金色灯柱，继续走到洞口垂下的木板前。", "这里与通往西侧李子篮的平台相接；往上爬可回巨壁地下洞。"], "sources": [{"label": "普天之下 · 金柱后爬断桥返巨壁、再下回奈落之城（22:04–22:18）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1324"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [64, 3], "to": "beneath_the_wall", "label": "沿断桥绳梯返巨壁地下洞", "lp": "r", "dir": "北", "note": "可由同一截垂下的断桥再次下到本层。" },
      { "kind": "landmark", "at": [64, 17], "label": "金柱前的坠落点", "lp": "b", "note": "出洞的断桥绳梯在两根金柱的北侧。" },
      { "kind": "chest", "at": [48, 20], "tr": [0], "label": "醒神李子篮", "lp": "b" },
      { "kind": "chest_red", "at": [91, 36], "tr": [1], "label": "冰冻避邪符", "lp": "l" },
      { "kind": "chest", "at": [44, 43], "tr": [3], "label": "落幕种族之杖", "lp": "t", "note": "从长石阶脚向左，经窄路折入半隐小室。" },
      { "kind": "chest", "at": [62, 43], "tr": [2], "label": "活力石榴（大）", "lp": "r", "note": "从长石阶脚向右，沿着石墙转进凹廊。" },
      { "kind": "landmark", "at": [21, 59], "label": "十字路口", "lp": "b" },
      { "kind": "chest", "at": [4, 56], "tr": [4], "label": "蚺斩巨剑", "lp": "t" },
      { "kind": "boss", "at": [19, 71], "label": "恐狼（卡尼斯·迪鲁斯）", "lp": "b" },
      { "kind": "chest", "at": [19, 67], "tr": [5], "label": "真理之秘石", "lp": "t", "note": "击败恐狼后开启。" },
      { "kind": "save", "at": [33, 61], "label": "恐狼前的存档点", "lp": "r" }
    ],
    "junctions": [
      { "label": "A", "at": [64, 26], "roads": [2, 3, 4], "note": "向右下去取冰冻避邪符，向左继续。", "labelAt": [71, 28] },
      { "label": "B", "at": [50, 47], "roads": [5, 6, 7], "note": "左去半隐房间，右去石榴宝箱。", "labelAt": [48, 52] },
      { "label": "C", "at": [21, 59], "roads": [8, 9, 11], "note": "左去蚺斩巨剑；右经存档点去恐狼。", "labelAt": [20, 55] },
      { "label": "D", "at": [64, 11], "roads": [0, 1, 14], "note": "此处是绳梯脚下，同层向西可到醒神李子篮。", "labelAt": [67, 13] },
      { "label": "E", "at": [50, 34], "roads": [4, 5, 8], "note": "去两处宝箱下长石阶；去十字口沿上层继续向西。", "labelAt": [47, 31] }
    ],
    "sources": [
      { "label": "手绘地图 · 奈落之城", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 奈落之城", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_33.html" },
      { "label": "普天之下 · 踏到桥中段，木板断裂并落到金柱前（18:14–18:27）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1094" },
      { "label": "普天之下 · 金柱后爬断桥返巨壁、再下回奈落之城（22:04–22:18）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1324" },
      { "label": "普天之下 · 从落点右侧上阶，从断桥梯脚前走至西侧平台开箱（24:35–24:53）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1475" },
      { "label": "普天之下 · 起点南面右岔下阶，开箱取冰冻避邪符（21:39–21:45）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=136&t=1299" },
      { "label": "普天之下 · 沿长石阶左侧窄路折入小室，开箱取杖（7:35–7:43）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=455" },
      { "label": "庸人自扰的阿扰 · 从长阶底右转，沿石墙折进相邻凹廊取石榴（18:24–18:31）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=1104" },
      { "label": "庸人自扰的阿扰 · 返回长阶上方，沿主路西行再转南（18:29–18:44）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=183&t=1109" },
      { "label": "普天之下 · 十字口左下，爬独立木梯到上层取蚺斩巨剑（12:56–13:06）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=776" },
      { "label": "普天之下 · 经右侧台阶到恐狼地砖平台（22:28–22:38）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=1348" },
      { "label": "普天之下 · 从恐狼平台沿相邻台阶退回存档点（47:40–47:54）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=2860" },
      { "label": "普天之下 · 恐狼战后从交战站位向北开真理之秘石宝箱（47:22–47:29）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=137&t=2842" }
    ]
  }
});

OT2.addDetail("winterlands", {
  "stormhail": {
    "theme": "city",
    "size": [100, 74],
    "note": "从镇内广场经过存档点，穿过两座红火盆，沿北向石坡上行换景。右上角单画大桥区。从大桥区南口上两道矮阶到雪地岔口，右转经短阶上梅城石桥，直走则沿多段雪阶上灵峰守门处。南口原路下阶可换回城镇。向东北往圣堂机关总部，东侧另有武具店与墓地。酒馆、道具店和旅店在西侧街区。",
    "zones": [
      { "kind": "plaza", "rect": [39, 46, 24, 10] },
      { "kind": "building", "rect": [53, 26, 11, 10], "label": "圣堂机关总部" },
      { "kind": "building", "rect": [28, 22, 10, 8], "label": "旅店" },
      { "kind": "building", "rect": [34, 32, 8, 7], "label": "酒馆" },
      { "kind": "building", "rect": [15, 53, 8, 8], "label": "道具店" },
      { "kind": "building", "rect": [68, 34, 9, 8], "label": "武具店" },
      { "kind": "garden", "rect": [64, 54, 16, 9], "label": "墓地" },
      { "kind": "snow", "rect": [67, 3, 33, 23], "label": "大桥区", "labelAt": [87, 4] }
    ],
    "paths": [
      { "kind": "main", "pts": [[45, 67], [45, 52], [45, 43], [42, 34], [42, 29]], "label": "南口经广场到北坡脚下", "smooth": false, "route": {"from": "斯托姆黑尔南口", "to": "镇内北坡脚下", "steps": ["沿镇内的主道到广场。", "向北到两根红火盆旁的存档点，再上石坡。"], "sources": [{"label": "庸人自扰的阿扰 · 镇内存档点经双火盆和上坡，向北换到大桥区（14:28–14:42）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=109&t=868"}, {"label": "幻幻0v0 · 从大桥区南口下雪阶，换回城镇北坡（67:23–67:35）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4043"}]} },
      { "kind": "main", "pts": [[7, 60], [19, 60], [27, 60], [34, 60], [34, 52], [45, 52], [58, 52], [72, 52]], "label": "西侧街区横穿中央到东侧街区", "smooth": false, "route": {"from": "南北主街交叉口", "to": "西侧道具店／东侧武具店", "steps": ["令人不安的商店：沿东西大街向西，进入道具店找店主女儿", "未了的爱：沿东西大街向东，在武具店附近找忧郁女子与开朗男子"], "sources": [{"label": "ArrPeeGeeZ · 斯托姆黑尔支线位置", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_14.html"}]} },
      { "kind": "bridge", "pts": [[85, 17], [92, 17], [97, 17]], "label": "大桥区东侧石桥接梅城", "smooth": false, "route": {"from": "大桥区东侧桥头", "to": "梅城", "steps": ["从雪地岔口向右，登短阶上桥。", "沿石桥向东，经过桥东前庭，到尽头城门才换入梅城大厅。"], "sources": [{"label": "幻幻0v0 · 桥区南口上阶，雪地岔口向右到梅城石桥（68:43–68:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4123"}]} },
      { "kind": "stairs", "pts": [[73, 17], [73, 14], [69, 11], [69, 6]], "label": "雪地岔口直行上灵峰北阶", "smooth": false, "route": {"from": "大桥区雪地岔口", "to": "灵峰阿尔塔赫守门处", "steps": ["从南口上两道短阶到雪地岔口，继续向北沿多段雪阶上去。", "看守站在两盏火把之间的石门前。"], "sources": [{"label": "锁屏怪Channel · 进入大桥区后直走北侧雪阶到看守（4:17–4:27）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=49&t=257"}]} },
      { "kind": "main", "pts": [[58, 52], [58, 42], [58, 31]], "label": "中央街向东北往圣堂机关总部", "route": {"from": "中央主街的东面岔口", "to": "圣堂机关总部", "steps": ["进城后在中央存档点一带向东北，从总部南边的台阶入正门。"], "sources": [{"label": "手绘地图 · 斯托姆黑尔", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 斯托姆黑尔", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_82.html"}, {"label": "ArrPeeGeeZ · 泰米诺斯 · 斯托姆黑尔篇", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_5.html"}]} },
      { "kind": "minor", "pts": [[27, 60], [27, 45], [21, 39], [21, 27], [33, 27], [42, 19]], "label": "西侧旅店和通北坡的短横道", "route": {"from": "城镇西侧街区", "to": "城镇往大桥区的北坡", "steps": ["从西侧房屋前向右，沿短横道接上北坡。"], "sources": [{"label": "幻幻0v0 · 从西侧房屋经短横道接城镇北坡（68:36–68:41）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4116"}]} },
      { "kind": "minor", "pts": [[27, 45], [34, 42], [37, 42], [37, 36]], "label": "西侧街区近主路的酒馆" },
      { "kind": "minor", "pts": [[21, 39], [18, 36], [18, 32]], "label": "西侧房屋后方" },
      { "kind": "minor", "pts": [[72, 52], [72, 39], [77, 39], [77, 44], [89, 44], [89, 34]], "label": "往东侧武具店旁的房屋" },
      { "kind": "minor", "pts": [[58, 52], [58, 56], [66, 59], [77, 59]], "label": "总部以东的墓地", "route": {"from": "圣堂机关总部以东", "to": "东侧墓地", "steps": ["从总部南边走靠东的街巷到墓地。"], "sources": [{"label": "手绘地图 · 斯托姆黑尔", "url": "https://www.bilibili.com/opus/788598902476505095"}, {"label": "ArrPeeGeeZ · 斯托姆黑尔", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_82.html"}, {"label": "ArrPeeGeeZ · 泰米诺斯 · 斯托姆黑尔篇", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_5.html"}]} },
      { "kind": "minor", "pts": [[69, 59], [69, 54]], "label": "墓地北缘" },
      { "kind": "minor", "pts": [[34, 60], [34, 55], [39, 55]], "label": "向南片区找隐藏物" },
      { "kind": "stairs", "pts": [[42, 29], [42, 19], [40, 13], [40, 7]], "label": "经双火盆沿北向石坡到换景口", "smooth": false, "route": {"from": "镇内北边广场", "to": "大桥区南口", "steps": ["经过红火盆，沿石栏杆之间的上坡继续向北。", "换景进入大桥区，从右上图的南口接着走。"], "sources": [{"label": "庸人自扰的阿扰 · 镇内存档点经双火盆和上坡，向北换到大桥区（14:28–14:42）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=109&t=868"}, {"label": "幻幻0v0 · 从大桥区南口下雪阶，换回城镇北坡（67:23–67:35）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4043"}, {"label": "幻幻0v0 · 从西侧房屋经短横道接城镇北坡（68:36–68:41）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4116"}]} },
      { "kind": "stairs", "pts": [[73, 24], [73, 21], [73, 17]], "label": "大桥区南口上两道矮阶", "smooth": false, "route": {"from": "大桥区南口", "to": "大桥区雪地岔口", "steps": ["进入桥区后直走，上前后两道矮阶到雪地岔口。", "回镇时原路下两道矮阶，向南换回城镇北坡。"], "sources": [{"label": "幻幻0v0 · 桥区南口上阶，雪地岔口向右到梅城石桥（68:43–68:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4123"}, {"label": "幻幻0v0 · 从大桥区南口下雪阶，换回城镇北坡（67:23–67:35）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4043"}]} },
      { "kind": "stairs", "pts": [[73, 17], [79, 17], [85, 17]], "label": "雪地岔口右转上短阶到石桥", "smooth": false, "route": {"from": "大桥区雪地岔口", "to": "梅城石桥西端", "steps": ["到雪地岔口后右转，朝两座桥头火盆走。", "上西端短阶后沿桥面向东。"], "sources": [{"label": "幻幻0v0 · 桥区南口上阶，雪地岔口向右到梅城石桥（68:43–68:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4123"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [45, 67], "to": "southern_stormhail_snows", "label": "往南斯托姆黑尔雪道", "lp": "r", "dir": "南" },
      { "kind": "exit", "at": [69, 6], "to": "sacred_peak_altahe", "label": "往灵峰阿尔塔赫", "lp": "r", "dir": "北" },
      { "kind": "exit", "at": [97, 17], "to": "castle_mei", "label": "往梅城", "lp": "t", "dir": "东", "note": "桥区雪地岔口的东侧。顺石桥和对岸前庭到城门，再换景进入梅城大厅。" },
      { "kind": "exit", "at": [58, 31], "to": "stormhail_sacred_guard_hq", "label": "往圣堂机关总部", "lp": "l", "dir": "东南" },
      { "kind": "landmark", "at": [69, 11], "label": "灵峰守卫", "lp": "r", "note": "奥修特白天用「挑衅」打败后才能进入灵峰阿尔塔赫。" },
      { "kind": "hidden", "at": [39, 55], "label": "达人之弓（隐藏）", "lp": "r", "note": "总部外的武器商人透露在南侧，位置为示意。" },
      { "kind": "npc", "at": [56, 47], "label": "圣堂骑士二人组", "npc": [0], "lp": "t" },
      { "kind": "npc", "at": [61, 49], "label": "武器商人与骑士", "npc": [1], "lp": "t" },
      { "kind": "save", "at": [48, 29], "label": "存档点", "lp": "b" },
      { "kind": "npc", "at": [43, 51], "label": "梅家士兵二人（夜）", "npc": [4], "lp": "t" },
      { "kind": "inn", "at": [33, 27], "label": "旅店", "lp": "r" },
      { "kind": "tavern", "at": [37, 36], "label": "酒馆（西侧中央路旁）", "npc": [3, 5], "lp": "t", "note": "光、泰米诺斯、奥修特的章节都在这里「听故事」触发。" },
      { "kind": "item", "at": [19, 57], "label": "道具店", "lp": "t", "note": "可直接购买增强剂/扩散剂；支线「令人不安的商店」。" },
      { "kind": "hidden", "at": [14, 60], "label": "还魂橄榄（特大）（隐藏）", "lp": "b", "note": "总部外的圣堂骑士透露在西侧道具店附近。" },
      { "kind": "chest", "at": [18, 32], "tr": [0], "label": "骑士盔甲", "lp": "r" },
      { "kind": "weapon", "at": [72, 39], "label": "武具店", "npc": [2], "lp": "t" },
      { "kind": "npc", "at": [75, 39], "label": "精英圣堂骑士（挑战）", "npc": [6], "lp": "r" },
      { "kind": "chest", "at": [89, 34], "tr": [1], "label": "醒神李子篮", "lp": "t" },
      { "kind": "hidden", "at": [69, 54], "label": "骑士盔甲（隐藏）", "lp": "l", "note": "夜间梅家士兵透露，东侧墓地另有一件。" },
      { "kind": "npc", "at": [77, 59], "label": "奥尔特（墓地）", "npc": [7], "lp": "l" },
      { "kind": "npc", "at": [72, 47], "label": "忧郁女子与开朗男子（未了的爱）", "lp": "b", "note": "武具店附近；可取走女子的珍贵项链，或问男子后前往梅里希尔斯寻找尤吉斯。相对位置示意。" },
      { "kind": "gate", "at": [40, 7], "label": "往大桥区", "lp": "b", "note": "沿镇内北坡向北换景，出现在右上角大桥区图的南口。" },
      { "kind": "gate", "at": [73, 24], "label": "桥区南口", "lp": "l", "note": "沿南口下阶换回城镇北坡。由镇内进入时，从这里向北上两道矮阶。" }
    ],
    "junctions": [
      { "label": "A", "at": [45, 52], "roads": [0, 1], "note": "北去大桥，西去购物与旅店，东侧再分去总部与墓地。", "labelAt": [48, 57] },
      { "label": "B", "at": [58, 52], "roads": [1, 4, 9], "note": "向北去总部，南侧短路去墓地。", "labelAt": [58, 57] },
      { "label": "C", "at": [73, 17], "roads": [3, 13, 14], "note": "右转上桥去梅城，直走雪阶上灵峰，南侧两道矮阶回镇。", "labelAt": [68, 17] }
    ],
    "sources": [
      { "label": "手绘地图 · 斯托姆黑尔", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 斯托姆黑尔", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_82.html" },
      { "label": "ArrPeeGeeZ · 泰米诺斯 · 斯托姆黑尔篇", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_5.html" },
      { "label": "庸人自扰的阿扰 · 镇内存档点经双火盆和上坡，向北换到大桥区（14:28–14:42）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=109&t=868" },
      { "label": "幻幻0v0 · 从大桥区南口下雪阶，换回城镇北坡（67:23–67:35）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4043" },
      { "label": "幻幻0v0 · 桥区南口上阶，雪地岔口向右到梅城石桥（68:43–68:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4123" },
      { "label": "锁屏怪Channel · 进入大桥区后直走北侧雪阶到看守（4:17–4:27）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=49&t=257" },
      { "label": "幻幻0v0 · 从西侧房屋经短横道接城镇北坡（68:36–68:41）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4116" }
    ]
  },

  "stormhail_sacred_guard_hq": {
    "theme": "castle",
    "size": [100, 76],
    "note": "从南门进一层大厅，西侧守门骑士身后是剥皮斧·戒的房间。二层东侧房间有活力石榴，西翼是书库。沿梯上横梁，到东端取光之精灵石。泰米诺斯第3章先跟随人影去书库，调查后回到中央彩窗，检查窗前支架，走新打开的通道进入禁忌圣堂。",
    "zones": [
      { "kind": "room", "rect": [9, 51, 83, 17], "label": "1F" },
      { "kind": "room", "rect": [14, 25, 75, 13], "label": "2F" },
      { "kind": "room", "rect": [43, 4, 25, 19], "label": "彩绘玻璃和横梁" }
    ],
    "paths": [
      { "kind": "main", "pts": [[50, 73], [50, 63], [36, 63], [22, 63], [10, 63]], "label": "南门向北进大厅，向西走廊" },
      { "kind": "minor", "pts": [[22, 63], [22, 60]], "label": "一层西翼守门骑士" },
      { "kind": "minor", "pts": [[22, 60], [22, 54], [19, 54]], "label": "一层西侧房间取剥皮斧", "route": { "from": "一层西走廊", "to": "剥皮斧·戒宝箱", "steps": ["从大厅沿一层西走廊前进，用地图指令打倒守门骑士，进房后开箱。"], "sources": [{ "label": "手绘地图 · 斯托姆黑尔圣堂机关总部", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 斯托姆黑尔圣堂机关总部", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_82.html" }, { "label": "ArrPeeGeeZ · 泰米诺斯 · 斯托姆黑尔篇", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_5.html" }] } },
      { "kind": "hidden", "pts": [[45, 16], [45, 10]], "label": "中央彩窗旁开启的下层通道", "route": { "from": "中央彩窗前的支架", "to": "禁忌圣堂", "steps": ["在西翼书库调查后，回中央彩窗。", "调查支架并沿打开的通道下行，换景进入禁忌圣堂。"], "sources": [{ "label": "实录 · 29:50–30:09 查窗前支架并换景", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=48&t=1790" }] } },
      { "kind": "stairs", "pts": [[50, 63], [50, 54], [50, 42], [50, 35]], "label": "由一层大厅上二层" },
      { "kind": "main", "pts": [[17, 35], [33, 35], [41, 31], [50, 31], [62, 31], [70, 35], [75, 35], [87, 35]], "label": "二层左右翼之间的通廊" },
      { "kind": "minor", "pts": [[75, 35], [75, 27], [82, 27]], "label": "二层东翼房间取活力石榴", "smooth": false,
        "route": { "from": "二层东西翼通廊", "to": "二层右侧房间的宝箱", "steps": ["从一楼大厅沿中间台阶上二楼，到横廊后往东侧走。", "从右侧房门进入，开箱取得恢复BP的石榴。", "打听商人掌握的情报后，可在同一房间另行取得隐藏的古币。"], "sources": [{ "label": "游民星空 · 圣堂机构总部宝箱与隐藏道具", "url": "https://www.gamersky.com/handbook/202302/1570550_128.shtml" }, { "label": "爱生活 · 总部二楼实景", "url": "https://jis520.com/article-1209-1.html" }] } },
      { "kind": "ladder", "pts": [[50, 31], [50, 21], [54, 21], [54, 12]], "label": "沿梯上到横梁" },
      { "kind": "main", "pts": [[54, 12], [64, 12], [64, 5]], "label": "横梁东端取光之精灵石", "route": { "from": "最高处横梁", "to": "光之精灵石宝箱", "steps": ["爬梯到横梁后沿梁向东走，取东端的宝箱。"], "sources": [{ "label": "手绘地图 · 斯托姆黑尔圣堂机关总部", "url": "https://www.bilibili.com/opus/788598902476505095" }, { "label": "ArrPeeGeeZ · 斯托姆黑尔圣堂机关总部", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_82.html" }, { "label": "ArrPeeGeeZ · 泰米诺斯 · 斯托姆黑尔篇", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_5.html" }] } },
      { "kind": "minor", "pts": [[50, 21], [45, 21], [45, 16]], "label": "大彩绘玻璃旁的支架", "route": { "to": "彩绘玻璃旁的支架", "steps": ["跟随人影去二楼西翼书库。", "回中央彩窗，检查窗前支架。"], "sources": [{ "label": "实录 · 26:35–27:04 彩窗两翼与书库", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=48&t=1595" }], "from": "二楼西翼书库" } },
      { "kind": "minor", "pts": [[50, 63], [58, 63], [80, 63], [91, 63]], "label": "一层东走廊" },
      { "kind": "minor", "pts": [[80, 63], [80, 56]], "label": "一层东翼房间" },
      { "kind": "main", "pts": [[33, 35], [33, 21], [50, 26], [70, 21], [70, 35]], "label": "上层左右翼平台的梯廊" },
      { "kind": "minor", "pts": [[23, 35], [23, 29]], "label": "二层西翼书库支路" },
      { "kind": "minor", "pts": [[50, 35], [50, 31]], "label": "楼梯出入口接二层通廊" }
    ],
    "pois": [
      { "kind": "exit", "at": [50, 73], "to": "stormhail", "label": "正门（往斯托姆黑尔）", "lp": "r", "dir": "西北" },
      { "kind": "exit", "at": [45, 10], "to": "forbidden_shrine", "label": "往禁忌圣堂", "lp": "l" },
      { "kind": "npc", "at": [54, 62], "label": "登记处女职员", "npc": [2], "lp": "t", "note": "知道1楼西侧房间隐藏的增强剂。" },
      { "kind": "landmark", "at": [22, 60], "label": "门口的圣堂骑士（先打倒）", "lp": "r", "note": "持白金盾，需先让他气绝/打倒才能进房间。" },
      { "kind": "chest", "at": [19, 54], "tr": [0], "label": "剥皮斧·戒", "lp": "b" },
      { "kind": "npc", "at": [22, 55], "label": "被看守房间的圣堂骑士", "npc": [0], "lp": "r", "note": "光用「挑战」可学 Limb from Limb（四连斩）。" },
      { "kind": "hidden", "at": [19, 57], "label": "增强剂（隐藏）", "lp": "t" },
      { "kind": "npc", "at": [41, 63], "label": "圣堂骑士（挑战）", "npc": [1], "lp": "t" },
      { "kind": "npc", "at": [80, 56], "label": "1楼东侧神官（夜）", "npc": [5], "lp": "b" },
      { "kind": "landmark", "at": [23, 29], "label": "西翼书库", "lp": "t", "note": "剧情中跟随人影来此调查。" },
      { "kind": "npc", "at": [32, 35], "label": "2楼西侧圣堂骑士", "npc": [4], "lp": "b" },
      { "kind": "npc", "at": [70, 35], "label": "2楼东侧精英骑士", "npc": [3], "lp": "b" },
      { "kind": "npc", "at": [82, 28], "label": "2楼东侧骑士二人（夜）", "npc": [6], "lp": "l" },
      { "kind": "chest", "at": [82, 27], "tr": [1], "label": "活力石榴", "lp": "l", "note": "二楼东侧房间普通宝箱。取得商人的情报后，同室另有隐藏的古币。" },
      { "kind": "chest", "at": [64, 5], "tr": [2], "label": "光之精灵石（特大）", "lp": "b" },
      { "kind": "landmark", "at": [45, 16], "label": "彩绘玻璃旁的支架", "lp": "l", "note": "调查后可从打开的通道下到禁忌圣堂。" },
      { "kind": "hidden", "at": [46, 31], "label": "雷之护符（彩窗附近）", "lp": "b", "note": "白天向一楼接待台东侧的圣堂骑士打听。隐藏道具在二楼大彩绘玻璃附近，图点表示可查找的范围。" },
      { "kind": "hidden", "at": [76, 26], "label": "古币（东室）", "lp": "t", "note": "晚上向一楼西翼无守卫的房间里的商人获取情报，再到二楼东侧房间。图点表示房间位置。" }
    ],
    "junctions": [
      { "label": "A", "at": [50, 63], "roads": [0, 4, 10], "note": "大厅西侧取斧，沿中间阶梯上二层。", "labelAt": [55, 67] },
      { "label": "B", "at": [50, 31], "roads": [5, 7, 14], "note": "西侧书库、东侧房间、北侧梯子上横梁。", "labelAt": [50, 38] }
    ],
    "sources": [
      { "label": "手绘地图 · 斯托姆黑尔圣堂机关总部", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 斯托姆黑尔圣堂机关总部", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_82.html" },
      { "label": "ArrPeeGeeZ · 泰米诺斯 · 斯托姆黑尔篇", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_5.html" },
      { "label": "NightlyGamingBinge · 总部情报来源与二楼隐藏道具", "url": "https://nightlygamingbinge.com/octopath-traveler-ii-winterlands-path-actions-for-info/" }
    ]
  },
  "forbidden_shrine": {
    "theme": "dungeon",
    "size": [100, 70],
    "note": "从总部彩窗下的通道进入，沿左墙火把走，上石阶到主廊。先由南侧宽阶下去取闪光避邪符，再回横廊向东过桥取还魂橄榄。折回宝箱旁的岔口，下两段石阶后转向北，走过桥下的窄石道到烛光雕像。台座左边有治愈葡萄，右侧下阶后可进北侧小间取15000叶。再下短宽阶和右下斜阶到存档大厅，从西南楼梯旁的暗道取碎魔者权杖，折返后由存档点向北上两段短宽阶，经双火盆进禁书库。",
    "zones": [
      { "kind": "room", "rect": [5, 30, 46, 10] },
      { "kind": "room", "rect": [12, 41, 16, 10] },
      { "kind": "pit", "poly": [[30, 26], [40, 27], [39, 44], [30, 47]], "label": "桥的高低差" },
      { "kind": "room", "rect": [19, 18, 53, 15] },
      { "kind": "room", "rect": [51, 11, 17, 8] },
      { "kind": "room", "rect": [89, 4, 10, 34] }
    ],
    "paths": [
      { "kind": "main", "pts": [[8, 65], [8, 32], [17, 37], [23, 37]], "label": "沿火把小路向北再转东", "route": {"from": "圣堂机关总部侧入口", "to": "圣堂主廊", "steps": ["换景后沿左墙火把前行，上石阶抵达主廊平台。"], "sources": [{"label": "幻幻 · P86 总部换景、入口台阶与闪光避邪符（39:21–39:40）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=86&t=2361"}]} },
      { "kind": "main", "pts": [[23, 37], [29, 37]], "label": "入口层东行至桥首" },
      { "kind": "stairs", "pts": [[23, 37], [23, 46], [16, 46]], "label": "向南的闪光避邪符岔路", "route": {"from": "过桥前的主廊", "to": "闪光避邪符宝箱", "steps": ["沿主廊南侧宽阶下到侧室开箱，随后返回横廊。"], "sources": [{"label": "幻幻 · P86 总部换景、入口台阶与闪光避邪符（39:21–39:40）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=86&t=2361"}]} },
      { "kind": "bridge", "pts": [[29, 37], [34, 37], [40, 37]], "label": "通往橄榄宝箱的桥", "route": {"from": "主廊西端桥头", "to": "东端还魂橄榄宝箱", "steps": ["沿横廊向东过桥，在东端独立台面取箱。"], "sources": [{"label": "阿扰 · P102 还魂橄榄、两段下阶及桥下石道（1:36–1:50）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=96"}]} },
      { "kind": "main", "pts": [[34, 23], [46, 23], [53, 30], [57, 30]], "label": "楼梯下经雕像向东" },
      { "kind": "minor", "pts": [[40, 37], [43, 37], [49, 37]], "label": "桥的东边尽头" },
      { "kind": "minor", "pts": [[34, 23], [23, 23]], "label": "烛光雕像西侧", "route": {"from": "烛光雕像台座", "to": "治愈葡萄（大）宝箱", "steps": ["从雕像台座向左走短支路，到尽头开箱。"], "sources": [{"label": "阿扰 · P102 桥下走到雕像、台座左侧取葡萄（4:43–4:50）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=283"}]} },
      { "kind": "stairs", "pts": [[57, 30], [57, 22], [71, 22], [71, 30]], "label": "雕像东侧下阶及小间外通道" },
      { "kind": "minor", "pts": [[57, 22], [54, 22], [54, 17], [63, 17]], "label": "梯底向北进小间，沿后壁向右取箱", "route": {"from": "雕像东斜阶梯底", "to": "15000叶宝箱", "steps": ["梯底向北进小间，沿后壁向右走到宝箱。"], "sources": [{"label": "阿扰 · P102 雕像右侧下阶及北侧小间的15000叶（4:51–5:00）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=291"}]} },
      { "kind": "stairs", "pts": [[71, 30], [77, 32], [92, 37], [96, 37]], "label": "下短宽阶及右下斜阶到存档大厅", "route": {"from": "15000叶小间外的东侧通道", "to": "存档大厅", "steps": ["出小间回东侧通道，先下短宽阶，再沿右下斜阶走到存档大厅。"], "sources": [{"label": "阿扰 · P102 下两段阶梯至存档大厅、走西侧暗道（5:34–5:44）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=334"}]} },
      { "kind": "hidden", "pts": [[96, 33], [68, 33], [68, 41]], "label": "存档点西墙后的暗道", "route": {"from": "存档大厅西南斜阶旁", "to": "碎魔者权杖宝箱", "steps": ["从存档大厅西南侧的斜阶旁进隐道，一直向西。", "出暗道进侧室后向南开箱，随后原路返回存档点。"], "sources": [{"label": "阿扰 · P102 下两段阶梯至存档大厅、走西侧暗道（5:34–5:44）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=334"}, {"label": "阿扰 · P102 暗道折返回到存档点（6:17–6:20）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=377"}]} },
      { "kind": "stairs", "pts": [[43, 37], [43, 45], [58, 45], [51, 55], [34, 55], [34, 45]], "label": "东端桥台下两段石阶到低层", "route": {"from": "还魂橄榄宝箱旁的宽阶", "to": "桥下石道南端", "steps": ["取还魂橄榄后折回紧邻宝箱的宽阶，向南下到中间圆角平台。", "从平台沿下一段斜阶下到低层，在双火盆之间转向北。"], "sources": [{"label": "阿扰 · P102 还魂橄榄、两段下阶及桥下石道（1:36–1:50）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=96"}]} },
      { "kind": "minor", "pts": [[34, 45], [34, 38], [34, 29], [34, 23]], "label": "沿窄石道从上层桥下向北到雕像", "route": {"from": "东端台阶底下的双火盆", "to": "烛光雕像", "steps": ["沿双火盆夹着的窄石道直向北，从上层桥下通过，走到雕像台座。"], "sources": [{"label": "阿扰 · P102 还魂橄榄、两段下阶及桥下石道（1:36–1:50）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=96"}, {"label": "阿扰 · P102 桥下走到雕像、台座左侧取葡萄（4:43–4:50）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=283"}]} },
      { "kind": "main", "pts": [[96, 37], [96, 33], [96, 28], [96, 8]], "label": "从存档大厅向北上两段宽阶进禁书库", "route": {"from": "存档大厅南口", "to": "禁书库", "steps": ["经存档点往北，上两段短宽阶。", "经过双火盆后进入禁书库，触发库巴莉副官剧情。"], "sources": [{"label": "幻幻 · P86 存档点北上禁书库（43:25–43:40）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=86&t=2605"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [8, 65], "to": "stormhail_sacred_guard_hq", "label": "往圣堂机关总部", "lp": "r", "dir": "西南" },
      { "kind": "landmark", "at": [8, 38], "label": "火把小路", "lp": "r", "note": "雷之精灵会掉万能精灵石（学者第3张职业证材料）。" },
      { "kind": "chest", "at": [16, 46], "tr": [0], "label": "闪光避邪符", "lp": "r" },
      { "kind": "chest", "at": [49, 37], "tr": [1], "label": "还魂橄榄（大）", "lp": "r" },
      { "kind": "landmark", "at": [34, 23], "label": "烛光雕像台座", "lp": "t" },
      { "kind": "chest", "at": [23, 23], "tr": [2], "label": "治愈葡萄（大）", "lp": "l" },
      { "kind": "chest", "at": [63, 17], "tr": [3], "label": "15000叶", "lp": "t" },
      { "kind": "save", "at": [96, 28], "label": "存档点", "lp": "l" },
      { "kind": "chest", "at": [68, 41], "tr": [4], "label": "碎魔者权杖", "lp": "l" },
      { "kind": "boss", "at": [96, 8], "label": "库巴莉副官（禁书库）", "lp": "l" }
    ],
    "crossings": [
      { "at": [34, 37], "over": 3, "under": 12, "note": "桥面通还魂橄榄，桥下通烛光雕像。", "labelAt": [29, 42] },
      { "at": [80, 33], "over": 9, "under": 10, "note": "暗道从存档点南边入口横穿斜道下方。", "labelAt": [84, 40] }
    ],
    "junctions": [
      { "label": "A", "at": [43, 37], "roads": [5, 11], "note": "向东取还魂橄榄。折回岔口，从南侧宽阶和下一段斜阶下到低层。", "labelAt": [45, 29] },
      { "label": "B", "at": [57, 22], "roads": [7, 8], "note": "北为15000叶小房间，沿东路下行。", "labelAt": [61, 26] },
      { "label": "C", "at": [96, 33], "roads": [10, 13], "note": "向西找暗道；北行经存档点到禁书库。", "labelAt": [92, 37] }
    ],
    "sources": [
      { "label": "手绘地图 · 禁忌圣堂", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "幻幻 · P86 总部换景、入口台阶与闪光避邪符（39:21–39:40）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=86&t=2361" },
      { "label": "阿扰 · P102 还魂橄榄、两段下阶及桥下石道（1:36–1:50）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=96" },
      { "label": "阿扰 · P102 桥下走到雕像、台座左侧取葡萄（4:43–4:50）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=283" },
      { "label": "阿扰 · P102 雕像右侧下阶及北侧小间的15000叶（4:51–5:00）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=291" },
      { "label": "阿扰 · P102 下两段阶梯至存档大厅、走西侧暗道（5:34–5:44）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=334" },
      { "label": "阿扰 · P102 暗道折返回到存档点（6:17–6:20）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=102&t=377" },
      { "label": "幻幻 · P86 存档点北上禁书库（43:25–43:40）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=86&t=2605" }
    ]
  },
  "castle_mei": {
    "theme": "castle",
    "size": [100, 78],
    "note": "从斯托姆黑尔镇内北坡换到大桥区，沿桥区右侧石桥到梅城前庭，再从城门换景进大厅。光第4章开头在桥东迎战昆藏，通关后沿断口上的窄木板仍能往返。进门步入大厅，附近下正阶可沿两段折返斜阶到地牢。最下层的牢门外平台右侧可走到木箱前。大厅北墙短阶上的一间房有雷之精灵石。沿蓝毯向东上斜阶，到平台后绕向左侧栏杆取16000叶，返回平台在右边存档，再上右侧蓝毯楼梯进东塔。",
    "zones": [
      { "kind": "building", "rect": [27, 17, 71, 30], "label": "梅城入口大厅", "labelAt": [47, 17] },
      { "kind": "room", "rect": [49, 60, 25, 12], "label": "地牢下层", "labelAt": [72, 59] },
      { "kind": "room", "rect": [35, 22, 18, 11] },
      { "kind": "pit", "rect": [17, 45, 10, 17], "label": "断口木板（通关后）", "labelAt": [19, 58] },
      { "kind": "deck", "rect": [18, 50, 8, 2] }
    ],
    "paths": [
      { "kind": "bridge", "pts": [[3, 51], [13, 51], [18, 51]], "label": "斯托姆黑尔一侧石桥", "smooth": false, "route": {"from": "斯托姆黑尔大桥区的雪地岔口", "to": "大桥西段", "steps": ["由镇北坡换进大桥区，从南口上短阶到雪地岔口，再右转上梅城石桥。", "通关后到石桥断口，沿木板过桥。"], "sources": [{"label": "幻幻0v0 · 桥区向东经前庭，从城门换入梅城（68:43–68:58）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4123"}, {"label": "庸人自扰的阿扰 · 从城镇过桥至昆藏站位（14:10–15:25）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=109&t=850"}, {"label": "幻幻0v0 · 通关后经断桥木板往返（67:13–67:25、68:46–68:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4033"}]} },
      { "kind": "main", "pts": [[42, 51], [42, 42], [50, 42], [58, 42], [58, 35], [67, 35], [73, 35]], "label": "经入厅通道沿蓝毯向东", "smooth": false, "route": {"from": "梅城大桥东端", "to": "大厅东侧斜阶口", "steps": ["从桥东前庭的城门换景，到梅城大厅的西侧入口。", "经过地牢楼梯口，沿蓝毯向右到斜阶。"], "sources": [{"label": "幻幻0v0 · 桥区向东经前庭，从城门换入梅城（68:43–68:58）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4123"}, {"label": "幻幻0v0 · 通关后经断桥木板往返（67:13–67:25、68:46–68:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4033"}, {"label": "庸人自扰的阿扰 · 地牢折返上台阶进大厅（24:04–24:18）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=110&t=1444"}, {"label": "庸人自扰的阿扰 · 从大厅沿蓝毯上右阶取16000叶（24:27–24:42）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=110&t=1467"}]} },
      { "kind": "minor", "pts": [[42, 42], [31, 42], [31, 28]], "label": "入口大厅西北侧房间", "smooth": false, "route": {"from": "大厅入口平台", "to": "大厅西北房间", "steps": ["从大厅西门进厅，往北墙的西侧小间找。", "先向大厅东侧的梅家士兵打听，获知混乱之瓶在西北房间内。"], "sources": [{"label": "幻幻0v0 · 从入口沿大厅北墙进出数间房（69:27–69:35）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4167"}, {"label": "ArrPeeGeeZ · 梅城白天士兵情报及西北房间", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_82.html"}]} },
      { "kind": "stairs", "pts": [[50, 42], [50, 34], [47, 34], [47, 26]], "label": "上大厅北墙短阶进宝箱房", "smooth": false, "route": {"from": "大厅近入口的通道", "to": "雷之精灵石（大）", "steps": ["由入厅通道转向北墙，登短阶。", "进有两盏门灯的房间，在北墙下取箱。"], "sources": [{"label": "庸人自扰的阿扰 · 大厅北侧小房间取雷石（24:18–24:27）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=110&t=1458"}]} },
      { "kind": "minor", "pts": [[58, 35], [58, 26]], "label": "北侧小间", "smooth": false },
      { "kind": "stairs", "pts": [[50, 42], [50, 53], [55, 55], [45, 60], [56, 66], [61, 66], [61, 69]], "label": "大厅正阶和地牢折返楼梯", "smooth": false, "route": {"from": "梅城入口大厅", "to": "地牢", "steps": ["在大厅近入口下正阶到底部平台。", "向左沿第一段斜阶下到折返平台，转向右沿第二段下到底，到牢门外平台。", "在平台向牢门走，右边沿同层地面可到墙边木箱。"], "sources": [{"label": "幻幻0v0 · 大厅与地牢往返（66:39–67:02）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=3999"}, {"label": "庸人自扰的阿扰 · 地牢折返上台阶进大厅（24:04–24:18）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=110&t=1444"}, {"label": "幻幻0v0 · 下折返阶到牢门外平台，入牢后再原路返回（66:45–66:57）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4005"}]} },
      { "kind": "stairs", "pts": [[73, 35], [79, 31], [83, 30]], "label": "沿蓝毯上右侧斜阶到存档平台", "smooth": false, "route": {"from": "大厅东边斜阶口", "to": "存档平台", "steps": ["沿蓝毯至右侧斜阶，登上后到达平台。", "前方靠左的栏杆去宝箱，右侧烛台附近可存档。"], "sources": [{"label": "庸人自扰的阿扰 · 从大厅沿蓝毯上右阶取16000叶（24:27–24:42）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=110&t=1467"}, {"label": "侠隐书生 · 上大厅东阶、存档并进入东塔（28:17–28:37）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1697"}]} },
      { "kind": "minor", "pts": [[83, 30], [83, 24], [73, 24], [68, 24]], "label": "由平台折向左侧栏杆取16000叶", "smooth": false, "route": {"from": "存档平台", "to": "16000叶", "steps": ["上东侧斜阶后朝雕像走。", "转向左，沿上层栏杆走到尽头开箱。"], "sources": [{"label": "庸人自扰的阿扰 · 从大厅沿蓝毯上右阶取16000叶（24:27–24:42）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=110&t=1467"}, {"label": "侠隐书生 · 雕像旁向左到上层栏杆（28:18–28:24）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1698"}]} },
      { "kind": "stairs", "pts": [[83, 30], [89, 30], [97, 23]], "label": "从存档点右侧上蓝毯楼梯进入东塔", "smooth": false, "route": {"from": "存档平台右侧", "to": "梅城东塔", "steps": ["在平台右侧烛台旁存档。", "继续向右登蓝毯楼梯，过图进入东塔。"], "sources": [{"label": "侠隐书生 · 上大厅东阶、存档并进入东塔（28:17–28:37）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1697"}]} },
      { "kind": "minor", "pts": [[18, 51], [26, 51]], "label": "通关后断口上的木板", "smooth": false, "route": {"from": "石桥西侧断口", "to": "石桥东侧断口", "steps": ["沿架在两边破损石面之间的窄木板通过。"], "sources": [{"label": "幻幻0v0 · 通关后经断桥木板往返（67:13–67:25、68:46–68:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4033"}]} },
      { "kind": "bridge", "pts": [[26, 51], [36, 51], [42, 51]], "label": "东侧石桥接城门前庭", "smooth": false, "route": {"from": "大桥东侧", "to": "梅城城门前庭", "steps": ["从木板下到东侧石桥，走过雪地前庭进城。"], "sources": [{"label": "幻幻0v0 · 通关后经断桥木板往返（67:13–67:25、68:46–68:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4033"}, {"label": "庸人自扰的阿扰 · 从城镇过桥至昆藏站位（14:10–15:25）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=109&t=850"}]} },
      { "kind": "minor", "pts": [[56, 66], [65, 65], [73, 66]], "label": "牢门外同层平台右侧木箱前", "smooth": false, "route": {"from": "地牢下层牢门外平台", "to": "右侧墙边木箱", "steps": ["从牢门外的平台往右，到墙边木箱前。", "由同一平台向左回折返斜阶。"], "sources": [{"label": "庸人自扰的阿扰 · 牢门外右侧平台绕到木箱前并折返（24:06–24:10）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=110&t=1446"}, {"label": "幻幻0v0 · 下折返阶到牢门外平台，入牢后再原路返回（66:45–66:57）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4005"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [3, 51], "to": "stormhail", "label": "往斯托姆黑尔大桥区西侧", "lp": "r", "dir": "西", "note": "从雪地岔口向南下两道矮阶，换回斯托姆黑尔镇北坡。" },
      { "kind": "boss", "at": [35, 51], "label": "昆藏＋梅家枪兵", "lp": "b" },
      { "kind": "npc", "at": [42, 48], "label": "城门口的梅家士兵", "npc": [0], "lp": "t" },
      { "kind": "npc", "at": [54, 42], "label": "佣兵与家臣", "npc": [2], "lp": "b" },
      { "kind": "npc", "at": [58, 37], "label": "梅家士兵（挑战）", "npc": [3], "lp": "b" },
      { "kind": "npc", "at": [68, 35], "label": "大厅东侧的梅家士兵", "npc": [1], "lp": "t", "note": "知道西北房间隐藏的混乱之瓶。" },
      { "kind": "npc", "at": [54, 46], "label": "雷梅／昆藏", "npc": [4, 5], "lp": "b", "note": "昆藏在入厅后左侧靠门处，持守护者之盾。雷梅在大厅正面入厅通道附近，持雷鸣之枪。" },
      { "kind": "save", "at": [89, 30], "label": "存档点", "lp": "b" },
      { "kind": "chest", "at": [68, 24], "tr": [1], "label": "16000叶", "lp": "t" },
      { "kind": "chest", "at": [47, 26], "tr": [0], "label": "雷之精灵石（大）", "lp": "t" },
      { "kind": "hidden", "at": [31, 28], "label": "混乱之瓶（隐藏）", "lp": "l", "note": "大厅东侧的梅家士兵透露道具在西北房间内。地图标到房间，房内位置为示意。" },
      { "kind": "landmark", "at": [61, 69], "label": "地牢（光醒来处）", "lp": "b", "note": "折返阶脚下的平台通到牢门。墙边木箱在牢门外平台的右侧。" },
      { "kind": "exit", "at": [97, 23], "to": "castle_mei_east_tower", "label": "往东塔", "lp": "l", "dir": "东" }
    ],
    "junctions": [
      { "label": "A", "at": [50, 42], "roads": [1, 3, 5], "note": "向北上短阶取雷石，向南下正阶去地牢，向东沿蓝毯走。", "labelAt": [51, 49] },
      { "label": "B", "at": [83, 30], "roads": [6, 7, 8], "note": "左绕栏杆取16000叶，右边存档及上东塔。", "labelAt": [79, 39] }
    ],
    "sources": [
      { "label": "手绘地图 · 梅城", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 梅城", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_4.html" },
      { "label": "庸人自扰的阿扰 · 从城镇过桥至昆藏站位（14:10–15:25）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=109&t=850" },
      { "label": "幻幻0v0 · 通关后经断桥木板往返（67:13–67:25、68:46–68:55）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4033" },
      { "label": "庸人自扰的阿扰 · 地牢折返上台阶进大厅（24:04–24:18）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=110&t=1444" },
      { "label": "幻幻0v0 · 大厅与地牢往返（66:39–67:02）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=3999" },
      { "label": "庸人自扰的阿扰 · 大厅北侧小房间取雷石（24:18–24:27）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=110&t=1458" },
      { "label": "庸人自扰的阿扰 · 从大厅沿蓝毯上右阶取16000叶（24:27–24:42）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=110&t=1467" },
      { "label": "侠隐书生 · 上大厅东阶、存档并进入东塔（28:17–28:37）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1697" },
      { "label": "幻幻0v0 · 通关后回大厅找昆藏和雷梅（63:30–66:30）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=3810" },
      { "label": "庸人自扰的阿扰 · 牢门外右侧平台绕到木箱前并折返（24:06–24:10）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=110&t=1446" },
      { "label": "幻幻0v0 · 下折返阶到牢门外平台，入牢后再原路返回（66:45–66:57）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4005" },
      { "label": "幻幻0v0 · 从入口沿大厅北墙进出数间房（69:27–69:35）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4167" },
      { "label": "ArrPeeGeeZ · 梅城白天士兵情报及西北房间", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_82.html" },
      { "label": "幻幻0v0 · 桥区向东经前庭，从城门换入梅城（68:43–68:58）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=4123" }
    ]
  },

  "castle_mei_east_tower": {
    "theme": "tower",
    "size": [100, 80],
    "note": "入口一层向东走过蓝毯楼梯，可到露台取熟睡草。回入口蓝阶，沿折返斜阶到正面大阶脚下。先从大阶左边的暗入口穿到右侧栏杆取雷之精灵石，再回到大阶上行，经雕像台左右任一侧上顶廊。左侧房间有治愈葡萄，顶廊东端接长桥。进第二塔可先下短阶和直梯，向东过小桥取恶梦之枪。回到桥头上蓝阶，左折斜阶到上层。上层向西过露天桥取雷电避邪符，向东存档后沿塔外阶登处刑台。",
    "zones": [
      { "kind": "room", "rect": [6, 21, 44, 54], "label": "第一塔", "labelAt": [11, 33] },
      { "kind": "room", "rect": [58, 8, 24, 32], "label": "第二塔", "labelAt": [64, 36] },
      { "kind": "room", "rect": [24, 5, 13, 11], "label": "孤立小塔", "labelAt": [39, 5] },
      { "kind": "room", "rect": [86, 3, 13, 12], "label": "处刑塔", "labelAt": [92, 3] },
      { "kind": "pit", "rect": [49, 24, 8, 8] },
      { "kind": "room", "rect": [89, 39, 11, 9] },
      { "kind": "deck", "rect": [49, 66, 10, 10], "label": "城墙露台", "labelAt": [56, 66] }
    ],
    "paths": [
      { "kind": "main", "pts": [[9, 70], [24, 70], [34, 70]], "label": "入口底层通道", "smooth": false, "route": {"from": "梅城入口", "to": "一层楼梯口", "steps": ["入口上小段斜阶，沿一层大厅向右到蓝毯楼梯前。"], "sources": [{"label": "侠隐书生 · 东塔入口沿底层到露台取熟睡草（28:37–28:50）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1717"}]} },
      { "kind": "stairs", "pts": [[34, 70], [34, 64], [43, 60]], "label": "登第一段蓝阶并向右折", "smooth": false, "route": {"from": "一层楼梯口", "to": "折返斜阶", "steps": ["登蓝色地毯楼梯，在小平台右折。"], "sources": [{"label": "侠隐书生 · 登入口蓝阶和折返斜阶（30:49–30:54）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1849"}]} },
      { "kind": "minor", "pts": [[34, 70], [49, 70], [54, 70], [54, 73]], "label": "沿一层继续向东到露台", "smooth": false, "route": {"from": "一层楼梯口", "to": "熟睡草宝箱", "steps": ["沿一层向东经过蓝毯楼梯脚下，穿过右边开口。", "到露台后转向外侧栏杆前的宝箱。"], "sources": [{"label": "侠隐书生 · 东塔入口沿底层到露台取熟睡草（28:37–28:50）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1717"}]} },
      { "kind": "stairs", "pts": [[43, 60], [43, 56], [32, 52]], "label": "折返斜阶上到大阶脚下", "smooth": false, "route": {"from": "第一段蓝阶顶部", "to": "二楼大阶平台", "steps": ["从右侧折回向左，沿斜阶上到正面大阶的脚下。"], "sources": [{"label": "侠隐书生 · 登入口蓝阶和折返斜阶（30:49–30:54）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1849"}]} },
      { "kind": "main", "pts": [[32, 52], [24, 52], [20, 52]], "label": "二楼大阶脚下向左的栏杆平台", "smooth": false, "route": {"from": "正面大阶脚下", "to": "大阶左边的暗入口", "steps": ["在二楼大阶脚下左转，到左墙的暗入口。"], "sources": [{"label": "侠隐书生 · 由大阶左侧进入暗道到右侧取雷石（30:54–31:05）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1854"}]} },
      { "kind": "hidden", "pts": [[20, 52], [20, 49], [22, 46], [39, 46], [47, 46]], "label": "从左边暗入口穿到大阶右侧栏杆", "smooth": false, "route": {"from": "正面大阶左边的暗入口", "to": "雷之精灵石（特大）", "steps": ["从左墙暗入口下到被挡住的小阶。", "循通道穿过大阶下方，再向右沿栏杆到箱子。", "开箱后原路回大阶脚下。"], "sources": [{"label": "侠隐书生 · 由大阶左侧进入暗道到右侧取雷石（30:54–31:05）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1854"}]} },
      { "kind": "stairs", "pts": [[32, 52], [32, 40], [25, 40], [16, 36], [16, 28]], "label": "登蓝毯大阶并经左侧楼梯上顶廊", "smooth": false, "route": {"from": "二楼大阶脚下", "to": "第一塔顶廊西端", "steps": ["上正面蓝毯大阶，到雕像台后转左。", "继续上左侧楼梯，到顶层走廊。"], "sources": [{"label": "庸人自扰的阿扰 · 由左楼梯到顶层左侧房间（3:58–4:05）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=111&t=238"}]} },
      { "kind": "minor", "pts": [[23, 28], [23, 22]], "label": "顶层走廊左侧小房间", "smooth": false, "route": {"from": "第一塔顶廊西段", "to": "治愈葡萄（大）", "steps": ["走到顶廊左侧第一间小房，从北侧门进去找宝箱。"], "sources": [{"label": "庸人自扰的阿扰 · 由左楼梯到顶层左侧房间（3:58–4:05）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=111&t=238"}, {"label": "侠隐书生 · 探索顶廊左侧小房（31:11–31:16）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1871"}]} },
      { "kind": "bridge", "pts": [[46, 28], [57, 28], [71, 28]], "label": "第一塔顶廊东端过长桥进第二塔", "smooth": false, "route": {"from": "第一塔顶廊东端", "to": "第二塔桥头", "steps": ["沿顶廊向东，通过有连续拱窗的长桥。", "进第二塔沿平台走到上下分岔处。"], "sources": [{"label": "侠隐书生 · 从第一塔顶廊过长桥到第二塔（32:52–32:59）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1972"}]} },
      { "kind": "stairs", "pts": [[71, 28], [71, 21], [69, 18], [63, 13]], "label": "第二塔登蓝阶后左折斜阶", "smooth": false, "route": {"from": "第二塔长桥东端", "to": "第二塔上层分岔", "steps": ["朝北上蓝毯正阶。", "在中间平台左转，再上斜阶至西侧露天桥口。"], "sources": [{"label": "侠隐书生 · 第二塔上蓝阶后左折到存档层（33:28–33:32）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=2008"}]} },
      { "kind": "ladder", "pts": [[71, 28], [71, 34], [71, 42]], "label": "第二塔桥头经短阶下直梯", "smooth": false, "route": {"from": "第二塔长桥东端", "to": "下层小桥西端", "steps": ["在上下分岔朝南下短石阶。", "从短石阶尽头的直梯爬到下层。"], "sources": [{"label": "侠隐书生 · 下短阶与直梯过小桥取恶梦之枪（32:58–33:06）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1978"}]} },
      { "kind": "bridge", "pts": [[71, 42], [84, 42], [96, 42]], "label": "下梯向东过小桥取恶梦之枪", "smooth": false, "route": {"from": "第二塔梯底", "to": "恶梦之枪", "steps": ["从梯底向东穿过有拱窗的小桥。", "到末端小房间开箱，回同一梯爬上去。"], "sources": [{"label": "侠隐书生 · 下短阶与直梯过小桥取恶梦之枪（32:58–33:06）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1978"}]} },
      { "kind": "bridge", "pts": [[63, 13], [39, 13], [30, 13], [30, 10]], "label": "上层向西过露天桥到孤立小塔", "smooth": false, "route": {"from": "第二塔上层西口", "to": "雷电避邪符", "steps": ["从斜阶上来的平台向西过露天石桥。", "到尽头小塔，转入塔门开箱。"], "sources": [{"label": "侠隐书生 · 从上层西口过露天桥到孤塔取雷电避邪符（34:21–34:30）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=2061"}]} },
      { "kind": "stairs", "pts": [[63, 13], [76, 13], [86, 13], [91, 11], [94, 8]], "label": "经右侧存档点沿塔外阶登处刑台", "smooth": false, "route": {"from": "第二塔上层西口", "to": "处刑塔圆形平台", "steps": ["在同一上层向东走，门右的烛台旁有存档点。", "继续向东出门，沿石塔外壁的弧形阶上处刑台。"], "sources": [{"label": "侠隐书生 · 存档后向右沿塔外阶到处刑台（34:44–34:57）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=2084"}]} },
      { "kind": "stairs", "pts": [[32, 40], [39, 40], [46, 36], [46, 28]], "label": "雕像台右侧楼梯也通顶廊东端", "smooth": false, "route": {"from": "雕像台", "to": "第一塔顶廊东端", "steps": ["在雕像台沿右侧阶登顶。", "顶端可向西查房间，向东上长桥。"], "sources": [{"label": "幻幻0v0 · 顶层走廊、右侧楼梯及长桥（41:17–41:29）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=2477"}]} },
      { "kind": "minor", "pts": [[24, 70], [24, 65]], "label": "入口厅北墙小房", "smooth": false, "route": {"from": "第一塔入口底层", "to": "入口边的房间", "steps": ["从入口底层大厅转向北墙的房门。"], "sources": [{"label": "侠隐书生 · 查看底层北墙房间（28:39–28:43）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1719"}]} },
      { "kind": "main", "pts": [[16, 28], [23, 28], [34, 28], [46, 28]], "label": "第一塔顶层蓝毯走廊", "smooth": false, "route": {"from": "顶廊西端", "to": "通第二塔的桥头", "steps": ["沿顶层蓝毯向东，经过北边的几间小房。", "走廊东端与右侧楼梯及通第二塔的长桥相接。"], "sources": [{"label": "幻幻0v0 · 顶层走廊、右侧楼梯及长桥（41:17–41:29）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=2477"}, {"label": "侠隐书生 · 从第一塔顶廊过长桥到第二塔（32:52–32:59）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1972"}]} }
    ],
    "pois": [
      { "kind": "exit", "at": [9, 70], "to": "castle_mei", "label": "往梅城", "lp": "t", "dir": "南" },
      { "kind": "stairs", "at": [34, 66], "label": "一层蓝毯楼梯", "lp": "l" },
      { "kind": "chest", "at": [54, 73], "tr": [0], "label": "熟睡草", "lp": "b" },
      { "kind": "landmark", "at": [32, 52], "label": "大阶脚下", "lp": "b" },
      { "kind": "chest", "at": [47, 46], "tr": [1], "label": "雷之精灵石（特大）", "lp": "t", "note": "从正面大阶左边的暗入口进入，宝箱在大阶右边的下层栏杆上。" },
      { "kind": "chest", "at": [23, 22], "tr": [2], "label": "治愈葡萄（大）", "lp": "t" },
      { "kind": "chest", "at": [96, 42], "tr": [3], "label": "恶梦之枪", "lp": "l" },
      { "kind": "chest", "at": [30, 10], "tr": [4], "label": "雷电避邪符", "lp": "b", "note": "孤立小塔内。" },
      { "kind": "save", "at": [76, 13], "label": "存档点", "lp": "t" },
      { "kind": "boss", "at": [94, 8], "label": "雷梅（处刑塔）", "lp": "b" }
    ],
    "junctions": [
      { "label": "A", "at": [34, 70], "roads": [0, 1, 2], "note": "上蓝毯楼梯进塔，走底层右边可取熟睡草。", "labelAt": [41, 74] },
      { "label": "B", "at": [71, 28], "roads": [8, 9, 10], "note": "北上蓝阶去上层，南下梯过小桥取恶梦之枪。", "labelAt": [77, 25] },
      { "label": "C", "at": [63, 13], "roads": [9, 12, 13], "note": "向西过露天桥到孤塔，向东经过存档点上处刑塔。", "labelAt": [60, 8] },
      { "label": "D", "at": [46, 28], "roads": [8, 14, 16], "note": "顶廊可直行过长桥，右侧楼梯接雕像台。", "labelAt": [46, 20] }
    ],
    "sources": [
      { "label": "手绘地图 · 梅城东塔", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 梅城东塔", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_4.html" },
      { "label": "侠隐书生 · 东塔入口沿底层到露台取熟睡草（28:37–28:50）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1717" },
      { "label": "侠隐书生 · 登入口蓝阶和折返斜阶（30:49–30:54）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1849" },
      { "label": "侠隐书生 · 由大阶左侧进入暗道到右侧取雷石（30:54–31:05）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1854" },
      { "label": "庸人自扰的阿扰 · 由左楼梯到顶层左侧房间（3:58–4:05）", "url": "https://www.bilibili.com/video/BV1cb411R7f6/?p=111&t=238" },
      { "label": "幻幻0v0 · 顶层走廊、右侧楼梯及长桥（41:17–41:29）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=88&t=2477" },
      { "label": "侠隐书生 · 从第一塔顶廊过长桥到第二塔（32:52–32:59）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1972" },
      { "label": "侠隐书生 · 下短阶与直梯过小桥取恶梦之枪（32:58–33:06）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=1978" },
      { "label": "侠隐书生 · 第二塔上蓝阶后左折到存档层（33:28–33:32）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=2008" },
      { "label": "侠隐书生 · 从上层西口过露天桥到孤塔取雷电避邪符（34:21–34:30）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=2061" },
      { "label": "侠隐书生 · 存档后向右沿塔外阶到处刑台（34:44–34:57）", "url": "https://www.bilibili.com/video/BV1CN41127GB/?p=1&t=2084" }
    ],
    "crossings": [
      { "at": [32, 46], "labelAt": [35, 44], "over": 6, "under": 5, "note": "暗道从蓝毯大楼梯下穿过。" }
    ]
  },

  "sacred_peak_altahe": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从南口进山，剧情后沿篝火和火把山道绕行。沿途有强化果酱和冰之避邪符。爬第一段梯子后走到中层西端，从外侧梯子下到小岩台拿冰之精灵石，再由同一梯爬回。沿中层向东回到亮灯的上行梯，接着爬两段。上层转东走到吊桥前，先沿左手岩脊后面的隐道拿绝对零度之弓。过桥后沿右侧山路走到火把旁的存档点，再循雪坡折上峰顶。",
    "zones": [
      { "kind": "cliff", "poly": [[0, 0], [9, 0], [6, 21], [0, 33]] },
      { "kind": "pit", "rect": [43, 4, 29, 11] },
      { "kind": "snow", "rect": [23, 47, 37, 10] },
      { "kind": "rock", "rect": [25, 18, 65, 12] },
      { "kind": "rock", "poly": [[17, 8], [28, 7], [35, 9], [33, 13], [19, 13]], "label": "遮住隐道的岩脊" }
    ],
    "paths": [
      { "kind": "main", "pts": [[24, 67], [24, 62], [34, 62], [58, 62], [72, 57], [61, 54], [61, 48], [50, 45], [50, 39]], "label": "篝火山路绕坡上行" },
      { "kind": "minor", "pts": [[34, 62], [39, 56]], "label": "入口附近右岔" },
      { "kind": "minor", "pts": [[50, 39], [60, 36], [68, 36]], "label": "山路右侧" },
      { "kind": "main", "pts": [[50, 39], [25, 39]], "label": "西行到梯子处" },
      { "kind": "ladder", "pts": [[25, 39], [25, 32]], "label": "从山道爬首梯到中层岩台", "route": { "from": "亮灯的山道下层", "to": "中层岩台东端", "steps": ["沿雪道向西，到火把旁爬梯。", "上来后沿中层岩台向西，走到中间的上行梯；再往西是去宝箱的下行梯。"], "sources": [{ "label": "锁屏怪Channel · 首梯与岩台（15:38–15:42）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=49&t=938" }] } },
      { "kind": "ladder", "pts": [[8, 32], [8, 40]], "label": "中层西端下梯取冰之精灵石", "route": { "from": "中层岩台西端", "to": "放冰之精灵石的小岩台", "steps": ["到外侧边缘下梯，打开梯脚小岩台的宝箱。", "拿完爬同一梯回中层，再向东找亮灯的上行梯。"], "sources": [{ "label": "锁屏怪Channel · 西边下梯取箱并折返（15:41–15:47）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=49&t=941" }] } },
      { "kind": "ladder", "pts": [[17, 32], [17, 27]], "label": "从中层亮灯处继续爬梯", "route": { "from": "中层岩台", "to": "通往第二梯的窄岩架", "steps": ["找中层岩台亮灯的梯子向上爬。", "上窄岩架后接下一段梯子，爬完向东走上层山道。"], "sources": [{ "label": "锁屏怪Channel · 两段上行梯和上层转向（15:47–15:51）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=49&t=947" }] } },
      { "kind": "main", "pts": [[12, 16], [38, 16], [38, 9]], "label": "梯子上端折向东" },
      { "kind": "hidden", "pts": [[38, 9], [38, 5], [12, 5], [12, 11]], "label": "吊桥前绕进左侧岩脊后的隐道", "route": { "to": "绝对零度之弓宝箱", "steps": ["爬到梯顶后沿上层山道往东。到吊桥西端的火把前，把桥留在右手边。", "偏左绕到岩脊后，经过会遮住队伍的一小段，沿路到尽头的宝箱。"], "sources": [{ "label": "锁屏怪Channel · 吊桥前走隐道取弓（16:37–16:44）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=49&t=997" }, { "label": "ArrPeeGeeZ · 吊桥前的隐藏宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_8.html" }], "from": "吊桥西端" } },
      { "kind": "bridge", "pts": [[38, 9], [76, 9]], "label": "走吊桥横跨山沟" },
      { "kind": "main", "pts": [[76, 9], [83, 10], [86, 10], [93, 8], [95, 6], [91, 4], [91, 2]], "label": "桥后沿右侧山路存档，再折上峰顶", "route": { "from": "吊桥东端", "to": "格拉切斯所在峰顶", "steps": ["过吊桥后沿右侧岩台走向下一处火把，在旁边的存档点存档。", "沿山坡继续上行，转过弯登上峰顶平台。"], "sources": [{ "label": "锁屏怪Channel · 吊桥东端到存档点（18:16–18:23）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=49&t=1096" }, { "label": "锁屏怪Channel · 雪坡至峰顶（19:28–19:33）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=49&t=1168" }] } },
      { "kind": "minor", "pts": [[25, 32], [17, 32], [8, 32]], "label": "梯子之间的中层平台" },
      { "kind": "minor", "pts": [[17, 27], [12, 27], [12, 22]], "label": "中层岩架折向西" },
      { "kind": "ladder", "pts": [[12, 22], [12, 16]], "label": "第二段上行梯子" }
    ],
    "pois": [
      { "kind": "exit", "at": [24, 67], "to": "stormhail", "label": "往斯托姆黑尔", "lp": "l", "dir": "南" },
      { "kind": "gate", "at": [24, 65], "label": "看守的圣堂骑士", "lp": "t", "note": "白天用奥修特「挑衅」打倒后才能进山。" },
      { "kind": "npc", "at": [25, 62], "label": "海格", "lp": "l", "note": "与他交谈后绕远路上山。" },
      { "kind": "chest", "at": [39, 56], "tr": [0], "label": "强化果酱", "lp": "l" },
      { "kind": "chest", "at": [68, 36], "tr": [1], "label": "冰之避邪符", "lp": "r" },
      { "kind": "stairs", "at": [25, 39], "label": "梯子处", "lp": "r" },
      { "kind": "chest", "at": [8, 40], "tr": [2], "label": "冰之精灵石（特大）", "lp": "b" },
      { "kind": "chest", "at": [12, 11], "tr": [3], "label": "绝对零度之弓", "lp": "r" },
      { "kind": "save", "at": [84, 10], "label": "桥后火把旁存档点", "lp": "b" },
      { "kind": "boss", "at": [91, 2], "label": "格拉切斯", "lp": "l" },
      { "kind": "save", "at": [24, 62], "label": "入口存档点", "lp": "l" }
    ],
    "junctions": [
      { "label": "A", "at": [17, 32], "roads": [6, 11], "note": "往西到外侧下梯取冰之精灵石，从亮灯处爬梯可继续登山。", "labelAt": [21, 28] },
      { "label": "B", "at": [38, 9], "roads": [7, 8, 9], "note": "沿左手岩脊后面的隐道取弓，向东过桥后往右侧火把旁存档。", "labelAt": [43, 4] }
    ],
    "sources": [
      { "label": "手绘地图 · 灵峰阿尔塔赫", "url": "https://www.bilibili.com/opus/788598902476505095" },
      { "label": "ArrPeeGeeZ · 灵峰阿尔塔赫", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_8.html" },
      { "label": "锁屏怪Channel · 岩台梯子、隐道及吊桥（15:38–18:23）", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=49&t=938" }
    ]
  }
});
