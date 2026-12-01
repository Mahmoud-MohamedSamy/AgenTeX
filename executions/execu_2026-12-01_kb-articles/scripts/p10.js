const HC = 'e74f2abb-e28d-400e-908c-f2c54862e389';
const w = (await api.O('GET', `/help-centers/${HC}/widgets/8235ca39-3348-4039-9190-134f6f76a0a0`)).j?.data;
const w2 = w?.widget || w;
const hc = await api.O('GET', `/help-centers/${HC}`);
const strip = o => JSON.stringify(o, (k, v) => /key|token|secret|snippet/i.test(k) && typeof v === 'string' ? '[' + v.length + ']' : v);
fs.writeFileSync(RUN + '/out/widget-full.json', strip(w2));
fs.writeFileSync(RUN + '/out/hc-full.json', strip(hc.j));
return { widget: strip(w2).slice(0, 6000), hc: hc.s + ' ' + strip(hc.j).slice(0, 4000) };
