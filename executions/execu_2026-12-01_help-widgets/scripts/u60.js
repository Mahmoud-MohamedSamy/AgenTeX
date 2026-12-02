const r={step:process.env.STEP};const E=RUN+'/evidence/perm';fs.mkdirSync(E,{recursive:true});const WID='8235ca39-3348-4039-9190-134f6f76a0a0';
await ctx.clearCookies();await page.goto('https://staging-desk.taviportal.com/login',{waitUntil:'commit'}).catch(()=>{});await page.evaluate(()=>{try{localStorage.clear();sessionStorage.clear()}catch{}}).catch(()=>{});
await page.goto('https://staging-desk.taviportal.com/login',{waitUntil:'commit'});await page.locator('input[type=email],input[name=email]').first().waitFor({timeout:150000});await signIn();
await sleep(15000);r.getHelpBtn=await page.locator('button[aria-label="Get help"]').count();
await go('/settings/self-service/help-widgets');await sleep(8000);const t1=await text();r.list=t1.match(/(You cannot open help widgets[^\n]*|New widget|Test Help Widget|read[- ]only[^\n]*|You can view[^\n]*)/gi)?.slice(0,5);await page.screenshot({path:E+'/'+r.step+'-list.png'});
await go('/settings/self-service/help-widgets/'+WID+'?tab=security');await sleep(9000);const t2=await text();
r.editor={save:await page.getByRole('button',{name:'Save'}).count(),radiosDisabled:await page.locator('input[type=radio]').evaluateAll(a=>a.map(x=>x.disabled)),addDisabled:await page.getByRole('button',{name:/^Add$/}).isDisabled().catch(()=>'n/a'),note:t2.match(/(You cannot[^\n]*|read[- ]only[^\n]*|only view[^\n]*|ask an administrator[^\n]*)/gi)?.slice(0,3)};
await page.screenshot({path:E+'/'+r.step+'-editor.png'});return r;
