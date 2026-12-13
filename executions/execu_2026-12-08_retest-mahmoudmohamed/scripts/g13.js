// Live widget: guided panel → Talk to a person (operator = live owner; read its status first via API in a separate step)
const {open,openHelp,SS,saveState}=require('./uihelp');const TAG=process.env.TAG||'x';
(async()=>{const {b,p,errs}=await open('ndc-staging-owner');globalThis.PG=p;const o={};const resp=[];p.on('response',r=>{if(/guided|assistant|availab|operator|salesiq|handoff|hand-off|chat/i.test(r.url())&&!/\.(js|css)$/.test(r.url()))resp.push(r.status()+' '+r.request().method()+' '+r.url().replace(/\?.*/,'').replace(/hc1\.[\w.-]+|hw1\.[\w.-]+/,'K').slice(0,120))});
const f=await openHelp(p,'https://staging-crm.taviportal.com');const go=async l=>{await f.getByText(l,{exact:false}).first().click({timeout:15000});await p.waitForTimeout(3000)};
await go('Signing in and users');await go('I forgot my password');await go('I still need help');await f.getByText('Talk to a person').first().click();
await p.waitForTimeout(1200);o.during=(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,300);await p.waitForTimeout(8000);
o.after=(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,700);o.buttons=(await f.locator('button:visible').allInnerTexts()).map(x=>x.trim()).filter(Boolean).slice(0,8);
await p.screenshot({path:SS+`3192-${TAG}-live-talk.png`});o.resp=resp.slice(-10);o.errs=errs.slice(-4);await saveState(p.context());await b.close();console.log(JSON.stringify(o,null,1))})().catch(async e=>{await globalThis.PG?.screenshot({path:SS+'g13-err.png'}).catch(()=>{});console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
