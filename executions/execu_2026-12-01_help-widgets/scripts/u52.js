const r={dialogs:[]};const E=RUN+'/evidence/sec';const WID='8235ca39-3348-4039-9190-134f6f76a0a0';const U='/settings/self-service/help-widgets/'+WID+'?tab=security';
page.on('dialog',async d=>{r.dialogs.push(d.type()+': '+d.message());await d.dismiss()});
await go(U);if(/login/.test(page.url())){await signIn();await go(U)}
const pv=async()=>{for(const f of page.frames()){if(f===page.mainFrame())continue;const t=await f.evaluate(()=>document.body?document.body.innerText:'').catch(()=>'');if(t.trim().length>5)return t.slice(0,160).replace(/\n+/g,' | ')}return ''};
await page.getByText('Preview',{exact:true}).first().scrollIntoViewIfNeeded().catch(()=>{});let p='',t0=Date.now();for(let i=0;i<30&&!p;i++){await sleep(2000);p=await pv()}r.c39={secs:Math.round((Date.now()-t0)/1000),preview:p,frames:page.frames().length};await page.screenshot({path:E+'/c39-preview-wait.png'});
// c40 leave via back button
await page.getByText('Your site signs them in (JWT)').click();await sleep(800);
const btns=await page.getByRole('button',{name:/Help widgets/}).count();const links=await page.getByRole('link',{name:/Help widgets/}).count();r.back={btns,links};
const target=btns?page.getByRole('button',{name:/Help widgets/}).first():page.getByRole('link',{name:/Help widgets/}).first();await target.click().catch(e=>r.clickErr=e.message.slice(0,80));await sleep(3000);
r.c40_afterBack=page.url().replace(/.*\/settings/,'/settings');r.c40_modalText=(await text()).match(/(Leave|leave without|Discard changes|Keep editing|Stay|You have unsaved)[^\n]{0,80}/g)?.slice(0,4);await page.screenshot({path:E+'/c40-back.png'});
// c40 via full navigation (beforeunload)
if(page.url().includes(WID)){await page.getByText('Help Center accounts').first().click().catch(()=>{});await page.getByText('Your site signs them in (JWT)').click();await sleep(500);
 const nav=await page.goto('https://staging-desk.taviportal.com/hq',{waitUntil:'domcontentloaded',timeout:20000}).then(()=>'navigated',e=>'blocked: '+e.message.slice(0,60));r.c40_fullNav=nav+' url='+page.url().replace(/https:\/\/[^/]+/,'')}
// verify nothing saved
r.savedAuth='checked via API after';return r;
