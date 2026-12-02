const R=[['G1-qa','Pass','QA widget tickets #58–#77 created on the main tenant in the widget department (QA HW Dept Public), channel web, source help_center, ticket number returned to the visitor'],
['G2-qa','Pass','contact keyed by namespace:sub (external_key qa-hw-1201:qa-user-1), account "QA HW Org 1 (qa-hw-1201)" keyed namespace:org id; not matched by email (same email + other sub → separate contact). Note: ticket record itself carries no account field'],
['I1','Pass','QA round-robin rule (OWN, AG2): #71 OWN, #72 AG2, #73 OWN, #74 AG2'],
['I2','Pass','QA rule subject starts "QA HW RULE" → AG2 (#62, #63, #68) once agents may receive tickets'],
['I3','Pass','with assign_to_offline_agents=false and both agents offline, rule/RR tickets stay unassigned, then backlog assignment picks them up when offline assignment is allowed (#62/#63)'],
['I7','Pass','RR rule inactive → #75 unassigned; rule back on'],
['I-dept-rr','Finding','Department routing "Round robin" with no round-robin rule assigns nothing on any channel (widget #64–#67 and Desk-created control #69/#70). Not widget-specific. Support has no rules, so Wonder Travel tickets there will not auto-assign'],
['K1','Pass','same email, other sub → own contact (1dbaa98b), own My tickets list (#76 only), 404 on the other user\'s ticket'],
['K2','Note','same sub + same email in another org shares the contact and ticket list; by design sub is tenant:user (D33), so only a misbehaving issuer could cause it'],
['K3','Pass','other user (other sub) gets 404 NOT_FOUND on a ticket id that is not theirs'],
['G6-qa','Pass','non-admin (org_admin false) colleagues tab returns 0 tickets']];
for(const r of R)result(...r);return R.length;
