# Plane drafts, Android retest 8 Dec 2026 (NOT posted)

Common environment line used in every comment:
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.

Proposed moves: Android tickets pass → Done, fail/partial → Bug. iOS-origin tickets → comment only (their status reflects iOS).

---
## NDC-3139 · PASS → Done · image android-3139-titles.png
Retest on Android: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Calls: created a call with Duration 05:00 and Subject "QA Android call". The list card and the record header both show "QA Android call", not the duration.
Services: created "QA Android Service" with Type Visa. The list card and the record header both show "QA Android Service"; Type shows as a field on the card.
Evidence: android-3139-titles.png

---
## NDC-3140 · PASS → Done · image android-3140-logout.png
Retest on Android: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Log out: Settings › Log out now asks "Log out? You will need to sign in again to use the app." with Cancel and Log out.
After logout: 2 of 2 logouts showed a clean sign-in screen, no "Your session was revoked" message.
Background: signed in, app in the background from 12:14 to 12:46 (32 min), then opened: still signed in on Modules, no "revoked" message.
Not checked: the wording when a session really expires, because the session did not expire within 32 minutes.
Evidence: android-3140-logout.png

---
## NDC-3141 · PASS (small note) → Done · image android-3141-validation.png
Retest on Android: PASS, with one small note.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Branch on Create Lead now has the * required marker.
Branch: Save on an empty form shows "This field is required"; picking Mansoura removes it at once.
Full Name: the required message goes away as soon as typing starts.
Email: an invalid email + Save shows "Enter a valid email address (e.g. name@example.com)"; clearing the Email removes it at once.
Note: the red banner at the top ("Fix 1 invalid field(s) before saving.") stays after all fields are fixed, until Save is tapped again. Minor; can be a follow-up if wanted.
Evidence: android-3141-validation.png

---
## NDC-3142 · PASS → Done · image android-3142-font-display.png
Retest on Android: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Create Lead open with Last Name "CfgTest". Changed font size to 1.3x, then display size (440 to 520 dpi), then set both back.
Each time the form stayed open with "CfgTest" kept; the app did not restart to Modules.
Also: Cancel on a changed form now asks "Discard changes?".
Evidence: android-3142-font-display.png

---
## NDC-3143 · PARTIAL → Bug · image android-3143-slow-network.png
Retest on Android: PARTIAL, one case still fails.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026. Emulator network GSM speed + GPRS delay.
Fixed: the full-screen "You're offline" page no longer replaces the Edit form, and the typed values are kept.
Edit 1 (Company "QA Co Web2"): saved in 9 s, record shown. OK.
Create ("QA Slow Create"): saved in 8 s, one record, no duplicate. OK.
Edit 2 (Company "QA Co Web3"): after about 4 minutes the form showed "The server is taking too long to answer. Your changes are kept — check your connection, then tap Save again." But the save had reached the server: the Leads list shows the lead with Company "QA Co Web3". The user is still told a save that worked did not.
Also: the Leads list opened right after the network came back showed "You're offline" until Retry was tapped.
Expected: when the save reaches the server, the app shows the saved record; a "try again" message only when the save really failed.
Evidence: android-3143-slow-network.png

---
## NDC-3144 · PASS → Done · image android-3144-offline-edit.png
Retest on Android: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Edit Task, Subject changed to "QA Android task v2", airplane mode on, Save: at once "No connection. Your changes are kept here — tap Save again when you're back online." (no 30-second timeout).
Airplane mode off and stayed on the form for 2 minutes: the form and the change stayed; the "You're offline" page did not replace it.
Save again: task saved as "QA Android task v2".
Evidence: android-3144-offline-edit.png

---
## NDC-3145 · PASS → Done · no image
Retest on Android: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Every form text field now has an accessible name that matches its label, which TalkBack reads, for example "Subject", "Call Duration, required", "Account name", "Other Country".
Checked on Create Lead, Create Call and Create Customers: no text field without a name (Create Customers 5 of 5 on screen).

---
## NDC-3146 · PASS → Done · image android-3146-file-limits.png
Retest on Android: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Edit Lead › Documents › File, 25 MB PDF: "File is too large (max 16 MB)." shows at once; no endless "Uploading…".
.exe file: "This file type can't be uploaded (.exe)." instead of the generic validation message.
Evidence: android-3146-file-limits.png

---
## NDC-3147 · PASS → Done · image android-3147-arabic.png
Retest on Android: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
App language set to Arabic: the app's own text is translated (Modules title, search, tabs, Save/Cancel) and the whole layout is right to left, now including the top bar.
Field and module names stay English because they come from the CRM setup.
Evidence: android-3147-arabic.png

---
## NDC-3148 · PASS → Done · image android-3148-keyboard-next.png
Retest on Android: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Create Customer, Account name: the keyboard action key is Next and moves to Agency Name. Create Call, Call Duration: Next moves to Subject.
Last field (Other Country): the key is Done.
Evidence: android-3148-keyboard-next.png

---
## NDC-3149 · FAIL (partly fixed) → Bug · image android-3149-recents.png
Retest on Android: FAIL, partly fixed.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Still failing: with a customer record open, the Recent apps preview shows the record with its email and owner. The app window is not marked secure, so screenshots are also allowed.
Still failing: the app still registers the development link scheme "exp+zivo-crm-mobile" next to "zivocrm".
Fixed: the debug screen (androidx.compose.ui.tooling.PreviewActivity) is gone; record audio and draw over other apps permissions are gone.
Still listed: location permissions (fine and coarse). Please confirm the app uses them.
Evidence: android-3149-recents.png

---
## NDC-3074 · comment only (Android PASS) · image android-3074-leads.png
Android retest: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Modules › Leads opens with its records listed. The account used has one layout, so the app shows no layout picker.
Evidence: android-3074-leads.png

---
## NDC-3075 · comment only (Android PARTIAL) · image android-3075-related-to.png
Android retest: PARTIAL, same as iOS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Fixed: Edit Call › Related To (Lead) picker lists records by name; after saving, the call shows Related To "QA Android Lead".
Still failing: tapping the Related To value ("QA Android Lead") does nothing; the lead does not open.
Also seen: a task created with New task from the lead shows Related To "3885a01f" (an ID). Filed as NDC-3610.
Evidence: android-3075-related-to.png

---
## NDC-3078 · comment only (Android PASS) · image android-3078-attachments.png
Android retest: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Attachments: an uploaded PDF shows with icon, name and size; tapping it opens the file in Chrome (correct 397 B file).
File field: link with icon and size. Image field: thumbnail; tapping it opens a full-screen preview.
Side note for the devs: Chrome marks the attachment link as "Your connection to this site is not secure". Please check the link uses https.
Evidence: android-3078-attachments.png

---
## NDC-3079 · comment only (Android PASS) · image android-3079-buttons.png
Android retest: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
On the record header, Edit and ⋮ are two separate round buttons with a gap; no overlap on Android. (iOS overlap from 7 Dec still open.)
Evidence: android-3079-buttons.png

---
## NDC-3092 · comment only (Android PASS) · image android-3092-name.png
Android retest: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
The NDC lead layout on Android has no First Name field; the list card and header show the Full Name as entered ("Ahmed Hegazy").
Evidence: android-3092-name.png

---
## NDC-3093 · comment only (Android PASS) · no image
Android retest: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Create Lead and Edit Lead have no Visit Summary section.

---
## NDC-3094 · comment only (Android PASS) · image android-3094-owner-picker.png
Android retest: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Edit Lead › Lead Owner picker shows each user's name with the email under it (emails blurred in the image).
Evidence: android-3094-owner-picker.png

---
## NDC-3125 · comment only (Android FAIL, layout to confirm) · image android-3125-layout-rules.png
Android retest: FAIL.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Create Lead, Branch = Bani Suef: no info message, no warning, Salutation stays empty, Mobile is not filled and not required.
On iOS on 7 Dec the same steps (same field order) showed the message, set Salutation "mr" and filled Mobile.
To confirm: the Android account has one layout and no layout picker, so it is not proven it uses Standard (the rule is set only on Standard). If its layout is not Standard, this result is expected.
Evidence: android-3125-layout-rules.png (left iOS, right Android)

---
## NDC-3127 · comment only (Android PASS) · image android-3127-record-sections.png
Android retest: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Lead record has Notes (note added and listed with author and time), Activities with New task / New call / New meeting, and Attachments with Add file (PDF uploaded).
A call linked to the lead shows under Activities (1).
Related problem, filed as NDC-3610: New task from the lead fills Related To with an ID and the task is not linked to the lead.
Evidence: android-3127-record-sections.png

---
## NDC-3128 · comment only (Android FAIL) · image android-3128-notifications.png
Android retest: FAIL, no change.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
No notifications screen or bell; tabs are Home, Reminders and Settings. Reminders shows a badge and a list, but those are activity reminders, not notifications.
Phone notifications: the app does not ask for the notification permission (POST_NOTIFICATIONS is not in the app), has no push messaging and no notification channels. An overdue call reminder gave no phone notification.
Evidence: android-3128-notifications.png

---
## NDC-3377 · comment only (Android PASS) · image android-3377-notes.png
Android retest: PASS.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Task record: Notes section; a note was added and listed with author and time.
Agency record: Notes section with Add note (no note added to real agency data).
Evidence: android-3377-notes.png

---
## NEW BUG (draft) · image android-new-task-related-to-id.png
Title: Records | Android app: New task from a record fills Related To with an ID and the task is not linked
Module Mobile APP, priority Medium (suggested).
Summary: Creating a task with New task from a lead's Activities fills Related To with a short ID ("3885a01f") instead of the lead name. The saved task shows the same ID and is not listed under the lead's Activities. New call from the same lead works.
Steps to reproduce: Open a lead (for example "QA Android Lead"). In Activities tap New task. Look at Related To. Fill Subject and the required fields and Save. Open the task, then open the lead again.
Expected result: Related To shows the lead name, the task is linked to the lead and appears under the lead's Activities, like New call does.
Actual result: Related To shows "3885a01f". The saved task shows Related To "3885a01f" and tapping it does nothing. The lead still shows Activities (0). New call from the same lead pre-fills "Lead / QA Android Lead" and the call is listed under Activities.
Environment: Tavi CRM Android 1.0.1 (build 9) installed from Google Play, Android 14 emulator, NDC (ndc-crm.anyware.software), 8 Dec 2026.
Evidence: android-new-task-related-to-id.png
