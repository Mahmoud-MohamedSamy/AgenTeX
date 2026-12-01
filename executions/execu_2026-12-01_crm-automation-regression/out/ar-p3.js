eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
// Probe condition shapes accepted by the server, one throwaway inactive rule per shape (deleted right after).
const sh = {
  endsWith: sm('last_name', 'EndsWith', 'Zeta'),
  notEqual: { kind: 'Comparison', field: 'last_name', operator: 'NotEqual', value: { kind: 'string', stringValue: 'Omega' } },
  oneOf: { kind: 'Membership', field: 'lead_source', negate: false, values: [{ kind: 'string', stringValue: 'web' }, { kind: 'string', stringValue: 'chat' }] },
  notOneOf: { kind: 'Membership', field: 'lead_source', negate: true, values: [{ kind: 'string', stringValue: 'web' }] },
  isEmptyA: { kind: 'IsEmpty', field: 'email' },
  isEmptyB: { kind: 'Empty', field: 'email' },
  isEmptyC: { kind: 'Comparison', field: 'email', operator: 'IsEmpty' },
  isEmptyD: { kind: 'Comparison', field: 'email', operator: 'IsNull' },
  numGte: { kind: 'Comparison', field: 'number_2', operator: 'GreaterThanOrEqual', value: { kind: 'double', doubleValue: 50 } },
};
const o = {};
for (const [k, c] of Object.entries(sh)) {
  const r = await api('POST', '/workflow/assignment-rules', ruleBody(L, 'QA REG AR shape ' + k, ['Import'], [entry(c, [U.U])]));
  const id = r.j?.data?.id; o[k] = r.s + (r.s >= 300 ? ' ' + errOf(r).slice(0, 160) : ' saved=' + short(r.j?.data?.entries?.[0]?.condition, 160));
  if (id) await api('DELETE', '/workflow/assignment-rules/' + id);
}
const f = arr((await api('GET', `/modules/${L}/fields`)).j?.data).filter(x => ['number', 'date', 'decimal', 'user'].includes(x.datatypeKey)).map(x => x.fieldName + ':' + x.datatypeKey + ':' + (x.labels?.en || ''));
o.fields = f.slice(0, 20);
return o;
