await require('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-12-02_crm-groups-sharing/scripts/route.js')(ctx,log);
const MID='ff3cfdfb-d6a5-4598-9574-44673d07e619';const reqs=[];page.on('request',r=>{const u=r.url();if(/\/api\/v1\/modules\/.*\/records\?|\/views/.test(u))reqs.push(u.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/g,'<id>').slice(0,260));});
const out={};await go('/modules/'+MID+'/records');await sleep(6000);out.list=(await text()).replace(/\s+/g,' ').slice(-700);await shot('u3-01-M-list');
// open the view picker
const cands=[page.getByRole('button',{name:/All .*QA REG|All Records|All /}),page.locator('[aria-haspopup]').filter({hasText:/All|View/})];
for(const c of cands){if(await c.count()){await c.first().click();await sleep(2500);break;}}
out.picker=(await text()).replace(/\s+/g,' ').match(/.{0,200}Shared.{0,300}/g);await shot('u3-02-picker');
const s=page.getByText(/Shared to Me/i);out.n=await s.count();if(out.n){await s.first().click();await sleep(6000);out.view=(await text()).replace(/\s+/g,' ').slice(-900);await shot('u3-03-shared-to-me');}
// notifications bell
out.reqs=reqs.slice(-8);return out;
