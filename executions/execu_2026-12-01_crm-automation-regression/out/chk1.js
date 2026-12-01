const rp = arr((await api("GET", "/workflow/review-processes?limit=200")).j?.data); return rp.map(x => x.name + " " + x.isActive);
