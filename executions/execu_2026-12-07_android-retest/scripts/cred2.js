// Types the NDC login (kept in the session scratchpad, never in the repo) into the focused field. Never prints it.
// Usage: node cred2.js email|password
const fs = require('fs'), { execFileSync } = require('child_process');
const ADB = 'C:/Users/Dell/AppData/Local/Android/Sdk/platform-tools/adb.exe';
const c = JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/s/313762531880/scratchpad/android/creds.json', 'utf8')).ndc;
const val = c[process.argv[2]];
const esc = s => s.replace(/([\\'"`$&|;<>(){}\[\]*?!#~%^ ])/g, ch => ch === ' ' ? '%s' : '\\' + ch);
for (let i = 0; i < val.length; i += 3) execFileSync(ADB, ['shell', 'input', 'text', esc(val.slice(i, i + 3))]);
console.log(process.argv[2] + ' typed, length ' + val.length);
