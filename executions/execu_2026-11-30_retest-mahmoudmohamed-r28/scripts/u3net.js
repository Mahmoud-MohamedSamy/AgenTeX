page.on('response', async r => { const q = r.request(); if (!/\/records/.test(r.url()) || !/PATCH|PUT|POST/.test(q.method())) return;
  let b = ''; try { b = (await r.text()).slice(0, 800); } catch (e) {} const pd = q.postData() || '';
  (globalThis.NET ||= []).push({ m: q.method(), u: r.url().split('/api/')[1], s: r.status(), body: b, sendsRollup: pd.includes('in_rollup_summary'), sendsUrl: pd.includes('qa-rt28') }); });
