await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/4fdf9f84-d541-4928-9925-3704f0f976fa'); await sleep(8000);
await shot('rp-05-record-reviewer'); const t = await text(); log((t.match(/[^\n]*(review|Review|Frozen|frozen|Approve|Reject|Pending)[^\n]*/g) || []).slice(0, 15));
await go('/work-queue'); await sleep(6000); await shot('rp-05-workqueue-A'); const t2 = await text(); log('WQ', t2.slice(0, 1500).replace(/\n/g, ' | '));
return 1;
