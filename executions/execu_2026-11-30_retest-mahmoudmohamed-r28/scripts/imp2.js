const M = made.mod; const res = {};
for (const p of [`/modules/${M}/import/fields`, `/modules/${M}/import/fields?layout_id=${made.layout}`, `/modules/${M}/import/options`]) { const r = await api('GET', p); const s = JSON.stringify(r.j?.data || r.j?.error || ''); const i = s.indexOf('qa_account'); res[p] = r.s + ' ' + (i >= 0 ? s.slice(Math.max(0, i - 200), i + 600) : s.slice(0, 300)); }
fs.writeFileSync(RUN + '/out/imp2.json', JSON.stringify(res, null, 1)); log(JSON.stringify(res, null, 1));
