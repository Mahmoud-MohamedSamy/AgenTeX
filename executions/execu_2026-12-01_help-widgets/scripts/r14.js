const R=[['R3-1 tickets direct rule','Pass','Wonder Travel ticket #90 "QA HW DIRECT 1" from the live Help menu → direct rule → Mahmoud'],
['R3-1 tickets round robin','Pass','#91–#94 "QA HW RRS 1–4" → round-robin rule → Owner, Mahmoud, Owner, Mahmoud (agents online, Support skips offline agents)'],
['R3-2 chats default routing','Pass','with both operators\' consoles open, Wonder Travel chats were assigned automatically (audit: assigned router_roundrobin); both went to Mahmoud (2 samples, rotation not judged). Note: widget header once showed "test-owner afify" while the chat was assigned to Mahmoud'],
['R3-2 chats routing rule','Pass','salesIQ chat-routing rule (question starts "QA HW ROUTE" → specific operator test-owner): new chat fce22967 assigned to Owner (audit: assigned chat_routing:<rule id>)'],
['R3-3 reply email','Pass','agent reply on #91 sent to the submitter email (reply status "sent", direction outbound); inbox not checked'],
['R3-3 reply in-app notification','Fail','after the reply: Wonder Travel app bell unread count unchanged (61), no new notification; widget ticket list has no unread flag for the reply'],
['R3-4 chat reply while closed','Fail','widget closed (help button only) → operator reply at 11:32:14 → 60 s: no toast, no "1" on the help icon, no sound (no audio play in host, widget or chat frames), no browser notification. Loader code has no unread/badge/toast/sound; unread count only on the widget Chat tab']];
for(const r of R)result(...r);return R.length;
