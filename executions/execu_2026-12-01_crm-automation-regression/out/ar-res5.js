const R = [
 ['AR-15', 'PASS', 'Operators: ends with, does not equal, is one of, is not one of, contains, equals, number >= all route the matching row to the entry user and the non-matching row to the fallback (14/14). "is empty" not checked: the API shape is not documented and the screen capture was interrupted (unknown condition kinds give 500, see note).'],
 ['AR-21', 'PASS', 'Round robin [test user 1 (suspended), Mahmoud Samy]: both imported leads went to Mahmoud Samy; the suspended user was skipped (NDC-2411 fixed). test user 1 reactivated (204, status active).'],
 ['AR-22', 'INCONCLUSIVE', '"Online status" on, members [Mahmoud Mohamed, Mahmoud Samy]: both leads assigned (A, U). There is no way to make a user offline here (sessions stay active, NDC-2418), so the filter could not be checked.'],
 ['AR-27', 'PASS', 'Deals (QA REG layout RP): API create and import both assigned to Mahmoud Samy.'],
 ['AR-28', 'PASS', 'Tasks: API create and import both assigned to Mahmoud Samy.'],
 ['AR-29', 'PASS', 'QA REG Custom module: import and API create both assigned to Mahmoud Samy.'],
];
for (const [id, v, n] of R) result(id, v, n);
ledger('AR results batch 3 recorded (' + R.length + ' cases)');
return R.length;
