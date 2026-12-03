const r={};const E=RUN+'/evidence/r4';
const fr=()=>page.frames().find(f=>f.url().includes('embed/help/app'));const T=async()=>(await fr().evaluate(()=>document.body.innerText)).split('\n').filter(Boolean).join(' | ');
await go('/');await sleep(9000);await page.evaluate(()=>window.AnywareHelp.open());await sleep(5000);
await fr().getByText('Tickets',{exact:true}).last().click();await sleep(4000);r.signedIn=!(await fr().getByRole('button',{name:'Sign in',exact:true}).count());if(!r.signedIn)return r;
await fr().getByText('Submit a ticket',{exact:true}).first().click();await sleep(3000);if(await fr().getByText('Tech',{exact:true}).count()){await fr().getByText('Tech',{exact:true}).first().click();await sleep(3000)}
await fr().locator('input[name=subject]').fill('QA HW mail check 3 Dec');await fr().locator('textarea[name=description]').fill('QA help widgets run — real mailbox check. Will be deleted after the test.');
await page.screenshot({path:E+'/m2-filled.png'});await fr().getByRole('button',{name:/^(submit|send)/i}).last().click();await sleep(7000);
r.after=(await T()).slice(0,250);await page.screenshot({path:E+'/m3-submitted.png'});return r;
