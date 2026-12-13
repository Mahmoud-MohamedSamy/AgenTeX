eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
return [RA('T-08','Pass','direct rule to team "QA HWA Team" → ticket team set, owner left unassigned (team assignment)',['7868']),
RA('T-09','Pass','A2 verified offline (presence off) → direct rule still assigns to A2 (direct ignores presence)',['7874']),
RA('T-10','Pass','two rules match "QA HWA DIR": first in order (DIR → A2) won #7870; after reorder DIR2 first → A1 #7871',['7870','7871']),
RA('T-11','Pass','direct rule inactive → no assignment (no other rule) #7872; reactivated',['7872']),
RA('T-12','Pass','rule move to QA HWA Dept T2 + assign A1 → ticket moved and owned by A1; JWT visitor sees it in My tickets once T2 is shown in Help Center (hidden while T2 private, show_private_department_tickets=false — by setting)',['7873'])];
