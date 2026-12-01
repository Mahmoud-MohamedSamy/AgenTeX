const r = await api.O('GET', '/help-centers/e74f2abb-e28d-400e-908c-f2c54862e389/widgets/8235ca39-3348-4039-9190-134f6f76a0a0'); const w = r.j?.data?.widget || r.j?.data || {};
return { dept: w.department, auth: w.auth_mode, origins: w.allowed_origins, snippet: w.snippet, csp: w.csp, caps: w.widget_capabilities, launcher: w.config?.launcher_visible };
