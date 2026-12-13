const N = '10 PM retest: ';
result('RP-05', 'FAIL', N + 'still fails. Screen lead "QA REG RP 05 night screen" (e04ba5a9, Mahmoud Samy) and API lead "QA REG RP N1 night" (eb8c7f79): "Pending for Review" + "Frozen", REVIEW_LOCKED, but cycles [], queue 0, pendingRecordCount 0, nothing in the reviewer\'s My Reviews (reviewer history now answers 200 instead of 404, still empty). Newest RecordCreated execution on the tenant is still 28 Nov 19:47 UTC', { evidence: 'evidence/RP/rp-05-night-saved.png' });
for (const id of ['RP-07', 'RP-08', 'RP-09', 'RP-10', 'RP-12', 'RP-14', 'RP-16', 'RP-17', 'RP-18', 'RP-19', 'RP-20', 'RP-21', 'RP-29'])
  result(id, 'BLOCKED', N + 'still no review request (RP-F1)');
result('RP-13', 'FAIL', N + 'still fails: "QA REG XQ 13 night plain" (5a5a52e0) editable, renamed by edit to "QA REG RP 13 night renamed" → REVIEW_LOCKED (review runs on edit)');
result('RP-25', 'BLOCKED', N + 'workflow on create still does not run: rule e74e15a9 active, parent "QA REG XP 25 parent night" (e389557b, Standard layout, owner) → no execution row, no child lead. Not an RP defect (WF lane: workflow on create)');
result('RP-30', 'FAIL', N + 'still fails on Deals: "QA REG RP 30 night deal" (c55e24a2) REVIEW_LOCKED, cycles [], queue 0 (same as RP-F1)');
return 'ok';
