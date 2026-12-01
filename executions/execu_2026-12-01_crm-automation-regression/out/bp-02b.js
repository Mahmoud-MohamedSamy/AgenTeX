eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
o.oldLead = short((await bps(LEADS, SB.lead02)).d, 300);
const r = await mk(LEADS, 'QA REG BP 01 lead v1b', { first_name: 'QA REG BP 01 lead v1b', last_name: 'One', single_line_3_9: 'x', lead_source: 'chat' }, L_STD);
SB.lead02b = r.id; saveSB(); await sleep(4000);
const s = await bps(LEADS, r.id); o.newLead = s.s + ' ' + short(s.d, 900);
return o;
