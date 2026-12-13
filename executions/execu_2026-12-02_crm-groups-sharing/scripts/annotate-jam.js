const fs=require('fs'),path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const E='D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/evidence';
const b64=f=>'../ui/'+f;
const S=0.5;const box=(n,x,y,w,h,c)=>`<div class="bx" style="left:${x*S}px;top:${y*S}px;width:${w*S}px;height:${h*S}px;border-color:${c}"><span style="background:${c}">${n}</span></div>`;
const panel=(img,title,boxes)=>`<figure><figcaption>${title}</figcaption><div class="shot"><img src="${b64(img)}">${boxes}</div></figure>`;
const G='#1d7a46',R='#d62d20';
const html=`<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;font:14px/1.45 Segoe UI,Arial,sans-serif;color:#141414;background:#fff;width:1660px}
header{padding:16px 20px;border-bottom:3px solid ${R}}h1{margin:0;font-size:20px}header p{margin:4px 0 0;color:#444}
.row{display:flex;gap:20px;padding:16px 20px}figure{margin:0}figcaption{font-weight:700;margin-bottom:6px}
.shot{position:relative;width:800px;height:450px;border:1px solid #bbb}.shot img{width:800px;height:450px;display:block}
.bx{position:absolute;border:3px solid;border-radius:6px;box-sizing:border-box}.bx span{position:absolute;top:-13px;left:-13px;color:#fff;font-weight:700;width:24px;height:24px;border-radius:50%;text-align:center;line-height:24px;font-size:13px}
table{border-collapse:collapse;margin:0 20px 18px;width:1620px}td,th{border:1px solid #ccc;padding:7px 10px;text-align:left;vertical-align:top}th{background:#f2f2f2}.bad{color:${R};font-weight:700}
</style></head><body>
<header><h1>Sharing Rules | Choosing Criteria blanks the page behind the New Sharing Rule form</h1><p>staging-crm.taviportal.com · build 2026.12.02-027bb5ff · Leads · 3 Dec 2026 · reproduced with the form's text files loading slowly, as in Jam 4d175ada</p></header>
<div class="row">
${panel('u18-before.png','Before: New Sharing Rule open, page visible behind it',box(1,537,169,526,56,G)+box(2,537,233,526,56,G)+box(3,62,58,440,830,G))}
${panel('u18-after.png','After clicking Criteria: page blank, Criteria not selected',box(1,537,169,526,56,R)+box(2,537,233,526,56,R)+box(3,62,58,440,830,R))}
</div>
<table><tr><th>#</th><th>What</th><th>Before</th><th>After clicking Criteria</th><th>Expected</th></tr>
<tr><td>1</td><td>Record owner option</td><td>Selected (default)</td><td class="bad">Still selected</td><td>Not selected once Criteria is chosen</td></tr>
<tr><td>2</td><td>Criteria option</td><td>Not selected</td><td class="bad">Still not selected, however many clicks</td><td>Selected, criteria fields shown</td></tr>
<tr><td>3</td><td>Data Sharing page behind the form</td><td>Rules list visible</td><td class="bad">Blank white until the form is closed</td><td>Page stays visible</td></tr></table>
</body></html>`;
(async()=>{const br=await chromium.launch({headless:true,channel:'msedge',args:['--disable-gpu']}).catch(()=>chromium.launch());const pg=await br.newPage({viewport:{width:1660,height:800}});fs.writeFileSync(E+'/annotated/jam-4d175ada.html',html);await pg.goto('file:///'+E+'/annotated/jam-4d175ada.html');await pg.waitForTimeout(800);const h=await pg.evaluate(()=>document.body.scrollHeight);await pg.setViewportSize({width:1660,height:h});await pg.waitForTimeout(300);await pg.screenshot({path:E+'/annotated/jam-4d175ada-criteria-blank.png'});await br.close();console.log('ok',fs.statSync(E+'/annotated/jam-4d175ada-criteria-blank.png').size);})();
