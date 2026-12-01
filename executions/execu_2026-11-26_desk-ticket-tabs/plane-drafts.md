# Plane drafts — Desk ticket tabs retest (26 Nov 2026) — FILED 29 Nov: F1 NDC-3378, F2 NDC-3379, F3 NDC-3380, F4 NDC-3381

Project NDC · Module Desk · Environment NDC-Staging (staging-desk.taviportal.com), build of 26 Nov 2026.
Owner = ndc-staging-owner (Desk admin). All test tickets are in the Sales department (no blueprint).

---

## Draft F1 — Medium

**Title:** Parent-Child | Parent ticket closes with open children when Status is changed through a field update

**Set up**
1. Sign in to TAVI Desk as an admin and open **Settings → Tickets → Ticket Archiving** (or go to `/settings/tickets/archiving`). Scroll to the **Parent and child tickets** section.
2. Under **When a parent ticket is closed**, choose **Do not close it while a child ticket is open**.
3. Click **Save**. The message "Parent and child ticket settings saved." appears.

**Steps**
1. Create a parent ticket and link two child tickets. Leave both children Open.
2. On the parent ticket page, click **Close ticket**.
   → Correct: refused with "This ticket still has 2 open child tickets. Close them first, or close them together with this ticket."
3. Now change the parent's **Status** to Closed through a record update (PATCH `/modules/{tickets}/records/{id}`, field `status` = Closed). This is the same path used by field updates, mass update and the public API.

**Actual:** The update returns 200. The parent is **Closed** and both children stay **Open**.

**Expected:** The rule applies to every way a ticket can be closed. The status change is refused with the same message as step 3, the same as Zoho Desk.

**Evidence:** API run p2b-close: `close` → 422 "still has 2 open child tickets"; PATCH status Closed → 200, parent Closed, children Open, Open.

**Zoho comparison:** Could not be tested in live Zoho. Parent-Child is an early-access feature that Zoho turns on per org on request, and the techegysolutions org (Enterprise) has no Parent-Child tab. Zoho help ("Understanding parent-child ticketing system") says agents are "restricted from closing the parent ticket if a child ticket is open" and does not list any exception for field updates or the API. The expected result follows the rule as TAVI's own setting describes it.

---

## Draft F2 — Low

**Title:** Parent-Child | Reopening a child through the Status field does not reopen the closed parent

**Set up**
1. Sign in to TAVI Desk as an admin and open **Settings → Tickets → Ticket Archiving** (or go to `/settings/tickets/archiving`). Scroll to the **Parent and child tickets** section.
2. Under **When a parent ticket is closed**, choose **Do not close it while a child ticket is open**. The hint says: "Reopening a child ticket also reopens its parent."
3. Tick **Close the parent when its last child ticket is closed**.
4. Click **Save**.

**Steps**
1. Create a parent ticket and link two child tickets.
2. Close both children. → The parent closes on its own (correct).
3. Change one child's **Status** back to **Open** through the Status field (record update).

**Actual:** The child is Open. 25 seconds later the parent is still **Closed**. The parent is now Closed with an open child, which the chosen option should never allow.

**Expected:** The parent reopens, the same as when the child is reopened with the **Reopen** action. Zoho Desk and the setting's own hint say that reopening a child reopens its parent.

**Control:** On the same tickets, reopening the other child with the **Reopen** action reopened the parent (correct). Only the Status field path is affected.

**Evidence:** Retest 29 Nov 2026 (out/f2-retest.js): status PATCH → 200, child Open, parent still Closed after 25 s; `/reopen` → 200, parent Open. Settings restored afterwards to "Leave its child tickets open" with auto-close off.

**Zoho comparison:** Could not be tested in live Zoho (Parent-Child is not enabled on the org; it is early-access). Zoho help: "If the Allow agents to close the parent Request only when all its child Requests are closed, is enabled and a child ticket is reopened, the parent ticket will open automatically." TAVI's hint says the same.

---

## Draft F3 — Low

**Title:** Time Entry | Time entry is saved for an agent that does not exist

**Steps**
1. Open any ticket you can edit.
2. Add a time entry through the API (POST `/desk/tickets/{id}/time-entries`) with `agent_user_id` = `00000000-0000-0000-0000-000000000001` (no such user), 0h15, Billable.

**Actual:** 201 Created. The entry is saved and listed on the ticket against an unknown agent.

**Expected:** The request is refused with 422, as Zoho does, because the agent doesn't exist or isn't a Desk agent. The screen only offers real agents, so only the API is affected.

**Zoho live (29 Nov 2026, techegysolutions):** POST `tickets/{id}/timeEntry` with an `ownerId` that does not exist → **422 INVALID_DATA**, `fieldName: ownerId`, "The data is invalid due to validation restrictions". The same call with a real agent → 200.

---

## Draft F4 — Low

**Title:** Time Entry | "Your timer is still running" dialog shows less time than the running timer

**Steps**
1. Open a ticket and start the timer.
2. After about 1½ minutes, click **Close ticket** and confirm.

**Actual:** The dialog says "You have logged this much time on this ticket: **0:01:25**". The timer in the ticket header at the same moment shows **0:01:39**.

**Expected:** The dialog shows the same time as the running timer.

**Image:** `evidence/ui/T12-timer-dialog.png` (dialog and header in one shot).

**Zoho live (29 Nov 2026, techegysolutions):** Zoho has **no** "timer still running" dialog. With the timer running, Close Ticket closes the ticket at once, and the timer keeps running in the header (header 00:06:15, timer API 00:06:16, which agree). The dialog is a TAVI extra and isn't a bug in itself, but it should show the same time as the timer.

---

Not drafted: matches Zoho Desk (agent edits others' time entries, cross-department children, 200-child limit); R-08 #7702 status (not reproduced); T-15 24-hour cap (not waited).
