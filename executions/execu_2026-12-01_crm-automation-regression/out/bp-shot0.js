eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
for (const [k, id] of [['rt2', SB.l19rt2], ['ctrl', SB.l19rtc]]) { const r = await rec(LEADS, id); o[k] = { id, title: r.title || null, ls: r.lead_source, desc: r.description, modified: (await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.last_modified_at }; }
const w = (await api('GET', '/workflow/rules/' + SB['wf_QA REG BP 19 WF title'])).j?.data; o.wf = { id: w.id, active: w.isActive, trig: w.trigger?.kind };
return o;
