eval(require('fs').readFileSync(require('path').join(process.cwd(), 'zlib.js'), 'utf8'));
const reqs = new Set(); page.on('request', r => { const u = r.url(); if (/supportapi/.test(u) && r.method()==='GET') reqs.add(u.replace(/^https:\/\/[^/]+\/supportapi\/zd\/techegysolutions/, '').replace(/\d{16,}/g, '{id}').slice(0, 140)); });
for (let a = 0; a < 3; a++) { await page.goto('https://desk.zoho.com/agent/techegysolutions/tech/setup', { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {}); try { await page.getByText('Customization', { exact: true }).first().waitFor({ timeout: 90000 }); break; } catch (e) {} }
await sleep(4000); await notNow();
await page.getByText('General Settings', { exact: true }).first().click().catch(e => out.e1 = String(e).slice(0, 100)); await sleep(8000);
out.url = page.url(); out.txt1 = (await body()).slice(0, 1500); await shot('zp6-general');
await page.getByText('Tickets', { exact: true }).last().click().catch(e => out.e2 = String(e).slice(0, 100)); await sleep(8000);
out.url2 = page.url(); out.txt2 = (await body()).replace(/^.*?Tickets/, '').slice(0, 2500); await shot('zp6-tickets');
out.reqs = [...reqs].filter(x => /setting|parent|child|feature/i.test(x)).slice(0, 30);
