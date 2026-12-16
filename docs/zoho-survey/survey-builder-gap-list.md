# Survey Builder & Themes — Missing List (Staging vs. Zoho Survey)

- **Target**: `https://staging-survey.taviportal.com/` (App: Survey)
- **Reference**: Zoho Survey (`https://survey.zoho.com/` + Zoho Survey KB)
- **Status**: Drafted for review (not posted to Plane)

---

## 1. Question Types — Per-Type Matrix (Editor, Validation, Display Logic, Answer Display Logic, Advanced Options)

Staging ships **34 question types** (`survey-editor.json` → `types`); Zoho Survey ships **30 question types** in the builder sidebar.

| # | Question Type (Staging) | Zoho Equivalent | Editor | Validation | Display Logic | Answer Display Logic | Advanced Options | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | `choice_one` (Multiple Choice - One Answer) | Multiple Choice (One Answer) | Built | Built (Required + custom msg) | Built (`selected` op) | Built (hide/show/carry-forward) | Partly built (no quiz/scoring UI, no randomize/column layout parity) | Partly built |
| 2 | `choice_many` (Multiple Choice - Many Answers) | Multiple Choice (Many Answers) | Built | Built (Required, min/max selected) | Built (`selected` op) | Built | Partly built | Partly built |
| 3 | `dropdown_one` (Dropdown - One Answer) | Dropdown (One Answer) | Built | Built (Required) | Built (`selected` op) | Built | Partly built | Partly built |
| 4 | `dropdown_many` (Dropdown - Many Answers) | Dropdown (Many Answers) | Built | Built (Required, min/max selected) | Built (`selected` op) | Built | Partly built (closes after each pick in Preview) | Partly built |
| 5 | `image_choice` (Image Choice) | Image Selection | Built | Built (Required) | Built | Built | Partly built (no image upload in scope; broken-image tiles if empty) | Partly built |
| 6 | `yes_no` (Yes / No) | Boolean (Yes/No) | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 7 | `ranking` (Ranking) | Ranking | Built | Built (Required) | Built | Built | Partly built | Partly built |
| 8 | `short_text` (Short Answer) | Short Answer | Built | Built (Required, length) | Built | N/A | Partly built | Partly built |
| 9 | `long_text` (Long Answer) | Long Answer | Built | Built (Required, length) | Built | N/A | Partly built | Partly built |
| 10 | `number` (Number) | Number | Built | Built (Required, min/max value) | Built | N/A | Partly built | Partly built |
| 11 | `email` (Email) | Email | Built | Built (Required, email format) | Built | N/A | Partly built | Partly built |
| 12 | `phone` (Phone) | *(Not in Zoho default 30)* | Built | Built (Required) | Built | N/A | Extra beyond Zoho | Built |
| 13 | `date_time` (Date / Time) | Date/Time | Built | Built (Required, date range) | Built | N/A | Partly built | Partly built |
| 14 | `constant_sum` (Constant Sum) | Continuous Sum | Built | Built (Required, total sum) | Built | N/A | Partly built | Partly built |
| 15 | `rating_scale` (Rating Scale) | Rating Scale | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 16 | `star_rating` (Star Rating) | Star Rating | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 17 | `emoji_rating` (Emoji Rating) | *(Not in Zoho default 30)* | Built | Built (Required) | Built | N/A | Extra beyond Zoho | Built |
| 18 | `nps` (Net Promoter Score) | NPS | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 19 | `csat` (Customer Satisfaction) | *(Not in Zoho default 30)* | Built | Built (Required) | Built | N/A | Extra beyond Zoho | Built |
| 20 | `ces` (Customer Effort Score) | *(Not in Zoho default 30)* | Built | Built (Required) | Built | N/A | Extra beyond Zoho | Built |
| 21 | `slider` (Slider) | Slider Scale | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 22 | `matrix_choice_one` | Matrix Choice (One Answer) | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 23 | `matrix_choice_many` | Matrix Choice (Many Answers) | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 24 | `matrix_likert` | Matrix Rating Scale | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 25 | `matrix_star` | Matrix Star Rating | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 26 | `matrix_dropdown` | Matrix Dropdown | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 27 | `matrix_grid` | Matrix Grid | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 28 | `full_name` | Full Name | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 29 | `contact_info` | Contact Information | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 30 | `file_upload` | File Upload | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 31 | `signature` | Signature | Built | Built (Required) | Built | N/A | Partly built | Partly built |
| 32 | `heading` | Heading/Description | Built | N/A | Built | N/A | Partly built | Partly built |
| 33 | `consent` | *(Not in Zoho default 30)* | Built | Built (Required) | Built | N/A | Extra beyond Zoho | Built |
| 34 | `hidden_field` | *(Via Custom Variables in Zoho)* | Built | N/A | Built | N/A | Partly built | Partly built |
| — | **Missing in Staging** | **Matrix Textbox** | Missing | Missing | Missing | N/A | Missing | **Missing** |
| — | **Missing in Staging** | **Multiple Textboxes** | Missing | Missing | Missing | N/A | Missing | **Missing** |

---

## 2. Other Survey Builder Sub-Features

| Sub-Feature | Zoho Survey | Staging (`staging-survey.taviportal.com`) | Status |
|---|---|---|---|
| **Copy Survey** | Duplicate / Copy survey | `Duplicate` action on surveys list (`survey.actions.duplicate`) | **Built** |
| **Copy Questions from Template (Template Gallery)** | `QUESTION BANK → Template Gallery` inside Builder | `survey-templates.json` exists for creating a new survey from template; **no Template Gallery inside Builder** (`editor.palette.bankLater`: *"The question bank is not available yet: it comes with its own task."*) | **Missing** |
| **Copy Questions from Existing Survey** | `QUESTION BANK → Existing Surveys` inside Builder | **Not available** in Builder (`editor.palette.tabs` only has Question types + disabled Bank) | **Missing** |
| **Bulk Question Builder** | `QUESTION BANK → Bulk Question Builder` (paste/import questions in bulk) | **Not available** in Builder | **Missing** |
| **Trashed Questions** | `TRASHED ITEMS → Trash` ("Restore your questions and custom variables") | **Missing** — only in-session `Undo` on delete (`editor.confirmDelete.undo`), no persistent Trash drawer for deleted questions | **Missing** |
| **Settings (in Builder)** | Full Settings tab | 21 sections in `tabs.settings.menu`, **12 marked `"Not available yet"`** (`variables`, `header`, `footer`, `terms`, `timer`, `saveLater`, `documentMerge`, `editRestriction`, `ipRestriction`, `socialPreview`, `tracking`, `notifications`) and **8 partially `"Not available yet"`** (`preferences`, `languages`, `introduction`, `end`, `disqualified`, `closed`, `scoring`, `limit_reached`) | **Partly built** |
| **Themes (in Builder)** | Themes gallery, customizer, logo, header image, footer, hide Powered by | Brand themes (versioned, scoped apply) + Ready-made presets (`Default`, `Night Cabin`, `Desert Sand`, `Classic`, `Mint`, `Rose`) + Colours/Text size/Button style; **Logo replace, Header image, Footer text, Hide "Powered by", and Font list** are marked `"Not available yet"` | **Partly built** |
