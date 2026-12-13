// node uilogin.js <label> <host>  -> signs in once, saves storage state to tmp qa-tavi-tokens (never prints secrets)
const path=require('path'),fs=require('fs'),os=require('os');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const [label,host]=process.argv.slice(2);const rows=fs.readFileSync(path.join(P,'docs/Credentials/TAVI Desk Credentials.csv'),'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(l=>l.split(','));
let c;if(process.env.CJ){const j=JSON.parse(fs.readFileSync(process.env.CJ,'utf8'))[label];c={u:j.email,p:j.password}}else{const r=rows.find(x=>x[0]===label);if(!r)throw new Error('no label');c={u:r[1].trim(),p:r.slice(2).join(',').trim()}}
const out=path.join(os.tmpdir(),'qa-tavi-tokens','r30-ui-'+label+'.json');
const {chromium}=require(path.join(P,'node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});const ctx=await b.newContext({viewport:{width:1440,height:900},...(fs.existsSync(out)?{storageState:out}:{})});const p=await ctx.newPage();
await p.goto(host+'/',{waitUntil:'domcontentloaded',timeout:90000});await p.waitForSelector('input[type=password]',{timeout:120000});
await p.locator('input:not([type=password]):not([type=hidden])').first().fill(c.u);await p.fill('input[type=password]',c.p);await p.locator('form button[type=submit]').first().click();
for(let i=0;i<60;i++){await p.waitForTimeout(1000);const tx=await p.innerText('body').catch(()=>'');if(/organi[sz]ation|workspace/i.test(tx)&&process.env.ORG&&await p.$('text='+process.env.ORG))await p.click('text='+process.env.ORG).catch(()=>{});if(!(await p.$('input[type=password]')))break}
await p.waitForTimeout(6000);const t=await p.innerText('body').catch(()=>'');
if(await p.$('input[type=password]')){await p.screenshot({path:out+'.fail.png'});throw new Error('not signed in')}
await ctx.storageState({path:out});console.log('signed in',p.url(),'state saved',path.basename(out),'| page starts:',t.slice(0,80).replace(/\s+/g,' '));await b.close()})().catch(e=>{console.error('ERR',e.message);process.exit(1)});
