return arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data).filter(r => /^QA REG AR/.test(r.name) && r.isActive).map(r => r.name);
