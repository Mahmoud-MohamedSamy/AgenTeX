const r={};const E=RUN+'/evidence/r4';const C=JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame/wt-hc-acct.json','utf8'));
const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
const openTickets=async()=>{await page.evaluate(()=>window.AnywareHelp.open());await sleep(5000);await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);return !(await fr().getByRole('button',{name:'Sign in',exact:true}).count())};
const hcSignIn=async(remember)=>{const [pop]=await Promise.all([ctx.waitForEvent('page',{timeout:30000}),fr().getByRole('button',{name:'Sign in',exact:true}).first().click()]);await pop.waitForLoadState('domcontentloaded');await sleep(5000);
 if(!pop.isClosed()&&await pop.locator('input[type=password]').count()){await pop.locator('input[type=email],input[name=email]').first().fill(C.email);await pop.locator('input[type=password]').first().fill(C.password);if(remember)await pop.getByLabel(/remember me/i).check().catch(()=>{});await pop.getByRole('button',{name:/^sign in$/i}).first().click()}
 for(let i=0;i<20;i++){await sleep(1500);if(pop.isClosed())break}await sleep(3000)};
const ck=async()=>(await ctx.cookies()).filter(c=>/taviportal/.test(c.domain)&&/sess|help|hc|auth/i.test(c.name)).map(c=>c.name+' exp='+(c.expires>0?Math.round((c.expires*1000-Date.now())/86400000*10)/10+'d':'session')+(c.httpOnly?' httpOnly':''));
const storage=async()=>page.frames().find(f=>f.url().includes('embed/help/app'))?.evaluate(()=>({ls:Object.keys(localStorage).filter(k=>/hw|help|sess/i.test(k)),ss:Object.keys(sessionStorage).filter(k=>/hw|help|sess/i.test(k))})).catch(()=>null);
await ctx.clearCookies();await go('/');await sleep(9000);
// A. remember me OFF
r.A_before=await openTickets();if(!r.A_before)await hcSignIn(false);r.A_signedIn=!(await fr().getByRole('button',{name:'Sign in',exact:true}).count());r.A_cookies=await ck();r.A_storage=await storage();
await page.reload();await sleep(9000);r.A_afterReload=await openTickets();
// B. HC site in another tab
const hcUrl=(await ctx.pages()).map(p=>p.url()).find(u=>/\/help\//.test(u));const hp=await ctx.newPage();await hp.goto('https://staging-crm.taviportal.com/help/hc1.a7a7a7a7000000000000000000000004.rDvrZfW_-TBcbb_XkySGodjzQfiQLj80dsTNfdLteDw/my-tickets',{waitUntil:'domcontentloaded'}).catch(()=>{});await sleep(8000);
r.B_hcSite=(await hp.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,200);await hp.screenshot({path:E+'/s1-hc-site.png'});
return r;
