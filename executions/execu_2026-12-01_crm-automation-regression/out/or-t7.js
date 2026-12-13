eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const o = {}; const N = { kind: 'StringMatch', field: 'description', operator: 'Contains', negate: true, caseInsensitive: null, stringValue: 'zzz', value: null, values: null, operands: null };
const crit = { kind: 'Logical', field: null, operator: 'And', negate: null, caseInsensitive: null, stringValue: null, value: null, values: null, operands: [sm('first_name', 'QA REG OR'), N] };
// workflow rule
const w = (await api('GET', `/workflow/rules/${OS.wf}`)).j?.data; const wb = { ...w, criteria: crit }; for (const k of ['id', 'isActive', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'version', 'stats', 'lastRunAt']) delete wb[k];
let r = await api('PATCH', `/workflow/rules/${OS.wf}`, wb); if (r.s >= 300) r = await api('PUT', `/workflow/rules/${OS.wf}`, wb);
o.wf = E(r).slice(0, 100) + ' stored negate ' + (await api('GET', `/workflow/rules/${OS.wf}`)).j?.data?.criteria?.operands?.[1]?.negate;
wb.criteria = sm('first_name', 'QA REG OR'); r = await api('PATCH', `/workflow/rules/${OS.wf}`, wb); if (r.s >= 300) r = await api('PUT', `/workflow/rules/${OS.wf}`, wb); o.wfBack = E(r).slice(0, 60);
// approval rule also check inside Logical
const a = (await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data; const ab = { ...a, rules: a.rules.map((x, i) => i === 0 ? { ...x, criteria: crit } : x) }; for (const k of ['id', 'moduleId', 'isActive', 'rulesCount', 'createdAt', 'updatedAt', 'entryGuard']) delete ab[k];
o.ap = E(await api('PATCH', `/workflow/approval-processes/${OS.ap}`, ab)).slice(0, 60) + ' stored negate ' + (await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data?.rules?.[0]?.criteria?.operands?.[1]?.negate;
ab.rules[0].criteria = sm('first_name', 'QA REG OR'); o.apBack = E(await api('PATCH', `/workflow/approval-processes/${OS.ap}`, ab)).slice(0, 60);
// list teammates' approval processes with negated criteria
const aps = arr((await api('GET', '/workflow/approval-processes?app_key=crm')).j?.data); let neg = 0; for (const p of aps.slice(0, 25)) { const d = (await api('GET', `/workflow/approval-processes/${p.id}`)).j?.data; if (JSON.stringify(d?.rules || '').includes('"negate":true')) neg++; } o.apsWithNegate = neg + ' of ' + Math.min(25, aps.length);
return o;
