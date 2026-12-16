#!/usr/bin/env node
// Creates (or extends) the standard file set for one feature. Idempotent: existing files are never
// overwritten; new pages are added as new classes and new sections in locators.json.
//
// node scaffold-feature.js --root <framework dir> --feature <name> --title "<Human title>"
//        --pages ListPage,EditorPage [--app "TAVI Desk"] [--reference "Zoho Desk"] [--prefix WFR]
//
// <name> becomes the Java package qa.features.<name> and the resource folder features/<name>/,
// so keep it lowercase letters/digits (e.g. deskworkflowrules).
const fs = require('fs');
const path = require('path');

const a = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) if (argv[i].startsWith('--')) a[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
if (!a.root || !a.feature) { console.error('usage: --root <dir> --feature <name> --title "..." --pages A,B [--prefix ID]'); process.exit(2); }

const feature = a.feature.toLowerCase();
if (!/^[a-z][a-z0-9]*$/.test(feature)) { console.error('feature must be lowercase letters/digits, e.g. deskworkflowrules'); process.exit(2); }
const Pascal = (a.class || feature.replace(/^./, c => c.toUpperCase()));
const title = a.title || feature;
const prefix = a.prefix || feature.slice(0, 3).toUpperCase();
const pages = (a.pages || '').split(',').map(s => s.trim()).filter(Boolean).map(p => (p.endsWith('Page') ? p : p + 'Page'));
const today = new Date().toISOString().slice(0, 10);

const root = path.resolve(a.root);
const mainDir = path.join(root, 'src/main/java/qa/features', feature);
const testDir = path.join(root, 'src/test/java/qa/features', feature);
const resDir = path.join(root, 'src/test/resources/features', feature);
const made = [], kept = [];

function write(file, content) {
  if (fs.existsSync(file)) { kept.push(path.relative(root, file)); return; }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.replace(/^\n/, ''), 'utf8');
  made.push(path.relative(root, file));
}

write(path.join(mainDir, `${Pascal}Feature.java`), `
package qa.features.${feature};

/** Constants shared by the ${title} pages, API helper and tests. */
public final class ${Pascal}Feature {
    /** Folder name under src/test/resources/features/ and the locators.json owner. */
    public static final String NAME = "${feature}";

    private ${Pascal}Feature() {
    }

    // Paths, module ids and other stable values discovered while exploring go here, e.g.:
    // public static final String LIST_PATH = "/settings/...";
}
`);

for (const p of pages) {
  write(path.join(mainDir, 'pages', `${p}.java`), `
package qa.features.${feature}.pages;

import qa.core.base.BasePage;
import qa.features.${feature}.${Pascal}Feature;

/**
 * ${p.replace(/Page$/, '').replace(/([a-z])([A-Z])/g, '$1 $2')} — ${title}.
 * Element keys live in src/test/resources/features/${feature}/locators.json under "${p}".
 * Methods are user intentions (createRule, openRow), not raw clicks; tests never touch locators.
 */
public class ${p} extends BasePage {

    public ${p}() {
        super(${Pascal}Feature.NAME);
    }
}
`);
}

write(path.join(mainDir, `${Pascal}Api.java`), `
package qa.features.${feature};

import io.restassured.response.Response;
import qa.core.api.ApiClient;

/** API calls for ${title}: seed and clean up test data, and check what the UI saved. */
public class ${Pascal}Api extends ApiClient {
    // public Response list() { return get("/..."); }
    // Tests that read results or clean up through this class: call requireAuth("/<cheap GET>") first,
    // and read results with ok(response, "what") so a 401/empty read can never look like a pass.
}
`);

write(path.join(testDir, `${Pascal}SmokeTest.java`), `
package qa.features.${feature};

import org.testng.annotations.Test;
import qa.core.annotations.CaseId;
import qa.core.base.BaseTest;

/**
 * ${title} — tests. Groups: "smoke", "regression", and the bug id (e.g. "NDC-1234") for bug retests,
 * so "-Dtags=NDC-1234" reruns exactly that bug. @CaseId links the spec case.
 */
public class ${Pascal}SmokeTest extends BaseTest {

    // @Test(groups = {"smoke", "regression"}, description = "...")
    // @CaseId("${prefix}-001")
    // public void listPageLoads() { ... }
}
`);

// locators.json: create, or add sections for new pages
const locFile = path.join(resDir, 'locators.json');
if (fs.existsSync(locFile)) {
  const j = JSON.parse(fs.readFileSync(locFile, 'utf8'));
  let added = 0;
  for (const p of pages) if (!j[p]) { j[p] = {}; added++; }
  if (added) { fs.writeFileSync(locFile, JSON.stringify(j, null, 2) + '\n'); made.push(`${path.relative(root, locFile)} (+${added} page section(s))`); }
  else kept.push(path.relative(root, locFile));
} else {
  const j = {};
  for (const p of pages) j[p] = {};
  write(locFile, JSON.stringify(j, null, 2) + '\n');
}

write(path.join(resDir, 'testdata.json'), JSON.stringify({
  _note: 'Stable test data for ' + title + '. Prefix created records with "QA " so they are easy to find and clean up.',
  namePrefix: 'QA ',
}, null, 2) + '\n');

write(path.join(resDir, 'zoho', 'README.md'), `
# Reference screenshots (${a.reference || 'Zoho'})

One PNG per behaviour, captured live and read-only, named after what it shows
(e.g. \`triggers.png\`). Tests point at them with \`@ZohoRef("zoho/triggers.png")\`;
on failure the framework builds an "app vs reference" side-by-side image.
`);

write(path.join(resDir, 'feature-map.md'), `
# ${title} — feature map

> The memory of this feature. Read it before testing; update it after every run.
> App: ${a.app || '(app)'} · Reference product: ${a.reference || '(reference)'} · Created ${today}

## Where it lives
| What | Path / id |
|---|---|
| List page | |
| Editor / detail | |

## Pages and page objects
| Page object | Covers | Key elements |
|---|---|---|
${pages.map(p => `| \`${p}\` | | |`).join('\n')}

## Flows (step by step, as the UI really behaves)
1.

## API
| Method | Path | Used for |
|---|---|---|

## Traps and workarounds
-

## Test inventory
| Case | Test method | Groups (bugs) | Last result |
|---|---|---|---|

## Open bugs covered
| Bug | Test | Status at last run |
|---|---|---|

## Run history
| Date | Scope | Passed | Failed | Healed | Notes |
|---|---|---|---|---|---|
`);

console.log(`feature ${feature} (${title}) in ${root}`);
console.log(`created ${made.length}:` + (made.length ? '\n  ' + made.join('\n  ') : ''));
if (kept.length) console.log(`kept ${kept.length} existing:\n  ` + kept.join('\n  '));
