const r={};const E=RUN+'/evidence/sec';await go('/qa-host-wt.html');await sleep(8000);
await page.evaluate(()=>window.AnywareHelp.open());await sleep(6000);let fr=page.frames().find(f=>f.url().includes('embed/help/app'));
r.allow=await page.evaluate(()=>[...document.querySelectorAll('*')].map(e=>e.shadowRoot).filter(Boolean).length);
await fr.getByText('Tickets',{exact:true}).last().click();await sleep(4000);const nb=fr.getByText(/Submit a ticket/i).first();if(await nb.count()){await nb.click();await sleep(5000)}
r.form=(await fr.evaluate(()=>document.body.innerText)).match(/Add a screenshot|Sign in to submit[^\n]*|Attach files[^\n]*/g);
r.policy=await fr.evaluate(()=>document.permissionsPolicy?document.permissionsPolicy.allowsFeature('display-capture'):(document.featurePolicy?document.featurePolicy.allowsFeature('display-capture'):'n/a'));
const add=fr.getByRole('button',{name:/screenshot/i}).first();if(await add.count()){await add.click();await sleep(6000);r.afterClick=(await fr.evaluate(()=>document.body.innerText)).match(/[^\n]*(creenshot|\.png|Remove|capture)[^\n]*/g)?.slice(0,6)}
await page.screenshot({path:E+'/c22-screenshot.png'});return r;
