const M=process.env.MOD;await page.goto(H+`/modules/${M}`,{waitUntil:'domcontentloaded'});await sleep(8000);
const nb=page.getByRole('button',{name:/^Create .* record$/}).first();log('new btn',await nb.count());await nb.click().catch(e=>log('click err',e.message.slice(0,80)));await sleep(6000);log('url',page.url());
const dlg=page.locator('[role=dialog]').last();const t=(await dlg.count())?await dlg.innerText():await text();for(const f of (process.env.FS||'QA Pk GS,QA Status').split(',')){const i=t.indexOf(f);log(f,'→',t.slice(i,i+80).replace(/\n+/g,' | '));}
await shot(process.env.TAG||'create-form',{fullPage:true});
