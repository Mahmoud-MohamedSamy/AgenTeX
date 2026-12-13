await go('/settings/security/profiles'); await sleep(3000);
const href = await page.locator('a:visible', { hasText: /^Permissions$/ }).first().getAttribute('href').catch(() => null); log('perm href ' + href);
await go(href || '/settings/security/permissions'); await sleep(5000); await shot('u12-permissions', { fullPage: true });
const t = await text(); log('url ' + page.url().replace(H, '')); log(t.slice(0, 2500).replace(/\n+/g, ' | '));
