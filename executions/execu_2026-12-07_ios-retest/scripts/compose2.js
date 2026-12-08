// Builds annotated evidence images for NDC-3092 and NDC-3079 from the phone screenshots in ../source.
// Run from the repo root: node <this file>. Boxes are in each image's natural pixel coords.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { pathToFileURL } = require('url');
const E = path.resolve(__dirname, '..');
const src = f => pathToFileURL(path.join(E, 'source', f)).href;
const images = [
  { file: 'ios-3092-name-order.png',
    title: 'NDC-3092 retest (iOS, 7 Dec 2026): lead name shows First Name, then Last Name',
    sub: 'Lead with Full Name (first_name) "Test" and Last Name "Case". Expected "Test Case", same order as the web.',
    panels: [
      { img: '3092-record-header.png', w: 591, h: 1280, cap: '1. Record header shows "Test Case"; fields: Last Name "Case", Full Name "Test"',
        boxes: [[196, 78, 150, 58, 'ok'], [36, 240, 260, 72, 'ok'], [36, 952, 260, 72, 'ok']] },
      { img: '3092-list.png', w: 591, h: 1280, cap: '2. Leads list card shows "Test Case"', boxes: [[36, 340, 160, 54, 'ok']] },
    ] },
  { file: 'ios-3079-edit-menu-buttons.png',
    title: 'NDC-3079 retest (iOS, 7 Dec 2026): Edit and ⋮ are split, but the buttons overlap their container',
    sub: 'Record header, top-right. Expected: two separate buttons, each with its own shape and tap area, nothing overlapping.',
    panels: [
      { img: '3079-before-16nov.jpeg', w: 591, h: 1280, cap: '1. Before (16 Nov, record "Try"): Edit and ⋮ in one shared pill', boxes: [[402, 66, 172, 78, 'bad']] },
      { img: '3079-after-7dec.jpeg', w: 739, h: 1600, cap: '2. Now (7 Dec, record "Test"): two round buttons inside a pill', boxes: [[458, 82, 258, 104, 'bad']] },
      { img: '3079-after-7dec.jpeg', w: 739, h: 1600, crop: [430, 70, 309, 130], cap: '3. Zoom of 2: the Edit and ⋮ circles spill over the outer pill (cut at its bottom and right edges), so the buttons overlap their container', boxes: [] },
    ] },
];
(async () => {
  const b = await chromium.launch({ channel: 'msedge' });
  for (const im of images) {
    const H = 640;
    const panels = im.panels.map(p => {
      let inner, W;
      if (p.crop) {
        const [cx, cy, cw, ch] = p.crop; W = 420; const s = W / cw, h = ch * s;
        inner = `<div style="position:relative;width:${W}px;height:${h}px;overflow:hidden;border-radius:8px;border:3px solid #ff3b30">
          <img src="${src(p.img)}" style="position:absolute;left:${-cx * s}px;top:${-cy * s}px;width:${p.w * s}px;height:${p.h * s}px"></div>`;
      } else {
        const s = H / p.h; W = p.w * s;
        inner = `<div style="position:relative;width:${W}px;height:${H}px"><img src="${src(p.img)}" style="width:${W}px;height:${H}px;display:block;border-radius:8px">
          ${p.boxes.map(([x, y, w, h, k]) => `<div style="position:absolute;left:${x * s}px;top:${y * s}px;width:${w * s}px;height:${h * s}px;border:3px solid ${k === 'bad' ? '#ff3b30' : '#34c759'};border-radius:8px"></div>`).join('')}</div>`;
      }
      return `<div style="width:${W}px;margin:0 10px">${inner}<div style="font:600 14px Segoe UI;color:#111;margin-top:8px;line-height:1.35">${p.cap}</div></div>`;
    }).join('');
    const html = `<body style="margin:0;background:#fff"><div id=c style="display:inline-block;padding:18px 10px">
      <div style="font:700 19px Segoe UI;margin:0 10px 4px">${im.title}</div>
      <div style="font:14px Segoe UI;color:#444;margin:0 10px 14px">${im.sub} <span style="color:#ff3b30">Red = wrong</span>, <span style="color:#1f9d45">green = works</span>.</div>
      <div style="display:flex;align-items:flex-start">${panels}</div></div></body>`;
    const hf = path.join(E, 'evidence', 'c2.html'); fs.writeFileSync(hf, html);
    const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
    await p.goto(pathToFileURL(hf).href); await p.waitForTimeout(500);
    await (await p.$('#c')).screenshot({ path: path.join(E, 'evidence', im.file) });
    await p.close();
  }
  await b.close();
})();
