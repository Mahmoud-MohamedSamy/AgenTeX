const fs = require('fs');
const KEY = fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1796199397678.csv', 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const U = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3/work-items/64309848-8743-4143-bbb3-05eb01d1c3d6/';
(async () => { const g = await (await fetch(U, { headers: { 'X-API-Key': KEY } })).json(); let h = g.description_html;
  const old = /The new bugs found on 13 Dec \([^)]*\) will be linked here as child tickets when filed\./; if (!old.test(h)) { console.log('anchor missing'); return; }
  h = h.replace(old, 'Child tickets filed 13 Dec: NDC-3686 (change existing automations), NDC-3687 (Desk rule switch-off card changes the run mode), NDC-3688 (automation run history), NDC-3689 (activities, calendar, Work Queue), NDC-3690 (Desk ticket actions), NDC-3691 (CRM record requests), NDC-3692 (setup explanations), NDC-3693 (reports and dashboards), NDC-3694 (data across apps), NDC-3695 (why a record was assigned).');
  const r = await fetch(U, { method: 'PATCH', headers: { 'X-API-Key': KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ description_html: h }) }); console.log('patch', r.status); })();
