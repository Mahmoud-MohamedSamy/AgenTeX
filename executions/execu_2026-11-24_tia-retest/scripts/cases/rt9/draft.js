const B = JSON.parse(fs.readFileSync(RUN + '/out/rt9-baseline.json', 'utf8')); const BD = B.agent.def; const a = await getAgent();
const d = JSON.parse(JSON.stringify(BD)); if (process.env.MODE === 'bad') d.custom_action_keys = []; 
const r = await api('PUT', `/agents/${a.id}/draft`, { name: a.name, description: a.description, definition: process.env.MODE === 'bad' ? d : BD, expected_updated_at: a.updated_at });
let b = await getAgent(); let dep = null; if (process.env.MODE !== 'bad' && b.has_undeployed_changes) { dep = (await api('POST', `/agents/${a.id}/deploy`, {})).s; b = await getAgent(); }
ledger(`RT9: draft ${process.env.MODE} (${r.s}) undeployed=${b.has_undeployed_changes} deploy=${dep} v${b.deployed_version_no}`);
return { save: r.s, err: r.j?.error?.code, undeployed: b.has_undeployed_changes, same: JSON.stringify(b.draft_definition) === JSON.stringify(BD), v: b.deployed_version_no, tools: (BD.tool_keys || []).filter(t => /action/i.test(t)) };
