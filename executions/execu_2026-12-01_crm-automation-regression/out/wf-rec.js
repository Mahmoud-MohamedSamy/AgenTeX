// node out/wf-rec.js <file.json>  -> appends {id, verdict, note, at, evidence} lines to out/results.jsonl (local only, no API)
const fs = require('fs'), path = require('path');
const RUN = path.resolve(__dirname, '..');
const list = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const at = new Date().toISOString().slice(0, 19);
for (const [id, verdict, note, ev] of list) fs.appendFileSync(path.join(RUN, 'out/results.jsonl'), JSON.stringify({ id, verdict, note, at, lane: 'WF', ...(ev ? { evidence: ev } : {}) }) + '\n');
console.log('recorded', list.length);
