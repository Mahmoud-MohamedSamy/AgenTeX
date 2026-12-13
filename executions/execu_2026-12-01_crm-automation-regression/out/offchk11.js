const on = xs => xs.filter(x => /^QA REG/.test(x.name || '') && (x.isActive || x.active)).map(x => x.name);
const ar = arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data), rp = arr((await api('GET', '/workflow/review-processes?limit=200')).j?.data), ap = arr((await api('GET', '/workflow/approval-processes?limit=200')).j?.data);
let wf = []; for (let s = 0; s < 400; s += 50) { const r = arr((await api('GET', `/workflow/rules?skip=${s}&take=50`)).j?.data); wf = wf.concat(r); if (r.length < 50) break; }
let wfd = []; for (let s = 0; s < 400; s += 50) { const r = arr((await api('GET', `/workflow/rules?skip=${s}&take=50`, undefined, DESK)).j?.data); wfd = wfd.concat(r); if (r.length < 50) break; }
const bp = []; for (const m of ['841043e1-c078-41f9-8d6e-dfd61bee45c3', 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430', 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065', ST.CUSTOM?.id || ST.CUSTOM].filter(Boolean)) bp.push(...arr((await api('GET', `/modules/${m}/blueprints?includeInactive=true`)).j?.data));
return { ar: on(ar), rp: on(rp), ap: on(ap), wf: on(wf), wfDesk: on(wfd), bp: on(bp) };
