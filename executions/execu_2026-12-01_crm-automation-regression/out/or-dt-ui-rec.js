await page.goto(H + '/modules/f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430/records/' + process.env.RID, { waitUntil: 'domcontentloaded' }); await sleep(9000);
await shot('BP/' + process.env.SHOT);
return (await text()).split(String.fromCharCode(10)).filter(l => /Pending|review|approval|Governed|CURRENT STATE|Frozen|Locked|Submitted/i.test(l)).slice(0, 10);
