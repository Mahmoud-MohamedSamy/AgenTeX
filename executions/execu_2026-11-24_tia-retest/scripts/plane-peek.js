const fs=require('fs');const KEY=fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1796199397678.csv','utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g,'').trim();
const B='https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3';const H={'X-API-Key':KEY};
const a=require('../out/plane-all-items-10dec.json');const g=async u=>(await fetch(B+u,{headers:H})).json();
(async()=>{for(const n of process.argv.slice(2).map(Number)){const id=a.find(x=>x.sequence_id===n).id;const w=await g(`/work-items/${id}/?expand=labels,assignees`);
 console.log(n,w.name.slice(0,60),'| prio',w.priority,'| labels',(w.labels||[]).map(l=>l.name||l),'| assignees',(w.assignees||[]).map(x=>x.display_name||x),'| type',w.type_id||w.type,'| parent',w.parent);
 const m=await g(`/work-items/${id}/modules/`).catch(()=>null);}
 const cy=await g('/cycles/?cycle_view=current');console.log('current cycle',JSON.stringify((cy.results||cy).map?.(c=>[c.id,c.name,c.start_date,c.end_date])));
 const cys=await g('/cycles/');console.log('cycles',JSON.stringify((cys.results||cys).slice(0,40).map(c=>[c.name,c.start_date,c.end_date,c.id])));
})();
