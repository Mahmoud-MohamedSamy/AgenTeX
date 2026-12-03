const r={};const E=RUN+'/evidence/r4';const C=JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame/wt-hc-acct.json','utf8'));
const HCU='https://staging-crm.taviportal.com/help/hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw';
const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
const openTickets=async()=>{await page.evaluate(()=>window.AnywareHelp.open());await sleep(5000);await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);return !(await fr().getByRole('button',{name:'Sign in',exact:true}).count())};
const hcSignIn=async(remember)=>{const [pop]=await Promise.all([ctx.waitForEvent('page',{timeout:30000}),fr().getByRole('button',{name:'Sign in',exact:true}).first().click()]);await pop.waitForLoadState('domcontentloaded');await sleep(5000);
 if(!pop.isClosed()&&await pop.locator('input[type=password]').count()){await pop.locator('input[type=email],input[name=email]').first().fill(C.email);await pop.locator('input[type=password]').first().fill(C.password);if(remember){const cb=pop.getByLabel(/remember me/i);await cb.check().catch(()=>{});r.rememberChecked=await cb.isChecked().catch(()=>'?')}await pop.getByRole('button',{name:/^sign in$/i}).first().click()}
 for(let i=0;i<20;i++){await sleep(1500);if(pop.isClosed())break}await sleep(3000)};
const keys=async p=>p.evaluate(()=>({ls:Object.keys(localStorage),ss:Object.keys(sessionStorage)}));
await go('/');await sleep(9000);if(await openTickets()){await page.evaluate(()=>window.AnywareHelp.logout());await sleep(3000);await openTickets()}
await hcSignIn(true);r.signed=await openTickets();
const hp=await ctx.newPage();await hp.goto(HCU,{waitUntil:'domcontentloaded'});await sleep(8000);r.hcStorage=await keys(hp);
const av=hp.getByRole('button',{name:/^MM$|account|profile|mmohamed/i}).first();r.avatar=await av.count();if(r.avatar){await av.click();await sleep(1500);r.menu=(await hp.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').match(/(Sign out|Log out)[^ ]*/i)?.[0];await hp.screenshot({path:E+'/s4-hc-menu.png'})}
const so=hp.getByRole('menuitem',{name:/sign out|log out/i}).or(hp.getByRole('button',{name:/sign out|log out/i})).or(hp.getByRole('link',{name:/sign out|log out/i}));r.soCount=await so.count();
if(r.soCount){await so.first().click();await sleep(6000);r.hcAfter=(await hp.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,120)}
await page.bringToFront();r.widgetNoReload=await openTickets();const row=fr().getByText('QA HW mail check 3 Dec').first();if(await row.count()){await row.click();await sleep(6000);r.openTicketAfterHcSignOut=(await fr().evaluate(()=>document.body.innerText)).replace(/s+/g,' ').slice(0,260);await page.screenshot({path:E+'/s6-widget-stale-open.png'})}await page.reload();await sleep(9000);r.widgetAfterReload=await openTickets();await page.screenshot({path:E+'/s5-widget-after-hc-signout.png'});
const fid=fr();if(fid){const pick=await fid.evaluate(()=>{try{return Object.keys(sessionStorage)}catch(e){return 'x'}});r.widgetSS=pick}
return r;
