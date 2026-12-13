eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const r = await api('GET', `/modules/${MOD.tasks}/records?take=100`); const it = arr(r.j?.data);
const shapes = it.map(x => { const f = flat(x.data); return { s: (f.subject || '').slice(0, 30), rel: f.related_to ? String(f.related_to).slice(0, 12) + (String(f.related_to).includes(':') ? ' (module:id)' : ' (id)') : null, rrid: !!f.related_record_id, src: x.source }; });
// how does the lead page load activities? probe likely endpoints
const lead = WS.rr['R1 rr'];
const probes = {}; for (const p of [`/modules/${MOD.leads}/records/${lead}/activities`, `/activities?record_id=${lead}`, `/crm/activities?record_id=${lead}`, `/modules/${MOD.tasks}/records?related_record_id=${lead}`, `/records/${lead}/activities`]) probes[p.replace(lead, '{lead}')] = (await api('GET', p)).s;
return { n: it.length, shapes: shapes.slice(0, 27), probes };
