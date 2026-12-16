// RT11 step runner: steps [{t, m, conv:'same'|undefined, act:'confirm'|'reject'|undefined, pre, post}] -> out/rt11-u-<file>.json
const OUTF = RUN + '/out/rt11-u-' + (process.env.OUTTAG || 'x') + '.json'; const U = fs.existsSync(OUTF) ? JSON.parse(fs.readFileSync(OUTF, 'utf8')) : {};
const CV = []; const wr = () => fs.writeFileSync(OUTF, JSON.stringify(U, null, 1));
const SAFE = x => { try { return JSON.stringify(x).slice(0, 900); } catch (e) { return String(x); } };
async function runSteps(steps) { let conv = null; const stt = (await api('GET', `/agents/tia/status?app=${PAGEAPP}`)).j?.data; U._status = stt; wr(); if (!stt?.available) { log('Tia not available', JSON.stringify(stt)); return { unavailable: stt }; }
  for (const st of steps) { if (U[st.t] && U[st.t].done) { conv = U[st.t].conv; continue; }
    const r = { m: st.m }; try { if (st.pre) r.pre = SAFE(await st.pre());
      const o = await q9('rt11-' + st.t, st.m, st.conv === 'same' ? conv : null); conv = o.conv; CV.push(o.conv);
      Object.assign(r, { conv: o.conv, err: o.err, text: o.text.slice(0, 1200), cards: o.cards, acts: o.acts.map(a => ({ kind: a.kind, summary: a.summary, lines: a.lines })) });
      if (o.acts.length) { if (st.act === 'confirm' && /QA RT11/i.test(JSON.stringify(o.acts[0]) + st.m)) { r.confirm = await confirmA(o.acts[0]); ledger(`RT11u: ${st.t} confirmed ${r.confirm.s}/${r.confirm.status} — clean up QA RT11 item`); for (const a of o.acts.slice(1)) await rejectA(a); }
        else { r.rejected = []; for (const a of o.acts) r.rejected.push(await rejectA(a)); } }
      if (st.post) { await sleep(2500); r.post = SAFE(await st.post(r)); }
      r.done = !/TIA_BUSY|RATE|LIMIT/i.test(String(r.err)); } catch (e) { r.ex = String(e).slice(0, 300); }
    U[st.t] = r; wr(); if (/LIMIT|STRONG/i.test(String(r.err) + r.text) && /limit/i.test(r.text + r.err)) { log('limit hit at', st.t); break; } }
  fs.appendFileSync(RUN + '/out/rt11-convs.txt', CV.filter(Boolean).map(c => process.env.WHO + ' ' + PAGEAPP + ' ' + c).join('\n') + '\n'); return Object.fromEntries(Object.entries(U).map(([k, v]) => [k, (v.err || '') + ' ' + (v.acts?.length ? 'card ' : '') + (v.confirm ? 'C' + v.confirm.s : '') + ' ' + (v.text || v.ex || '').slice(0, 90)])); }
const findRec = async (mod, name) => { const r = await api('GET', `/modules/${mod}/records?limit=5&search=${encodeURIComponent(name)}`); return arr(r.j?.data).find(x => JSON.stringify(x).includes(name)); };
