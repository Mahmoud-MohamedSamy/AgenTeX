const d = (await api('GET', '/workflow/approval-processes/b423d58e-cb7f-48f3-91cc-7c15e18f9d5a')).j?.data;
return { onC: d.executeOnCreate, onE: d.executeOnEdit, crit: short(d.rules[0].criteria, 200), admins: d.admins.adminUserIds, updated: d.updatedAt };
