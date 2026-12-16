---
name: report-bugs
description: Investigate a Jam bug recording and file a clean, easy-to-read bug report in Plane. Use this whenever the user shares a jam.dev link or Jam ID, mentions a Jam bug report, or asks to analyze a screen recording, gather console logs and network requests, reproduce a bug, or create a Plane work item / issue / ticket from a recording. Also use it when the user wants a structured bug report with plain-language reproduction steps, expected vs actual results, and environment, or wants a Jam link attached to a Plane issue. The skill pulls Jam data (video intents, console errors, network requests, screenshots) to confirm what actually happened, writes the report with simple user-facing steps (no developer jargon, and no root-cause or suggested-fix sections), creates the Plane work item with correctly rendered formatting, attaches the recording, then asks for assignee, state, date, module, cycle, and priority.
---

# Report Bugs

Turn a Jam recording into a clear, easy-to-read bug report and file it as a Plane work item. The goal is a report anyone can follow: plain-language reproduction steps, what should have happened vs. what actually happened, and a clean Plane issue with the recording attached. The report is written for a reader, not a developer — keep it free of technical jargon.

Jam and Plane tools are **deferred** — they are not loaded until you search for them. Call `tool_search` (e.g. `tool_search("Jam getDetails")`, `tool_search("Plane create_work_item")`) to load each group before calling it. Search again whenever you need a tool you have not loaded yet; loading a tool reveals its exact parameter names, so never guess parameters.

## Workflow at a glance

1. Pull the Jam report and follow its investigation guide.
2. Use the video and the console/network evidence to confirm what actually happened and reconstruct the exact user steps.
3. Write the structured report in plain language.
4. Create the Plane work item, attach the Jam link, then ask for the metadata fields and apply them.

Do steps 1–3 before touching Plane. Don't file a vague ticket and promise to confirm later — confirm what happened first, then file.

---

## Step 1 — Pull the Jam report

Always call `Jam:getDetails(jamId)` **first**. The `jamId` accepts a UUID or a full `jam.dev/c/...` URL. The response includes the title, author, `systemInfo` (browser, OS, screen size — this is your Environment section), and an **investigation guide** listing recommended next steps. Follow that guide.

Then gather evidence with the tools the guide suggests:

- `Jam:analyzeVideo(jamId)` — for video Jams. Returns per-segment user intents: pages visited, clicks, the exact UI flow, voiceover, and what the user expected vs. saw. This is how you reconstruct the reproduction steps and the expected/actual behavior.
- `Jam:getConsoleLogs(jamId, logLevel="error")` — start with errors, then `warn` if you need more. Captures JS errors, failed connections, and stack traces.
- `Jam:getNetworkRequests(jamId, limit=...)` — HTTP requests with method, URL, status, headers, and response bodies. Use this to **confirm whether an action actually succeeded or failed** behind the scenes, so your Actual Result is accurate.
- `Jam:getScreenshots(jamId)` — **only** works on `type: "screenshot"` Jams (check the type from `getDetails`). Skip for video Jams.
- `Jam:getVideoTranscript(jamId)` — only if the mic was on during recording (otherwise it returns an error; `getDetails` shows whether the transcript workload succeeded).

### Handling large network results

`getNetworkRequests` output is often too large for context and gets saved to a file path instead of returned inline. When that happens, parse it with a script rather than re-fetching. The payload is newline-delimited JSON; each entry has `payload.fetchDetails` with `method`, `entry.name` (URL), `status`, `error`, `responseHeaders`, and sometimes `responseBody`. Filter out static assets (`.js`, `.css`, fonts, images) and focus on API calls, then look at status codes, error strings, and response bodies — this is how you confirm what actually happened. Example:

```python
import json
data = json.load(open(PATH))
lines = [l for l in data[0]["text"].split("\n") if l.strip()]
for l in lines:
    fd = json.loads(l).get("payload", {}).get("fetchDetails", {})
    name = fd.get("entry", {}).get("name", "")
    if "/api/" in name:  # skip assets; keep API calls
        print(fd.get("method"), fd.get("status"), fd.get("error"), name)
```

---

## Step 2 — Confirm what happened

Use the evidence to verify the bug is real and reproducible, and to pin down the exact sequence the user followed. You do **not** need to diagnose the code-level cause or propose a fix — the report is user-facing and has no technical section.

What to nail down:

- **The exact steps**, in order, that lead to the problem (from the video intents / user events).
- **What the user actually saw** — the visible outcome on screen (an error message, a spinner that never stops, a value that didn't change, an item that still appears after being deleted, etc.).
- **That you're describing the real failure, not noise.** Console logs are often noisy — e.g. a background connection failing (a websocket/notification hub that can't reach its server) can be a real issue but is usually unrelated to what the user was trying to do. Don't let unrelated console errors become the headline of the report; describe the problem the user actually hit.

Read response **bodies**, not just status codes, when you need to tell whether an action that looked successful actually worked (e.g. the UI says "Saved" but the saved item comes back unchanged). Keep all of this detail to yourself — it informs an accurate report, but it does not go into the report.

---

## Step 3 — Write the report

Use this exact structure. Keep it tight, and write everything in plain language a non-technical reader can follow.

- **Title** — specific and outcome-oriented, describing what's broken from the user's side, e.g. `Disabled brands still show up in the chatbot list`. Not "X is broken."
- **Summary** — 2–3 sentences: what the user is trying to do and what goes wrong.
- **Steps to Reproduce** — a **numbered** list. Each step is one plain action the user takes, or one thing they see — exactly as a person would describe it. **No technical sentences:** no URLs, API calls, endpoints, status codes, payloads, request/response details, correlation IDs, or developer jargon. Just clicks, taps, typing, and what appears on screen.
  - Good: `Go to Settings and open Brands.` / `Turn off the toggle next to a brand — a "Brand disabled" message appears.` / `Open the chatbot's settings and look at the brand list.`
  - Bad: `Send PATCH /api/v1/brands/{id}/toggle with {"enabled":false}; it returns 200 with is_enabled:false.`
- **Expected Result** — a **bulleted** list of what should happen, in plain language.
- **Actual Result** — a **bulleted** list of what actually happens, described as the user sees it on screen (what appears, what doesn't change, what's missing or stuck). No status codes or technical evidence.
- **Environment** — app + URL, browser + version, OS, viewport, reporter, capture time. Pull these from `getDetails.systemInfo`.
- **Attachment** — a link to the Jam, with the link text **"Attachment"**.

---

## Step 4 — File it in Plane

### Pick the project

Call `Plane:list_projects(fields="id,name,identifier")`. If one project clearly fits, use it; if it's ambiguous, ask. Keep the project's UUID — every later call needs it.

### Create the work item — render formatting correctly

Call `Plane:create_work_item(project_id, name, description_html)`.

**Critical:** Plane's rich-text editor parses `description_html`, and **whitespace or newlines between block tags become empty list items / stray blank lines.** A pretty-printed `<ol>` with each `<li>` on its own line renders as `1.` (blank), `2.` (your first item), `3.` (blank)… — the exact symptom is a numbered list with empty rows and content shifted onto the wrong numbers. **Fix: emit the HTML as one continuous string with NO whitespace between tags.**

```
WRONG (renders blank rows):        RIGHT (renders 1,2,3 cleanly):
<ol>                                <ol><li>First</li><li>Second</li><li>Third</li></ol>
  <li>First</li>
  <li>Second</li>
</ol>
```

Tags that render reliably in Plane: `h2`, `p`, `ul`/`ol`/`li`, `strong`, `em`, `a`. In the **Attachment** section, write the Jam link with the visible text "Attachment": `<a href="JAM_URL">Attachment</a>`.

### Attach the Jam link

Call `Plane:create_work_item_link(project_id, work_item_id, url=JAM_URL)`.

**Limitation:** the Plane link API exposed here accepts only the URL — there is **no title/display-title parameter** (`create_work_item_link` and `update_work_item_link` both lack one). So the Links-panel entry will show the raw URL, not "Attachment". That's why the report's **Attachment** section already contains a link whose text is "Attachment". Tell the user they can set the Display title to "Attachment" manually in Plane's link dialog if they want the panel entry labeled too, or offer to delete the bare-URL panel link and rely on the named one in the description.

### Then ask for the metadata fields

After the item exists with the report and attachment, ask the user for: **assignee, state, date, module, cycle, priority.** Make the question concrete by fetching the real options first and presenting them (with a sensible recommendation), rather than asking the user to supply names or UUIDs blind:

- `Plane:list_states(project_id)` — states (note: a new item lands in the project's **default** state, which may be something unhelpful like "Cancelled" — surface that and have the user pick the right one).
- `Plane:get_project_members(project_id)` — assignee candidates (map display name to user id).
- `Plane:list_modules(project_id)` and `Plane:list_cycles(project_id)`.
- Priority is fixed: `urgent`, `high`, `medium`, `low`, `none`. Date is the start and/or target date — clarify which if the user just says "today."

Apply the choices:

- `Plane:update_work_item(project_id, work_item_id, assignees=[user_id], state=state_id, priority=..., target_date="YYYY-MM-DD")` (or `start_date`).
- `Plane:manage_module_work_items(project_id, module_id, add_ids=[work_item_id])`.
- `Plane:manage_cycle_work_items(project_id, cycle_id, add_ids=[work_item_id])`.

---

## Gotchas (hard-won)

- **Deferred tools:** Jam and Plane tools must be loaded via `tool_search` before use. Search reveals exact parameter names — don't guess.
- **Compact HTML for Plane:** no whitespace between block tags, or numbered lists break with empty rows. (See Step 4.)
- **Link display title isn't settable via the API** — name the link "Attachment" inside the description instead.
- **Completed/past cycles reject new issues:** adding a work item to a closed cycle returns `HTTP 400: The Cycle has already been completed`. Offer the current/active cycle (the one whose date range covers today) instead.
- **Writes may need approval:** Plane mutations can return `No approval received` when the user hasn't approved the action. This is not a real failure — re-run the same call after the user approves (or asks you to retry). Don't spam; retry once they signal "go."
- **Default state surprise:** a freshly created item inherits the project's default state, which can be a terminal state like "Cancelled." Always surface the current state and let the user choose.
- **Confirm before filing.** The value of this skill is an accurate, reproducible, easy-to-read report — not a vague stub or a guess about what happened.
- **Keep the report non-technical.** Steps and results describe what the user does and sees. Use the console/network evidence to get the facts right, but keep that detail out of the report itself.

---

## Example triggers

- "Here's a Jam bug report: jam.dev/c/… — analyze it and file a bug in Plane."
- "Turn this recording into a clear bug report with steps, expected/actual, and environment."
- "Reproduce this Jam and create a Plane issue with the recording attached."
- "Make a Plane ticket from this bug — assignee, state, priority, the works."
