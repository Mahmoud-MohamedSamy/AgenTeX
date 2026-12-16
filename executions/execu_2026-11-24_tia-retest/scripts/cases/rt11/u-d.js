// Run D (Owner): Omnichannel + Analytics setup and audit. PAGEAPP salesiq or analytics.
const steps = PAGEAPP === 'salesiq' ? [
 { t: 'd-omni-setup', m: 'List our chat routing rules, bots, canned replies and conversation tags.' },
 { t: 'd-omni-canned', m: 'Create a canned reply named "QA RT11" with the text "Thanks for contacting us". Prepare it as a card for me to confirm.', act: 'reject' },
 { t: 'd-omni-audit', m: 'What changed in Omnichannel in the last 7 days, and who changed it, according to the audit log?' },
] : [ { t: 'd-ana-audit', m: 'What changed in Analytics in the last 7 days, and who changed it, according to the audit log?' } ];
return await runSteps(steps);
