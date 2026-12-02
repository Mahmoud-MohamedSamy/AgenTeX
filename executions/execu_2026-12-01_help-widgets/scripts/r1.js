const R=[['A2','Pass','Created with KB+Tickets on, Community+Chat off, anonymous, policy listed, launcher on; last change by test-owner'],
['A3','Pass','empty→"Enter a name.", 100 ok, 101→"Use at most 100 characters.", duplicate→409 HELP_WIDGET_NAME_TAKEN, Arabic/emoji ok, HTML stored as text (render check in UI pending)'],
['A5','Pass','all off→"Turn on at least one module."; reorder stored in order'],
['B1','Pass','public+active dept is served and accepted'],['B2','Pass','private dept refused: not_served "Pick a department the Help Center serves."'],
['B3','Pass','inactive (even if ticked) not served, refused'],
['B4','Finding','Unticking Display in Help Center on a department a widget uses: widget keeps the id but department name comes back null (list + detail); editor shows no department and a save in that state silently clears it to All departments; no warning on the department page. Re-tick restores the name. Runtime routing while unticked: see G'],
['B5','Pass','re-ticked dept served and can be picked again'],
['B9','Pass','API refuses private/inactive dept with not_served; Support accepted'],
['A-chat','Pass','Chat module on with a department that has no enforce-mode chat → "Chat needs a department whose salesIQ chat widget verifies visitors (identify in enforce mode)."']];
for(const r of R)result(...r);return R.length;
