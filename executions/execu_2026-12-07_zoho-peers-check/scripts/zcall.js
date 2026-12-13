// node zcall.js <state> <org> <calls.json|-> : runs [[method,path,body?],...] through the signed-in page context; prints status + masked body.
const fs=require('fs'),path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
const [st,org,cf]=process.argv.slice(2);const calls=JSON.parse(cf==='-'?fs.readFileSync(0,'utf8'):fs.readFileSync(cf,'utf8'));const MAX=+(process.env.MAX||600);
(async()=>{const b=await chromium.launch({headless:true,channel:'msedge',args:['--disable-http2','--disable-gpu']});const ctx=await b.newContext({storageState:st});const page=await ctx.newPage();
 await page.goto('https://crm.zoho.com/crm/org'+org+'/tab/Home/begin',{waitUntil:'domcontentloaded',timeout:90000});await page.waitForTimeout(8000);
 const ck=(await ctx.cookies('https://crm.zoho.com')).find(c=>c.name==='crmcsr');const H={'X-ZCSRF-TOKEN':'crmcsrfparam='+(ck?ck.value:''),'X-CRM-ORG':org,'X-Requested-With':'XMLHttpRequest'};
 const out=[];for(const [m,p,d] of calls){const r=await ctx.request.fetch('https://crm.zoho.com'+p,{method:m,headers:{...H,...(d?{'Content-Type':'application/json'}:{})},data:d?JSON.stringify(d):undefined,timeout:60000});const t=await r.text();out.push({m,p,s:r.status(),t});
  console.log(r.status(),m,p,t.replace(/"[^"]*@[^"]*"/g,'"<e>"').replace(/\s+/g,' ').slice(0,MAX));}
 if(process.env.SAVE)fs.writeFileSync(process.env.SAVE,JSON.stringify(out.map(o=>({...o,t:o.t.replace(/"[^"]*@[^"]*"/g,'"<e>"')})),null,1));
 await b.close();})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
