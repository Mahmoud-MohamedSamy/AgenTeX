const a = await getAgent(); const p = await api('GET', '/ai/policy'); const rs = await api('GET', '/agents/runtime-settings'); const ss = await api('GET', '/agents/runtime-settings/tia-strong-steps');
const st = await api('GET', '/agents/tia/status?app=' + PAGEAPP);
const B = { at: stamp(), agent: { id: a.id, name: a.name, status: a.status, ver: a.deployed_version_no, def: a.draft_definition, has_undeployed: a.has_undeployed_changes }, policy: p.j?.data, runtime: rs.j?.data, strong: ss.j?.data, status: st.j?.data };
fs.writeFileSync(RUN + '/out/rt9-baseline.json', JSON.stringify(B, null, 1));
return { id: a.id, status: a.status, ver: a.deployed_version_no, policyVer: p.j?.data?.version, tia: JSON.stringify(p.j?.data?.descriptor?.features?.tia || '').slice(0,300), runtime: JSON.stringify(rs.j?.data).slice(0, 400), strong: JSON.stringify(ss.j?.data).slice(0,200), st: st.j?.data, defKeys: Object.keys(a.draft_definition || {}) };
