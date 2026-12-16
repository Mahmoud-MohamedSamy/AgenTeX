// node api2.js <method> <path> [bodyJson] : authenticated API probe using fetch + cookies from state.json
const fs = require('fs');
const state = JSON.parse(fs.readFileSync(__dirname + '/state.json', 'utf8'));
const cookies = state.cookies.map(c => `${c.name}=${c.value}`).join('; ');
(async () => {
  const [, , method, p, body] = process.argv;
  const url = 'https://staging-survey.taviportal.com' + p;
  const res = await fetch(url, {
    method,
    headers: { 'content-type': 'application/json', cookie: cookies },
    body: body ? body : undefined,
    redirect: 'manual',
  });
  const text = await res.text();
  console.log('HTTP', res.status(), res.headers.get('content-type'));
  console.log(text.slice(0, 6000));
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
