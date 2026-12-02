const R=[['C6','Pass','namespace locked after first sign-in (identity_namespace_locked true); change refused 409 namespace_in_use. Nit: message says "no other widget may use it" while the admin is changing this widget'],
['C8','Pass','keep_previous_until today/past/31 days → "Pick a time within the next 30 days."; 30 days ok; old and new secret both sign in during overlap'],
['C9','Pass','rotate with no overlap → old secret refused bad_signature at once'],['C10','Pass','retire previous → old secret refused bad_signature; new works'],
['C13','Pass','pattern validation: non-allowed host/no {org_id}/http/>200 refused with one combined message; valid allowed-host case not run (control-plane host list not known)'],
['C14','Pass','secret only in the generate response; widget detail shows state/set_at only; refused-sign-in rows show email, origin, IP, reason (no token)']];
for(const r of R)result(...r);return R.length;
