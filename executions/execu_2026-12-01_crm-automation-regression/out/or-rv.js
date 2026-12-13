eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const q = (await api('GET', `/workflow/reviews/records/${LEADS}/${OS.recs['R2-D']}/history`)).j?.data?.cycles?.[0]; const r = (await api('GET', `/workflow/reviews/${q.requestId}`)).j?.data;
return { reviewers: r?.reviewerUserIds, owner: r?.ownerUserId, channel: r?.entryChannel, submitter: r?.submitterUserId };
