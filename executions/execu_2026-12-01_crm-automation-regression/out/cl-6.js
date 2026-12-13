const L = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const o = {};
for (const q of ['', '?include_inactive=true', '?status=all', '?all=true', '?take=500', '?isActive=false', '?active=false']) { const r = await api('GET', `/modules/${L}/blueprints${q}`); o['bp' + q] = arr(r.j?.data).length + ' ' + arr(r.j?.data).map(b => (b.definition?.name || '').slice(0, 20)).filter(n => /QA REG/.test(n)).join(',').slice(0, 200); }
o.single = E(await api('GET', `/modules/${L}/blueprints/60ab33f3-16f9-4fda-bb57-b7c4153dc4ff`)).slice(0, 60);
for (const p of ['/web-forms?take=500', '/webforms', '/crm/web-forms', '/web-forms?app_key=crm']) { const r = await api('GET', p); o['wf ' + p] = r.s + ' ' + arr(r.j?.data).length + ' ' + arr(r.j?.data).map(x => x.name).filter(n => /QA REG/.test(n || '')).join(','); }
return o;
