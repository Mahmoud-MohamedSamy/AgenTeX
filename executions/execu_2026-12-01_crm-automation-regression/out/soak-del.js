const id = 'ead778b2-3e8e-496a-91eb-8ef605f3d9f9';
await api('POST', `/workflow/rules/${id}/deactivate`);
const d = await api('DELETE', `/workflow/rules/${id}`);
const left = arr((await api('GET', `/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records?search=QA%20REG%20WF%20SOAK&per_page=50`)).j?.data).length;
return { delete: d.s, soakLeadsLeft: left };
