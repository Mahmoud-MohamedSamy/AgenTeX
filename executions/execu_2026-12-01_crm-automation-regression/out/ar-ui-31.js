await go('/settings/automation/assignment-rules'); await page.locator('nav, header').first().waitFor({ timeout: 60000 }).catch(() => {}); await sleep(12000);
await shot('ar-31-user-page');
const t = await text(); const k = t.indexOf('Assignment Rules');
return { url: page.url(), create: t.includes('Create Assignment Rule'), noPerm: /permission|don't have access/i.test(t), snippet: t.slice(Math.max(0, t.length - 600)).replace(/\n+/g, ' | ') };
