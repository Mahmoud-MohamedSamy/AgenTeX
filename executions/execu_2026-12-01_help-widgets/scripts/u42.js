const r={};const E=RUN+'/evidence/r3';const READY=RUN+'/out/r3-c4-ready.json';try{fs.unlinkSync(READY)}catch{}
await ctx.addInitScript(()=>{window.__qa={audio:[],notif:[]};const rec=(k,v)=>{try{window.__qa[k].push(v+' @'+new Date().toISOString().slice(11,19))}catch{}};
 const op=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){rec('audio','media:'+(this.currentSrc||this.src||'').slice(-60));return op.apply(this,arguments)};
 if(window.AudioBufferSourceNode){const s1=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(){rec('audio','buffer');return s1.apply(this,arguments)};const s2=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(){rec('audio','osc');return s2.apply(this,arguments)}}
 const N=window.Notification;if(N){window.Notification=function(t,o){rec('notif',t);return new N(t,o)};window.Notification.permission=N.permission}});
await signIn();await go('/');let fr=null;for(let k=0;k<24&&!fr;k++){await sleep(5000);if(k%3===2)await page.locator('button[aria-label="Get help"]').click({timeout:4000}).catch(()=>{});const c=page.frames().find(f=>f.url().includes('embed/help/app'));if(c){const t=await c.evaluate(()=>document.body.innerText).catch(()=>'');if(/Chat/.test(t))fr=c}}if(!fr)return {err:'widget never opened'};
await fr.getByText('Chat',{exact:true}).last().click();await sleep(35000);await page.screenshot({path:E+'/c4b-1-open.png'});
const closeBtn=fr.locator('button[aria-label*="lose" i]').first();r.closeBtn=await closeBtn.count();if(r.closeBtn)await closeBtn.click();await sleep(3000);
r.hostIframes=await page.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>e.tagName==='IFRAME').map(f=>{const b=f.getBoundingClientRect();return Math.round(b.width)+'x'+Math.round(b.height)+' vis='+getComputedStyle(f).visibility}));
r.frameVisibleText=await fr.evaluate(()=>document.visibilityState).catch(()=>'gone');await page.screenshot({path:E+'/c4b-2-closed.png'});
fs.writeFileSync(READY,JSON.stringify({at:Date.now()}));const t0=Date.now();
const shots=[];for(const s of [15,35,60]){await sleep(s*1000-(Date.now()-t0));const p=E+`/c4b-3-after-${s}s.png`;await page.screenshot({path:p});shots.push(p.split('/').pop())}r.shots=shots;
r.frames={};for(const f of page.frames()){r.frames[f.url().split('?')[0].slice(0,60)]=await f.evaluate(()=>window.__qa?{audio:window.__qa.audio,notif:window.__qa.notif}:null).catch(()=>'n/a')}
r.helpBtnInner=await page.locator('button[aria-label="Get help"]').evaluate(e=>e.innerText+'|'+e.children.length+'|'+e.getAttribute('aria-label'));
r.docTitle=await page.title();return r;
