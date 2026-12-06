const r={};const E='gt/';
await signIn();await go('/knowledge-base/dashboard');await page.getByText('Help Center and guided help').first().waitFor({timeout:60000}).catch(()=>{});await sleep(2000);
await page.getByText('Help Center and guided help').first().click();await page.getByText('Guided help',{exact:true}).first().waitFor({timeout:60000}).catch(()=>{});
const sel=page.locator('select').filter({hasText:'Every origin'}).first();r.opts=await sel.locator('option').allInnerTexts();
await sel.selectOption({label:'QA Guided Widget'}).catch(e=>r.selErr=e.message.slice(0,100));
await page.getByText('7 days',{exact:true}).first().click().catch(()=>{});
for(let i=0;i<20;i++){await sleep(2000);const t=(await text());if(/Visits/.test(t)&&!/Loading/.test(t.slice(t.indexOf('Guided help'))))break}
await sleep(3000);const t=(await text()).replace(/\s+/g,' ');const i=t.indexOf('Guided help Started on');r.guided=t.slice(i,i+1500);await shot(E+'s3-guided-insights-qa',{fullPage:true});
return r;
