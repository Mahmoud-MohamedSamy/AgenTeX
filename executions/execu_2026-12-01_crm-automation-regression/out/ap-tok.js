const o = {}; for (const l of (process.env.LBL || 'ndc-staging-owner').split('|')) o[l] = (await as(l)('GET', '/modules?limit=1')).s; return o;
