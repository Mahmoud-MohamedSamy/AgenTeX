eval(fs.readFileSync(RUN + '/out/or-dt-h.js', 'utf8'));
// env: MOD (deals|tasks), NAMES (comma), NAMEFIELD, REVIEW (1/0), TERMINAL transitions comma
const M = process.env.MOD === 'deals' ? DEALS : TASKS, nf = process.env.MOD === 'deals' ? 'deal_name' : 'subject';
const A = as('Mahmoud Mohamed'); const o = {};
const list = arr((await api('GET', `/modules/${M}/records?limit=50&sort_by=created_at&sort_dir=desc`)).j?.data);
for (const name of process.env.NAMES.split(',')) {
  const x = (SD.recs && SD.recs[name]) ? { id: SD.recs[name].id } : list.find(r => flat(r.data)[nf] === name); if (!x) { o[name] = 'not found'; continue; } const id = x.id; SD.recs = SD.recs || {}; SD.recs[name] = { id, M }; saveSD();
  const L = []; const snap = async tag => { const r = await recF(M, id); L.push(`${tag}: desc=${r.description || '-'} appr=${r.approval_status} rv=${await rvState(M, id)} bp=${JSON.stringify(await bpState(M, id))} ${process.env.MOD === 'deals' ? 'stage=' + r.stage : 'prio=' + r.priority}`); };
  await snap('start');
  if (process.env.REVIEW === '1') {
    let req = null; for (let i = 0; i < 12 && !req; i++) { const h = await api('GET', `/workflow/reviews/records/${M}/${id}/history`); req = arr(h.j?.data?.cycles)[0]?.requestId || null; if (!req) await sleep(5000); }
    L.push('review request ' + (req ? 'created' : 'NOT created'));
    if (req) { const inQ = arr((await A('GET', '/workflow/reviews/me?limit=50')).j?.data).some(q => (q.recordId || q.record_id) === id); L.push('in reviewer My Reviews: ' + inQ);
      const d = await A('POST', `/workflow/reviews/${req}/approve`, { comment: 'QA REG OR review ok' }); L.push('review approve → ' + E(d).slice(0, 160)); await sleep(6000); await snap('after review'); }
  }
  let inst = null; for (let i = 0; i < 12 && !inst; i++) { const r = await api('GET', `/workflow/approvals/records/${M}/${id}`); inst = r.j?.data?.instanceId; if (!inst) await sleep(5000); }
  L.push('approval instance ' + (inst ? 'created' : 'NOT created'));
  if (inst) { const inQ = arr((await A('GET', '/workflow/approvals/me?limit=50')).j?.data).some(q => JSON.stringify(q).includes(id)); L.push('in approver My Approvals: ' + inQ);
    await snap('pending approval');
    const verb = /reject/.test(name) ? 'reject' : 'approve';
    const d = await A('POST', `/workflow/approvals/${inst}/${verb}`, { comment: 'QA REG OR ' + verb }); L.push(verb + ' → ' + E(d).slice(0, 160)); await sleep(6000); await snap('after ' + verb);
    if (verb === 'approve') { for (const tid of (process.env.TRS || '').split(',').filter(Boolean)) { const r = await api('POST', `/modules/${M}/records/${id}/blueprint-transitions/${tid}`, {}); L.push('transition ' + tid + ' → ' + E(r).slice(0, 120)); await sleep(2500); } await snap('end'); } }
  o[name] = L;
}
return o;
