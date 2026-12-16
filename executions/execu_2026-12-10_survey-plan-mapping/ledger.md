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

13 Dec 2026 (user asked: create a test survey with every question type; keep unless told)
- pre-existing, NOT ours: survey 'Retail Customer Satisfaction Survey' (draft, created 13 Dec by someone else) - do not touch
- survey QA SV Question Types (id 1290062000000013001), created 13 Dec - KEEP for user study
  -> 30 questions on Page 1, one per Zoho question type (verified via API: single_choice, multiple_choice, single_drop_down, multi_select_dropdown, image_single_choice, likert_rating, star_rating, nps, slider, continuous_sum, ranking, boolean_choice, matrix_radio_box, matrix_check_box, matrix_likert_rating, matrix_star_rating, matrix_drop_down, matrix_grid, matrix_text_box, single_textbox, textarea, numeric_textbox, email_textbox, calendar_box, multiple_textbox, full_name, demographic, signature, combined_file_upload, heading_descriptive)
  -> status Draft, no collector, no responses (only Preview opened). Image Selection uses the portal gallery image "LOGO" (was already there).
  -> KEEP until the user says to delete. Trial expires ~14 Dec 2026.
