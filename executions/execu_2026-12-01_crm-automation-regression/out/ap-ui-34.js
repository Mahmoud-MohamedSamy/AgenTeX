const res = {};
for (const [p, tag] of [['/my-approvals', 'myapprovals'], ['/approvals', 'approvals'], ['/work-queue', 'workqueue'], ['/my-requests', 'myrequests']]) {
  await go(p); await sleep(7000); const t = await text();
  res[tag] = { url: page.url().replace(H, ''), title: t.split('\n').slice(0, 0).join(''), has: t.match(/(My Approvals|Approvals|Pending|No (approvals|requests|records)[^\n]*|Nothing[^\n]*|QA REG AP[^\n]*|404|not found)/gi)?.slice(0, 6) };
  await shot('AP/ap-34-' + tag, { fullPage: true });
}
return res;
