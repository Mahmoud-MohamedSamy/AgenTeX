eval(require('fs').readFileSync(process.cwd() + '/out/rp-ui-open.js', 'utf8'));
await openNew('QA REG RP probe', 'Leads', 'QA REG Layout RP');
await page.getByText('Leads matching certain conditions').click(); await sleep(1200);
await page.getByRole('button', { name: /select field/ }).first().click(); await sleep(800);
await opt(/^Full Name$/).click(); await sleep(800);
const html = await page.locator('xpath=//*[text()="Entry criteria"]/..').first().innerHTML();
log(html.replace(/class="[^"]*"/g, '').replace(/<svg.*?<\/svg>/g, '').slice(0, 3000));
return 1;
