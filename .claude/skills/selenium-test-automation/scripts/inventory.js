#!/usr/bin/env node
// What already exists — read this before exploring anything.
//   node inventory.js --root <framework dir>                 → all features, one line each
//   node inventory.js --root <framework dir> --feature <f>   → pages + methods, locator keys,
//        tests with groups/case ids, last run results and healing events for that feature
const fs = require('fs');
const path = require('path');

const a = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) if (argv[i].startsWith('--')) a[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
const root = path.resolve(a.root || '.');
if (!fs.existsSync(path.join(root, 'pom.xml'))) { console.log(`NO FRAMEWORK at ${root} (no pom.xml) — run init-framework.js first.`); process.exit(0); }

const resRoot = path.join(root, 'src/test/resources/features');
const walk = d => !fs.existsSync(d) ? [] : fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const readJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } };
const summary = readJson(path.join(root, 'target/run-summary.json')) || [];
const healing = readJson(path.join(root, 'target/healing/healing-report.json')) || [];

function tests(feature) {
  return walk(path.join(root, 'src/test/java/qa/features', feature)).filter(f => f.endsWith('.java')).flatMap(f => {
    const src = fs.readFileSync(f, 'utf8');
    const cls = path.basename(f, '.java');
    const out = [];
    const re = /@Test\(([^)]*)\)([\s\S]*?)public\s+void\s+(\w+)/g;
    let m;
    while ((m = re.exec(src))) {
      const groups = (m[1].match(/groups\s*=\s*\{([^}]*)\}/) || m[1].match(/groups\s*=\s*("[^"]*")/) || [, ''])[1].replace(/"/g, '').split(',').map(s => s.trim()).filter(Boolean);
      const cases = (m[2].match(/@CaseId\(\{?([^)}]*)\}?\)/) || [, ''])[1].replace(/"/g, '').split(',').map(s => s.trim()).filter(Boolean);
      const desc = (m[1].match(/description\s*=\s*"([^"]*)"/) || [, ''])[1];
      out.push({ test: `${cls}.${m[3]}`, groups, cases, desc });
    }
    return out;
  });
}

const features = fs.existsSync(resRoot) ? fs.readdirSync(resRoot).filter(d => fs.statSync(path.join(resRoot, d)).isDirectory() && d !== 'selftest') : [];

if (!a.feature) {
  console.log(`Framework: ${root}`);
  if (!features.length) console.log('No features yet.');
  for (const f of features) {
    const loc = readJson(path.join(resRoot, f, 'locators.json')) || {};
    const keys = Object.values(loc).reduce((n, p) => n + Object.keys(p).length, 0);
    const t = tests(f);
    console.log(`- ${f}: ${Object.keys(loc).length} page(s), ${keys} locator(s), ${t.length} test(s), feature-map ${fs.existsSync(path.join(resRoot, f, 'feature-map.md')) ? 'yes' : 'NO'}`);
  }
  process.exit(0);
}

const f = a.feature.toLowerCase();
if (!features.includes(f)) { console.log(`Feature '${f}' does not exist yet. Existing: ${features.join(', ') || '(none)'} → scaffold it.`); process.exit(0); }

console.log(`# ${f}\n`);
console.log('## Page objects (public methods)');
for (const file of walk(path.join(root, 'src/main/java/qa/features', f)).filter(x => x.endsWith('.java'))) {
  const src = fs.readFileSync(file, 'utf8');
  const methods = [...src.matchAll(/public\s+(?!class|static final)[\w<>\[\], ]+\s+(\w+)\(([^)]*)\)/g)].map(m => `${m[1]}(${m[2].replace(/\s+/g, ' ')})`).filter(s => !/^[A-Z]/.test(s));
  console.log(`- ${path.relative(root, file)}${methods.length ? '\n    ' + methods.join('\n    ') : ''}`);
}

console.log('\n## Locators (key: candidates, last heal)');
const loc = readJson(path.join(resRoot, f, 'locators.json')) || {};
for (const [page, els] of Object.entries(loc)) {
  console.log(`- ${page}`);
  for (const [k, d] of Object.entries(els)) console.log(`    ${k}: ${d.candidates.length} candidate(s), top=${d.candidates[0] ? d.candidates[0].by + '=' + d.candidates[0].value + (d.candidates[0].name ? ' [' + d.candidates[0].name + ']' : '') : '-'}${d.lastHeal ? ' | healed ' + d.lastHeal.slice(0, 10) : ''}`);
}

console.log('\n## Tests');
const ts = tests(f);
const last = Object.fromEntries(summary.map(r => [r.test, r]));
for (const t of ts) {
  const r = last[t.test];
  console.log(`- ${t.test} [${t.groups.join(', ')}]${t.cases.length ? ' cases=' + t.cases.join(',') : ''}${r ? ' → ' + r.status + (r.error ? ': ' + r.error.split('\n')[0].slice(0, 140) : '') : ''}${t.desc ? '\n    ' + t.desc : ''}`);
}

const heals = healing.filter(h => h.feature === f);
if (heals.length) {
  console.log('\n## Healing events in the last run');
  for (const h of heals) console.log(`- ${h.status} ${h.element}: ${h.failed} → ${h.used || '(nothing)'}`);
}
const zoho = path.join(resRoot, f, 'zoho');
if (fs.existsSync(zoho)) console.log(`\n## Reference screenshots\n${fs.readdirSync(zoho).filter(x => x.endsWith('.png')).map(x => '- zoho/' + x).join('\n') || '(none)'}`);
console.log(`\nKnowledge: ${path.relative(root, path.join(resRoot, f, 'feature-map.md'))} — read it next.`);
