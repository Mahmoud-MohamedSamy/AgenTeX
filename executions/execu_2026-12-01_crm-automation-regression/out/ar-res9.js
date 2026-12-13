const R = [
 ['AR-12', 'FAIL', '2 Dec recheck: last night\'s blank page was a test-side wait problem. The share link /embed/feedback/f/<token> renders (Full Name, Phone) and the public API works with the share token (not embed_key). With UI01b on 95 s, the form was sent: lead 9aa21820 created (source web_form) but with NO owner 5+ min later and no execution row for UI01b (newest is 1 Dec 21:23). The page also stayed on "Sending..." after the lead was created. Same no-owner result as F1; may change once delayed processing catches up.'],
 ['AR-23', 'FAIL', '2 Dec re-read: the follow-up tasks WERE created, but hours late: all 5 at 1 Dec 21:22-21:23 UTC (imports were 12:57-20:08). Leads that got no owner (fu imp2/imp3) got no task. So the task is delayed, not missing: same delayed background processing as NDC-3388.'],
];
for (const [id, v, n] of R) result(id, v, n);
ledger('AR Desk check (Phase 3) done; desk rule QA REG DK c created+off; AR-12/AR-23 updated');
return R.length;
