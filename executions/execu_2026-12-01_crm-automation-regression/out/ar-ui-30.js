await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/e57089ff-1e56-40a0-96e2-130220608ac5');
await page.getByText('QA REG AR P5 W1').first().waitFor({ timeout: 60000 }).catch(() => {}); await sleep(2000);
await page.getByText('Timeline', { exact: true }).first().click(); await sleep(6000);
await shot('ar-30-timeline', { fullPage: true });
const t = await text(); const k = t.indexOf('Timeline', t.indexOf('Overview'));
return { has: t.includes('QA REG AR P5 W1'), tl: t.slice(k, k + 1500).replace(/\n+/g, ' | ') };
