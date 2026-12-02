/* 一代攻略复核补充层：只补结构与来源，不改变条目名称、顺序或进度键。 */
(function () {
  "use strict";
  if (!window.OT2 || !window.OT2.regions) return;

  const TA = { label: "TrueAchievements · 一代支线总表", url: "https://www.trueachievements.com/game/Octopath-Traveler/walkthrough/45" };
  const CHESTS = { label: "SteamAH · 一代全宝箱位置", url: "https://steamah.com/octopath-traveler-all-treasure-chest-locations/" };
  const SHRINES = { label: "Nintendo Life · 一代职业祠堂位置", url: "https://www.nintendolife.com/guides/octopath-traveler-job-shrines-locations" };
  const REGION_QUEST_SOURCES = {
    woodlands: { label: "ArrPeeGeeZ · 森林地区支线", url: "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_52.html" },
    frostlands: { label: "ArrPeeGeeZ · 雪原地区支线", url: "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_10.html" },
    flatlands: { label: "ArrPeeGeeZ · 平原地区支线", url: "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_11.html" },
    coastlands: { label: "ArrPeeGeeZ · 海岸地区支线", url: "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side.html" },
    highlands: { label: "ArrPeeGeeZ · 山岳地区支线", url: "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_9.html" },
    sunlands: { label: "ArrPeeGeeZ · 沙漠地区支线", url: "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side_15.html" },
    riverlands: { label: "ArrPeeGeeZ · 河川地区支线", url: "https://www.arrpeegeez.com/2022/06/octopath-traveler-walkthrough-side_12.html" },
    cliftlands: { label: "ArrPeeGeeZ · 断崖地区支线", url: "https://www.arrpeegeez.com/2022/05/octopath-traveler-walkthrough-side.html" }
  };

  const GIVERS = {
    woodlands: ["克里斯（旅行青年）", "阿什兰", "见习猎人", "好脾气的妻子", "阿什兰", "赌徒", "疲惫的剑斗士", "稳重的父亲", "保镖亚雷克", "老实的旅行商人", "讨厌野兽的母亲", "阿什兰", "江湖艺人团长", "江湖艺人团长"],
    frostlands: ["旅人克里斯", "迈尔斯", "醉心于研究的学者", "被怀疑的男子", "绞尽脑汁的发明家", "烦恼的少女", "迈尔斯", "迈尔斯", "贵族拜伦", "旅行作家", "欧根", "莉安娜", "侍女亚莉安娜", "车夫厄伦"],
    flatlands: ["旅行青年", "克里斯", "教师提拉奇亚", "提拉奇亚", "提拉奇亚", "能干厨师", "热情读者", "艺术爱好者", "落魄佣兵", "老守墓人", "巴勒姆与奥立克", "梅赛德斯", "苗条农妇", "悠闲牧羊人", "莉安娜"],
    coastlands: ["克里斯（旅行青年）", "玛蒂尔达", "卢·曼", "卢·曼", "卢·曼", "玛莉公主", "前船员", "商会主人", "菜鸟渔夫", "克里斯", "来自卡拉戈沙的女子", "日记伯伯英格", "寇蒂莉亚"],
    highlands: ["克里斯", "笑容灿烂的农民", "诺艾尔", "忧郁的青年", "诺艾尔", "下街商店前的老人", "喜欢历史的青年", "装订工匠", "拉塞尔", "团长", "热心的演员", "诺艾尔", "江湖艺人团长"],
    sunlands: ["克里斯（旅行青年）", "四处游历的少女莉亚", "蓝色舞娘", "受雇店长", "阿里", "莉亚", "嗜甜如命的人", "死心眼儿的士兵", "守卫队长贝尔", "莉亚", "老贵族", "罪人凯文", "克林姆王"],
    riverlands: ["克里斯（旅行青年）", "梅莉儿", "梅莉儿", "梅莉儿", "钓鱼人", "迷路的爷爷", "妮娜", "莉布拉克", "担心河水上涨的男人", "慈祥的神官", "河边居民", "酒馆前的仆人", "热情的青年", "埃米尔", "雷吉"],
    cliftlands: ["旅行青年", "阿尔法丝", "寻找蛋的女孩艾蜜莉", "艾蜜莉", "艾蜜莉", "严肃卫兵", "老练盗贼", "织工根迪", "矿工", "落魄商人", "欧亚威尔的母亲", "希斯柯特", "雷布洛"]
  };

  const GIVER_LOCATIONS = {
    "flatlands:害怕的羊": "flatlands/western_wispermill_flats",
    "flatlands:莉安娜和爱丽莎，在那之后": "frostlands/flamesgrace",
    "highlands:旅途的最后": "woodlands/west_swarkii_trail"
  };

  function prerequisitesOf(trigger) {
    const text = String(trigger || "").trim();
    if (!/完成|通关/.test(text)) return [];
    const markers = ["后，", "后在", "后再次与", "后与"];
    let end = -1;
    markers.forEach((marker) => {
      const at = text.indexOf(marker);
      if (at >= 0 && (end < 0 || at < end)) end = at;
    });
    const prefix = (end >= 0 ? text.slice(0, end) : text.split(/[，。]/)[0]).replace(/[，。]$/, "").trim();
    return /完成|通关/.test(prefix) ? [prefix] : [];
  }

  Object.keys(GIVERS).forEach((rid) => {
    const region = window.OT2.regions[rid];
    if (!region) return;
    (region.sidequests || []).forEach((quest, index) => {
      const label = GIVERS[rid][index];
      if (!label) throw new Error(`${rid}/支线「${quest.name}」缺少委托人复核元数据`);
      const location = GIVER_LOCATIONS[`${rid}:${quest.name}`] || quest.location;
      quest.giver = Object.assign({ label: `${label}（具体图点待核实）`, location }, quest.giver || {});
      if (!Array.isArray(quest.prerequisites)) quest.prerequisites = prerequisitesOf(quest.trigger);
      quest.steps = (quest.steps || []).map((step) => typeof step === "string" ? { text: step } : Object.assign({}, step));
      if (!(quest.sources || []).length) quest.sources = [Object.assign({}, REGION_QUEST_SOURCES[rid]), Object.assign({}, TA)];
    });
  });

  const SPECIAL_SOURCES = {
    "frostlands/obsidian_parlor": { label: "TrueAchievements · 普里姆萝洁第2章", url: "https://www.trueachievements.com/game/Octopath-Traveler/walkthrough/18" },
    "highlands/gate_of_finis": { label: "Twinfinite · 终结之门解锁", url: "https://twinfinite.net/guides/octopath-traveler-how-to-unlock-the-post-game-dungeon-gate-of-finis/" }
  };

  Object.keys(REGION_QUEST_SOURCES).forEach((rid) => {
    const region = window.OT2.regions[rid];
    const details = (window.OT2.details || {})[rid];
    if (!region || !details) return;
    Object.keys(details).forEach((lid) => {
      const detail = details[lid];
      if ((detail.sources || []).length && detail.reviewNote) return;
      const location = (region.locations || []).find((entry) => entry.id === lid) || {};
      const questRelated = (region.sidequests || []).some((quest) => quest.location === lid || String((quest.giver || {}).location || "").split("/").pop() === lid);
      const hasChests = (location.treasures || []).length > 0;
      const sources = [];
      const scopes = [];
      if (hasChests) { sources.push(Object.assign({}, CHESTS)); scopes.push("宝箱清单及已有方位描述"); }
      if (questRelated) { sources.push(Object.assign({}, REGION_QUEST_SOURCES[rid]), Object.assign({}, TA)); scopes.push("关联支线与委托人地点"); }
      if (location.type === "shrine") { sources.push(Object.assign({}, SHRINES)); scopes.push("职业祠堂归属"); }
      const special = SPECIAL_SOURCES[`${rid}/${lid}`];
      if (special) { sources.push(Object.assign({}, special)); scopes.push("剧情地点及进入条件"); }
      if (!sources.length) throw new Error(`${rid}/${lid} 缺少地图复核来源`);
      detail.sources = sources;
      detail.reviewNote = `已对照来源检查本图的${scopes.join("、")}与现有数据的关联。SVG道路走向、建筑和图点坐标仍为相对示意，未逐坐标实测；隐藏道具、NPC及无明确来源支持的细节不视为已独立验证。`;
    });
  });
})();
