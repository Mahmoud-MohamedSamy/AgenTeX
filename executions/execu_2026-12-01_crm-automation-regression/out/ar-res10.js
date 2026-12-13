const R = [
 ['AR-12', 'PASS', '2 Dec rerun: web form (owner = assignment rule UI01b, on 95 s) submitted on screen ("ok Send another"): lead 98793ea8 source web_form, owner Mahmoud Samy, execution Fired 10:36:35, follow-up task created 10:36:46.'],
 ['AR-20', 'FAIL', '2 Dec rerun: P7 (Leave unassigned) on 95 s, imported lead 096f6281 matching no entry: execution SkippedNoMatch 10:35:25, lead saved with NO owner (expected importer). NDC-3398.'],
 ['AR-23', 'PASS', '2 Dec rerun: processor live; imported lead 974d7545 assigned to Mahmoud Samy and its follow-up task created within 13 s (10:36:00), related_to = the lead; task also listed in the lead ACTIVITIES section (F-WF-6 does not apply to AR follow-ups, evidence/AR/ar-wf6-followup-in-activities.png). Earlier FAILs were the processor stall (tasks then appeared late, 1 Dec 21:22).'],
 ['AR-26', 'FAIL', '2 Dec rerun: inactive rule P3 chosen in import: lead e304c768 saved with NO owner; no execution row (rule not run). Same for a deleted rule (lead 2f6248e8). NDC-3398.'],
 ['AR-22', 'INCONCLUSIVE', '2 Dec rerun: "Online status" on, members [Mahmoud Mohamed, Mahmoud Samy]: both leads assigned (U, A; executions Fired 10:36). No way to make a member offline on staging (sessions stay active, NDC-2418), so the filter itself is still unchecked.'],
];
for (const [id, v, n] of R) result(id, v, n);
ledger('AR 2 Dec rerun recorded; NDC-3398 PARTIAL (web form fixed, 3 import variants still no owner); all QA REG AR rules off');
return R.length;
