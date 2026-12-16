// Replace the Arabic diagrams in survey-app-explained-ar.html with English Mermaid diagrams (user asked: graphs in English).
const fs=require('fs');const f=process.argv[2];let h=fs.readFileSync(f,'utf8');
const cut=(startMark,endMark,rep)=>{const a=h.indexOf(startMark);if(a<0)throw 'nf '+startMark;const b=h.indexOf(endMark,a);if(b<0)throw 'nf end '+endMark;h=h.slice(0,a)+rep+h.slice(b+endMark.length);};
const pre=(code,label)=>`<div class="mm" dir="ltr" role="img" aria-label="${label}"><pre class="mermaid">\n${code}\n</pre></div>`;

// 1. object model: English graph, Arabic notes kept as a list under it
const model=`flowchart TD
  CO[Company<br/>plan, Access URL, locale,<br/>Sender Emails, Apps & Services] --> U[Users<br/>platform users]
  CO --> B[Brand<br/>own data, archived not deleted]
  U -. Profile per brand .-> B
  B --> TH[Themes / Templates / Tags]
  B --> S[Survey<br/>name, category, type, owner]
  S --> PG[Page]
  PG --> Q[Question]
  Q --> CH[Choice / row / column]
  S --> L[Logic, Variables,<br/>Settings, Theme, Translations]
  S --> C[Collector<br/>Public Link, Offline,<br/>Email Invites, Embed]
  C --> R[Response<br/>Completed or Partial]
  R --> A[Answers]
  S --> RP[Reports, Dashboard, Exports]
  S --> H[Hub: CRM, Desk, Omnichannel,<br/>Analytics, Automations]
  CO --> AU[Audit Log / Recycle Bin]`;
const treeStart=h.indexOf('<div class="tree">');const treeEnd=h.indexOf('</ul></div>',treeStart)+'</ul></div>'.length;
const notes=`<ul>
<li><b class="en">Company</b>: الحساب كله: بيانات الشركة، الخطة، الـ <span class="en">Access URL</span>، اللغة والتوقيت، إيميلات الإرسال، والربط مع التطبيقات.</li>
<li><b class="en">Users</b>: نفس يوزرز المنصة (مفيش تسجيل منفصل). كل يوزر ليه <span class="en">Profile</span> في كل <span class="en">Brand</span> هو عضو فيه.</li>
<li><b class="en">Brand</b>: مساحة شغل مستقلة (زي <span class="en">Department</span> في <span class="en">Zoho</span>). داتا كل <span class="en">brand</span> مقفولة عليه، وليه <span class="en">Themes</span> و<span class="en">Templates</span> و<span class="en">Tags</span> خاصة بيه.</li>
<li><b class="en">Survey</b>: صفحات، جواها أسئلة، والسؤال جواه اختيارات أو صفوف وأعمدة. والـ <span class="en">Logic</span> والإعدادات والترجمة بتتحكم الأسئلة تظهر إمتى وشكلها إيه.</li>
<li><b class="en">Collector</b>: طريقة توزيع ليها لينك وقيود وعداد ردود. كل رد بيتسجل جه من أنهي <span class="en">collector</span>، وحالته <span class="en">Completed</span> أو <span class="en">Partial</span>.</li>
<li><b class="en">Reports</b> بتتحسب من الردود، و<b class="en">Hub</b> بيربط الـ <span class="en">survey</span> بباقي <span class="en">TAVI</span>.</li>
</ul>`;
h=h.slice(0,treeStart)+pre(model,'Object model diagram')+'\n'+notes+h.slice(treeEnd);

// 2. lifecycle
const life=`stateDiagram-v2
  [*] --> Draft: create
  Draft --> Published: Publish / first collector
  Published --> Closed: Close / end date / response limit
  Closed --> Published: Reopen
  Draft --> RecycleBin: Delete
  Published --> RecycleBin: Delete
  Closed --> RecycleBin: Delete
  RecycleBin --> Draft: Restore (back to its old state, with responses)
  RecycleBin --> [*]: Delete forever / after 60 days
  RecycleBin: Recycle Bin (60 days)`;
cut('<div class="dg"','</div>\n</div>',pre(life,'Survey lifecycle diagram'));
// the dg block has nested divs; remove any leftover lines until the next <ul>
{const a=h.indexOf('Survey lifecycle diagram');const e=h.indexOf('</pre></div>',a)+12;const u=h.indexOf('<ul>',e);const gap=h.slice(e,u);if(gap.trim())h=h.slice(0,e)+'\n'+h.slice(u);}

// 3. builder mock in English
const mock=`<div class="mock" dir="ltr" role="img" aria-label="Build tab layout">
<div class="mbar"><b>← Customer feedback</b><span class="mtabs"><u>Build</u> Theme Settings Translate Hub Publish</span><span class="mbtn">Preview · Publish · Close editor</span></div>
<div class="mpages"><span>Welcome</span><span class="on">Page 1</span><span>Page 2</span><span>+ Add page</span><span>End</span><span>Disqualified</span></div>
<div class="mcols">
<div class="mc"><b>Question types</b><span>Multiple Choice</span><span>Rating Scale</span><span>NPS</span><span>Matrix…</span><span>Short Answer…</span><small>Click or drag to add</small></div>
<div class="mc mid"><b>Survey: one page at a time</b><div class="mq">1. Rate your visit (NPS 0–10)</div><div class="mq sel">2. What did you like most? (Multiple Choice)</div><div class="mq">3. Why are you unhappy? <small>Shown only if the score is below 7</small></div><small>Page header holds Page skip; top bar has Logic rules. Autosave + Undo/Redo</small></div>
<div class="mc"><b>Selected question settings</b><span>Editor</span><span>Validation</span><span>Display Logic</span><span>Answer Display Logic</span><small>Last one: choice questions only</small></div>
</div>
</div>`;
cut('<div class="mock"','</div>\n</div>\n</div>',mock);

// 4. respondent flow
const rf=`flowchart TD
  L[Open collector link] --> G{Allowed?<br/>survey open, password, IP,<br/>one response only, quota}
  G -- no --> X[Closed / restriction page]
  G -- yes --> W[Welcome page]
  W --> P1[Page 1]
  P1 -- "Next: page saved = Partial" --> SK{Page skip logic}
  SK -- next page --> PN[Page N]
  SK -- disqualify --> DQ[Disqualified page]
  SK -- end --> E
  PN -- Submit --> Q{Quota full?}
  Q -- yes --> OQ[Limit reached page]
  Q -- no --> E[End page<br/>response = Completed]`;
cut('<div class="rf"','</div>\n</div>\n',pre(rf,'Respondent flow diagram')+'\n');
{const a=h.indexOf('Respondent flow diagram');const e=h.indexOf('</pre></div>',a)+12;const u=h.indexOf('<ul>',e);const gap=h.slice(e,u);if(gap.trim())h=h.slice(0,e)+'\n'+h.slice(u);}

// css + mermaid loader
h=h.replace('.ar{color:var(--muted);font-size:14px}','.ar{color:var(--muted);font-size:14px}\n.mm{margin:16px 0;padding:14px;background:var(--soft);border-radius:10px;overflow-x:auto;text-align:center}\n.mm pre.mermaid{margin:0;font-family:"IBM Plex Sans",system-ui,sans-serif;font-size:13px;white-space:pre;text-align:left;color:var(--muted)}\n.mm svg{max-width:100%;height:auto}');
h=h.replace('</body>',`<script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"></script>
<script>
{
try{const dark=document.documentElement.dataset.theme==="dark"||(!document.documentElement.dataset.theme&&matchMedia("(prefers-color-scheme: dark)").matches);
mermaid.initialize({startOnLoad:false,theme:dark?"dark":"neutral",fontFamily:"IBM Plex Sans, system-ui, sans-serif",flowchart:{htmlLabels:true,useMaxWidth:true},state:{useMaxWidth:true}});
mermaid.run({querySelector:"pre.mermaid"});}catch(e){}
}
</script>
</body>`);
fs.writeFileSync(f,h);
console.log('mermaid blocks',(h.match(/class="mermaid"/g)||[]).length,'tree',h.includes('class="tree"'),'dg',h.includes('class="dg"'),'rf',h.includes('class="rf"'));
