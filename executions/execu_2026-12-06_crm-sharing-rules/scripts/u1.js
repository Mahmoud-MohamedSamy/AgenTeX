await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-06_crm-sharing-rules/scripts/route.js')(ctx,log);const out={};
await go('/settings/security/data-sharing?tab=sharing-rules&module=leads');await sleep(8000);
out.page=(await text()).slice(0,300);
const card=page.locator('div').filter({has:page.getByText('Leads',{exact:true})}).filter({has:page.getByRole('button',{name:/New Sharing Rule/})}).last();
await card.getByRole('button',{name:/New Sharing Rule/}).first().evaluate(b=>b.click());await sleep(3000);
await page.locator('[role=dialog] input.rg-input[value=criteria]').first().evaluate(i=>i.click());await sleep(8000);
out.dlg=await page.evaluate(()=>{const d=document.querySelector('[role=dialog]');if(!d)return null;return {text:d.innerText.slice(0,1500),ctrls:[...d.querySelectorAll('input,select,button,textarea,[role=combobox]')].map(e=>[e.tagName,e.type||'',e.name||'',e.id||'',e.getAttribute('aria-label')||'',e.getAttribute('placeholder')||'',(e.innerText||'').slice(0,30),e.getAttribute('data-testid')||''].join('|')).slice(0,80)};});
await shot('u1-criteria-dialog');return out;
