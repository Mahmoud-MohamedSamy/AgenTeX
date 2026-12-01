const M = made.mod; const fl = L((await api('GET', `/modules/${M}/fields`)).j?.data);
const p = fl.find(f => f.fieldName === 'qa_pick'), n = fl.find(f => f.fieldName === 'fx_navy'), b = fl.find(f => f.fieldName === 'fx_blue');
const res = { pick: p.datatypeOptions, fx_navy: n.datatypeOptions, fx_blue: b.datatypeOptions };
const r = await api('POST', `/modules/${M}/records`, { layout_id: made.layout, data: data({ name: 'QA RT28 teal', qa_pick: 'Teal' }) }); if (r.j?.data?.id) { made.recs.push(r.j.data.id); keep(); res.teal = { s: r.s, fx_navy: (await getRec(M, r.j.data.id)).fx_navy }; } else res.teal = E(r).slice(0, 200);
const navyRec = made.recs.slice(-12); for (const id of navyRec) { const v = await getRec(M, id); if (v.name === 'QA RT28 navy') res.oldNavyRec = { qa_pick: v.qa_pick, fx_navy: v.fx_navy, fx_blue: v.fx_blue }; }
fs.writeFileSync(RUN + '/out/fnavy2.json', JSON.stringify(res, null, 1)); log(JSON.stringify(res, null, 1));
