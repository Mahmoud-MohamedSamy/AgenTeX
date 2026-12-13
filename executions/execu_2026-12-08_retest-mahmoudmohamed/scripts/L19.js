const p=P('owner');const ac=await p('GET',`/help-centers/agent-context?contact_ids=555c80b4-7fc6-44a9-8c7a-a66a76e59cf7`);const c=ac.j?.data?.contacts?.[0]||{};
const tk=await p('GET','/desk/tickets/bdd3d6b3-9b18-4ce9-95e1-d31dd1a08a9a');
return {signed:{ws:c.workspace?.name,wsId:c.workspace?.id,role:c.workspace?.role,app:c.workspace?.app,person:c.person?.name},reported:{...c.last_report,request_ids:(c.last_report?.request_ids||[]).length},raw:JSON.stringify(Object.keys(c)),ticket:tk.s+' #'+tk.j?.data?.ticket_number};
