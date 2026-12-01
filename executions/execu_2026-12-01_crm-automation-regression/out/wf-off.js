eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
let all = []; for (let s = 0; s < 1000; s += 100) { const it = arr((await api('GET', `/workflow/rules?skip=${s}&take=100`)).j?.data); all = all.concat(it); if (it.length < 100) break; }
const mine = all.filter(x => /^QA REG WF /.test(x.name));
const res = {}; for (const r of mine.filter(x => x.isActive)) { const s = (await api('POST', `/workflow/rules/${r.id}/deactivate`)).s; res[s] = (res[s] || 0) + 1; }
let again = []; for (let s = 0; s < 1000; s += 100) { const it = arr((await api('GET', `/workflow/rules?skip=${s}&take=100`)).j?.data); again = again.concat(it); if (it.length < 100) break; }
const still = again.filter(x => /^QA REG WF /.test(x.name) && x.isActive).map(x => x.name);
ledger('WF lane final: deactivated ' + JSON.stringify(res) + ', still active: ' + still.length);
return { totalRules: all.length, mine: mine.length, deactivated: res, stillActive: still };
