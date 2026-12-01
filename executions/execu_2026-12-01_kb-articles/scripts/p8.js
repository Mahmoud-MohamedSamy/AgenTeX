const r = await api.O('GET', '/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets/8235ca39-3348-4039-9190-134f6f76a0a0'); const w = r.j?.data?.widget || r.j?.data || {};
return { s: r.s, keys: Object.keys(w), url: w.standalone_url, modules: w.config?.modules, kb: w.config?.kb || w.kb, origins: w.allowed_origins };
