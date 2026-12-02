# Plane draft — NOT filed

**Title:** Help Widget | Add Screenshot button while submitting a ticket within the help widget does nothing when clicked

**Description (compact, labeled paragraphs):**

<p><strong>Summary:</strong> In the in-app Help widget, the Add screenshot button on the ticket form does nothing when clicked. No screen picker opens, no screenshot is added, and no message is shown.</p>
<p><strong>Steps to reproduce:</strong> 1. Sign in to staging CRM (or any staging app) as a user of a workspace that can use help. 2. Open Get help from the top bar. 3. Go to Tickets and open Submit a ticket. 4. Click Add screenshot.</p>
<p><strong>Expected result:</strong> The browser asks which screen or tab to share, and the screenshot is added to the ticket before it is sent.</p>
<p><strong>Actual result:</strong> Nothing happens. No picker, no screenshot, no error message. The browser blocks screen capture inside the widget ("display-capture is disallowed by permissions policy"), and the widget hides that error.</p>
<p><strong>Notes for the team:</strong> The widget window is opened with the signed-out settings, where screenshots are off, so it is not allowed to capture the screen. After sign-in the widget shows the button anyway. The same signed-out settings also make AnywareHelp.routeTo('tickets') and routeTo('ticket.form') refuse after sign-in. Screenshots are on for the "Tavi support (staging apps)" widget and for the workspace.</p>
<p><strong>Environment:</strong> staging-crm.taviportal.com (also staging-desk), widget "Tavi support (staging apps)" on desk.anyware.software, Edge 158 on Windows 10, 2 December 2026.</p>
<p><strong>Jam:</strong> https://jam.dev/c/6047a9da-7f22-47cd-be3d-4adc3556fe6e</p>

**Suggested fields (to confirm when filing):** Priority High · Module Desk · Sprint 18 · State Backlog · Assignee: to ask
