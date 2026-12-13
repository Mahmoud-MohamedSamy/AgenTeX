eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const b = SA.records['2dec_ap17scr']; const s = await st(LEADS, b); o.approveB = E(await act(A, s.instanceId, 'approve', { comment: 'api approve 17 b' })); const t0 = new Date().toISOString();
const me = arr((await A('GET', '/workflow/approvals/me?limit=100')).j?.data); o.ap34_me = { n: me.length, names: me.slice(0, 4).map(x => (x.recordName || x.record_name || x.title || '') + ' ' + String(x.recordId).slice(0, 8)), hasAP30: me.some(x => Object.values(SA.records).filter(Boolean).some(id => String(x.recordId) === id)) };
const got = await waitFor(async () => { const l = arr((await api('GET', `/modules/${TASKS}/records?limit=30&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => String(flat(x.data).description) === b); return l.length ? l : null; }, 120, 5000);
o.ap17_taskForB = got ? got.map(x => x.created_at.slice(11, 19)) : 'no task within 120s'; o.approvedAt = t0;
o.tasks_r05_r20_r21 = arr((await api('GET', `/modules/${TASKS}/records?limit=60&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => [SA.records['2dec_ap05'], SA.records.ap04_10pm, SA.records.ap04_recheck].includes(String(flat(x.data).description))).length;
// clean state of the L1 actions: keep; switch everything off
for (const k of ['L1', 'DEALS', 'TASKS']) o['off_' + k] = E(await api('PATCH', `/workflow/approval-processes/${SA[k]}/active`, { isActive: false }));
o.bp27off = E(await api('PATCH', `/modules/${DEALS}/blueprints/${SA.BP27}`, { isActive: false }));
o.bp27state = (await api('GET', `/modules/${DEALS}/blueprints/${SA.BP27}`)).j?.data?.isActive;
o.allAP = arr((await api('GET', '/workflow/approval-processes?limit=200')).j?.data).filter(x => /^QA REG AP/.test(x.name)).map(x => x.name + ':' + x.isActive);
return o;
