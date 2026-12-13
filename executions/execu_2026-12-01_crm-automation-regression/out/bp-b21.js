eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const t = await rec(TASKS, 'b8c3dabc-6a25-4e0d-8dc8-d2526f818807');
return Object.fromEntries(Object.entries(t).filter(([k, v]) => v !== undefined && v !== null && !/^auto_number/.test(k)));
