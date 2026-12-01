const d = (await api('GET', '/workflow/approval-processes/' + JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8')).L1)).j.data; return { active: d.isActive, prio: d.priority };
