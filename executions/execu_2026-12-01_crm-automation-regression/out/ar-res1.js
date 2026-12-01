const R = [
 ['AR-01', 'PASS', 'Rule "QA REG AR UI01b screen rule" built on screen (Leads, API+Import, Full Name starts with QA REG AR UI01b -> Mahmoud Samy): one POST, listed with module name "Leads", reopens with all settings. Side note: an earlier screen attempt after interrupted runs saved 2 identical entries (not reproduced on a clean run).', { ev: 'evidence/AR/ar-01-saved.png' }],
 ['AR-02', 'PASS', 'Edit on screen: Web Form channel added + entry 2 (Lead Source = web -> Mahmoud Mohamed); PATCH saved, reopen shows 2 entries, API shows WebForm/Api/Import.'],
 ['AR-03', 'PASS', 'List switch sends PATCH {isActive:false}/{isActive:true}; inactive rule is not applied (owner not set to U). Owner left empty instead: see AR-26.'],
 ['AR-04', 'PASS', 'Actions > Delete asks "Delete assignment rule ... can\'t be undone", DELETE sent, row gone.'],
 ['AR-06', 'PASS', 'API create (source api) by owner matching P2 -> owner Mahmoud Samy (async). Note: right after a rule is created/activated, 2 API creates kept the creator as owner (P1), so new rules may take effect with a delay; executions log has no rows (see note).'],
 ['AR-07', 'PASS', 'Import choosing the rule -> owner Mahmoud Samy (NDC-2419 fixed).'],
 ['AR-10', 'PASS', 'API-only rule chosen in import is not applied (NDC-2298 fixed), but the record is saved with NO owner (finding F1).'],
 ['AR-11', 'PASS', 'Import-only rule: API create keeps the creator (owner) as owner.'],
 ['AR-13', 'PASS', 'Two entries: Lead Source web -> Mahmoud Mohamed, chat -> Mahmoud Samy (first match wins).'],
 ['AR-17', 'PASS', 'Round robin U,A over 4 imported leads: U, A, U, A.'],
 ['AR-19', 'PASS', 'No entry matched, fallback Default user Mahmoud Mohamed -> owner Mahmoud Mohamed.'],
 ['AR-20', 'FAIL', 'Fallback "Leave unassigned", nothing matched: imported lead saved with NO owner (18 Oct run: owner = importer). Finding F1.'],
 ['AR-26', 'FAIL', 'Inactive rule chosen in import: not applied, but lead saved with NO owner (also after the rule was switched off on screen). Finding F1.'],
];
for (const [id, v, n, e] of R) result(id, v, n, e);
ledger('AR results batch 1 recorded (' + R.length + ' cases)');
return R.length;
