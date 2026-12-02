const r={dialogs:[]};page.on('dialog',async d=>{r.dialogs.push(d.message());await d.dismiss()});
await go('/');await sleep(15000);
r.hdr=await page.locator('header button,[role=banner] button').evaluateAll(b=>b.map(x=>(x.getAttribute('aria-label')||x.title||x.innerText||'').trim()).filter(Boolean));
const help=page.locator('button[aria-label*="help" i]');r.n=await help.count();
if(r.n){await help.first().click();await sleep(2000);r.menu=(await page.locator('[role=menu]').allInnerTexts().catch(()=>[])).join(' | ');await shot('ui/e1-stg-help-menu');
 const gh=page.locator('[role=menuitem]').filter({hasText:/get help|help/i}).first();if(await gh.count()){await gh.click();await sleep(8000)}}
const fr=page.frames().find(f=>/embed\/help/.test(f.url()));r.frame=!!fr;if(fr){r.frameText=(await fr.evaluate(()=>document.body.innerText)).slice(0,800)}await shot('ui/e1-stg-widget-open');
return r;
