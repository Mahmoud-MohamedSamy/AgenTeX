await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);const out={};
const st=()=>page.evaluate(()=>{const m=document.querySelector('main');const hidden=[...document.querySelectorAll('body *')].filter(e=>/display: none !important/.test(e.getAttribute('style')||'')).map(e=>e.tagName+'.'+String(e.className).slice(0,50));return {mainVisible:!!(m&&m.offsetParent),hiddenBySuspense:hidden.slice(0,4),radios:[...document.querySelectorAll('[role=dialog] input.rg-input')].slice(0,2).map(i=>i.value+':'+i.checked),dialogTitle:(document.querySelector('[role=dialog]')||{}).innerText?.slice(0,40)};});
await go('/settings/security/data-sharing?tab=sharing-rules&module=leads');await sleep(8000);
const card=page.locator('div').filter({has:page.getByText('Leads',{exact:true})}).filter({has:page.getByRole('button',{name:/New Sharing Rule/})}).last();
await card.getByRole('button',{name:/New Sharing Rule/}).first().evaluate(b=>b.click());await sleep(3000);out.before=await st();
await page.route(u=>['crm-tags.json','crm-reviews.json','crm-approvals.json'].some(n=>u.pathname.endsWith('/'+n)),async r=>{out.held=(out.held||0)+1;await new Promise(x=>setTimeout(x,20000));try{await r.continue();}catch(e){}});
await page.locator('[role=dialog] input.rg-input[value=criteria]').first().evaluate(i=>i.click());await sleep(2500);out.slow2s=await st();await shot('u17-slow-criteria');
await sleep(25000);out.after27s=await st();await shot('u17-after-load');
await page.unroute(/.*/).catch(()=>{});return out;
