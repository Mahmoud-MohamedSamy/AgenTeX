eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const id = (await mk(LEADS, 'QA REG BP 05 b', { first_name: 'QA REG BP 05 b', last_name: 'Lead', single_line_3_9: 'x', lead_source: 'chat' }, L_STD, 'Mahmoud Samy')).id; SB.l05b = id; saveSB(); await sleep(3000);
return { id, offered: ((await bps(LEADS, id, 'Mahmoud Samy')).d?.transitions || []).map(t => t.transitionName) };
