# BP lane paused (1 Dec 2026): the user limited parallel agents to 3
**Done (verdicts):** none recorded yet. No `result('BP-…')` lines written.
**In progress: BP-01 (designer on screen).** Exploration only; nothing saved on the server.
- Found so far:
  - New blueprint dialog: the module, layout and field native selects load late (scripts/selectors in out/bp-ui-2.js, out/bp-ui-open.js).
  - Designer: clicking an available state adds it, and each next state auto-joins from the last one. The transition panel opens from the "Create a transition" button or the issue line ("The transition from "x" to "y" needs a name."). The name input is placeholder "Transition name".
  - Panel: Common transition and Automatic transition toggles, Add parallel transition, and Before / During / After tabs. Before has Allowed roles, Specific users, Allow record owner and Criteria.
  - Entry criteria opens from the "No criteria — applies to all records. Click to add." button (editor not inspected yet; out/bp-ui-5.js was running).
  - The designer keeps a local "unsaved changes" banner (Restore / Discard), so click Discard at the start.
- Facts:
  - Leads blueprint field = Lead Source (chat, web, referral, other, social_ad, social_comment). Lead Status is datatype status and can't be used.
  - Tasks: use Priority (low, normal, high, highest); Status is datatype status.
  - Deals module is labelled "Transactions": QA layout deals_RP, pipeline 770eb094 (stages test-01, test-02, qualification, …, closed_won).
  - Custom module: reg_stage New/Working/Done.
  - Leads required fields: first_name, single_line_3_9.
- Helpers: out/bp-h.js (API: bpCreate, bpActive, mk, rec, bps, run, upd; IDs in out/state-BP.json).
**Not started:** BP-01 (finish: entry criteria + Save as draft), and BP-02 … BP-36.
**QA REG BP items created on the server:** none (no blueprints, records or rules). out/state-BP.json doesn't exist yet.
**Screenshots so far:** evidence/ui/BP/bp-00-list*.png, bp-01-dialog*.png, bp-01-designer.png, bp-01-two-states.png, bp-01-three.png.
- Last designer run (out/bp-ui-5.js) ended with a click timeout before the criteria editor opened, probably on the issue-line button. Next time, name the 2nd transition with page.getByRole("button",{name:"Create a transition"}).last(). Nothing was saved.

## Update 1 Dec (resumed, then stopped again: staging 502 on sign-in)
- BP-01 PASS (recorded). Blueprint 33060a93 "QA REG BP 01 Leads screen" is saved as a draft and inactive.
- BP-02 not recorded. Reopening the blueprint from the list showed an empty "New blueprint" designer twice (see findings-BP.md, BP-C1). Publish is covered by the assistant button; click it with `evaluate(b => b.click())`.
- List inactive blueprints with `?includeInactive=true`.
- Designer selectors that work: state buttons by exact name. Second transition: `getByRole('button', {name: 'Create a transition'}).last().click({force: true})`, then the placeholder "Transition name". Criteria: `getByText(/No criteria/)`, then the dialog "Entry criteria" with buttons "— select field —" and `:has-text("equals")`, options `[role=option]`, then Done. Leads first_name shows as "Full Name".
- Next: BP-02 (publish + draft of the published one), then BP-03..BP-36.

## Update about 14:00 UTC 1 Dec: stopped (staging sign-in 502). 27/36 recorded. Next: switch off all QA REG BP blueprints and the 2 QA REG BP workflow rules, check whether bp-b16 created anything, then run BP-12, 26 (bp-b16.js), 15, 16, 17, 18, 31, 33, 35, 36. See findings-BP.md.
