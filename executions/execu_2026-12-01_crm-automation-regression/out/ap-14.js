const SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8')); const v = process.env.ON === '1';
const d = (await api('GET', '/workflow/approval-processes/' + SA.L1)).j.data;
let r = await api('PATCH', `/workflow/approval-processes/${SA.L1}/active`, { isActive: v });
return E(r) + ' active=' + (await api('GET', '/workflow/approval-processes/' + SA.L1)).j.data.isActive;
