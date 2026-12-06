const r={};const E='gt/';const api=[];page.on('response',s=>{const u=s.url();if(/guided|insight|visit/i.test(u)&&/api/.test(u))api.push(s.request().method()+' '+u.replace(/^https:\/\/[^/]+/,'').slice(0,140)+' '+s.status())});
r.si=await signIn();await go('/knowledge-base');await sleep(5000);
const tabs=await page.evaluate(()=>[...document.querySelectorAll('[role=tab],button,a')].map(b=>b.innerText.trim()).filter(t=>t&&t.length<40).slice(0,60));r.tabs=tabs.filter(t=>/insight|dashboard|guided|report|overview/i.test(t));
const t=page.getByText(/Insights|Dashboard/).first();if(await t.count()){await t.click();await sleep(5000)}
const g=page.getByText('Guided help',{exact:true}).first();if(await g.count()){await g.click();await sleep(6000)}
r.text=(await text()).replace(/\s+/g,' ');const i=r.text.indexOf('Guided help');r.guided=r.text.slice(Math.max(0,i),i+900);delete r.text;await shot(E+'s1-kb-guided-insights',{fullPage:true});r.api=api;r.url=page.url();
return r;
