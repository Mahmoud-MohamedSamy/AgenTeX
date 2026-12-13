eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
return { wf: (await api('GET', '/workflow/rules/' + SB['wf_QA REG BP 19 WF title'])).j?.data?.isActive, bp19: (await api('GET', `/modules/${LEADS}/blueprints/${SB.bps['QA REG BP 19'].id}`)).j?.data?.isActive, rt2Title: (await rec(LEADS, SB.l19rt2)).title || null };
