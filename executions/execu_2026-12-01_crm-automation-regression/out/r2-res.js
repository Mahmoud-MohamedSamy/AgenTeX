const P = '2 Dec rerun2: '; const R = (id, v, n, e) => result(id, v, P + n, e || {});
R('RP-19', 'PASS', '10:46 process on; old locked leads 6fbf5b4f + 64dda75e now had requests; 2 fresh leads (8db79eff, 8cf625ca) got requests ~4 s after create (10:46:57→10:47:01); process holding 4. Screen page did not load twice (150 s timeout), so Reject all was applied with the same API action (PATCH active false, pendingAction reject_all) at 10:54 → all 4 records rejected (request + record state), submitter canResubmit true, edit 200 (unlocked). Differs from Release: records are "rejected" (submitter must fix + resubmit) instead of "unreviewed" (admin can still decide)', { evidence: 'evidence/plane/NDC-3400-switch-off-dialog.png (dialog options)' });
const B = 'BLOCKED', N = 'staging sign-in returned 502 at ~11:00 UTC when the journey run started (owner token refresh/login failed); stopped without retrying. Processor itself was live at 10:47 (review requests in ~4 s)';
for (const id of ['OR-01', 'OR-02', 'OR-03', 'OR-05', 'OR-06', 'OR-08', 'OR-17', 'E2E-1', 'E2E-2', 'E2E-3', 'E2E-5']) R(id, B, N);
R('OR-21', 'INCONCLUSIVE', N);
return 'ok';
