eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {}; for (const h of RS.held13.slice(0, 3)) o[h.label] = E(await as('Mahmoud Samy')('PATCH', `/modules/${LEADS}/records/${h.rec}`, { data: vals({ single_line_3: 'QA REG old release' }) })).slice(0, 80) + ' ' + flat((await api('GET', `/modules/${LEADS}/records/${h.rec}`)).j?.data?.data).__review_state__;
return o;
