await F.getByText('Chat',{exact:true}).last().click();
let C;for(let i=0;i<15;i++){await sleep(3000);C=page.frames().find(x=>/omnichannel\.taviportal\.com\/widget/.test(x.url()));const t=C?await C.evaluate(()=>document.body.innerText).catch(()=>''):'';if(C&&t&&!/Connecting/.test(t)&&t.trim().length>5)break}
