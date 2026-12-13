const st=JSON.parse(require('fs').readFileSync(require('path').resolve(process.cwd(),'../out/state.json'),'utf8'));
await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/'+st.leads[0]); await page.getByText('QA SA D2 one').first().waitFor({timeout:150000}).catch(()=>log('no name')); await sleep(5000);
await shot('d08-lead-page'); const t=await text(); const i=t.indexOf('QA SA D2 one'); log('LEAD '+t.slice(i,i+1500));
log('owner mentions: '+(t.match(/.{0,40}(Owner|QA SA Sales Agent|AI Sales Agent).{0,60}/g)||[]).slice(0,8).join(' || '));
await go('/settings/automation/assignment-rules?module=leads'); await sleep(8000); await shot('d01-rules-list'); const t2=await text(); const k=t2.indexOf('QA SA rule agent'); log('RULES '+(k<0?'rule not shown':t2.slice(k-50,k+300)));
