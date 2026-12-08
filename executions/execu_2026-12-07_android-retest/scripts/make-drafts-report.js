// Builds drafts-report/index.html (+ copies evidence images) from plane-drafts.md
const fs = require('fs'), path = require('path');
const RUN = path.join(__dirname, '..');
const OUT = path.join(RUN, 'drafts-report');
fs.mkdirSync(path.join(OUT, 'evidence'), { recursive: true });
const md = fs.readFileSync(path.join(RUN, 'plane-drafts.md'), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const items = md.split(/\n## /).slice(1).map(sec => {
  const [head, ...body] = sec.replace(/\n---\s*$/, '').trim().split('\n');
  const parts = head.split(' · ').map(s => s.trim()); const id = parts[0]; const imgPart = parts.find(p => p.startsWith('image ')); const verdict = parts.slice(1).find(p => !p.startsWith('image ')) || '';
  const img = (imgPart || '').startsWith('image ') ? imgPart.slice(6).trim() : '';
  const text = body.filter(l => l.trim() && l.trim() !== '---').join('\n');
  let kind = /FAIL/.test(verdict) ? 'fail' : /PARTIAL/.test(verdict) ? 'partial' : /PASS/.test(verdict) ? 'pass' : 'new';
  if (id.startsWith('NEW')) kind = 'new';
  const action = /→ Done/.test(verdict) ? 'Comment + move to Done' : /→ Bug/.test(verdict) ? 'Comment + move to Bug' : kind === 'new' ? 'Create new work item' : 'Comment only (status unchanged)';
  const result = verdict.replace(/→.*$/, '').replace(/comment only/i, '').replace(/[()]/g, '').trim();
  if (img) fs.copyFileSync(path.join(RUN, 'evidence', img), path.join(OUT, 'evidence', img));
  return { id, result, action, img, text, kind };
});
const tickets = items.filter(i => i.kind !== 'new');
const n = k => tickets.filter(i => i.kind === k).length;
const lab = { pass: 'Pass', partial: 'Partly fixed', fail: 'Fail', new: 'New bug' };
const row = i => `<tr><td><a href="#${i.id.startsWith('NEW') ? 'new-bug' : i.id}">${esc(i.id.startsWith('NEW') ? 'New bug' : i.id)}</a></td><td><span class="tag ${i.kind}">${lab[i.kind]}</span></td><td>${esc(i.result)}</td><td>${esc(i.action)}</td><td>${i.img ? 'yes' : '—'}</td></tr>`;
const card = i => `<article class="card ${i.kind}" id="${i.id.startsWith('NEW') ? 'new-bug' : esc(i.id)}">
 <header><h3>${esc(i.id.startsWith('NEW') ? 'New bug (draft)' : i.id)}</h3><span class="tag ${i.kind}">${lab[i.kind]}</span><span class="act">${esc(i.action)}</span>
 <button class="copy" type="button">Copy text</button></header>
 <pre class="txt">${esc(i.text)}</pre>
 ${i.img ? `<figure><a href="evidence/${esc(i.img)}" target="_blank"><img src="evidence/${esc(i.img)}" alt="Evidence for ${esc(i.id)}" loading="lazy"></a><figcaption>Attachment: ${esc(i.img)} · click to open full size</figcaption></figure>` : '<p class="noimg">No image for this ticket.</p>'}
</article>`;
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Android retest Plane drafts</title>
<meta name="claude:search" content="A review page of draft Plane comments from a mobile app retest. Each ticket shows its result, the proposed status move, the comment text with a copy button and the evidence image. Looks like a QA test report with a summary table and ticket cards.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
/* VOICE: calm QA report, finding first, every draft readable and copyable
   IDEA: a test-run hand-off sheet: summary band, then one card per ticket like a Plane comment preview
   PICTURE: the score band with pass/partial/fail meter, then the evidence images themselves
   COLOUR and TYPE: sky #4fb3e8 band, ink #10223a, orange #ff7a1a accent; Outfit titles, Inter body
   LAYOUT: band with title + figures, sticky ticket links, table, cards stacked in one column */
:root{color-scheme:light dark;--bg:light-dark(#ffffff,#0b1726);--ink:light-dark(#10223a,#e8eef6);--mut:light-dark(#4b5d73,#9fb0c4);--line:light-dark(#dde5ee,#22344c);--card:light-dark(#f7fafc,#101f33);--sky:#4fb3e8;--or:#ff7a1a;--ok:light-dark(#1d8a43,#4cc47a);--pa:light-dark(#b86200,#f2a03d);--bad:light-dark(#c62a1f,#ff6b5e)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;overflow-x:clip}
.band{padding:clamp(28px,4vw,56px) max(5vw,16px)}
.top{background:var(--sky);color:#10223a}
.top h1{font:700 clamp(28px,4vw,44px)/1.08 Outfit,sans-serif;margin:0 0 10px;text-wrap:balance;max-width:24ch}
.top p{margin:0;max-width:70ch}
.figs{display:flex;flex-wrap:wrap;gap:12px 28px;margin-top:22px}
.fig b{display:block;font:700 clamp(30px,4vw,42px)/1 Outfit,sans-serif}.fig span{font-size:14px}
.meter{display:flex;height:14px;border-radius:7px;overflow:hidden;margin-top:18px;max-width:640px;background:#ffffff66}
.meter i{display:block}
.wrap{max-width:1240px;margin:0 auto}
nav.scroll{display:flex;gap:6px;overflow-x:auto;padding:10px max(5vw,16px);border-bottom:1px solid var(--line);background:var(--bg)}
nav.scroll a{flex:none;font-size:13px;color:var(--ink);text-decoration:none;padding:5px 9px;border:1px solid var(--line);border-radius:14px}
nav.scroll a:hover,nav.scroll a:focus-visible{border-color:var(--sky)}
@media(min-width:900px){nav.scroll{position:sticky;top:0;z-index:2}}
h2{font:600 24px/1.2 Outfit,sans-serif;margin:0 0 12px}
table{border-collapse:collapse;width:100%;font-size:14.5px}th,td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}th{font-weight:600;color:var(--mut)}
td a{color:var(--ink);font-weight:600}
.tag{display:inline-block;font-size:13px;font-weight:600;padding:2px 9px;border-radius:10px;white-space:nowrap;color:#fff}
.tag.pass{background:var(--ok)}.tag.partial{background:var(--pa)}.tag.fail{background:var(--bad)}.tag.new{background:var(--or)}
.note{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin:18px 0 0}
.card{border:1px solid var(--line);border-radius:12px;margin:0 0 22px;background:var(--card);overflow:hidden;scroll-margin-top:64px}
.card header{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:14px 16px;border-bottom:1px solid var(--line)}
.card h3{font:600 20px/1.2 Outfit,sans-serif;margin:0}
.act{font-size:14px;color:var(--mut)}
.copy{margin-left:auto;font:600 14px Inter,sans-serif;min-height:40px;padding:0 14px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}
.copy:focus-visible{outline:3px solid var(--sky);outline-offset:2px}
pre.txt{margin:0;padding:14px 16px;white-space:pre-wrap;font:14.5px/1.6 Inter,sans-serif;overflow-wrap:anywhere}
figure{margin:0;padding:0 16px 16px}figure img{max-width:100%;height:auto;border:1px solid var(--line);border-radius:8px;background:#fff;display:block}
figcaption,.noimg{font-size:13px;color:var(--mut);margin-top:6px}.noimg{padding:0 16px 16px;margin:0}
html{scroll-padding-top:72px}
@media(max-width:600px){table{font-size:13px}.stack thead{display:none}.stack tr{display:grid;padding-block:10px}.stack td{display:flow-root;border:0;padding:3px 0;padding-inline-start:8em;text-align:start}.stack td::before{content:attr(data-l);float:inline-start;width:7.5em;margin-inline-start:-8em;white-space:normal}.stack td:empty{display:none}.copy{margin-left:0}}
</style><script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script></head><body>
<section class="band top"><div class="wrap">
<h1>Android retest, 8 Dec: ${tickets.length} Plane comments and 1 new bug ready for review</h1>
<p>Tavi CRM Android 1.0.1 (build 9) from Google Play, Android 14 emulator, NDC. Draft only: nothing has been posted, moved or attached in Plane.</p>
<div class="figs"><div class="fig"><b>${n('pass')}</b><span>pass</span></div><div class="fig"><b>${n('partial')}</b><span>partly fixed</span></div><div class="fig"><b>${n('fail')}</b><span>fail</span></div><div class="fig"><b>${items.filter(i => i.img).length}</b><span>evidence images</span></div></div>
<div class="meter" aria-hidden="true"><i style="width:${n('pass') / tickets.length * 100}%;background:#1d8a43"></i><i style="width:${n('partial') / tickets.length * 100}%;background:#f2a03d"></i><i style="width:${n('fail') / tickets.length * 100}%;background:#c62a1f"></i></div>
</div></section>
<nav class="scroll" aria-label="Tickets"><a href="#summary">Summary</a>${items.map(i => `<a href="#${i.id.startsWith('NEW') ? 'new-bug' : i.id}">${esc(i.id.startsWith('NEW') ? 'New bug' : i.id)}</a>`).join('')}</nav>
<section class="band" id="summary"><div class="wrap">
<h2>Proposed actions</h2>
<table class="stack"><thead><tr><th>Ticket</th><th>Result</th><th>Detail</th><th>Proposed action</th><th>Image</th></tr></thead><tbody>${items.map(row).join('')}</tbody></table>
<div class="note"><b>Open before posting.</b> NDC-3125: which layout the Android account uses (if not Standard, the result is expected). Status moves: Android tickets move to Done or Bug; iOS tickets get a comment only, since their status reflects iOS. Clean-up: 5 deleted test records still in the CRM recycle bin; test files still on the emulator.</div>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap"><h2>Draft comments</h2>${items.map(card).join('')}</div></section>
<script>{document.addEventListener('click',async e=>{const b=e.target.closest('.copy');if(!b)return;const t=b.closest('.card').querySelector('.txt').textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(_){const r=document.createRange();r.selectNodeContents(b.closest('.card').querySelector('.txt'));const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected, press Ctrl+C'}setTimeout(()=>b.textContent='Copy text',2000)})}</script>
</body></html>`;
fs.writeFileSync(path.join(OUT, 'index.html'), html);
console.log('items', items.length, 'tickets', tickets.length, 'pass', n('pass'), 'partial', n('partial'), 'fail', n('fail'), 'images', items.filter(i => i.img).length);
console.log(items.map(i => i.id + ':' + i.kind + ':' + i.action).join('\n'));
