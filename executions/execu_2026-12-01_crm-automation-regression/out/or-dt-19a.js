eval(fs.readFileSync(RUN + '/out/or-dt-h.js', 'utf8'));
const id = process.env.RID, label = process.env.RLABEL; SD.recs = SD.recs || {}; SD.recs[label] = { id, M: DEALS }; saveSD(); ledger('record ' + label + ' ' + id + ' (Deals, created on screen)');
const t0 = Date.now(); let r, s, a, v; const snaps = [];
for (let i = 0; i < (+process.env.NSNAP || 10); i++) { r = await recF(DEALS, id); s = await bpState(DEALS, id); a = await apState(DEALS, id); v = await rvState(DEALS, id); snaps.push(Math.round((Date.now() - t0) / 1000) + 's desc=' + (r.description || '-') + ' appr=' + r.approval_status + ' ap=' + a + ' rv=' + v + ' bp=' + JSON.stringify(s) + ' stage=' + r.stage); if (i < (+process.env.NSNAP || 10) - 1) await sleep(12000); }
const raw = (await api('GET', `/modules/${DEALS}/records/${id}`)).j?.data; const flags = Object.fromEntries((raw?.data || []).filter(x => /review|approval|lock|blueprint/i.test(x.field)).map(x => [x.field, JSON.stringify(dec(x.value)).slice(0, 120)]));
return { snaps, flags, layout: raw?.created_with_layout_id, pipeline: r.pipeline };
