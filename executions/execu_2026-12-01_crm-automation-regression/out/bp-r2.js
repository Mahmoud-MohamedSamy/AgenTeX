eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
result('BP-06', 'PASS', `Lead "QA REG BX 06 nomatch" (${SB.l06}) doesn't match any QA REG BP entry criteria → blueprint-state empty, not governed.`);
result('BP-13', 'PASS', `Blueprint QA REG BP 13: requireNote → API without note 422 "A note is required for this transition."; with __note → 200 (chat→web). requireAttachment → 422 "An attachment is required for this transition." Lead ${SB.l13}. Screen dialog shows Attachment + Note boxes (BP-07).`);
result('BP-23', 'PASS', `Parallel transition with parts A and B: after A only the lead stays in chat (A done=true, B done=false, B still offered); after B → web and the parent After action ran (description). Lead ${SB.l23}.`);
result('BP-27', 'PASS', `Two active blueprints with the same entry criteria (first, second by creation/sort order): lead ${SB.l27} is governed only by "QA REG BP 27 first".`);
return 1;
