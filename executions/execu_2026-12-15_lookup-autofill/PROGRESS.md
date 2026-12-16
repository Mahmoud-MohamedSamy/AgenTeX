# Lookup auto-fill on Android — same test as iOS video (15 Dec 2026)

Bug under test (from user's iOS video WhatsApp Video 2026-12-15 at 12.56.42 PM.mp4,
frames in video-ios/): "Mobile App | Fill fields from the chosen record in Lookup doesn't fill
the fields on the iOS mobile app". iOS video: Create Task, Related To lookup (targets Agency,
pop-up shows Name + Agency Code), pick BATONYA TRAVEL AND TOURISM -> Agency Name, Agency Type,
Address stay empty.

## Android result: SAME BUG (FAIL)

Device: emulator QA_Android_API34, app software.anyware.zivo.crm Play build 1.0.1 (code 9),
production ndc-crm.anyware.software, account mahmoud.mahamed1717@gmail.com (Mahmoud Mohamed).

Path: the account does not see the Tasks module (ACTIVITIES section of module list is empty),
so the Create Task form was opened like on 8 Dec: Leads -> "Ahmed Hegazy, Excel Import" lead ->
Activities -> New task. Same Task Information section as the iOS video.

Steps and observations:
1. Create Task form opens. Related To is pre-filled with the raw lead ID "77a69d82" (known
   NDC-3610 behavior; on iOS the same pre-fill shows the record). Subject empty.
2. Tap Related To -> picker lists agencies (AHMED SHEBL TRAVEL AND TOURISM L.L.C,
   BATONYA TRAVEL AND TOURISM, ALOCATION TRAVEL, ...) - same list as iOS. Shot s22-picker.png.
3. Pick BATONYA TRAVEL AND TOURISM. Shot s23-after-pick.png:
   - Related To shows "AGN24875" (agency_code, the lookup display field) - iOS showed the name.
   - Agency Name: EMPTY (web mapping name -> agency_name should give "BATONYA TRAVEL AND TOURISM")
   - Agency Type: Select... (empty)
   - Address: EMPTY
4. Scrolled: Phone EMPTY, Country Select... (empty), Visit area Select... (empty),
   Agency Email EMPTY. None of the mapped fields filled.
   Web lookup_auto_fill mapping (prod Tasks.agency): name->agency_name, state->visit_area,
   contact_person_name->contact_person, phone_number->phone, agency_country->country,
   created_at->created_at, agency_code->agency_code.
5. Read-only prod check (scripts/prod-agency-readonly.js): BATONYA agency exists with
   name "BATONYA TRAVEL AND TOURISM", agency_code AGN24875, agency_country Jordan - so the
   source data for the mapping is present and the web would fill these values.

Cleanup: Cancel -> Discard changes; back at lead with Activities (0). Nothing created,
edited or deleted in production. Emulator left running (user asked for the test result).

Extra differences vs iOS: Android shows the picked lookup value as the agency code, iOS as the
name; Android pre-fills Related To from the lead as a raw ID (NDC-3610).
Evidence: shots/s21-taskform.png (before, ID pre-filled), s22-picker.png, s23-after-pick.png.
iOS frames: video-ios/f0880.png (picker), f0920.png (empty fields after pick).
