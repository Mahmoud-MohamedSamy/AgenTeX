// Evidence images for the Android retest. Usage: node compose-android.js [onlyFileSubstring]
// Panel: {img, cap, boxes:[[x,y,w,h,'ok'|'bad'|'blur']], src:[w,h]}; img is relative to ../shots unless it starts with "ios:" (scratchpad).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const RUN = path.join(__dirname, '..');
const SHOTS = path.join(RUN, 'shots') + '/';
const IOS = 'C:/Users/Dell/AppData/Local/Temp/claude/s/313762531880/scratchpad/';
const out = path.join(RUN, 'evidence'); fs.mkdirSync(out, { recursive: true });
const images = require('./images-android.js');
const only = process.argv[2];
(async () => {
  const b = await chromium.launch({ channel: 'msedge' });
  for (const im of images.filter(i => !only || i.file.includes(only))) {
    const W = 290;
    const panels = im.panels.map(p => {
      const [sw, sh] = p.src || [1080, 2280]; const s = W / sw, H = Math.round(sh * s);
      const src = p.img.startsWith('ios:') ? IOS + p.img.slice(4) : SHOTS + p.img + '.png';
      const boxes = (p.boxes || []).map(([x, y, w, h, k]) => k === 'blur'
        ? `<div style="position:absolute;left:${x * s}px;top:${y * s}px;width:${w * s}px;height:${h * s}px;backdrop-filter:blur(5px);background:rgba(255,255,255,.35)"></div>`
        : `<div style="position:absolute;left:${x * s}px;top:${y * s}px;width:${w * s}px;height:${h * s}px;border:3px solid ${k === 'bad' ? '#ff3b30' : '#34c759'};border-radius:6px"></div>`).join('');
      return `<div style="width:${W}px;margin:0 9px"><div style="position:relative;width:${W}px;height:${H}px">
        <img src="${pathToFileURL(src).href}" style="width:${W}px;height:${H}px;display:block;border-radius:6px;border:1px solid #ddd">${boxes}</div>
        <div style="font:600 13.5px Segoe UI;color:#111;margin-top:8px;line-height:1.35">${p.cap}</div></div>`;
    }).join('');
    const legend = im.legend || '<span style="color:#1f9d45">Green = works</span>, <span style="color:#d92d20">red = wrong</span>.';
    const html = `<body style="margin:0;background:#fff"><div id=c style="display:inline-block;padding:18px 10px">
      <div style="font:700 19px Segoe UI;margin:0 9px 4px">${im.title}</div>
      <div style="font:14px Segoe UI;color:#444;margin:0 9px 14px">${im.sub} ${legend}</div>
      <div style="display:flex;align-items:flex-start">${panels}</div></div></body>`;
    const hf = path.join(out, 'c.html'); fs.writeFileSync(hf, html);
    const p = await b.newPage({ viewport: { width: 1900, height: 1000 } });
    await p.goto(pathToFileURL(hf).href); await p.waitForTimeout(500);
    await (await p.$('#c')).screenshot({ path: path.join(out, im.file) });
    await p.close(); console.log('made', im.file);
  }
  fs.rmSync(path.join(out, 'c.html'), { force: true });
  await b.close();
})();
