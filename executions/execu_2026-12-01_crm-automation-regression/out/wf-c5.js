eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
await sleep(5000); const v = await get('leads', 'eaa8be53-1d03-47e1-ab47-fca4516152cb'); return { status: v.lead_status, wf_2: v.wf_2 || null };
