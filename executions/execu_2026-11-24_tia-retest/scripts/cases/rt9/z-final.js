const B = JSON.parse(fs.readFileSync(RUN + '/out/rt9-baseline.json', 'utf8')); const a = await getAgent(); const rs = (await api('GET', '/agents/runtime-settings')).j?.data; const p = (await api('GET', '/ai/policy')).j?.data;
const left = Object.keys(B.runtime).filter(k => !['version', 'updated_at'].includes(k) && JSON.stringify(B.runtime[k]) !== JSON.stringify(rs[k]));
const kb = arr((await api('GET', '/agents/kb/documents')).j?.data).filter(d => /QA-RT9/.test(d.name)).length;
const sup = arr((await api('GET', '/iam/profiles/44444444-4444-4444-4444-444444444404/permissions')).j?.data).some(x => x.permissionKey === 'ai:agent:manage');
const r = { draftSame: JSON.stringify(a.draft_definition) === JSON.stringify(B.agent.def), undeployed: a.has_undeployed_changes, ver: a.deployed_version_no, runtimeLeft: left, policySame: JSON.stringify(p.descriptor) === JSON.stringify(B.policy.descriptor), kbLeft: kb, supervisorAgentManage: sup, status: (await api('GET', '/agents/tia/status?app=crm')).j?.data?.available };
ledger('RT9 FINAL CHECK ' + JSON.stringify(r)); return r;
