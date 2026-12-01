const r = await api.O('GET', '/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets'); const WL = arr(r.j?.data);
return { s: r.s, raw: WL.length ? undefined : short(r.j, 800), widgets: WL.map(w => ({ id: w.id, name: w.name, dept: w.department_id, auth: w.auth_mode, kb: (w.config?.modules || []).filter(m => m.enabled).map(m => m.kind), url: w.standalone_url, origins: w.allowed_origins })) };
