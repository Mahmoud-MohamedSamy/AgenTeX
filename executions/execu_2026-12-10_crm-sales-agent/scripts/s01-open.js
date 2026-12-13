const net=[];page.on('response',r=>{const u=r.url();if(/\/api\/v1\/agents/.test(u))net.push(r.request().method()+' '+u.replace(/^.*\/api\/v1/,'')+' '+r.status());});
await go('/sales-agent'); await sleep(6000); await shot('s01-sales-agent-empty'); log((await text()).slice(0,1500)); log(net);
