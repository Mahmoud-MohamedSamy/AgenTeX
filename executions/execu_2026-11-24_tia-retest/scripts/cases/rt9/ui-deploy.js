await go('/settings/integrations/tia'); await page.waitForFunction(() => document.body.innerText.includes('Deploy changes') && !/Loading/.test(document.body.innerText.slice(0, 3000)), null, { timeout: 90000 }).catch(() => {}); await sleep(3000);
const dep = page.locator('button', { hasText: /Deploy changes/ }).first();
const R = { deployDisabled: await dep.isDisabled().catch(() => 'n/a'), banner: (await text()).split('\n').filter(l => /not live|choose|before you deploy|custom action|modules it may/i.test(l)).slice(0, 6) };
await shot('RT9-3282-deploy-before');
return R;
