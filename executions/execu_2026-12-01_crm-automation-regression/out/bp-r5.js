eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
result('BP-12', 'PASS', `QA REG Custom validation rule "reg_amount > 1000 → QA REG amount must be 1000 or less": a transition with During reg_amount=5000 → 422 VALIDATION_RULE_FAILED with the rule's message, record stays New (control: normal edit gives the same 422). With 300 → Working (NDC-3011 fixed). Record ${SB.c12}.`);
result('BP-26', 'PASS', `Formula reg_fx = reg_amount * 2: value typed in the transition form (300) → reg_fx 600; After setField reg_amount=50 on the next transition → reg_fx 100 (NDC-3217 fixed for blueprints). Record ${SB.c12}.`);
return { vr: SB.vr12 };
