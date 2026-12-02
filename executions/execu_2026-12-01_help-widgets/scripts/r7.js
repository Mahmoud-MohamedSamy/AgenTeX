const R=[['E1-ui','Pass','staging Desk › Get help opens the shared widget signed in ("Hi, this is Tavi support"), tabs Home/Articles/Tickets/Chat/Community, main-tenant articles. Note: Get help button spins ~30 s before it is ready'],
['E-community','Finding','Live staging-apps widget has Community on but the Help Center community endpoints return 404 → Community tab shows "This is not available. It may have moved, or you may need to sign in."'],
['H1','Pass','signed-in WT user gets a chat identity for the MAIN tenant Omnichannel widget (enforce, identify 204); guest gets no chat identity. Chat pane needs ~40 s to load'],
['H2','Pass','WT chat created on main tenant Omnichannel (conversation 1f90e2f4, dept Support, visitor ndc-staging-owner)'],
['H3','Pass','AG2 picked up and replied; visitor sees reply with operator name. Note: operator sees display name only — visitor email null, no workspace shown'],
['H4','Pass','no operator online → "Sorry — nobody from our team is available right now. Your request has been recorded…"; conversation status missed (covers Z6)'],
['H5','Pass','visitor ends chat ("You have ended this chat session"); chat-to-Desk-ticket exists in Omnichannel but is off on this tenant (integration_disabled)'],
['H6','Pass','end-of-chat feedback form: rate chat, resolved yes/no, satisfaction, comment, optional email (covers Z9 chat side)']];
for(const r of R)result(...r);return R.length;
