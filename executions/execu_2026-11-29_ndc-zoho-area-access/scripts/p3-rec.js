const A = '30afae33-6713-4131-9e2e-c8b4686cd86a';
const x = await get(`/modules/${A}/records?limit=2`);
const d = arr(x.j && x.j.data);
const r0 = d[0] || {};
const t = await get(`/modules/aba3d8b1-3e99-48d3-bfb5-687f1e9f947d/records?limit=1`);
const t0 = arr(t.j && t.j.data)[0] || {};
const pick = o => Object.fromEntries(Object.entries(o).filter(([k]) => /owner|branch|area|code|id$|related|agency/i.test(k)).map(([k, v]) => [k, typeof v === 'object' ? JSON.stringify(v).slice(0, 120) : String(v).slice(0, 60)]));
return { s: x.s, meta: x.j && x.j.meta, keys: Object.keys(r0).slice(0, 40), sample: pick(r0.data || r0.values || r0), taskMeta: t.j && t.j.meta, taskKeys: Object.keys(t0).slice(0, 30), taskSample: pick(t0.data || t0.values || t0) };
