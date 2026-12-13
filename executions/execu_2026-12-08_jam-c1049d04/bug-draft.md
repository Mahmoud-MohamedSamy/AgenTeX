# Bug draft A — Jam c1049d04 (8 Dec 2026) — NOT FILED

**Title:** Help Widget | After removing an attached file, the next file fails with "Upload failed" because the removed file still counts toward the 5-file limit

**Summary:** In the Help widget ticket form, a visitor attaches 5 files, removes one with ×, then attaches another file. The list shows 4 files, but the new file fails with "Upload failed". The × only removes the file from the screen. The server is never told, so it still counts 5 uploads and rejects the sixth. The "Add a screenshot" click in the recording is not the cause: it sends nothing and adds nothing to the list.

**Steps to reproduce:** 1. Open the Help widget, sign in, and open Submit a ticket. 2. Attach 5 files one by one with "Attach files (up to 5, 20 MB each)" and wait until all 5 are uploaded. "Add a screenshot" and "Include page errors" turn grey. 3. Click × next to one of the files. The list now shows 4 files and the buttons are active again. 4. Attach one more file.

**Expected result:** The file uploads, because only 4 files are attached. The ticket can be submitted with all 5 files.

**Actual result:** The new file shows "Upload failed". The upload request answers 422 WEB_FORM_INVALID "You can attach at most 5 files, screenshots included." (ATTACHMENT_LIMIT). Submitting then answered 503 and the form stayed on "Checking your files. This takes a moment." / "Submitting…".

**Environment:** desk.taviportal.com (live) Help widget on the Settings page, tenant …0007, Edge 158 on Windows, 8 Dec 2026 11:06 UTC. Jam: https://jam.dev/c/c1049d04-b020-4089-8f88-fc1a5ff70ced

**Evidence:** Jam network log: 5 uploads answered 200 (0:17–0:24); anywarelogo.webp removed at about 0:30 with no request sent; "Add a screenshot" clicked at 0:36 with no request sent; the next upload at 0:41 answered 422; submit at 0:47 answered 503. Reproduced 8 Dec 12:12 UTC in the same in-app widget (staging-desk → Get help, signed in as the staging owner), without touching "Add a screenshot": 5 uploads answered 200; × on one file sent no request (waited 12 s); the list showed 4 files; the next upload answered 422 "You can attach at most 5 files, screenshots included." Ticket not submitted. Also on NDC-Staging: removing an uploaded file sends no request (checked 3 times).

**Also seen:** a file that failed to upload stays in the list and still counts toward the 5, so "Add a screenshot" stays grey until the visitor removes the failed rows.

**Proposed fields:** Bug · Medium · module Desk · Sprint 19 (assignee to be chosen).
