const LOR = '912edf70-d2f3-4dc8-b304-c101f1fe46fa', L = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const o = {};
const rq = arr((await api('GET', '/workflow/reviews/queue?take=500')).j?.data).filter(x => x.layoutId === LOR || /QA REG/.test(x.recordLabel || '')); o.reviewQueue = rq.map(x => `${x.recordLabel} ${x.status} ${x.recordId}`);
const aq = arr((await api('GET', '/workflow/approvals/queue?take=500')).j?.data).filter(x => /QA REG/.test(JSON.stringify(x))); o.approvalQueue = aq.map(x => short({ l: x.recordLabel || x.recordName, s: x.state || x.status, r: x.recordId }, 150));
let cur = null, total = 0, qa = 0, qaNames = []; for (let i = 0; i < 60; i++) { const b = await api('GET', `/audit/recycle-bin/items?app_key=crm&limit=1000${cur ? '&cursor=' + encodeURIComponent(cur) : ''}`); const it = arr(b.j?.data?.items || b.j?.data); total += it.length; const q = it.filter(x => /QA REG/.test(JSON.stringify(x))); qa += q.length; cur = b.j?.meta?.next_cursor || b.j?.data?.next_cursor; if (!cur || !it.length) break; }
o.bin = { total, qaReg: qa };
fs.appendFileSync(RUN + '/out/cleanup-crm.log', new Date().toISOString().slice(11, 19) + ' bin ' + JSON.stringify(o.bin) + ' queues ' + JSON.stringify({ r: o.reviewQueue.length, a: o.approvalQueue.length }) + '\n');
return o;
