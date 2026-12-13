await page.goto('https://desk.zoho.com/agent/qaanywarehw/qa-anyware-hw/setup',{waitUntil:'domcontentloaded',timeout:90000}).catch(()=>{});await sleep(14000);await hideModal();
await page.getByText('ASAP',{exact:true}).first().click();await sleep(9000);await hideModal();
