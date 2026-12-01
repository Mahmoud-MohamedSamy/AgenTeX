const r = await api('PATCH', `/workflow/approval-processes/${ST.AP}/active`, { isActive: false }); let out = { off: E(r).slice(0, 150) };
if (r.s >= 300) { const ap = (await api('GET', `/workflow/approval-processes/${ST.AP}`)).j?.data; out.off2 = E(await api('PATCH', `/workflow/approval-processes/${ST.AP}`, { ...ap, isActive: false })).slice(0, 150); }
out.now = (await api('GET', `/workflow/approval-processes/${ST.AP}`)).j?.data?.isActive; return out;
