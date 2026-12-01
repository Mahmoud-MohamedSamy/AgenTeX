const L = { O: 'ndc-staging-owner' }; const api = { O: as(L.O) };
const E = r => r.s + (r.s >= 300 ? ' ' + String(r.t).slice(0, 400) : '');
const short = (o, n = 300) => String(JSON.stringify(o)).slice(0, n);
