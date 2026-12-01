const out = {}; const T = ST.TGT, id = 'd86c1d2f-93bb-44f1-ad1a-254d94798255';
const r = (await api('GET', `/modules/${T}/records/${id}`)).j?.data; const d = Object.fromEntries((r?.data || []).filter(x => x.field.startsWith('__approval')).map(x => [x.field, dec(x.value)]));
out.hidden = JSON.stringify(d).slice(0, 500); const inst = d.__approval_instance_id__;
if (inst) { for (const p of [`/workflow/approvals/${inst}`, `/workflow/approvals/${inst}/history`]) { const g = await api('GET', p); out[p.replace(inst, '{instance}')] = E(g).slice(0, 200); } }
const lead = await api('GET', `/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/01a9f6fd-aaf8-4a9a-891c-f191e1416229`); out.jamLead = lead.s;
const ls = (await api('GET', `/workflow/approvals/records/841043e1-c078-41f9-8d6e-dfd61bee45c3/01a9f6fd-aaf8-4a9a-891c-f191e1416229`)).j?.data; out.jamLeadState = ls?.state + ' inst=' + ls?.instanceId;
return out;
