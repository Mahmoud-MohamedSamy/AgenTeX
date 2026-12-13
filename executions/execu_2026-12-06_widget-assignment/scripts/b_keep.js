// operator console keeper. Control: out/b-ctl.json {"<label>":{"mode":"on|off|quit","accept":true}}
const CTL=RUN+'/out/b-ctl.json';const LOG=RUN+'/out/b-keep-'+label.replace(/\W/g,'')+'.log';const lg=s=>fs.appendFileSync(LOG,new Date().toISOString().slice(11,19)+' '+s+'\n');
lg('signin '+await signIn());let cur='on';await go(OMNI+'/my-chats');const end=Date.now()+4*3600e3;let lastOffer='';
while(Date.now()<end){await sleep(3000);let c={};try{c=JSON.parse(fs.readFileSync(CTL,'utf8'))[label]||{}}catch{}const m=c.mode||'on';
 if(m==='quit'){lg('quit');break}
 if(m!==cur){cur=m;lg('mode '+m);if(m==='off')await go('about:blank');else await go(OMNI+'/my-chats')}
 if(cur!=='on')continue;
 if(!/staging-omnichannel/.test(page.url()))await go(OMNI+'/my-chats');
 const acc=page.getByRole('button',{name:/^(Pick|Accept|Accept chat|Pick up|Accept & open)$/i});const n=await acc.count().catch(()=>0);
 if(n){const t=(await text()).match(/.{0,80}(New chat request|incoming|wants to chat).{0,80}/i)?.[0]||'';if(t!==lastOffer){lg('offer: '+t.replace(/\n/g,' '));lastOffer=t}if(c.accept){await acc.first().click().catch(()=>{});lg('clicked accept')}}
 if(Math.random()<0.05)await page.mouse.move(300+Math.random()*100,400).catch(()=>{});}
return 'done';
