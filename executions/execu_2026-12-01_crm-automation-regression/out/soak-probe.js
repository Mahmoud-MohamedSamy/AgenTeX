// One soak probe: create a matching lead, time how long the background processor takes to set the owner, then delete the lead.
eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const t = new Date().toISOString(); const tag = 'SOAK ' + t.slice(5, 16).replace('T', ' ');
const o = { at: t };
const r = await api('POST', `/modules/${MOD.leads}/records`, { data: vals({ first_name: 'QA REG WF ' + tag, last_name: 'Reg', single_line_3_9: 'x' }) });
const id = r.j?.data?.id; if (!id) { o.result = 'CREATE_FAILED ' + r.s; fs.appendFileSync(RUN + '/out/soak.jsonl', JSON.stringify(o) + '\n'); return o; }
const t0 = Date.now(); let field = null;
for (let i = 0; i < 18; i++) { await sleep(10000); const v = await get('leads', id); field = v.wf_3 || field; if (v.owner === ST.users.A) { o.ownerSec = Math.round((Date.now() - t0) / 1000); break; } }
o.field = field; o.result = o.ownerSec != null ? 'OK' : 'STALL (no owner in 180 s)';
o.deleted = (await api('DELETE', `/modules/${MOD.leads}/records/${id}`)).s;
fs.appendFileSync(RUN + '/out/soak.jsonl', JSON.stringify(o) + '\n');
return o;
