# Tasks layout copy: NDC prod → NDC-Staging (10 Dec 2026)

Source: ndc-crm.anyware.software Tasks (aba3d8b1), read-only (GET), saved in prod/.
Target: NDC-Staging Tasks a9d87b62, layout Standard 40c084f2 (default). User chose: replace Standard, full set, no field permissions.
Backup of staging before the change: staging-backup-before/ (layout-standard-live.json = Standard layout as it was).

Done (ledger.md has every write):
- 100 missing fields created (survey questions, check_in_location, visit_photo, map, survey, agency_type); all 141 prod fields now exist, same types/labels/options (only lookup target module ids differ, expected).
- active_statues and visit_area pick lists set to prod values (staging extras removed).
- Standard layout views replaced with prod's: DETAIL 8 sections/130 fields, CREATE 31, QUICK_CREATE 16; section ids kept so show_sections works. Help-center keys must be dropped from the PUT body (LAYOUT_SETTING_UNSUPPORTED on CRM).
- 3 layout rules, 3 validation rules, 2 dependency maps (country→visit_area, country→survey) created; read back identical to prod.
Not copied: 58 field permissions (profile ids differ). Staging-only fields url, number_of_closed_time, days_between left as is; other 2 layouts untouched.

## Test of NDC's 9 Tasks points on staging (10 Dec, mobile parts skipped per user)
1 web+server OK: Survey filtered by Country (dep map) and Task category (layout rule); server blocks wrong picks (DEPENDENCY_VALUE_NOT_ALLOWED / rule message). Mobile-only issue.
2 CONFIRMED: Subject box takes free text, no list-only option; type change → FIELD_DATATYPE_LOCKED (single_line → multi_line only). Validation rule workaround blocks free text (web + server).
3 NOT REPRODUCED on web: create, full edit and section edit all show the real rule messages (client checks first). Server top-level message is always "Validation failed." with real reasons in error.details; any client showing only error.message shows the bare text (likely mobile). Need NDC's path.
4 CONFIRMED: completed task without location: any edit (description, priority) → 422 "Check-in Location is required" (server, from layout rule require_fields). Validation rule "Survey must be chosen" only fires on status change on the server, but the web checks it on every edit too.
5 CONFIRMED: record page "17 of 36 filled · Show 19 empty fields"; no setting.
6 CONFIRMED: chart click does nothing; only widget menu "Open underlying report".
7 CONFIRMED: permissions = Access/Manage Records (create+edit+delete in one), Mass Delete Records separate; no Import/Export/recycle-bin permission. Manager (rank 500, non-admin) sees all bin items (without app_key: 100) and purged a bin item (own QA task).
8 server/web OK: new Not Started task without location saves. Mobile-only.
9 server/web OK: Agency hidden for Manager → layout drops it, server refuses "Field 'agency' is hidden for your profile…". Clue: Manager's GET /fields still lists agency with no permission flag.
Cleanup: 6 QA tasks + QA lead deleted and purged, temp field permission removed, rules all active. Staging keeps the copied Tasks setup.
