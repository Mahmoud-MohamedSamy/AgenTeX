eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const MODE = process.env.MODE; // match | notmatch | reset
const d = (await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data;
const G = sm('first_name', 'QA REG OR'); const M = { kind: 'StringMatch', field: 'description', operator: MODE === 'notcontains' ? 'NotContains' : 'Contains', negate: MODE === 'notmatch' ? true : null, caseInsensitive: null, stringValue: 'WF marker', value: null, values: null, operands: null };
const NOT = { kind: 'Logical', field: null, operator: 'Not', negate: null, caseInsensitive: null, stringValue: null, value: null, values: null, operands: [{ ...M, operator: 'Contains', negate: null }] };
const crit = MODE === 'reset' ? G : MODE === 'lnot' ? { kind: 'Logical', field: null, operator: 'And', negate: null, caseInsensitive: null, stringValue: null, value: null, values: null, operands: [G, NOT] } : { kind: 'Logical', field: null, operator: 'And', negate: null, caseInsensitive: null, stringValue: null, value: null, values: null, operands: [G, M] };
const b = { ...d, rules: d.rules.map((r, i) => i === 0 ? { ...r, criteria: crit } : r) }; for (const k of ['id', 'moduleId', 'isActive', 'rulesCount', 'createdAt', 'updatedAt', 'entryGuard']) delete b[k];
const r = await api('PATCH', `/workflow/approval-processes/${OS.ap}`, b);
return { mode: MODE, patch: E(r).slice(0, 300), now2: JSON.stringify((await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data?.rules?.[0]?.criteria?.operands?.[1] || null), now: short((await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data?.rules?.[0]?.criteria, 300) };
