const r={};const E=RUN+'/evidence/r4';const C=JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame/wt-hc-acct.json','utf8'));
const HCU='https://staging-crm.taviportal.com/help/hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw';
const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
const openTickets=async()=>{await page.evaluate(()=>window.AnywareHelp.open());await sleep(5000);await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);return !(await fr().getByRole('button',{name:'Sign in',exact:true}).count())};
const hcSignIn=async(remember)=>{const [pop]=await Promise.all([ctx.waitForEvent('page',{timeout:30000}),fr().getByRole('button',{name:'Sign in',exact:true}).first().click()]);await pop.waitForLoadState('domcontentloaded');await sleep(5000);
 if(!pop.isClosed()&&await pop.locator('input[type=password]').count()){await pop.locator('input[type=email],input[name=email]').first().fill(C.email);await pop.locator('input[type=password]').first().fill(C.password);if(remember)await pop.getByLabel(/remember me/i).check().catch(()=>{});await pop.getByRole('button',{name:/^sign in$/i}).first().click()}
 for(let i=0;i<20;i++){await sleep(1500);if(pop.isClosed())break}await sleep(3000)};
const hcState=async(hp)=>{await hp.goto(HCU,{waitUntil:'domcontentloaded'});await sleep(7000);const t=(await hp.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ');return {signedIn:!/\bSign in\b/.test(t.slice(0,300))||/Sign out|My tickets \(|mmohamed|Account/i.test(t.slice(0,400)),head:t.slice(0,140)}};
const ck=async()=>(await ctx.cookies()).filter(c=>/taviportal/.test(c.domain)).map(c=>c.name+' '+(c.expires>0?Math.round((c.expires*1000-Date.now())/86400000*10)/10+'d':'session'));
await ctx.clearCookies();await go('/');await sleep(9000);
// remember ON
if(!(await openTickets()))await hcSignIn(true);r.signedIn=await openTickets();r.cookiesRememberOn=await ck();
const hp=await ctx.newPage();r.hcSiteAfterWidgetSignIn=await hcState(hp);await hp.screenshot({path:E+'/s2-hc-site-signed.png'});
// sign out on HC site
const so=hp.getByRole('button',{name:/sign out|log out/i}).or(hp.getByRole('link',{name:/sign out|log out/i}));
if(!(await so.count())){const acct=hp.getByRole('button',{name:/account|profile|mmohamed|menu/i}).first();if(await acct.count()){await acct.click();await sleep(1500)}}
r.hcSignOutFound=await so.count();if(r.hcSignOutFound){await so.first().click();await sleep(5000)}r.hcAfterSignOut=await hcState(hp);
await page.bringToFront();await page.reload();await sleep(9000);r.widgetAfterHcSignOut=await openTickets();await page.screenshot({path:E+'/s3-widget-after-hc-signout.png'});
// widget sign out -> HC site
if(!r.widgetAfterHcSignOut){await hcSignIn(false)}r.widgetSignedAgain=await openTickets();r.hcBeforeWidgetSignOut=await hcState(hp);
r.widgetLogout=await page.evaluate(()=>window.AnywareHelp.logout().then(()=>'ok',e=>'x'));await sleep(3000);r.hcAfterWidgetSignOut=await hcState(hp);
return r;
