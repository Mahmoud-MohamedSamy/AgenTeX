const r=await signIn();await go('/');await sleep(5000);const out={signin:r,url:page.url()};
await shot('X/x1-01-app-home');
// find launcher iframe / button
out.frames=page.frames().map(f=>f.url().slice(0,120));
out.launchers=await page.evaluate(()=>[...document.querySelectorAll('iframe,[id*=help i],[class*=launcher i]')].map(e=>e.tagName+' '+(e.id||'')+' '+(e.className&&e.className.toString().slice(0,60))+' '+(e.src||'').slice(0,100)).slice(0,15));
return out;
