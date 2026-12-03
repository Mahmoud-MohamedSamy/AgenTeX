const r={};const E=RUN+'/evidence/r4';const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));
await go('/');await sleep(9000);await page.evaluate(()=>window.AnywareHelp.open());await sleep(5000);await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);
if(!(await fr().getByRole('button',{name:'Sign in',exact:true}).count())){await page.evaluate(()=>window.AnywareHelp.logout());await sleep(3000)}
const [pop]=await Promise.all([ctx.waitForEvent('page',{timeout:30000}),fr().getByRole('button',{name:'Sign in',exact:true}).first().click()]);await pop.waitForLoadState('domcontentloaded');await sleep(6000);
await pop.getByText(/forgot your password/i).first().click();await sleep(5000);r.forgotPage=(await pop.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,200);r.url=pop.url().replace(/^.*\/help\/[^/]+/,'…');await pop.screenshot({path:E+'/f1-forgot.png'});
await pop.locator('input[type=email],input[name=email]').first().fill('mmohamed@anyware.software');await pop.getByRole('button',{name:/send|reset|continue|submit/i}).first().click();await sleep(6000);
r.after=(await pop.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,240);r.at=new Date().toISOString();await pop.screenshot({path:E+'/f2-sent.png'});
r.backLink=await pop.getByText(/back to sign in|sign in/i).count();await pop.close();r.widget=(await fr().evaluate(()=>document.body.innerText)).replace(/\s+/g,' ').slice(0,140);return r;
