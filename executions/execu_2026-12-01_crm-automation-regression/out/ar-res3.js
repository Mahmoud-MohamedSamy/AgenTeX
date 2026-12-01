result('AR-05', 'PASS', 'Screen validation: Next stays on the dialog without module/name; Save with no channel and no entry shows "Select at least one channel under “Applies to”. · Create at least one rule entry."; with a channel but no entry shows "Create at least one rule entry."; empty name shows "Give the rule a name."; nothing is sent to the server.', { ev: 'evidence/AR/ar-05-*.png' });
ledger('AR-05 PASS recorded; AR lane stopped again: staging auth 502 during resume');
return 'ok';
