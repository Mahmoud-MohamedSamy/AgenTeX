eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const id = '5169b96c-1488-43fe-a8a6-8f5c98a3c34a';
return { tasks: (await tasksFor(id, 'QA REG WF')).length, tasksAny: (await tasksFor(id, '')).length, customR1: (await findRecs('custom', 'QA REG WF R1')).map(x => x.id + ' ' + (x.f?.name || x.f?.reg_note || '')).slice(0, 5) };
