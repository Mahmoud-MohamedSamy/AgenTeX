---
name: selenium-test-automation
description: Turn every feature you test into reusable Java automation — a Selenium 4 + TestNG + Allure framework with self-healing locators, plus a per-feature set of page objects, tests, locators.json, test data and a feature-map.md knowledge file — so retests of bugs and regression runs reuse what was learned instead of exploring from scratch. Use this whenever the user asks to test, retest, regression-test or re-verify a feature or bug (e.g. "retest NDC-2205", "run the regression for workflow rules", "test the new assignment rules page"), asks to automate tests or generate Selenium/Java/TestNG scripts, page objects or a test framework, mentions self-healing locators, Allure, or wants a feature's tests kept for next time — even if they don't say "automation" explicitly.
---

# Selenium test automation — learn a feature once, rerun it forever

Every time a feature is tested, its knowledge ends up as code and notes in `automation/`:
page objects (how to drive it), `locators.json` (how to find each element, with fallbacks),
tests (what to check, tagged with case ids and bug ids), `testdata.json`, and `feature-map.md`
(URLs, flows, API, traps, results history). The next retest starts from those files instead of
re-exploring. Locators heal themselves when the UI drifts, and the heals are written back so the
fix sticks.

Everything the user's CLAUDE.md and memory say still applies (credentials handling, evidence rules,
read-only reference products, ticket style). This skill adds the automation layer on top of — not
instead of — skills like `new-feature-testing` (gap analysis/spec) and `report-bugs` (filing).

## Step 0 — Say the plan and confirm before working

Users of this skill want to agree on the plan first. Before touching files or the app, state in a
few numbered lines what you will do for *this* request (which feature, new vs existing files, which
tests/tags you'll run, whether the app will be changed — rules created, tickets saved — and how it
will be cleaned up), then wait for a yes. Skip the wait only when the user has already approved
that exact plan in this conversation.

## Step 1 — Find or create the framework

The framework lives in `automation/` at the project root unless the user said otherwise.

```bash
node <skill>/scripts/inventory.js --root automation            # what features exist
```

- "NO FRAMEWORK" → create it, then prove healing works offline:
  ```bash
  node <skill>/scripts/init-framework.js --target automation --base-url <app url> --browser edge \
       --credentials-file "<path to gitignored creds JSON, relative to automation/>" --account <label|email>
  cd automation && ./mvnw -q test -Dsuite=selftest -Dheadless=true
  ```
  `init-framework.js` never overwrites existing files (use `--force` only if the user asks).
  Make sure `.auth/`, `target/` and `config.local.properties` are gitignored — sessions hold tokens.
- Maven isn't needed: the project carries `mvnw` / `mvnw.cmd`. Java 17+ is required.
- First live contact with an app: open the login page **without** credentials and fix
  `features/login/locators.json` from what you see. Then run `-Dtags=login` (one real login), find
  where the token lives (names and value shapes only), pin `api.tokenScript`, and record the app's
  auth behaviour in `features/login/feature-map.md`. Every other feature depends on this working.

## Step 2 — Reuse before you explore (the whole point)

```bash
node <skill>/scripts/inventory.js --root automation --feature <name>
```
Then read `src/test/resources/features/<name>/feature-map.md`. This tells you the pages, every
locator, every test with its groups/case ids, last results, healing events and known traps.

- **Retest of a bug** → find the test tagged with that bug id and run only it (Step 4). Explore only
  if no test covers the bug yet, and then only the part of the UI the bug touches.
- **Regression** → run the feature's `regression` group.
- **New feature or new area** → Step 3.

## Step 3 — Explore once, write it down as code

1. Scaffold (idempotent; adds missing pages to an existing feature):
   ```bash
   node <skill>/scripts/scaffold-feature.js --root automation --feature <lowercasename> \
        --class <PascalName> --title "<Title>" --pages ListPage,EditorPage --app "<app>" --reference "<Zoho …>" --prefix <CASEPREFIX>
   ```
2. Explore the live UI with whatever browser tool the session has (playwright-cli snapshots are
   ideal — their role + accessible name map 1:1 to the `role` locator strategy). Prefer reusing
   prior run scripts and docs in the repo over clicking around.
3. For each element you interact with, add a `locators.json` entry with **2–3 candidates of
   different strategies**, most stable first. See `references/locators.md` for the ranking and
   examples — this is what makes healing possible, so a single-candidate locator is a weak locator.
4. Write page-object methods as user intentions (`createRule`, `addPickListCondition`), returning
   `this` or the next page. Tests never touch locators or `driver` directly.
5. Write tests (see `references/framework.md`): groups `smoke` / `regression` / the bug id
   (e.g. `NDC-2205`), `@CaseId` from the spec, `@ZohoRef` when a reference screenshot exists.
   A bug test asserts the **correct** behaviour, so it fails while the bug is open.
   **A bug test must never pass because it couldn't see the result.** A "this did NOT happen"
   assertion is the dangerous kind: a 401 on the result read, an empty response, or a background
   job that never ran all look like "didn't happen", and the report says *fixed* while the bug
   is still open. So:
   - Call `api.requireAuth("<cheap GET>")` before the test changes data, if it reads its verdict or
     cleans up through the API. It skips the test when the token or headers don't work.
   - Read results with `ApiClient.ok(response, "what")`, which throws on non-2xx. Treat an empty
     body as an error, not as "not set".
   - When the behaviour is asynchronous (rules, jobs, emails), add a **control**: something that
     *should* happen to the same record (e.g. an On Create rule writing a marker). Wait for the
     control, then assert the negative. If the control never shows up, throw `SkipException`
     ("inconclusive") instead of passing.
   - A SKIPPED bug test is reported as blocked or inconclusive, never as fixed.
6. Anything that changes app data: prefix names with "QA ", and clean up in `@AfterMethod`
   (only what the test created — never other people's records).
7. Fill `feature-map.md`: paths/ids, the flows as they really behave, API endpoints, traps.

## Step 4 — Run

From `automation/` (Git Bash: `./mvnw`, PowerShell/cmd: `.\mvnw.cmd`):

| Goal | Command |
|---|---|
| one bug | `./mvnw test -Dtags=NDC-2205` |
| a feature's regression | `./mvnw test -Dfeature=<name> -Dtags=regression` |
| smoke across features | `./mvnw test -Dtags=smoke` |
| spec cases | `./mvnw test -Dcases=WFR-001,WFR-012` |
| one class | `./mvnw test -Dtest=WorkflowBugRetestTest` |
| watch it | add `-Dheadless=false -DkeepBrowserOpen=false` (headless defaults to false) |
| Allure report | `./mvnw allure:report` → `target/site/allure-maven-plugin/index.html` |

`./mvnw` exits non-zero when a test fails — expected for open bugs; read the results, don't retry blindly.

Login happens once and the session is reused (`.auth/`). If the app rate-limits logins (HTTP 429)
or rejects the credentials, **stop and tell the user** — repeated attempts can lock a shared
account or sign teammates out.

## Step 5 — Read results, heal, record

1. `target/run-summary.json` — status and first error line per test.
2. `target/healing/healing-report.json`:
   - `HEALED` / `FINGERPRINT` → the locator was fixed and written to `locators.json`. Look at
     `git diff` on it; keep sensible heals, and mention them in the report.
   - `BROKEN` → nothing matched. Re-explore only that element, add fresh candidates, rerun. A
     BROKEN locator is a test problem until proven otherwise — don't report it as an app bug.
3. Before calling something a bug, separate app defects from test defects (wrong locator, timing,
   stale data). Confirm a suspected bug by looking at the failure screenshot
   (`target/evidence/<case>/app.png`, and `<case>-vs-zoho.png` when there is a reference).
4. Update `feature-map.md`: test inventory "Last result", open-bugs table, a Run history row
   (date, scope, passed/failed/healed), and any new trap.
5. Report to the user: per bug/case — still fails / fixed / blocked, with evidence paths; heals;
   anything you could not automate and why.

## Evidence rules (defaults — the user's memory/CLAUDE.md wins if it differs)
Failed tests only: `BaseTest` screenshots the app at failure and, with `@ZohoRef`, builds an
app-vs-reference side-by-side. Passed tests get no screenshots. Reference screenshots are captured
read-only from the reference product and stored once in `features/<name>/zoho/`.

## Files at a glance
```
automation/
  pom.xml, mvnw(.cmd), .mvn/            build (Selenium 4, TestNG, Allure, RestAssured)
  src/main/java/qa/core/                framework — rarely edited (see references/framework.md)
  src/main/java/qa/features/<f>/        <F>Feature constants, <F>Api, pages/*Page.java
  src/test/java/qa/features/<f>/        *Test.java
  src/test/resources/config.properties  shared settings; secrets go in config.local.properties
  src/test/resources/features/<f>/      locators.json, testdata.json, feature-map.md, zoho/*.png
  target/                               run-summary.json, healing/, evidence/, allure-results/
```

## References
- `references/locators.md` — candidate strategies, ranking, parameterised keys, healing behaviour.
- `references/framework.md` — BasePage/BaseTest API, annotations, config keys, auth, API client, troubleshooting.
