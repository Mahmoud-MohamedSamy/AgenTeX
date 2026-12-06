const r={};let cap=null;
page.on('request',async q=>{if(/guided\/tree/.test(q.url())&&!cap){cap={url:q.url(),h:await q.allHeaders(),m:q.method()}}});
await go('/qa-host-gt.html?guest=1');await sleep(8000);
await page.evaluate(()=>window.AnywareHelp.login(()=>fetch('/token?sub=qa-gt-1&email=qa.gt.user1@example.com&name=QA%20GT%20User%201&org=11111111-2222-4333-8444-5555555555b2&orgName=QA%20GT%20Org').then(x=>x.text())));await sleep(6000);
if(!cap)return 'no call';
r.headerNames=Object.keys(cap.h);const keep=Object.fromEntries(Object.entries(cap.h).filter(([k])=>!/^:|^host$|^connection$|^content-length$/i.test(k)));
const f=async h=>{const x=await fetch(cap.url,{headers:h});return x.status+' '+(await x.text()).slice(0,60)};
r.replayAll=await f(keep);
for(const k of Object.keys(keep).filter(k=>!/session/i.test(k))){const h={...keep};delete h[k];r['without_'+k]=await f(h)}
r.vals=Object.fromEntries(Object.entries(keep).filter(([k])=>!/session|cookie|auth/i.test(k)));
return r;
