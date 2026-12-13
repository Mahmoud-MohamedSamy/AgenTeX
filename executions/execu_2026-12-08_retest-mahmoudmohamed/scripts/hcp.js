// staging Help Center page: Get help → guided → Talk to a person (guest). HOME_URL env. steps via argv like w1 (click:/text/shot:)
const path=require('path');const {chromium}=require(path.join('D:/Software Testing/Automation/Agentex Installation/Agentex Installation','node_modules/playwright-core'));const SS=path.resolve(__dirname,'../screenshots/raw')+'/';
(async()=>{const b=await chromium.launch({channel:'msedge',headless:!process.env.HEADED});const p=await b.newPage({userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0',viewport:{width:1440,height:900}});const o={steps:[]};const net=[];
p.on('response',r=>{if(/guided|assistant|salesiq|chat|person|session|captcha|turnstile/i.test(r.url())&&!/\.(js|css)(\?|$)/.test(r.url()))net.push(r.status()+' '+r.request().method()+' '+r.url().replace(/\?.*/,'').replace(/hc1\.[\w.-]+/,'HK').replace(/^https:\/\/[^/]+/,'').slice(0,100))});
await p.goto(process.env.HOME_URL,{waitUntil:'domcontentloaded'});await p.waitForTimeout(6000);
const txt=async()=>{const parts=[];for(const g of p.frames()){try{parts.push((await g.locator('body').innerText({timeout:3000})).replace(/\s+/g,' ').slice(0,900))}catch{}}return parts.join(' || ')};
let n=0;for(const st of process.argv.slice(2)){n++;const [k,...r]=st.split(':');const v=r.join(':');try{
 if(k==='click'){let d=false;for(const g of p.frames()){const l=g.getByText(new RegExp(v,'i'));if(await l.count().catch(()=>0)){await l.first().click({timeout:5000});d=true;break}}o.steps.push(n+' '+st+(d?' ✓':' ✗'));await p.waitForTimeout(3500)}
 else if(k==='role'){let d=false;for(const g of p.frames()){const l=g.getByRole('button',{name:new RegExp(v,'i')}).or(g.getByRole('link',{name:new RegExp(v,'i')}));if(await l.count().catch(()=>0)){await l.first().click({timeout:5000});d=true;break}}o.steps.push(n+' '+st+(d?' ✓':' ✗'));await p.waitForTimeout(3500)}
 else if(k==='type'){let d=false;for(const g of [...p.frames()].reverse()){const t=g.locator('textarea:visible,input[type=text]:visible').last();if(await t.count().catch(()=>0)){await t.fill(v);d=true;break}}o.steps.push(n+' type'+(d?' ✓':' ✗'))}
 else if(k==='enter'){await p.keyboard.press('Enter');await p.waitForTimeout(parseInt(v||'12000'))}
 else if(k==='wait')await p.waitForTimeout(parseInt(v));
 else if(k==='text')o['text'+n]=await txt();
 else if(k==='url')o['url'+n]=p.url().replace(/hc1\.[\w.-]+/,'HK');
 else if(k==='shot'){await p.screenshot({path:SS+v+'.png'});o.steps.push(n+' shot '+v)}
}catch(e){o.steps.push(n+' '+st+' ERR '+e.message.split('\n')[0].slice(0,100))}}
o.net=[...new Set(net)].slice(-25);await b.close();console.log(JSON.stringify(o,null,1).replace(/[\w.+-]+@[\w.-]+\.\w+/g,'<email>'))})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
