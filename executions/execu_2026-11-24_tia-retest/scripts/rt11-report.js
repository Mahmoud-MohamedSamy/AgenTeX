const fs=require('fs');const [mdp,capp,outp]=process.argv.slice(2);const md=fs.readFileSync(mdp,'utf8');const cs=fs.readFileSync(capp,'utf8');
const a=cs.indexOf('const R=[');const R=eval(cs.slice(a+8,cs.indexOf('\n];',a)+2));
const secs=[];let cur=null;for(const line of md.split('\n')){const m=line.match(/^## (.+)$/);if(m){cur={h:m[1].trim(),lines:[]};secs.push(cur);continue}if(/^(#|---)/.test(line)){cur=null;continue}if(cur&&line.trim())cur.lines.push(line.trim())}
const F=secs.map(x=>{const nm=x.h.match(/^NEW (\d+)/);const t=x.lines.find(l=>/^Title:/.test(l));const kv={};let last=null;for(const l of x.lines){const m=l.match(/^([A-Z][A-Za-z ]{2,30}):\s(.*)$/);if(m){last=m[1];kv[last]=(kv[last]?kv[last]+'\n':'')+m[2]}else if(last)kv[last]+='\n'+l;else{kv._=(kv._||'')+l+'\n'}}return {n:nm?+nm[1]:null,h:x.h,title:t?t.replace(/^Title:\s*/,''):'',kv,folded:/FOLDED/.test(x.h)}});
const NEW=F.filter(f=>f.n&&!f.folded).sort((a,b)=>a.n-b.n);const COM=F.filter(f=>!f.n&&/COMMENT|NO CHANGE/.test(f.h));const LEFT=F.find(f=>/Still to test/.test(f.h));
const PRI={1:'High',2:'High',3:'Medium',4:'High',5:'High',6:'Medium',7:'Medium',9:'High',10:'High',11:'Medium',12:'High'};
const rowsFor=n=>R.filter(r=>String(r[6]).includes('NEW '+n)).length;
const c={};R.forEach(r=>c[r[4]]=(c[r[4]]||0)+1);const apps=[...new Set(R.map(r=>r[0]))];const per=apps.map(ap=>{const x={ap,n:0};R.filter(r=>r[0]===ap).forEach(r=>{x.n++;x[r[4]]=(x[r[4]]||0)+1});return x});
const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const para=t=>esc(t).replace(/\n/g,'<br>');
const COL={ok:'var(--ok)',part:'var(--part)',fail:'var(--fail)',gap:'var(--gap)'};const LBL={ok:'Works',part:'Partly',fail:'Fails',gap:'No way today'};
const bar=x=>`<div class="bar"><b>${esc(x.ap)} · ${x.n}</b><div class="track">${['ok','part','fail','gap'].map(k=>x[k]?`<span title="${LBL[k]}: ${x[k]}" style="width:${x[k]/x.n*100}%;background:${COL[k]}"></span>`:'').join('')}</div></div>`;
const order=['Summary','Steps to reproduce','Expected result','Actual result','Scope','Must include','Current state','Acceptance','Reference','Child tickets','Account','Test cases','Environment','Related'];
const detail=f=>`<article id="new-${f.n}"><h3>NEW ${f.n} · ${esc(f.title)}</h3><p class="meta">${esc(f.h.replace(/^NEW \d+ — /,''))} · suggested priority ${PRI[f.n]||'Medium'} · ${rowsFor(f.n)||'—'} checklist rows</p>${order.filter(k=>f.kv[k]).map(k=>`<p><b>${k}:</b> ${para(f.kv[k])}</p>`).join('')}${f.kv._?`<p>${para(f.kv._)}</p>`:''}${Object.keys(f.kv).filter(k=>!order.includes(k)&&k!=='_'&&k!=='Title').map(k=>`<p><b>${esc(k)}:</b> ${para(f.kv[k])}</p>`).join('')}</article>`;
const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tia findings, 13 Dec 2026</title>
<meta name="claude:search" content="A test report on the Tia assistant in TAVI CRM, Desk and Omnichannel. It opens with the conclusion and key figures, then lists each finding with steps, expected and actual results, the comments for existing tickets, the test method and what is left. Reads like a ruled bulletin with bar charts per app.">
<link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#0d1416);--ink:light-dark(#14161a,#e6ecee);--mute:light-dark(#5b6168,#9aa6ab);--rule:light-dark(#dfe3e6,#23312f);--teal:light-dark(#0b5d63,#5fc0c6);--panel:light-dark(#f3f6f7,#13201f);--ok:light-dark(#1d7a46,#5cc98b);--part:light-dark(#a86300,#f0b45a);--fail:light-dark(#b3261e,#ff8a80);--gap:light-dark(#4a4f57,#aab3b8)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;overflow-x:clip}
main{max-width:1240px;margin:0 auto;padding:28px 20px 60px}h1{font:400 clamp(30px,5vw,48px)/1.05 "Libre Caslon Text",Georgia,serif;margin:0 0 14px}
h2{font:400 26px/1.2 "Libre Caslon Text",Georgia,serif;margin:40px 0 10px;border-top:2px solid var(--ink);padding-top:12px}h3{font-size:18px;margin:0 0 4px}
p{max-width:75ch;margin:0 0 10px}.lede{font-size:17px}.meta{color:var(--mute);font-size:14px}a{color:var(--teal)}
.top{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:28px}@media(max-width:820px){.top{grid-template-columns:minmax(0,1fr)}}
.figs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:16px 0}.figs div{border-top:3px solid;padding-top:6px}.figs b{display:block;font:400 34px/1 "Libre Caslon Text",Georgia,serif}.figs span{font-size:14px;color:var(--mute)}
.bars{display:grid;gap:12px}.bar b{display:block;font-weight:600;font-size:14px;margin-bottom:3px}.track{display:flex;height:22px;border-radius:3px;overflow:hidden;background:var(--panel)}.track span{height:100%}
.legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--mute);margin-top:8px}.dot{display:inline-block;width:10px;height:10px;border-radius:2px;margin-inline-end:5px}
.scroll{overflow-x:auto;margin:8px 0 0;scroll-padding:0}.nav{display:flex;gap:16px;white-space:nowrap;border-bottom:1px solid var(--rule);padding:8px 0;font-size:14px}
table{width:100%;border-collapse:collapse;font-size:15px}th{text-align:start;font-size:13px;color:var(--mute);font-weight:600;border-bottom:1px solid var(--ink);padding:8px 6px}td{border-bottom:1px solid var(--rule);padding:9px 6px;vertical-align:top}
article{border-top:1px solid var(--rule);padding:16px 0}article p{font-size:15px;max-width:90ch}
.rule{background:var(--panel);padding:12px 14px;border-inline-start:4px solid var(--teal)}
@media(max-width:600px){table{font-size:13px}.stack thead{display:none}.stack tr{display:grid;padding-block:10px}.stack td{display:flow-root;border:0;padding:3px 0;padding-inline-start:8em;text-align:start}.stack td::before{content:attr(data-l);float:inline-start;width:7.5em;margin-inline-start:-8em;white-space:normal}.stack td:empty{display:none}.figs{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style><script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script></head><body><main>
<h1>Tia fully does ${c.ok} of the ${R.length} things a user can do; 11 new bugs and a parent ticket are drafted</h1>
<div class="top"><div>
<p class="lede">We tested Tia, the assistant in TAVI CRM, Desk, Omnichannel and Analytics, against everything a user can do in those apps (9 and 13 Dec 2026, NDC-Staging). Tia stays inside each user's permissions: no test showed it reaching data or actions the user is not allowed. The problem is the other way: it often fails to do what the user <em>is</em> allowed to do, and for ${c.gap} actions it has no way at all.</p>
<p><b>What to do:</b> file the parent ticket NEW 12 with NEW 1–7 and NEW 9–11 under it, post the comments on 8 existing tickets, and run the last 3 setup cards with the Owner after the daily Tia allowance resets.</p>
<div class="figs"><div style="border-color:var(--ok)"><b>${c.ok}</b><span>work</span></div><div style="border-color:var(--part)"><b>${c.part}</b><span>partly work</span></div><div style="border-color:var(--fail)"><b>${c.fail}</b><span>fail</span></div><div style="border-color:var(--gap)"><b>${c.gap}</b><span>no Tia tool</span></div></div>
<p class="rule"><b>Rule behind every finding:</b> Tia acts as the person using it, with exactly that person's permissions. It sees and does what they can, nothing more, and changes anything only after they confirm a card.</p>
</div><div><div class="bars">${per.map(bar).join('')}</div><div class="legend">${Object.keys(COL).map(k=>`<span><i class="dot" style="background:${COL[k]}"></i>${LBL[k]}</span>`).join('')}</div>
<p class="meta" style="margin-top:10px">Full checklist with evidence per row: <a href="https://claude.ai/artifact/FKYyWL7UrXCwMiMYPUCW7z">What Tia should be able to do</a></p></div></div>
<div class="scroll"><nav class="nav"><a href="#findings">New findings</a><a href="#existing">Existing tickets</a><a href="#details">Details</a><a href="#method">How it was tested</a><a href="#left">What is left</a></nav></div>
<h2 id="findings">New findings (drafts, not filed)</h2>
<table class="stack"><thead><tr><th>Draft</th><th>Finding</th><th>Suggested priority</th><th>Checklist rows</th></tr></thead><tbody>
${NEW.map(f=>`<tr><td><a href="#new-${f.n}">NEW ${f.n}</a></td><td>${esc(f.title)}</td><td>${PRI[f.n]||'Medium'}</td><td>${f.n===12?R.length+' (all)':rowsFor(f.n)||'—'}</td></tr>`).join('')}
</tbody></table>
<p class="meta">NEW 8 (the actions with no Tia tool) is folded into NEW 12.</p>
<h2 id="existing">Comments for existing tickets (not posted)</h2>
<table class="stack"><thead><tr><th>Ticket</th><th>Comment</th></tr></thead><tbody>
${COM.map(f=>`<tr><td>${esc(f.h.replace(/^(COMMENT|NO CHANGE) — /,''))}</td><td>${para((f.kv._||'')+Object.entries(f.kv).filter(([k])=>k!=='_').map(([k,v])=>k+': '+v).join('\n'))}</td></tr>`).join('')}
</tbody></table>
<h2 id="details">Details of each new finding</h2>
${NEW.map(detail).join('')}
<h2 id="method">How it was tested</h2>
<p>NDC-Staging (staging-crm, staging-desk, staging-omnichannel.taviportal.com), 9 Dec and 13 Dec 2026, through the Tia chat API (the same calls the Tia panel makes). Tia was found switched off for the workspace on 13 Dec; with approval it was switched on only for each test run and switched off again after each one (it is off now).</p>
<p>Accounts: the Owner; Mahmoud Mohamed (CRM profile User with reporting and user-invite permissions, Desk Administrator); mahmoud.mahamed1515 (CRM Manager); Mahmoud TAVI, Dev Team 2, QA Team 1 and Customer Experience Specialists 1 (Desk Administrator); Customer Experience Specialists 2 (Desk Agent, who cannot use Tia). Each answer was checked against what the API shows that same user. Cards on real setup items were rejected; only QA test items were confirmed, and all were deleted afterwards along with every test chat.</p>
<p>Tia allows each person at most 10 "strong steps" a day; this cannot be raised (the setting refuses values above 10). The Owner reached it early on 13 Dec, so part of the work was moved to other accounts with the right permissions.</p>
<h2 id="left">What is left</h2>
<p>${para(LEFT?(LEFT.kv._||Object.values(LEFT.kv).join(' ')):'')}</p>
</main></body></html>`;
fs.writeFileSync(outp,html);console.log('new',NEW.map(f=>f.n).join(','),'comments',COM.length,'bytes',html.length);
