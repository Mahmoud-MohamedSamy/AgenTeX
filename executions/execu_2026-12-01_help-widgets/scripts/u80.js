const r={};const E=RUN+'/evidence/r4';fs.mkdirSync(E,{recursive:true});const C=JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame/wt-hc-acct.json','utf8'));
const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
await go('/');await sleep(9000);r.open=await page.evaluate(()=>window.AnywareHelp.open().then(()=>'ok',e=>'refused '+JSON.stringify(e)));await sleep(5000);
await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);
if(await fr().getByRole('button',{name:'Sign in',exact:true}).count()){const [pop]=await Promise.all([ctx.waitForEvent('page',{timeout:30000}),fr().getByRole('button',{name:'Sign in',exact:true}).first().click()]);await pop.waitForLoadState('domcontentloaded');await sleep(5000);
 if(!pop.isClosed()&&await pop.locator('input[type=password]').count()){await pop.locator('input[type=email],input[name=email]').first().fill(C.email);await pop.locator('input[type=password]').first().fill(C.password);await pop.getByRole('button',{name:/^sign in$/i}).first().click()}
 for(let i=0;i<20;i++){await sleep(1500);if(pop.isClosed())break}r.popupClosed=pop.isClosed();await sleep(3000)}
r.afterSignIn=(await T()).slice(0,160);
const tech=fr().getByText('Tech',{exact:true}).first();if(await tech.count()){await tech.click();await sleep(3000)}else{await fr().getByText('Submit a ticket',{exact:true}).first().click();await sleep(3000);if(await fr().getByText('Tech',{exact:true}).count()){await fr().getByText('Tech',{exact:true}).first().click();await sleep(3000)}}
r.form=(await T()).slice(0,300);await page.screenshot({path:E+'/m1-form.png'});
const inputs=await fr().locator('input:visible,textarea:visible,[contenteditable=true]:visible').evaluateAll(a=>a.map(x=>(x.tagName+' '+(x.name||x.id||x.getAttribute('aria-label')||x.placeholder||'')).slice(0,60)));r.inputs=inputs;
return r;
