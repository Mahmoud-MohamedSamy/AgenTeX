# Test Spec — Survey Builder & Themes (`staging-survey.taviportal.com`)

- **App**: Survey (`https://staging-survey.taviportal.com/`)
- **Reference**: Zoho Survey (`https://survey.zoho.com/`)
- **Existing Test Plan**: [zoho-survey-test-plan-v3.html](file:///D:/Software%20Testing/Automation/Agentex%20Installation/Agentex%20Installation/docs/zoho-survey/zoho-survey-test-plan-v3.html)
- **Gap List**: [survey-builder-gap-list.md](file:///D:/Software%20Testing/Automation/Agentex%20Installation/Agentex%20Installation/docs/zoho-survey/survey-builder-gap-list.md)

---

## 0. How to Run
- **Serial vs. Parallel**: Run **Theme (Brand Themes)** and **Settings** tests serially (tenant/survey-wide state). Question-type tests can run in parallel per isolated draft survey.
- **Test Data Prefix**: Prefix all created surveys/themes with `QA ` and delete/restore after run.

## 1. Preconditions
- **Owner Account**: `anyware-staging-owner@anyware.software` (select `Anyware` organization).
- **Auth Note**: Staging IAM intermittently returns `Sign in failed.` — retry with backoff (up to 5 attempts) and use `--disable-http2` in Chromium.
- **Environment Blockers**:
  - `Hub` and `Publish` tabs are disabled pending integration/collector tasks.
  - Preview `Test values` panel is disabled pending decision D14.

## 2. Surface & Contract
- **Editor (`/editor/{id}/build`)**: 34 question types across 6 groups (`choice`, `text`, `rating`, `matrix`, `contact`, `other`), multi-page canvas, Logic rules, Preview.
- **Theme (`/editor/{id}/theme`)**: Brand themes (versioned, scoped apply to Drafts/Published/All), 6 Ready-made presets, Colours, Text size, Button style, Live preview (Desktop/Mobile, Language).
- **Settings (`/editor/{id}/settings`)**: 21 sections (9 active/partial, 12 marked `"Not available yet"`).

---

## 3. Test Groups

### Group A — Question Types: Editor, Validation, Display Logic, Answer Display Logic, Advanced Options
- **A1**: Add each of the 34 question types from the palette (click `+` and drag-and-drop); verify Editor renders title, hint, options/rows/columns, and `PUT /content` returns 200 with `errors: 0`.
- **A2**: Validation per type — Required toggle + custom required message; length/min-max/date/sum/selected-count rules block `Next` in Preview with inline error.
- **A3**: Display Logic per type — `selected` operator shows/hides target question dynamically; hidden required questions are NOT flagged on submit. (Note: `equals` on choice types flags `Broken rule` in canvas.)
- **A4**: Answer Display Logic (choice/dropdown/ranking types) — hide/show options and carry-forward based on earlier question answers.
- **A5**: Advanced Options per type — verify available options (e.g., `Other` option, placeholder, scale labels) and document missing Zoho advanced options.

### Group B — Copy Survey
- **B1**: Duplicate an existing survey from the surveys list (`Duplicate` action); verify title, pages, questions, logic, and theme are copied into a new Draft survey.

### Group C — Settings (Active & Partial Sections)
- **C1**: Preferences flags (`progress_bar`, `question_numbers`, `back_button`, `captcha`, `anonymous`) persist across reload and reflect in Preview.
- **C2**: Languages & Translate tab — add Arabic/English, translate question/option/button, verify fallback to original text.
- **C3**: Special pages (`introduction`, `endPage`, `overQuota`, `disqualification`, `closedPage`) — edit and save text.
- **C4**: Unavailable sections (12 sections) — verify `"Not available yet"` banner/message is shown cleanly with no broken controls.

### Group D — Themes (within Survey Builder)
- **D1**: Apply each of the 6 Ready-made presets (`Default`, `Night Cabin`, `Desert Sand`, `Classic`, `Mint`, `Rose`) and verify Live Preview (Desktop & Mobile).
- **D2**: Customise Colours (`Main colour`, `Background`, `Questions`, `Buttons`), Text size (`Small`, `Medium`, `Large`), Button style (`Rounded`, `Square`); verify unsaved-changes leave guard.
- **D3**: Brand Themes — Create, Edit (creates new version), Apply to `Drafts only` / `Published only` / `All`, Delete (blocked if in use).
- **D4**: Unavailable theme controls (`Logo replace`, `Header image`, `Footer text`, `Hide "Powered by"`, `Fonts`) — verify `"Not available yet"` messaging.

### Group E — Security & Access
- **E1**: Non-owner / unauthorized user cannot manage Brand Themes (`manageNoAccess` / 403).
- **E2**: XSS payloads in question title, option text, and theme name are escaped in Editor and Preview.

### Group F — E2E Journeys
- **F1**: Create Draft Survey → Add Choice + Text + Rating + Matrix questions → Configure Validation + Display Logic + Answer Display Logic → Apply Ready-made Theme → Preview & Submit → Duplicate Survey.

---

## 4. Group Z — Gap Scenarios (Missing vs. Zoho Survey)

| ID | Gap | Test Scenario & Expected Result (from Zoho Survey) |
|---|---|---|
| **Z1** | Matrix Textbox question type | Add Matrix Textbox from palette; configure rows/columns; verify respondent can enter text per cell. |
| **Z2** | Multiple Textboxes question type | Add Multiple Textboxes from palette; configure labels & per-box validation; verify respondent submission. |
| **Z3** | Copy Questions from Template (Template Gallery) | Open Question Bank → Template Gallery inside Builder; select a template and import specific questions into current survey. |
| **Z4** | Copy Questions from Existing Survey | Open Question Bank → Existing Surveys inside Builder; pick a survey and copy selected questions into current survey. |
| **Z5** | Bulk Question Builder | Open Bulk Question Builder; paste/import multiple questions at once and verify they render on the page. |
| **Z6** | Trashed Questions | Delete a question; open Trashed Items → Trash in Builder; restore the deleted question and verify it returns to the page. |
| **Z7** | Unavailable Settings (12 sections) | Configure Variables, Header, Footer, Terms, Timer, Save & Continue Later, Document Merge, Edit/IP Restrictions, Social Preview, Tracking, Notifications. |
| **Z8** | Unavailable Theme Controls | Replace Logo, upload Header Image, set Footer Text, toggle Hide "Powered by", and select custom English/Arabic Fonts. |
