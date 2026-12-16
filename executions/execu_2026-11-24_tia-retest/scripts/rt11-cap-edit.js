const fs=require('fs');const p=process.argv[2];let s=fs.readFileSync(p,'utf8');
const A="Added 13 Dec at your request";
const a=s.indexOf("['Analytics','Reports','List reports"),b=s.indexOf("['Desk','Tickets','How many tickets");
const rows=[
['CRM','Reports','List reports and find one by name','List reports','ok','NDC-3336 Done'],
['CRM','Reports','Run a report for a period and summarise its results','Run a report','part','NDC-3358: no total row count'],
['CRM','Reports','Create a report','Setup area: Reports','new',A],
['CRM','Reports','Change a report (columns, filters, grouping, chart)','Setup area: Reports','new',A],
['CRM','Reports','Delete a report','Setup area: Reports','new',A],
['CRM','Reports','Schedule a report by email, move it to a folder','Setup areas: Report schedules, Report folders','new',''],
['CRM','Dashboards','Summarise a dashboard','List reports (dashboard_id)','ok','NDC-3336 Done'],
['CRM','Dashboards','Create a dashboard','Setup area: Dashboards','new',A],
['CRM','Dashboards','Change a dashboard (add, remove or change components and filters)','Setup area: Dashboards','new',A],
['CRM','Dashboards','Delete a dashboard','Setup area: Dashboards','new',A],
['CRM','Work Queue','See my open activities: overdue, today, upcoming, with date filters','List records','new',A],
['CRM','Work Queue','Open a module queue (for example the Leads queue) and list or count its records','—','gap','No Work Queue tool; '+A.toLowerCase()],
['CRM','Work Queue',"See my team's work queue (managers)",'Team performance (partly)','gap',A],
['CRM','Work Queue','See approvals and reviews waiting in my Work Queue','—','gap',A],
['CRM','Work Queue','Complete, reschedule or reassign a Work Queue item','Propose updating a record','new',A],
['CRM','Work Queue','Create, rename or delete a custom queue (category view)','—','gap',A],
['CRM','Work Queue','See my background jobs (My Jobs) and their status','—','gap',A],
['CRM','My Requests','List my requests and their status (waiting, approved, rejected, with whom)','—','gap',A],
['CRM','My Requests','Read one request: the record, the process, the approver and its history','—','gap',A],
['CRM','My Requests','Cancel a request I sent','—','gap',A],
['CRM','My Reviews','List records waiting for my review and read each one','—','gap',A],
['CRM','My Reviews','Approve a review','—','gap',A],
['CRM','My Reviews','Reject a review with a reason','—','gap',A],
['CRM','My Reviews','See the review history of a record','—','gap',A],
['Analytics','Reports','The same report and dashboard actions in the Analytics app','List reports, Run a report, setup areas','part','Covered by the CRM rows'],
];
for(const app of ['CRM','Desk','Omnichannel','Analytics']){
 rows.push([app,'Audit log','See what I and the people under me changed, by date','User activity','new',A+' (audit log)']);
 rows.push([app,'Audit log','Search the whole audit log by person, date, module, action or record, as far as my permission allows','User activity (own and team only)','gap',A+' (audit log)']);
 rows.push([app,'Audit log','Explain one audit entry: who changed which record or setting, from what to what','—','gap',A+' (audit log)']);
}
const js=rows.map(r=>JSON.stringify(r).replace(/^\["/,"['").replace(/"\]$/,"']").replace(/","/g,"','").replace(/'/g,(m,i,str)=>m)).join(',\n')+',\n';
s=s.slice(0,a)+rows.map(r=>JSON.stringify(r)).join(',\n')+',\n'+s.slice(b);
s=s.replace("['CRM','Approvals','Approve or reject a record waiting for me (My Approvals)','—','gap',''],\n['CRM','Approvals','Approve or reject a record in review (My Reviews)','—','gap',''],",
[['CRM','My Approvals','List records waiting for my approval and read each one','—','gap',A],['CRM','My Approvals','Approve a record waiting for me','—','gap',A],['CRM','My Approvals','Reject a record waiting for me, with a comment','—','gap',A],['CRM','My Approvals','Take over an approval (admins)','—','gap','']].map(r=>JSON.stringify(r)).join(',\n')+',');
s=s.replace(`<p class="lede">Every row`,`<p class="lede"><b>Rule for every row:</b> Tia acts as the person talking to it, with exactly that person's permissions. It sees and does what they can, nothing more, and it approves, rejects or changes something only when that person asks and confirms.</p>\n<p>Every row`);
s=s.replace(`Sources: Tia's tool list`,`Rows marked "${A}" come from your additions: Work Queue, reports, dashboards, My Requests, My Reviews, My Approvals and the audit log in every app that has one. Sources: Tia's tool list`);
fs.writeFileSync(p,s);console.log('added',(s.match(/Added 13 Dec/g)||[]).length,'rows',(s.match(/^\[['"]/gm)||[]).length);
