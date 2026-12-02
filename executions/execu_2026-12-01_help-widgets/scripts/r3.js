const R=[['D3','Pass','policy Every workspace: new org created ON and signs in'],['D4','Pass','defaults chat+community off → next new org gets them off; existing rows unchanged'],
['D5','Pass','valid add → 201 (starts ON); bad id/zero UUID → "Use the tenant id, a UUID such as…"; empty name → "Enter the workspace\'s name."; duplicate → 409 "This workspace is already in the list."'],
['D6','Pass','search by name and by tenant id, filter on/off with counts; limit>max refused 400'],
['D8','Pass','caps/tier/department/notes saved; notes max 1000 ("Use at most 1000 characters."); HTML stored as text (render check in UI); history lists each change with actor'],
['D9','Pass','API stores chat on for a widget with chat off; effective capability is the intersection (UI shows "Off for this widget")'],
['D10','Pass','stale row_version → 409 "Someone saved this workspace since you opened it. Reload and try again."'],
['D11','Pass','workspace department private/inactive/unknown → not_served'],['D12','Pass','agent (no manage permission) gets 403 on workspaces list and PATCH'],
['A18','Pass','agent gets 403 on widget list/get/put/secret'],['K6','Pass','status "yes", caps string, tier gold, notes object, missing row_version → 400 with field problem']];
for(const r of R)result(...r);return R.length;
