const r = await api("GET", "/workflow/rules?limit=1"); const m = await api("GET", "/modules?limit=1"); return (r.s === 200 && m.s === 200) ? "UP" : "DOWN " + r.s + " " + m.s;
