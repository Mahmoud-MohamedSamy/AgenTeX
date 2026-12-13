// shared: open the in-app widget, return frame
await go('/hq');await sleep(6000);await page.getByRole('button',{name:/^help$/i}).last().click();
let F;for(let i=0;i<12;i++){await sleep(3000);F=page.frames().find(x=>/embed\/help\/app/.test(x.url()));const t=F?await F.evaluate(()=>document.body.innerText):'';if(/Home\s*\n?Articles/.test(t)&&!/Loading…/.test(t))break}
