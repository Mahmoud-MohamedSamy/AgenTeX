const R=[['J1','Pass','Wonder Travel own widget (anonymous, any origin) on localhost: KB shows only Wonder Travel categories/articles (5 guest-visible; #16 registered-only hidden); main-tenant search "vault" returns nothing'],
['J2','Pass','guest tickets #7791–#7796 created in Wonder Travel Desk (Tech, web, help_center), none on main tenant. Needed HC access open + guest captcha off for the API run (restored)'],
['J3','Inconclusive','no assignment in Wonder Travel Tech for any channel: widget tickets AND a Desk-created control ticket stay unassigned, even with thresholds off, offline assignment on and a QA rule first. Tenant assignment state, not the widget'],
['J4','Inconclusive','chat on WT own widget: Tech linked to an enforce-mode salesIQ widget → widget chat module could be turned on; guest sees "Sign in to chat … Submit a ticket as a guest"; signed-in chat not run (needs a Help Center account with a real mailbox). Reverted'],
['J7','Pass','WT served departments = public+active only (5); private QA NDC departments not served'],
['Z5','Confirmed gap','guest on widget Chat → "Sign in to chat"; no guest chat']];
for(const r of R)result(...r);return R.length;
