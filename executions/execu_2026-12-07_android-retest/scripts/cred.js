// Types the email or password of one credentials row into the focused field via adb. Never prints the value.
// Usage: node cred.js "<row label>" email|password
const fs = require('fs'), { execFileSync } = require('child_process');
const ADB = 'C:/Users/Dell/AppData/Local/Android/Sdk/platform-tools/adb.exe';
const [label, what] = process.argv.slice(2);
const rows = fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/TAVI Desk Credentials.csv', 'utf8')
  .split(/\r?\n/).slice(1).filter(Boolean).map(l => l.split(','));
const r = rows.find(x => x[0] === label);
if (!r) { console.log('row not found'); process.exit(1); }
const val = (what === 'email' ? r[1] : r.slice(2).join(',')).trim();
// adb "input text" needs shell escaping; send 3 chars at a time (the emulator drops keys on long strings)
const esc = s => s.replace(/([\\'"`$&|;<>(){}\[\]*?!#~%^ ])/g, c => c === ' ' ? '%s' : '\\' + c);
for (let i = 0; i < val.length; i += 3) execFileSync(ADB, ['shell', 'input', 'text', esc(val.slice(i, i + 3))]);
console.log(what + ' typed, length ' + val.length);
