Title: Help Widget | Chat tab shows "This content is blocked" because the chat opens a staging address the widget does not allow
Summary: In the Tavi support Help widget, the Chat tab never opens. The server gives the widget the chat address https://staging-omnichannel.anyware.software/widget/index.html, but the widget only allows chat from https://omnichannel.taviportal.com, so the browser blocks it.
Steps to reproduce: 1. Sign in to staging-desk.taviportal.com. 2. Click the Get help (?) button at the top. 3. Click the Chat tab.
Expected result: The chat opens and the visitor can write to the support team.
Actual result: "Loading…", then "This content is blocked. Contact the site owner to fix the issue." Browser console: Framing 'https://staging-omnichannel.anyware.software/' violates the following Content Security Policy directive: "frame-src 'self' https://challenges.cloudflare.com https://omnichannel.taviportal.com". The request has been blocked.
Environment: Tavi support Help widget (crm.taviportal.com, tenant …0007) opened from staging-desk.taviportal.com, Edge 158 / Chromium, 8 Dec 2026.
Evidence: Jam https://jam.dev/c/697bfe11-f995-4c1c-bd8b-bd04f7c5ceec. Repro 8 Dec 12:13 UTC as the staging owner: chat-identity answered 200 with frame_url "https://staging-omnichannel.anyware.software/widget/index.html"; the widget page (crm.taviportal.com/embed/help/app/) allows frame-src only for omnichannel.taviportal.com. Pages under https://omnichannel.taviportal.com/widget/ can be framed (frame-ancestors *).
Priority: High · Module: Desk · Cycle: Sprint 19
