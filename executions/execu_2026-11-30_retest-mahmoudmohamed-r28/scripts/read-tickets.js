const fs = require('fs');
const KEY = fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1793537440144.csv', 'utf8').trim().split(/\r?\n/)[1].split(',')[3].trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3';
const H = { 'X-API-Key': KEY };
const strip = h => String(h || '').replace(/<\/(p|li|h\d|tr)>/g, '\n').replace(/<\/t[dh]>/g, ' | ').replace(/<li[^>]*>/g, '- ').replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/\n{2,}/g, '\n').trim();
const get = async u => { for (let i = 0; i < 4; i++) { try { const r = await fetch(B + u, { headers: H }); return await r.json(); } catch (e) { await new Promise(s => setTimeout(s, 3000)); } } };
(async () => {
  const ids = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  let out = '';
  for (const [n, id] of Object.entries(ids)) {
    const w = await get(`/work-items/${id}/`); const c = await get(`/work-items/${id}/comments/`);
    const cm = (c.results || c || []).map(x => `  [${(x.created_at || '').slice(0, 16)}] ${strip(x.comment_html).slice(0, 1500)}`).join('\n');
    out += `\n===== NDC-${n} ${w.name}\n${strip(w.description_html).slice(0, 4500)}\n--- comments:\n${cm}\n`;
  }
  fs.writeFileSync(process.argv[3], out); console.log(out.length);
})();
