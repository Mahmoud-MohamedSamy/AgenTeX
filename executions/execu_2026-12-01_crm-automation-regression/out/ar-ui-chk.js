const resp = []; page.on('response', async r => { if (/permission|\/me\b|effective|access/i.test(r.url()) && r.request().method() === 'GET') resp.push(r.status() + ' ' + r.url().split('/api/v1')[1]); });
await go('/settings/automation/assignment-rules'); await sleep(8000);
const t = await text(); return { ok: t.includes('Create Assignment Rule'), noPerm: t.includes("don't have permission"), resp: resp.slice(0, 15) };
