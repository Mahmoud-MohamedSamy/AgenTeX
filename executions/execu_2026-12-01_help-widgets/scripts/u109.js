const r={};const E='gt/';const api=[];page.on('response',s=>{const u=s.url();if(/\/api\//.test(u)&&!/locales|\.js/.test(u))api.push(s.request().method()+' '+u.replace(/^https:\/\/[^/]+/,'').slice(0,140)+' '+s.status())});
await signIn();await go('/knowledge-base/dashboard');await sleep(8000);
for(let i=0;i<6;i++){await page.mouse.wheel(0,1500);await sleep(1200)}
const t=(await text()).replace(/\s+/g,' ');const i=t.indexOf('Guided help');r.found=i;r.guided=i>=0?t.slice(i,i+1200):t.slice(0,600);await shot(E+'s1-kb-dashboard',{fullPage:true});
r.api=api.filter(a=>/guid|insight|kb|dashboard/i.test(a)).slice(0,20);
return r;
