# Android retest — 8 Dec 2026

Build: Tavi CRM 1.0.1 (code 9), installed FROM GOOGLE PLAY on emulator QA_Android_API34 (Android 14). 9.apk sideloaded will not run (Play licence check pairip → Play Store).
Emulator: hw.keyboard=yes in config.ini; start with `-dns-server 8.8.8.8` (built-in DNS relay fails on this Wi-Fi).
Account: NDC user given in chat 8 Dec (kept only in scratchpad android/creds.json). Signed in once at 10:22.
Scripts: scripts/a.sh (adb helpers, masks typed text), cred2.js (types login, never prints).

## Test data created on ndc-crm (delete at end)
- Call "QA Android call" (outbound, 05:00, 8 Dec 10:32)
- Service "QA Android Service" (Type Visa)
- Lead "QA Android Lead" (Branch Mansoura)

## Results
| Ticket | Result | Notes |
|---|---|---|
| 3149 | FAIL partial | Recent apps preview shows the customer record (no FLAG_SECURE, screenshots allowed); dev scheme exp+zivo-crm-mobile still registered. Fixed: PreviewActivity gone, RECORD_AUDIO + SYSTEM_ALERT_WINDOW gone. Location perms still there. Shots a3149-* |
| 3139 | PASS | Call card + header "QA Android call"; Service card + header "QA Android Service". Shots a3139-* |
| 3141 | PASS (note) | Branch has *; Branch/Full Name/Email errors clear as soon as fixed. Top banner "Fix N invalid field(s)" stays until next Save. Shots a3141-* |
| 3148 | PASS so far | Create Call: Duration key = Next (→|), moves to Subject. Still check Create Customer + last field Done. |
| 3145 | likely PASS | Text fields now have names (content-desc "Subject", "Call Duration, required"). Confirm with TalkBack. |
| 3139 | PASS | (see above) |
| 3146 | PASS | 25 MB PDF → "File is too large (max 16 MB)." at once; .exe → "This file type can't be uploaded (.exe)." Shots a3146-* |
| 3078 (Android) | PASS | Attachments: file name + size, tap opens in Chrome (downloads correct 397 B file). File field = link + size; Image field = thumbnail, tap opens Photo preview. Note: Chrome shows "connection not secure" icon on attachment link. Shots a3078-* |
| 3127 (Android) | PASS (with new bug) | Lead page has Notes (add works), Activities (New task/call/meeting), Attachments (Add file works). NEW: New task from lead pre-fills Related To with "3885a01f" (ID) not the lead name; saved task shows Related To "3885a01f", lead Activities stays 0. New call pre-fills correctly. Shots a3127-* |
| 3075 (Android) | FAIL partial | Call Related To picker lists names (QA Android Lead) and saved call shows the name; tapping the Related To chip does nothing (same as iOS). Task Related To shows ID. Shots a3075-* |
| 3093 (Android) | PASS (Create+Edit) | No Visit Summary section on Create or Edit Lead. |

Test data so far: call QA Android call (Related To QA Android Lead), service QA Android Service, lead QA Android Lead (note "QA Android note 1", attachment qa-android-test.pdf, File + Image values), task QA Android task. Device files: /sdcard/Download/qa-android-* (+ "(1)" copy) and 1000000025.png in Photos.
| 3142 | PASS | font_scale 1.3 and wm density 520 with Create Lead open: form + "CfgTest" kept, no restart. Cancel now asks "Discard changes?". Shots a3142-* |
| 3148 | PASS | Create Customer: Account name key = Next → Agency Name; last field Other Country = Done ✓. Shots a3148-* |
| 3145 | PASS | Every EditText has a name (Create Customers 5/5, Create Call, Create Lead). xml ui-3145-create-lead.xml |
| 3147 | PASS | App language ar: app strings Arabic + full RTL incl. top bar; field/module names stay English (server data). Reset to default. Shots a3147-* |
| 3094 (Android) | PASS | Lead Owner picker: name + email. Shot a3094 (contains staff emails, blur for Plane) |
| 3092 (Android) | PASS / n.a. | NDC layout has no First Name; title = Full Name as typed ("Ahmed Hegazy"). |
| 3074 (Android) | PASS | Leads opens with records; this account has no layout picker (one layout). |
| 3377 | PASS | Task page: Notes add works (2 test notes on QA Android task). Agency page: Notes section + Add note shown (no note added to agency). |
| 3079 (Android) | PASS | Edit + ⋮ are separate round buttons with a gap. |
| 3125 (Android) | FAIL (caveat) | Create Lead, Branch Bani Suef: no message/warning, Salutation empty, Mobile not set/required (iOS same layout order shows all). This account has no layout picker; cannot prove it is on Standard (rule only on Standard). Shots a3125-* |
| 3128 | FAIL | No notifications screen/bell (Reminders tab only, has badge + Mark all read). No POST_NOTIFICATIONS, no push messaging, no channels; overdue reminder gave no phone notification. Shot a3128-reminders |
| 3143 | PARTIAL | Slow net (gsm + gprs delay): run 1 edit saved in 9s; run 2 edit waited ~4 min then "The server is taking too long to answer. Your changes are kept — ... tap Save again" but the save HAD reached server (Company QA Co Web3); Create run saved in 8s, no duplicate. No "You're offline" page on the form. Leads list after restore showed "You're offline" until Retry. Shots a3143-* |
| 3144 | PASS | Airplane on + Save → at once "No connection. Your changes are kept here — tap Save again when you're back online."; airplane off, form kept 2 min, Save worked (QA Android task v2). Shots a3144-* |
Extra test data: lead QA Slow Create.

## Cleanup 8 Dec ~12:05
Deleted in app (⋮ > Delete record): task QA Android task v2, call QA Android call, service QA Android Service, leads QA Slow Create + QA Android Lead. They are in the CRM recycle bin (not purged; this account likely has no bin access).

| 3140 | PASS so far | Log out now asks "Log out? You will need to sign in again to use the app." (CANCEL / LOG OUT). 2/2 logouts: sign-in screen clean, no "revoked". 31-min background check started 12:14:39. Shots a3140-* |
| 3140 (31 min) | PASS (n/a for expiry text) | Signed in 12:14:39, app in background, reopened 12:46:17: still signed in on Modules, no "revoked" message. Session did not expire in 31 min, so the "expired" wording could not be seen. Shot a3140-after-31min |

## Cleanup done 8 Dec
- Emulator: removed /sdcard/Download/qa-android-* (5 files) and Pictures thumbnails; no 1000000025 file left.
- NDC prod recycle bin: purged the 5 test records (Leads QA Android Lead 3885a01f + QA Slow Create d3a1e039, Service c8088b91, Call ac3ff69f, Task v2 69d56c86) via scripts/prod-bin-cleanup.js; 0 left. Other 4 bin items untouched.
- Record 77a69d82 (user link) is not one of ours and was never in the bin.
