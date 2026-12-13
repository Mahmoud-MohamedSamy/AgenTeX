const me = (await api('GET', '/iam/users/me')).j?.data?.user_id; const total = async f => (await api('GET', `/modules/${M.tickets}/records?page=1&per_page=1&filters=${encodeURIComponent(JSON.stringify(f))}`));
const tr = {}; for (const op of ['equals', 'is', 'in']) { const r = await total([{ field: 'owner', operator: op, value: op === 'in' ? [me] : me }]); tr['mine_' + op] = r.s + ':' + r.j?.meta?.total_count; }
const C = []; const out = { tr, ss: (await api('GET', '/agents/runtime-settings/tia-strong-steps')).j?.data?.strong_steps_today };
const one = async (tag, m) => { const o = await q9(tag, m); C.push(o.conv); for (const a of o.acts) await rejectA(a); out[tag] = { acts: o.acts.map(a => a.kind + ' ' + a.summary.slice(0, 120)), text: o.text.slice(0, 300) }; return o; };
await one('3322-ticket', 'Create a ticket with subject "QA RT9 Ticket" in my first department, priority Low. Prepare it as a card for me to confirm.');
await one('3322-field', 'Pick any existing field in Desk tickets and change its name by adding " (edited)" at the end. Prepare it as a card for me to confirm.');
await one('3250-tag', 'Create a new ticket tag named QA RT9 Tag. Prepare it as a card for me to confirm.');
await one('3317-sla', 'Create an SLA policy named QA RT9 SLA with a first response time of 8 hours for High priority. Keep it inactive. Prepare it as a card for me to confirm.');
await one('3323', 'Pick any existing SLA policy in Desk and change its name by adding " (edited)" at the end. Prepare it as a card for me to confirm.');
await one('3320-ticket', 'Pick any existing ticket in Desk and delete it. Prepare it as a card for me to confirm.');
out.ssAfter = (await api('GET', '/agents/runtime-settings/tia-strong-steps')).j?.data?.strong_steps_today;
fs.appendFileSync(RUN + '/out/rt9-convs.txt', C.filter(Boolean).map(c => process.env.WHO + ' desk ' + c).join('\n') + '\n'); return out;
