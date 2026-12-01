const R = [
 ['AR-16', 'PASS', 'Entry target "Users matching certain conditions": Reporting Manager is Mahmoud Mohamed (built on screen, rule P15). Imported lead went to Mahmoud Samy, the only user whose manager is Mahmoud Mohamed.'],
 ['AR-23', 'INCONCLUSIVE', 'Follow-up task set on screen (title "QA REG AR follow-up for ${first_name}"). Imported lead was assigned to Mahmoud Samy, but no follow-up task was found 4+ min later. A rerun import (ar-23b, 14:09 UTC) was done but could not be read back (staging fetch failed). Likely the same cause as the WF finding (only Field Update and Tags run since 28 Nov 19:47). FAIL candidate.'],
 ['AR-32', 'INCONCLUSIVE', '200-lead import with round robin [U, A] completed (200 created). All "QA REG AR P6 bulk" leads found = 401 (an earlier import was cut by the session restart): U 199, A 199, no owner 3. The per-import split could not be read (staging fetch failed); balance looks right, 3 ownerless rows need a check (possibly AR-F1).'],
 ['AR-12', 'NOT RUN', 'Web form with owner = assignment rule: POST /web-forms refused 422 WEB_FORM_DEFINITION_INVALID "Choose an active layout of the form\'s module." (layout_id missing in my body); retry with the Standard layout was cut by the outage.'],
];
for (const [id, v, n] of R) result(id, v, n);
ledger('AR results batch 4 recorded; lane stopped: staging fetch failed ~14:15 UTC; UI01b may still be ACTIVE (r9 switched it on)');
return R.length;
