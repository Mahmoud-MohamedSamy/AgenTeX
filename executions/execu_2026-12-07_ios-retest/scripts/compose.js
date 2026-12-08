const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { pathToFileURL } = require('url');
const B = 'C:/Users/Dell/AppData/Local/Temp/claude/s/313762531880/scratchpad/';
const out = B + 'ios3125/evidence';
fs.mkdirSync(out, { recursive: true });
// boxes in frame coords (frame 500x900): [x, y, w, h]
const images = [
  { file: 'ios-3125-lead-source-not-filtered.png',
    title: 'NDC-3125 retest (iOS, 7 Dec 2026): Lead Source is not filtered for Branch = Bani Suef',
    sub: 'Rule action "Filter options": Lead Source should offer only chat and web.',
    panels: [
      { img: 'ios3125/frames/f0280.png', cap: '1. Create Lead, Branch = Bani Suef (rule runs: message, warning, mr)', boxes: [[62, 318, 376, 55, 'ok']] },
      { img: 'ios3125/fine/f0435.png', cap: '2. Lead Source picker still lists referral and other', boxes: [[52, 732, 400, 110, 'bad']] },
      { img: 'ios3125/frames/f0480.png', cap: '3. "other" can be picked; the form accepts it', boxes: [[66, 505, 368, 62, 'bad']] },
    ] },
  { file: 'ios-3125-address-section.png',
    title: 'NDC-3125 retest (iOS, 7 Dec 2026): Show section works, Address Information only for Bani Suef',
    sub: 'Saved lead records in the app. Left: Branch October. Right: Branch Bani Suef.',
    panels: [
      { img: 'ios3125b/fine/f1180.png', cap: '1. Record with Branch = October', boxes: [[62, 228, 160, 50, 'ok']] },
      { img: 'ios3125b/fine2/f1195.png', cap: '2. October: Requirements is followed by Description, no Address', boxes: [[52, 372, 400, 70, 'ok']] },
      { img: 'ios3125b/fine/f1300.png', cap: '3. Record with Branch = Bani Suef (Salutation mr, Mobile set)', boxes: [[62, 228, 160, 95, 'ok']] },
      { img: 'ios3125b/fine/f1320.png', cap: '4. Bani Suef: Address Information section shown', boxes: [[52, 520, 400, 250, 'ok']] },
    ] },
];
(async () => {
  const b = await chromium.launch({ channel: 'msedge' });
  for (const im of images) {
    const W = 360, s = W / 500;
    const panels = im.panels.map(p => `<div style="width:${W}px;margin:0 10px"><div style="position:relative;width:${W}px;height:${900 * s}px">
      <img src="${pathToFileURL(B + p.img).href}" style="width:${W}px;height:${900 * s}px;display:block;border-radius:6px">
      ${p.boxes.map(([x, y, w, h, k]) => `<div style="position:absolute;left:${x * s}px;top:${y * s}px;width:${w * s}px;height:${h * s}px;border:3px solid ${k === 'bad' ? '#ff3b30' : '#34c759'};border-radius:6px"></div>`).join('')}
      </div><div style="font:600 14px Segoe UI;color:#111;margin-top:8px;line-height:1.35">${p.cap}</div></div>`).join('');
    const html = `<body style="margin:0;background:#fff"><div id=c style="display:inline-block;padding:18px 10px">
      <div style="font:700 19px Segoe UI;margin:0 10px 4px">${im.title}</div>
      <div style="font:14px Segoe UI;color:#444;margin:0 10px 14px">${im.sub} <span style="color:#ff3b30">Red = wrong</span>, <span style="color:#1f9d45">green = works</span>.</div>
      <div style="display:flex">${panels}</div></div></body>`;
    const hf = out + '/c.html'; fs.writeFileSync(hf, html);
    const p = await b.newPage({ viewport: { width: 1700, height: 900 } });
    await p.goto(pathToFileURL(hf).href); await p.waitForTimeout(400);
    await (await p.$('#c')).screenshot({ path: out + '/' + im.file });
    await p.close();
  }
  await b.close();
})();
