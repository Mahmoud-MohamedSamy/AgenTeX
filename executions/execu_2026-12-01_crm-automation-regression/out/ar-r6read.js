eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const own = r => r ? (r.owner === undefined ? 'EMPTY' : who(r.owner)) : 'NOT FOUND';
const all = arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data).filter(r => /^QA REG AR/.test(r.name));
for (const r of all) { const k = (r.name.match(/QA REG AR (P\d+|UI01b)/) || [])[1]; if (k && !AR[k]) AR[k] = r.id; }
saveAR();
const res = { activeNow: all.filter(r => r.isActive).map(r => r.name) };
res.fu_lead = own((await findByName(L, 'QA REG AR UI01b fu imp'))[0]);
const tasks = []; for (let p = 1; p <= 3; p++) { const it = arr((await api('GET', `/modules/${T}/records?page=${p}`)).j?.data); for (const x of it) { const f = flat(x.data); if (/QA REG AR follow-up/.test(f.subject || f.name || '')) tasks.push({ id: x.id, s: f.subject || f.name, owner: who(f.owner) }); } if (it.length < 100) break; }
res.fu_tasks = tasks;
const rows15 = ['P9 ew pos', 'P9 ew neg', 'P9 ne pos', 'P9 ne neg', 'P9 in pos', 'P9 in neg', 'P9 ni pos', 'P9 ni neg', 'P9 ct pos', 'P9 ct neg', 'P9 eq pos', 'P9 eq neg', 'P9 nm pos', 'P9 nm neg'];
res.ops = {}; for (const r of rows15) { const f = (await findByName(L, 'QA REG AR ' + r))[0]; res.ops[r] = own(f) + (f && r.startsWith('P9 nm') ? ' n2=' + f.number_2 : ''); }
for (const s of ['QA REG AR P13 s1', 'QA REG AR P13 s2', 'QA REG AR P14 o1', 'QA REG AR P14 o2']) { const f = (await findByName(L, s))[0]; res[s] = own(f); AR.ids[s] = f?.id; }
res.dealApi = own(await rec(D, '54c1443f-301c-4636-814e-eefaccd49ed0')); res.dealImp = own((await findByName(D, 'QA REG AR P10 deal imp'))[0]);
res.taskApi = own(await rec(T, '19d08479-f9f1-40e6-a8ce-2518f7022624')); res.taskImp = own((await findByName(T, 'QA REG AR P11 task imp'))[0]);
res.customImp = own((await findByName(C, 'QA REG AR P12 custom imp'))[0]); res.customApi = own(await rec(C, 'd7eb8f0d-e2ec-446c-a6b7-a13dc50d8c8f'));
const t1 = arr((await api('GET', '/iam/users?app_key=crm&limit=200')).j?.data).find(x => x.userId === U.T1); res.testUser1 = t1?.status;
saveAR();
return res;
