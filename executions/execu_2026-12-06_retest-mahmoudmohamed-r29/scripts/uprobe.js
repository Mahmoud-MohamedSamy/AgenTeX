page.on('response',r=>{const u=r.url();if(/\/api\//.test(u))log('resp',r.status(),u.replace(/\?.*/,'').slice(0,120));});
await page.goto(H+'/');await sleep(8000);log('url',page.url());
log('cookies',(await ctx.cookies()).map(c=>c.name+'@'+c.domain+c.path));
log('ls',await page.evaluate(()=>Object.keys(localStorage)),'ss',await page.evaluate(()=>Object.keys(sessionStorage)));
