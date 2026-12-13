eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {};
const old = await get('leads', '26469e86-390b-4655-a13a-f4089bacee10');
o.R1pm_now = { control: old.wf_3 || null, ownerA: old.owner === ST.users.A, exec: (await execs('26469e86-390b-4655-a13a-f4089bacee10')).map(e => e.evaluatedAt + ' ' + e.outcome + ' ' + (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status).join(',')) };
await setActive('R1 recheck', true);
try {
  await sleep(15000);
  const r = await mk('leads', 'R1 am'); await sleep(45000);
  const v = await get('leads', r.id);
  o.R1am = { id: r.id, control: v.wf_3 || null, ownerA: v.owner === ST.users.A, custom: (await findRecs('custom', 'QA REG WF R1')).length, tasks: (await tasksFor(r.id, 'QA REG WF')).length, exec: (await execs(r.id)).map(e => e.evaluatedAt + ' ' + e.outcome + ' ' + (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status).join(',')) };
} finally { await setActive('R1 recheck', false); }
return o;
