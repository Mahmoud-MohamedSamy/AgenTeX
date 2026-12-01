await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/a9f05af2-5c08-459d-b803-f83ac42f15ea');
await page.getByText('QA REG AR P4 imp').first().waitFor({ timeout: 60000 }).catch(() => {});
await sleep(3000);
const t = await text();
const k = t.indexOf('Owner');
await shot('ar-f1-lead-no-owner');
return { has: t.includes('QA REG AR P4 imp'), owner: k >= 0 ? t.slice(k, k + 150).replace(/\n+/g, ' | ') : 'no Owner label', loading: t.includes('Loading…') };
