eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const da = (m, p, b) => api(m, p, b, D); const o = {};
for (const [k, id] of [['fap1', SA.dk2['QA REG DK FAP1 approval']], ['bp1', SA.dk2.bpTicket], ['f6', SA.dk2.f6ticket]]) { const r = await da('PATCH', `/modules/${T}/records/${id}`, { data: vals({ status: 'Closed' }) }); o[k] = E(r) + ' now ' + flat((await da('GET', `/modules/${T}/records/${id}`)).j?.data?.data).status; }
o.bp = (await da('GET', `/modules/${T}/blueprints/${SA.dk2.bp}`)).j?.data?.isActive; o.deskRule = (await da('GET', `/workflow/rules/${SA.dk2.wfDesk}`)).j?.data?.isActive; o.crmRule = (await api('GET', `/workflow/rules/${SA.dk2.wfCrm}`)).j?.data?.isActive;
o.ap = arr((await api('GET', '/workflow/approval-processes?limit=200')).j?.data).filter(x => /^QA REG AP/.test(x.name)).map(x => x.name + ':' + x.isActive);
o.ids = { fap1: SA.dk2['QA REG DK FAP1 approval'], bp1: SA.dk2.bpTicket, f6: SA.dk2.f6ticket, bp: SA.dk2.bp, wfDesk: SA.dk2.wfDesk, wfCrm: SA.dk2.wfCrm, lead: SA.records['2dec_dkf6lead'] };
return o;
