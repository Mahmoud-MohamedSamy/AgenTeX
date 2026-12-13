await page.goto('https://desk.zoho.com/agent/',{waitUntil:'domcontentloaded',timeout:90000});await sleep(12000);await shot('z1-create-helpdesk');
return await page.evaluate(()=>[...document.querySelectorAll('input,select,button')].map(e=>e.tagName+'|'+(e.name||e.id)+'|'+(e.placeholder||e.value||e.innerText||'').slice(0,30)+'|'+e.type));
