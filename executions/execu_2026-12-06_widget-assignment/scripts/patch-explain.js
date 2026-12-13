const fs = require('fs');
const rep = (f, a, b) => { const s = fs.readFileSync(f, 'utf8'); if (!s.includes(a)) throw new Error(f + ': ' + a.slice(0, 60)); fs.writeFileSync(f, s.replace(a, b)); };
const B = 'build-report.js', T = 'report-template.html';
if (!fs.readFileSync(B, 'utf8').includes('explain.js')) rep(B, 'const cnt = {};', "const EX = require('./explain.js'); cases.forEach(c => { if (EX[c.id]) c.x = EX[c.id]; });\nconst cnt = {};");
rep(T, '<h3 id="desk-cases">Desk cases</h3>', '<h3 id="desk-why">Why these Desk cases did not pass</h3>\n<div id="why-Desk" class="why"></div>\n<h3 id="desk-cases">Desk cases</h3>');
rep(T, '<h3 id="omni-cases">Omnichannel cases</h3>', '<h3 id="omni-why">Why these Omnichannel cases did not pass</h3>\n<div id="why-Omnichannel" class="why"></div>\n<h3 id="omni-cases">Omnichannel cases</h3>');
rep(T, '.note{', '.why{display:grid;gap:14px;margin:10px 0 8px}.wcard{border:1px solid var(--line);border-left:4px solid var(--line);border-radius:10px;padding:14px 16px}.wcard.s-Fail{border-left-color:var(--red)}.wcard.s-Partial{border-left-color:var(--amber)}.wcard h4{margin:0 0 8px;font:600 16px/1.3 Inter,sans-serif}.wcard dl{display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:4px 12px;margin:0;font-size:15px}.wcard dt{color:var(--mut)}.wcard dd{margin:0}.xp{display:grid;gap:4px}.xp b{font-weight:600}@media(max-width:600px){.wcard dl{grid-template-columns:minmax(0,1fr)}.wcard dd{margin-bottom:6px}}\n.note{');
rep(T, 'const F=[[', 'const LBL=["Setup","What happened","Why","Next"];const ORD={Fail:0,Partial:1,Blocked:2,"Not run":3};\n' +
  'for(const app of APPS){const w=CASES.filter(c=>c.a===app&&c.x).sort((a,b)=>ORD[a.s]-ORD[b.s]);document.getElementById("why-"+app).innerHTML=w.map(c=>`<article class="wcard s-${esc(c.s)}" id="why-${esc(c.id)}"><h4>${esc(c.id)} · ${esc(c.t)} <span class="tag s-${esc(c.s)}">${esc(c.s)}</span></h4><dl>${c.x.map((t,i)=>`<dt>${LBL[i]}</dt><dd>${esc(t)}</dd>`).join("")}</dl></article>`).join("")||"<p>All cases passed.</p>"}\nconst F=[[');
rep(T, '<td>${esc(c.n)}</td></tr>`', '<td>${c.x?`<div class="xp"><span><b>What happened:</b> ${esc(c.x[1])}</span><span><b>Why:</b> ${esc(c.x[2])}</span><span><b>Next:</b> ${esc(c.x[3])}</span></div>`:esc(c.n)}</td></tr>`');
rep(T, '<a href="#desk-cases">Desk cases</a>', '<a href="#desk-why">Desk: why not passed</a><a href="#desk-cases">Desk cases</a>');
rep(T, '<a href="#omni-cases">Omnichannel cases</a>', '<a href="#omni-why">Omnichannel: why not passed</a><a href="#omni-cases">Omnichannel cases</a>');
console.log('patched');
