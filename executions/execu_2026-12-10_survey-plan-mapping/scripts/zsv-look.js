// node zsv-look.js <name> <hash-or-url> [clickText...] : open Zoho Survey page read-only with saved state, optional clicks by visible text, dump text + links + screenshot.
const path=require('path');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation';const R=P+'/executions/execu_2026-12-10_survey-plan-mapping';
const {chromium}=require(path.join(P,'node_modules/playwright-core'));const fs=require('fs');
(async()=>{const [name,target,...clicks]=process.argv.slice(2);const b=await chromium.launch({headless:false,channel:'msedge',args:['--disable-http2']});
 const ctx=await b.newContext({viewport:{width:1600,height:1000},storageState:R+'/zsv-state.json'});const page=await ctx.newPage();
 const base='https://survey.zoho.com/survey/newui#/portal/950309646/department/NPBh5T/';
 await page.goto(target.startsWith('http')?target:base+target,{waitUntil:'domcontentloaded',timeout:90000});await page.waitForTimeout(12000);
 for(const c of clicks){if(c.startsWith("xy:")){const [x,y]=c.slice(3).split(",").map(Number);await page.mouse.click(x,y);await page.waitForTimeout(5000);continue}const l=page.getByText(c,{exact:true}).first();try{const bx=await l.boundingBox();if(bx){await page.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2)}else console.log('no box',c)}catch(e){console.log('miss',c)}await page.waitForTimeout(5000)}
 const t=(await page.innerText('body').catch(()=>'')).replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n');
 const links=await page.$$eval('a[href]',a=>[...new Set(a.map(x=>x.getAttribute('href')).filter(h=>h&&h.includes('#')))]).catch(()=>[]);
 fs.writeFileSync(R+'/shots/'+name+'.txt',page.url()+'\n'+t+'\nLINKS\n'+links.join('\n'));
 await page.screenshot({path:R+'/shots/'+name+'.png',fullPage:false});console.log(page.url());console.log(t.slice(0,2500));console.log('LINKS',links.slice(0,80).join(' | '));await b.close()})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
