const r={};const E=RUN+'/evidence/sec';const WID='8235ca39-3348-4039-9190-134f6f76a0a0';
await page.goto('https://staging-desk.taviportal.com/login',{waitUntil:'commit',timeout:120000});await page.locator('input[type=email],input[name=email]').first().waitFor({timeout:150000});r.login=await signIn();await go('/settings/self-service/help-widgets/'+WID+'?tab=security');await sleep(8000);
r.url=page.url().replace(/https:\/\/[^/]+/,'');r.text=(await text()).split('\n').filter(l=>l.trim()).slice(0,40).join(' | ').slice(0,700);
r.saveBtn=await page.getByRole('button',{name:'Save'}).count();r.radiosDisabled=await page.locator('input[type=radio]').evaluateAll(a=>a.map(x=>x.disabled));
await page.screenshot({path:E+'/c41-agent.png'});await go('/settings/self-service/help-widgets');await sleep(6000);r.listText=(await text()).split('\n').filter(l=>l.trim()).slice(0,30).join(' | ').slice(0,400);await page.screenshot({path:E+'/c41-agent-list.png'});return r;
