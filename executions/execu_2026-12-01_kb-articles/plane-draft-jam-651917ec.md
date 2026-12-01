Title: Help Widgets | Row actions menu is clipped inside the table and hides the row
Module: Desk · Priority: Low · State: Backlog (not filed — draft only)
Summary: On Settings › Self Service › Help widgets, clicking the ⋯ actions button on a widget row opens the menu inside the table box instead of on top of the page. The table box gets its own scrollbar, the row text scrolls out of view, and the menu (Edit / Disable / Delete) is squeezed into the small box.
Steps: 1. Sign in to Desk as the owner on NDC-Staging. 2. Open Settings › Self Service › Help widgets (Active tab, one widget "Test Help Widget"). 3. Click ⋯ at the end of the row.
Expected: The menu opens above the page, next to the ⋯ button, fully visible. The row stays visible and the table does not get a scrollbar.
Actual: A vertical scrollbar appears on the table box. The row's name, department, sign-in and last-change text scroll out of view, leaving an empty row. The menu shows inside the box with Delete at the bottom edge. When the menu closes, the row comes back.
Note: It is most visible with only one widget in the list, because the table box is only one row high.
Environment: NDC-Staging Desk (staging-desk.taviportal.com/settings/self-service/help-widgets), Edge 158 on Windows 10, 1413×962. No console errors. The only request during the recording returned 200.
Evidence: Jam https://jam.dev/c/651917ec-e8a4-470a-8869-b704998436a8 (0:00 normal row, 0:02 scrollbar appears, 0:04 menu clipped and row hidden, 0:06 back to normal).
