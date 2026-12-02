const R=[['C1','Pass','JWT with no domain → "List the websites that sign visitors in."'],
['C2','Pass','https/localhost/IDN(punycode)/10 ok; 11→"List at most 10 websites."; no scheme/wildcard→"Use a website address such as https://example.com."; path stripped to origin; duplicate de-duplicated silently. Note: plain http:// origins (not only localhost) accepted for JWT sign-in'],
['C3','Pass','anonymous + empty list saved'],
['C4','Pass','session from a non-listed origin refused (404 NOT_FOUND); note ACAO echoes the bad origin on the 404'],
['C5','Pass','"a"/41/caps/underscore/space → "Use 2 to 40 lowercase letters, digits and hyphens."; tavi-staging → "Another widget uses this namespace."; ab/40/qa-hw-1201 saved'],
['C7','Pass','secret generated, length 43, returned once (keys secret,set_at), detail shows state "set" only'],
['C11','Fail','valid→signed in; replayed/bad_signature/expired/601s/malformed/HS512/none/no exp/future iat refused with reason and logged in sign-in-failures. BUT email_verified:false (and missing email_verified) is accepted and signs in — build has reason email_unverified and the docs say email must be verified'],
['C11-jti','Pass','token without jti: first use ok, re-use refused "replayed"'],
['D2','Pass','listed policy: new org → workspace row created OFF, sign-in refused workspace_not_allowed, logged'],
['D7','Pass','PATCH status on (row_version) → on; same token flow then signs in']];
for(const r of R)result(...r);return R.length;
