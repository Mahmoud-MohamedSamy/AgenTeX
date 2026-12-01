await go('/settings/process-management/review-processes');
for (let i = 0; i < 30; i++) { const t = await text(); if (t.length > 300 && !/^\s*Loading…\s*$/.test(t) && /review/i.test(t)) break; await sleep(2000); }
await sleep(2000); await shot('rp/rp-00-list');
const t = await text(); log(t.slice(0, 3000));
return page.url();
