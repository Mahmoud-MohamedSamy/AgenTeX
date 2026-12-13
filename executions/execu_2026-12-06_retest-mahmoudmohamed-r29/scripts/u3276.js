const out={};const CSV=RUN+'/out/qa-rt29-uiimp-mx.csv';const MX='29d53ef5-1212-4478-81c4-4acd0a2528ee';
page.on('request',r=>{if(/import\/.*mapping/.test(r.url())&&r.method()==='PUT')out.mappingBody=(r.postData()||'').slice(0,500);});
await page.goto(H+`/modules/${MX}/import`,{waitUntil:'domcontentloaded'});for(let i=0;i<15;i++){await sleep(2000);if(await page.locator('input[type=file]').count())break;}
const so=page.getByRole('button',{name:'Start over'});if(await so.count()){await so.click();await sleep(3000);}
await page.locator('input[type=file]').first().setInputFiles(CSV);await sleep(4000);
const next=async()=>{await page.getByRole('button',{name:/^(Next|Save & next|Save and next)$/}).first().click();await sleep(4000);};
await next();await next();
const desc=async()=>{const sels=page.locator('select');const n=await sels.count();const a=[];for(let i=0;i<n;i++)a.push(await sels.nth(i).evaluate(s=>({sel:s.options[s.selectedIndex]?.text,opts:[...s.options].map(o=>o.value+'='+o.text).filter(x=>/lookup|account|name|match|Do not/i.test(x)).slice(0,12)})));return a;};
out.before=await desc();
const sels=page.locator('select');const n=await sels.count();
for(let i=0;i<n;i++){const o=await sels.nth(i).evaluate(s=>[...s.options].map(o=>o.value));if(o.includes('in_lookup')&&i>0){await sels.nth(i).selectOption('in_lookup');await sleep(2000);break;}}
if(process.env.MB){const ms=page.locator('select').nth(2);await ms.selectOption(process.env.MB);await sleep(1500);}
out.after=(await desc()).slice(2);out.mapText=(await text()).replace(/\n+/g,' | ').match(/File column[\s\S]{0,700}/)?.[0];await shot('3276-ui-mapped-'+(process.env.MB||'auto'));
await next();await next();out.review=(await text()).replace(/\n+/g,' | ').match(/Review and submit[\s\S]{0,1200}/i)?.[0];await shot('3276-ui-review-'+(process.env.MB||'auto'),{fullPage:true});
return out;
