const out={};await go('/sales-agent'); await sleep(9000); await shot('a03-samy-sales-agent'); let t=await text(); out.page=t.slice(t.indexOf('CRM Teamspace')>0?0:0,1200);
out.navHasSalesAgent=/Sales Agent/.test((await page.locator('nav, aside').first().innerText().catch(()=>'')));
await go('/sales-agent/conversations/00000000-0000-0000-0000-000000000001'); await sleep(8000); await shot('a03-samy-conv-url'); t=await text(); out.convUrl=t.slice(0,600);
await go('/sales-agent/cover/me'); await sleep(8000); await shot('a03-samy-cover-me'); t=await text(); const i=t.indexOf('My cover'); out.coverMe=i<0?t.slice(0,400):t.slice(i,i+400);
require("fs").writeFileSync(require("path").resolve(process.cwd(),"../out/s11.json"),JSON.stringify(out,null,1)); return {saved:1};
