const r = await api('DELETE', '/agents/tia/conversations/cd16b0f5-ee61-5ee1-9914-1e089b127c58'); const g = await api('GET', '/agents/tia/conversations/cd16b0f5-ee61-5ee1-9914-1e089b127c58/messages');
console.log('delete', r.s, 'read after', g.s); ledger('RT10: deleted test chat cd16b0f5 (' + r.s + ')');
