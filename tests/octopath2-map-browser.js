// Run after `node "八方旅人2/build.js"`: node tests/octopath2-map-browser.js
// Uses an isolated browser profile and the generated offline guide, never saved user progress.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'ot2-map-qa-'));
const edge = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const file = pathToFileURL(path.resolve(__dirname, '../八方旅人2/歧路旅人2-地图攻略.html')).href;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function until(fn) {
  for (let i=0; i<120; i++) {
    const value = await fn();
    if (value) return value;
    await sleep(100);
  }
  throw new Error('等待浏览器或攻略载入超时');
}

async function main() {
  const profile = path.join(out, 'profile');
  const browser = spawn(edge, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0',
    `--user-data-dir=${profile}`, '--window-size=1420,1000', file], { stdio:'ignore', windowsHide:true });
  let ws;
  const exceptions = [];
  try {
    let launchError;
    browser.on('error', error => { launchError = error; });
    const tab = await until(async () => {
      if (launchError) throw launchError;
      try {
        const port = fs.readFileSync(path.join(profile,'DevToolsActivePort'),'utf8').split(/\r?\n/)[0];
        return (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(tab => tab.type === 'page');
      } catch { return null; }
    });
    ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((resolve,reject) => { ws.addEventListener('open',resolve,{once:true}); ws.addEventListener('error',reject,{once:true}); });
    let id=0;
    const pending = new Map();
    ws.addEventListener('message', event => {
      const message = JSON.parse(event.data);
      if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails.text);
      if (!pending.has(message.id)) return;
      const {resolve,reject} = pending.get(message.id);
      pending.delete(message.id);
      message.error ? reject(new Error(message.error.message)) : resolve(message.result);
    });
    const send = (method,params={}) => new Promise((resolve,reject) => {
      pending.set(++id,{resolve,reject}); ws.send(JSON.stringify({id,method,params}));
    });
    const evaluate = async expression => {
      const r = await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
      if(r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };
    await send('Runtime.enable');
    await until(() => evaluate(`document.readyState==='complete' && !!window.OTDetail && !!document.querySelector('#panel')?.children.length`));
    const coverage = await evaluate(`(() => {
      const result = {};
      for (const [rid, region] of Object.entries(OT2.details)) {
        result[rid] = 0;
        for (const [lid, d] of Object.entries(region)) {
          if (!OTDetail.focusTarget(rid,lid)) throw Error('未打开 '+rid+'/'+lid);
          const pane = document.querySelector('.detail-pane');
          const svg = pane.querySelector('.dp-svg');
          const roads = svg.querySelectorAll('.dp-road-badge').length;
          const boats = svg.querySelectorAll('.dp-paths path[stroke-dasharray="2 1.6"]').length;
          const water = svg.querySelectorAll('.dz-water').length;
          const pois = svg.querySelectorAll('.dp-poi').length;
          if (pane.hidden || roads!==d.paths.length || pois!==d.pois.length ||
              boats!==d.paths.filter(p=>p.kind==='boat').length || water!==(d.zones||[]).filter(z=>z.kind==='water').length)
            throw Error('渲染不符 '+rid+'/'+lid+' '+JSON.stringify({roads,boats,water,pois}));
          result[rid]++;
        }
      }
      return result;
    })()`);
    assert.equal(Object.values(coverage).reduce((sum,n)=>sum+n,0),176);
    const layers = await evaluate(`(() => {
      const checks = {};
      const open=(r,l)=>{ if(!OTDetail.focusTarget(r,l)) throw Error(l); };
      const select=(index)=>{
        document.querySelector('.detail-pane [data-road-index="'+index+'"]').dispatchEvent(new MouseEvent('click',{bubbles:true}));
        return document.querySelector('.dp-svg .dp-selection path').getAttribute('stroke-dasharray');
      };
      open('wildlands','unfinished_tunnel');
      checks.rail=select(7);
      checks.guide=document.querySelector('.dp-info').textContent.includes('深处存档点');
      checks.hidden=select(14);
      open('brightlands','ships_maw');
      const boat=OT2.details.brightlands.ships_maw.paths.findIndex(p=>p.kind==='boat');
      checks.boat=select(boat);
      checks.water=!!document.querySelector('.detail-pane .dz-water');
      open('brightlands','deserted_highroad');
      checks.cable=select(7);
      checks.cableGuide=document.querySelector('.dp-info').textContent.includes('必须乘缆车');
      return checks;
    })()`);
    assert.deepEqual(layers,{rail:null,guide:true,hidden:'0.2 1.6',boat:'2 1',water:true,cable:null,cableGuide:true});
    const photos = process.argv.slice(2);
    for(const item of photos) {
      const [rid,lid] = item.split('/');
      assert.match(item,/^[a-z_]+\/[a-z_]+$/);
      assert.equal(await evaluate(`OTDetail.focusTarget(${JSON.stringify(rid)},${JSON.stringify(lid)})`),true);
      await evaluate('document.fonts.ready.then(()=>true)');
      const clip=await evaluate(`(() => {
        const r=document.querySelector('.detail-pane .dp-svg').getBoundingClientRect();
        return {x:Math.max(0,r.x),y:Math.max(0,r.y),width:Math.min(innerWidth,r.right)-Math.max(0,r.x),
          height:Math.min(innerHeight,r.bottom)-Math.max(0,r.y),scale:1};
      })()`);
      const {data}=await send('Page.captureScreenshot',{format:'png',clip});
      fs.writeFileSync(path.join(out,`${rid}-${lid}.png`),Buffer.from(data,'base64'));
    }
    assert.deepEqual(exceptions,[]);
    console.log(JSON.stringify({coverage,layers,screenshots:out},null,2));
  } finally { ws?.close(); browser.kill(); }
}
main().catch(error => { console.error(error); process.exitCode=1; });
