eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const o = {}; o.off = await only([]);
const ids = []; for (const t of ['a', 'b']) { const L = await mkLead('ndc-staging-owner', 'QA REG OR 22 mass ' + t); ids.push(L.id); }
OS.recs['OR-22'] = ids; saveOS();
o.before = []; for (const id of ids) o.before.push(await snap(id));
// switch WF to create-or-edit and AP to run on edit for this case
const w = (await api('GET', `/workflow/rules/${OS.wf}`)).j?.data; const wb = { ...w, trigger: { ...w.trigger, kind: 'RecordCreatedOrUpdated' } }; for (const k of ['id', 'isActive', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'version', 'stats', 'lastRunAt']) delete wb[k];
let r = await api('PATCH', `/workflow/rules/${OS.wf}`, wb); if (r.s >= 300) r = await api('PUT', `/workflow/rules/${OS.wf}`, wb); o.wfEdit = E(r).slice(0, 200);
const a = (await api('GET', `/workflow/approval-processes/${OS.ap}`)).j?.data; const ab = { ...a, executeOnEdit: true }; for (const k of ['id', 'moduleId', 'isActive', 'rulesCount', 'createdAt', 'updatedAt', 'entryGuard']) delete ab[k];
o.apEdit = E(await api('PATCH', `/workflow/approval-processes/${OS.ap}`, ab)).slice(0, 200);
o.on = await only(['wf', 'ap', 'bp']);
const bodies = [{ ids, data: vals({ single_line_3: 'QA REG mass' }) }, { record_ids: ids, data: vals({ single_line_3: 'QA REG mass' }) }, { recordIds: ids, updates: vals({ single_line_3: 'QA REG mass' }) }];
for (const b of bodies) { r = await api('POST', `/modules/${LEADS}/records/mass-update`, b); o['mass ' + Object.keys(b)[0]] = E(r).slice(0, 200); if (r.s < 300) break; }
await sleep(15000);
o.after = []; for (const id of ids) o.after.push({ id, ...(await snap(id)), sl3: (await rec(id)).raw.single_line_3 });
o.off2 = await only([]);
// restore WF trigger and AP edit flag
wb.trigger = { ...wb.trigger, kind: 'RecordCreated' }; r = await api('PATCH', `/workflow/rules/${OS.wf}`, wb); if (r.s >= 300) r = await api('PUT', `/workflow/rules/${OS.wf}`, wb); o.wfBack = E(r).slice(0, 100);
ab.executeOnEdit = false; o.apBack = E(await api('PATCH', `/workflow/approval-processes/${OS.ap}`, ab)).slice(0, 100);
fs.appendFileSync(RUN + '/out/or-log.jsonl', JSON.stringify({ case: 'OR-22', ...o }) + '\n');
return o;
