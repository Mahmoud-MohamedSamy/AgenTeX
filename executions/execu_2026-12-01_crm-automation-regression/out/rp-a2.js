const d = (await api('GET', '/workflow/review-processes/ededb349-52fa-497e-8bf9-b5a40cc4353c')).j?.data;
return { channels: d.channels, notif: d.notifications, sla: d.sla, active: d.isActive, pending: d.pendingRecordCount, version: d.version };
