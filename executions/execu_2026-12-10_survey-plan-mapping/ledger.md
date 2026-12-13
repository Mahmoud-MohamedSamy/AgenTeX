Ledger - Zoho Survey trial portal 950309646 (user approved create+delete 10 Dec 2026)
- survey QA SV Live 1 (template Airline Passenger Experience), tag qasvtag
- public link collector 8TCOWv on QA SV Live 1 (https://survey.zohopublic.com/zs/8TCOWv)
- 3 responses via public link (r1 completed, r2 ended partial on page 6, r3 stopped after page 1 -> Zoho: 1 completed, 2 partial)
- department QA SV Dept 2 (no users)
- role QA SV Role in My Department
  -> role QA SV Role DELETED
  -> department QA SV Dept 2 DELETED (Zoho: permanent, no trash)
- QA SV Live 1 moved to Trash (no confirm)
  -> QA SV Live 1 DELETED PERMANENTLY (list kept showing it until reload; after reload portal redirects to Create = no surveys incl. trash)
- survey QA SV Temp (blank, only to reach tag panel)
  -> tag qasvtag DELETED (warning: removed from all surveys); tags stayed after their survey was purged
  -> QA SV Temp trashed + DELETED PERMANENTLY
CLEANUP VERIFIED via API 10 Dec: surveys [] / trashedsurveys [] / tags [] / customthemes [] / departments = My Department only / role list = 4 fixed roles. Collector 8TCOWv + Arabic language went with the survey. LEDGER = ZERO.
