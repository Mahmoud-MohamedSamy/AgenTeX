eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const o = {}; const d0 = (await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data;
for (const v of [{ operator: 'NotContains', negate: null }, { operator: 'Contains', negate: true }, { operator: 'DoesNotContain', negate: null }]) {
  const M = { kind: 'StringMatch', field: 'description', operator: v.operator, negate: v.negate, caseInsensitive: null, stringValue: 'WF marker', value: null, values: null, operands: null };
  const b = { ...d0, rules: d0.rules.map((r, i) => i === 0 ? { ...r, criteria: M } : r) }; for (const k of ['id', 'moduleId', 'isActive', 'rulesCount', 'createdAt', 'updatedAt', 'entryGuard']) delete b[k];
  const r = await api('PATCH', `/workflow/approval-processes/${OS.ap}`, b); const c = (await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data?.rules?.[0]?.criteria;
  o[v.operator + '/' + v.negate] = E(r).slice(0, 160) + ' => stored ' + c?.operator + ' negate ' + c?.negate; }
const b = { ...d0 }; for (const k of ['id', 'moduleId', 'isActive', 'rulesCount', 'createdAt', 'updatedAt', 'entryGuard']) delete b[k];
o.restore = E(await api('PATCH', `/workflow/approval-processes/${OS.ap}`, b)) + ' ' + (await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data?.rules?.[0]?.criteria?.operator;
return o;
