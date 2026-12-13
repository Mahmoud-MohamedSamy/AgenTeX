eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const DL = '377a91b1-c103-4e00-a72e-3423cb7da23f', PIPE = '770eb094-a988-44b2-99be-a058f96bc335';
o.on = E(await api('PATCH', `/workflow/approval-processes/${SA.DEALS}/active`, { isActive: true }));
const d = await mkRec(U, DEALS, { deal_name: 'QA REG AP 27 deal b', amount: 400, stage: 'qualification', pipeline: PIPE }, 'ap28', DL);
const s = await waitInst(DEALS, d, 150); o.inst = s ? s.instanceId.slice(0, 8) : 'none'; o.id = d;
o.off = E(await api('PATCH', `/workflow/approval-processes/${SA.DEALS}/active`, { isActive: false }));
o.b17 = (await st(LEADS, SA.records['2dec_ap17scr'])).state;
return o;
