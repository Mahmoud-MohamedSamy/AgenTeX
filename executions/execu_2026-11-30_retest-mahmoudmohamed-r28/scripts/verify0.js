const app = process.env.DESK ? 'desk' : 'crm'; const out = { app };
const mods = L((await api('GET', '/modules')).j?.data); out.modules = mods.filter(m => /rt28/i.test(m.moduleKey + ' ' + (m.labels?.en || ''))).map(m => m.moduleKey);
out.bpCRM = app === 'crm' ? (await api('GET', '/modules/f50e47e6-c6fb-4404-9a04-0c1c26b4a537/blueprints/4296ddca-3563-4c7c-881b-41ac8cc55d1b')).s : undefined;
out.wf = L((await api('GET', `/workflow/rules?app_key=${app}&limit=200`)).j?.data).filter(r => /QA RT28/.test(r.name || '')).map(r => r.name);
const acc = mods.find(m => m.moduleKey === (app === 'crm' ? 'accounts' : 'desk_accounts')); out.accounts = L((await api('GET', `/modules/${acc.id}/records?limit=50&search=QA%20RT28`)).j?.data).filter(x => /QA RT28/.test(JSON.stringify(x.data))).length;
if (app === 'desk') { const TK = mods.find(m => m.moduleKey === 'desk_tickets').id;
  out.tkFields = L((await api('GET', `/modules/${TK}/fields`)).j?.data).filter(f => /rt28/.test(f.fieldName)).map(f => f.fieldName);
  out.tkBps = L((await api('GET', `/modules/${TK}/blueprints?limit=100`)).j?.data).filter(b => /QA RT28/.test(JSON.stringify(b).slice(0, 400))).length;
  out.rules = L((await api('GET', '/desk/assignment-rules?type=direct')).j?.data?.rules).filter(r => /QA RT28/.test(r.name)).length;
  out.sla = JSON.stringify((await api('GET', '/desk/sla/policies?limit=200')).j?.data || '').includes('QA RT28');
  out.status = ((await api('GET', '/desk/ticket-statuses')).j?.data?.statuses || []).some(s => /QA RT28/.test(s.value));
  out.tickets = L((await api('GET', `/modules/${TK}/records?limit=50&search=QA%20RT28`)).j?.data).filter(x => /QA RT28/.test(JSON.stringify(x.data))).length;
  out.direct = (await api('GET', '/desk/assignment/notification-settings')).j?.data?.direct_rules_enabled; }
let n = 0, cur = ''; for (let i = 0; i < 40; i++) { const r = await api('GET', `/audit/recycle-bin/items?app_key=${app}&app_key=iam&app_key=workflow&app_key=mail&limit=200${cur}`); n += L(r.j?.data).filter(it => /QA RT28/.test(it.record_label || '')).length; const c = r.j?.meta?.next_cursor; if (!c) break; cur = '&cursor=' + encodeURIComponent(c); }
out.binLeft = n; log(JSON.stringify(out));
