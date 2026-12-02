OT2.addDetail("crestlands", {
  "flamechurch": {
    "theme": "town",
    "size": [100, 70],
    "note": "由南口沿主街到岔路，向北上坡到礼拜堂。往巡礼路应从礼拜堂东边绕过去。西北民居里有 400 叶。旅馆旁的木梯通二楼，先使守门士兵失去意识，再进屋取葡萄和卫兵护盾。向村民打听后，可在旅店外、教堂内及村中央民居拾取隐藏道具。",
    "zones": [
      {"kind": "building", "rect": [33, 15, 22, 12], "label": "礼拜堂"},
      {"kind": "building", "rect": [28, 47, 13, 8]},
      {"kind": "house", "rect": [6, 29, 13, 10]},
      {"kind": "building", "rect": [75, 27, 13, 10], "label": "旅馆"},
      {"kind": "house", "rect": [61, 44, 21, 11], "label": "士兵公寓"},
      {"kind": "building", "rect": [45, 51, 10, 7]},
      {"kind": "building", "rect": [79, 51, 13, 8]},
      {"kind": "plaza", "circle": [53, 42, 6], "label": "广场"}
    ],
    "paths": [
      {"kind": "main", "pts": [[55, 67], [28, 67], [28, 61], [28, 51]], "label": "南口至岔路"},
      {"kind": "stairs", "pts": [[28, 51], [34, 43], [41, 33], [41, 29]], "label": "上坡到礼拜堂"},
      {"kind": "minor", "pts": [[41, 33], [54, 33], [54, 19], [54, 6]], "label": "礼拜堂东侧→巡礼路"},
      {"kind": "minor", "pts": [[41, 33], [37, 33], [37, 29], [37, 27]], "label": "礼拜堂西侧"},
      {"kind": "minor", "pts": [[28, 51], [42, 56], [46, 56], [54, 56], [62, 56]], "label": "道具店一侧"},
      {"kind": "minor", "pts": [[28, 51], [13, 51], [13, 36], [13, 33]], "label": "西侧小屋旁"},
      {"kind": "ladder", "pts": [[62, 56], [62, 48]], "label": "旅馆旁梯子", "route": {"from": "旅馆旁", "to": "士兵公寓门口", "steps": ["沿主街找到旅馆，绕到楼旁的梯子。", "爬上梯子可见守门士兵，使他让开后可进公寓取两只宝箱。"], "sources": [{"label": "ArrPeeGeeZ · 弗拉姆教堂", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_14.html"}]}},
      {"kind": "minor", "pts": [[62, 48], [62, 45], [67, 45], [79, 45], [79, 53], [71, 53]], "label": "士兵公寓内"},
      {"kind": "minor", "pts": [[41, 29], [44, 24], [44, 21]], "label": "礼拜堂内"},
      {"kind": "minor", "pts": [[13, 36], [19, 34]], "label": "西侧小屋旁藏物"},
      {"kind": "minor", "pts": [[34, 43], [27, 43], [27, 39]], "label": "往酒馆"},
      {"kind": "minor", "pts": [[54, 33], [54, 41], [58, 41], [72, 41], [80, 41], [80, 36], [80, 32]], "label": "往旅馆一侧"},
      {"kind": "minor", "pts": [[27, 43], [23, 39]], "label": "酒馆外"},
      {"kind": "minor", "pts": [[46, 56], [46, 52]], "label": "武器店"},
      {"kind": "minor", "pts": [[80, 41], [87, 43], [87, 51]], "label": "防具与饰品"},
      {"kind": "minor", "pts": [[80, 36], [72, 36], [72, 33]], "label": "旅馆旁巷道"},
      {"kind": "minor", "pts": [[58, 41], [58, 47], [58, 56]], "label": "绕到旅馆旁梯子下方"}
    ],
    "pois": [
      {"kind": "exit", "at": [55, 67], "to": "eastern_flamechurch_pass", "label": "南口", "lp": "t", "dir": "南"},
      {"kind": "exit", "at": [54, 6], "to": "flamechurch_pilgrims_way", "label": "往巡礼路", "lp": "r", "dir": "北"},
      {"kind": "npc", "at": [28, 61], "label": "老人（强力佣兵）", "npc": [0], "lp": "b"},
      {"kind": "inn", "at": [80, 32], "label": "旅馆", "lp": "t"},
      {"kind": "npc", "at": [62, 48], "label": "守门士兵（梯顶）", "npc": [1], "lp": "r"},
      {"kind": "chest", "at": [62, 45], "tr": [2], "lp": "t", "note": "士兵公寓内左侧宝箱，需先击倒梯子上的士兵。"},
      {"kind": "chest", "at": [71, 53], "tr": [1], "lp": "b", "note": "士兵公寓内右侧宝箱。"},
      {"kind": "save", "at": [54, 41], "label": "存档点", "lp": "b"},
      {"kind": "npc", "at": [41, 29], "label": "神官（门前）", "npc": [2], "lp": "l"},
      {"kind": "npc", "at": [54, 33], "label": "神官（右侧）", "npc": [3], "lp": "r"},
      {"kind": "npc", "at": [44, 21], "label": "弹琴的神官", "npc": [5], "lp": "r"},
      {"kind": "npc", "at": [37, 29], "label": "长老", "npc": [4], "lp": "l"},
      {"kind": "hidden", "at": [37, 27], "tr": [4], "lp": "l"},
      {"kind": "item", "at": [46, 56], "label": "道具店", "lp": "r"},
      {"kind": "chest", "at": [13, 33], "tr": [0], "lp": "l"},
      {"kind": "hidden", "at": [19, 34], "tr": [3], "lp": "r"},
      {"kind": "tavern", "at": [27, 39], "label": "酒馆", "npc": [6, 7], "lp": "t"},
      {"kind": "hidden", "at": [23, 39], "tr": [5], "lp": "b", "note": "酒馆外，需先向夜晚的饮料商探听。"},
      {"kind": "weapon", "at": [46, 52], "label": "商店（武器）", "lp": "b"},
      {"kind": "armor", "at": [87, 51], "label": "防具/饰品店", "lp": "b"},
      {"kind": "hidden", "at": [88, 35], "tr": [6], "lp": "r", "note": "情报来自女药师，闪光点在旅馆右侧。"},
      {"kind": "hidden", "at": [47, 23], "tr": [7], "lp": "t", "note": "情报来自戴帽神官，闪光点在礼拜堂内。"},
      {"kind": "hidden", "at": [34, 49], "tr": [8], "lp": "l", "note": "情报来自少年，闪光点在中央民居内。"}
    ],
    "junctions": [
      {"label": "A", "at": [41, 33], "roads": [1, 2, 3], "note": "登坡到礼拜堂门前。进门找弹琴神官；前往大圣堂则从门前绕到东侧，接北口巡礼路。", "labelAt": [45, 37]}
    ],
    "sources": [
      {"label": "水子哥 · 23:45–24:10 礼拜堂阶梯、村内主街与旅馆方向", "url": "https://www.bilibili.com/video/BV1fe411H7EB/?t=1425"},
      {"label": "Shy夏夏 · 村中宝箱、楼梯和隐藏道具", "url": "https://www.gamersky.com/handbook/202302/1570550_10.shtml"},
      {"label": "哔哩哔哩 · 弗拉姆教堂村路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "ArrPeeGeeZ · 弗拉姆教堂、巡礼路与旅馆梯顶公寓", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_14.html"}
    ]
  },
  "flamechurch_pilgrims_way": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从村北进入山路，过存档点后沿坡折向西。西侧红叶树旁的观景台有醒神李子。继续沿坡上到洞口前，向右下短阶取治愈葡萄。入洞上石阶，左岔出洞取物防强化坚果，右岔下到泉边，从木码头乘小舟到瀑布旁的东北岸，上岸取精神戒指。回洞里岔口，沿主路上石阶，出洞再登室外宽阶前往大圣堂前。",
    "zones": [
      {"kind": "room", "rect": [33, 15, 58, 26], "label": "山洞"},
      {"kind": "water", "poly": [[72, 32], [72, 28], [75, 26], [74, 22], [77, 18], [81, 16], [85, 16], [84, 19], [84, 24], [85, 28], [82, 33], [80, 36], [73, 36]], "label": "地下泉"},
      {"kind": "cliff", "poly": [[0, 41], [10, 41], [12, 63], [7, 70], [0, 70]]},
      {"kind": "cliff", "poly": [[68, 53], [83, 49], [100, 52], [100, 70], [64, 70]]}
    ],
    "paths": [
      {"kind": "main", "pts": [[45, 67], [45, 58], [45, 51], [22, 46], [44, 39]], "smooth": false, "label": "入口经存档点，沿山坡折往洞口", "route": {"from": "弗拉姆教堂村北口", "to": "洞口前的栏杆平台", "steps": ["从村北换景上到巡礼路，走过入口存档点。", "沿临崖山路向左上坡，经红叶树和观景台岔口，再向右走到洞口前。"], "sources": [{"label": "123注销 · P6 18:04–18:21（南口、存档点、醒神李子）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1084"}, {"label": "123注销 · P6 20:47–20:52（洞口右手下阶取治愈葡萄）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1247"}]}},
      {"kind": "minor", "pts": [[22, 46], [22, 39]], "label": "西侧观景台", "route": {"from": "西侧红叶树旁的折坡", "to": "醒神李子宝箱", "steps": ["从折坡走上红叶树旁的小平台，往护栏边的箱子走。"], "sources": [{"label": "123注销 · P6 18:04–18:21（南口、存档点、醒神李子）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1084"}]}},
      {"kind": "stairs", "pts": [[44, 39], [51, 43], [58, 43], [63, 48]], "smooth": false, "label": "洞口右手下短阶到治愈葡萄", "route": {"from": "洞口前的栏杆平台", "to": "治愈葡萄宝箱", "steps": ["洞口前向右下短石阶，沿外侧岩壁走到较低的临崖小台开箱。"], "sources": [{"label": "123注销 · P6 20:47–20:52（洞口右手下阶取治愈葡萄）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1247"}]}},
      {"kind": "main", "pts": [[44, 39], [44, 34], [44, 28], [44, 16], [44, 11], [55, 11], [55, 6], [66, 6]], "label": "洞窟主路上阶，经龛旁通大圣堂前", "route": {"from": "洞口前的栏杆平台", "to": "大圣堂前", "steps": ["进洞上第一段石阶，来到有火把和石龛的平台。", "留在主路上，沿龛旁的下一段石阶上到投光的洞口。出洞后再走室外宽石阶，触发换景。"], "sources": [{"label": "123注销 · P6 20:53–21:06（洞内左侧出洞取物防强化坚果）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1253"}, {"label": "123注销 · P6 22:48–23:02（两段石阶及出洞换景）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1368"}]}},
      {"kind": "minor", "pts": [[44, 28], [19, 22], [19, 16]], "label": "洞窟左岔出洞到临崖小平台", "route": {"from": "洞内第一段石阶上方", "to": "物防强化坚果宝箱", "steps": ["在石龛旁向左走进透光的岔口，出洞后沿崖脚向前，在红叶树旁开箱。"], "sources": [{"label": "123注销 · P6 20:53–21:06（洞内左侧出洞取物防强化坚果）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1253"}]}},
      {"kind": "stairs", "pts": [[44, 28], [54, 28], [54, 37], [62, 37], [62, 32], [72, 32]], "label": "洞里右岔下阶到地下泉木码头", "smooth": false, "route": {"from": "洞内第一段石阶上方", "to": "地下泉木码头", "steps": ["在石龛旁向右下石阶，循水声往瀑布走，到灯火照亮的下水码头。"], "sources": [{"label": "123注销 · P6 21:47–22:03（东侧下阶、乘舟与精神戒指）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1307"}]}},
      {"kind": "boat", "pts": [[72, 32], [78, 32], [78, 23], [84, 19]], "label": "乘小舟沿泉水去瀑布旁的东北码头", "route": {"from": "洞窟下水码头", "to": "瀑布旁的东北码头", "steps": ["从木码头乘独木舟，经瀑布前的水面向东北划，靠到瀑布右边的另一座码头。"], "mode": "乘独木舟", "sources": [{"label": "123注销 · P6 21:47–22:03（东侧下阶、乘舟与精神戒指）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1307"}]}},
      {"kind": "minor", "pts": [[84, 19], [89, 19], [89, 13]], "label": "东北码头上岸，短阶旁取精神戒指", "route": {"from": "瀑布旁的东北码头", "to": "精神戒指宝箱", "steps": ["停船上岸，从木码头转入旁边的窄台，在短阶旁开箱，再乘船回洞窟主路。"], "sources": [{"label": "123注销 · P6 21:47–22:03（东侧下阶、乘舟与精神戒指）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1307"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [45, 67], "to": "flamechurch", "label": "往弗拉姆教堂", "lp": "r", "dir": "南"},
      {"kind": "exit", "at": [66, 6], "to": "flamechurch_cathedral_entrance", "label": "往大圣堂前", "lp": "l", "dir": "东北"},
      {"kind": "save", "at": [45, 58], "label": "起点存档点", "lp": "r"},
      {"kind": "chest", "at": [22, 39], "tr": [0], "lp": "l"},
      {"kind": "landmark", "at": [44, 39], "label": "克里克入队", "lp": "l"},
      {"kind": "chest", "at": [63, 48], "tr": [1], "lp": "r"},
      {"kind": "landmark", "at": [44, 34], "label": "洞窟入口", "lp": "r"},
      {"kind": "chest", "at": [19, 16], "tr": [2], "lp": "b"},
      {"kind": "ship", "at": [72, 32], "label": "小舟", "lp": "b"},
      {"kind": "chest", "at": [89, 13], "tr": [3], "lp": "t"},
      {"kind": "ship", "at": [84, 19], "label": "东北上岸点", "lp": "l"}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 弗拉姆教堂巡礼路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "ArrPeeGeeZ · 泰米诺斯第一章", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_22.html"},
      {"label": "123注销 · P6 18:04–18:21（南口、存档点、醒神李子）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1084"},
      {"label": "123注销 · P6 20:47–20:52（洞口右手下阶取治愈葡萄）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1247"},
      {"label": "123注销 · P6 20:53–21:06（洞内左侧出洞取物防强化坚果）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1253"},
      {"label": "123注销 · P6 21:47–22:03（东侧下阶、乘舟与精神戒指）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1307"},
      {"label": "123注销 · P6 22:48–23:02（两段石阶及出洞换景）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1368"}
    ],
    "junctions": [
      {"label": "A", "at": [22, 46], "roads": [0, 1], "note": "上观景台取醒神李子，沿山坡向东去洞口。", "labelAt": [16, 49]},
      {"label": "B", "at": [44, 28], "roads": [3, 4, 5], "note": "左岔取坚果，右岔下到码头，主路继续上阶。", "labelAt": [38, 24]}
    ]
  },
  "flamechurch_cathedral_entrance": {
    "theme": "town",
    "size": [100, 70],
    "note": "从巡礼路由西南进入，参道先向东再转北，经过圣火广场直通正门。广场西侧街道分岔到两栋房屋与资料馆，瓦多斯站在右边房屋前。墓地在东侧。去地下则沿参道东北支路到小屋下梯。",
    "zones": [
      {"kind": "building", "rect": [48, 3, 19, 10], "label": "大圣堂"},
      {"kind": "house", "rect": [86, 3, 12, 11], "label": "地下入口小屋"},
      {"kind": "house", "rect": [15, 33, 10, 7]},
      {"kind": "house", "rect": [31, 33, 11, 7]},
      {"kind": "building", "rect": [7, 21, 15, 7], "label": "资料馆"},
      {"kind": "plaza", "circle": [55, 43, 6]},
      {"kind": "grass", "rect": [72, 37, 21, 11], "label": "墓地"}
    ],
    "paths": [
      {"kind": "main", "pts": [[3, 66], [25, 66], [55, 66], [55, 47], [55, 43], [55, 35]], "label": "参道"},
      {"kind": "stairs", "pts": [[55, 35], [55, 30], [55, 20], [55, 15]], "label": "大圣堂前阶梯"},
      {"kind": "main", "pts": [[55, 15], [55, 9]]},
      {"kind": "minor", "pts": [[55, 35], [39, 35], [24, 35], [12, 35], [12, 43], [20, 43], [35, 43], [43, 43]], "label": "往西侧房屋"},
      {"kind": "minor", "pts": [[35, 43], [35, 39]]},
      {"kind": "minor", "pts": [[20, 43], [20, 39]]},
      {"kind": "minor", "pts": [[12, 35], [12, 28]], "label": "圣火向西往资料馆"},
      {"kind": "minor", "pts": [[55, 35], [66, 35], [66, 30], [86, 30], [86, 42], [75, 42], [69, 42]], "label": "圣火东侧墓地"},
      {"kind": "minor", "pts": [[66, 30], [66, 21], [91, 21], [91, 15], [91, 8]], "label": "往东北小屋（地下入口）", "route": {"from": "圣火广场", "to": "大圣堂地下入口", "steps": ["由圣火旁台阶上到前庭，在面对正门时向右，绕到东侧铺石平台。", "沿外侧短阶去东北的小屋，进门后由中央方形梯口下到地下。"], "sources": [{"label": "123注销 · P6 30:56–31:22（圣火广场转向东北小屋、下梯换景）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1856"}, {"label": "123注销 · P87 2:15–2:27（奥尔特支线由东北小屋下梯）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=87&t=135"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [3, 66], "to": "flamechurch_pilgrims_way", "label": "往巡礼路", "lp": "r", "dir": "西南"},
      {"kind": "exit", "at": [55, 9], "to": "flamechurch_cathedral", "label": "大圣堂正门", "lp": "l", "dir": "北"},
      {"kind": "exit", "at": [91, 8], "to": "cathedral_cellars", "label": "地下入口小屋", "lp": "b", "dir": "东北"},
      {"kind": "npc", "at": [55, 15], "label": "圣堂骑士（昼/夜）", "npc": [3, 4], "lp": "l"},
      {"kind": "npc", "at": [55, 20], "label": "奥尔特（通关后）", "npc": [6], "lp": "l"},
      {"kind": "landmark", "at": [55, 43], "label": "圣火", "lp": "t"},
      {"kind": "hidden", "at": [43, 43], "tr": [1], "lp": "l"},
      {"kind": "shop", "at": [59, 45], "label": "杂货商", "lp": "r"},
      {"kind": "npc", "at": [75, 42], "label": "可疑青年（夜）", "npc": [5], "lp": "b"},
      {"kind": "chest", "at": [35, 39], "tr": [0], "lp": "r", "note": "西侧右边那栋房屋内，瓦多斯身后。"},
      {"kind": "npc", "at": [35, 43], "label": "建筑师瓦多斯", "npc": [0], "lp": "b"},
      {"kind": "npc", "at": [20, 43], "label": "学者", "npc": [1], "lp": "b"},
      {"kind": "hidden", "at": [20, 39], "tr": [3], "lp": "l"},
      {"kind": "npc", "at": [12, 28], "label": "历史学家（资料馆）", "npc": [2], "lp": "b"},
      {"kind": "hidden", "at": [86, 42], "tr": [2], "lp": "l", "note": "东侧墓碑上。"},
      {"kind": "npc", "at": [55, 47], "label": "圣火旁的神官（白天）", "lp": "r", "note": "持有「朝圣者的安全」所需第 3 支圣火蜡烛。"},
      {"kind": "npc", "at": [91, 15], "label": "可疑男子（地下入口）", "lp": "b", "note": "「奥尔特的新篇章」中需让他昏倒后进入大圣堂地下。"}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 弗拉姆教堂大圣堂前路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "ArrPeeGeeZ · 泰米诺斯第一章", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_22.html"},
      {"label": "123注销 · P6 30:56–31:22（圣火广场转向东北小屋、下梯换景）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1856"}
    ]
  },
  "flamechurch_cathedral": {
    "theme": "castle",
    "size": [100, 70],
    "note": "由南侧正门上宽阶到入口厅。中殿沿紫毯通向北端祭坛；入口厅西侧有存档点，走廊尽头小房的围栏梯口连着大圣堂地下，东邻房间有还魂橄榄。由入口厅沿东廊到教皇卧室。交汇篇开启书架暗门后，走折返石阶上高廊，向西过横梁。先从西侧短阶下到低一层的廊台取天使的戒指，再原路回高处，爬另一侧直梯到顶部露台进门。",
    "zones": [
      {"kind": "room", "rect": [30, 54, 40, 14], "label": "入口大厅"},
      {"kind": "room", "rect": [38, 20, 24, 34], "label": "中殿"},
      {"kind": "room", "rect": [40, 8, 20, 12]},
      {"kind": "room", "rect": [75, 34, 22, 23]},
      {"kind": "room", "rect": [74, 35, 12, 8]},
      {"kind": "room", "rect": [77, 19, 21, 12]},
      {"kind": "room", "rect": [9, 1, 13, 10]},
      {"kind": "room", "rect": [4, 32, 14, 16]},
      {"kind": "room", "rect": [20, 36, 10, 9]},
      {"kind": "wall", "rect": [26, 3, 52, 10], "label": "中殿上方梁架", "labelAt": [57, 4]}
    ],
    "paths": [
      {"kind": "main", "pts": [[50, 68], [50, 60], [50, 51], [50, 37], [50, 27], [50, 16], [50, 11]], "label": "上入口宽阶，沿中殿紫毯至祭坛", "route": {"from": "大圣堂正门", "to": "北端祭坛", "steps": ["正门换景后进带纹章的入口厅，沿中轴上半圆宽阶。", "顺紫毯穿过拱门和中殿，到彩窗下祭坛。"], "sources": [{"label": "123注销 · P60 5:42–5:58（正门换景，沿入口大厅右廊去教皇房）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=342"}, {"label": "123注销 · P6 35:38–35:50（上入口宽阶、沿中殿地毯到祭坛）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2138"}]}},
      {"kind": "minor", "pts": [[50, 51], [69, 51], [82, 51]], "label": "入口厅东接右侧横廊"},
      {"kind": "minor", "pts": [[82, 51], [87, 51], [87, 40], [87, 30]], "label": "东侧房间外的走廊", "route": {"from": "入口厅东侧的横廊", "to": "教皇卧室外", "steps": ["从中央宽阶的右边转入横廊，穿过东边各房门。", "走到最里侧，可在蓝床和书架所在的房间内停留。"], "sources": [{"label": "123注销 · P60 5:42–5:58（正门换景，沿入口大厅右廊去教皇房）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=342"}, {"label": "123注销 · P6 35:22–35:39（东廊、教皇卧室和相邻房间）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2122"}]}},
      {"kind": "minor", "pts": [[82, 51], [82, 41], [78, 41]], "label": "从入口厅往东进第一间侧室", "route": {"from": "入口厅内的女性", "to": "黑暗治疗药草", "steps": ["白天向大圣堂入口厅内的女性打听隐藏道具。", "转入入口厅右侧的横廊，进入东边遇到的第一间房，拾取发光道具。"], "sources": [{"label": "NightlyGamingBinge · 情报来源和东侧第一间房", "url": "https://nightlygamingbinge.com/octopath-traveler-ii-crestlands-path-actions-for-info/"}, {"label": "3DM · 大圣堂隐藏道具实机标图", "url": "https://www.3dmgame.com/gl/3874204_125.html"}]}},
      {"kind": "minor", "pts": [[87, 27], [80, 27]], "label": "教皇卧室内靠门的光之精灵石", "route": {"from": "有蓝床的教皇卧室", "to": "光之精灵石宝箱", "steps": ["沿横廊往东到最里面的卧室，进门后向左，到蓝床前的宝箱。"], "sources": [{"label": "123注销 · P6 35:22–35:39（东廊、教皇卧室和相邻房间）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2122"}]}},
      {"kind": "minor", "pts": [[87, 30], [87, 27], [87, 22]], "label": "东廊尽头进入教皇卧室"},
      {"kind": "hidden", "pts": [[87, 22], [95, 22], [95, 18]], "label": "教皇卧室书架暗门", "route": {"from": "教皇卧室", "to": "书架后的台阶口", "steps": ["在交汇篇由前木匠推开卧室书架，露出通往上层的暗门。", "穿过书架，从后面的台阶开始上行。"], "caution": "需推进泰米诺斯与索洛奈的交汇篇上篇。", "sources": [{"label": "123注销 · P60 5:42–5:58（正门换景，沿入口大厅右廊去教皇房）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=342"}, {"label": "123注销 · P60 7:18–7:29（书架暗门后往返上石阶）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=438"}]}},
      {"kind": "bridge", "pts": [[78, 8], [68, 8], [68, 12], [54, 12], [54, 7], [38, 7], [30, 7], [28, 12], [26, 12], [26, 18], [19, 18]], "label": "高廊经中殿横梁走到西侧", "route": {"from": "东侧上层回廊", "to": "西侧高廊", "steps": ["从东侧扶栏廊台出来，经过石门后踏上中殿上方的横梁。", "沿相连的梁架向西，转到西侧高廊。"], "sources": [{"label": "123注销 · P60 7:29–7:49（从东侧高廊沿横梁到西侧步道）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=449"}]}, "smooth": false},
      {"kind": "stairs", "pts": [[30, 7], [30, 14], [34, 19], [34, 24]], "label": "从西侧高廊下石阶到戒指廊台", "route": {"from": "过梁后的西侧高廊", "to": "天使的戒指宝箱", "steps": ["走开口内朝下的短阶，到低一层、带栏杆的狭长廊台。", "在廊台尽头开红箱，再原路上阶返回高处。"], "sources": [{"label": "123注销 · P60 7:49–7:58（下阶到低一层廊台取天使的戒指）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=469"}]}},
      {"kind": "ladder", "pts": [[19, 18], [19, 9], [19, 5]], "label": "直梯爬上西侧顶层露台", "route": {"from": "西侧高廊的梯脚", "to": "顶层露台", "steps": ["从取戒指的小路折回高廊，转沿另一边步道去贴墙的直梯。", "爬直梯到顶部露台，向左走到房门。"], "sources": [{"label": "123注销 · P60 7:58–8:10（西侧直梯上顶部露台，进门触发剧情）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=478"}]}},
      {"kind": "minor", "pts": [[50, 51], [44, 51], [24, 51], [9, 51], [9, 46], [15, 46], [15, 35], [8, 35], [8, 40]], "label": "入口厅往西经存档点，绕进地下梯房", "smooth": false, "route": {"from": "入口厅中轴西侧", "to": "通大圣堂地下的梯子", "steps": ["沿横廊向西，经中殿阶梯左侧的存档点。", "经过壁炉房走到西端，绕进内有围栏方口的房间。"], "sources": [{"label": "123注销 · P6 34:55–35:20（地下直梯、还魂橄榄与西侧存档）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2095"}]}},
      {"kind": "minor", "pts": [[24, 51], [24, 42]], "label": "地下梯房东邻壁炉房", "route": {"from": "西廊靠地下梯房的门", "to": "还魂橄榄宝箱", "steps": ["从围栏梯口小房回西廊，往东进相邻的壁炉房，箱子在房间左侧。"], "sources": [{"label": "123注销 · P6 34:55–35:20（地下直梯、还魂橄榄与西侧存档）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2095"}]}},
      {"kind": "minor", "pts": [[50, 16], [42, 16]], "label": "祭坛左侧"},
      {"kind": "minor", "pts": [[50, 16], [58, 16]], "label": "祭坛右侧"},
      {"kind": "minor", "pts": [[50, 28], [44, 28]]},
      {"kind": "stairs", "pts": [[95, 18], [95, 14], [79, 14], [79, 10], [88, 10], [88, 8], [78, 8]], "label": "暗门后折返上石阶到高廊", "smooth": false, "route": {"from": "教皇房书架后", "to": "东侧高廊", "steps": ["沿暗门后的多段折返石阶向上，到有扶栏的东侧廊台。"], "sources": [{"label": "123注销 · P60 7:18–7:29（书架暗门后往返上石阶）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=438"}]}},
      {"kind": "minor", "pts": [[19, 5], [11, 5]], "label": "顶层露台向西进门", "route": {"from": "顶部直梯梯顶", "to": "顶层房间", "steps": ["沿顶部露台向左走，在墙上的门前入内，触发交汇篇剧情。"], "sources": [{"label": "123注销 · P60 7:58–8:10（西侧直梯上顶部露台，进门触发剧情）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=478"}]}},
      {"kind": "minor", "pts": [[44, 51], [41, 55], [45, 57]], "badgeAt": [40, 55], "label": "中殿入口宽阶左侧取小圆盾", "route": {"from": "中殿座席旁的女市民", "to": "入口宽阶左侧的小圆盾", "steps": ["白天向中殿座席旁的女市民打听隐藏道具。", "沿中殿返回入口厅，到宽阶左侧存档点附近拾取发光道具。"], "sources": [{"label": "3DM · 中殿左侧实机标图", "url": "https://www.3dmgame.com/gl/3874204_125.html"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [50, 68], "to": "flamechurch_cathedral_entrance", "label": "正门", "lp": "r", "dir": "西南"},
      {"kind": "exit", "at": [8, 40], "to": "cathedral_cellars", "label": "下梯往大圣堂地下", "lp": "l", "dir": "东北"},
      {"kind": "chest", "at": [24, 42], "tr": [0], "lp": "t"},
      {"kind": "save", "at": [44, 51], "label": "存档点", "lp": "b", "note": "从地下梯房出来沿西廊向东，存档点在中殿入口宽阶的西侧。"},
      {"kind": "hidden", "at": [45, 57], "tr": [3], "lp": "l", "note": "白天向中殿座席旁的女市民打听，再回到入口宽阶左侧，靠近存档点找发光道具。"},
      {"kind": "chest", "at": [80, 27], "tr": [1], "lp": "l"},
      {"kind": "hidden", "at": [78, 41], "tr": [4], "lp": "b", "note": "先向正门内的女性打听，再由入口厅向东进第一间侧室。"},
      {"kind": "npc", "at": [87, 45], "label": "神官（东侧走廊）", "npc": [0], "lp": "b"},
      {"kind": "gate", "at": [95, 18], "label": "教皇房间书架暗门", "lp": "l"},
      {"kind": "chest", "at": [34, 24], "tr": [2], "lp": "l", "note": "仅在交汇篇「泰米诺斯&索洛奈 上篇」中可取。"},
      {"kind": "landmark", "at": [11, 5], "label": "顶部露台门", "lp": "b"},
      {"kind": "boss", "at": [50, 11], "label": "费尔瓦格（祭坛）", "lp": "r"},
      {"kind": "npc", "at": [58, 16], "label": "神官长", "npc": [2], "lp": "r"},
      {"kind": "npc", "at": [42, 16], "label": "神官（圣窗支线）", "npc": [3, 4], "lp": "l"},
      {"kind": "npc", "at": [44, 28], "label": "猎人", "npc": [1], "lp": "l"},
      {"kind": "npc", "at": [56, 39], "label": "女市民（白天）", "lp": "r", "note": "站在中殿座席旁，向她打听可获知小圆盾的位置。"},
      {"kind": "npc", "at": [44, 62], "label": "女性（白天）", "lp": "l", "note": "她在正门内的入口厅。向她打听，东侧第一间房会出现黑暗治疗药草。"}
    ],
    "sources": [
      {"label": "ArrPeeGeeZ · 泰米诺斯第一章与大圣堂内走法", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_22.html"},
      {"label": "3DM · 入口宽阶左侧与东侧侧室的隐藏道具实机标图", "url": "https://www.3dmgame.com/gl/3874204_125.html"},
      {"label": "NightlyGamingBinge · 两处隐藏道具的白天情报", "url": "https://nightlygamingbinge.com/octopath-traveler-ii-crestlands-path-actions-for-info/"},
      {"label": "123注销 · P6 34:55–35:20（地下直梯、还魂橄榄与西侧存档）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2095"},
      {"label": "123注销 · P6 35:22–35:39（东廊、教皇卧室和相邻房间）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2122"},
      {"label": "123注销 · P6 35:38–35:50（上入口宽阶、沿中殿地毯到祭坛）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2138"},
      {"label": "123注销 · P60 5:42–5:58（正门换景，沿入口大厅右廊去教皇房）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=342"},
      {"label": "123注销 · P60 7:18–7:29（书架暗门后往返上石阶）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=438"},
      {"label": "123注销 · P60 7:29–7:49（从东侧高廊沿横梁到西侧步道）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=449"},
      {"label": "123注销 · P60 7:49–7:58（下阶到低一层廊台取天使的戒指）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=469"},
      {"label": "123注销 · P60 7:58–8:10（西侧直梯上顶部露台，进门触发剧情）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=60&t=478"}
    ],
    "junctions": [
      {"label": "A", "at": [50, 51], "roads": [0, 1, 10], "note": "西廊通地下梯房，东廊通教皇卧室，北上进中殿。", "labelAt": [58, 57]},
      {"label": "B", "at": [30, 7], "roads": [7, 8], "note": "下短阶取戒指，回高廊去另一侧的直梯。", "labelAt": [29, 16]}
    ]
  },
  "cathedral_cellars": {
    "theme": "dungeon",
    "size": [100, 70],
    "note": "从大圣堂前东北小屋的方形梯口下到地下东侧，梯脚往西可存档。码头前先向北上石阶，在上层取光之精灵石。回东岸码头乘舟，水道中段转向南侧码头，上岸向右取醒神李子。回小舟继续向西，靠主路码头，上交错的石阶到双火盆雕像。雕像背后藏有通往朝圣者之杖的暗道。回雕像平台走西路，经行商旁的直梯上到大圣堂西侧小房。",
    "zones": [
      {"kind": "room", "rect": [84, 21, 14, 17], "label": "入口"},
      {"kind": "water", "poly": [[36, 46], [41, 46], [47, 51], [60, 51], [65, 48], [68, 50], [69, 54], [65, 58], [60, 59], [59, 64], [57, 67], [52, 66], [51, 58], [42, 58], [38, 54], [36, 52]], "label": "地下水道"},
      {"kind": "room", "rect": [21, 10, 25, 19], "label": "雕像平台"},
      {"kind": "room", "rect": [2, 21, 16, 14], "label": "出口"}
    ],
    "paths": [
      {"kind": "main", "pts": [[91, 37], [85, 37], [74, 37], [74, 43], [68, 43], [66, 50]], "label": "梯脚经存档点向西下到东岸码头", "route": {"from": "地下入口梯脚", "to": "东岸码头", "steps": ["由梯脚沿火把走到存档点，再向西。", "留意通往上层的石阶岔口，过后下到东岸的木码头。"], "sources": [{"label": "123注销 · P6 31:10–31:28（东北小屋下梯、地下入口存档及通往码头）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1870"}, {"label": "123注销 · P6 31:28–31:37（首航到南侧码头、上岸取醒神李子）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1888"}]}},
      {"kind": "stairs", "pts": [[74, 37], [74, 32], [70, 26], [66, 26]], "label": "东岸码头前向北上石阶", "route": {"from": "东岸码头前的石阶口", "to": "光之精灵石回廊", "steps": ["在下水前的东岸步道转向北，上石阶到上层。", "在阶顶左转沿回廊走到光之精灵石宝箱，取后原路下阶。"], "sources": [{"label": "123注销 · P6 33:28–33:38（回东岸向北上阶、取光之精灵石）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2008"}]}},
      {"kind": "minor", "pts": [[66, 26], [63, 26]], "label": "折向西到上层回廊的光之精灵石", "badgeAt": [69, 23]},
      {"kind": "minor", "pts": [[34, 39], [30, 36], [30, 31]], "label": "往雕像"},
      {"kind": "boat", "pts": [[54, 54], [54, 62], [59, 64]], "label": "水道岔口乘船向南去醒神李子码头", "route": {"from": "水道中段", "to": "南侧上岸点", "steps": ["从东岸下水后沿水面向西，在中段转向画面下方的孤立码头。", "靠岸后再步行向右到醒神李子，开箱后沿同一码头下水。"], "mode": "乘独木舟", "sources": [{"label": "123注销 · P6 31:28–31:37（首航到南侧码头、上岸取醒神李子）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1888"}]}},
      {"kind": "boat", "pts": [[66, 50], [62, 54], [54, 54], [42, 54], [39, 49], [36, 49]], "label": "从东岸乘小舟，经水道中段到西岸主路码头", "route": {"from": "东岸下水码头", "to": "西岸主路码头", "steps": ["在有立灯的东岸码头下水，沿水道向西。", "越过向南的水路岔口，到带石阶的西岸木码头上岸。"], "mode": "乘独木舟", "sources": [{"label": "123注销 · P6 31:28–31:37（首航到南侧码头、上岸取醒神李子）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1888"}, {"label": "123注销 · P6 34:05–34:15（西岸码头、交错楼梯及雕像平台）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2045"}]}},
      {"kind": "stairs", "pts": [[36, 49], [32, 49], [32, 44], [39, 44], [45, 44], [45, 38], [38, 38], [34, 39]], "label": "西岸上两段错向石阶", "smooth": false, "route": {"from": "西岸主路码头", "to": "雕像平台前", "steps": ["从木码头上岸，沿第一段斜石阶上到折返平台。", "沿平台到另一段斜阶，转向上层雕像前的步道。"], "sources": [{"label": "123注销 · P6 34:05–34:15（西岸码头、交错楼梯及雕像平台）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2045"}]}},
      {"kind": "main", "pts": [[30, 31], [21, 31], [15, 31]], "label": "从雕像向西，经过行商到直梯"},
      {"kind": "hidden", "pts": [[30, 31], [30, 22], [37, 22], [37, 17], [21, 17]], "label": "从双火盆雕像背后穿墙去朝圣者之杖", "route": {"from": "双火盆之间的大雕像", "to": "朝圣者之杖宝箱", "steps": ["贴着雕像台座绕到后方，沿被前墙遮住的小通道走到西端。", "进入画面只露出一小格的侧台开箱，再原路折回雕像。"], "sources": [{"label": "123注销 · P6 34:13–34:21（双火盆雕像、暗道及朝圣者之杖）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2053"}]}},
      {"kind": "minor", "pts": [[59, 64], [64, 64]], "label": "南侧码头上岸取醒神李子", "badgeAt": [63, 59]},
      {"kind": "ladder", "pts": [[15, 31], [15, 18]], "label": "行商旁的直梯上大圣堂西房", "route": {"from": "雕像平台西边行商旁", "to": "大圣堂西侧小房", "steps": ["沿雕像所在的上层通道往西，经过行商，到火盆旁的直梯。", "爬梯后换景，从大圣堂西侧小房内的围栏梯口出来。"], "sources": [{"label": "123注销 · P6 34:55–35:09（行商旁上梯、换景至大圣堂西房）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2095"}]}},
      {"kind": "ladder", "pts": [[91, 25], [91, 37]], "label": "从东北小屋下入口直梯", "route": {"from": "大圣堂前东北小屋", "to": "地下东侧入口梯脚", "steps": ["进屋后，从灯火围着的方形开口下直梯。", "换景后在地下东侧的高处落脚，下一步沿梯脚通道走到存档点。"], "sources": [{"label": "123注销 · P6 31:10–31:28（东北小屋下梯、地下入口存档及通往码头）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1870"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [91, 25], "to": "flamechurch_cathedral_entrance", "label": "上梯往弗拉姆教堂·大圣堂前", "lp": "l", "dir": "东"},
      {"kind": "chest", "at": [63, 26], "tr": [0], "lp": "t"},
      {"kind": "landmark", "at": [34, 39], "label": "雕像平台前", "lp": "t"},
      {"kind": "ship", "at": [66, 50], "label": "东岸下水码头", "lp": "b"},
      {"kind": "chest", "at": [64, 64], "tr": [1], "lp": "r"},
      {"kind": "landmark", "at": [30, 31], "label": "大雕像", "lp": "t"},
      {"kind": "stairs", "at": [32, 44], "label": "西岸石阶", "lp": "l"},
      {"kind": "chest", "at": [21, 17], "tr": [2], "lp": "l"},
      {"kind": "exit", "at": [15, 18], "to": "flamechurch_cathedral", "label": "上梯往弗拉姆教堂·大圣堂", "lp": "t", "dir": "西南"},
      {"kind": "peddler", "at": [21, 31], "label": "行商", "lp": "b"},
      {"kind": "ship", "at": [59, 64], "label": "南侧上岸点", "lp": "l"},
      {"kind": "ship", "at": [36, 49], "label": "西岸主路码头", "lp": "r"},
      {"kind": "save", "at": [85, 37], "label": "入口存档点", "lp": "t"}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 大圣堂地下路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "ArrPeeGeeZ · 泰米诺斯第一章", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough_22.html"},
      {"label": "123注销 · P6 31:10–31:28（东北小屋下梯、地下入口存档及通往码头）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1870"},
      {"label": "123注销 · P6 31:28–31:37（首航到南侧码头、上岸取醒神李子）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=1888"},
      {"label": "123注销 · P6 33:28–33:38（回东岸向北上阶、取光之精灵石）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2008"},
      {"label": "123注销 · P6 34:05–34:15（西岸码头、交错楼梯及雕像平台）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2045"},
      {"label": "123注销 · P6 34:13–34:21（双火盆雕像、暗道及朝圣者之杖）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2053"},
      {"label": "123注销 · P6 34:55–35:09（行商旁上梯、换景至大圣堂西房）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=6&t=2095"}
    ],
    "junctions": [
      {"label": "A", "at": [74, 37], "roads": [0, 1], "note": "先上石阶取光之精灵石，沿低处去东岸码头。", "labelAt": [78, 32]},
      {"label": "B", "at": [54, 54], "roads": [4, 5], "note": "乘舟向南到醒神李子，向西到雕像侧的主路码头。", "labelAt": [48, 62]}
    ]
  }
});

OT2.addDetail("crestlands", {
  "eastern_flamechurch_pass": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从教堂南口沿带石灯的折返石阶下到中央路口。存档点西边，从红叶树旁贴着岩石绕进窄道取皮甲。向北沿石径进雪区，绕过覆雪巨石可见安眠草宝箱；向南分两次下石阶，坡间朝右绕到矮岩后的凹地取活力石榴，再沿主路去西轮敦街道。向东穿红叶树旁的天然石拱，沿崖脚走向国境大瀑布；出口前登阶左转可取火之精灵石。",
    "zones": [
      {"kind": "cliff", "poly": [[0, 0], [40, 0], [36, 8], [20, 6], [0, 8]]},
      {"kind": "cliff", "poly": [[61, 0], [100, 0], [100, 25], [89, 23], [73, 20], [64, 13]]},
      {"kind": "cliff", "poly": [[60, 70], [66, 58], [84, 54], [100, 56], [100, 70]]},
      {"kind": "grass", "rect": [26, 49, 21, 12]},
      {"kind": "rock", "poly": [[28, 37], [34, 37], [35, 41], [28, 42]]},
      {"kind": "rock", "poly": [[49, 10], [54, 8], [57, 10], [54, 13], [49, 13]], "label": "覆雪巨石"},
      {"kind": "rock", "poly": [[32, 48], [40, 49], [41, 52], [34, 52]]},
      {"kind": "rock", "poly": [[66, 27], [75, 27], [77, 30], [70, 32], [65, 31]]}
    ],
    "paths": [
      {"kind": "main", "pts": [[2, 14], [9, 14], [14, 17]], "label": "弗拉姆教堂南口至阶顶",
        "route": {"from": "弗拉姆教堂南口", "to": "山道存档点", "steps": ["从教堂南口进山道，从带石灯的高处转向右，下第一段斜石阶。", "到短平台换向继续下石阶，从红叶树旁向东走到山道存档点。"], "sources": [{"label": "123注销 · P7 教堂出口到中央路口（3:14–3:27）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=7&t=194"}]}},
      {"kind": "hidden", "pts": [[26, 41], [25, 38], [30, 35], [36, 35], [38, 38]], "label": "从红叶树旁绕岩取皮甲", "smooth": false,
        "route": {"from": "存档点西侧的红叶树旁", "to": "皮甲宝箱", "steps": ["从中央路口往西，经过面向弗拉姆教堂的红叶树后，从树旁转上偏北的窄道。", "沿巨石后方绕向右，走到小块亮地开箱。"], "sources": [{"label": "123注销 · P5 红叶树旁穿岩后小路开皮甲箱（9:08–9:15）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=5&t=548"}]}},
      {"kind": "main", "pts": [[39, 43], [50, 44], [60, 42], [67, 37], [70, 32], [75, 34], [80, 40], [88, 40], [94, 40], [98, 38]], "label": "穿天然石拱去国境大瀑布",
        "route": {"from": "中央岔路的路标", "to": "国境大瀑布", "steps": ["从路标沿主路向东，到红叶树和栅栏旁转进天然石拱。", "穿拱后绕过崖脚，到出口前分岔。继续向东去国境大瀑布，或北登短阶去火之精灵石箱。"], "sources": [{"label": "123注销 · P9 穿天然石拱及国境大瀑布出口（13:52–14:14）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=832"}]}},
      {"kind": "stairs", "pts": [[88, 40], [89, 37], [88, 33]], "label": "瀑布口前登短石阶", "smooth": false,
        "route": {"from": "瀑布出口前的主路", "to": "火之精灵石宝箱", "steps": ["从天然石拱沿主路向东，看到岩壁间朝北的短石阶时上阶。", "在阶顶左转，沿岩壁到临崖的红叶树旁。"], "sources": [{"label": "123注销 · P9 入口前上阶左折到宝箱台（13:55–14:02）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=835"}]}},
      {"kind": "main", "pts": [[39, 43], [45, 37], [45, 31], [47, 26], [46, 20], [47, 14], [47, 8], [48, 2]], "label": "路标以北往东寒岬村雪道",
        "route": {"from": "中央岔路的路标", "to": "东寒岬村雪道", "steps": ["从中央路标向北进入两侧夹岩的石径，沿弯路走到积雪地带。", "从覆雪巨石西侧沿主路往北可到冬之地。巨石的另一侧有安眠草宝箱。"], "sources": [{"label": "123注销 · P5 从雪道反向走到中央路口（8:16–8:53）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=5&t=496"}]}},
      {"kind": "minor", "pts": [[47, 14], [50, 16], [55, 15], [57, 11]], "label": "绕到覆雪巨石右后方取安眠草", "smooth": false,
        "route": {"from": "北侧雪地入口的覆雪巨石旁", "to": "安眠草宝箱", "steps": ["在主路靠覆雪巨石南侧向右转，绕过石头外侧，沿小空地向北走到岩脚的宝箱。"], "sources": [{"label": "123注销 · P5 覆雪巨石与右侧宝箱（8:16–8:23）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=5&t=496"}, {"label": "ArrPeeGeeZ · 东弗拉姆教堂山道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_20.html"}]}},
      {"kind": "stairs", "pts": [[30, 44], [30, 47], [27, 51]], "label": "从存档点南下第一段石阶", "smooth": false,
        "route": {"from": "存档点南侧", "to": "西轮敦街道", "steps": ["由存档点附近向南下石阶，经过栅栏旁的低层山路。", "到坡间岔口后，沿贴岩的弧形石阶继续向下，走入西轮敦街道。"], "sources": [{"label": "123注销 · P7 中央路口往西轮敦街道（3:34–3:53）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=7&t=214"}]}},
      {"kind": "hidden", "pts": [[25, 57], [30, 57], [38, 57], [39, 54], [36, 53]], "label": "下第一段阶后绕开红树旁矮岩", "smooth": false,
        "route": {"from": "南路两段石阶之间", "to": "活力石榴宝箱", "steps": ["由中央路口向南下第一段石阶，到低处后朝画面右侧沿矮岩外缘走。", "绕过挡视线的红叶树和矮岩，回头走到岩下凹处开箱，再沿原路回到南路。"], "sources": [{"label": "123注销 · P9 南侧石阶、绕岩开活力石榴箱（13:40–13:51）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=820"}]}},
      {"kind": "stairs", "pts": [[14, 17], [22, 21], [20, 25], [23, 27], [25, 34]], "label": "由教堂下折返石阶", "smooth": false,
        "route": {"from": "教堂出口下方的石灯", "to": "阶底红叶树", "steps": ["从高处向右沿斜石阶下到石灯平台。", "在平台上折向下一段石阶，继续下到红叶树旁。"], "sources": [{"label": "123注销 · P7 连续石阶与折返平台（3:14–3:24）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=7&t=194"}]}},
      {"kind": "main", "pts": [[25, 34], [26, 41], [28, 44], [30, 44], [39, 43]], "label": "阶底往东经过存档点和路标", "smooth": false,
        "route": {"from": "阶底红叶树", "to": "中央路标", "steps": ["下完石阶，在红叶树和岩石旁转向东。", "沿铺石路经过存档点，到中央路标处选北路或东路。"], "sources": [{"label": "123注销 · P7 阶底向东经存档点到路标（3:23–3:30）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=7&t=203"}]}},
      {"kind": "main", "pts": [[27, 51], [24, 54], [25, 57]], "label": "南路低层山径", "smooth": false,
        "route": {"from": "南侧第一段石阶底", "to": "低层山径岔口", "steps": ["下第一段石阶，在窄树和栅栏间沿低处山径前行。", "岔口右边通矮岩后的宝箱，沿主路直走能下第二段石阶。"], "sources": [{"label": "123注销 · P9 低层山径与右侧宝箱岔口（13:40–13:44）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=820"}]}},
      {"kind": "stairs", "pts": [[25, 57], [21, 59], [17, 61], [16, 65], [16, 68]], "label": "沿贴岩弧形石阶下到南口", "smooth": false,
        "route": {"from": "低层山径岔口", "to": "西轮敦街道出口", "steps": ["沿低层山径到岩壁旁，顺着弧形石阶向下。", "下完阶继续走到山道南口，切换到西轮敦街道。"], "sources": [{"label": "123注销 · P7 弧形石阶与南口切图（3:49–3:57）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=7&t=229"}]}},
      {"kind": "minor", "pts": [[88, 33], [85, 31], [80, 31]], "label": "阶顶左折去崖边宝箱", "smooth": false,
        "route": {"from": "国境大瀑布出口前的短阶顶", "to": "火之精灵石宝箱", "steps": ["在阶顶向左沿岩脚行走。", "绕到临崖高台，在红叶树旁找到宝箱。"], "sources": [{"label": "123注销 · P9 从短阶顶左折走到宝箱（13:58–14:02）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=838"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [2, 14], "to": "flamechurch", "label": "往弗拉姆教堂", "lp": "b", "dir": "西"},
      {"kind": "exit", "at": [48, 2], "to": "winterlands/eastern_cape_cold_snows", "label": "往东寒岬村雪道", "lp": "r", "dir": "北"},
      {"kind": "exit", "at": [16, 68], "to": "brightlands/western_cb_highroad", "label": "往西轮敦街道", "lp": "r", "dir": "南"},
      {"kind": "exit", "at": [98, 38], "to": "borderfall", "label": "往国境大瀑布", "lp": "t", "dir": "东"},
      {"kind": "save", "at": [30, 44], "label": "存档点", "lp": "l"},
      {"kind": "chest", "at": [38, 38], "tr": [0], "lp": "t"},
      {"kind": "chest", "at": [80, 31], "tr": [1], "lp": "t"},
      {"kind": "chest", "at": [57, 11], "tr": [2], "lp": "r"},
      {"kind": "chest", "at": [36, 53], "tr": [3], "lp": "r"},
      {"kind": "landmark", "at": [39, 43], "label": "中央路标", "lp": "b"},
      {"kind": "landmark", "at": [70, 32], "label": "天然石拱", "lp": "l"}
    ],
    "sources": [
      {"label": "123注销 · P5 北口及皮甲支路（8:16–9:15）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=5&t=496"},
      {"label": "123注销 · P7 教堂至西轮敦街道（3:14–3:53）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=7&t=194"},
      {"label": "123注销 · P9 石榴箱、石拱及国境大瀑布东口（13:40–14:14）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=820"},
      {"label": "ArrPeeGeeZ · 东弗拉姆教堂山道", "url": "https://www.arrpeegeez.com/2023/02/octopath-traveler-ii-walkthrough-area_20.html"}
    ],
    "junctions": []
  },
  "borderfall": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从西南入口沿阶梯向东北到存档点。向西上台阶，右边穿岩缝可取影弓，左边过长吊桥到神官公会与书架后的圣火神祭坛。存档点向东过吊桥后，往北登石阶，再沿上层岩道走到西蒙特维斯山道出口，东边树旁是雷之精灵石。由箱子西侧下第一段梯子，在中层石台向左走，再下第二段梯子，到东岸木码头乘船。向西靠岸取荔枝，或从水潭中部北划穿过瀑布进水灵之座。",
    "zones": [
      {"kind": "cliff", "poly": [[0, 0], [18, 0], [18, 27], [13, 32], [0, 30]]},
      {"kind": "building", "rect": [12, 2, 16, 10], "label": "神官公会"},
      {"kind": "cliff", "poly": [[14, 19], [24, 18], [30, 24], [26, 32], [17, 34], [10, 27]]},
      {"kind": "water", "poly": [[57, 36], [68, 34], [79, 35], [83, 41], [82, 47], [80, 52], [77, 55], [75, 60], [78, 62], [69, 65], [56, 63], [53, 59], [57, 55], [55, 52], [56, 45]]},
      {"kind": "rock", "poly": [[37, 20], [45, 20], [47, 24], [45, 28], [39, 29], [36, 25]]},
      {"kind": "grass", "poly": [[49, 51], [53, 50], [56, 52], [58, 55], [56, 58], [52, 57], [49, 54]]},
      {"kind": "cliff", "poly": [[88, 44], [100, 44], [100, 70], [80, 70], [77, 63], [83, 58], [85, 51]]},
      {"kind": "grass", "poly": [[80, 48], [87, 47], [89, 50], [86, 53], [79, 53], [78, 50]]},
      {"kind": "grass", "poly": [[78, 56], [85, 57], [85, 64], [78, 64], [75, 61]]}
    ],
    "paths": [
      {"kind": "main", "pts": [[36, 65], [47, 65], [55, 65]], "label": "西南入口"},
      {"kind": "stairs", "pts": [[55, 65], [42, 53], [48, 46]], "label": "上坡台阶"},
      {"kind": "minor", "pts": [[42, 53], [38, 53]], "label": "上坡山路西侧宝箱"},
      {"kind": "main", "pts": [[48, 46], [54, 39]]},
      {"kind": "minor", "pts": [[54, 39], [54, 36], [43, 36], [34, 36]], "label": "存档点向西"},
      {"kind": "stairs", "pts": [[34, 36], [34, 25]]},
      {"kind": "hidden", "pts": [[34, 25], [47, 25], [47, 30], [51, 30]], "label": "上台阶后向右穿岩缝取影弓", "smooth": false, "route": {"from": "存档点西侧阶顶", "to": "影弓宝箱", "steps": ["从存档点向西，上石阶到长吊桥前的岔口。", "沿右边岩壁穿入岩缝，进入藏在巨石后的凹地，向右开箱。", "沿原路回到阶顶，往西才是去教堂的吊桥。"], "sources": [{"label": "游戏实录 · 阶顶岩缝与影弓 14:48–14:58", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=888"}]}},
      {"kind": "bridge", "pts": [[34, 25], [22, 25], [18, 25], [18, 7]], "label": "南北向长吊桥"},
      {"kind": "hidden", "pts": [[18, 7], [14, 7], [10, 7]], "label": "教会左侧书架后的暗门"},
      {"kind": "minor", "pts": [[18, 7], [21, 6]]},
      {"kind": "main", "pts": [[54, 39], [60, 39]]},
      {"kind": "bridge", "pts": [[60, 39], [73, 39], [82, 39]], "label": "吊桥"},
      {"kind": "stairs", "pts": [[82, 39], [82, 34], [84, 31]], "label": "桥东台地向北登石阶", "smooth": false},
      {"kind": "minor", "pts": [[82, 39], [85, 39], [91, 39]], "label": "桥东树下的雷之精灵石", "smooth": false},
      {"kind": "ladder", "pts": [[85, 39], [85, 49]], "label": "桥东崖边下第一段梯子", "smooth": false},
      {"kind": "boat", "pts": [[77, 55], [64, 55], [57, 55]], "label": "乘小舟向西到对岸泊船点", "route": {"from": "东岸木码头", "to": "西岸荔枝宝箱", "steps": ["由桥东台地连续下两段梯子，沿岩壁到东岸木码头。", "乘独木舟向西横渡，从灯柱旁的西岸木码头上岸。", "沿岸走到红叶树旁开箱。"], "mode": "乘独木舟", "sources": [{"label": "游戏实录 · 两段梯子、两岸码头与荔枝 15:58–16:14", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=958"}]}},
      {"kind": "boat", "pts": [[64, 55], [64, 44]], "label": "水潭中央转北穿过瀑布", "route": {"from": "东侧吊桥下的水潭", "to": "水灵之座洞口", "steps": ["从存档点向东过吊桥，到东岸台地，从雷之精灵石箱左侧的崖边下第一段梯子。", "在中层石台向左走到第二段梯子，下到低处后沿岩壁走到东岸码头。", "乘独木舟向西划到潭中央，转向北穿过瀑布进入水灵之座。"], "mode": "乘独木舟", "sources": [{"label": "游戏实录 · 东岸下梯、登船与瀑布入口 15:58–16:09", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=958"}, {"label": "普天之下 · P40 09:20–09:28（乘船穿瀑布）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=40&t=560"}]}},
      {"kind": "minor", "pts": [[57, 55], [54, 55], [51, 52]], "label": "西岸木码头上岸取荔枝", "badgeAt": [54, 55]},
      {"kind": "minor", "pts": [[55, 65], [59, 65]], "label": "南口拐弯处的短路"},
      {"kind": "minor", "pts": [[85, 49], [81, 49], [81, 51]], "label": "中层石台向左去第二段梯子", "smooth": false},
      {"kind": "ladder", "pts": [[81, 51], [81, 60]], "label": "第二段梯子下到潭边", "badgeAt": [81, 55], "smooth": false},
      {"kind": "minor", "pts": [[81, 60], [78, 60], [77, 55]], "label": "梯底沿岩壁到东岸木码头", "badgeAt": [78, 60], "smooth": false},
      {"kind": "main", "pts": [[84, 31], [91, 29], [97, 29]], "label": "从阶顶沿上层岩道到东口", "smooth": false, "route": {"from": "东侧吊桥远端", "to": "西蒙特维斯山道", "steps": ["从东边吊桥上岸后往北，登红叶树旁的石阶。", "沿升高的岩道向东走到地图出口。"], "sources": [{"label": "普天之下 · P40 07:11–07:22（从东口反向走到桥旁）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=40&t=431"}, {"label": "123注销 · P9 16:39–16:49（从桥旁上阶去东口）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=999"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [36, 65], "to": "eastern_flamechurch_pass", "label": "往东弗拉姆教堂山道", "lp": "t", "dir": "西"},
      {"kind": "exit", "at": [10, 7], "to": "altar_of_the_flamebringer", "label": "圣火神祭坛", "lp": "b", "dir": "西北"},
      {"kind": "exit", "at": [64, 44], "to": "seat_of_the_water_sprite", "label": "水灵之座", "lp": "l", "dir": "北"},
      {"kind": "exit", "at": [97, 29], "to": "western_montwise_pass", "label": "往西蒙特维斯山道", "lp": "t", "dir": "东"},
      {"kind": "save", "at": [54, 36], "label": "存档点", "lp": "t"},
      {"kind": "guild", "at": [18, 7], "label": "神官公会（神官证）", "lp": "r"},
      {"kind": "npc", "at": [14, 7], "label": "神官小说家（公会内左侧）", "npc": [0], "lp": "l", "note": "支线「少女的心愿」：探查或探听获得「见习神官冒险记续集」情报。"},
      {"kind": "npc", "at": [21, 6], "label": "神官", "npc": [1], "lp": "r"},
      {"kind": "chest", "at": [38, 53], "tr": [0], "lp": "l"},
      {"kind": "chest", "at": [51, 30], "tr": [1], "lp": "t", "note": "从阶顶向右穿岩缝，在巨石后的凹地开箱。"},
      {"kind": "chest", "at": [91, 39], "tr": [2], "lp": "t", "note": "桥东台地的红叶树旁。下水的第一段梯子在箱子左侧的崖边。"},
      {"kind": "chest", "at": [51, 52], "tr": [3], "lp": "b", "note": "先乘船到西岸木码头，从灯旁上岸后去红叶树下取箱。"},
      {"kind": "ship", "at": [77, 55], "label": "东岸木码头", "lp": "t"},
      {"kind": "ship", "at": [57, 55], "label": "西岸木码头", "lp": "b"}
    ],
    "sources": [
      {"label": "游戏实录 · 国境大瀑布实走 14:15–16:50", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=855"},
      {"label": "普天之下 · P40 07:11–07:31、09:20–09:28（东口石阶、下梯乘船入洞）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=40&t=431"},
      {"label": "桀呐 · 国境大瀑布手绘图", "url": "https://www.bilibili.com/opus/788598902476505095"}
    ]
  },
  "altar_of_the_flamebringer": {
    "theme": "shrine",
    "size": [100, 70],
    "note": "从神官公会教会正门沿红毯往里，走到正面圣像的左手边，从圣像与左侧书架之间进入暗门。切换场景后沿笔直的石桥向前，到柱廊围起的祭坛平台登上短阶。带泰米诺斯调查艾尔弗里克神像。",
    "zones": [
      { "kind": "room", "rect": [24, 44, 52, 24], "label": "公会教会" },
      { "kind": "room", "poly": [[37, 4], [63, 4], [73, 11], [73, 20], [63, 26], [37, 26], [27, 20], [27, 11]] },
      { "kind": "cliff", "poly": [[66, 0], [100, 0], [100, 43], [66, 40], [61, 31], [75, 23], [77, 8]] },
      { "kind": "cliff", "poly": [[0, 0], [34, 0], [23, 9], [24, 23], [39, 31], [34, 39], [0, 44]] }
    ],
    "paths": [
      { "kind": "main", "pts": [[50, 66], [50, 57], [50, 52]], "label": "由正门沿红毯往里" },
      { "kind": "hidden", "pts": [[50, 52], [44, 52], [44, 44], [50, 42]], "label": "圣像左手边的暗门", "smooth": false,
        "route": {
          "from": "神官公会内部",
          "to": "书架后的祭坛通道",
          "steps": ["从教会正门沿中央红毯往里，在圣像前转向左侧书架。", "从圣像与书架之间进入暗门。切换场景后沿石桥直走，到平台上登几级短阶，带泰米诺斯调查神像。"],
          "sources": [{"label": "水子哥 · 10:08–10:25（书架旁暗门、石桥与神像）", "url": "https://www.bilibili.com/video/BV12g4y1Y7uo/?t=608"}]
        }
      },
      { "kind": "bridge", "pts": [[50, 42], [50, 34], [50, 24]], "label": "直达祭坛平台的石桥", "smooth": false },
      { "kind": "stairs", "pts": [[50, 24], [50, 18], [50, 14]], "label": "登坛短阶", "smooth": false }
    ],
    "pois": [
      { "kind": "exit", "at": [50, 66], "to": "borderfall", "label": "回国境大瀑布", "lp": "r", "dir": "南" },
      { "kind": "guild", "at": [55, 54], "label": "神官公会会长", "lp": "r" },
      { "kind": "landmark", "at": [36, 50], "label": "左侧书架", "lp": "l" },
      { "kind": "gate", "at": [44, 44], "label": "暗门", "lp": "l" },
      { "kind": "landmark", "at": [50, 34], "label": "石桥", "lp": "r" },
      { "kind": "landmark", "at": [50, 24], "label": "祭坛平台", "lp": "r" },
      { "kind": "shrine", "at": [50, 14], "label": "艾尔弗里克神像", "lp": "b", "note": "带泰米诺斯调查，习得EX技能「超过回复的祈祷」。" }
    ]
  },
  "seat_of_the_water_sprite": {
    "theme": "cave",
    "size": [100, 70],
    "note": "从瀑布后乘船进洞，水道向西通独立码头与察知手环；向东靠主码头上岸。存档点北侧绕到全体醒神李子，西边主路分出下层暗道取 10000 叶。到遗迹中段后，走到东尽头下梯，再下短石阶取返咒项圈。由中段火把夹道往北上阶，沿高道往东过瀑布取活力石榴。回到两道瀑布之间下梯，再下短阶、穿过下层门洞，走到圆形平台取生锈的杖。",
    "zones": [
      {"kind": "water", "poly": [[52, 70], [58, 70], [58, 62], [68, 62], [70, 60], [70, 54], [66, 51], [60, 51], [59, 54], [64, 56], [64, 58], [49, 58], [48, 53], [20, 53], [20, 49], [15, 46], [9, 47], [11, 51], [15, 51], [15, 56], [42, 57], [46, 62], [52, 62]]},
      {"kind": "deck", "rect": [53, 48, 7, 7]},
      {"kind": "deck", "rect": [7, 45, 8, 5]},
      {"kind": "rock", "rect": [14, 17, 11, 8]},
      {"kind": "cliff", "poly": [[0, 0], [12, 0], [10, 30], [0, 34]]},
      {"kind": "water", "poly": [[47, 4], [50, 4], [50, 33], [47, 31]], "label": "瀑布"},
      {"kind": "water", "poly": [[60, 4], [64, 4], [64, 33], [60, 31]], "label": "瀑布"},
      {"kind": "room", "rect": [73, 25, 10, 14], "label": "梯下洞底"},
      {"kind": "plaza", "circle": [55, 30, 4], "label": "中央平台"}
    ],
    "paths": [
      {"kind": "boat", "pts": [[55, 68], [55, 60], [67, 60], [67, 54], [60, 54]], "label": "小舟→主码头"},
      {"kind": "boat", "pts": [[55, 60], [45, 60], [45, 55], [18, 55], [18, 50], [13, 49]], "label": "先不上码头，乘小舟向西"},
      {"kind": "stairs", "pts": [[60, 54], [55, 54], [55, 47]]},
      {"kind": "minor", "pts": [[55, 47], [55, 41], [78, 41], [78, 46], [84, 46]], "label": "存档点向北（东侧）"},
      {"kind": "main", "pts": [[55, 47], [34, 47], [30, 43], [25, 42], [21, 42], [21, 36], [21, 30], [26, 30], [26, 19], [32, 19]], "label": "从存档点往西绕上遗迹中段"},
      {"kind": "hidden", "pts": [[16, 36], [21, 36], [30, 36], [30, 30], [36, 30]], "label": "楼梯下暗道往右取 10000 叶"},
      {"kind": "stairs", "pts": [[26, 19], [20, 19], [17, 19]], "label": "左侧遗迹楼梯至还魂橄榄"},
      {"kind": "minor", "pts": [[32, 19], [78, 19]], "label": "沿中段石路走到最东的梯口"},
      {"kind": "ladder", "pts": [[78, 19], [78, 25]], "badgeAt": [78, 21.5], "label": "东端岩壁梯子", "route": {"from": "东西石路尽头", "to": "东端岩壁梯脚", "steps": ["沿中段石路向东，经过两座火把之间向北的石道。", "到东端贴岩壁下梯。梯脚正前方还有短石阶，继续往南到洞底。"], "sources": [{"label": "哔哩哔哩 · 东端岩壁梯 04:03–04:10", "url": "https://www.bilibili.com/video/BV15qq1BLEx6/?t=243"}]}},
      {"kind": "minor", "pts": [[32, 9], [39, 8], [55, 8], [78, 8], [79, 12]], "label": "高道跨过东侧瀑布至活力石榴"},
      {"kind": "ladder", "pts": [[55, 8], [55, 14]], "label": "两道瀑布间的梯子", "route": {"from": "双瀑布之间的梯口", "to": "高道下方的梯脚", "steps": ["在两道瀑布之间、两只火盆的前方找到梯口。", "下梯到石台，再从梯脚走短石阶去下层门洞。"], "sources": [{"label": "哔哩哔哩 · 双瀑布梯口 04:44–04:50", "url": "https://www.bilibili.com/video/BV15qq1BLEx6/?t=284"}]}},
      {"kind": "minor", "pts": [[55, 18], [55, 19], [55, 25], [55, 30]], "label": "穿下层门洞往圆形平台", "route": {"from": "双瀑短阶下方", "to": "生锈的杖宝箱", "steps": ["从短阶底继续向南，穿过下层门洞。", "沿石廊到火盆夹着的圆形平台开箱，沿原路返回。"], "sources": [{"label": "哔哩哔哩 · 下层门洞与杖 04:48–05:02", "url": "https://www.bilibili.com/video/BV15qq1BLEx6/?t=288"}]}},
      {"kind": "minor", "pts": [[13, 49], [9, 49], [9, 45]], "label": "西侧上岸取察知手环"},
      {"kind": "stairs", "pts": [[21, 42], [16, 42], [16, 36]], "label": "主路北转处左侧楼梯"},
      {"kind": "stairs", "pts": [[78, 25], [78, 29]], "badgeAt": [78, 26.5], "label": "东梯脚下短石阶"},
      {"kind": "stairs", "pts": [[55, 14], [55, 18]], "label": "双瀑梯脚下短石阶"},
      {"kind": "stairs", "pts": [[32, 19], [32, 9]], "label": "沿火把夹道向北登高道", "route": {"from": "中段石道火把岔口", "to": "瀑布高道西端", "steps": ["在两只火炬之间转北穿过窄石道。", "上石阶后向东，先到两道瀑布之间的梯口。"], "sources": [{"label": "哔哩哔哩 · 火把夹道与高道 04:33–04:39", "url": "https://www.bilibili.com/video/BV15qq1BLEx6/?t=273"}]}},
      {"kind": "minor", "pts": [[78, 29], [78, 36]], "badgeAt": [78, 31.5], "label": "洞底往返咒项圈"}
    ],
    "pois": [
      {"kind": "exit", "at": [55, 68], "to": "borderfall", "label": "入口（乘小舟）", "lp": "r", "dir": "西南"},
      {"kind": "chest", "at": [9, 45], "tr": [0], "lp": "r"},
      {"kind": "ship", "at": [60, 54], "label": "主码头", "lp": "r"},
      {"kind": "save", "at": [55, 47], "label": "存档点", "lp": "r"},
      {"kind": "chest", "at": [84, 46], "tr": [1], "lp": "t"},
      {"kind": "landmark", "at": [21, 42], "label": "北转处", "lp": "r"},
      {"kind": "chest", "at": [36, 30], "tr": [2], "lp": "b"},
      {"kind": "chest", "at": [17, 19], "tr": [3], "lp": "l"},
      {"kind": "chest", "at": [78, 36], "tr": [4], "lp": "r", "note": "下东端岩壁梯后，还要再走一段向南的短石阶才到洞底。"},
      {"kind": "chest", "at": [79, 12], "tr": [5], "lp": "b"},
      {"kind": "chest", "at": [55, 30], "tr": [6], "lp": "b", "note": "中央圆形平台。"},
      {"kind": "ship", "at": [13, 49], "label": "西侧上岸点", "lp": "l"}
    ],
    "junctions": [
      {"label": "A", "at": [32, 19], "roads": [4, 7, 16], "note": "向东走到返咒项圈梯口；向北登火把夹道的石阶，去双瀑布和生锈的杖。", "labelAt": [36, 14]},
      {"label": "B", "at": [55, 8], "roads": [9, 10], "note": "此处下梯通杖；沿高道继续东行可取活力石榴。", "labelAt": [61, 10]}
    ],
    "sources": [
      {"label": "ArrPeeGeeZ · 水灵之座的两座码头与双瀑梯口", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_7.html"},
      {"label": "哔哩哔哩 · 克里斯特兰多手绘路网", "url": "https://www.bilibili.com/opus/788598902476505095"}
    ],
    "crossings": [
      {"at": [21, 36], "over": 4, "under": 5, "drawBelow": true, "note": "10000 叶走主路左侧楼梯下到暗道。"},
      {"at": [55, 19], "over": 7, "under": 11, "drawBelow": true, "labelAt": [57, 24], "note": "下层走廊从中段石道下穿过。"}
    ]
  },
  "western_montwise_pass": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "西口进图先到存档点。沿北侧石阶到分岔，往左钻过岩缝可在悬崖平台开冰装头盔宝箱，走右边石阶则上到守门士兵处。沿主路向东到路标，爬长梯可在独立岩台取 800 叶。由路标旁石阶可上到蒙特维斯，向东南过桥可去西梅里希尔斯山道。过桥后可以绕到低处取石榴。",
    "zones": [
      {"kind": "water", "poly": [[63, 45], [69, 45], [76, 48], [85, 46], [100, 46], [100, 51], [87, 52], [79, 55], [69, 50], [63, 49]]},
      {"kind": "rock", "rect": [8, 20, 14, 8]},
      {"kind": "cliff", "poly": [[0, 0], [30, 0], [28, 10], [12, 14], [0, 12]]},
      {"kind": "cliff", "poly": [[60, 0], [100, 0], [100, 18], [86, 20], [70, 14]]},
      {"kind": "grass", "rect": [70, 56, 20, 6]}
    ],
    "paths": [
      {"kind": "main", "pts": [[4, 48], [18, 48], [22, 48]], "label": "往国境大瀑布"},
      {"kind": "stairs", "pts": [[22, 48], [22, 38], [22, 29], [22, 25]], "label": "存档点向北上石阶"},
      {"kind": "stairs", "pts": [[22, 25], [28, 23], [33, 21], [41, 21]], "label": "分岔右侧石阶，往守门士兵"},
      {"kind": "hidden", "pts": [[22, 25], [16, 25], [11, 25], [9, 21]], "label": "左穿岩缝到悬崖平台", "route": {"from": "北路石阶上的分岔", "to": "冰装头盔宝箱", "steps": ["从西侧存档点向北上石阶，到前方石阶向右拐的岔路。", "向左穿过岩缝，沿崖边走到平台宝箱，取箱后原路返回石阶岔口。"], "sources": [{"label": "哔哩哔哩 · 西蒙特维斯山道实录 P9 17:09–17:32", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=1029"}]}},
      {"kind": "main", "pts": [[22, 48], [43, 48], [51, 43], [51, 39], [55, 39]]},
      {"kind": "ladder", "pts": [[51, 39], [51, 32], [51, 24]], "label": "路标西侧岩台长梯", "route": {"from": "路标西侧岩壁下", "to": "800 叶宝箱", "steps": ["到路标一带，在路标西侧找垂直贴着岩壁的长梯。", "爬到岩台顶开箱，从原梯回到路标旁。"], "sources": [{"label": "哔哩哔哩 · 西蒙特维斯山道实录 P9 17:53–18:03", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=9&t=1073"}]}},
      {"kind": "main", "pts": [[55, 39], [59, 39], [59, 31]]},
      {"kind": "stairs", "pts": [[59, 31], [66, 28], [73, 27], [80, 22]], "label": "上楼梯往蒙特维斯"},
      {"kind": "main", "pts": [[55, 39], [69, 39], [69, 49]]},
      {"kind": "bridge", "pts": [[69, 49], [82, 49], [82, 55]], "label": "桥"},
      {"kind": "main", "pts": [[82, 55], [89, 57], [89, 66]], "label": "往西梅里希尔斯山道"},
      {"kind": "stairs", "pts": [[82, 55], [75, 55], [69, 55]], "label": "沿坡道绕到桥下", "route": {"from": "南侧桥的远端", "to": "桥下小路", "steps": ["从路标往东南过桥，途中能看见低处的宝箱。", "在桥远端向西回绕，到桥旁低路取箱，再原路回到桥端。"], "sources": [{"label": "Neoseeker · 西蒙特维斯山道", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Montwise_Pass"}]}},
      {"kind": "minor", "pts": [[69, 55], [69, 52]]},
      {"kind": "stairs", "pts": [[41, 21], [49, 15], [49, 10], [49, 5]], "label": "上石阶过守门士兵去北山道"}
    ],
    "pois": [
      {"kind": "exit", "at": [4, 48], "to": "borderfall", "label": "往国境大瀑布", "lp": "t", "dir": "西"},
      {"kind": "exit", "at": [49, 5], "to": "northern_montwise_pass", "label": "往北蒙特维斯山道", "lp": "r", "dir": "北"},
      {"kind": "exit", "at": [80, 22], "to": "montwise", "label": "往蒙特维斯", "lp": "t", "dir": "东"},
      {"kind": "exit", "at": [89, 66], "to": "western_merry_hills_pass", "label": "往西梅里希尔斯山道", "lp": "t", "dir": "东南"},
      {"kind": "npc", "at": [49, 10], "label": "守门士兵", "npc": [0], "lp": "l", "note": "需用挑战/偷袭等击倒才能通行。"},
      {"kind": "save", "at": [18, 48], "label": "存档点", "lp": "b"},
      {"kind": "chest", "at": [9, 21], "tr": [0], "lp": "l"},
      {"kind": "landmark", "at": [55, 39], "label": "路标", "lp": "t"},
      {"kind": "chest", "at": [51, 24], "tr": [1], "lp": "t"},
      {"kind": "chest", "at": [69, 52], "tr": [2], "lp": "l"}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 克里斯特兰多路网", "url": "https://www.bilibili.com/opus/788598902476505095"}
    ]
  },
  "northern_montwise_pass": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "南口进矿坑，第一条向右的平路通木箱旁的治愈葡萄。主路经楼梯上到宽木栈道，走到左端后再上阶，向右过上层木吊桥到存档点。宽栈道左端也可下短阶取安眠草。存档点附近的右侧木架长梯通大银矿石。去北出口前另有一道向左的上层岔路，下梯后往右走到横廊下方取狙击项链，取完原梯返回，再上火盆旁的石阶前往雪道。",
    "zones": [
      {"kind": "snow", "rect": [57, 0, 18, 4]},
      {"kind": "room", "rect": [21, 37, 66, 21], "label": "矿坑"},
      {"kind": "cliff", "poly": [[0, 0], [30, 0], [26, 12], [10, 18], [0, 16]]},
      {"kind": "cliff", "poly": [[70, 70], [74, 58], [100, 54], [100, 70]]},
      {"kind": "rock", "rect": [20, 38, 8, 5]}
    ],
    "paths": [
      {"kind": "main", "pts": [[32, 67], [32, 59], [49, 51]], "label": "入口"},
      {"kind": "minor", "pts": [[32, 59], [58, 59]], "label": "入口立即向右"},
      {"kind": "minor", "pts": [[39, 43], [24, 43], [24, 49], [31, 52]], "label": "矿坑岔口走左侧下层小路，取火盆旁的金砂", "route": {"from": "通往宽木栈道的大楼梯脚下", "to": "火盆旁的金砂", "steps": ["往左绕进下层小路，沿路经过矿架和弯道。", "在火盆与木箱堆旁开箱。"], "sources": [{"label": "123注销 · P46 04:55–05:09（下层金砂）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=295"}]}},
      {"kind": "stairs", "pts": [[43, 36], [39, 36], [35, 40], [33, 40]], "label": "宽木栈道左端下短阶取安眠草", "smooth": false, "route": {"from": "宽木栈道左端", "to": "安眠草宝箱", "steps": ["沿宽木栈道向左走到头，先下左侧的短石阶取箱。", "爬回栈道左端，再从另一侧上木阶可到上层吊桥。"], "sources": [{"label": "123注销 · P46 05:13–05:36（两层栈道与安眠草）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=313"}]}},
      {"kind": "minor", "pts": [[49, 51], [61, 51], [83, 51], [83, 43]], "label": "沿矿坑南缘向东绕行"},
      {"kind": "ladder", "pts": [[61, 51], [61, 43]], "label": "坡道上看到的梯子", "smooth": false},
      {"kind": "minor", "pts": [[83, 43], [66, 43], [65, 47]], "label": "从木挡墙右端的开口绕进梯背", "route": {"from": "南段梯脚", "to": "木梯后方的金砂", "steps": ["沿挡墙向右，从墙头的开口转入内侧。", "沿挡墙背面往左折回梯子后方开箱。"], "sources": [{"label": "123注销 · P46 04:26–04:38（木梯后方的金砂）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=266"}]}},
      {"kind": "main", "pts": [[49, 51], [49, 47], [39, 43], [49, 44], [61, 43]], "label": "沿矿坑主路至木架楼梯脚下", "smooth": false},
      {"kind": "main", "pts": [[71, 22], [71, 19], [75, 19]], "label": "过吊桥往存档点", "smooth": false},
      {"kind": "minor", "pts": [[71, 22], [81, 22], [83, 25], [87, 25]], "label": "存档点旁右岔至长梯与岩壁短阶", "smooth": false},
      {"kind": "ladder", "pts": [[83, 25], [83, 35]], "label": "存档点附近的木架长梯", "smooth": false, "route": {"from": "存档点附近的右侧岔路", "to": "梯底木台的大银矿石", "steps": ["在存档点附近走向右侧木架，找到向下的长梯。", "沿梯下到突出的木台，向左两步开箱。取完沿原梯返回。"], "sources": [{"label": "普天之下 · P92 14:47–15:02（大银矿石）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=92&t=887"}]}},
      {"kind": "main", "pts": [[75, 19], [75, 14], [73, 11]], "label": "存档点走向北出口岔口", "smooth": false},
      {"kind": "minor", "pts": [[73, 11], [63, 11], [59, 14], [57, 14]], "label": "出口石阶前往左绕到梯顶", "smooth": false, "route": {"from": "火盆旁的雪道出口前", "to": "狙击项链宝箱", "steps": ["走向火盆旁的雪道出口前，转入左侧上层木道。", "下梯到横廊下方的木架里，沿下层平台向右开箱。", "折返沿原梯上去，回到火盆处再出矿坑。"], "sources": [{"label": "普天之下 · P92 15:03–15:36（狙击项链）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=92&t=903"}, {"label": "123注销 · P46 05:55–06:10（狙击项链）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=355"}]}},
      {"kind": "minor", "pts": [[73, 11], [69, 7], [66, 7]], "label": "上层通道折向火盆", "smooth": false},
      {"kind": "bridge", "pts": [[43, 27], [57, 27], [67, 27]], "label": "从栈道上层向右横过木吊桥", "smooth": false},
      {"kind": "main", "pts": [[67, 27], [69, 25], [71, 22]], "label": "过木吊桥走到存档点岔口", "smooth": false},
      {"kind": "stairs", "pts": [[66, 7], [66, 2]], "label": "火盆旁石阶，往南斯托姆黑尔雪道", "smooth": false},
      {"kind": "stairs", "pts": [[61, 43], [64, 42], [64, 39], [67, 36]], "label": "矿坑主路登木架楼梯", "smooth": false},
      {"kind": "main", "pts": [[67, 36], [57, 36], [43, 36]], "label": "宽木栈道向左接上层木阶", "smooth": false},
      {"kind": "stairs", "pts": [[43, 36], [43, 27]], "label": "从栈道左端登上木吊桥", "smooth": false},
      {"kind": "minor", "pts": [[83, 35], [77, 35]], "label": "梯脚向左到大银矿石", "smooth": false},
      {"kind": "ladder", "pts": [[57, 14], [57, 27], [57, 36], [57, 40]], "label": "从出口前左岔降至横廊下", "smooth": false},
      {"kind": "hidden", "pts": [[57, 40], [60, 40], [62, 40]], "label": "沿横廊下层平台向右取狙击项链", "smooth": false},
      {"kind": "stairs", "pts": [[87, 25], [87, 17]], "label": "岩壁短石阶到暗之精灵石", "smooth": false, "route": {"from": "存档点旁右岔的岩壁", "to": "暗之精灵石宝箱", "steps": ["从存档点附近走向右侧岩壁，从木架长梯口旁经过。", "沿岩壁前的短石阶向上，宝箱在阶顶。"], "sources": [{"label": "幻幻OvO · P80 14:25–14:33（存档点右侧短阶）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=80&t=865"}]}},
      {"kind": "minor", "pts": [[24, 43], [19, 43]], "label": "绕到西侧独立木梯顶", "smooth": false},
      {"kind": "ladder", "pts": [[19, 43], [19, 55]], "label": "西侧独立木梯下到护栏木台", "smooth": false, "route": {"from": "南段梯脚", "to": "西侧木台的大银矿石", "steps": ["沿梯脚所在的平路向左，绕到另一架贴岩壁的独立木梯。", "下梯沿带护栏的木台往右，在木梁下的岩壁凹处开箱。"], "sources": [{"label": "123注销 · P46 04:11–04:23（西侧大银矿石）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=251"}]}},
      {"kind": "minor", "pts": [[19, 55], [24, 55]], "label": "梯脚沿护栏往右到大银矿石", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [32, 67], "to": "western_montwise_pass", "label": "入口（往西蒙特维斯山道）", "lp": "l", "dir": "南"},
      {"kind": "exit", "at": [66, 2], "to": "winterlands/southern_stormhail_snows", "label": "往南斯托姆黑尔雪道", "lp": "r", "dir": "北"},
      {"kind": "chest", "at": [58, 59], "tr": [0], "lp": "r"},
      {"kind": "landmark", "at": [39, 43], "label": "四岔路口", "lp": "b"},
      {"kind": "chest", "at": [31, 52], "tr": [1], "label": "金砂（下层火盆旁）", "lp": "r"},
      {"kind": "chest", "at": [65, 47], "tr": [1], "label": "金砂（梯子后方）", "lp": "t"},
      {"kind": "chest", "at": [24, 55], "tr": [2], "label": "大银矿石（西侧梯下）", "lp": "b"},
      {"kind": "chest", "at": [77, 35], "tr": [2], "label": "大银矿石（长梯底木台）", "lp": "r"},
      {"kind": "chest", "at": [33, 40], "tr": [3], "lp": "l"},
      {"kind": "save", "at": [75, 19], "label": "存档点", "lp": "t"},
      {"kind": "chest", "at": [87, 17], "tr": [4], "lp": "r", "note": "从存档点附近向右走到岩壁，登短石阶。"},
      {"kind": "chest", "at": [62, 40], "tr": [5], "lp": "r", "note": "从雪道出口前的左岔下梯，在横廊下方的木架里向右取箱。"}
    ],
    "sources": [
      {"label": "123注销 · P46 05:13–05:36（两层栈道与安眠草）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=46&t=313"},
      {"label": "普天之下 · P92 14:47–15:02（大银矿石）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=92&t=887"},
      {"label": "普天之下 · P92 15:03–15:36（狙击项链）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=92&t=903"},
      {"label": "哔哩哔哩 · 克里斯特兰多路网", "url": "https://www.bilibili.com/opus/788598902476505095"}
    ],
    "crossings": [
      {"at": [57, 27], "over": 14, "under": 21, "drawBelow": true, "labelAt": [56, 24], "note": "上层吊桥横跨梯身"},
      {"at": [57, 36], "over": 18, "under": 21, "drawBelow": true, "labelAt": [59, 34], "note": "宽栈道在宝箱上方"}
    ]
  }
});

OT2.addDetail("crestlands", {
  "montwise": {
    "theme": "city",
    "size": [100, 70],
    "note": "从西口沿主街经过守卫和书摊，到存档点。厚重的文学书籍在西南出口的绿棚书摊。中央石阶通图书馆正门。从馆内西北门上城墙后，沿墙向西转南，下过几段石阶，在书堆旁取疾风之花，再向东走到底取轻羽斗篷。城东绿棚旁木箱处可取纹章大盾，旁边的螺旋梯下到底，向左进火把之间的拱门可到地下竞技场。杂货店南侧下到水井，从井旁梯子去无缘墓地。",
    "zones": [
      {"kind": "wall", "poly": [[37, 5], [15, 5], [4, 14], [4, 27], [10, 34], [22, 38], [25, 36], [24, 32], [13, 29], [9, 25], [9, 16], [17, 9], [37, 9]], "label": "城墙上层"},
      {"kind": "building", "rect": [50, 12, 20, 7], "label": "图书馆"},
      {"kind": "building", "rect": [26, 30, 10, 7]},
      {"kind": "house", "rect": [28, 15, 10, 8]},
      {"kind": "building", "rect": [69, 30, 12, 7]},
      {"kind": "building", "rect": [43, 52, 10, 7]},
      {"kind": "plaza", "circle": [55, 44, 5]},
      {"kind": "water", "circle": [46, 60, 2]}
    ],
    "paths": [
      {"kind": "main", "pts": [[3, 49], [17, 49], [29, 44], [35, 44], [45, 44], [55, 50]], "label": "主街"},
      {"kind": "main", "pts": [[55, 50], [66, 50], [72, 50], [76, 48]], "label": "分向城东"},
      {"kind": "bridge", "pts": [[76, 48], [83, 48], [90, 48]], "label": "城东桥"},
      {"kind": "main", "pts": [[90, 48], [97, 48]]},
      {"kind": "stairs", "pts": [[45, 44], [45, 38], [59, 38], [59, 32]], "label": "北侧楼梯"},
      {"kind": "main", "pts": [[59, 32], [59, 22], [59, 17]], "label": "图书馆正门"},
      {"kind": "minor", "pts": [[36, 7], [16, 7], [7, 15], [7, 26], [12, 31], [24, 35]], "label": "城墙上层", "route": {"from": "图书馆西北门（图书馆图点 11）", "to": "轻羽斗篷宝箱（图点 20）", "steps": ["从中央石阶到图书馆正门，入馆后去西侧阅览区，上红毯楼梯并穿过西北门。", "沿墙向西转南，下石阶，在书堆旁找到疾风之花，最后沿墙向东开红金箱。"], "sources": [{"label": "游民星空 · 城墙隐藏物与尽头宝箱实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_84.shtml"}, {"label": "ArrPeeGeeZ · 蒙特维斯", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_20.html"}]}},
      {"kind": "minor", "pts": [[35, 44], [35, 35], [29, 35]], "label": "酒馆"},
      {"kind": "minor", "pts": [[35, 35], [35, 26], [30, 26], [30, 22]], "label": "斗士把守的房屋"},
      {"kind": "minor", "pts": [[26, 19], [30, 22], [34, 20]], "label": "屋内"},
      {"kind": "minor", "pts": [[59, 32], [77, 32], [77, 36]], "label": "往旅馆"},
      {"kind": "minor", "pts": [[55, 50], [49, 54]], "label": "杂货店"},
      {"kind": "stairs", "pts": [[55, 50], [49, 58], [46, 58], [46, 60]], "label": "南侧楼梯→水井"},
      {"kind": "ladder", "pts": [[46, 60], [46, 67]], "label": "水井旁梯子"},
      {"kind": "minor", "pts": [[72, 50], [80, 41], [84, 35], [84, 27]], "label": "城镇东侧上层"},
      {"kind": "stairs", "pts": [[76, 48], [81, 52], [80, 56], [76, 60]], "label": "城东沿崖下螺旋楼梯", "route": {"from": "城东绿棚摊位旁", "to": "地下竞技场上层", "steps": ["从城内沿绿棚摊位向东，过桥前改走右侧靠崖的楼梯。", "沿螺旋梯降到桥下平台，向左走到两支火把之间，从拱门进竞技场。"], "sources": [{"label": "水子哥 · 04:04–04:14（城东下梯、向左入门）", "url": "https://www.bilibili.com/video/BV1S5411k7ne/?t=244"}, {"label": "123注销 · P92 00:21–00:35（城东摊位至观战大厅）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=92&t=21"}]}},
      {"kind": "minor", "pts": [[76, 60], [70, 60], [70, 56]], "label": "桥下平台往左进火把间的拱门", "smooth": false},
      {"kind": "minor", "pts": [[17, 49], [16, 44]], "label": "西南出口的绿棚书摊", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [3, 49], "to": "western_montwise_pass", "label": "西口", "lp": "t", "dir": "西"},
      {"kind": "npc", "at": [10, 49], "label": "守卫（极强）", "npc": [0], "lp": "b"},
      {"kind": "exit", "at": [97, 48], "to": "abandoned_traverse", "label": "往荒凉山道", "lp": "t", "dir": "东"},
      {"kind": "exit", "at": [59, 17], "to": "montwise_library", "label": "正门 · 往蒙特维斯·图书馆", "lp": "b", "dir": "北"},
      {"kind": "exit", "at": [70, 56], "to": "montwise_arena", "label": "往地下竞技场", "lp": "l", "dir": "北", "note": "在螺旋梯底的平台向左，再朝内穿过火把之间的拱门。"},
      {"kind": "exit", "at": [46, 67], "to": "forsaken_graveyard", "label": "无缘墓地", "lp": "r", "dir": "南"},
      {"kind": "tavern", "at": [29, 35], "label": "酒馆", "npc": [6], "lp": "l"},
      {"kind": "npc", "at": [30, 22], "label": "前斗士/前冠军", "npc": [1, 2], "lp": "r"},
      {"kind": "chest", "at": [26, 19], "tr": [0], "lp": "l", "note": "需击倒门口前斗士与屋内前冠军（约Lv30）。"},
      {"kind": "hidden", "at": [34, 20], "tr": [4], "lp": "r"},
      {"kind": "inn", "at": [77, 36], "label": "旅馆", "lp": "l"},
      {"kind": "npc", "at": [77, 38], "label": "章鱼学者", "npc": [7], "lp": "r"},
      {"kind": "shop", "at": [49, 54], "label": "杂货店", "lp": "l"},
      {"kind": "npc", "at": [51, 55], "label": "园丁", "npc": [4], "lp": "r"},
      {"kind": "npc", "at": [71, 50], "label": "担心的女性", "npc": [5], "lp": "b", "note": "城东绿棚摊位附近的临崖上层步道，在竞技场拱门上方。"},
      {"kind": "npc", "at": [45, 38], "label": "商人", "npc": [3], "lp": "l"},
      {"kind": "hidden", "at": [58, 22], "tr": [2], "lp": "b", "note": "图书馆外。"},
      {"kind": "hidden", "at": [12, 31], "tr": [5], "label": "疾风之花", "lp": "l", "note": "穿过图书馆西北门，沿城墙走到西侧石阶下的书堆。"},
      {"kind": "hidden", "at": [80, 41], "tr": [3], "lp": "r", "note": "城东绿棚旁的木箱边，高于桥下的竞技场拱门。"},
      {"kind": "chest_red", "at": [24, 35], "tr": [1], "lp": "t", "note": "从图书馆西北门上城墙，沿墙向西转南，再向东走到尽头。"},
      {"kind": "exit", "at": [36, 7], "to": "montwise_library", "label": "城墙门 · 往蒙特维斯·图书馆", "lp": "t", "dir": "东"},
      {"kind": "save", "at": [29, 44], "label": "存档点", "lp": "b"},
      {"kind": "hidden", "at": [16, 44], "tr": [5], "label": "厚重学术书", "lp": "l", "note": "主街西南出口的绿棚书摊，位于存档点西边。"}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 蒙特维斯、图书馆及地下竞技场路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "ArrPeeGeeZ · 蒙特维斯及地下竞技场", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_20.html"}
    ]
  },
  "montwise_library": {
    "theme": "manor",
    "size": [120, 70],
    "note": "从一楼前台旁上楼。西侧阅览区的贴墙书架前有特级肉干，登红毯楼梯可进藏有毛皮长袍的北边小房间，继续穿过西北门上城墙。东侧阅览区北边直楼梯右边的书架前有复活的橄榄（大），走上方的走廊可绕到最东侧书架顶开红金箱。由东侧楼梯下到地下一层，再下到最底层，往西侧梯口左边找通往地下研究室的暗门。",
    "zones": [
      {"kind": "room", "rect": [2, 2, 56, 32], "label": "上层"},
      {"kind": "room", "rect": [2, 38, 56, 30], "label": "一楼"},
      {"kind": "room", "rect": [62, 38, 56, 30], "label": "地下一层"},
      {"kind": "room", "rect": [62, 2, 56, 32], "label": "最底层"},
      {"kind": "house", "rect": [4, 5, 14, 9]},
      {"kind": "house", "rect": [38, 3, 12, 8]}
    ],
    "paths": [
      {"kind": "main", "pts": [[20, 68], [22, 60], [30, 56]], "label": "入口"},
      {"kind": "minor", "pts": [[30, 56], [12, 52]], "label": "西侧书桌"},
      {"kind": "minor", "pts": [[12, 52], [8, 44]], "label": "西侧书架"},
      {"kind": "minor", "pts": [[12, 52], [8, 62]], "label": "一楼西南"},
      {"kind": "minor", "pts": [[30, 56], [44, 56], [52, 56]], "label": "一楼东侧"},
      {"kind": "minor", "pts": [[44, 56], [54, 64]]},
      {"kind": "minor", "pts": [[52, 56], [54, 51]], "label": "一楼东侧回廊"},
      {"kind": "stairs", "pts": [[30, 56], [30, 40], [30, 30]], "label": "楼梯↑上层"},
      {"kind": "minor", "pts": [[30, 30], [12, 22]], "label": "上层西侧"},
      {"kind": "minor", "pts": [[12, 22], [10, 10]], "label": "向北到西侧红毯楼梯"},
      {"kind": "stairs", "pts": [[10, 10], [10, 4], [3, 4]], "label": "西北门的红毯楼梯", "route": {"from": "图书馆上层西侧阅览区", "to": "城墙上层（蒙特维斯图点 21）", "steps": ["从一楼前台旁上楼，往西到阅览区。", "上通往开口的红毯楼梯，穿过西北门换到蒙特维斯城墙上层。"], "sources": [{"label": "哔哩哔哩 · 大图书馆实录 12:21–12:45", "url": "https://www.bilibili.com/video/BV1c84y1D76b/?t=741"}, {"label": "ArrPeeGeeZ · 蒙特维斯", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_20.html"}]}},
      {"kind": "minor", "pts": [[30, 30], [48, 24]], "label": "上层东侧"},
      {"kind": "stairs", "pts": [[48, 24], [47, 18], [47, 13]], "label": "从东侧阅览区登上方石阶", "smooth": false, "route": {"from": "上层东侧阅览区", "to": "最右侧书架顶的矿石杖红金箱", "steps": ["先到上层东侧阅览区，再登石阶到书架上方。", "沿上方走廊绕到最右侧的书架顶开箱。"], "sources": [{"label": "游民星空 · 东侧书架顶宝箱实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_90.shtml"}]}},
      {"kind": "minor", "pts": [[48, 24], [44, 8]], "label": "东北研究室"},
      {"kind": "stairs", "pts": [[52, 56], [66, 56]], "label": "楼梯↓地下一层"},
      {"kind": "minor", "pts": [[66, 56], [74, 50]], "label": "地下一层西侧"},
      {"kind": "minor", "pts": [[66, 56], [90, 56], [110, 52]], "label": "地下一层东侧"},
      {"kind": "stairs", "pts": [[90, 56], [90, 30], [88, 22]], "label": "楼梯↓最底层"},
      {"kind": "minor", "pts": [[88, 22], [110, 20]], "label": "最底层东侧"},
      {"kind": "minor", "pts": [[88, 22], [68, 20]], "label": "最底层左侧梯子"},
      {"kind": "hidden", "pts": [[68, 20], [64, 20], [63, 13]], "label": "最底层西梯左手的暗门", "route": {"from": "图书馆最底层西梯", "to": "地下研究室暗门", "steps": ["奥斯瓦尔德第四章收集图书馆内的三条情报后，沿楼梯下到最底层。", "找到西侧梯子，调查梯子左手边，发现通往研究室的暗门。"], "sources": [{"label": "ArrPeeGeeZ · 奥斯瓦尔德第四章", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_34.html"}]}},
      {"kind": "minor", "pts": [[12, 22], [7, 25]], "label": "上层西侧贴墙书架", "smooth": false},
      {"kind": "minor", "pts": [[48, 24], [54, 22]], "label": "东侧直楼梯右边的书架", "smooth": false},
      {"kind": "minor", "pts": [[47, 13], [52, 13], [55, 16]], "label": "从上方走廊绕到东侧书架顶", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [20, 68], "to": "montwise", "label": "正门 · 往蒙特维斯主街", "lp": "r", "dir": "南"},
      {"kind": "landmark", "at": [30, 56], "label": "前台", "npc": [6], "lp": "b", "note": "夜晚有图书管理员。"},
      {"kind": "npc", "at": [12, 52], "label": "学者&市民（西侧桌子）", "npc": [0], "lp": "b"},
      {"kind": "npc", "at": [8, 44], "label": "兽人（夜）", "npc": [7], "lp": "r"},
      {"kind": "hidden", "at": [7, 25], "tr": [3], "lp": "b", "note": "上层西侧阅览区，左墙书架边。"},
      {"kind": "npc", "at": [44, 60], "label": "设计师", "npc": [3], "lp": "b"},
      {"kind": "hidden", "at": [54, 22], "tr": [1], "label": "复活的橄榄（大）", "lp": "b", "note": "上层东侧阅览区，北侧直楼梯右边的书架前。"},
      {"kind": "npc", "at": [54, 64], "label": "阿尔（夜）", "npc": [8], "lp": "l"},
      {"kind": "npc", "at": [12, 22], "label": "学者（上层西侧·探查）", "lp": "r"},
      {"kind": "hidden", "at": [10, 4], "tr": [2], "lp": "r", "note": "上西侧阅览区的红毯楼梯，进顶部拱门内的小房间。"},
      {"kind": "exit", "at": [3, 4], "label": "西北门 · 往蒙特维斯城墙", "npc": [4], "lp": "r", "to": "montwise", "dir": "西"},
      {"kind": "chest_red", "at": [55, 16], "tr": [0], "lp": "l", "note": "沿上方走廊绕到最右侧的书架顶。"},
      {"kind": "npc", "at": [44, 7], "label": "雷古鲁斯", "npc": [9], "lp": "l"},
      {"kind": "npc", "at": [74, 50], "label": "学者（地下一层西侧）", "npc": [2], "lp": "r"},
      {"kind": "npc", "at": [110, 52], "label": "学者（地下一层东侧）", "npc": [1], "lp": "l"},
      {"kind": "npc", "at": [110, 20], "label": "历史学家", "npc": [5], "lp": "l"},
      {"kind": "landmark", "at": [68, 20], "label": "左侧梯子（暗门）", "lp": "r"},
      {"kind": "exit", "at": [63, 13], "to": "underground_laboratory", "label": "地下研究室", "lp": "r", "dir": "西"},
      {"kind": "npc", "at": [48, 10], "label": "马鲁杰罗与侍者（图书馆北端）", "lp": "l", "note": "从大厅越过中央咨询台走到北端。可向侍者打听「马鲁杰罗的人品」，也可邀请马鲁杰罗本人同行，再回城前广场找蒂芙尼。相对位置示意。"},
      {"kind": "npc", "at": [16, 20], "label": "珍本专家（西北书架）", "lp": "r", "note": "支线「收集稀有书籍」委托人；三本书收齐后交给她。相对位置示意。"}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 蒙特维斯、图书馆及地下竞技场路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "ArrPeeGeeZ · 蒙特维斯及地下竞技场", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_20.html"}
    ]
  },
  "montwise_arena": {
    "theme": "dungeon",
    "size": [100, 70],
    "note": "城东螺旋梯底向左进拱门，从南侧中央进入上层观战区。光第2章在左边红毯找登记员报名，画面切入下层斗场。取得操作权后，先走下斗台西南短阶，绕到西侧平台开银箱，再回斗台推进比赛。观战区向右可到武器防具店和夜间的懦弱青年。两件探听的隐藏物分别在观战区最西侧绳栏和最东侧墙角。",
    "zones": [
      {"kind": "room", "rect": [3, 42, 94, 25], "label": "上层观战区"},
      {"kind": "building", "rect": [83, 43, 13, 8]},
      {"kind": "plaza", "poly": [[38, 7], [70, 7], [85, 15], [85, 28], [72, 37], [36, 37], [21, 28], [21, 15]], "label": "下层斗场"},
      {"kind": "plaza", "poly": [[17, 47], [32, 47], [32, 55], [17, 55]]},
      {"kind": "deck", "rect": [5, 22, 14, 10]}
    ],
    "paths": [
      {"kind": "stairs", "pts": [[52, 66], [52, 56]], "label": "拱门内的中央短阶", "smooth": false},
      {"kind": "main", "pts": [[52, 56], [33, 56], [24, 56], [12, 56], [12, 49]], "label": "上层西侧观战通道", "smooth": false},
      {"kind": "minor", "pts": [[24, 56], [24, 53]], "label": "从上层通道走向登记红毯", "smooth": false},
      {"kind": "minor", "pts": [[24, 53], [24, 50], [28, 50]], "label": "在红毯与登记员对话后切入斗场", "smooth": false, "route": {"from": "中央短阶上方的观战区", "to": "报名后切换至下层斗场", "steps": ["进馆上中央短阶，在同一层向左走到栏杆前的红毯。", "与红毯上的登记员交谈并确认上场，随后切换到下层斗场。"], "sources": [{"label": "123注销 · P31 11:12–11:35（沿通道到红毯、报名后切入斗场）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=31&t=672"}, {"label": "普天之下 · P60 01:04–01:19（报名与进场）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=60&t=64"}]}},
      {"kind": "minor", "pts": [[57, 21], [37, 21], [29, 21], [29, 30]], "label": "从斗台中央走向西南短阶", "smooth": false, "route": {"from": "报名后切入的下层斗场", "to": "斗台外西侧平台的银箱", "steps": ["光第2章报名入场后，先走到斗台西南角，从两支火盆之间走下短阶。", "向西绕到平台开银箱，再回到斗台找剑斗士。"], "sources": [{"label": "游民星空 · 西侧银箱与斗台短阶实机图", "url": "https://www.gamersky.com/handbook/202302/1570550_91.shtml"}, {"label": "ArrPeeGeeZ · 蒙特维斯竞技场宝箱", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_20.html"}]}},
      {"kind": "minor", "pts": [[57, 21], [71, 21], [83, 21]], "label": "斗场东侧"},
      {"kind": "minor", "pts": [[12, 56], [7, 56], [7, 51], [7, 46], [14, 45], [12, 49]], "label": "西侧观众席绕至栏杆后折返", "smooth": false},
      {"kind": "minor", "pts": [[52, 56], [65, 56], [76, 56], [89, 56], [97, 56]], "label": "东侧观战通道", "route": {"from": "进门后的中央短阶", "to": "东侧栏杆旁的懦弱青年", "steps": ["进馆上短阶后往右，沿上层横向通道走到铁栏杆旁。", "夜间与望着斗场的懦弱青年互动。使他昏倒后，剧情安排代替他上场。"], "sources": [{"label": "水子哥 · 04:14–04:44（右侧栏杆与懦弱青年）", "url": "https://www.bilibili.com/video/BV1S5411k7ne/?t=254"}, {"label": "123注销 · P92 00:35–01:45（找青年、代赛进场）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=92&t=35"}]}},
      {"kind": "minor", "pts": [[89, 56], [89, 50]], "label": "转向东侧武器防具柜台", "smooth": false},
      {"kind": "stairs", "pts": [[29, 21], [18, 21], [11, 13]], "label": "斗场西侧大石阶（剧情所见）", "smooth": false, "route": {"from": "下层斗场西侧", "to": "西侧大石阶", "steps": ["石阶位于斗场左边火盆外侧。班德拉姆战后的剧情可看到这段石阶。"], "sources": [{"label": "普天之下 · P61 18:06–18:20（斗场西侧大石阶）", "url": "https://www.bilibili.com/video/BV1xM4y1E7M1/?p=61&t=1086"}]}},
      {"kind": "stairs", "pts": [[29, 30], [25, 32], [22, 32]], "label": "走下斗台西南短阶", "smooth": false},
      {"kind": "minor", "pts": [[22, 32], [18, 33], [13, 32], [12, 27]], "label": "绕到斗台外的西侧平台", "smooth": false}
    ],
    "pois": [
      {"kind": "exit", "at": [52, 66], "to": "montwise", "label": "往蒙特维斯", "lp": "r", "dir": "南"},
      {"kind": "weapon", "at": [89, 50], "label": "武器防具店", "lp": "t", "note": "从中央短阶沿上层大厅向右，到右端柜台。"},
      {"kind": "npc", "at": [84, 60], "label": "观众（武器店旁）", "npc": [1], "lp": "b"},
      {"kind": "npc", "at": [95, 60], "label": "斗士×2（夜）", "npc": [2], "lp": "l"},
      {"kind": "npc", "at": [18, 51], "label": "士兵", "npc": [0], "lp": "t"},
      {"kind": "npc", "at": [24, 53], "label": "登记员", "lp": "b"},
      {"kind": "gate", "at": [28, 50], "label": "报名后入场", "lp": "r", "note": "从登记员对话切换到下层斗场。"},
      {"kind": "boss", "at": [57, 21], "label": "斗场中央", "lp": "t", "note": "光第2章与班德拉姆交战，斗技大会之王支线与尤莉娜斯单挑。"},
      {"kind": "chest", "at": [12, 27], "tr": [0], "lp": "b", "note": "银箱在斗台西侧的平台。报名切入下层后，走西南火盆间的短阶到斗台外。"},
      {"kind": "hidden", "at": [14, 45], "tr": [1], "label": "活力石榴（大）", "lp": "t", "note": "上层观战区最西侧靠墙的绳栏旁。"},
      {"kind": "hidden", "at": [97, 56], "tr": [2], "label": "命中强化坚果", "lp": "t", "note": "上层观战区东端，武器防具店右边的墙角。"},
      {"kind": "npc", "at": [76, 56], "label": "懦弱的青年（夜）", "npc": [3], "lp": "t"},
      {"kind": "npc", "at": [12, 53], "label": "尤莉娜斯（支线后）", "npc": [4], "lp": "r"}
    ],
    "sources": [
      {"label": "123注销 · P31 11:04–11:35（东西两侧观战通道、柜台及报名）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=31&t=664"},
      {"label": "123注销 · P92 00:15–01:45（竞技场入口、青年与代赛）", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=92&t=15"},
      {"label": "哔哩哔哩 · 蒙特维斯、图书馆及地下竞技场路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "ArrPeeGeeZ · 蒙特维斯及地下竞技场", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-area_20.html"}
    ]
  },
  "forsaken_graveyard": {
    "theme": "ruins",
    "size": [100, 70],
    "note": "从蒙特维斯水井下梯，进门后可存档。存档点南面先分上下两路：从右侧绕上拱桥，向西过桥，再登短阶到烛台雕像；去墓地深处则沿入口正前方的石阶下行，穿过拱桥下方，继续沿烛光主路走到长椅。长椅东西两侧各有宝箱。继续往西南，墓道在废屋下方分为两条相通的路，进废屋爬梯，向左在二楼缺墙的木台上取箱。沿南侧墓道走到食梦者面前，击败后登弧形石阶取禁忌之剑。",
    "zones": [
      {"kind": "room", "rect": [58, 0, 11, 10], "label": "入口"},
      {"kind": "rock", "rect": [71, 16, 24, 12], "label": "墓群"},
      {"kind": "room", "rect": [48, 37, 34, 9], "label": "长椅区"},
      {"kind": "house", "rect": [7, 29, 15, 12], "label": "废屋"},
      {"kind": "room", "rect": [3, 54, 12, 13], "label": "最深处"}
    ],
    "paths": [
      {"kind": "ladder", "pts": [[64, 3], [64, 9]], "label": "水井梯子"},
      {"kind": "main", "pts": [[64, 9], [64, 17], [64, 21]], "label": "入口存档点到上下层分岔"},
      {"kind": "bridge", "pts": [[73, 25], [68, 27], [64, 27], [57, 27], [53, 26]], "label": "拱桥上层，过桥向西去烛台雕像", "route": {"from": "存档点南面的上层岔路", "to": "烛台雕像前的再诞之杯", "steps": ["从存档点往南，走右侧小路到拱桥的东端。", "横过拱桥往西，再登一小段石阶到雕像前。"], "sources": [{"label": "幻幻0v0 · P119 25:38–25:47（返回上层、过拱桥去雕像）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=119&t=1538"}]}},
      {"kind": "stairs", "pts": [[53, 26], [49, 26], [44, 23], [40, 20]], "label": "桥西短阶到烛台雕像", "smooth": false},
      {"kind": "main", "pts": [[64, 32], [71, 32], [78, 34]], "label": "拱桥下层往长椅的烛光主路"},
      {"kind": "stairs", "pts": [[78, 34], [78, 36], [68, 36], [68, 40]], "label": "下到长椅"},
      {"kind": "minor", "pts": [[68, 40], [85, 40], [85, 37]], "label": "长椅东侧"},
      {"kind": "minor", "pts": [[68, 40], [62, 40], [55, 40]], "label": "长椅西侧"},
      {"kind": "stairs", "pts": [[55, 40], [55, 36], [38, 36], [38, 40]], "label": "西侧北楼梯"},
      {"kind": "minor", "pts": [[19, 42], [29, 42], [34, 46], [62, 46], [62, 40]], "label": "西南墓道北段"},
      {"kind": "ladder", "pts": [[19, 38], [19, 32]], "label": "废屋内上楼梯子", "route": {"from": "西南废屋内", "to": "废屋二楼", "steps": ["从长椅区走向西南侧的废屋，从破墙缺口进屋。", "沿木梯上二楼，往左走到缺墙的木台开箱，再从原梯回到墓地主路。"], "sources": [{"label": "幻幻0v0 · P119 27:24–27:34（废屋木梯与火之精灵石）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=119&t=1644"}]}},
      {"kind": "main", "pts": [[62, 46], [51, 56], [30, 56], [24, 56], [19, 51], [19, 42], [19, 38]], "label": "西南墓道南段"},
      {"kind": "stairs", "pts": [[30, 56], [30, 66], [8, 66], [8, 60], [8, 55]], "label": "往食梦者，击败后登弧形石阶", "route": {"from": "墓地深处的弧形石阶", "to": "禁忌之剑", "steps": ["走到石阶前触发食梦者战斗。", "击败后登上弧形石阶，开顶端的金色箱子。"], "sources": [{"label": "幻幻0v0 · P119 34:53–35:02（战后上阶取禁忌之剑）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=119&t=2093"}]}},
      {"kind": "minor", "pts": [[64, 17], [71, 17], [71, 21], [78, 21], [78, 16], [87, 14], [93, 14]], "label": "存档点东侧墓道"},
      {"kind": "minor", "pts": [[19, 32], [12, 32], [12, 36]], "label": "废屋上层向左到木台"},
      {"kind": "minor", "pts": [[64, 21], [69, 24], [73, 25]], "label": "右侧上层小路接拱桥东端", "smooth": false},
      {"kind": "stairs", "pts": [[64, 21], [64, 27], [64, 32]], "label": "正前方下石阶，穿拱桥下方", "smooth": false, "route": {"from": "存档点南面的分岔", "to": "下层墓道", "steps": ["走前方两侧有烛火的石阶，向下从拱桥底下穿过。", "到桥下石阶的底部后，沿下层墓道往长椅区。"], "sources": [{"label": "幻幻0v0 · P119 25:09–25:13、26:16–26:24（过桥下的石阶）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=119&t=1509"}]}}
    ],
    "pois": [
      {"kind": "exit", "at": [64, 3], "to": "montwise", "label": "出口梯子（往蒙特维斯）", "lp": "l", "dir": "北"},
      {"kind": "save", "at": [64, 17], "label": "存档点", "lp": "r"},
      {"kind": "chest", "at": [44, 23], "tr": [0], "lp": "b"},
      {"kind": "landmark", "at": [40, 20], "label": "烛台雕像", "lp": "t"},
      {"kind": "landmark", "at": [68, 40], "label": "长椅", "lp": "t"},
      {"kind": "chest", "at": [85, 37], "tr": [1], "lp": "r"},
      {"kind": "chest", "at": [38, 40], "tr": [2], "lp": "b"},
      {"kind": "chest", "at": [12, 36], "tr": [3], "lp": "l"},
      {"kind": "boss", "at": [8, 60], "label": "食梦者", "lp": "r"},
      {"kind": "chest", "at": [8, 55], "tr": [4], "lp": "r", "note": "需击败食梦者。"}
    ],
    "crossings": [
      {"at": [64, 27], "over": 2, "under": 16, "drawBelow": true, "labelAt": [49, 30], "note": "石阶从桥下穿过"}
    ],
    "sources": [
      {"label": "幻幻0v0 · P119 24:47–25:13（水井梯、存档与桥下石阶）", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=119&t=1487"},
      {"label": "哔哩哔哩 · 无缘墓地路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "ArrPeeGeeZ · 无缘墓地：再诞之杯与墓道", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_22.html"}
    ]
  },
  "underground_laboratory": {
    "theme": "dungeon",
    "size": [100, 70],
    "note": "从图书馆暗门下到南侧入口。沿底层走廊往东，较远的侧室有14000叶。返回并在走廊折向北，再沿上方走廊向西，先经过放着两个噩梦瓶装的房间，再经过能从两扇门进出的侧室，从里面拿火之精灵石。靠西的存档点旁通向嵌合体战斗区，继续进入深处会遇到悲叹魔像。",
    "zones": [
      {"kind": "room", "rect": [52, 54, 12, 14], "label": "入口"},
      {"kind": "room", "rect": [86, 43, 9, 11]},
      {"kind": "room", "rect": [50, 31, 21, 9], "label": "两箱噩梦瓶装"},
      {"kind": "room", "rect": [27, 31, 18, 9], "label": "火之精灵石"},
      {"kind": "room", "rect": [12, 19, 15, 17], "label": "嵌合体战斗区"},
      {"kind": "room", "rect": [7, 6, 17, 12], "label": "最深处"}
    ],
    "paths": [
      {"kind": "main", "pts": [[58, 67], [58, 57], [77, 57]], "label": "入口走廊"},
      {"kind": "minor", "pts": [[77, 57], [83, 57], [91, 57], [95, 57]], "label": "往东侧两个小室"},
      {"kind": "main", "pts": [[77, 57], [77, 41], [69, 41]], "label": "折入北侧走廊"},
      {"kind": "minor", "pts": [[69, 41], [69, 35], [65, 35], [58, 35], [52, 35], [52, 41]], "label": "两个噩梦瓶装所在侧室"},
      {"kind": "minor", "pts": [[91, 57], [91, 49]], "label": "较东的小房间"},
      {"kind": "main", "pts": [[69, 41], [52, 41], [44, 41], [29, 41], [17, 41], [6, 41]], "label": "西向走廊"},
      {"kind": "main", "pts": [[17, 41], [17, 30], [17, 22], [17, 13]], "label": "嵌合体战斗区→最深处"},
      {"kind": "minor", "pts": [[44, 41], [44, 35], [40, 35], [29, 35]], "label": "进第一个门取火之精灵石", "route": {"from": "研究室西向走廊", "to": "双门侧室的宝箱", "steps": ["沿主路向西，经过放着两箱恶梦瓶的侧室。前面可见并排的两道石拱门。", "从第一扇门入内取火之精灵石（特大），可从另一扇门回到走廊。"], "sources": [{"label": "水子哥 · 11:25–11:48 拱门侧室和走廊", "url": "https://www.bilibili.com/video/BV1eK411h7Gy/?t=685"}, {"label": "Shy夏夏 · 地下研究室宝箱", "url": "https://www.gamersky.com/handbook/202302/1570550_120.shtml"}]}},
      {"kind": "minor", "pts": [[29, 35], [29, 41]], "label": "同室第二个门回主路"},
      {"kind": "minor", "pts": [[83, 57], [83, 53]], "label": "入口走廊较近的小室"}
    ],
    "pois": [
      {"kind": "exit", "at": [58, 67], "to": "montwise_library", "label": "入口（往图书馆）", "lp": "r", "dir": "南"},
      {"kind": "chest", "at": [91, 49], "tr": [0], "lp": "r"},
      {"kind": "chest", "at": [65, 35], "tr": [1], "label": "噩梦瓶装", "lp": "t"},
      {"kind": "chest", "at": [58, 35], "tr": [1], "label": "噩梦瓶装", "lp": "t"},
      {"kind": "landmark", "at": [69, 41], "label": "噩梦瓶装侧室入口", "lp": "r"},
      {"kind": "save", "at": [17, 41], "label": "存档点", "lp": "r"},
      {"kind": "danger", "at": [17, 30], "label": "嵌合体战", "lp": "l"},
      {"kind": "landmark", "at": [17, 22], "label": "往研究室深处", "lp": "r"},
      {"kind": "chest", "at": [40, 35], "tr": [2], "lp": "t"},
      {"kind": "boss", "at": [17, 13], "label": "悲叹魔像", "lp": "t"}
    ],
    "sources": [
      {"label": "水子哥 · 10:25–11:00 从大图书馆暗门到地下研究室", "url": "https://www.bilibili.com/video/BV1eK411h7Gy/?t=625"},
      {"label": "哔哩哔哩 · 地下研究室路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "ArrPeeGeeZ · 奥斯瓦尔德第四章", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_34.html"}
    ]
  }
});

OT2.addDetail("crestlands", {
  "abandoned_traverse": {
    "theme": "mountain",
    "size": [100, 54],
    "note": "从蒙特维斯东侧桥外入口沿路过存档点。第一个岔路向左取毒粉瓶，向右过父亲所在的石拱桥。过桥后往北到崖边取活力石榴，往南从左侧窄路绕到桥侧的岩台取守护者腰带。继续南下转东，在长石阶脚下的小洞窟取冰之精灵石。上阶后沿木栅栏往左，再上两段石阶到废教会门口。",
    "zones": [
      {"kind": "rock", "rect": [0, 22, 10, 10]},
      {"kind": "cliff", "rect": [41, 4, 7, 26]},
      {"kind": "rock", "rect": [51, 24, 13, 8]},
      {"kind": "room", "rect": [72, 31, 16, 8], "label": "小洞窟"},
      {"kind": "cliff", "rect": [68, 8, 16, 14]}
    ],
    "paths": [
      {"kind": "main", "pts": [[3, 41], [12, 41], [32, 41], [32, 24]], "label": "入口过存档点"},
      {"kind": "minor", "pts": [[32, 24], [21, 24]], "label": "第一个岔路左边"},
      {"kind": "bridge", "pts": [[32, 24], [38, 19], [55, 19]], "label": "遇见父亲的桥", "route": {"from": "入口后的第一处分岔", "to": "桥前宝箱", "steps": ["从蒙特维斯城东进入后沿山道向东再向北，直到看见右侧的桥。", "过桥前走左侧支路取箱，再回到桥上与父亲交谈。"], "sources": [{"label": "ArrPeeGeeZ · 斯洛妮第三章父亲篇", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_1.html"}]}},
      {"kind": "minor", "pts": [[55, 19], [55, 9], [49, 9]], "label": "过桥后向北"},
      {"kind": "main", "pts": [[55, 19], [55, 31], [55, 44], [80, 44], [85, 44]], "label": "过桥后沿主路向南"},
      {"kind": "minor", "pts": [[55, 31], [51, 31], [47, 31]], "label": "过桥后南下，往左绕到岩台"},
      {"kind": "minor", "pts": [[80, 44], [80, 36]], "label": "长石阶脚下左侧的小洞窟"},
      {"kind": "stairs", "pts": [[85, 44], [90, 34], [86, 25]], "smooth": false, "label": "上长石阶前往废教会",
        "route": {"from": "小洞窟旁", "to": "废教会", "steps": ["从小洞窟出来向右上长石阶。", "沿木栅栏往左绕过山肩，再上正前方的石阶。", "从门前平台向右上最后一小段石阶，走到教会门口。"], "sources": [{"label": "超高校级的喵士奇 · 实录 52:19–52:25、53:17–53:22", "url": "https://www.bilibili.com/video/BV1Fc411L7Kq/?t=3139"}, {"label": "超高校级的喵士奇 · 实录 54:35–54:44", "url": "https://www.bilibili.com/video/BV1Fc411L7Kq/?t=3275"}]}},
      {"kind": "minor", "pts": [[78, 13], [78, 9]], "label": "教会门外的崖边平台"},
      {"kind": "main", "pts": [[86, 25], [78, 25]], "label": "沿木栅栏向左绕"},
      {"kind": "stairs", "pts": [[78, 25], [78, 13]], "label": "走上门外平台"},
      {"kind": "stairs", "pts": [[78, 13], [90, 13]], "label": "向右上最后几级石阶到教会门口"}
    ],
    "pois": [
      {"kind": "exit", "at": [3, 41], "to": "montwise", "label": "往蒙特维斯", "lp": "t", "dir": "西"},
      {"kind": "exit", "at": [90, 13], "to": "abandoned_church", "label": "废教会", "lp": "l", "dir": "东"},
      {"kind": "chest", "at": [21, 24], "tr": [0], "lp": "r"},
      {"kind": "landmark", "at": [44, 19], "label": "与父亲对话处", "lp": "t"},
      {"kind": "chest", "at": [49, 9], "tr": [1], "lp": "r"},
      {"kind": "chest_red", "at": [47, 31], "tr": [2], "lp": "r", "note": "金色宝箱，在过桥后南下左侧的崖边岩台。"},
      {"kind": "chest", "at": [80, 36], "tr": [3], "lp": "t", "note": "南段长石阶脚下，左侧树后的小洞窟里。"},
      {"kind": "save", "at": [12, 41], "label": "存档点", "lp": "b"}
    ],
    "sources": [
      {"label": "超高校级的喵士奇 · 实录 46:32–46:44", "url": "https://www.bilibili.com/video/BV1Fc411L7Kq/?t=2792"},
      {"label": "超高校级的喵士奇 · 实录 50:24–50:34", "url": "https://www.bilibili.com/video/BV1Fc411L7Kq/?t=3024"},
      {"label": "哔哩哔哩 · 荒凉山道与废教会路线", "url": "https://www.bilibili.com/opus/788598902476505095"}
    ]
  },
  "abandoned_church": {
    "theme": "ruins",
    "size": [110, 55],
    "note": "进门先走底层，经过上二楼的楼梯，走到讲台右侧短阶。阶旁有全体治愈葡萄，上短阶绕到讲台背后取玄黑匕首。折回上二楼，沿回廊向东再下楼，朝楼梯左侧的拱窗走可取全体醒神李子。回到楼梯脚下向右，沿阶梯和走廊绕到绿植旁的存档点。沿蓝地毯向东，进下一处拱窗凹位取还魂橄榄，再往深处找父亲。",
    "zones": [
      {"kind": "room", "rect": [3, 39, 20, 11], "label": "入口"},
      {"kind": "room", "rect": [32, 24, 13, 16], "label": "讲台"},
      {"kind": "room", "rect": [22, 4, 41, 16], "label": "二楼回廊"},
      {"kind": "room", "rect": [60, 13, 25, 15]},
      {"kind": "room", "rect": [96, 34, 13, 10], "label": "最深处"}
    ],
    "paths": [
      {"kind": "main", "pts": [[3, 44], [22, 44]], "label": "入口右行"},
      {"kind": "main", "pts": [[22, 44], [35, 44]], "label": "略过二楼楼梯，直走底层"},
      {"kind": "main", "pts": [[35, 44], [35, 39]], "label": "讲台旁"},
      {"kind": "minor", "pts": [[35, 44], [35, 48], [42, 48]], "label": "讲台小楼梯旁"},
      {"kind": "stairs", "pts": [[35, 39], [39, 39], [42, 35]], "smooth": false, "label": "上讲台右侧短阶", "route": {"from": "底层讲台旁", "to": "讲台后方", "steps": ["进门走底层，经过通往二楼的长楼梯，继续向东。", "上讲台右侧短阶，沿右侧走过讲台，再转向左取玄黑匕首。"], "sources": [{"label": "超高校级的喵士奇 · 实录 56:28–56:36", "url": "https://www.bilibili.com/video/BV1Fc411L7Kq/?t=3388"}, {"label": "ArrPeeGeeZ · 斯洛妮第三章父亲篇", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough_1.html"}]}},
      {"kind": "stairs", "pts": [[22, 44], [22, 21], [29, 10]], "label": "上二楼"},
      {"kind": "main", "pts": [[29, 10], [46, 10], [53, 20]], "label": "二楼回廊"},
      {"kind": "stairs", "pts": [[53, 20], [53, 44]], "label": "下楼"},
      {"kind": "minor", "pts": [[53, 44], [48, 44], [47, 39], [48, 35]], "label": "下楼向左，再朝拱窗绕到全体醒神李子宝箱"},
      {"kind": "stairs", "pts": [[53, 44], [57, 44], [63, 39]], "smooth": false, "label": "走楼梯脚下右侧的斜阶去存档点",
        "route": {"from": "回廊东端楼梯脚下", "to": "绿植旁的存档点", "steps": ["从下楼处走右边的斜阶。", "到平台后往里上下一段阶梯，沿上层通道往右绕。", "从东端的斜阶下楼，沿蓝地毯走到绿植旁的存档点。"], "sources": [{"label": "超高校级的喵士奇 · 实录 61:07–61:17", "url": "https://www.bilibili.com/video/BV1Fc411L7Kq/?t=3667"}, {"label": "超高校级的喵士奇 · 实录 62:16–62:25", "url": "https://www.bilibili.com/video/BV1Fc411L7Kq/?t=3736"}, {"label": "超高校级的喵士奇 · 实录 64:32–64:48", "url": "https://www.bilibili.com/video/BV1Fc411L7Kq/?t=3872"}]}},
      {"kind": "minor", "pts": [[82, 40], [95, 40], [95, 34]], "label": "沿蓝地毯向东，进拱窗前的凹位取箱"},
      {"kind": "main", "pts": [[95, 40], [105, 40]], "label": "往最深处"},
      {"kind": "minor", "pts": [[42, 35], [42, 27], [36, 27]], "label": "从讲台右侧绕到背后取玄黑匕首"},
      {"kind": "stairs", "pts": [[63, 39], [63, 19]], "label": "走过平台，沿阶梯往里上"},
      {"kind": "main", "pts": [[63, 19], [82, 19], [82, 30]], "label": "沿上层通道向东绕"},
      {"kind": "stairs", "pts": [[82, 30], [70, 34]], "label": "从通道东端沿斜阶下楼"},
      {"kind": "main", "pts": [[70, 34], [72, 40], [82, 40]], "label": "下楼后沿蓝地毯往右到存档点"}
    ],
    "pois": [
      {"kind": "exit", "at": [3, 44], "to": "abandoned_traverse", "label": "入口", "lp": "r", "dir": "西"},
      {"kind": "landmark", "at": [35, 33], "label": "讲台", "lp": "l"},
      {"kind": "stairs", "at": [22, 44], "label": "通往二楼的楼梯", "lp": "t"},
      {"kind": "chest", "at": [42, 48], "tr": [0], "lp": "r"},
      {"kind": "chest_red", "at": [36, 27], "tr": [1], "lp": "l", "note": "沿讲台右侧的短阶上去，再绕到讲台后。"},
      {"kind": "chest", "at": [48, 35], "tr": [2], "lp": "t", "note": "从二楼回廊东端下楼，向左再向内拐到拱窗前。"},
      {"kind": "landmark", "at": [40, 10], "label": "上层回廊", "lp": "t"},
      {"kind": "save", "at": [82, 40], "label": "存档点", "lp": "b", "note": "斜阶下层走廊的绿植旁。"},
      {"kind": "chest", "at": [95, 34], "tr": [3], "lp": "t", "note": "存档点后沿蓝地毯向东，宝箱在拱窗下的凹位。"},
      {"kind": "boss", "at": [105, 40], "label": "父亲", "lp": "t"}
    ],
    "sources": [
      {"label": "超高校级的喵士奇 · 实录 54:54–55:02、56:28–56:36", "url": "https://www.bilibili.com/video/BV1Fc411L7Kq/?t=3294"},
      {"label": "超高校级的喵士奇 · 实录 58:32–58:41", "url": "https://www.bilibili.com/video/BV1Fc411L7Kq/?t=3512"},
      {"label": "超高校级的喵士奇 · 实录 64:32–64:48", "url": "https://www.bilibili.com/video/BV1Fc411L7Kq/?t=3872"},
      {"label": "哔哩哔哩 · 荒凉山道与废教会路线", "url": "https://www.bilibili.com/opus/788598902476505095"}
    ]
  },
  "western_merry_hills_pass": {
    "theme": "mountain",
    "size": [100, 70],
    "note": "从西北入口下石阶，东侧短路通治愈葡萄（大）。沿主路南下过木桥，再上石阶，进北侧岩拱，绕到下崖台后爬木梯取日纹之盾。原路折回，过第二座石桥后，南侧低台有睡眠治疗药草，北侧石阶通城外存档点。往绿篷方向走，向西取熟睡草；继续过红白篷，绕到梯口下到异国刺客所在低台。",
    "zones": [
      {"kind": "cliff", "poly": [[31, 43], [38, 43], [43, 46], [43, 57], [38, 69], [30, 69], [29, 55]]},
      {"kind": "cliff", "poly": [[60, 45], [65, 42], [70, 43], [71, 47], [71, 56], [68, 68], [59, 69], [59, 54]]},
      {"kind": "room", "rect": [31, 11, 17, 18]},
      {"kind": "cliff", "poly": [[64, 0], [100, 0], [100, 18], [80, 16], [68, 8]]},
      {"kind": "grass", "rect": [76, 50, 20, 14]}
    ],
    "paths": [
      {"kind": "main", "pts": [[6, 15], [6, 20]], "label": "西北入口"},
      {"kind": "minor", "pts": [[6, 29], [13, 29], [13, 24]], "label": "向东绕至治愈葡萄（大）"},
      {"kind": "minor", "pts": [[34, 49], [40, 49]], "label": "第一座桥旁的短路（据手绘）"},
      {"kind": "bridge", "pts": [[34, 49], [34, 40]], "label": "第一座木桥"},
      {"kind": "minor", "pts": [[45, 31], [45, 24], [45, 21], [41, 21], [41, 27], [34, 27], [34, 24], [38, 24]], "label": "岩拱及下崖台步道"},
      {"kind": "ladder", "pts": [[38, 24], [38, 17]], "label": "通往日纹之盾的木梯", "route": {"from": "北侧岩拱下方的崖台", "to": "日纹之盾宝箱", "steps": ["过第一座木桥后上石阶，从北侧岩拱进入，绕岩壁到下崖台。", "从下崖台爬木梯，再走上层短路开箱。取完原路回到石阶顶的岔口。"], "sources": [{"label": "幻幻OvO · P81 岩拱、下崖台与木梯 4:16–4:30", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=81&t=256"}, {"label": "Neoseeker · 西梅里希尔斯山道", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Western_Merry_Hills_Pass"}]}},
      {"kind": "minor", "pts": [[76, 42], [80, 40]], "label": "梯底低台至异国刺客"},
      {"kind": "main", "pts": [[45, 31], [49, 31], [49, 49], [59, 49]]},
      {"kind": "bridge", "pts": [[59, 49], [72, 49]], "label": "横跨雾谷的第二座石桥"},
      {"kind": "minor", "pts": [[72, 49], [72, 53], [79, 57], [85, 57]], "label": "第二座桥东端折向南侧低台"},
      {"kind": "stairs", "pts": [[72, 49], [78, 46], [88, 40], [88, 32]], "label": "桥东沿阶上城外存档点"},
      {"kind": "minor", "pts": [[88, 32], [88, 26], [82, 26]], "label": "绿篷西侧的熟睡草短路"},
      {"kind": "ladder", "pts": [[72, 28], [76, 42]], "label": "城外北侧木梯", "route": {"from": "城外北侧崖台", "to": "异国刺客所在低处", "steps": ["从梅里希尔斯西口出城，在存档点旁转向摊位北侧。", "经过绿篷后继续朝红白篷方向走，绕到崖边木梯。", "下梯后沿低台短路到尽头，夜间与刺客交谈开战。"], "sources": [{"label": "鎖屏怪 · P60 城外下梯与夜间刺客 21:16–22:20", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=60&t=1276"}, {"label": "Gameranx · 夜间异国刺客", "url": "https://gameranx.com/features/id/455423/article/octopath-traveler-2-how-to-unlock-foreign-assassin-most-powerful-hired-help-upgrade-location/"}]}},
      {"kind": "minor", "pts": [[88, 26], [88, 20], [80, 22], [76, 22], [72, 28]], "label": "经过红白篷绕往崖边梯口"},
      {"kind": "stairs", "pts": [[34, 40], [39, 40], [45, 31]], "label": "木桥后上行石阶"},
      {"kind": "minor", "pts": [[38, 17], [38, 13], [42, 13]], "label": "上层崖台的日纹之盾短路"},
      {"kind": "main", "pts": [[88, 32], [97, 26]], "label": "城外存档点至梅里希尔斯西口"},
      {"kind": "stairs", "pts": [[6, 20], [6, 29]], "label": "入口向南的石阶"},
      {"kind": "main", "pts": [[6, 29], [6, 49], [34, 49]], "label": "沿崖下行至第一座木桥"}
    ],
    "pois": [
      {"kind": "exit", "at": [6, 15], "to": "western_montwise_pass", "label": "往西蒙特维斯山道", "lp": "r", "dir": "西北"},
      {"kind": "exit", "at": [97, 26], "to": "merry_hills", "label": "往梅里希尔斯", "lp": "b", "dir": "东"},
      {"kind": "chest", "at": [13, 24], "tr": [0], "lp": "r"},
      {"kind": "chest", "at": [42, 13], "tr": [1], "lp": "r"},
      {"kind": "boss", "at": [80, 40], "label": "异国刺客（夜）", "lp": "t", "note": "夜间从存档点往绿篷一侧，过红白篷绕到木梯，下梯后沿低台走到尽头，与一名刺客交谈后迎战四人。"},
      {"kind": "chest", "at": [85, 57], "tr": [2], "lp": "r"},
      {"kind": "shop", "at": [90, 35], "label": "路边摊位", "lp": "b"},
      {"kind": "chest", "at": [82, 26], "tr": [3], "lp": "r"},
      {"kind": "save", "at": [88, 32], "label": "城门外存档点", "lp": "t"}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 克里斯特兰多路网", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "幻幻OvO · P81 入口石阶、葡萄与木桥 1:57–2:24", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=81&t=117"},
      {"label": "幻幻OvO · P81 岩拱、下崖台与木梯 4:16–4:30", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=81&t=256"},
      {"label": "幻幻OvO · P81 第二座桥及南侧药草 5:36–5:43", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=81&t=336"},
      {"label": "幻幻OvO · P81 城外存档点、熟睡草与梯口 7:07–7:42", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=81&t=427"},
      {"label": "鎖屏怪 · P60 城外下梯与夜间刺客 21:16–22:20", "url": "https://www.bilibili.com/video/BV13N411m7ud/?p=60&t=1276"}
    ]
  },
  "merry_hills": {
    "theme": "town",
    "size": [100, 70],
    "note": "从西南入口上坡进入南侧主街。主街分成东西两路，经旅馆、商店和酒馆围成一圈；从酒馆过高桥往西可进北边房屋。通往祭殿的北侧通道从高桥下经过，前往祭殿可沿主街中段直接北行。",
    "zones": [
      {"kind": "building", "rect": [57, 47, 13, 7], "label": "旅馆"},
      {"kind": "building", "rect": [78, 16, 15, 8], "label": "酒馆"},
      {"kind": "house", "rect": [8, 11, 15, 9]},
      {"kind": "building", "rect": [84, 41, 14, 9]},
      {"kind": "house", "rect": [6, 26, 9, 8]},
      {"kind": "plaza", "circle": [30, 49, 5]},
      {"kind": "house", "rect": [48, 9, 7, 8]}
    ],
    "paths": [
      {"kind": "main", "pts": [[3, 66], [24, 61], [24, 51], [30, 51], [51, 51]], "label": "西南入口及主街"},
      {"kind": "main", "pts": [[51, 51], [63, 51], [72, 51], [87, 43], [95, 43]], "label": "主街东段"},
      {"kind": "main", "pts": [[51, 51], [51, 40], [51, 33], [51, 28]], "label": "中央北行通道"},
      {"kind": "main", "pts": [[51, 28], [51, 22], [51, 16]], "label": "通道穿过高桥下方", "route": {"from": "主街中央通道", "to": "祭殿方向的巷口", "steps": ["从主街中段向北，沿地面通道从高桥下穿过。", "继续往北即可前往祭殿入口。"], "sources": [{"label": "幻幻OvO · P103 中央通道从高桥下往祭殿 20:28–20:37", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=103&t=1228"}, {"label": "哔哩哔哩 · 梅里希尔斯路线", "url": "https://www.bilibili.com/opus/788598902476505095"}]}},
      {"kind": "minor", "pts": [[51, 16], [51, 13], [51, 8], [51, 4]], "label": "往祭殿入口"},
      {"kind": "minor", "pts": [[51, 13], [46, 13]], "label": "祭殿入口前"},
      {"kind": "stairs", "pts": [[30, 51], [30, 47], [25, 47], [14, 36], [14, 29]], "label": "西侧楼梯"},
      {"kind": "minor", "pts": [[63, 51], [63, 47]], "label": "往旅馆"},
      {"kind": "stairs", "pts": [[87, 43], [87, 40], [87, 35], [87, 26], [87, 23]], "label": "沿东侧主街上到酒馆"},
      {"kind": "bridge", "pts": [[87, 26], [72, 26], [65, 22], [51, 22], [34, 22], [29, 26], [14, 26]], "label": "主街上方的桥", "route": {"from": "酒馆一侧的高处", "to": "跨过主街的桥西端", "steps": ["从旅馆旁的街道往北上楼，到酒馆一侧的高处。", "在这里向西过桥；支线「莱拉的新篇章」要找的莱拉在横跨主街的桥上。"], "sources": [{"label": "幻幻OvO · P103 高桥及桥端房屋 20:00–20:14", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=103&t=1200"}, {"label": "ArrPeeGeeZ · 纹之地支线", "url": "https://www.arrpeegeez.com/2023/03/octopath-traveler-ii-walkthrough-side_26.html"}]}},
      {"kind": "minor", "pts": [[14, 26], [14, 21], [14, 18]], "label": "北侧房屋"},
      {"kind": "minor", "pts": [[51, 33], [57, 33]], "label": "主街北段东侧"},
      {"kind": "minor", "pts": [[14, 36], [7, 36], [7, 32]], "label": "西侧小巷"},
      {"kind": "minor", "pts": [[87, 40], [79, 40], [79, 36]], "label": "酒馆旁小巷"},
      {"kind": "minor", "pts": [[87, 43], [90, 45], [90, 48]], "label": "武器防具店"},
      {"kind": "minor", "pts": [[95, 43], [95, 40]], "label": "道具店"},
      {"kind": "main", "pts": [[14, 29], [14, 26]], "label": "西侧街道接高桥"}
    ],
    "pois": [
      {"kind": "exit", "at": [3, 66], "to": "western_merry_hills_pass", "label": "西口", "lp": "t", "dir": "西南"},
      {"kind": "exit", "at": [51, 4], "to": "merry_hills_shrine_entrance", "label": "往祭殿入口", "lp": "r", "dir": "北"},
      {"kind": "npc", "at": [24, 57], "label": "卖面包的少女", "lp": "t"},
      {"kind": "npc", "at": [25, 53], "label": "商人（绿帽）", "npc": [0], "lp": "b"},
      {"kind": "npc", "at": [28, 53], "label": "女性（疾风斗篷）", "npc": [1], "lp": "r"},
      {"kind": "npc", "at": [33, 53], "label": "女性（暴风护符）", "npc": [2], "lp": "b"},
      {"kind": "hidden", "at": [14, 29], "tr": [3], "lp": "r"},
      {"kind": "hidden", "at": [7, 32], "tr": [2], "lp": "l", "note": "需向戴软呢帽男子北侧的老人探听，位置为示意。"},
      {"kind": "inn", "at": [63, 47], "label": "旅馆", "lp": "b"},
      {"kind": "tavern", "at": [87, 23], "label": "酒馆", "lp": "t"},
      {"kind": "npc", "at": [87, 26], "label": "酒馆外女性", "npc": [6], "lp": "r"},
      {"kind": "chest", "at": [14, 18], "tr": [0], "lp": "l"},
      {"kind": "npc", "at": [51, 33], "label": "男子（士兵前）", "npc": [4], "lp": "l"},
      {"kind": "npc", "at": [57, 33], "label": "诗人", "npc": [3], "lp": "r"},
      {"kind": "npc", "at": [51, 28], "label": "士兵", "npc": [5], "lp": "r"},
      {"kind": "npc", "at": [51, 8], "label": "莱拉（通关后）", "npc": [7], "lp": "l"},
      {"kind": "hidden", "at": [79, 36], "tr": [4], "lp": "r"},
      {"kind": "chest", "at": [46, 13], "tr": [1], "lp": "l"},
      {"kind": "weapon", "at": [90, 48], "label": "武器防具店", "lp": "b"},
      {"kind": "item", "at": [95, 40], "label": "道具店", "lp": "b"},
      {"kind": "npc", "at": [63, 51], "label": "尤吉斯（旅店前）", "lp": "t", "note": "支线「未了的爱」：从斯托姆黑尔的开朗男子处得知去向，用带人同行的地图指令带他回去；相对位置示意。"},
      {"kind": "npc", "at": [58, 22], "label": "桥上的莱拉（剧情后）", "lp": "t", "note": "首次交谈并比赛失利后，到主街上方的桥再次与她交谈。相对位置示意。"},
      {"kind": "save", "at": [30, 47], "label": "存档点", "lp": "r"}
    ],
    "crossings": [
      {"at": [51, 22], "labelAt": [56, 27], "over": 9, "under": 3, "drawBelow": true, "note": "高桥跨过北行通道"}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 梅里希尔斯路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "幻幻OvO · P103 中央通道从高桥下往祭殿 20:28–20:37", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=103&t=1228"}
    ]
  },
  "merry_hills_shrine_entrance": {
    "theme": "town",
    "size": [100, 70],
    "note": "从梅里希尔斯北行进入下层广场，沿中央圆弧阶到上层。继续向北上祭殿门前石阶。上层向西经短阶抵临崖平台，折向南侧火盆旁可取2700叶。上层向东，在旗柱西侧折向北，绕到红树旁的体力项链宝箱和年轻收藏家。",
    "zones": [
      {"kind": "plaza", "circle": [51, 46, 12]},
      {"kind": "building", "rect": [42, 0, 18, 7], "label": "乌尔斯特拉祭殿"},
      {"kind": "garden", "rect": [7, 26, 14, 14]},
      {"kind": "garden", "rect": [80, 27, 16, 10]}
    ],
    "paths": [
      {"kind": "main", "pts": [[51, 66], [51, 55], [51, 48]], "label": "从梅里希尔斯至下层广场"},
      {"kind": "main", "pts": [[51, 38], [51, 29], [51, 23], [51, 12]], "label": "上层广场北行至祭殿门前"},
      {"kind": "minor", "pts": [[51, 38], [19, 38], [19, 34]], "label": "上层广场西侧"},
      {"kind": "minor", "pts": [[7, 35], [13, 33]], "label": "西侧平台的隐藏物"},
      {"kind": "stairs", "pts": [[19, 38], [17, 46]], "label": "从上层西侧下到观众区", "route": {"from": "上层广场西侧", "to": "下层观众区", "steps": ["沿上层广场向西，从西侧台阶下到观众区。"], "sources": [{"label": "幻幻OvO · P103 中央圆弧阶及西侧下层 47:34–47:44", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=103&t=2854"}]}},
      {"kind": "minor", "pts": [[51, 38], [77, 38], [80, 38], [80, 21], [84, 14], [87, 14], [93, 14]], "label": "绕旗柱往东北角", "route": {"from": "祭殿入口上层广场", "to": "年轻收藏家所在的东北角", "steps": ["从下层广场上圆弧阶，到上层后向东。", "在旗柱西侧向北，绕过旗柱往东，到红树旁找年轻收藏家。"], "sources": [{"label": "幻幻OvO · P103 经旗柱转至红树与收藏家 32:51–33:02", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=103&t=1971"}, {"label": "GameLuster · 神秘的箱子", "url": "https://gameluster.com/octopath-traveler-2-mysterious-box-side-story-quest-guide/"}]}},
      {"kind": "minor", "pts": [[87, 14], [87, 10]], "label": "红树与巨柱之间的宝箱"},
      {"kind": "minor", "pts": [[51, 29], [64, 29], [69, 29]], "label": "广场右侧"},
      {"kind": "minor", "pts": [[51, 23], [39, 23]], "label": "中央广场西侧人物"},
      {"kind": "stairs", "pts": [[51, 48], [51, 38]], "label": "中央圆弧阶"},
      {"kind": "stairs", "pts": [[51, 12], [51, 4]], "label": "祭殿大门前石阶"},
      {"kind": "stairs", "pts": [[19, 34], [15, 28], [12, 28]], "label": "往西侧崖边平台的短阶", "badgeAt": [17, 31]},
      {"kind": "minor", "pts": [[12, 28], [7, 28], [7, 35], [7, 43]], "label": "火盆旁折向南侧宝箱"}
    ],
    "pois": [
      {"kind": "exit", "at": [51, 66], "to": "merry_hills", "label": "往梅里希尔斯", "lp": "l", "dir": "南"},
      {"kind": "exit", "at": [51, 4], "to": "shrine_of_ulsterra", "label": "乌尔斯特拉祭殿", "lp": "b", "dir": "北"},
      {"kind": "npc", "at": [51, 55], "label": "入口NPC", "npc": [0], "lp": "b"},
      {"kind": "npc", "at": [7, 35], "label": "白天的女性", "lp": "l"},
      {"kind": "hidden", "at": [13, 33], "tr": [2], "lp": "l"},
      {"kind": "chest", "at": [7, 43], "tr": [0], "lp": "b"},
      {"kind": "npc", "at": [19, 38], "label": "歌手×2（夜）", "npc": [1], "lp": "b"},
      {"kind": "npc", "at": [12, 29], "label": "男子（夜）", "npc": [3], "lp": "t"},
      {"kind": "landmark", "at": [39, 23], "label": "钢琴", "lp": "l"},
      {"kind": "landmark", "at": [64, 29], "label": "人体雕像", "lp": "r"},
      {"kind": "npc", "at": [64, 27], "label": "观众（夜）", "npc": [2], "lp": "t"},
      {"kind": "npc", "at": [69, 29], "label": "舞者（夜）", "npc": [4], "lp": "r"},
      {"kind": "npc", "at": [51, 12], "label": "乐师", "npc": [5], "lp": "l"},
      {"kind": "npc", "at": [93, 14], "label": "年轻收藏家", "npc": [6], "lp": "l"},
      {"kind": "chest", "at": [87, 10], "tr": [1], "lp": "t"},
      {"kind": "hidden", "at": [89, 14], "tr": [3], "lp": "b"},
      {"kind": "npc", "at": [80, 38], "label": "逃跑的评审", "lp": "l", "note": "「莱拉的新篇章」最终目标；用突袭／挑战／挑衅／安抚等方式击倒。相对位置示意。"}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 梅里希尔斯与祭殿前路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "幻幻OvO · P103 西侧短阶及崖边宝箱 31:16–31:55", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=103&t=1876"},
      {"label": "幻幻OvO · P103 祭殿正阶 32:44–32:50", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=103&t=1964"},
      {"label": "幻幻OvO · P103 经旗柱转至红树与收藏家 32:51–33:02", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=103&t=1971"},
      {"label": "幻幻OvO · P103 红树与巨柱间的东北宝箱 33:32–33:55", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=103&t=2012"},
      {"label": "幻幻OvO · P103 中央圆弧阶及西侧下层 47:34–47:44", "url": "https://www.bilibili.com/video/BV1sX4y1Q7pL/?p=103&t=2854"}
    ]
  },
  "shrine_of_ulsterra": {
    "theme": "ruins",
    "size": [100, 70],
    "note": "从南边进祭殿。最左侧拱门下楼到藏有回春果酱的区域，再穿右侧墙壁的暗道可取元素增幅器。正路向北到柱列与存档点；华丽的演出服在两处舞台入口之间。柱列往右进入环形小路，沿梯子上到横跨观众席的高桥，走到西端取血染的匕首。",
    "zones": [
      {"kind": "room", "rect": [37, 55, 27, 12], "label": "入口大厅"},
      {"kind": "room", "rect": [14, 39, 13, 17], "label": "左侧拱门"},
      {"kind": "deck", "rect": [14, 43, 72, 7], "label": "观众席上方"},
      {"kind": "room", "rect": [37, 7, 25, 11], "label": "舞台入口"},
      {"kind": "room", "rect": [67, 41, 10, 6], "label": "暗道尽头"}
    ],
    "paths": [
      {"kind": "main", "pts": [[50, 67], [50, 59], [50, 48], [50, 42], [50, 30], [50, 23]], "label": "北行至柱列"},
      {"kind": "stairs", "pts": [[50, 59], [22, 59], [22, 48], [22, 45], [22, 33]], "label": "最左侧拱门下楼梯取回春果酱"},
      {"kind": "hidden", "pts": [[22, 33], [50, 33], [69, 33], [69, 43]], "label": "果酱宝箱右侧墙壁隐藏通道", "route": {"from": "地下回春果酱宝箱", "to": "右墙后的暗道尽头", "steps": ["从入口最左侧的拱门下楼，找到回春果酱宝箱。", "贴着宝箱右侧的墙往东走入暗道，尽头有第二只宝箱。"], "sources": [{"label": "Neoseeker · 阿格妮娅第五章", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Chapter_5_Agnea"}]}},
      {"kind": "main", "pts": [[50, 23], [50, 17], [50, 13]], "label": "通往舞台的分岔"},
      {"kind": "main", "pts": [[50, 17], [36, 17]], "label": "左侧通道"},
      {"kind": "stairs", "pts": [[50, 17], [65, 17]], "label": "右侧通道"},
      {"kind": "minor", "pts": [[50, 13], [50, 10]], "label": "两处入口之间"},
      {"kind": "minor", "pts": [[50, 23], [76, 23], [76, 48], [76, 56]], "label": "柱列处右转"},
      {"kind": "minor", "pts": [[76, 56], [87, 56]], "label": "往右端梯子"},
      {"kind": "ladder", "pts": [[87, 56], [87, 48]], "label": "通往上层桥的梯子", "route": {"from": "祭殿存档点右侧", "to": "血染的匕首红箱", "steps": ["从存档点往右绕行到梯脚，爬梯上观众席上方的横桥。", "沿桥向西走到头，在柱子前开红箱。"], "sources": [{"label": "实录 · 18:24–18:40 爬梯、过横桥、开红箱", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=53&t=1104"}]}},
      {"kind": "bridge", "pts": [[87, 48], [76, 48], [50, 48], [22, 48], [12, 48], [12, 42]], "label": "观众席上方的桥"},
      {"kind": "minor", "pts": [[50, 42], [36, 42], [36, 51], [22, 51]], "label": "北侧拱门连回西侧通道"}
    ],
    "pois": [
      {"kind": "exit", "at": [50, 67], "to": "merry_hills_shrine_entrance", "label": "入口", "lp": "r", "dir": "南"},
      {"kind": "landmark", "at": [22, 59], "label": "最左侧拱门（下楼梯）", "lp": "r"},
      {"kind": "chest", "at": [22, 33], "tr": [0], "lp": "b"},
      {"kind": "chest", "at": [69, 43], "tr": [1], "lp": "r"},
      {"kind": "landmark", "at": [50, 23], "label": "北侧柱列", "lp": "l"},
      {"kind": "save", "at": [50, 20], "label": "存档点", "lp": "r"},
      {"kind": "chest_red", "at": [50, 10], "tr": [2], "lp": "t", "note": "红箱在两道弧形台阶之间的墙龛内。"},
      {"kind": "exit", "at": [65, 17], "to": "stage_of_the_moon_and_sun", "label": "往舞台（右侧）", "lp": "t", "dir": "北"},
      {"kind": "landmark", "at": [87, 56], "label": "梯子（往观众席上方的桥）", "lp": "l"},
      {"kind": "chest_red", "at": [12, 42], "tr": [3], "lp": "l"},
      {"kind": "exit", "at": [36, 17], "to": "stage_of_the_moon_and_sun", "label": "往舞台（左侧）", "lp": "t", "dir": "北"}
    ],
    "crossings": [
      {"at": [76, 48], "labelAt": [80, 41], "over": 10, "under": 7, "drawBelow": true, "note": "桥下：柱列小路"},
      {"at": [50, 48], "labelAt": [54, 54], "over": 10, "under": 0, "drawBelow": true, "note": "桥下：入口正路"},
      {"at": [22, 48], "labelAt": [27, 55], "over": 10, "under": 1, "drawBelow": true, "note": "桥下：西侧拱门"},
      {"at": [50, 33], "labelAt": [55, 29], "over": 0, "under": 2, "drawBelow": true, "note": "正路下：隐蔽暗道"}
    ],
    "sources": [
      {"label": "水子哥 · 20:50–22:12 祭殿拱门、弧形阶梯及华丽的演出服", "url": "https://www.bilibili.com/video/BV1mZ421B7rj/?t=1250"},
      {"label": "哔哩哔哩 · 乌尔斯特拉祭殿与日月舞台路线", "url": "https://www.bilibili.com/opus/788598902476505095"},
      {"label": "Neoseeker · 阿格妮娅第五章", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Chapter_5_Agnea"}
    ]
  },
  "stage_of_the_moon_and_sun": {
    "theme": "dungeon",
    "size": [100, 70],
    "note": "从祭殿两侧的入口进日月舞台，沿看台边的阶梯上到后台平台。向北沿灯带之间的长桥走向圆形主舞台。继续沿台阶登台，与多尔西妮娅连战两场。上台前可沿横廊去东侧柱子后的 24000 叶宝箱。",
    "zones": [
      {"kind": "room", "rect": [8, 32, 82, 11], "label": "后台横廊"},
      {"kind": "deck", "circle": [57, 14, 13], "label": "圆形舞台"},
      {"kind": "rock", "rect": [88, 41, 3, 4]}
    ],
    "paths": [
      {"kind": "main", "pts": [[18, 55], [10, 55], [10, 40], [50, 40]], "label": "左侧入口及看台边台阶", "route": {"from": "祭殿左侧台阶", "to": "舞台前侧的入口平台", "steps": ["从祭殿换景，再沿看台边的阶梯上到挂红旗的平台。", "沿灯带之间的长桥向北，接通圆形舞台边的阶梯。"], "sources": [{"label": "水子哥 · 22:12–22:20 日月舞台换景与看台阶梯", "url": "https://www.bilibili.com/video/BV1mZ421B7rj/?t=1332"}, {"label": "实录 · 22:04–22:22 越过长桥登台", "url": "https://www.bilibili.com/video/BV1bb411Q72o/?p=53&t=1324"}]}},
      {"kind": "main", "pts": [[78, 55], [88, 55], [88, 40], [50, 40]], "label": "右侧入口"},
      {"kind": "stairs", "pts": [[50, 40], [50, 31]], "label": "上台"},
      {"kind": "bridge", "pts": [[50, 31], [50, 26], [50, 17]], "label": "灯带之间的舞台长桥"},
      {"kind": "minor", "pts": [[50, 40], [72, 40], [88, 40]], "label": "舞台南侧横廊"},
      {"kind": "minor", "pts": [[88, 40], [93, 44]], "label": "右端外侧"},
      {"kind": "minor", "pts": [[88, 55], [91, 52]], "label": "右侧柱廊"},
      {"kind": "minor", "pts": [[93, 44], [95, 46]], "label": "柱子后方", "route": {"from": "舞台东侧", "to": "柱子后方宝箱", "steps": ["上台前从舞台南侧绕到画面右边，沿柱廊走。", "检查柱子背后的宝箱取得 24000 叶，再回到上台的阶梯。"], "sources": [{"label": "Neoseeker · 阿格妮娅第五章", "url": "https://www.neoseeker.com/octopath-traveler-ii/walkthrough/Chapter_5_Agnea"}, {"label": "AppMedia · 日月舞台宝箱", "url": "https://appmedia.jp/octopathtraveler2/76626644"}]}},
      {"kind": "stairs", "pts": [[50, 17], [68, 12], [68, 8], [55, 8], [49, 8]], "label": "沿外侧阶梯登上圆形舞台"}
    ],
    "pois": [
      {"kind": "exit", "at": [18, 55], "to": "shrine_of_ulsterra", "label": "回乌尔斯特拉祭殿", "lp": "t", "dir": "南"},
      {"kind": "save", "at": [50, 26], "label": "存档点", "lp": "b"},
      {"kind": "landmark", "at": [50, 33], "label": "舞台台阶", "lp": "t"},
      {"kind": "boss", "at": [55, 8], "label": "多尔西妮娅（第一战）", "lp": "t"},
      {"kind": "boss", "at": [49, 8], "label": "巨星 多尔西妮娅（第二战）", "lp": "l"},
      {"kind": "landmark", "at": [93, 44], "label": "右侧柱子", "lp": "l"},
      {"kind": "landmark", "at": [50, 40], "label": "上台前岔路", "lp": "b"},
      {"kind": "landmark", "at": [72, 40], "label": "舞台南侧", "lp": "t"},
      {"kind": "landmark", "at": [88, 40], "label": "地图右侧", "lp": "t"},
      {"kind": "chest", "at": [95, 46], "tr": [0], "lp": "b"},
      {"kind": "exit", "at": [78, 55], "to": "shrine_of_ulsterra", "label": "回乌尔斯特拉祭殿（右侧）", "lp": "t", "dir": "南"}
    ],
    "sources": [
      {"label": "哔哩哔哩 · 日月舞台路线", "url": "https://www.bilibili.com/opus/788598902476505095"}
    ]
  }
});
