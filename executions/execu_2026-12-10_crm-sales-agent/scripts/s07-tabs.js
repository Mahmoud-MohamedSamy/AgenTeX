const errs=[];page.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,160));});
const out={};const rawKey=/\b[a-z]+(\.[a-zA-Z_]+){2,}\b/;
for(const tab of ['overview','approvals','conversations','activity']){await go('/sales-agent?tab='+tab); await page.getByRole('tab').first().waitFor({timeout:150000}).catch(()=>{}); await sleep(7000);
 await shot('ui-tab-'+tab,{fullPage:true}); const t=await text(); const i=t.indexOf('Settings\n'); out[tab]=t.slice(i+9,i+900); const rk=(t.match(/\b(overview|approvals|conversations|activity|settings|readiness|reason)\.[a-zA-Z_.]+/g)||[]); if(rk.length)out[tab+'_rawkeys']=rk.slice(0,5);}
await go('/sales-agent/cover/me'); await sleep(8000); await shot('ui-cover-me',{fullPage:true}); const tc=await text(); out.coverme=tc.slice(tc.indexOf('My cover'),tc.indexOf('My cover')+900);
await page.setViewportSize({width:390,height:844}); await go('/sales-agent?tab=settings'); await sleep(9000); await shot('ui-phone-settings',{fullPage:false});
out.phoneOverflow=await page.evaluate(()=>document.documentElement.scrollWidth+'/'+window.innerWidth);
await page.setViewportSize({width:1600,height:900});
await page.evaluate(()=>{localStorage.setItem('anyware_language','ar');localStorage.setItem('anyware_language_explicit','ar');});
await go('/sales-agent?tab=settings'); await sleep(9000); await shot('ui-ar-settings',{fullPage:true}); const ta=await text(); out.dir=await page.evaluate(()=>document.documentElement.dir); out.ar=ta.slice(0,700);
out.arLatinLines=ta.split('\n').filter(l=>/^[A-Za-z][A-Za-z ,'".\-]{12,}$/.test(l.trim())).slice(0,15);
await go('/sales-agent?tab=activity'); await sleep(8000); await shot('ui-ar-activity',{fullPage:true}); const tb=await text(); out.arActLatin=tb.split('\n').filter(l=>/^[A-Za-z][A-Za-z ,'".\-]{8,}$/.test(l.trim())).slice(0,15);
await page.evaluate(()=>{localStorage.setItem('anyware_language','en');localStorage.removeItem('anyware_language_explicit');});
out.consoleErrors=[...new Set(errs)].slice(0,12); return out;
