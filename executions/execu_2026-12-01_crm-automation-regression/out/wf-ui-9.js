const SIDE = /^(B:)?(EN|GENERAL|Users|Billing|Personal|Company|Signals|Recycle|Plan|SECURITY|Profiles|Report|Permissions|Security|Partner|Your|Org|Audit|Login|CHANNELS|CUSTOM|Modules|Pipelines|Teamspace|Data|Capab|Timeline|Activity|Client|Global|Skills|Email T|Email S|AUTOMATION|Workflow|Assignment|Actions|Execution|Scoring|PROCESS|Blueprints|Approval|Review|INTEGR|API|Web|AI|Tia|Custom Actions|Google|Referral|CRM|STORAGE|Usage|Buckets|Storage|Search|Exports|Calendar|Reminders|Received|Known|Help|Open app|Settings|ND|1)\b/;
const VIS = async () => (await page.locator('button,input,select,textarea,[role=combobox],[role=option],[role=radio],[role=menuitem],label').evaluateAll(es => es.filter(e => e.offsetParent).map(e => (e.tagName[0] + ':' + (e.innerText || e.placeholder || e.getAttribute('aria-label') || e.name || e.value || '')).trim().replace(/\s+/g, ' ').slice(0, 45)))).filter(s => !SIDE.test(s.slice(2)) && !/(Set fields|Set the record owner|POST\/PUT|Send an email via|Create a task|Create a record in|Schedule a|Apply tags|Take tags|Give the record|Run one of your|Pick a saved|Close)/.test(s));
await go('/settings/automation/workflow-rules');
log('lsKeys', await page.evaluate(() => { const ks = Object.keys(localStorage).filter(k => /^workflow-rule-draft/.test(k)); ks.forEach(k => localStorage.removeItem(k)); return ks; }));
await go('/settings/automation/workflow-rules/new?moduleId=841043e1-c078-41f9-8d6e-dfd61bee45c3');
await page.getByRole('button', { name: /Save & Activate/ }).first().waitFor({ timeout: 60000 }); await sleep(2500); log('loaded', (await VIS()).slice(0, 30));
if (await page.getByText('(unknown field)').first().isVisible().catch(() => false)) { log('draft restored'); await page.getByText('(unknown field)').first().click(); await sleep(1200); }
else { await page.getByText('No conditions — actions run on every event').first().click(); await sleep(1200); await page.getByText('Leads matching certain conditions').first().click({ force: true }); await sleep(1000); }
let sf = page.getByText('— select field —').first();
if (!(await sf.isVisible().catch(() => false))) { await page.getByText('(unknown field)').first().click().catch(() => {}); await sleep(1200); sf = page.getByText('— select field —').first(); }
log('sfVisible', await sf.isVisible().catch(() => false));
await sf.click(); await sleep(1200);
log('fieldlist', (await VIS()).filter(s => /First|Name|search/i.test(s)).slice(0, 15));
log('hasFirstName', await page.locator('label', { hasText: /^First Name$/ }).count());
const fn = page.getByText('Full Name', { exact: true }).first(); log('fnVis', await fn.isVisible()); await fn.scrollIntoViewIfNeeded().catch(()=>{}); await fn.click({ force: true }); await sleep(1000);
log('afterField', (await VIS()).filter(s => /select field|equals|Full Name|starts/i.test(s)).slice(0, 10));
await page.getByText(/^(equals|is)$/).first().click(); await sleep(1000);
log('ops', (await VIS()).filter(s => /starts|contains|equal/i.test(s)).slice(0, 12));
await page.locator('label,[role=option],button', { hasText: /^starts with$/ }).first().click(); await sleep(800);
await page.locator('input[value=""]').filter({ hasNot: page.locator('[type=radio]') });
const valIn = page.locator('div:has(> button:has-text("starts with")) input, input[placeholder*="value" i]').first();
log('valIn', await valIn.count());
if (await valIn.count()) await valIn.fill('QA REG WF 01');
const vin = page.locator('xpath=//button[normalize-space()="starts with"]/following::input[1]').first();
await vin.fill('QA REG WF 01'); await sleep(500);
await page.getByRole('button', { name: 'Done', exact: true }).nth(1).click().catch(e => log('done err', String(e).slice(0, 60))); await sleep(1200);
await page.getByRole('button', { name: 'Add action', exact: true }).first().click(); await sleep(1200);
await page.getByRole('button', { name: /^Field Update/ }).first().click(); await sleep(2000);
await page.getByRole('button', { name: 'Add field', exact: true }).first().click(); await sleep(2000);
await page.locator('xpath=//button[normalize-space()="Remove Name"]/preceding::button[1]').first().click(); await sleep(1500); log('picker', (await VIS()).filter(s => /Company|Search/i.test(s)).slice(0, 6));
const co = page.getByText('Company', { exact: true }).first(); log('coVis', await co.isVisible().catch(() => false)); await co.scrollIntoViewIfNeeded().catch(() => {}); await co.click({ force: true }); await sleep(1000);
const fin = page.locator('xpath=//button[normalize-space()="Company"]/following::input[1]').first(); await fin.fill('WF01 screen'); await sleep(500);
log('beforeSave', (await VIS()).slice(34, 60));
await page.getByRole('button', { name: /Save & Activate/ }).first().click(); await sleep(5000);
log('afterSave', page.url(), (await text()).replace(/s+/g, ' ').match(/(saved|activated|error|required|invalid)[^.]{0,120}/gi));
await shot('../WF/wf-01-addfield', { fullPage: true });
await shot('../WF/wf-01-action', { fullPage: true });
return 'ok';
