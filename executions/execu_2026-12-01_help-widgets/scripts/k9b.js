const O=P('owner');const o={};const l=arr((await O('GET',`/modules/${TMOD}/records?limit=5&q=QA%20HW%20R2%20K9`)).j?.data).map(flat);
o.tickets=l.map(f=>({n:f.ticket_number,contact:f.contact_id,email:f.email}));o.usesMarkedContact=l.some(f=>f.contact_id==='7c2c68db-1c6d-4584-be7d-2a35c8fe5872');
if(l[0])ledger(`PROD R2: ticket #${l[0].ticket_number} (K9)`);return o;
