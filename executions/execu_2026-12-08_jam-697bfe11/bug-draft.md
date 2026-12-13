# Bug draft B — Jam 697bfe11 (8 Dec 2026) — NOT FILED

**Title:** Help Widget | Chat tab shows "This content is blocked" because the chat frame points to staging-omnichannel.anyware.software, which the widget does not allow

**Summary:** In the in-app Get help widget (Tavi support, crm.taviportal.com), opening the Chat tab shows the browser message "This content is blocked. Contact the site owner to fix the issue." instead of the chat. The server sends the widget a chat address on a staging host, staging-omnichannel.anyware.software. The widget page only allows chat frames from omnichannel.taviportal.com, so the browser blocks it.

**Steps to reproduce:** 1. Sign in to staging-desk.taviportal.com. 2. Click the Get help (?) button at the top. 3. Click the Chat tab at the bottom of the widget.

**Expected result:** The chat opens and the visitor can write to the support team.

**Actual result:** "Loading…", then "This content is blocked. Contact the site owner to fix the issue." The browser console shows: Framing 'https://staging-omnichannel.anyware.software/' violates the following Content Security Policy directive: "frame-src 'self' https://challenges.cloudflare.com https://omnichannel.taviportal.com". The request has been blocked.

**Environment:** Tavi support help widget on crm.taviportal.com (tenant …0007), opened from staging-desk.taviportal.com, Edge 158 / Chromium, 8 Dec 2026. Jam: https://jam.dev/c/697bfe11-f995-4c1c-bd8b-bd04f7c5ceec

**Evidence:** Reproduced 8 Dec 12:13 UTC as the staging owner. POST /help-center/public/widgets/…/chat-identity answered 200 with frame_url "https://staging-omnichannel.anyware.software/widget/index.html". The widget page crm.taviportal.com/embed/help/app/ sends frame-src 'self' https://challenges.cloudflare.com https://omnichannel.taviportal.com. Pages under https://omnichannel.taviportal.com/widget/ allow framing (frame-ancestors *), so the chat would load if frame_url pointed there.

**Proposed fields:** Bug · High (chat is unusable in the support widget) · module Desk · Sprint 19 (assignee to be chosen).
