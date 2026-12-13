eval(fs.readFileSync(RUN + '/out/or-dt-h.js', 'utf8'));
const r = await api('GET', '/workflow/reviews/c32d20ca-ff5d-4362-8a62-42bb5858fdc0'); const q = await as('Mahmoud Mohamed')('GET', '/workflow/reviews/me?limit=20');
return { req: E(r).slice(0, 160), inReviewerQueue: arr(q.j?.data).some(x => (x.recordId || x.record_id) === 'a79a949c-f819-494f-8432-cccfdf61ae09'), queueS: q.s };
