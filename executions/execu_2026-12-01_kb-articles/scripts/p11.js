const r = await api.O('GET', '/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets/8235ca39-3348-4039-9190-134f6f76a0a0/workspaces?offset=0&limit=20');
return { s: r.s, body: short(r.j, 1500) };
