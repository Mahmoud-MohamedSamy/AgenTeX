await page.goto(H+`/modules/${process.env.MOD}/records/new?layout=${process.env.LAY}`,{waitUntil:'domcontentloaded'});await sleep(10000);log('url',page.url());
const t=await text();for(const f of (process.env.FS||'Priority').split(',')){const i=t.indexOf(f);log(f,'→',t.slice(i,i+60).replace(/\n+/g,' | '));}
const pr=page.getByText('Priority',{exact:true}).first();await pr.evaluate(e=>e.scrollIntoView({block:'center'})).catch(()=>{});await sleep(800);await shot(process.env.TAG);
