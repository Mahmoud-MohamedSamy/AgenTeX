const VIS = async (from = 0, n = 80) => (await page.locator('button,input,select,textarea,[role=combobox],[role=option]').evaluateAll(es => es.filter(e => e.offsetParent).map(e => (e.tagName[0] + ':' + (e.innerText || e.placeholder || e.getAttribute('aria-label') || e.name || e.value || '')).trim().replace(/\s+/g, ' ').slice(0, 45)))).filter(s => !/^B:(GENERAL|Users|Billing|Personal|Company|Signals|Recycle|Plan|SECURITY|Profiles|Report|Permissions|Security|Partner|Your|Org|Audit|Login|CHANNELS|CUSTOM|Modules|Pipelines|Teamspace|Data|Capab|Timeline|Activity|Client|Global|Skills|Email T|Email S|AUTOMATION|Workflow|Assignment|Actions|Execution|Scoring|PROCESS|Blueprints|Approval|Review|INTEGR|API|Web|AI|Tia|Custom Actions|Google|Referral|CRM|STORAGE|Usage|Buckets|Storage)/.test(s)).slice(from, from + n);
await go('/settings/automation/workflow-rules/new?moduleId=841043e1-c078-41f9-8d6e-dfd61bee45c3');
await page.getByText('EXECUTE BASED ON').first().waitFor({ timeout: 60000 }); await sleep(2000);
log('init', await VIS(0, 40));
await page.getByText('Leads matching certain conditions').first().click(); await sleep(1500);
log('afterMatching', await VIS(0, 60));
await shot('../WF/wf-01-cond', { fullPage: true });
return 'ok';
