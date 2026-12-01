const why = 'staging API down (auth 502, API 500) from ~13:55 local; not run';
result('AR-05', 'NOT RUN', 'Partly seen: Save with no name shows "Give the rule a name." (evidence/AR/ar-05-no-name.png); no-channel / no-entry checks not run: ' + why);
for (const id of ['AR-08', 'AR-09', 'AR-12', 'AR-14', 'AR-15', 'AR-16', 'AR-18', 'AR-21', 'AR-22', 'AR-23', 'AR-24', 'AR-25', 'AR-27', 'AR-28', 'AR-29', 'AR-30', 'AR-31', 'AR-32']) result(id, 'NOT RUN', why);
ledger('AR lane stopped: staging API down; 18 cases NOT RUN, AR-05 partial');
return 'ok';
