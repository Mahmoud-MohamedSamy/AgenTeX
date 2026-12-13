const out={net:[]};page.on('response',r=>{if(/search/.test(r.url())&&r.status()>=400)out.net.push(r.status()+' '+r.url().slice(0,120))});
await go('/hq');await sleep(5000);await page.getByRole('link',{name:'Tickets',exact:true}).first().click().catch(()=>page.getByText('Tickets',{exact:true}).first().click());await sleep(9000);
out.url=page.url();await shot('X/x1-12b-tickets-list');out.t=(await text()).slice(0,1200).replace(/[\w.+-]+@[\w.-]+/g,'<email>');
const r=page.getByText('QA HWA X-01 ticket from NDC-Staging app').first();out.found=await r.count();if(out.found){await r.click();await sleep(9000);await shot('X/x1-12-taviportal-ticket98');out.url2=page.url();out.t2=(await text()).slice(0,1500).replace(/[\w.+-]+@[\w.-]+/g,'<email>')}
return out;
