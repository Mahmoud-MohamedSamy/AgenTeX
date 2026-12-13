const fs=require('fs');const C=require('./manual-cases.js');
const T=fs.readFileSync('../../../docs/desk-automation-execution-order/automation-order-test-run.html','utf8');
const a=T.indexOf('const CASES=['),b=T.indexOf('const STATES=');
const cases='const CASES=[\n'+C.map(k=>JSON.stringify(k).replace(/</g,'\u003c')).join(',\n')+'\n];\n';
let h=T.slice(0,a)+cases+T.slice(b);
h=h.replace('<title>Desk Automation Order Run</title>','<title>Widget Assignment Manual Run</title>')
 .replace('<h1>Desk Automation Order Run</h1>','<h1>Help Widget Assignment — Manual Run</h1>')
 .replace(/<span class="env">[^<]*<\/span>/,'<span class="env">TAVI Desk + Omnichannel · NDC-Staging (Wonder Travel) · desk.taviportal.com · Zoho Desk qaanywarehw</span>');
const pa=h.indexOf('<ul class="pre">'),pb=h.indexOf('</ul>',pa)+5;
h=h.slice(0,pa)+`<ul class="pre">
    <li><b>What this checks:</b> tickets submitted from the Help widget are assigned by Desk assignment rules (to a specific agent, or by round robin), and chats started from the widget are routed by Omnichannel. Start with the 0 · Setup cards.</li>
    <li><b>Accounts (NDC-Staging, from the TAVI Desk credentials file):</b> admin ndc-staging-owner; agents A1 Test User 1, A2 Mahmoud Samy, A3 Customer Experience Specialists 2. Chat operators O1 QA Team 1, O2 Mahmoud Mohamed (they need Omnichannel operator access — add them in Omnichannel → Operators). desk.taviportal.com: test-owner@taviportal.com.</li>
    <li><b>Naming:</b> prefix every ticket, rule, department and chat with <b>QA HWA</b> and match rules on "Subject starts with QA HWA …". After each case open the ticket's <b>History</b> tab. Round-robin owners appear 5–30 s after submit.</li>
    <li><b>The grey tag on each card</b> is Claude's result from the automated run on 6–7 Dec (ticket numbers are already deleted). Your Pass/Fail and comments save as you go, and Claude can read them back.</li>
    <li><b>Known so far:</b> R-04 skill-based round robin leaves tickets without a skill unassigned (finding, not filed); the widget API sometimes answers 503 on the first call and works on retry 20–25 s later; HW-F1 withdrawn (R-14).</li>
  </ul>`+h.slice(pb);
h=h.replace(/const FILTERS=\[.*\];/,'const FILTERS=[["all","All"],["P0","P0"],["P1","P1"],["P2","P2"],["|"],["Not run","Not run"],["Fail","Fail"],["Blocked","Blocked"],["Skipped","Skipped"]];');
const out='../../../docs/desk-help-widgets/widget-assignment-manual-run.html';fs.writeFileSync(out,h);console.log('cases',C.length,'P0',C.filter(c=>c[1]==='P0').length,'bytes',h.length);
