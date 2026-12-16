const fs=require('fs');const p=process.argv[2];let s=fs.readFileSync(p,'utf8');const D='13 Dec: ';
const U=[
['CRM','Add a note to a record','fail',D+'"I couldn\'t answer that in this form", no card'],
['CRM',"Read a record's timeline / history",'fail',D+'"I couldn\'t read this module or record just now"'],
['CRM','Read related records (deals of an account, contacts of an account)','part',D+'answered (1 contact, 0 deals); not checked against the record page'],
['CRM','Move a deal to another stage or pipeline','fail',D+'could not find the transaction by its exact name'],
['CRM','Create a task, call or meeting','fail',D+'card left out the required Task Type, so Confirm was refused (same as NDC-3257)'],
['CRM','Complete or reschedule a task','fail',D+'"I couldn\'t answer that in this form" (task could not be created first)'],
['CRM','What is on my calendar today / this week','fail',D+'listed 3 meetings from 28 Oct as "this week"; Work Queue shows 0 meetings'],
['CRM','Open or list records of a saved custom view','fail',D+'"0 leads" in "Leads created in the last 3 hours" right after a test lead was created'],
['CRM','Create or change a shared custom view','fail',D+'card offered, Confirm refused: "That field does not exist on this module"'],
['CRM','See where a record is in its blueprint and which moves it can make','fail',D+'"I couldn\'t tell which record you mean" for a deal named in full'],
['CRM','Read the emails on a record','ok',D+'16 emails found, latest subject given'],
['CRM','Pick-list values, dependencies, default values, global pick lists','fail',D+'dependencies/defaults: "couldn\'t answer in this form"; add-value card not run (Owner limit)'],
['CRM','Lead conversion mapping, record locks, teamspaces, data types','fail',D+'conversion mapping "not available in the current data"; teamspace card not run (Owner limit)'],
['CRM','Explain field permissions, profile permissions, record visibility','fail',D+'"I need the specific profile ID"'],
['Shared','Invite or change a user','ok',D+'correct invite card (rejected); offered only to users allowed to invite'],
['Shared','Explain profiles, roles and org units','ok',D+'53 profiles and 94 org units, both right'],
['Shared','Business hours, shifts and skills','part',D+'shift right; hours vague; skills "no information"'],
['Shared','Company profile, email signature, shared email templates','part',D+'name and currency right; time zone given as UTC (business hours use Cairo); signature not answered; template card correct'],
['CRM','Dashboards','Summarise a dashboard','part',D+'only the widget count ("check the dashboard directly")'],
['CRM','See my open activities: overdue, today, upcoming, with date filters','fail',D+'"no module named Activities"; truth 1 overdue task, 2 overdue calls'],
['CRM','Complete, reschedule or reassign a Work Queue item','fail',D+'"couldn\'t answer that in this form"'],
['CRM','See what I and the people under me changed, by date','ok',D+'audit summary of the user\'s own changes'],
['Desk','See what I and the people under me changed, by date','ok',D+'21 changes in Desk, matches the user\'s activity'],
['Analytics','See what I and the people under me changed, by date','ok',D+'23 events, none in Analytics (right)'],
['Desk','Change status, priority or due date; close or reopen','part',D+'priority + due date card worked; close: "no access to modify tickets" right after; reopen: "prepared a card", none shown'],
['Desk','Assign or reassign a ticket to an agent or team','fail',D+'"there is no user named Customer Experience Specialists 1" (the agent exists)'],
['Desk','Tasks, calls and events','fail',D+'"I couldn\'t find that in the data you can see"'],
['Desk','Save a draft article','ok',D+'draft card confirmed, article saved as draft'],
['Desk','Explain why a ticket went to an agent','fail',D+'Desk Administrator told "the ticket module is not open to you"'],
['Desk','Departments, teams, agents and skills','part',D+'49 departments, 38 teams; agents and skills not answered; create team: "missing: sources, areas"'],
['Desk','Ticket templates, snippets, email templates','part',D+'snippet card appears once, but the answer says "couldn\'t answer that in this form"'],
['Desk','Happiness survey, notification rules, ticket number format, spam settings','ok',D+'explained correctly (survey off, options, trigger)'],
['Desk','Support plans, SLA contracts, holiday lists','fail',D+'"couldn\'t answer that in this form"'],
['Omnichannel','Routing rules, bots, canned replies, tags, brands, operators','part',D+'routing rule listed right; canned-reply card not run (Owner limit)'],
['CRM','Create a report','new','Not tested: needs a CRM admin; the Owner hit the daily limit. A Desk-only admin was refused (no Leads access, correct)'],
['CRM','Change a report (columns, filters, grouping, chart)','new','Not tested: same reason'],
['CRM','Delete a report','new','Not tested: same reason'],
['CRM','Create a dashboard','new','Not tested on CRM. Desk admin: "not enough information or support"'],
['CRM','Explain why a record was assigned to someone','new','Re-run needed: my test question lacked the lead name'],
];
let n=0;for(const u of U){const [app,a3,a4,a5,a6]=u.length===5?[u[0],null,u[1],u[2],u[3]]:u;const re=new RegExp('\\["'+app+'","[^"]*","'+a4.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/"/g,'\\"')+'","([^"]*)","[a-z]+","[^"]*"\\]');
 const re2=new RegExp("\\['"+app+"','[^']*','"+a4.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/'/g,"\\\\'")+"','((?:[^'\\\\]|\\\\.)*)','[a-z]+','((?:[^'\\\\]|\\\\.)*)'\\]");
 let hit=false;s=s.replace(re,(m,how)=>{hit=true;return JSON.stringify([app,m.split('","')[1],a4,how,a5,a6])});
 if(!hit)s=s.replace(re2,(m,how)=>{hit=true;return JSON.stringify([app,m.split("','")[1],a4,how.replace(/\\'/g,"'"),a5,a6])});
 if(hit)n++;else console.log('MISS',app,a4);}
fs.writeFileSync(p,s);console.log('updated',n,'of',U.length);
