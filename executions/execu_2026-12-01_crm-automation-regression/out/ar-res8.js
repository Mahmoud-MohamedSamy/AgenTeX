const R = [
 ['AR-12', 'BLOCKED', '10 PM retest: web form 4129a5c2 (owner = assignment rule UI01b, rule on 95 s): public API POST /web-forms/public/{key}/session and GET /web-forms/public/{key} return 404; the form share link /embed/feedback/f/fw1... opens a blank page (evidence/AR/ar-12-rt-share-blank.png). No way to submit, so the rule cannot be reached through a web form.'],
 ['AR-20', 'FAIL', '10 PM retest: P7 (Leave unassigned) on for 95 s, imported lead matching no entry still saved with NO owner (expected importer). F1 not fixed.'],
 ['AR-23', 'FAIL', '10 PM retest: UI01b on for 95 s, imported lead matching the entry was assigned to Mahmoud Samy, but no follow-up task "QA REG AR follow-up ..." exists 3 min later. Not fixed.'],
 ['AR-26', 'FAIL', '10 PM retest: inactive rule P3 chosen in an import: not applied, lead still saved with NO owner (expected importer). F1 not fixed.'],
];
for (const [id, v, n] of R) result(id, v, n);
ledger('AR 10 PM retest recorded: AR-12 BLOCKED, AR-20/23/26 FAIL; all QA REG AR rules off');
return R.length;
