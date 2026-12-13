eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));
return [RA('SETUP','Note','NDC-Staging had both assignment master switches OFF (direct_rules_enabled=false, round_robin_rules_enabled=false); #7854 (before) stayed unassigned. Turned ON for the run, revert at cleanup',['7854']),
RA('T-02','Pass','guest widget ticket, direct rule subject starts "QA HWA DIR" → A2; history ticket.auto_assigned rule_name shown',['7857']),
RA('T-03','Pass','JWT-signed visitor (temp JWT widget) → A2; contact = JWT email',['7858']),
RA('T-04','Pass','criteria ticket email contains @qa-hwa-dom.test → A3; other domain unassigned',['7859','7860']),
RA('T-05','Pass','criteria channel = web matches widget ticket (channel web) → A1; Desk-created control (no channel) not matched, unassigned',['7861','7866']),
RA('T-06','Pass','widget form has no custom fields for this department (fields: name, email, subject, description, priority, classification); tested with Classification = problem → A3, question unassigned',['7862','7863']),
RA('T-07','Pass','visitor picks priority High on widget form → rule priority = high → A1; Low unassigned',['7864','7865']),
RA('T-14','Pass','widget ticket with PDF attachment (upload kind "file") → A2',['7867']),
RA('T-17','Pass','widget submission sets no owner (no default to creator); ticket with no matching rule stays Unassigned',['7855','7860']),
RA('N-02','Pass','history line ticket.auto_assigned {kind agent, rule_id, rule_name "QA HWA DIR to A2", trigger created}',['7857'])];
