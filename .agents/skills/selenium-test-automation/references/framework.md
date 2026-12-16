# Framework reference

## Contents
1. Page objects (BasePage)
2. Tests (BaseTest, annotations, groups)
3. Test data
4. API client
5. Authentication
6. Configuration keys
7. Troubleshooting

## 1. Page objects — `qa.core.base.BasePage`
```java
public class RuleEditorPage extends BasePage {
    public RuleEditorPage() { super(DeskWorkflowRulesFeature.NAME); }   // feature folder name
    public RuleEditorPage setName(String name) {
        click("editNameButton");
        typeAndEnter("nameInput", name);
        return this;
    }
}
```
Protected helpers (all go through the self-healing locator, all appear as Allure steps):
`open(path)` · `el(key, args…)` · `all(key, args…)` · `isShown(key, seconds, args…)` (no healing, no throw) ·
`click` (scrolls, falls back to JS click if intercepted, retries stale) · `type` (clears first) ·
`typeAndEnter` · `selectNative` (real `<select>`) · `choose(triggerKey, optionKey, args…)` ·
`text` · `value` · `press(Keys)` · `bodyText()` · `retry(supplier)` · `step(name, body)`.
`qa.core.base.Waits`: `pageReady`, `until(cond, s)`, `bodyContains`, `urlContains`, `sleep`.
Wait on elements/conditions, not fixed sleeps — slow hosts are the main source of flakiness.

Keep secrets out of step names: type passwords with `el(key).sendKeys(…)` inside a `step("Type password", …)`.

## 2. Tests — `qa.core.base.BaseTest`
Fresh browser per test method; signed in from the saved session unless `@NoAuth` (method or
class); on failure: screenshot + optional side-by-side; browser closed afterwards
(`-DkeepBrowserOpen=true` to keep it). TestNG runs a subclass's `@AfterMethod` before the base's,
so cleanup in a test class still has the browser.

```java
@Test(groups = {"regression", "NDC-2205"}, description = "An On Edit rule does not fire when a ticket is created")
@CaseId("WFR-012")
@ZohoRef(value = "zoho/execute-on.png", note = "what the reference shows")
public void onEditRuleDoesNotFireOnCreate() { … }
```
- Groups: `smoke` (fast, read-only, proves the feature opens), `regression` (everything stable),
  `parity` (reference-product gaps), bug ids exactly as the tracker writes them (`NDC-2205`).
- `TagFilter` (auto-registered) handles `-Dfeature`, `-Dtags`, `-Dcases`; works with any suite.
- Suites: `src/test/resources/suites/all.xml` (every `qa.features.*` class), `selftest.xml`. Pick with `-Dsuite=`.
- Use `SoftAssert` when one test checks a list (all missing items reported, not just the first).

## 3. Test data — `qa.core.data.TestData`
`TestData.of(Feature.NAME)` reads `features/<f>/testdata.json`: `text("ticket.email")`,
`list("recordTriggers")`, `node(path)`, `uniqueName("label")` → `"QA label 123456"`.

## 4. API — `qa.core.api.ApiClient`
Extend it per feature (`<F>Api`). `get/post/patch/put/delete(path[, body])` return RestAssured
`Response`s, are attached to Allure, and retry once on 401.
Config: `api.baseUrl` (default `base.url` + `/api/v1`), `api.headers` (`"x-app-key: desk; k: v"`),
`api.tokenScript` (JavaScript run in the signed-in browser that returns the bearer token, e.g.
`return JSON.parse(localStorage.getItem('auth')).accessToken;`). Find the key once by listing
`Object.keys(localStorage)` after login, then record it in config and the feature map.
Use the API for setup, cleanup and reading results — reproduce bugs through the UI unless the user wants API tests.

Guards against false passes (see SKILL.md Step 3.5):
```java
new ListPage().open();                        // a signed-in page on the app origin, so the token can be read
MyFeatureApi api = new MyFeatureApi();
api.requireAuth("/things?take=1");            // SkipException if no token or the probe isn't 2xx
...
JsonPath j = ApiClient.ok(api.get("/records/" + id), "GET record " + id).jsonPath();  // throws on non-2xx
```

## 5. Authentication — `qa.core.auth`
`Credentials`: `QA_EMAIL`/`QA_PASSWORD` (env or `-Dqa.email`), else `credentials.file` + `credentials.account`.
The file is either a JSON array of `{Account, Email, Password}` or a CSV with a header row (e.g. a
browser password export `name,url,username,password,note`). The account matches the label, the email,
or the email's part before `@`; first match wins.

`AuthManager.signIn` reuses `.auth/<host>_<account>.json` (cookies with their domain + localStorage +
sessionStorage) while younger than `auth.maxAgeMinutes`, not bounced to the login URL within
`auth.checkSeconds`, and — when `api.tokenScript` is set — a token is present. Otherwise it logs in
through `qa.features.login.LoginPage` (one- or two-step forms) and saves the session.
- **One login attempt per run.** After a failed login every later test fails fast with the first
  error instead of retrying (protects shared, rate-limited accounts). `AuthManager.loginsThisRun()`.
- **Rotating tokens.** `BaseTest` re-saves the session after every signed-in test
  (`AuthManager.persist`), so a refresh token the app rotated is not lost. Restoring a stale rotated
  refresh token can make the server revoke the whole session.
- `AuthManager.invalidate()` forces a new login next time. SSO/OTP apps need a custom `LoginPage`
  flow or a session captured manually into `.auth/`.

The template ships `qa.features.login` (page, locators, `LoginTest` LGN-001..004: form shown,
password toggle, signed-in session + token, session reused). Adapt its locators on first contact with
an app and write `features/login/feature-map.md` with how the app's auth really works (token
lifetime, where the token lives, refresh endpoint).

Finding the token: after one login, list cookie names and storage keys **with value shapes only**
(e.g. "JWT-inside len=1256"), never values. Tokens often live in readable cookies:
`const m = document.cookie.match(/(?:^|; )app_access_token=([^;]+)/); return m ? decodeURIComponent(m[1]) : null;`

## 6. Configuration keys (`config.properties` < `config.local.properties` < env < `-D`)
| Key | Default | |
|---|---|---|
| base.url | — | app root |
| browser | edge | edge / chrome / firefox (drivers via Selenium Manager) |
| headless | false | |
| window.size | 1600,900 | |
| browser.userAgent | — | override (Zoho rejects headless UA) |
| timeout.seconds | 20 | element wait |
| pageLoad.timeout.seconds | 90 | |
| pageLoad.strategy / settleSeconds | eager / 10 | eager = don't block on slow assets; settle = best-effort wait for `complete` |
| healing.autoUpdate / graceMs / fingerprintThreshold | true / 2500 / 0.6 | |
| credentials.file / credentials.account | — | |
| auth.loginPath / checkPath / loginUrlPattern / maxAgeMinutes / settleMs / checkSeconds | /login, /, `/login\|/sign-?in`, 240, 3000, 15 | |
| api.baseUrl / api.headers / api.tokenScript | | |
| evidence.dir | target/evidence | |
| keepBrowserOpen | false | |

## 7. Troubleshooting
| Symptom | Cause / fix |
|---|---|
| `Unable to obtain: msedgedriver … azureedge.net` | old Selenium; bump `selenium.version` in pom.xml (Selenium Manager knows the current driver host) |
| `reference to find is ambiguous` | use `SelfHealingLocator.findWithin(…, seconds, args)` for an explicit timeout |
| Login stays on /login, "Invalid email or password" | wrong/changed credentials — stop and ask; don't retry in a loop |
| HTTP 429 on login | rate limit — wait; the saved session avoids repeat logins |
| Tests land on the login page mid-run; app console "session revoked" | shared account logged in elsewhere, or a stale rotated refresh token was restored. Check token lifetime (decode `iat`/`exp` only); `persist` keeps rotation; ask for a dedicated account if teammates share it |
| `Timed out receiving message from renderer` on `get()`, blank page | a slow asset blocks the load event — keep `pageLoad.strategy=eager`; check asset timing with curl before blaming the test |
| "Login already failed in this run" | the first login failed; fix the cause, don't rerun in a loop |
| Every test re-logs in | `auth.checkPath` lands on a login URL or `auth.loginUrlPattern` too broad |
| Heal promoted the wrong element | edit the candidates by hand; make the primary more specific |
| Bug test SKIPPED "API pre-check …" / "token not found" | `api.tokenScript` / `api.headers` wrong — list `Object.keys(localStorage)` after login, pin the key; not a verdict on the bug |
| Bug test SKIPPED "Inconclusive: control …" | the async engine didn't run the control in time — rerun later; not a pass |
| Tests pass locally, flaky in suite | shared data between tests; give each test its own "QA …" records |
