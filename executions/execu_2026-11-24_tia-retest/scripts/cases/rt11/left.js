const chk = async mod => { let n = 0; for (let p = 1; p <= 30; p++) { const a = arr((await api('GET', `/modules/${mod}/records?limit=100&page=${p}`)).j?.data); n += a.filter(x => /QA RT11/.test(JSON.stringify(x))).length; if (a.length < 100) break; } return n; };
console.log(JSON.stringify({ tasks: await chk('a9d87b62-b704-4c2e-b2d5-1b745d7c2065'), leads: await chk(M.leads) }));
