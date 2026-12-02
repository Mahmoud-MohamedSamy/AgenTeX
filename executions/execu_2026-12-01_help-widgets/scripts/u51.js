const r={dialogs:[]};const E=RUN+'/evidence/sec';const WID='8235ca39-3348-4039-9190-134f6f76a0a0';page.on('dialog',async d=>{r.dialogs.push(d.type()+': '+d.message());await d.dismiss()});
await go('/settings/self-service/help-widgets/'+WID+'?tab=security');if(/login/.test(page.url())){await signIn();await go('/settings/self-service/help-widgets/'+WID+'?tab=security')}
const pv=async()=>{for(const f of page.frames()){if(f===page.mainFrame())continue;const t=await f.evaluate(()=>document.body?document.body.innerText:'').catch(()=>'');if(t.trim().length>5)return t.slice(0,200).replace(/\n+/g,' | ')}return ''};
let p='';for(let i=0;i<20&&!p;i++){await sleep(2000);p=await pv()}r.c39_preview=p;r.label0=(await text()).match(/Preview\s*\n?\s*(Saved version|Unsaved changes)/)?.[1];await page.screenshot({path:E+'/c39-preview.png'});
// c38: toggle screenshots (unsaved) → label + preview
await page.getByRole('switch').first().click().catch(async()=>{await page.locator('button[role=switch],input[type=checkbox]').last().click()});await sleep(4000);
r.c38_label=(await text()).match(/Preview\s*\n?\s*(Saved version|Unsaved changes)/)?.[1];r.c38_preview=await pv();await page.screenshot({path:E+'/c38-unsaved.png'});
// c40 discard
await page.getByRole('button',{name:'Discard'}).click();await sleep(2000);r.c40_afterDiscard={label:(await text()).match(/Preview\s*\n?\s*(Saved version|Unsaved changes)/)?.[1],bar:/Unsaved changes/.test(await text())};
// c40 leave with unsaved
await page.getByText('Your site signs them in (JWT)').click();await sleep(1000);const back=page.locator('a',{hasText:'Help widgets'}).filter({hasNot:page.locator('xpath=ancestor::nav')}).first();
r.backLinks=await page.locator('a',{hasText:'Help widgets'}).count();const bl=page.getByText('Help widgets',{exact:true});r.backTexts=await bl.count();await bl.nth(Math.min(1,r.backTexts-1)).click();await sleep(3000);
r.c40_urlAfterLeave=page.url().replace(/.*\/settings/,'/settings');r.c40_modal=(await text()).match(/(leave|Leave|discard|Discard|unsaved|Unsaved|Stay|Keep editing)[^\n]{0,80}/g)?.slice(0,6);await page.screenshot({path:E+'/c40-leave2.png'});
return r;
