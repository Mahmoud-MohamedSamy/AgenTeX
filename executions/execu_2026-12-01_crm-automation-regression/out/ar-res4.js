const R = [
 ['AR-08', 'PASS', 'UI01b saved again with no change (PATCH 200), then leads imported at once and 60 s later: both owner Mahmoud Samy (NDC-2714 fixed).'],
 ['AR-09', 'PASS', 'Lead created manually (source manual) whose name matches an active Api/Import rule: owner stays the creator; the rule does not run.'],
 ['AR-14', 'PASS', 'P5 entries reordered (guard-only entry first): a web lead now goes to Mahmoud Samy instead of Mahmoud Mohamed.'],
 ['AR-18', 'PASS', 'Round robin after the rule was edited: the order continued (last before was A, then U, A). It did not restart.'],
 ['AR-24', 'PASS', 'An assigned lead (owner U) edited so it matches the other entry (Lead Source web -> A): owner unchanged.'],
 ['AR-25', 'PASS', 'Import in update mode (match on phone) choosing a rule: field updated, owner unchanged (still U).'],
 ['AR-30', 'PASS', 'Record Timeline shows "Owner changed to Mahmoud Mohamed by Assignment Rule - QA REG AR P5 two entries", not "System" (NDC-2321 fixed).', { ev: 'evidence/AR/ar-30-timeline.png' }],
 ['AR-31', 'INCONCLUSIVE', 'The "User" profile on this tenant has workflow:rule:view and workflow:rule:manage, so Mahmoud Samy (User) can see the page and create (201), change (200) and delete (204) rules through the API. That matches the profile, so not a product bug; no account without the permission exists to test the denial. Question for the team: should the default User profile have workflow:rule:manage?', { ev: 'evidence/AR/ar-31-user-page.png' }],
];
for (const [id, v, n, e] of R) result(id, v, n, e);
ledger('AR results batch 2 recorded (' + R.length + ' cases)');
return R.length;
