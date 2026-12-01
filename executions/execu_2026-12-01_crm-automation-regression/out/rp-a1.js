eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const l = arr((await api('GET', '/workflow/review-processes?limit=200')).j?.data);
const p = l.find(x => x.name === 'QA REG RP Leads main'); if (!p) return 'not found';
const d = (await api('GET', '/workflow/review-processes/' + p.id)).j?.data;
RS.pLeads = p.id; saveRS(); ledger('review process QA REG RP Leads main ' + p.id + ' (screen-built)');
return { id: p.id, isActive: d.isActive, layout: d.layoutId === LRP, criteria: d.criteria, channels: d.channels, fields: (d.fields || []).map(f => f.fieldApiName + ':' + f.datatypeKey), rules: short(d.rules, 600), notif: d.notifications, sla: d.sla, ret: d.retentionDays, wh: d.webhookUrl, keys: Object.keys(d) };
