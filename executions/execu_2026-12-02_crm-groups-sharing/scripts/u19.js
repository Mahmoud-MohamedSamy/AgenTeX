await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);const out={};
for(const mod of ['Leads','Tasks']){await go('/settings/modules-and-fields');await sleep(8000);
const row=page.locator('tr, [role=row]').filter({has:page.getByText(mod,{exact:true})}).first();out[mod+'Row']=await row.count();
const menu=row.getByRole('button').last();await menu.evaluate(b=>b.click()).catch(e=>out[mod+'menuErr']=String(e).slice(0,100));await sleep(1500);
const ac=page.getByText('Access Control',{exact:true}).first();out[mod+'ac']=await ac.count();if(out[mod+'ac']){await ac.evaluate(b=>b.click());await sleep(3000);
out[mod]=await page.evaluate(()=>{const s=document.querySelector('#acl-record-visibility');return s?{value:s.value,options:[...s.options].map(o=>o.value+' = '+o.textContent)}:null;});await shot('u19-ac-'+mod);}}
return out;
