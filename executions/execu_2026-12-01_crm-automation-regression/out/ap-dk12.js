eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const da = (m, p, b) => api(m, p, b, D); const o = {};
// CRM side
const w = await api('POST', '/workflow/rules', { moduleId: LEADS, appKey: 'crm', name: 'QA REG DK F6 crm task', description: 'F-WF-6 CRM confirm', isActive: true, mode: 'Recurring', trigger: { kind: 'RecordCreated' }, criteria: { kind: 'StringMatch', field: 'first_name', operator: 'StartsWith', stringValue: 'QA REG DK F6 ' }, actions: [{ order: 0, delaySeconds: 0, type: 'Task', taskTitle: 'QA REG DK F6 crm task', taskDueOffsetDays: 1, taskStatus: 'Not Started', taskPriority: 'low' }] });
o.crmRule = E(w); SA.dk2.wfCrm = w.j?.data?.id; saveSA(); if (SA.dk2.wfCrm) ledger('AP dk2 crm rule QA REG DK F6 crm task ' + SA.dk2.wfCrm);
const lead = await mkRec(api, LEADS, { first_name: 'QA REG DK F6 lead' }, 'dkf6lead');
const t = await waitFor(async () => { const l = arr((await api('GET', `/modules/${TASKS}/records?limit=30&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => /QA REG DK F6 crm task/.test(JSON.stringify(x.data))); return l.length ? l : null; }, 300, 5000);
o.crmTask = t ? t.map(x => { const v = flat(x.data); return { id: x.id.slice(0, 8), related_to: v.related_to, related_record_id: v.related_record_id, rel_mod: v.related_module_id || v.related_module }; }) : 'no task in 300s';
const linked = await api('GET', `/modules/${TASKS}/records?related_record_id=${lead}&limit=10`); o.crmLinkedQuery = linked.s + ' n=' + arr(linked.j?.data).length;
o.crmOff = E(await api('POST', `/workflow/rules/${SA.dk2.wfCrm}/deactivate`, {}));
// Desk dispatch status again
const t6 = SA.dk2.f6ticket; const e = arr((await da('GET', '/workflow/executions?limit=40&app_key=desk')).j?.data).find(x => JSON.stringify(x).includes(t6)); o.deskDispatch = e ? short((e.actions || []).map(a => ({ s: a.status, err: a.lastError, res: a.resultRecordId || a.target })), 300) : 'exec not found';
o.lead = lead;
return o;
