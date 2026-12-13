eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const D = { 'x-app-key': 'desk' };
let all = []; for (let s = 0; s < 1000; s += 100) { const a = arr((await api('GET', `/workflow/rules?skip=${s}&take=100`, undefined, D)).j?.data); all = all.concat(a); if (a.length < 100) break; }
const mineIds = new Set(Object.values(WS.desk.rules));
return { mineActive: all.filter(x => mineIds.has(x.id) && x.isActive).map(x => x.name), qaRegDkActive: all.filter(x => /^QA REG DK/.test(x.name) && x.isActive).map(x => x.name) };
