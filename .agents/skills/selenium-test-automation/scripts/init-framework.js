#!/usr/bin/env node
// Creates the Selenium + TestNG + Allure framework (self-healing locators) in a target folder.
// Never overwrites an existing file unless --force; prints what it created and what it kept.
//
// node init-framework.js --target <dir> --base-url <url> [--browser edge|chrome|firefox]
//        [--credentials-file <path relative to target>] [--account <label or email>]
//        [--issue-url <url prefix for bug ids, e.g. https://plane.example/browse/>] [--force]
const fs = require('fs');
const path = require('path');

const args = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  if (!argv[i].startsWith('--')) continue;
  const k = argv[i].slice(2);
  args[k] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
}
if (!args.target || !args['base-url']) {
  console.error('usage: node init-framework.js --target <dir> --base-url <url> [--browser edge] [--credentials-file f] [--account a] [--issue-url u] [--force]');
  process.exit(2);
}

const SRC = path.join(__dirname, '..', 'assets', 'framework');
const DEST = path.resolve(args.target);
const replace = {
  __BASE_URL__: args['base-url'].replace(/\/$/, ''),
  __BROWSER__: args.browser || 'edge',
  __CREDENTIALS_FILE__: args['credentials-file'] || '',
  __ACCOUNT__: args.account || '',
  __ISSUE_URL__: args['issue-url'] || '',
};
const created = [], kept = [];

function copyDir(src, dest) {
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    // the healing self-test rewrites this file at run time; never ship a mutated copy
    if (e.isDirectory() && e.name === 'target') continue;
    if (e.isDirectory() && s.endsWith(path.join('resources', 'features', 'selftest'))) continue;
    let name = e.name === 'gitignore.txt' ? '.gitignore' : e.name;
    const d = path.join(dest, name);
    if (e.isDirectory()) { fs.mkdirSync(d, { recursive: true }); copyDir(s, d); continue; }
    if (fs.existsSync(d) && !args.force) {
      if (name === '.gitignore') mergeGitignore(s, d); else kept.push(path.relative(DEST, d));
      continue;
    }
    let buf = fs.readFileSync(s);
    if (/\.(properties|xml|md|json|java|txt)$/.test(name) || name === '.gitignore') {
      let t = buf.toString('utf8');
      for (const [k, v] of Object.entries(replace)) t = t.split(k).join(v);
      buf = Buffer.from(t, 'utf8');
    }
    fs.writeFileSync(d, buf);
    if (name === 'mvnw') fs.chmodSync(d, 0o755);
    created.push(path.relative(DEST, d));
  }
}

function mergeGitignore(s, d) {
  const have = new Set(fs.readFileSync(d, 'utf8').split(/\r?\n/).map(x => x.trim()));
  const add = fs.readFileSync(s, 'utf8').split(/\r?\n/).filter(x => x.trim() && !have.has(x.trim()));
  if (add.length) { fs.appendFileSync(d, '\n' + add.join('\n') + '\n'); created.push('.gitignore (+' + add.length + ' lines)'); }
  else kept.push('.gitignore');
}

fs.mkdirSync(DEST, { recursive: true });
copyDir(SRC, DEST);
fs.mkdirSync(path.join(DEST, 'src', 'test', 'java', 'qa', 'features'), { recursive: true });
console.log(`Framework at ${DEST}`);
console.log(`created ${created.length} file(s)` + (created.length ? ':\n  ' + created.join('\n  ') : ''));
if (kept.length) console.log(`kept ${kept.length} existing file(s) (use --force to overwrite):\n  ` + kept.join('\n  '));
console.log('\nNext: cd ' + DEST + ' && ./mvnw -q test -Dsuite=selftest -Dheadless=true   (proves self-healing offline)');
