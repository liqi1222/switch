// 小区域地图目录与资料模型：不推断未知坐标，不跨作共享遇敌资料。
(function () {
  "use strict";
  const arr = v => Array.isArray(v) ? v : [];
  const esc = v => String(v == null ? "" : v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const facility = new Set(["inn","tavern","shop","weapon","armor","item","church","guild","peddler","ship","shrine","house","camp"]);
  const labels = {exit:"出入口",save:"存档点",inn:"旅店",tavern:"酒馆",shop:"商店",weapon:"武器店",armor:"防具店",item:"道具店",church:"教会",guild:"公会",npc:"NPC",boss:"Boss",chest:"宝箱",chest_red:"红宝箱",chest_purple:"紫宝箱",hidden:"隐藏物",stairs:"楼梯",gate:"门／机关",ship:"船只／渡口",peddler:"行商",danger:"危险区域",landmark:"地标",camp:"营地",shrine:"祠堂",house:"民宅"};
  const pathLabels = {main:"主路",minor:"岔路",hidden:"隐藏通道",stairs:"台阶／楼梯",bridge:"桥",ladder:"梯子／藤蔓",water:"水路",boat:"航线／渡船",cable:"缆车"};
  const categories = [["all","全部"],["facility","设施"],["npc","NPC"],["treasure","宝箱"],["exit","出口"],["anchor","参照"],["path","道路"],["enemy","怪物"]];
  function area(rid, lid) { return window.OT2?.encounters?.regions?.[rid]?.[lid] || null; }
  function timeOf(note, name = "") {
    const explicit = String(name).match(/[（(][^（）()]*?(白天|夜晚|日间|夜间|昼|夜)[）)]/);
    if (explicit) return /夜/.test(explicit[1]) ? "night" : "day";
    const t = String(note || "").trim();
    // Only leading appearance conditions qualify. A note can mention another NPC or route at night.
    if (!/^(?:仅)?(?:白天|日间|昼间|夜晚|夜间|晚上)(?:[，,；;：:、\s]|在|出现|可见|限定|才(?:出现|在))|^(?:day|night) only/i.test(t)) return "all";
    const day = /白天|日间|昼间|day only/i.test(t), night = /夜晚|夜间|晚上|night only/i.test(t);
    return day && !night ? "day" : night && !day ? "night" : "all";
  }
  const isSignpost = p => p.navigation === "signpost" || (p.kind === "landmark" && /^路[标牌](?:[（(]|$)/.test(p.label || ""));
  const isNavigationAnchor = p => ["save","exit"].includes(p.kind) || isSignpost(p);
  function poiName(rid, loc, p) {
    if (p.kind === "exit" && p.to) {
      const parts=String(p.to).split('/'), r=window.OT2?.regions?.[parts.length===2 ? parts[0] : rid];
      const target=arr(r?.locations).find(l=>l.id===parts[parts.length-1]);
      if(target) {
        if(p.label?.includes(target.name))return p.label;
        const dest=/^通往/.test(target.name)?target.name:'往 '+target.name;
        const prefix=(p.label||'').replace(/[（(][^）)]*(?:往|通往)[^）)]*[）)]/g,'');
        return prefix && !/^(往|通往)/.test(prefix) ? prefix+' · '+dest : dest;
      }
    }
    return p.label || arr(p.tr).map(i=>loc?.treasures?.[i]?.item).filter(Boolean).join('、') ||
      arr(p.npc).map(i=>loc?.npcs?.[i]?.name).filter(Boolean).join('、') || labels[p.kind] || "要点";
  }
  function mapPosition([x,y], size = [100,70]) {
    const [w,h] = size;
    const eastWest = x < w/3 ? "西" : x > 2*w/3 ? "东" : "";
    const northSouth = y < h/3 ? "北" : y > 2*h/3 ? "南" : "";
    return (eastWest + northSouth || "中") + "部";
  }
  function roadPosition(path, size) {
    if (!path.pts?.length) return "";
    const a = mapPosition(path.pts[0],size);
    const b = mapPosition(path.pts[path.pts.length-1],size);
    return a === b ? "两端均在图中" + a : "图上两端：" + a + "、" + b;
  }
  function exitAccess(rid, lid, to) {
    if (!to) return null;
    const [region,location] = to.includes("/") ? to.split("/") : [rid,to];
    const access = window.OT2?.access?.[region]?.[location];
    const from = region === rid ? lid : rid + "/" + lid;
    return arr(access?.from).includes(from) ? access : null;
  }
  function roadName(d, index, rid, loc) {
    const p=d.paths[index];
    if(p.label && !/^(主路|小路|岔路|支路|通道|水路|主干道)$/.test(p.label)) return p.label;
    const ends=[p.pts?.[0],p.pts?.[p.pts.length-1]].filter(Boolean);
    const refs=ends.map(at=>arr(d.pois).filter(q=>q.at).map(q=>({q,dist:Math.hypot(q.at[0]-at[0],q.at[1]-at[1])}))
      .filter(q=>q.dist<=3).sort((a,b)=>a.dist-b.dist)[0]?.q).filter(Boolean);
    const names=[...new Set(refs.map(q=>poiName(rid,loc,q)))];
    return (p.label || pathLabels[p.kind] || "道路")+" · "+(names.length ? names.join(' ↔ ') : "图示路段 "+String(index+1).padStart(2,'0'));
  }

  // Conservative font metrics keep the pure layout usable offline and while the pane is hidden.
  const textUnits = text => Array.from(text).reduce((n,c)=>n+(/[^\x00-\xff]/.test(c)?1:.65),0);
  function mapLabelText(text) {
    let out='',body='',depth=0;
    for(const c of text) {
      if(c==='（'||c==='('){if(depth)body+=c;depth++;continue;}
      if((c==='）'||c===')')&&depth){
        depth--;
        if(depth){body+=c;continue;}
        if(/往|通往/.test(body))out+=' · '+body;
        else if(/大致|示意|待核实/.test(body))out+='（示意）';
        else {
          const conditions=body.match(/(?:仅)?(?:白天|夜晚|日间|夜间|昼|夜)|第\d+章|通关后|需开锁|需打昏|需钥匙/g);
          if(conditions)out+='（'+[...new Set(conditions)].join('／')+'）';
          else if(/^(大|中|小|L|M|S)$/.test(body))out+='（'+body+'）';
        }
        body='';continue;
      }
      if(depth)body+=c;else out+=c;
    }
    // Keep sizes such as 果实L, but move a trailing English translation to the full detail.
    const translated=(out || text).match(/^(.+[\u3400-\u9fff）])\s+[A-Za-z][A-Za-z0-9 '’.,/+()\-]*(（[LMS]）)?$/);
    if(translated)return translated[1]+(translated[2]&&!/[（(](大|中|小|L|M|S)[）)]/.test(translated[1])?translated[2]:'');
    return out || text;
  }
  function labelLines(text) {
    const chars=Array.from(text), lines=[]; let line='',units=0;
    for(const c of chars) {
      const width=textUnits(c);
      if(units+width>9 && line) {lines.push(line);line='';units=0;}
      line+=c;units+=width;
    }
    if(line)lines.push(line);
    if(lines.length>2) return [lines[0],Array.from(lines[1]).slice(0,-1).join('')+'…'];
    return lines;
  }
  function layoutLabels(items, size, obstacles=[]) {
    const [w,h]=size, occupied=obstacles.slice(), result=[];
    const intersects=(a,b)=>a[0]<b[0]+b[2]+.25 && a[0]+a[2]+.25>b[0] && a[1]<b[1]+b[3]+.25 && a[1]+a[3]+.25>b[1];
    const ordered=items.map((p,i)=>({...p,order:i})).sort((a,b)=>(a.priority??2)-(b.priority??2)||a.order-b.order);
    for(const p of ordered) {
      const fullText=String(p.text || ''), lines=labelLines(mapLabelText(fullText));
      if(!lines.length)continue;
      const variants=p.id.startsWith('zone-') ? [lines] : [lines,["点"+(p.order+1)]];
      let best=null;
      for(let variant=0;variant<variants.length;variant++) {
        const ls=variants[variant], bw=Math.min(w,Math.max(...ls.map(textUnits))*1.95+1), bh=ls.length*2.45+.7;
        const preferred=p.side||'r', sides=[preferred,...['r','l','t','b'].filter(s=>s!==preferred)];
        for(const gap of [3.6,7,11,16,23,32,44]) for(const [si,side] of sides.entries()) for(const shift of [0,-4,4,-8,8,-16,16]) {
          const [x,y]=p.at;
          let bx=side==='r'?x+gap:side==='l'?x-gap-bw:x-bw/2+shift;
          let by=side==='t'?y-gap-bh:side==='b'?y+gap:y-bh/2+shift;
          bx=Math.max(.2,Math.min(w-bw-.2,bx));by=Math.max(.2,Math.min(h-bh-.2,by));
          const box=[bx,by,bw,bh];
          if(occupied.some(b=>intersects(box,b)))continue;
          const score=Math.hypot(bx+bw/2-x,by+bh/2-y)+si*.65+Math.abs(shift)*.1;
          if(!best || score<best.score)best={id:p.id,fullText,lines:ls,box,score,compact:variant===1,order:p.order};
        }
        if(best)break;
      }
      // Extremely crowded maps keep the icon and full directory entry, without overlaying unreadable text.
      if(!best)best={id:p.id,fullText,lines:[],box:[p.at[0],p.at[1],0,0],compact:true,order:p.order};
      else occupied.push(best.box);
      result.push(best);
    }
    return result.sort((a,b)=>a.order-b.order);
  }
  function entries(rid, loc, d) {
    const result = [], npcs = arr(loc.npcs), treasures = arr(loc.treasures), linked = new Set();
    arr(d.pois).forEach((p,i) => {
      const ns = arr(p.npc).map(n => npcs[n]).filter(Boolean);
      arr(p.npc).forEach(n => linked.add(n));
      const ts = arr(p.tr).map(n => treasures[n]).filter(Boolean);
      const times = ns.map(n => timeOf(n.note,n.name));
      const time = times.length && times.every(t => t === times[0]) ? times[0] : "all";
      const ownTime = /[/／]/.test(p.label || "") || (p.kind === "npc" && ns.length > 1 && time === "all") ? "all" : timeOf(/^(?:仅)?(?:白天|夜晚|日间|夜间)|仅(?:白天|夜晚)/.test(p.note || "") ? p.note : "", p.label);
      const category = p.kind === "exit" ? "exit" : p.kind.startsWith("chest") || p.kind === "hidden" ? "treasure" : p.kind === "npc" ? "npc" : facility.has(p.kind) ? "facility" : "landmark";
      const label = poiName(rid,loc,p);
      const position = p.at ? mapPosition(p.at,d.size) : "";
      result.push({id:"poi-"+i,type:"poi",index:i,category,categories:[...new Set([category,...(ns.length ? ["npc"] : []),...(isNavigationAnchor(p) ? ["anchor"] : [])])],label,kind:p.kind,at:p.at,time:ownTime !== "all" ? ownTime : p.kind === "npc" ? time : "all",npcTime:ownTime !== "all" ? ownTime : time,
        position,unplaced:p.unplaced === true,text:["图点 "+(i+1),position,label,p.note,p.to,...ns.flatMap(n => [n.name,n.item,n.method,n.note]),...ts.flatMap(t => [t.item,t.how])].filter(Boolean).join(" "),
        note:p.note || ns.map(n => n.note).filter(Boolean).join("；") || (ts[0] && ts[0].how) || labels[p.kind] || "", data:p});
    });
    npcs.forEach((n,i) => {
      if (linked.has(i)) return;
      result.push({id:"npc-"+i,type:"npc",index:i,category:"npc",categories:["npc"],label:n.name,kind:"npc",time:timeOf(n.note,n.name),unplaced:true,
        text:[n.name,n.item,n.method,n.note].filter(Boolean).join(" "),note:n.note || "具体位置尚未核实",data:n});
    });
    arr(d.paths).forEach((p,i) => {
      const route=p.route || {}, number=String(i+1).padStart(2,"0"), connections=roadConnections(d,i), label=roadName(d,i,rid,loc);
      const position=roadPosition(p,d.size);
      const note=route.from && route.to ? route.from+" → "+route.to : p.note || (connections.length ? "图上相接："+connections.map(n=>String(n+1).padStart(2,"0")).join("、") : "本段尚无逐步攻略");
      result.push({id:"path-"+i,type:"path",index:i,number,rid,location:loc,category:"path",categories:["path"],label,kind:p.kind,
        position,pts:p.pts,time:"all",text:["道路 "+number,position,label,pathLabels[p.kind],p.note,route.from,route.to,...arr(route.steps),route.caution].filter(Boolean).join(" "),note,connections,data:p});
    });
    arr(d.junctions).forEach((j,i)=>result.push({id:"junction-"+i,type:"junction",index:i,category:"anchor",categories:["anchor"],kind:"junction",label:"岔路 "+j.label,at:j.at,time:"all",text:[j.label,j.note].join(" "),note:j.note,data:j}));
    arr(area(rid,loc.id)?.enemies).forEach((e,i) => result.push({id:"enemy-"+i,type:"enemy",index:i,category:"enemy",categories:["enemy"],label:e.name,kind:"enemy",time:e.time || "all",
      text:[e.name,e.en,arr(e.weakness).join(" "),e.condition,e.drop].filter(Boolean).join(" "),note:enemyCondition(e),data:e}));
    return result;
  }
  function filter(list, opts) {
    const {query="",category="all",time="all"} = opts || {};
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return list.filter(e => {
      const activeTime=category === "npc" && e.npcTime ? e.npcTime : e.time;
      return (category === "all" || e.categories.includes(category)) && (time === "all" || activeTime === "all" || activeTime === time) && words.every(w => (e.text+" "+e.label).toLowerCase().includes(w));
    });
  }
  function pointsOf(e) {
    if (e.at) return [e.at];
    if (e.pts) return e.pts;
    if (e.rect) { const [x,y,w,h]=e.rect;return [[x,y],[x+w,y+h]]; }
    if (e.poly) return e.poly;
    if (e.circle) {const [x,y,r]=e.circle;return [[x-r,y-r],[x+r,y+r]];}
    return [];
  }
  function bounds(entry, size) {
    const [w,h] = size || [100,70], points = pointsOf(entry);
    if (!points.length) return [-3,-3,w+14,h+6];
    const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
    const x0=Math.min(...xs),y0=Math.min(...ys),x1=Math.max(...xs),y1=Math.max(...ys);
    const bw=Math.max(24,x1-x0+14),bh=Math.max(20,y1-y0+14);
    return [(x0+x1-bw)/2,(y0+y1-bh)/2,bw,bh];
  }
  function enemyCondition(e) {
    return [e.time === "day" ? "白天" : e.time === "night" ? "夜晚" : "时段未限定", e.terrain === "water" ? "水上" : e.terrain === "land" ? "陆地" : "水陆未限定", e.condition].filter(Boolean).join(" · ");
  }
  function sourcesHtml(sources) {
    return arr(sources).filter(s=>/^https:\/\//.test(s.url)).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label || "攻略来源")}</a>`).join(" · ");
  }
  function enemyHtml(e, a) {
    return `<div class="atlas-enemy"><b>${esc(e.name)}</b><div>${esc(enemyCondition(e))}</div><div>弱点：${e.weaknessStatus === "conflict" ? "来源有差异，尚待核实（可能涉及章节版本）" : arr(e.weakness).map(w=>`<span class="atlas-weak">${esc(w)}</span>`).join(" ")}</div>`+
      (e.drop ? `<div>掉落／偷取：${esc(e.drop)}</div>` : "")+
      `<p class="muted">区域随机遇敌，图中高亮为对应通行路线，并非固定刷新点。${esc(a?.note || "")}</p>`+
      `<div class="atlas-sources">${e.weaknessChecked ? "弱点已交叉核对 · " : "攻略条目 · "}${sourcesHtml(e.sources || a?.sources)}</div></div>`;
  }
  function encounterHtml(rid, loc) {
    const a = area(rid,loc.id);
    if (!a || !arr(a.enemies).length) return `<p class="muted atlas-empty">本区域普通怪物资料尚未核实。现有 Boss 信息仍可在攻略中查看。</p>`;
    return `<div class="atlas-encounters"><p class="muted">本区域已收录 ${a.enemies.length} 种怪物。${esc(a.note || "")} 核对日期：${esc(a.checked || "")}</p>`+
      arr(a.enemies).map(e=>enemyHtml(e,a)).join("")+`</div>`;
  }
  function segmentDistance(point,a,b) {
    const dx=b[0]-a[0],dy=b[1]-a[1],den=dx*dx+dy*dy;
    const t=den ? Math.max(0,Math.min(1,((point[0]-a[0])*dx+(point[1]-a[1])*dy)/den)) : 0;
    return Math.hypot(point[0]-a[0]-t*dx,point[1]-a[1]-t*dy);
  }
  function onRoad(at,p,tolerance=0.8) {return arr(p.pts).slice(1).some((b,i)=>segmentDistance(at,p.pts[i],b)<=tolerance);}
  function roadConnections(d,index) {
    const p=arr(d.paths)[index];if (!p?.pts?.length) return [];
    const ends=p=>[p.pts[0],p.pts[p.pts.length-1]];
    return arr(d.paths).flatMap((q,i)=>{
      if(i===index || !q.pts?.length) return [];
      if(arr(d.crossings).some(c=>(c.over===index && c.under===i)||(c.under===index && c.over===i))) return [];
      return ends(p).some(at=>onRoad(at,q)) || ends(q).some(at=>onRoad(at,p)) ? [i] : [];
    });
  }
  function roadBadgePoint(p,pois,used) {
    if(Array.isArray(p.badgeAt))return p.badgeAt;
    const pts=arr(p.pts),lens=pts.slice(1).map((b,i)=>Math.hypot(b[0]-pts[i][0],b[1]-pts[i][1])),total=lens.reduce((a,b)=>a+b,0);
    if (!pts.length) return [0,0];
    const sample=f=>{let left=total*f;for(let i=0;i<lens.length;i++){if(left<=lens[i] || i===lens.length-1){const t=lens[i]?left/lens[i]:0;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*t,pts[i][1]+(pts[i+1][1]-pts[i][1])*t];}left-=lens[i];}return pts[0];};
    const occupied=[...arr(pois).filter(q=>q.at).map(q=>q.at),...arr(used)];
    const score=at=>Math.min(20,...occupied.map(q=>Math.hypot(q[0]-at[0],q[1]-at[1])));
    return [.5,.3,.7,.18,.82].map(sample).sort((a,b)=>score(b)-score(a))[0];
  }
  const roadLink=(d,i,rid,loc)=>`<button type="button" class="atlas-road-link" data-road-select="${i}">道路 ${String(i+1).padStart(2,"0")} · ${esc(roadName(d,i,rid,loc))}</button>`;
  function endpointTreasures(path,d,loc) {
    if (!path.pts?.length || !loc?.treasures) return [];
    const ends = [path.pts[0],path.pts[path.pts.length-1]];
    const pois = arr(d?.pois);
    const found = [];
    for (const poi of pois) {
      if (!ends.some(([x,y])=>poi.at?.[0]===x && poi.at[1]===y)) continue;
      for (const i of arr(poi.tr)) {
        const treasure = loc.treasures[i];
        if (!treasure?.how || pois.some(q=>q!==poi && arr(q.tr).includes(i))) continue;
        found.push(treasure);
      }
    }
    return found;
  }
  function roadHtml(e,d) {
    const p=e.data || {},r=p.route || {};
    let h=`<div class="dpi-title"><b>道路 ${esc(e.number)} · ${esc(e.label)}</b><span>${esc(pathLabels[e.kind] || "道路")} · ${e.kind==='boat' ? (r.mode || "水路／航线") : e.kind==='ladder' ? "梯子上下换层" : e.kind==='cable' ? "必须乘缆车，不能步行" : "按图中路段通行"}</span></div>`;
    if(d && p.pts?.length)h+=`<div class="muted">${esc(roadPosition(p,d.size))}</div>`;
    if(r.from && r.to)h+=`<p class="atlas-route-ends"><b>起点</b> ${esc(r.from)}<br><b>终点</b> ${esc(r.to)}</p>`;
    if(arr(r.steps).length)h+=`<ol class="atlas-route-steps">${r.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>`;
    else {
      const treasures = endpointTreasures(p,d,e.location);
      if(p.note)h+=`<p>${esc(p.note)}</p>`;
      for(const t of treasures)h+=`<p><b>图上端点 · ${esc(t.item)}</b><br>${esc(t.how)}</p>`;
      if(!p.note && !treasures.length)h+="<p>本段尚未补录逐步走法，可对照图上参照点与连接路段。</p>";
    }
    if(r.caution)h+=`<p class="atlas-route-caution">注意：${esc(r.caution)}</p>`;
    if(d){
      const refs=[
        ...arr(d.pois).filter(q=>(q.kind==='save'||isSignpost(q))&&q.at&&onRoad(q.at,p,3)),
        ...arr(d.junctions).filter(j=>arr(j.roads).includes(e.index)).map(j=>({label:'岔路 '+j.label}))
      ];
      if(refs.length)h+=`<div class="atlas-route-refs"><b>沿线参照：</b>${refs.map(q=>esc(q.label||labels[q.kind])).join("、")}</div>`;
      const links=roadConnections(d,e.index);
      if(links.length)h+=`<div class="atlas-route-links"><b>图上相接路段</b>${links.map(i=>roadLink(d,i,e.rid,e.location)).join("")}</div>`;
      h+=`<p class="muted">相接关系只表示本图的示意连接，不代表游戏内双向通行；上下层交叉不是路口。</p>`;
    }
    return h+`<div class="atlas-sources">${sourcesHtml(r.sources)}</div>`;
  }
  function junctionHtml(j,d,rid,loc) {
    return `<div class="dpi-title"><b>岔路 ${esc(j.label)}</b><span>攻略导航参照 · 非实体路牌</span></div><p>${esc(j.note || "")}</p><div class="atlas-route-links">${arr(j.roads).map(i=>roadLink(d,i,rid,loc)).join("")}</div>`;
  }
  function listHtml(list) {
    if (!list.length) return `<div class="atlas-empty"><p>没有匹配的道路或要点。可清空搜索或切换分类／时段。</p><button type="button" class="atlas-reset" data-atlas-reset>清除筛选</button></div>`;
    return list.map(e=>`<button type="button" class="atlas-entry" data-atlas-entry="${esc(e.id)}"><span class="atlas-entry-kind">${e.type==='poi'?'图点 '+(e.index+1)+' · ':''}${esc(e.type === "path" ? "道路 "+e.number+" · "+(pathLabels[e.kind] || "道路") : e.type === "enemy" ? "区域遇敌" : e.type === "junction" ? "路口参照" : isSignpost(e.data) ? "路标" : labels[e.kind] || "要点")}${e.position ? " · "+esc(e.position) : ""}</span><b>${esc(e.label)}</b><small>${esc(e.unplaced ? "未定位 · "+e.note : e.note)}</small></button>`).join("");
  }
  function mount(options) {
    const {host,svg,rid,loc,d,onSelect,onZone,onReset} = options;
    const all = entries(rid,loc,d), state = {query:"",category:"all",time:"all"};
    const second = window.OT2?.encounters?.edition === 2;
    const zones = arr(d.zones).map((z,i)=>({z,i})).filter(({z})=>z.label && pointsOf(z).length);
    host.innerHTML = `<div class="atlas-browser-head"><b>小区域探索</b><button type="button" class="atlas-reset">重置</button></div>`+
      `<label class="atlas-search-label">查找道路、设施、NPC、怪物<input class="atlas-find" type="search" placeholder="名称、方位、道具或弱点…" autocomplete="off"></label>`+
      `<div class="atlas-options"><label>街区／建筑／楼层<select class="atlas-zone"><option value="">全图</option>${zones.map(({z,i})=>`<option value="${i}">${esc(z.label)}</option>`).join("")}</select></label>`+
      (second ? `<label>资料时段<select class="atlas-time"><option value="all">全部时段</option><option value="day">白天</option><option value="night">夜晚</option></select></label>` : "")+`</div>`+
      `<div class="atlas-categories" role="group" aria-label="地图要点分类">${categories.map(([id,label])=>`<button type="button" data-atlas-category="${id}" aria-pressed="${id==='all'}">${label}</button>`).join("")}</div>`+
      `<div class="atlas-count" role="status" aria-live="polite"></div><div class="atlas-results"></div><div class="atlas-coverage"></div>`;
    const results=host.querySelector('.atlas-results'), count=host.querySelector('.atlas-count');
    function update() {
      const shown = filter(all,state), ids=new Set(shown.map(e=>e.id));
      count.textContent = `显示 ${shown.length} / ${all.length} 项 · 点击查看详情`;
      results.innerHTML=listHtml(shown);
      host.querySelectorAll('[data-atlas-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.atlasCategory===state.category)));
      svg.querySelectorAll('[data-atlas-poi]').forEach(g=>{g.style.display=ids.has(g.dataset.atlasPoi)||g.dataset.atlasAnchor==="true"?"":"none";});
      // 道路保留作方向参照，只过滤要点；怪物以区域资料呈现。
      const a=area(rid,loc.id), cov=host.querySelector('.atlas-coverage');
      cov.innerHTML=state.category==='enemy' ? (!a ? encounterHtml(rid,loc) : `<p>随机遇敌以区域表示。${esc(a.note || "")}</p>${sourcesHtml(a.sources)}`) :
        `<p>未定位的要点可在目录查看。存档点、已确认路牌与出口始终保留。道路与设施为攻略相对位置示意。</p>${sourcesHtml(d.sources)}`;
      if (options.onFilter) options.onFilter();
    }
    const find=host.querySelector('.atlas-find');
    let atlasComposing=false;
    find.addEventListener('compositionstart',()=>{atlasComposing=true;});
    find.addEventListener('compositionend',e=>{atlasComposing=false;state.query=e.target.value;update();});
    find.addEventListener('input',e=>{if(atlasComposing)return;state.query=e.target.value;update();});
    host.querySelector('.atlas-time')?.addEventListener('change',e=>{state.time=e.target.value;update();});
    host.querySelector('.atlas-zone').addEventListener('change',e=>{const z=d.zones[+e.target.value];if(e.target.value!=='' && z)onZone(z);else onReset();});
    host.onclick=e=>{
      const button=e.target.closest('[data-atlas-category]');
      if(button){state.category=button.dataset.atlasCategory;update();return;}
      const target=e.target.closest('[data-atlas-entry]');
      if(target){const item=all.find(x=>x.id===target.dataset.atlasEntry);if(item){onSelect(item);results.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===target));}return;}
      if(e.target.closest('.atlas-reset')){state.query='';state.category='all';state.time='all';host.querySelector('.atlas-find').value='';host.querySelector('.atlas-zone').value='';const t=host.querySelector('.atlas-time');if(t)t.value='all';onReset();update();}
    };
    function focus(entryId) {
      const item=all.find(e=>e.id===entryId);
      if(!item)return false;
      state.query='';state.category='all';state.time='all';
      host.querySelector('.atlas-find').value='';
      host.querySelector('.atlas-zone').value='';
      const time=host.querySelector('.atlas-time');if(time)time.value='all';
      update();onSelect(item);
      results.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.atlasEntry===entryId));
      return true;
    }
    update();
    return { refresh:update, focus };
  }
  window.OTAtlas = {entries,filter,bounds,pointsOf,area,categories,labels,pathLabels,esc,enemyHtml,encounterHtml,listHtml,sourcesHtml,timeOf,mount,roadHtml,roadConnections,roadBadgePoint,junctionHtml,isSignpost,isNavigationAnchor,poiName,roadName,layoutLabels,mapPosition,exitAccess};
})();
