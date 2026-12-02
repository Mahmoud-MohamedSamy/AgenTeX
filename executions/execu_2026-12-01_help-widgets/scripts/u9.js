const r={net:[],cons:[]};page.on('response',x=>{const u=x.url();if(/omnichannel|salesiq|visitor|chat/.test(u)&&!/\.(css|js|woff2?)$/.test(u))r.net.push(x.status()+' '+x.request().method()+' '+u.replace(/hw\w?1\.[\w.-]+/g,'<k>').slice(0,130))});
page.on('console',m=>r.cons.push(m.type()+': '+m.text().slice(0,160)));
await go('/');await sleep(30000);await page.locator('button[aria-label="Get help"]').click();await sleep(10000);
const fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));await fr.getByText('Chat',{exact:true}).last().click();await sleep(45000);
const cf=page.frames().find(f=>/omnichannel/.test(f.url()));r.html=cf?(await cf.content()).length:0;r.txt=cf?(await cf.evaluate(()=>document.body.innerText+' | '+document.body.children.length)).slice(0,300):'';
r.cons=r.cons.filter(c=>!/^log|debug|info/.test(c)).slice(0,15);await shot('ui/h1-chat-45s');return r;
