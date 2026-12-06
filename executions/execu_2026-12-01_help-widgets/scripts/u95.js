const r={};const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const H=[];page.on('request',q=>{const u=q.url();if(/guided\/tree/.test(u)){const h=q.headers();H.push({url:u.replace(/public\/[^/]+\//,'public/<hk>/'),hdr:Object.fromEntries(Object.entries(h).map(([k,v])=>[k,/session|auth/i.test(k)?'<'+v.length+'>':v]))})}});
page.on('response',async s=>{if(/guided\/tree/.test(s.url()))H.push({status:s.status(),body:(await s.text().catch(()=>'')).slice(0,200)})});
await go('/qa-host-gt.html?guest=1');await sleep(8000);
await page.evaluate(()=>window.AnywareHelp.login(()=>fetch('/token?sub=qa-gt-1&email=qa.gt.user1@example.com&name=QA%20GT%20User%201&org=11111111-2222-4333-8444-5555555555b2&orgName=QA%20GT%20Org').then(x=>x.text())));await sleep(4000);
await page.evaluate(()=>window.AnywareHelp.setContext({app:'desk'}));await sleep(1000);
await page.evaluate(()=>window.AnywareHelp.startGuided({app:'desk',mode:'person'}).catch(()=>{}));await sleep(6000);
r.H=H;return r;
