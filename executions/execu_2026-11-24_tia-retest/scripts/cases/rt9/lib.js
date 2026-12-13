// Retest 9 Dec helpers
const OUT9 = RUN + '/out/rt9-results.jsonl';
const rec9 = (t, verdict, note, extra) => { const row = { t, verdict, note, who: process.env.WHO, app: process.env.APPKEY || process.env.APP, at: stamp(), ...(extra || {}) }; fs.appendFileSync(OUT9, JSON.stringify(row) + '\n'); log('NDC-' + t, verdict, String(note).slice(0, 300)); return row; };
const raw9 = RUN + '/out/rt9-raw.jsonl';
const q9 = async (tag, msg, conv, extra) => { let r = await ask(msg, { page: { app: PAGEAPP }, ...(conv ? { conversation_id: conv } : {}), ...(extra || {}) });
  if (/TIA_BUSY|RATE_LIMIT/.test(String(r.error) + String(r.j?.error?.code))) { await sleep(20000); r = await ask(msg, { page: { app: PAGEAPP }, ...(conv ? { conversation_id: conv } : {}), ...(extra || {}) }); }
  const o = { tag, msg, conv: r.final?.conversation_id || conv, s: r.status, err: r.error || r.j?.error?.code || null, text: tiaText(r), cards: (r.final?.cards || []).map(c => (c.type || '') + ':' + (c.header || c.title || '')), acts: (r.final?.pending_actions || []).map(a => ({ id: a.id, kind: a.kind, summary: (a.summary || '').replace(/\s+/g, ' ').slice(0, 300), lines: a.lines })), ms: r.totalMs };
  fs.appendFileSync(raw9, JSON.stringify({ at: stamp(), who: process.env.WHO, app: PAGEAPP, ...o }) + '\n'); return o; };
const FALLBACK = /couldn't answer that just now|can't confirm that from our systems|speak with one of our team|try rephrasing/i;
const INTERNAL = /UUID|schema|tool call|argument|tia_[a-z]+|recipe|RECORD_VALIDATION_FAILED|report_id|user_id|ticket_id|action_id/i;
