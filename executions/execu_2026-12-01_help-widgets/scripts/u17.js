const r={};await go('/');await sleep(30000);await page.locator('button[aria-label="Get help"]').click();await sleep(10000);
r.iframeAllow=await page.evaluate(()=>[...document.querySelectorAll('iframe')].filter(f=>/embed\/help/.test(f.src)).map(f=>f.getAttribute('allow')));
const fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));r.allowsDisplayCapture=await fr.evaluate(()=>document.permissionsPolicy?document.permissionsPolicy.allowsFeature('display-capture'):(document.featurePolicy?document.featurePolicy.allowsFeature('display-capture'):'n/a'));
r.gdm=await fr.evaluate(()=>navigator.mediaDevices.getDisplayMedia({video:true}).then(()=>'granted',e=>e.name+': '+e.message));
return r;
