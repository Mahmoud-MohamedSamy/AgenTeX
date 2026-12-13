// Owner Assignment "only online users" check, 6 Dec 2026. Everything made here starts with "QA OAO ".
const api = as('ndc-staging-owner');
const short = (o, n = 300) => String(JSON.stringify(o)).slice(0, n);
const flat = d => { const o = {}; for (const x of (d || [])) o[x.field] = dec(x.value); return o; };
const L = '841043e1-c078-41f9-8d6e-dfd61bee45c3';
