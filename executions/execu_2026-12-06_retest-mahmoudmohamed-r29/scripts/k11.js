const M = made.mod, LID = made.layout; const res = {};
for (const app of [process.env.DESK ? 'desk' : 'crm']) {
const lay = (await api('GET', `/modules/${M}/layouts/${LID}`)).j.data; const body = { name: lay.name, views: lay.views, assignedProfiles: lay.assignedProfiles, status: lay.status, accessMode: lay.accessMode, rowVersion: lay.rowVersion, description: lay.description };
res.rowVersion0 = lay.rowVersion; const a = await api('PUT', `/modules/${M}/layouts/${LID}`, { ...body, description: 'QA RT28 tab 1' }); const b = await api('PUT', `/modules/${M}/layouts/${LID}`, { ...body, description: 'QA RT28 tab 2' }); res.descAfter = (await api('GET', `/modules/${M}/layouts/${LID}`)).j.data.description;
res.first = E(a).slice(0, 200); res.second = E(b).slice(0, 300); res.rowVersionAfter = (await api('GET', `/modules/${M}/layouts/${LID}`)).j.data.rowVersion; }
log(JSON.stringify(res, null, 1)); fs.writeFileSync(RUN + '/out/k11-' + (process.env.DESK ? 'desk' : 'crm') + '.json', JSON.stringify(res, null, 1));
