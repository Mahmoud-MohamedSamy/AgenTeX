const TK = '88e8ea44-1658-4df3-9930-d0902b91073d', SN = 'QA RT28 Dist', BASE = ['Open', 'On Hold', 'Escalated', 'Closed', 'Reopened'];
const f = L((await api('GET', `/modules/${TK}/fields`)).j?.data).find(x => x.fieldName === 'status'); const vals = f.datatypeOptions.allowed_values;
if (!BASE.every(v => vals.includes(v)) || !vals.includes(SN)) { log('stop', vals.length, vals.includes(SN)); return; }
const p = await api('PUT', `/modules/${TK}/fields/${f.id}`, { fieldName: f.fieldName, labels: f.labels || {}, datatypeKey: f.datatypeKey, datatypeOptions: { ...f.datatypeOptions, allowed_values: vals.filter(v => v !== SN) }, required: !!(f.config && f.config.required), unique: !!(f.config && f.config.unique) });
log('field put', E(p).slice(0, 300), 'values', vals.length, '→', vals.length - 1);
const after = L((await api('GET', `/modules/${TK}/fields`)).j?.data).find(x => x.fieldName === 'status').datatypeOptions.allowed_values; const st = (await api('GET', '/desk/ticket-statuses')).j.data.statuses;
log('field has', after.includes(SN), after.length, '| status list has', st.some(s => s.value === SN), st.length); led('Desk Status field value ' + SN + ' removed ' + p.s);
