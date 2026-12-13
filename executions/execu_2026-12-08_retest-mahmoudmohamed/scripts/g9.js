// 3191-01..03 on live (widget from staging CRM): guided path → Ask our assistant → note + greeting → ask → answer + citation
const {open,openHelp,SS,saveState}=require('./uihelp');const Q=process.env.Q||'How do I reset my password?';
(async()=>{const {b,p,net}=await open('ndc-staging-owner');globalThis.PG=p;const o={};const f=await openHelp(p,'https://staging-crm.taviportal.com');
const T=async()=>(await f.locator('body').innerText()).replace(/\s+/g,' ');const go=async l=>{await f.getByText(l,{exact:false}).first().click({timeout:15000});await p.waitForTimeout(3000)};
await go('Signing in and users');await go('I forgot my password');await go('Reset your password');await go('I still need help');
o.panelButtons=(await f.locator('button:visible').allInnerTexts()).map(x=>x.trim()).slice(0,4);await p.screenshot({path:SS+'3191-01-live-panel.png'});
await go('Ask our assistant');await p.waitForTimeout(6000);o.chatOpen=(await T()).slice(0,900);await p.screenshot({path:SS+'3191-02-live-chat-open.png'});
o.frames=p.frames().map(x=>x.url().replace(/\?.*/,'').slice(0,90));
const box=f.locator('textarea:visible,[contenteditable=true]:visible,input[type=text]:visible').last();o.box=await box.count();
if(o.box){o.boxH=await box.evaluate(e=>e.getBoundingClientRect().height);await box.fill(Q);await p.keyboard.press('Enter');
 for(let i=0;i<40;i++){await p.waitForTimeout(1500);const t=await T();if(/Did this answer|answer your question/i.test(t))break}
 o.afterAsk=(await T()).slice(0,1600);o.links=await f.$$eval('a',e=>e.map(a=>a.innerText.trim()+' -> '+a.getAttribute('href')).filter(x=>/article|kb|help/i.test(x)).slice(0,6));await p.screenshot({path:SS+'3191-03-live-answer.png'})}
await saveState(p.context());await b.close();console.log(JSON.stringify(o,null,1));console.log('NET',JSON.stringify(net.filter(x=>/assistant|chat|conversation|visits/i.test(x.u)).map(x=>x.m+' '+(x.s||'')+' '+x.u.replace(/https:\/\/[^/]+\/api\/v1\/help-center\/public\/hc1[^/]+/,'').slice(0,110)).slice(-14),null,1))})().catch(async e=>{await globalThis.PG?.screenshot({path:SS+'g9-err.png'}).catch(()=>{});console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
