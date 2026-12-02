const r={};const E=RUN+'/evidence/r3';const READY=RUN+'/out/r3-route-ready.json';
await ctx.addInitScript(()=>{window.__qa={audio:[],notif:[],titles:[]};const rec=(k,v)=>{try{window.__qa[k].push(v)}catch{}};
 const op=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){rec('audio','media:'+(this.currentSrc||this.src||'').slice(-60));return op.apply(this,arguments)};
 const AC=window.AudioContext||window.webkitAudioContext;if(AC){const s1=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(){rec('audio','buffer');return s1.apply(this,arguments)};const s2=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(){rec('audio','osc');return s2.apply(this,arguments)}}
 const N=window.Notification;if(N){window.Notification=function(t,o){rec('notif',t);return new N(t,o)};window.Notification.permission=N.permission;window.Notification.requestPermission=N.requestPermission?.bind(N)}
 new MutationObserver(()=>rec('titles',document.title)).observe(document.documentElement,{subtree:true,childList:true,characterData:true});});
await signIn();await go('/');let fr=null;for(let k=0;k<24&&!fr;k++){await sleep(5000);if(k%3===2)await page.locator('button[aria-label="Get help"]').click({timeout:4000}).catch(()=>{});const c=page.frames().find(f=>f.url().includes('embed/help/app'));if(c){const t=await c.evaluate(()=>document.body.innerText).catch(()=>'');if(/Chat/.test(t))fr=c}}if(!fr)return {err:'widget never opened'};
await fr.getByText('Chat',{exact:true}).last().click();await sleep(40000);
let cf=page.frames().find(f=>/omnichannel/.test(f.url()));const box=cf.locator('textarea').first();await box.fill('QA HW ROUTE rule check (stg-qa1)');await box.press('Enter');await sleep(6000);const b=cf.getByText('Connect with operator');if(await b.count()){await b.first().click();await sleep(3000)}await sleep(20000);r.afterSendTxt=(await cf.evaluate(()=>document.body.innerText)).slice(-300);return r;
r.afterSend=(await cf.evaluate(()=>document.body.innerText)).slice(-250);await page.screenshot({path:E+'/route-1-chat-open.png'});
// close the widget
await page.locator('button[aria-label="Get help"]').click().catch(()=>{});await sleep(3000);
const visible=await page.evaluate(()=>[...document.querySelectorAll('iframe')].filter(f=>/embed\/help/.test(f.src)).map(f=>{const b=f.getBoundingClientRect();const st=getComputedStyle(f);return b.width+'x'+b.height+' vis='+st.visibility+' disp='+st.display}));r.frameAfterClose=visible;
await page.screenshot({path:E+'/route-2-closed-before-reply.png'});const hostBefore=await text();
fs.writeFileSync(READY,JSON.stringify({at:Date.now()}));
await sleep(75000);
await page.screenshot({path:E+'/route-3-closed-after-reply.png'});
r.hostTextDiff=(await text()).split('\n').filter(l=>!hostBefore.includes(l)).slice(0,15);
r.frames={};for(const f of page.frames()){const q=await f.evaluate(()=>window.__qa?{audio:window.__qa.audio,notif:window.__qa.notif,titles:[...new Set(window.__qa.titles)].slice(-5)}:null).catch(()=>'n/a');r.frames[f.url().split('?')[0].slice(0,70)]=q}
r.helpBtn=await page.locator('button[aria-label="Get help"]').evaluate(e=>({html:e.outerHTML.slice(0,400),aria:e.getAttribute('aria-label')}));
// reopen to see badge on Chat tab
await page.locator('button[aria-label="Get help"]').click().catch(()=>{});await sleep(4000);fr=page.frames().find(f=>/embed\/help\/app/.test(f.url()));r.tabsAfterReopen=fr?(await fr.evaluate(()=>document.body.innerText)).slice(-200):'';await page.screenshot({path:E+'/route-4-reopened.png'});
return r;
