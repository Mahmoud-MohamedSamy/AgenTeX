// READ-ONLY: sends GET requests to NDC Zoho CRM from inside the guarded page (zserver-crm-ndc.js on 8893).
// Usage: node zget.js <outFile> <path1> [path2 ...]   e.g. /crm/v2/settings/roles
// Saves the raw JSON per path into <outFile> (git-ignored folder) and prints only status + size + top keys.
const http = require('http'), fs = require('fs');
const [out, ...paths] = process.argv.slice(2);
const code = `async (page) => { const ps = ${JSON.stringify(paths)}; const res = {};
  for (const p of ps) { res[p] = await page.evaluate(async (p) => {
    const m = document.cookie.match(/crmcsr=([^;]+)/); const org = (location.pathname.match(/org(\\d+)/) || [])[1];
    const h = { 'X-ZCSRF-TOKEN': 'crmcsrfparam=' + (m ? m[1] : ''), 'X-CRM-ORG': org || '' };
    const r = await fetch(p, { method: 'GET', headers: h, credentials: 'include' }); const t = await r.text();
    return { status: r.status, body: t }; }, p).catch(e => ({ status: 0, body: String(e.message) })); }
  return res; }`;
const req = http.request({ host: '127.0.0.1', port: 8893, path: '/run', method: 'POST' }, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => {
  const j = JSON.parse(s); if (!j.ok) { console.log('ERR', j.err); return; }
  let all = {}; try { all = JSON.parse(fs.readFileSync(out, 'utf8')); } catch {}
  for (const [p, v] of Object.entries(j.out)) { let b = v.body; try { b = JSON.parse(b); } catch {} all[p] = b;
    console.log(v.status, p, String(v.body.length) + 'B', typeof b === 'object' && b ? Object.keys(b).slice(0, 6).join(',') : String(b).slice(0, 120).replace(/\s+/g, ' ')); }
  fs.writeFileSync(out, JSON.stringify(all, null, 1)); }); });
req.end(JSON.stringify({ code }));
