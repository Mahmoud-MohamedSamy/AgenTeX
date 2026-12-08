const { chromium } = require('playwright'); const fs=require('fs'), path=require('path'); const {pathToFileURL}=require('url');
(async()=>{ const [,,dir,per]=process.argv; const fr=fs.readdirSync(dir).filter(f=>f.endsWith('.png')).sort(); const n=Number(per||9);
const b=await chromium.launch({channel:'msedge'}); const p=await b.newPage({viewport:{width:1500,height:1000}});
for(let i=0;i<fr.length;i+=n){ const g=fr.slice(i,i+n); const h=`<body style="margin:0;display:flex;flex-wrap:wrap;background:#222">${g.map(f=>`<div style="width:300px;position:relative"><img src="${pathToFileURL(path.join(dir,f)).href}" style="width:300px;height:540px;object-fit:contain"><span style="position:absolute;top:0;left:0;background:yellow;font:bold 18px sans-serif">${Number(f.slice(1,5))/10}s</span></div>`).join('')}</body>`;
const hf=path.join(dir,'..','g.html'); fs.writeFileSync(hf,h); await p.goto(pathToFileURL(hf).href); await p.waitForTimeout(300); await p.screenshot({path:path.join(dir,'..',`grid${i/n}.png`),fullPage:true}); }
await b.close();})();
