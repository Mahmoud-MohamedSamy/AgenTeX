const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { pathToFileURL } = require('url');
const B = 'C:/Users/Dell/AppData/Local/Temp/claude/s/313762531880/scratchpad/';
const out = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-07_ios-retest/evidence';
fs.mkdirSync(out, { recursive: true });
// boxes in frame coords (frame 500x900): [x, y, w, h]
const images = require("./images-3078.js");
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
      <div style="font:14px Segoe UI;color:#444;margin:0 10px 14px">${im.sub} <span style="color:#ff3b30"><span style="color:#1f9d45">Green = works</span>.</span><span style="display:none"></div>
      <div style="display:flex">${panels}</div></div></body>`;
    const hf = out + '/c.html'; fs.writeFileSync(hf, html);
    const p = await b.newPage({ viewport: { width: 1700, height: 900 } });
    await p.goto(pathToFileURL(hf).href); await p.waitForTimeout(400);
    await (await p.$('#c')).screenshot({ path: out + '/' + im.file });
    await p.close();
  }
  await b.close();
})();
