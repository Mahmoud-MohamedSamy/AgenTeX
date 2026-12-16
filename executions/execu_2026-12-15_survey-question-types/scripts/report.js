// node report.js : assemble final report.html for the QA TAVI QT All Types run.
const fs = require('fs');
const OUT = __dirname + '/..';
const content = JSON.parse(fs.readFileSync(OUT + '/build/content-readback.json', 'utf8')).data;
const res = JSON.parse(fs.readFileSync(OUT + '/verify/results.json', 'utf8'));

const typeCount = {};
for (const p of content.pages) for (const q of p.questions) typeCount[q.type] = (typeCount[q.type] || 0) + 1;

const shot = (name, caption) => `
  <div class="shot"><img src="verify/${name}.png"><div class="cap">${caption}</div></div>`;

const checks = res.checks.map(c => `
  <tr><td style="width:70px"><span class="pill ${c.pass ? 'pass' : 'fail'}">${c.pass ? 'PASS' : 'FAIL'}</span></td>
  <td><b>${c.id}</b></td><td>${c.desc}</td><td>${c.observed || ''}</td></tr>`).join('\n');

const html = `<!doctype html><html><head><meta charset="utf-8"><title>QA TAVI QT All Types — report</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f6f9;color:#111827;font:15px/1.55 "Segoe UI",system-ui,sans-serif}
header{background:#111827;color:#fff;padding:28px 36px}.wrap{max-width:1180px;margin:0 auto;padding:24px 28px 48px}
h1{margin:6px 0;font-size:24px}h2{margin:0 0 14px;font-size:19px}section{background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:20px 24px;margin-bottom:20px}
table{width:100%;border-collapse:collapse;font-size:14px}th{background:#f9fafb;text-align:left;padding:8px 10px;border-bottom:1px solid #d1d5db}
td{padding:9px 10px;border-bottom:1px solid #e5e7eb;vertical-align:top}
.pill{display:inline-block;color:#fff;font-size:12px;font-weight:700;padding:2px 9px;border-radius:999px}
.pass{background:#16a34a}.fail{background:#dc2626}.note{background:#fffbeb;border:1px solid #f59e0b;border-left:5px solid #d97706;border-radius:8px;padding:12px 16px;margin-bottom:20px}
.shot{margin:14px 0 22px;border:1px solid #d1d5db;border-radius:8px;overflow:hidden;background:#fff}
.shot img{display:block;width:100%}.shot .cap{padding:9px 13px;font-size:13px;color:#374151;border-top:1px solid #e5e7eb;background:#f9fafb}
code{background:#f3f4f6;padding:1px 5px;border-radius:4px}.muted{color:#6b7280;font-size:13px}
</style></head><body>
<header><div style="font-size:12px;letter-spacing:.12em;color:#93c5fd;font-weight:700">QA · TAVI SURVEYS</div>
<h1>QA TAVI QT All Types — all question types, validation &amp; logic</h1>
<p>staging-survey.taviportal.com (Anyware) · survey id <b>${content.survey_id}</b> · ${new Date().toISOString().slice(0, 10)} · owner: anyware-staging-owner</p></header>
<div class="wrap">
<div class="note"><b>Summary:</b> ${res.summary}</div>
<section><h2>1. What was built</h2>
<p><b>${content.pages.reduce((n, p) => n + p.questions.length, 0)} questions across ${content.pages.filter(p => p.kind === 'questions').length} survey pages</b>, one per enabled question type in the TAVI Survey builder (${Object.keys(typeCount).length} types), plus welcome, end and disqualification pages. Validation: required (+custom messages), number range, text length, multi-select min/max, date range, slider range. Logic: 2 display-logic rules, 1 answer-display-logic rule, 2 page-skip rules (disqualify &amp; end).</p>
<p class="muted">Full flow graph: <a href="flow.html">flow.html</a> / <a href="flow.svg">flow.svg</a>. Final content JSON: <code>build/content-readback.json</code>.</p>
</section>
<section><h2>2. Preview verification results</h2>
<table><thead><tr><th>Result</th><th>ID</th><th>Check</th><th>Observed</th></tr></thead><tbody>${checks}</tbody></table>
</section>
<section><h2>3. Evidence</h2>
${res.shots.map(s => shot(s[0], s[1])).join('\n')}
</section>
<section><h2>4. Notes & findings</h2>
<ul>${res.notes.map(n => `<li>${n}</li>`).join('\n')}</ul>
</section>
</div></body></html>`;

fs.writeFileSync(OUT + '/report.html', html);
console.log('report.html written');
