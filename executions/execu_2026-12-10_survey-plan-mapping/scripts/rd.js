// node rd.js <name> [startMarker] [maxLines] : print decoded text of shots/<name>.txt after the editor header
const fs=require('fs');let s=fs.readFileSync(__dirname+'/../shots/'+process.argv[2]+'.txt','utf8').trim();try{s=JSON.parse(s)}catch(e){}
const L=s.split('\n');const m=process.argv[3]||'PREVIEW';let i=L.findIndex(x=>x.trim()===m);console.log(L[0].slice(0,110));console.log(L.slice(i<0?0:i+1,(i<0?0:i+1)+(+process.argv[4]||60)).join('\n'))
