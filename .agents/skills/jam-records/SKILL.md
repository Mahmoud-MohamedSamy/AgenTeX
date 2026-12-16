---
name: jam-records
description: Find, read and analyse Jam recordings (jam.dev) — pull a recording's details, video intents, chapters, user-event timeline, console logs, network requests, screenshots and transcript, then summarise what actually happened. Use whenever the user shares a jam.dev link or Jam ID, mentions a Jam or screen recording, asks what a recording shows, asks to reproduce or verify a reported bug from a recording, asks which Jams were filed this week or by whom, asks for the console errors or failed requests in a recording, or asks to comment on a Jam. This is the evidence-gathering skill; to also file the result as a Plane work item, use report-bugs.
---

# Jam records

Jam captures a user's session — video, DOM events, console output and network traffic. This skill is about **reading that evidence accurately**: establishing what the user did, what they saw, and what actually happened underneath.

Jam tools are **deferred** — load them with `ToolSearch` before calling:

```
ToolSearch("select:mcp__claude_ai_Jam__getDetails,mcp__claude_ai_Jam__analyzeVideo")
```

Search again for each new tool. Loading reveals exact parameter names — never guess.

## Always call `getDetails` first

`getDetails(jamId)` — `jamId` takes a UUID **or** a full `jam.dev/c/...` URL. It returns the title, author, description, timestamps, `systemInfo` (browser, OS, screen size — your Environment section), the **type**, and an **investigation guide** of recommended next steps. Follow that guide.

The `type` decides what else is available:

| type | what you can pull |
|---|---|
| `video` | `analyzeVideo`, `getVideoChapters`, `getFrames`, `getVideoTranscript`, `getUserEvents`, console, network |
| `screenshot` | `getScreenshots`, console, network |
| `replay` | `getUserEvents`, console, network |

`getScreenshots` **only** works on screenshot Jams. `getVideoTranscript` only exists if the mic was on — `getDetails` shows whether that workload succeeded.

## Finding a Jam

- `search(query)` — pulls a UUID out of a pasted URL or block of text.
- `listJams(...)` — browse and filter: `query` (title/description text), `author` (`"me"`, a name, an email or an id), `createdAt` (ISO date, or an ISO 8601 duration like `-P7D` for the last 7 days), `type`, `origin` (capture surface: `extension_chrome`, `native_macos`, `mobile_ios`, …), `folder`, `url` (partial page-URL match), `limit` (max 250), `orderBy`.
- `listFolders(...)` — discover folders before filtering by one.

Two things to get right:

- **Hand back the `url` from `listJams` unchanged.** It is the share link and it carries search attribution — don't reconstruct it from the id.
- **Filter by `origin` rather than calling `getDetails` per Jam** when you are counting or ranking by capture surface.

## Reconstructing what happened

Work from intent down to evidence:

1. **`analyzeVideo(jamId)`** — per-segment user intents: pages visited, clicks, the UI flow, what the user expected vs. saw. This is the fastest route to reproduction steps on a video Jam.
2. **`getUserEvents(jamId)`** — the full chronological timeline: clicks, keystrokes, form submissions, navigation, scrolls. Returned whole by default and small enough to read; pass `limit` only to cap it, and page with `after` if a capped response reports a `nextCursor`.
3. **`getVideoChapters(jamId)`** — titled segments with `startMs`/`endMs`. `chapters` is null unless `status` is `"ready"`; `"not_requested"` means generation was never queued, `"skipped"` means the video was too short. To see a chapter on screen, call `getFrames` with `at` set **inside** the span — the midpoint reads best, because chapter starts are usually transition frames.
4. **`getVideoTranscript(jamId)`** — WebVTT with timestamps, when the mic was on. Often the clearest statement of what the user expected.

## Console logs

`getConsoleLogs(jamId, logLevel=['error'], limit=…)`. Start at `error`, widen to `warn` only if you need more.

The response comes back in one of two shapes, and it matters:

- **JSON envelope** — `logLevel` and `limit` are applied server-side and a `total` is reported. **If you receive fewer than `total`, you are not seeing everything** — narrow the filter or page with `after`.
- **Newline-delimited JSON** — only `limit` applies; every other parameter is ignored. Filter it yourself.

## Network requests

`getNetworkRequests(jamId, …)` returns HTTP requests and WebSocket frames. In the envelope form the filters are arrays — values OR *within* a filter, filters AND *across*:

```
statusCode: ['4xx','5xx']      all failures
method:     ['POST','PUT','PATCH','DELETE']   mutations only
host:       ['api.example.com']
contentType:['application/json']
```

Same `total` rule as console logs: fewer rows than `total` means narrow or page with `after`.

**Response bodies are the part people miss.** By default only *failed* requests carry a body. Pass `bodies:'all'` when you need the payload of a request that **succeeded but returned the wrong data** — the UI says "Saved" and the record comes back unchanged. Bodies are truncated to 4 KB and flagged per row.

### When the result is too big for context

Large network results are written to a file instead of being returned inline. Parse the file rather than re-fetching. It is newline-delimited JSON; each entry has `payload.fetchDetails` with `method`, `entry.name` (URL), `status`, `error`, `responseHeaders` and sometimes `responseBody`. Drop static assets and keep API calls:

```python
import json
data = json.load(open(PATH))
for line in [l for l in data[0]["text"].split("\n") if l.strip()]:
    fd = json.loads(line).get("payload", {}).get("fetchDetails", {})
    url = fd.get("entry", {}).get("name", "")
    if "/api/" in url:
        print(fd.get("method"), fd.get("status"), fd.get("error"), url)
```

## Reading the evidence honestly

- **Console noise is not the headline.** A websocket or notification hub failing in the background is real but usually unrelated to what the user was doing. Report the failure the user actually hit; mention the rest separately, if at all.
- **Status codes are not outcomes.** A `200` can carry a body that says the write did nothing. When the question is "did that actually work", read the body.
- **Say what the recording shows, and no more.** If the evidence does not establish the cause, say the symptom is confirmed and the cause is not. Don't extrapolate from a single stack trace.
- **Separate observation from inference** whenever you report back — the user needs to know which is which.

## Commenting on a Jam

`createComment(jamId, body, playbackRelativeTimestamp?)`. The body is Markdown, max 2000 characters. `playbackRelativeTimestamp` (ms from the start of playback) pins the comment to a moment in the video — use it whenever your note is about something specific on screen.

To mention someone and actually notify them, use `@[Their Name](user:<userId>)` with an id from `listMembers`. A plain `@name` is left as ordinary text and notifies nobody.

## Reporting back

Lead with what the user was trying to do and what went wrong, in plain language. Then the supporting evidence: the failing request or console error, the moment in the recording it happened. Keep the environment (`systemInfo`) to hand — it belongs in any bug report that follows.

If the next step is filing this as a Plane work item, hand off to the **report-bugs** skill rather than reproducing its formatting rules here.
