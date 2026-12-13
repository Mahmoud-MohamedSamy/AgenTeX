await F.getByText('Tickets',{exact:true}).last().click();
for(let i=0;i<10;i++){await sleep(3000);const t=await F.evaluate(()=>document.body.innerText);if(!/Loading…/.test(t))break}
await F.getByRole('button',{name:'Submit a ticket'}).first().click();
for(let i=0;i<10;i++){await sleep(3000);const t=await F.evaluate(()=>document.body.innerText);if(!/Loading…/.test(t))break}
