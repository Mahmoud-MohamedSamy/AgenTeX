const r={};const E='gt/';const api=[];page.on('response',async s=>{const u=s.url();if(/\/api\//.test(u)&&/guided|help-center|insight/i.test(u))api.push(s.request().method()+' '+u.replace(/^https:\/\/[^/]+/,'').slice(0,160)+' '+s.status()+' '+(await s.text().catch(()=>'')).slice(0,300))});
await signIn();await go('/knowledge-base/dashboard');await page.getByText('Help Center and guided help').first().waitFor({timeout:60000}).catch(()=>{});await sleep(2000);
const tab=page.getByText('Help Center and guided help').first();r.tab=await tab.count();if(r.tab){await tab.click();await sleep(8000)}
const t=(await text()).replace(/\s+/g,' ');const i=t.indexOf('Guided help',t.indexOf('Help Center and guided help')+30);r.guided=t.slice(Math.max(0,i),i+1500);await shot(E+'s2-guided-insights',{fullPage:true});r.api=api.slice(0,10);
return r;
