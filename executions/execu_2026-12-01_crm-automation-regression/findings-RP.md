# RP findings (Phase 1, 1 Dec 2026), NOT FILED. Desk check (Phase 3) is still to do.
**RP-F1 (High):** Review Process | A record is held "Pending for Review" and locked, but no review request is created, so the reviewer can't approve or reject it
- **Set up:** review process "QA REG RP Leads main", built on screen on Leads, QA REG Layout RP. Rule: Full Name starts with "QA REG RP". Channels Manual and Excel import. Fields Email and Phone. Reviewer Mahmoud Mohamed.
- **Steps:** Mahmoud Samy creates "QA REG RP 05 screen2" on screen. The reviewer then opens My Reviews and the lead.
- **Actual:**
  - The lead shows "Pending for Review" and "Frozen while under review", and edit and convert both return 422 REVIEW_LOCKED.
  - Review history, the queue and My Reviews are all empty; the newest item in My Reviews is from 15 Nov.
  - The process reports 0 pending records, and the record page has no Approve or Reject.
  - The same happens with API create and with import when automation is on.
- **Expected:** a review request is created and appears in My Reviews with Approve and Reject.
- **Note:** same pattern as NDC-3388 (approval). Probably the same cause in the shared workflow service.
- **Recheck (13:00–13:20 UTC, after the outage):** still fails.
  - New lead "QA REG RP F1 recheck" (e74d97ef) is LOCKED, with history cycles [], queue 0 and pending 0.
  - **Also on Deals:** process "QA REG RP Deals" (API-built, Manual ticked). Deal "QA REG RP 30 deal d" (347d9c3d) is LOCKED with no request.
- **Likely common cause:** across the whole tenant, the newest workflow execution with trigger RecordCreated is from **28 Nov 19:47 UTC**. That's the same minute as the newest approval request (NDC-3388).
  - Today a workflow rule on create (RP-25 rule e74e15a9) didn't run at all: no execution row on the Standard or the QA layout.
  - Blueprint transitions (RecordUpdated) still run today.
  - So everything that should run when a record is created (workflow, approval request, review request) seems to have stopped on 28 Nov 19:47 UTC.
- **10 PM retest (about 20:10 UTC): STILL FAILS.**
  - Screen lead e04ba5a9, API lead eb8c7f79 and Deals deal c55e24a2 are all locked. Each has no review request (cycles [], queue 0, pending 0).
  - The newest RecordCreated execution is still 28 Nov 19:47 UTC.
  - **New detail:** turning the process off doesn't unlock them. After isActive false, the leads are still REVIEW_LOCKED, so these records stay stuck for good (they can't be edited, converted or reviewed). This matters for cleanup.
- **Evidence:**
  - records 4fdf9f84, 55d34447, ec4a105e
  - evidence/RP/rp-05-record-reviewer.png, evidence/RP/rp-05-myreviews-A.png

- **2 Dec:**
  - The 07:27 UTC catch-up created requests for every 1 Dec lead, and they turned "escalated".
  - Live creation is still broken. New leads at 08:08 and 08:09 UTC got no request within 19 minutes, and the newest RecordCreated execution is still 1 Dec 21:23 UTC.

- **2 Dec rerun (processor live from about 09:40 UTC):** WORKS while the processor runs. A fresh lead got its request in 17 s, and approve, reject, resubmit, delegate and Deals all work. **The processor stalled again from 10:13 UTC:** leads created at 10:20 got no request. RP-F1 is the same issue as NDC-3388, with the processor stopping intermittently.

**RP-F3 / NDC-3400: FIXED on the 2 Dec rerun.** With live requests, "Release them unreviewed" unlocked all 8 records: they're "unreviewed", the submitter can edit them, and Convert is enabled. Yesterday's 13 released leads are editable now too. Evidence: evidence/plane/retest-NDC-3400-*.png.
**RP-F3 (NDC-3400 reworded, 2 Dec):** Review Process | "Release them unreviewed" marks the requests unreviewed, but the records stay "Pending for Review", frozen and locked
- **Steps:**
  1. The process "QA REG RP Leads main" holds 13 records.
  2. In Settings → Review Process, switch it off.
  3. In the dialog, choose "Release them unreviewed", then Deactivate.
- **Actual:**
  - The process is off with 0 pending, and all 13 requests show status "unreviewed" (marked_unreviewed).
  - The record page says "The review process was deactivated and this record was released — only a review admin can still decide it".
  - But each record still shows "Pending for Review" and "Frozen while under review". Edit and Convert return 422 REVIEW_LOCKED for both the admin and the record owner.
- **Expected:** the records are released and can be edited, as the dialog says: "Records are released without review and flagged as unreviewed. They stay actionable."
- **Evidence:**
  - evidence/plane/NDC-3400-switch-off-release-chosen.png
  - evidence/plane/NDC-3400-after-release-still-locked.png
  - record e04ba5a9 (and 12 more)
- **Not tested:** Reject all (RP-19), because no live requests exist.

**RP-F2 (Medium):** Review Process | Editing a lead so it matches the review criteria puts it under review and locks it (review should run only on create)
- **Steps:**
  1. Create "QA REG XQ 13 plain", which doesn't match and isn't held.
  2. Edit its Full Name to "QA REG RP 13 renamed".
- **Actual:** the lead becomes REVIEW_LOCKED. The same happened in two more cases: a lead created while the process was off and edited later, and an API lead that skipped review on create.
- **Expected:** no review on edit (user ruling 19 Oct; Zoho reviews on create only).
- **Evidence:** records b993e531, e2cd846d, 8b594c00. Re-run alone: same result.
- **2 Dec rerun (NDC-3399): STILL FAILS.** "QA REG XQ RR 13 plain" was renamed, and the review was submitted at the edit. Evidence: evidence/plane/retest-NDC-3399-timeline-rename.png.
- **10 PM retest: STILL FAILS.** "QA REG XQ 13 night plain" (5a5a52e0) could be edited before the rename and was REVIEW_LOCKED after it was renamed to "QA REG RP 13 night renamed".
- **Recheck (13:05 UTC):** still fails. "QA REG XQ F2 plain" (f4fa5c6e) could be edited before the rename and was LOCKED after it was renamed to "QA REG RP F2 renamed".
