const r={net:[],console:[],frames:[]};const DIR='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/upl/';
const M=s=>String(s).replace(/[\w.+-]+@[\w.-]+/g,'<email>').replace(/"upload_url":"[^"]*"/g,'"upload_url":"…"');
page.on('response',async res=>{const u=res.url();const rt=res.request().resourceType();const meth=res.request().method();
 if(/\/uploads|\/submissions|chat-identity/.test(u)){let b='';try{b=(await res.text()).slice(0,600)}catch{}r.net.push(`${new Date().toISOString().slice(11,19)} ${meth} ${u.replace(/^https:\/\/[^/]+/,'').replace(/hc1\.[^/]+|hw1\.[^/]+/,'KEY').replace(/\?.*/,'')} → ${res.status()} ${M(b)}`)}
 if(rt==='document'&&!/staging-desk/.test(u)){const h=res.headers();r.frames.push({url:u.replace(/([?&](pass|token|sig|hash|user_hash)=)[^&]*/g,'$1…').slice(0,300),status:res.status(),xfo:h['x-frame-options'],csp:(h['content-security-policy']||'').match(/frame-(ancestors|src)[^;]*/g)})}});
page.on('console',m=>{const t=m.text();if(/frame|refused|blocked|CSP|Content Security/i.test(t))r.console.push(m.type()+': '+t.slice(0,400))});
const W=()=>page.frames().find(f=>/crm\.taviportal\.com\/embed\/help/.test(f.url()));
const T=async f=>M(((await f.evaluate(()=>document.body.innerText).catch(()=>''))||'').replace(/\s+/g,' '));
const CL=async(f,t)=>{const l=f.getByText(t,{exact:true});const n=await l.count();for(let i=0;i<n;i++)if(await l.nth(i).isVisible().catch(()=>false)){await l.nth(i).click({timeout:8000}).catch(async()=>l.nth(i).click({force:true}));return true}return false};
await go('/settings');await sleep(8000);if(/Sign in Desk/.test(await text())){await signIn();await sleep(6000);await go('/settings');await sleep(8000)}
await page.getByRole('button',{name:/get help/i}).first().click();for(let i=0;i<15&&!W();i++)await sleep(1000);await sleep(8000);
let f=W();r.widgetUrl=f?f.url().replace(/\?.*/,'').replace(/hw1\.[^/]+/,'KEY'):null;if(!f){await shot('JAM2/0-nowidget');return r}
await shot('JAM2/1-widget');
// ---- PART 1: upload bug
await CL(f,'Tickets');await sleep(4000);(await CL(f,'Submit a ticket'))||(await CL(f,'New ticket'));await sleep(5000);
const inp=f.locator('input[type=file]').first();r.fileInput=await inp.count();
if(r.fileInput){const ok=()=>r.net.filter(x=>/uploads → 200/.test(x)).length;
 for(let i=1;i<=5;i++){await inp.setInputFiles(DIR+`qa-hwa-up${i}.txt`);await sleep(10000)}
 r.ok5=ok();r.list5=(await T(f)).match(/qa-hwa-up\d\.txt[^q]{0,20}/g);await shot('JAM2/2-five');
 const n0=r.net.length;const row=f.getByText('qa-hwa-up2.txt',{exact:true}).first().locator('xpath=ancestor::*[.//button][1]');await row.locator('button').last().click();await sleep(12000);r.reqOnRemove=r.net.slice(n0);
 r.listAfterRemove=(await T(f)).match(/qa-hwa-up\d\.txt[^q]{0,20}/g);
 const n6=r.net.length;await inp.setInputFiles(DIR+'qa-hwa-up6.txt');for(let k=0;k<30&&r.net.length===n6;k++)await sleep(1500);await sleep(2500);r.sixth=r.net.slice(n6);
 r.list6=(await T(f)).match(/qa-hwa-up\d\.txt[^q]{0,20}/g);await shot('JAM2/3-sixth');}
// ---- PART 2: chat tab (fresh widget home)
f=W();await CL(f,'Chat');await sleep(15000);f=W();
r.chatFrames=page.frames().filter(x=>x.parentFrame()===f).map(x=>x.url().replace(/([?&#](pass|token|sig|hash|user_hash|p)=)[^&]*/g,'$1…').slice(0,300));
r.iframeSrc=await f.evaluate(()=>[...document.querySelectorAll('iframe')].map(i=>i.src.replace(/([?&#](pass|token|sig|hash|user_hash|p)=)[^&]*/g,'$1…').slice(0,300))).catch(e=>'ERR');
r.chatText=(await T(f)).slice(0,200);await shot('JAM2/4-chat');
return r;
