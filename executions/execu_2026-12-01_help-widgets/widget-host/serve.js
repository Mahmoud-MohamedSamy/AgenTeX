// node serve.js  — localhost:8787 host pages for the Help Widgets run. Secret is read from the scratchpad at runtime; never sent to the page.
const http=require('http'),fs=require('fs'),crypto=require('crypto'),path=require('path');
const FR='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/frame';
const b64u=b=>Buffer.from(b).toString('base64url');
function sign(c,sec){const h=b64u(JSON.stringify({alg:'HS256',typ:'JWT'})),p=b64u(JSON.stringify(c));return h+'.'+p+'.'+crypto.createHmac('sha256',sec).update(h+'.'+p).digest('base64url')}
http.createServer((q,s)=>{const u=new URL(q.url,'http://localhost:'+(process.env.PORT||8787));
 if(u.pathname==='/token'){const sec=JSON.parse(fs.readFileSync(FR+'/'+(process.env.SECRET_FILE||'qa-secret.json'),'utf8')).cur;const now=Math.floor(Date.now()/1000);const g=k=>u.searchParams.get(k);
  const c={sub:g('sub')||'qa-user-1',email:g('email')||'qa.hw.user1@example.com',email_verified:true,name:g('name')||'QA HW User 1',org:{id:g('org')||'11111111-2222-4333-8444-555555555501',name:g('orgName')||'QA HW Org 1'},org_admin:g('admin')==='1',iat:now,exp:now+300,jti:crypto.randomUUID()};
  s.writeHead(200,{'content-type':'text/plain','cache-control':'no-store'});return s.end(sign(c,sec))}
 const f=path.join(__dirname,u.pathname==='/'?'qa-host-main.html':u.pathname.slice(1));if(!f.startsWith(__dirname)||!fs.existsSync(f)){s.writeHead(404);return s.end('nf')}
 s.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'text/plain'});s.end(fs.readFileSync(f))}).listen(+(process.env.PORT||8787),()=>console.log('listening '+(process.env.PORT||8787)));
