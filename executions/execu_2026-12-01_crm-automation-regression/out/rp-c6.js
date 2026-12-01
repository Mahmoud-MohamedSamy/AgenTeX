eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
const cur = (await api('GET', `/workflow/review-processes/${RS.pDeals}`)).j?.data;
const up = { ...cur, channels: [...cur.channels, 'manual'] }; for (const k of ['id', 'moduleId', 'isActive', 'rejectionReasons', 'eventFunctions', 'pendingRecordCount', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'legacyApiWarning', 'displayOrder', 'version']) delete up[k];
let r = await api('PATCH', `/workflow/review-processes/${RS.pDeals}`, up); o.put = E(r).slice(0, 250);
if (r.s >= 300) { delete up.layoutId; r = await api('PATCH', `/workflow/review-processes/${RS.pDeals}`, up); o.put2 = E(r).slice(0, 250); }
o.channelsNow = (await api('GET', `/workflow/review-processes/${RS.pDeals}`)).j?.data?.channels;
const n = 'QA REG RP 30 deal d';
const c = await as('Mahmoud Samy')('POST', `/modules/${DEALS}/records`, { layout_id: DRP, data: vals({ name: n, deal_name: n, pipeline: '770eb094-a988-44b2-99be-a058f96bc335', stage: 'qualification', amount: 500, next_step: 'QA review' }) });
const id = c.j?.data?.id; if (id) ledger(`deal ${n} ${id}`); await sleep(4000);
const l = await api('PATCH', `/modules/${DEALS}/records/${id}`, { data: vals({ description: 'QA REG chk' }) });
o.rp30b = { id, lock: l.s === 422 && /REVIEW_LOCKED/.test(l.t) ? 'LOCKED' : E(l).slice(0, 100), hist: short(await hist(id, DEALS), 150), queue: arr((await api('GET', `/workflow/reviews/queue?processId=${RS.pDeals}&take=20`)).j?.data).length };
RS.deals.d30d = id; saveRS();
return o;
