const r={};const E=RUN+'/evidence/sec';fs.mkdirSync(E,{recursive:true});const WID='8235ca39-3348-4039-9190-134f6f76a0a0';
await go('/settings/self-service/help-widgets/'+WID+'?tab=security');await sleep(4000);if(/login/.test(page.url())){r.login=await signIn();await go('/settings/self-service/help-widgets/'+WID+'?tab=security')}for(let i=0;i<20;i++){if(await page.getByText('How visitors sign in').count())break;await sleep(2000)}
const T=async()=>(await text());r.c39_preview=(await T()).includes('Sign in to submit a ticket');await page.screenshot({path:E+'/0-start.png',fullPage:true});
// c2 switch to JWT shows fields
await page.getByText('Your site signs them in (JWT)').click();await sleep(1500);const t2=await T();
r.c2_jwtFields={deployment:/Deployment/.test(t2),secret:/Secret key/.test(t2),refused:/Recent refused sign-ins/.test(t2),required:/Required for JWT/.test(t2)};await page.screenshot({path:E+'/c2-jwt-selected.png',fullPage:true});
r.c38_previewDuringEdit=(await T()).includes('Saved version');
// c40 unsaved bar
r.c40_unsavedUi=(await T()).match(/(Unsaved changes|Discard|Save changes|Save)[^\n]{0,40}/g)?.slice(0,6);
// c3 back to HC accounts
await page.getByText('Help Center accounts',{exact:false}).first().click();await sleep(1500);const t3=await T();r.c3_backHc={deployment:/Deployment/.test(t3),secret:/Secret key/.test(t3),domainsHint:/(every site may show|Only these sites)/.exec(t3)?.[0]};
// c18 Add disabled when empty, Enter adds
const inp=page.locator('input[placeholder*="example.com"]').first();const add=page.getByRole('button',{name:/^Add$/}).first();
r.c18_addDisabledEmpty=await add.isDisabled();await inp.fill('https://qa-ui.example.com');r.c18_addEnabledFilled=!(await add.isDisabled());await inp.press('Enter');await sleep(1000);
r.c18_afterEnter=(await T()).match(/qa-ui\.example\.com|Only these sites[^\n]*/g);
await inp.fill('qa-bad');await inp.press('Enter');await sleep(800);r.c18_invalidMsg=(await T()).match(/Use a website address[^\n]*|Enter a[^\n]*/g);
// c17 remove via x
const rm=page.getByRole('button',{name:/Remove https:\/\/qa-ui\.example\.com/}).first();r.c17_removeBtn=await rm.count();if(r.c17_removeBtn){await rm.click();await sleep(800)}r.c17_afterRemove=(await T()).match(/qa-ui\.example\.com|The list is empty[^\n]*/g);await page.screenshot({path:E+'/c17-18-domains.png',fullPage:true});
// c40 discard / leave warning
r.c40_bar=(await T()).match(/(Unsaved|unsaved|Discard|You have)[^\n]{0,60}/g);
page.on('dialog',async d=>{r.c40_dialog=d.message();await d.dismiss()});
const disc=page.getByRole('button',{name:/Discard/i}).first();r.c40_discardBtn=await disc.count();
await page.getByText('Your site signs them in (JWT)').click();await sleep(800);
const navTo=page.getByRole('link',{name:/Help widgets/}).first();if(await navTo.count()){await navTo.click().catch(()=>{});await sleep(2500)}r.c40_afterNavAttempt=page.url().includes(WID);r.c40_leaveText=(await T()).match(/(leave|Leave|unsaved|Unsaved|discard)[^\n]{0,80}/g)?.slice(0,4);await page.screenshot({path:E+'/c40-leave.png'});
// discard everything
const d2=page.getByRole('button',{name:/Discard|Leave|Stay/i});r.c40_buttons=await d2.allInnerTexts().catch(()=>[]);
return r;
