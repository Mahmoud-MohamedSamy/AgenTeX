const out={q:[]};await go('/hq');await sleep(6000);if(/login|sign-in/i.test(page.url())||/Sign in Desk/.test(await text())){out.signin=true;await signIn();await sleep(6000);await go('/hq');await sleep(6000)}
out.url=page.url().replace(/\?.*/,'');
for(const q of ['QA HWA X-01','ticket','Wonder','support']){
 await page.keyboard.press('Escape').catch(()=>{});await sleep(500);
 await page.getByRole('button',{name:/search or jump/i}).first().click({timeout:5000}).catch(async()=>{await page.keyboard.press('Control+k')});await sleep(1500);
 await page.keyboard.press('Control+a');await page.keyboard.type(q,{delay:40});
 for(let i=0;i<10;i++){await sleep(2500);if(!(await page.getByText('Searching…').count()))break}
 const t=(await text()).replace(/[\w.+-]+@[\w.-]+/g,'<email>');const err=/Something went wrong while searching/i.test(t);
 await shot('RT8/d4-'+q.replace(/\W+/g,'_'));out.q.push({q,err,snip:t.slice(t.indexOf(q),t.indexOf(q)+260)})}
return out;
