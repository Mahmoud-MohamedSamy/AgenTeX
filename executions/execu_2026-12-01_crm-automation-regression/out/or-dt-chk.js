eval(fs.readFileSync(RUN + '/out/or-dt-h.js', 'utf8'));
const o = {}; const I = SD.items;
const l = arr((await api('GET', `/modules/${TASKS}/records?limit=50&sort_by=created_at&sort_dir=desc`)).j?.data).map(x => ({ id: x.id, v: flat(x.data), at: x.created_at })).filter(x => /^QA REG OR/.test(x.v.subject || ''));
o.tasks = l.map(x => x.id.slice(0, 8) + ' ' + x.v.subject + ' ' + x.at);
o.wf12 = (await api('GET', '/workflow/rules/' + I['QA REG OR Tasks WF 12'].id)).j?.data?.isActive;
o.bp12 = (await api('GET', `/modules/${TASKS}/blueprints/${I['QA REG OR Tasks BP 12'].id}`)).j?.data?.isActive;
o.t12 = SD.t12;
return o;
