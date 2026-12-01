eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const f = arr((await api('GET', `/modules/${LEADS}/fields?limit=600`)).j?.data); const fn = f.find(x => x.fieldName === 'first_name'), nm = f.find(x => x.fieldName === 'name');
result('BP-01', 'PASS', 'Designed on screen (Leads/Standard/Lead Source; chat→web→referral; 2 named transitions; entry criteria Full Name starts with "QA REG BP 01"), Save as draft → listed inactive, API definition matches (id 33060a93). Note: designer criteria label "Full Name" is saved as field first_name (first_name label=' + (fn?.labels?.en) + ', name label=' + (nm?.labels?.en) + ')', { evidence: 'evidence/ui/BP/bp-01-named.png, bp-01-saved.png' });
ledger('BP-01 PASS blueprint QA REG BP 01 Leads screen 33060a93');
return { fn: fn?.labels, nm: nm?.labels };
