# Locators and self-healing

## Shape of `locators.json`
```json
{
  "RuleEditorPage": {
    "saveAndActivateButton": {
      "description": "'Save & Activate' in the editor footer",
      "candidates": [
        { "by": "role", "value": "button", "name": "Save & Activate" },
        { "by": "testId", "value": "save-activate" },
        { "by": "xpath", "value": "//button[contains(.,'Activate') and contains(.,'Save')]" }
      ]
    }
  }
}
```
Section = page-object class simple name. Key = what the page object passes to `click("…")`.
`description` matters: when a locator breaks, it tells the next session what the element *is*.

## Strategies (`by`)
| by | value / name | Becomes |
|---|---|---|
| `role` | ARIA role + accessible `name` (`"exact": false` = contains) | XPath over `@role` and native tags (button, a[href], input types, select, h1–h6, tr/td, option, dialog, fieldset = group); name matches text, aria-label, title, value, placeholder, `<label for>`, aria-labelledby, `<legend>` |
| `testId` | data-testid | `[data-testid="…"]` |
| `id` / `name` | | By.id / By.name |
| `ariaLabel` / `placeholder` | | attribute CSS |
| `text` / `partialText` | visible text of the element's own text node | XPath `text()` match |
| `css` / `xpath` | raw selector | as is |

## Ranking — put 2–3 candidates of *different* kinds, most stable first
1. `testId`, stable `id` (no generated digits like `:r1a:` or `field-1234`).
2. `role` + name — survives restyling and DOM reshuffles; matches playwright-cli snapshots exactly
   (`button "New Rule"` → `{"by":"role","value":"button","name":"New Rule"}`).
3. `ariaLabel`, `placeholder`, `name`.
4. Text / scoped XPath anchored on stable text (`//button[@aria-label='Remove {0}']/..//input`).
5. CSS on classes — last resort; utility classes (Tailwind) and hashed classes change often.

Two candidates that fail together (e.g. same id in id and css form) don't add resilience.

## Parameterised keys
Use `{0}`, `{1}` in value/name and pass arguments: `click("triggerButton", "Field Changed")`,
`el("selectButton", 2)` for `(//button[normalize-space(.)='Select'])[{0}]`. Parameterised keys heal
by candidate order only (no fingerprint, since each argument is a different element).

## Hidden elements
Matches must be displayed. For hidden inputs, toasts read after fading, etc., set `"allowHidden": true`.

## How healing works (SelfHealingLocator)
1. Poll all candidates until `timeout.seconds` (default 20). The first candidate that matches wins.
2. A fallback is trusted only after the primary has failed for `healing.graceMs` (2.5 s) and a
   re-check of the primary still fails — so a slow page does not "heal" a healthy locator.
   The winner is moved to the top of the list (the old primary is kept below it) and `lastHeal`
   records when and why. Event `HEALED`.
3. If every candidate fails and the element has a stored `fingerprint` (tag, id, text, aria-label,
   role, classes, parent text — captured automatically on first success), elements with the same
   tag are scored; at ≥ `healing.fingerprintThreshold` (0.6) the best one is used and a new
   candidate built from its most stable attribute is added on top. Event `FINGERPRINT`.
4. Otherwise `NoSuchElementException("[self-healing] BROKEN …")` naming everything tried. Event `BROKEN`.

All events go to `target/healing/healing-report.json`, the console and the Allure step.
`healing.autoUpdate=false` keeps healing at runtime but stops writing `locators.json`.

## After a run
- Review heals with `git diff src/test/resources/features/*/locators.json`. A heal onto the wrong
  element (e.g. a different "Save") shows up as a test failure further on; fix by editing the
  candidate list by hand.
- BROKEN: open the page (playwright-cli snapshot), find the element, add 2–3 new candidates,
  rerun only the affected test (`-Dtest=Class#method`).
