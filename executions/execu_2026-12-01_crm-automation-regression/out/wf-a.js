eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {};
o.rule = await mkRule('05 oncreate', 'leads', { trigger: { kind: 'RecordCreated' }, criteria: G('leads', '05'), actions: [FU({ description: 'WF05 fired' })] });
const r = await mk('leads', '05 a'); o.rec = r;
await sleep(6000);
const v = await get('leads', r.id); o.desc = v.description;
o.ex = (await execs(r.id)).map(ex1);
o.exKeys = Object.keys((await execs(r.id))[0] || {});
return o;
