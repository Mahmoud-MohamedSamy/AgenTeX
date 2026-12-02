const r={dialogs:[],console:[]};page.on('dialog',async d=>{r.dialogs.push(d.message());await d.dismiss()});page.on('console',m=>{if(/error|warn/i.test(m.type()))r.console.push(m.text().slice(0,200))});
await go('/');for(let i=0;i<30;i++){const s=await page.locator('#st').innerText();if(/signed-in|failed/.test(s))break;await sleep(1000)}r.status=await page.locator('#st').innerText();
r.api=await page.evaluate(()=>Object.keys(window.AnywareHelp||{}));
await page.evaluate(()=>window.AnywareHelp.open());await sleep(4000);await shot('ui/rt-open-signed-in');
const fr=page.frames().find(f=>/embed\/help/.test(f.url()));r.frame=!!fr;if(fr){r.frameText=(await fr.evaluate(()=>document.body.innerText)).slice(0,1200);
 const tabs=await fr.locator('[role=tab],nav button').allInnerTexts().catch(()=>[]);r.tabs=tabs;
 r.a11y=/accessib|text size|contrast|dyslexi/i.test(r.frameText)}
// Z11 routeTo other pages
r.routeCategory=await page.evaluate(()=>window.AnywareHelp.routeTo('kb.category',{id:'x'}).then(()=>'ok',e=>'refused '+JSON.stringify(e)));
r.routeTicket=await page.evaluate(()=>window.AnywareHelp.routeTo('ticket.form').then(()=>'ok',e=>'refused '+JSON.stringify(e)));await sleep(2500);
if(fr){r.formText=(await fr.evaluate(()=>document.body.innerText)).slice(0,900)}await shot('ui/rt-ticket-form');
return r;
