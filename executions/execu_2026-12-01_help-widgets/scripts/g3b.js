const O=P('owner');const t=await ticketsByNum(O,['78','71']);return Object.values(t).map(x=>[x.ticket_number,x.id]);
