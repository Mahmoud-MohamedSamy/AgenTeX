eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const BP = SB.bps['QA REG BP 01 Leads screen'].id;
const g = (await api('GET', `/modules/${LEADS}/blueprints/${BP}`)).j?.data;
const s = await bps(LEADS, SB.lead02b);
const v = arr((await api('GET', `/modules/${LEADS}/blueprints/${BP}/versions`)).j?.data).map(x => x.version + (x.isPublished ? ' published' : ' draft'));
const pass = s.d?.states?.[0]?.allTransitions?.[0]?.name === 'QA REG go web v2' && g.isActive;
result('BP-02', pass ? 'PASS' : 'FAIL', `(supersedes earlier BP-02 line: first publish attempt in that run did not fire) Screen: Publish (PUT draft + POST publish) → v1; list switch on → active; draft edit (rename t1 → "v2") Save as draft → hasDraft, records (existing + new) still saw v1 names; Publish again → existing record now sees "${s.d?.states?.[0]?.allTransitions?.[0]?.name}"; versions ${v.join(', ')}. Note: Publish alone does not activate (switch on list needed).`, { evidence: 'evidence/ui/BP/bp-02-published.png, bp-02-draft-saved.png' });
return { active: g.isActive, hasDraft: g.hasDraft, sees: s.d?.states?.[0]?.allTransitions?.map(t => t.name), v, pass };
