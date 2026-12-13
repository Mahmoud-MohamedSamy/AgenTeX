const TK = '88e8ea44-1658-4df3-9930-d0902b91073d'; log('mine', JSON.stringify(made.tk.bps));
const r = await api('GET', `/modules/${TK}/blueprints?limit=100`); const l = L(r.j?.data);
for (const b of l) { const d = b.definition || {}; log(String(b.id || b.definitionId || JSON.stringify(b).slice(0,80)), b.isActive ?? b.is_active, d.name || b.name, String(d.departmentId || b.departmentId || ''), JSON.stringify(d.entryCriteria || b.entryCriteria || '').slice(0, 150)); }
const s = await api('GET', `/modules/${TK}/records/${made.tk.st[0]}/blueprint-state`); log('state A', JSON.stringify(s.j?.data).slice(0, 400));
