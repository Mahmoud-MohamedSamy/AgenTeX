eval(fs.readFileSync(RUN + '/out/or-dt-h.js', 'utf8'));
result('OR-12', 'PASS', `2 Dec Phase 2: Tasks (QA REG Layout OR). Workflow "QA REG OR Tasks WF 12" (On Create, subject starts with "QA REG OR 12" → Description "WF OR12") + blueprint "QA REG OR Tasks BP 12" whose entry criteria is Description starts with "WF OR12". Task ${SD.t12} created with Priority low: within ~10 s Description = "WF OR12" and the task is governed at "low". So the workflow ran before blueprint entry and the blueprint saw the updated value. (Workflow-on-create still runs during the processor stall.)`);
return 1;
