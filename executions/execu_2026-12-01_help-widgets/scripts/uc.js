const r={};r.login=await signIn();await go('/');await sleep(8000);r.url=page.url();
r.title=(await text()).slice(0,200).replace(/\n/g,' | ');await page.screenshot({path:RUN+'/evidence/r3/console-'+Date.now()+'.png'}).catch(()=>{});
const end=Date.now()+14*60000;while(Date.now()<end){await sleep(20000);await page.mouse.move(200+Math.random()*50,300)}
return r;
