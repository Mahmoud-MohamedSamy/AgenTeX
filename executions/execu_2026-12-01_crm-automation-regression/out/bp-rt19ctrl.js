eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const wf = SB['wf_QA REG BP 19 WF title'], c = 'ba6f8b11-27e0-4b3c-ad77-b1fc25576a95', o = {};
o.on = E(await api('POST', '/workflow/rules/' + wf + '/activate'));
o.edit = (await upd(LEADS, c, { description: 'ctrl edit 2' }, 'Mahmoud Samy')).s; let t; for (let i = 0; i < 8; i++) { await sleep(3000); t = (await rec(LEADS, c)).title; if (t) break; } o.ctrlTitle = t || null;
o.off = E(await api('POST', '/workflow/rules/' + wf + '/deactivate'));
return o;
