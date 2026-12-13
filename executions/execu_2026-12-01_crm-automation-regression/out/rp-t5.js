eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
await sleep(30000); const o = {};
const id = RS.leads.n5s; // e04ba5a9 QA REG RP 05 night screen
o.ownerEdit = E(await api('PATCH', `/modules/${LEADS}/records/${id}`, { data: vals({ single_line_3_9: 'QA REG rel' }) })).slice(0, 200);
o.userEdit = E(await as('Mahmoud Samy')('PATCH', `/modules/${LEADS}/records/${id}`, { data: vals({ single_line_3_9: 'QA REG rel U' }) })).slice(0, 200);
o.userConvert = E(await as('Mahmoud Samy')('POST', `/modules/${LEADS}/records/${RS.leads.n1}/convert`, {})).slice(0, 160);
o.hist = short((await hist(id))?.cycles?.[0]?.events?.map(e => e.eventKind + ' ' + e.statusAfter), 300);
return o;
