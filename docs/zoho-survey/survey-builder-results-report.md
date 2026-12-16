# Results Report — Survey Builder & Themes Gap Analysis

- **Date**: 15 Dec 2026
- **Target**: `https://staging-survey.taviportal.com/`
- **Reference**: Zoho Survey (`https://survey.zoho.com/` + Zoho Survey KB)
- **Plane**: Not posted (held per user instruction)

## Summary of Findings
- **Question Types**: Staging implements **34 question types** (including 5 extra beyond Zoho's default 30: `phone`, `emoji_rating`, `csat`, `ces`, `consent`). **2 Zoho question types are missing**: `Matrix Textbox` and `Multiple Textboxes`.
- **Copy Survey**: **Built** (`Duplicate` action on the surveys list).
- **Copy Questions from Template (Template Gallery)**: **Missing** inside the Survey Builder (templates only exist for creating a new survey).
- **Copy Questions from Existing Survey**: **Missing** inside the Survey Builder.
- **Bulk Question Builder**: **Missing** inside the Survey Builder.
- **Trashed Questions**: **Missing** (only in-session `Undo` on delete; no persistent Trash drawer for questions).
- **Settings**: **Partly built** — 21 sections defined; **12 are marked `"Not available yet"`** and **8 are partially `"Not available yet"`**.
- **Themes (within Survey Builder)**: **Partly built** — Brand themes (versioned, scoped apply), 6 Ready-made presets, Colours, Text size, Button style, and Live preview are built; **Logo replace, Header image, Footer text, Hide "Powered by", and Font list** are marked `"Not available yet"`.

## Deliverables Produced
1. **Gap List**: [survey-builder-gap-list.md](file:///D:/Software%20Testing/Automation/Agentex%20Installation/Agentex%20Installation/docs/zoho-survey/survey-builder-gap-list.md)
2. **Test Spec**: [spec-survey-builder.md](file:///D:/Software%20Testing/Automation/Agentex%20Installation/Agentex%20Installation/docs/zoho-survey/spec-survey-builder.md)
3. **Existing Test Plan Validated**: [zoho-survey-test-plan-v3.html](file:///D:/Software%20Testing/Automation/Agentex%20Installation/Agentex%20Installation/docs/zoho-survey/zoho-survey-test-plan-v3.html)
