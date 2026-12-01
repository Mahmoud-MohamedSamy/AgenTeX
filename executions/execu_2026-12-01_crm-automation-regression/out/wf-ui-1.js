await go('/settings/automation/workflow-rules'); await sleep(4000);
await shot('../WF/wf-ui-list');
const rows = await page.locator('tr').allInnerTexts();
log('rows', rows.filter(r => /QA REG WF|Module|Name/i.test(r)).slice(0, 12).map(r => r.replace(/\s+/g, ' ').slice(0, 200)));
log('buttons', (await page.locator('button').allInnerTexts()).map(s => s.trim()).filter(Boolean).slice(0, 40));
return 'ok';
