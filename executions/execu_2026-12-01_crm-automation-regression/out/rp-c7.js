const r=await api('GET','/workflow/review-processes/ededb349-52fa-497e-8bf9-b5a40cc4353c');const d=r.j?.data;return d?{rr:d.rejectionReasons,active:d.isActive,ver:d.version}:E(r);
