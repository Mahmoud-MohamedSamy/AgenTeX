eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
return [RA('N-01','Pass','bell notification "Ticket #N assigned to you: <subject>" for every rule assignment of widget tickets (A1 #7861/#7864/#7871/#7873, A2 #7857/#7858/#7867/#7869/#7870/#7874/#7877, A3 #7859/#7862/#7875/#7876). Email notification not checked (no inbox access)',['7857','7861','7859']),
RA('N-04','Pass','update rule does not reassign an owned widget ticket (#7877 stays A2 after an update matching "QA HWA N04 → A1"), same as other channels; so no reassignment notification occurs',['7877'])];
