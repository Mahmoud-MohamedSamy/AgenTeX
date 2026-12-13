const A=S('Mahmoud TAVI');const st=JSON.parse(fs.readFileSync(RUN+'/out/laneB-state.json','utf8'));const o={};
const d=(await A('GET',`/desk/departments/${st.deskDept}`)).j.data;o.before=d.visibility;
const u=await A('PATCH',`/desk/departments/${st.deskDept}`,{...Object.fromEntries(Object.entries(d).filter(([k])=>['name','description','help_center_display_name','routing_strategy','is_active','cc_enabled','auto_private_non_contacts','send_as_email_enabled','mass_comments_enabled','scheduled_replies_enabled','team_assignment_enabled'].includes(k))),display_in_help_center:true,agent_user_ids:d.agent_user_ids});
o.patch=u.s+' '+(u.s>=300?u.t.slice(0,300):u.j?.data?.visibility);o.after=(await A('GET',`/desk/departments/${st.deskDept}`)).j.data.visibility;return o;
