const r={};const E=RUN+'/evidence/case5';fs.mkdirSync(E,{recursive:true});
const C=JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame/wt-hc-acct.json','utf8'));const EM=C.email,PW=C.password;
const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
await go('/qa-host-c5.html');await sleep(9000);
r.open=await page.evaluate(()=>window.AnywareHelp?window.AnywareHelp.open().then(()=>'ok',e=>'refused '+JSON.stringify(e)):'no api');await sleep(5000);if(!fr())return r;
await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);r.guest=(await T()).slice(0,200);await page.screenshot({path:E+'/c5-1-guest.png'});
const [pop]=await Promise.all([ctx.waitForEvent('page',{timeout:30000}),fr().getByRole('button',{name:'Sign in',exact:true}).first().click()]);
await pop.waitForLoadState('domcontentloaded');await sleep(6000);r.popupUrl=pop.url().replace(/\?.*/,'?…');r.popupText=(await pop.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,200);await pop.screenshot({path:E+'/c5-2-popup.png'});
r.widgetWhileWaiting=(await T()).slice(0,160);await page.screenshot({path:E+'/c5-3-waiting.png'});
await pop.locator('input[type=email],input[name=email]').first().fill(EM);await pop.locator('input[type=password]').first().fill(PW);
await pop.getByRole('button',{name:/^sign in$/i}).first().click();
for(let i=0;i<20;i++){await sleep(1500);if(pop.isClosed())break}
r.popupClosed=pop.isClosed();if(!pop.isClosed()){r.popupAfter=(await pop.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,250);await pop.screenshot({path:E+'/c5-4-popup-after.png'});await pop.close()}
await sleep(4000);r.widgetAfter=(await T()).slice(0,250);await page.screenshot({path:E+'/c5-5-signed-in.png'});

if(r.popupClosed){await fr().getByText('Tickets',{exact:true}).last().click().catch(()=>{});await sleep(4000);r.ticketsSignedIn=(await T()).slice(0,250);await page.screenshot({path:E+'/c5-6-tickets.png'})}
return r;