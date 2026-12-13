await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);
const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';const res=[];
page.on('response',async r=>{const u=r.url();if(/\/modules\/[^/]+\/records\?/.test(u)){let t='';try{t=await r.text();}catch(e){}const m=t.match(/"total_count":(\d+)/);res.push([r.status(),m&&m[1],u.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>').split('?')[1].slice(0,200),t.slice(0,200).replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>')]);}});
await go('/modules/'+MID+'/records');await sleep(15000);const t=(await text()).replace(/\s+/g,' ');await shot('u4-M-all-view');
const vv=await page.evaluate(async(m)=>{return null},MID);
return {count:t.match(/\d+ records?/g),tail:t.slice(-500),res};
