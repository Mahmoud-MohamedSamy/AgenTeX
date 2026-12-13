CRM (staging-crm):
- Module QA RT29 Orphan: already deleted (cascade) during NDC-3182; delete its 5 orphan items: workflow rule, assignment rule, action, approval process, review process (QA RT29 Orphan *).
- Module QA RT29 FX (records, fields, layout) → delete with cascade; account QA RT29 Acc; import sessions.
- Group QA RT29 Grp (report share on "test" goes with it — remove the share first); sharing rule "QA RT29 xxx…" (120 chars) on Leads; lead "QA RT29 share Owner".
- QA FX Matrix: import wizard sessions left unsubmitted (nothing imported).
- Recycle bin: purge items starting "QA RT29".
Desk (staging-desk):
- ~30 tickets "QA RT29 …" (SLA probes, LR tickets, priority default ticket) → delete + purge from recycle bin.
- SLA policies QA RT29 SLA and QA RT29 SLA contains (Customer Support).
- Module QA RT29 Desk (cascade).
- Tickets › Priority default: already restored to none (200).
Kept: QA RT26 SLA / QA RT26 VO Dept / tickets #7140–#7227 (left for the developer per NDC-3202 — now that it is retested, delete them too? → your call). QA LF Target (30 Nov NDC-3383 data, cleanup still pending from that run → delete now? your call).
Finally: delete the session token files in the scratchpad.
