await go('/hq');await sleep(6000);const out={net:[],con:[]};
page.on('response',r=>{if(/taviportal\.com\/(api\/v1\/help-center|embed)/.test(r.url())&&!/assets/.test(r.url()))out.net.push(Math.round(performance.now()/1000)+'s '+r.status()+' '+r.request().method()+' '+r.url().replace(/hw1\.[\w.-]+/,'<key>').replace('https://crm.taviportal.com/api/v1/help-center/public','').slice(0,120))});
page.on('requestfailed',r=>out.net.push('FAILED '+r.url().slice(0,120)+' '+r.failure()?.errorText));
page.on('console',m=>{if(m.type()!=='log')out.con.push(m.type()+': '+m.text().slice(0,200))});
await page.getByRole('button',{name:/^help$/i}).last().click();
for(let i=0;i<8;i++){await sleep(5000);const f=page.frames().find(x=>/embed\/help/.test(x.url()));const t=f?await f.evaluate(()=>document.body.innerText):'';if(!/Loading…/.test(t)){out.loadedAfter=(i+1)*5;break}}
await shot('X/x1-02-widget-open');const f=page.frames().find(x=>/embed\/help/.test(x.url()));if(f)out.wtext=(await f.evaluate(()=>document.body.innerText)).slice(0,1500);
out.con=out.con.slice(0,15);return out;
