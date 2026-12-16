const fs=require('fs');const [p,dp]=process.argv.slice(2);let s=fs.readFileSync(p,'utf8');const md=fs.readFileSync(dp,'utf8');
// parse drafts
const secs=[];let cur=null;for(const line of md.split('\n')){const m=line.match(/^## (.+)$/);if(m){cur={h:m[1].trim(),lines:[]};secs.push(cur);continue}if(/^(#|---)/.test(line)){cur=null;continue}if(cur&&line.trim())cur.lines.push(line.trim())}
const D=secs.map(x=>{const id=(x.h.match(/^NEW (\d+)/)?'new-'+x.h.match(/^NEW (\d+)/)[1]:'c-'+(x.h.match(/NDC-\d+|Jam \w+/g)||['x']).join('-').toLowerCase().replace(/\s+/g,'-'));const t=x.lines.find(l=>/^Title:/.test(l));return {id,head:x.h,title:t?t.replace(/^Title:\s*/,''):'',body:x.lines.filter(l=>!/^Title:/.test(l))}});
const a=s.indexOf('const R=['),b=s.indexOf('\n];',a)+3;const R=eval(s.slice(a+8,b-1));
const M=[[/^Add a note|timeline|Move a deal|blueprint and which moves|records of a saved custom view|shared custom view/,'NEW 6'],[/^Create a task|Complete or reschedule a task|calendar|open activities|Work Queue item/,'NEW 4'],
[/^Create or change an action in the actions|Create or change an approval|Create or change a review|Create or change a scoring/,'NDC-3317 comment · NEW 1'],[/^Create an assignment rule/,'NDC-3342 comment'],[/^Create or change a blueprint/,'NDC-3250 comment · NEW 1'],[/^Change an assignment rule|Change an existing workflow rule|Change a ticket workflow rule/,'NEW 1'],[/^Create a workflow rule/,'NDC-3317 comment · NEW 1'],
[/^Pick-list values|Lead conversion mapping|Explain field permissions|Business hours, shifts|Company profile|Departments, teams, agents|Ticket templates, snippets|Support plans/,'NEW 7'],[/^Summarise a dashboard/,'NEW 8'],
[/^Change status, priority|Assign or reassign a ticket|Explain why a ticket/,'NEW 5'],[/^Tasks, calls and events/,'NEW 5'],[/^Create a ticket workflow rule|Create or change an assignment rule \(direct|Create or change a ticket blueprint/,'NDC-3317 comment'],[/^Switch a ticket workflow rule/,'NEW 2'],[/How many times a rule ran|assignment rule assigned; approvals/,'NEW 3']];
for(const r of R){let t='';for(const [re,v] of M)if(re.test(r[2])&&!(r[0]==='Desk'&&/^Tasks, calls/.test(r[2])&&v!=='NEW 5')){t=v;break}
 if(!t&&r[4]==='gap')t='NEW 8';if(!t&&/fail|part/.test(r[4])){const n=(r[5].match(/NDC-\d+/g)||[]);t=n.length?n.join(', '):(/not checked|not verified/.test(r[5])?'Not verified':'')}
 if(!t&&r[4]==='new')t='Owner run pending';if(r[0]==='Omnichannel'&&/^Routing rules/.test(r[2]))t='Owner run pending';if(/Read related records/.test(r[2]))t='Not verified';r[6]=t||'—';}
s=s.slice(0,a)+'const R=[\n'+R.map(r=>JSON.stringify(r)).join(',\n')+'\n];\nconst DR='+JSON.stringify(D)+';'+s.slice(b);
// table: add Ticket column
s=s.replace('<th>Last result</th><th>Evidence</th></tr>','<th>Last result</th><th>Evidence</th><th>Ticket or draft</th></tr>');
s=s.replace('<td class="how">${esc(r[5])}</td></tr>`','<td class="how">${esc(r[5])}</td><td>${tk(r[6])}</td></tr>`');
s=s.replace('const save=()=>','const tk=t=>esc(t).replace(/NEW (\\d+)/g,(m,n)=>`<a href="#draft-new-${n}">${m}</a>`);\nconst save=()=>');
s=s.replace("on.map(r=>`- ${r[0]} / ${r[2]} [${S[r[4]][0]}]`)","on.map(r=>`- ${r[0]} / ${r[2]} [${S[r[4]][0]}] ${r[6]&&r[6]!=='—'?'('+r[6]+')':''}`)");
// drafts section
const sec=`<h2 id="drafts">Draft tickets and comments (not filed)</h2>
<p>Every failing or partial row above points to one of these drafts or to a ticket that is already open. Nothing here has been filed or posted. Each draft states that Tia acts only within the permissions of the person using it.</p>
<div id="dl"></div>`;
s=s.replace('<h2>What the results mean</h2>',sec+'\n<h2>What the results mean</h2>');
s=s.replace('draw();\n}\n</script>',`$('#dl').innerHTML=DR.map(d=>'<details class="dr" id="draft-'+d.id+'"><summary><b>'+esc(d.head)+'</b>'+(d.title?'<br><span class="how">'+esc(d.title)+'</span>':'')+'</summary>'+d.body.map(l=>{const m=l.match(/^([A-Z][A-Za-z ]{2,30}):\\s(.*)$/);return '<p>'+(m?'<b>'+esc(m[1])+':</b> '+esc(m[2]):esc(l))+'</p>'}).join('')+'<button class="alt cp" data-id="'+d.id+'">Copy this draft</button></details>').join('');
$('#dl').addEventListener('click',async e=>{const b=e.target.closest('.cp');if(!b)return;const d=DR.find(x=>x.id===b.dataset.id);const t=(d.title?'Title: '+d.title+'\\n':'')+d.body.join('\\n');try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(err){b.textContent='Copy blocked: select the text'}});
const openHash=()=>{const el=location.hash&&document.getElementById(location.hash.slice(1));if(el&&el.tagName==='DETAILS'){el.open=true;el.scrollIntoView()}};addEventListener('hashchange',openHash);
draw();openHash();
}
</script>`);
s=s.replace('pre{overflow-x:auto','details.dr{border-top:1px solid var(--rule);padding:10px 0}details.dr summary{cursor:pointer;min-height:44px;padding:6px 0}details.dr p{max-width:none;font-size:15px}\npre{overflow-x:auto');
s=s.replace('<p class="lede"><b>Rule for every row:','<p class="lede"><a href="#drafts">Jump to the draft tickets</a></p>\n<p class="lede"><b>Rule for every row:');
fs.writeFileSync(p,s);console.log('drafts',D.length,D.map(d=>d.id).join(' '));const c={};R.forEach(r=>c[r[6]]=(c[r[6]]||0)+1);console.log(JSON.stringify(c));
