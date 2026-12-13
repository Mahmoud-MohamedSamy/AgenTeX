await go('/sales-agent?tab=settings'); await sleep(4000);
await page.getByRole('button',{name:'Create Sales Agent'}).last().click();
const dlg=page.locator('[role=dialog]').last(); await dlg.waitFor({timeout:180000}); await sleep(2500);
await shot('s02-wiz-1'); log('STEP1 '+(await dlg.innerText()).slice(0,2500));
for(let i=2;i<=3;i++){const nx=dlg.getByRole('button',{name:/^(Next|Continue)/}).first(); if(!(await nx.count())){log('no next');break;} await nx.click(); await sleep(2500); await shot('s02-wiz-'+i,{fullPage:true}); log('STEP'+i+' '+(await dlg.innerText()).slice(0,7000));}
