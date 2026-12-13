const o = {};
for (const id of ['ea8a3838', 'dfff0af0']) {
  const l = arr((await api('GET', '/web-forms?app_key=desk&limit=50', undefined, { 'x-app-key': 'desk' })).j?.data).find(f => f.id.startsWith(id));
  const key = l.embed_key; const B = 'https://staging-desk.taviportal.com/api/v1/web-forms/public/' + key;
  const g = await fetch(B, { headers: { accept: 'application/json' } }); const s = await fetch(B + '/session', { method: 'POST', headers: { accept: 'application/json' } });
  o[l.name] = { share: l.share_url, publicGet: g.status, session: s.status };
}
const c = await api('GET', '/web-forms/4129a5c2-4a1f-435d-81be-342ea1406b22'); const k = c.j?.data?.embed_key;
o.crmForm = { share: c.j?.data?.share_url, publicGet: (await fetch('https://staging-desk.taviportal.com/api/v1/web-forms/public/' + k, { headers: { accept: 'application/json' } })).status };
return o;
