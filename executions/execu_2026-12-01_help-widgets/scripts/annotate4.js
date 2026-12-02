// node annotate.js — draws red boxes + numbered callouts on screenshots (evidence/ann/*.png)
const { chromium } = require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/node_modules/playwright');
const fs=require('fs'),path=require('path');const RUN=path.resolve(__dirname,'..');const A=RUN+'/evidence/ann',U=RUN+'/evidence/ui';
const specs=[
 {src:RUN+"/evidence/sec/c17-18-domains.png",out:"ndc3450-domain-no-host.png",marks:[{x:116,y:498,w:118,h:24,t:"\"qa-bad\" accepted as https://qa-bad (no real host) — the server saves it too",side:"none"}]},
 {src:RUN+"/evidence/sec/c40-leave2.png",out:"ndc3449-unsaved-leave.png",marks:[{x:116,y:146,w:104,h:22,t:"With \"Unsaved changes\", clicking ← Help widgets leaves at once — no warning, edits lost",side:"none"},{x:376,y:184,w:110,h:20,t:"",side:"none"}]},
 {src:A+'/raw-3407-before.png',out:'ndc3407-add-screenshot.png',marks:[{x:1060,y:477,w:344,h:40,t:'1  "Add a screenshot" shown after sign-in',side:'left'},{x:1044,y:206,w:376,h:30,t:'2  Clicking it: no picker, no message (browser blocks display-capture in the frame)',side:'left',dy:-70}]},
 {src:A+'/raw-b2-widget-tabs.png',out:'b2-tickets-tab-but-routeTo-refused.png',marks:[{x:1205,y:740,w:54,h:42,t:'Tickets tab is visible…',side:'left'},{x:300,y:120,w:600,h:0,t:'…but on this page AnywareHelp.modules() = ["kb"] and routeTo("tickets") / routeTo("ticket.form") → refused {reason:"module_off"}',side:'none'}]},
 {src:A+'/raw-b4-community.png',out:'b4-community-not-available.png',marks:[{x:1060,y:290,w:350,h:70,t:'1  "This is not available" on the Community tab',side:'left'},{x:1343,y:740,w:76,h:42,t:'2  Community module is on in the widget, but the Help Center community is off (2 requests → 404)',side:'left',dy:40}]},
 {src:U+'/a1-row-menu.png',out:'ndc3389-row-menu-clipped.png',marks:[{x:1235,y:440,w:145,h:42,t:'Row menu (Edit / Disable / Delete) is cut off by the table edge — NDC-3389 still reproduces',side:'left'}]},
 {src:U+'/h3-reply-seen.png',out:'b5-chat-visitor-side.png',marks:[{x:1044,y:206,w:376,h:60,t:'Chat from Wonder Travel reaches Tavi support (operator Mahmoud). Operator side shows only the name "ndc-staging-owner" — email empty, no workspace',side:'left'}]},
 {src:A+'/raw-b11-add-workspace.png',out:'b11-add-workspace-by-id.png',marks:[{x:128,y:733,w:628,h:38,t:'1  Add workspace asks for a Tenant ID typed by hand (UUID) — no list of tenants to pick or toggle',side:'left',dy:-90},{x:768,y:733,w:446,h:38,t:'2  Name is typed by hand too; nothing checks it against the real tenant name',side:'left',dy:-150}]},
];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
 for(const s of specs.slice(0,2)){if(!fs.existsSync(s.src)){console.log('missing',s.src);continue}
  const img='data:image/png;base64,'+fs.readFileSync(s.src).toString('base64');
  const marks=s.marks.map((m,i)=>{const lab=m.side==='none'?`left:${m.x}px;top:${m.y}px;`:`left:${Math.max(10,m.x-470)}px;top:${m.y+(m.dy||0)}px;`;
   return (m.side==='none'?'':`<div class=bx style="left:${m.x-4}px;top:${m.y-4}px;width:${m.w+8}px;height:${m.h+8}px"></div>`)+`<div class=lb style="${lab}">${m.t.replace(/</g,'&lt;')}</div>`}).join('');
  await p.setContent(`<html><body style="margin:0"><div style="position:relative;width:1440px;height:900px;background:url(${img}) no-repeat;background-size:1440px 900px">${marks}</div><style>.bx{position:absolute;border:3px solid #e11d48;border-radius:6px;box-shadow:0 0 0 3px rgba(225,29,72,.25)}.lb{position:absolute;max-width:440px;background:#e11d48;color:#fff;font:600 14px/1.35 Segoe UI,Arial;padding:6px 9px;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,.3)}</style></body></html>`);
  await p.screenshot({path:A+'/'+s.out});console.log('ok',s.out)}
 await b.close()})();
