const {open,openHelp,SS,saveState}=require('./uihelp');
(async()=>{const {b,p,errs}=await open('ndc-staging-owner');globalThis.PG=p;const o={};const resp=[];p.on('response',r=>{if(/omnichannel|salesiq|livechat|widget\/index/.test(r.url()))resp.push(r.status()+' '+r.url().replace(/\?.*/,'').slice(0,110))});
const f=await openHelp(p,'https://staging-crm.taviportal.com');await f.getByText('Ask our assistant').first().click();await p.waitForTimeout(12000);
const cf=p.frames().find(x=>/omnichannel/.test(x.url()));o.chatFrame=cf?cf.url().replace(/[?#].*/,''):null;o.chatFrameText=cf?(await cf.locator('body').innerText().catch(e=>'ERR '+e.message)).replace(/\s+/g,' ').slice(0,300):null;
o.widgetText=(await f.locator('body').innerText()).replace(/\s+/g,' ').slice(0,200);o.errs=errs.slice(-8);o.resp=resp.slice(-12);await p.screenshot({path:SS+'3191-02-live-chat-unavailable.png'});
await saveState(p.context());await b.close();console.log(JSON.stringify(o,null,1))})().catch(async e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
