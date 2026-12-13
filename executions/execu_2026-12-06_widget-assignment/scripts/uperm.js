const r={};await go('/settings');await sleep(8000);if(/Sign in Desk/.test(await text())){await signIn();await sleep(6000);await go('/settings');await sleep(8000)}
await page.getByRole('button',{name:/get help/i}).first().click();await sleep(10000);
r.iframes=await page.evaluate(()=>[...document.querySelectorAll('iframe')].filter(i=>/embed\/help/.test(i.src)).map(i=>({allow:i.getAttribute('allow'),sandbox:i.getAttribute('sandbox')})));
const f=page.frames().find(x=>/crm\.taviportal\.com\/embed\/help/.test(x.url()));
r.inFrame=f?await f.evaluate(async()=>{const o={hasAPI:typeof navigator.mediaDevices?.getDisplayMedia==='function',policy:document.featurePolicy?document.featurePolicy.allowsFeature('display-capture'):'n/a'};try{const s=await Promise.race([navigator.mediaDevices.getDisplayMedia({video:true}),new Promise((_,j)=>setTimeout(()=>j(new Error('timeout(picker shown)')),4000))]);s.getTracks().forEach(t=>t.stop());o.call='granted'}catch(e){o.call=e.name+': '+e.message}return o}):'no frame';
return r;
