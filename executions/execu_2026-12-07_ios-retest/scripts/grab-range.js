const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
(async () => {
  const [,, video, out, step, from, to] = process.argv;
  const html = path.join(out, '..', 'v.html');
  fs.writeFileSync(html, `<body style="margin:0;background:#000"><video id=v src="${pathToFileURL(video).href}" preload=auto muted style="height:900px;width:500px;object-fit:contain"></video></body>`);
  const b = await chromium.launch({ channel: 'msedge', args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 500, height: 900 } });
  await p.goto(pathToFileURL(html).href);
  const dur = await p.evaluate(() => new Promise((r, j) => {
    const v = document.getElementById('v');
    const chk = () => { if (v.error) j('err ' + v.error.code + ' ' + v.error.message); else if (v.readyState >= 1) r(v.duration); else setTimeout(chk, 200); };
    chk(); setTimeout(() => j('timeout rs=' + v.readyState + ' ns=' + v.networkState), 20000);
  }));
  console.log('duration', dur);
  const st = Number(step || 2);
  for (let t = Number(from||0); t < Math.min(dur, Number(to||dur)); t += st) {
    await p.evaluate(t => new Promise(r => { const v = document.getElementById('v'); v.onseeked = () => r(); v.currentTime = t; }), t);
    await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(out, `f${String(Math.round(t * 10)).padStart(4, '0')}.png`) });
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
