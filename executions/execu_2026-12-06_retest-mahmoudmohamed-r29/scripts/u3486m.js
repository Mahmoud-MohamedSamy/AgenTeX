page.on('response',r=>{const u=r.url();if(/api\/v1\/reporting/.test(u))log('resp',r.status(),r.request().method(),u.replace(H,'').replace(/\?.*/,'').slice(0,120));});
await page.goto(H+'/reports');await sleep(7000);
const hrefs=await page.$$eval('a',as=>as.filter(a=>a.innerText.trim()==='test').map(a=>a.getAttribute('href')));log('hrefs',hrefs);
const el=page.getByText('test',{exact:true}).first();await el.click();await sleep(10000);log('url',page.url());
const t=await text('main').catch(()=>'');log(t.slice(0,700).replace(/\n+/g,' ⏎ '));await shot('3486-M-report-open');
