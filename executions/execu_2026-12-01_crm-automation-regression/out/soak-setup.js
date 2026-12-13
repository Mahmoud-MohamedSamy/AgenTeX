eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const r1 = (await api('GET', `/workflow/rules/${WS.rules['R1 recheck']}`)).j?.data;
const own = (r1.actions || []).find(a => a.type === 'OwnerAssignment');
const keep = Object.fromEntries(Object.entries(own).filter(([k, v]) => v !== null && !['id', 'ruleId', 'order', 'createdAt', 'updatedAt'].includes(k)));
const res = await mkRule('SOAK', 'leads', { criteria: G('leads', 'SOAK'), actions: [FU({ wf_3: 'soak' }), keep] });
return { res, ownerAction: keep };
