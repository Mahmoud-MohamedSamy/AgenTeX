// Jam 05330b9b: file B + C as new Tia bugs, comment on NDC-3259, each with an annotated image. Usage: node jam0533-file.js [dry]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const KEY = fs.readFileSync('C:/Users/Dell/Downloads/secret-key-1796199397678.csv', 'utf8').trim().split(/\r?\n/)[1].split(',')[3].replace(/"/g, '').trim();
const B = 'https://api.plane.so/api/v1/workspaces/ahmed-hegazy/projects/efce4d84-5876-4015-b472-2efca7ad73f3'; const H = { 'X-API-Key': KEY, 'content-type': 'application/json' };
const BUG = '34a7f4b6-7207-4955-b927-0d8d1dd3c666', LABEL = 'f251a7db-63d3-4635-b5fb-d3ce7325afc5', CYCLE = '19c3f0f9-856e-4b99-88fb-baf9eb7f9b39';
const ASSIGNEES = ['551ac2bc-0cd1-4d42-9ac7-f037dd708e00', '9c2ff309-bbdb-4be3-b819-3022d9cf3c3b', 'e1364b0b-d3cd-4167-8261-6194577a480a'];
const S = path.join(__dirname, 'specs9'), OUT = path.join(__dirname, '../out/jam-05330b9b-filed.json'); const done = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
const JAM = 'https://jam.dev/c/05330b9b-efcf-47a6-bf55-9fac0c49a96f'; const ENV = 'NDC-Staging (staging-crm.taviportal.com), CRM, Tia panel, Edge 152 on Windows, 10 Dec 2026';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const P = rows => rows.map(([k, v]) => `<p><strong>${esc(k)}:</strong> ${esc(v)}</p>`).join('');
const call = async (m, u, b) => { for (let i = 0; i < 6; i++) { let r; try { r = await fetch(B + u, { method: m, headers: H, body: b ? JSON.stringify(b) : undefined }); } catch (e) { await new Promise(z => setTimeout(z, 10000)); continue; } if (r.status === 429 || r.status >= 500) { await new Promise(z => setTimeout(z, 8000 * (i + 1))); continue; } const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) {} return { s: r.status, j, t: t.slice(0, 300) }; } return { s: 'retry-fail' }; };
const attach = async (id, file) => { const buf = fs.readFileSync(file), name = path.basename(file);
  const c = await call('POST', `/work-items/${id}/attachments/`, { name, type: 'image/png', size: buf.length }); if (c.s >= 300) return 'create ' + c.s;
  const up = c.j.upload_data, fd = new FormData(); for (const [k, v] of Object.entries(up.fields || {})) fd.append(k, v); fd.append('file', new Blob([buf], { type: 'image/png' }), name);
  const u = await fetch(up.url, { method: 'POST', body: fd }); if (!u.ok && u.status !== 204) return 'upload ' + u.status;
  return (await call('PATCH', `/work-items/${id}/attachments/${c.j.asset_id || c.j.attachment?.id}/`, { is_uploaded: true })).s; };
const image = (key, ticket, title, priority, card, rows, label) => { const cs = { out: 'card-jam0533-' + key + '.png', title: ticket + ' · what the chat and the server returned (IDs shortened)', host: 'staging-crm.taviportal.com', date: '10 Dec 2026', who: 'Jam reporter + chat read as Owner', rows: card };
  fs.writeFileSync(path.join(S, 'card-jam0533-' + key + '.json'), JSON.stringify(cs)); const o = execFileSync('node', [path.join(__dirname, 'apicard.js'), path.join(S, 'card-jam0533-' + key + '.json')]).toString(); const bx = JSON.parse(o.slice(o.indexOf('[')));
  const out = ticket + '-jam-05330b9b.png'; const spec = { out, ticket, priority, title, verdict: 'FAIL', label, date: '10 Dec 2026', env: ENV + ' · Jam 05330b9b',
    panels: [{ img: cs.out, caption: 'Tia chat 45a284d9 (stored messages) and the Jam network log', crop: [0, 0, 1600, Math.min(900, bx[bx.length - 1][3] + 20)], full: true, boxes: bx.map((b, i) => ({ b, n: i + 1, kind: card[i][3] === 'bad' ? 'FAIL' : card[i][3] === 'info' ? 'INFO' : 'PASS' })) }], rows };
  fs.writeFileSync(path.join(S, out + '.json'), JSON.stringify(spec)); execFileSync('node', [path.join(__dirname, 'annotate.js'), path.join(S, out + '.json')]); return path.join(__dirname, '../screenshots/annotated', out); };
const F = (n, c, e, a) => [n, c, e, a, 'FAIL'];
const CARD_A = [['08:43 ask', '"create an assignment rule that assigns leads coming from import, webform, and API with no criteria, that assigns the new records to <user 1> and <user 2>"', '"New in Assignment rules" card', 'info'],
  ['Card labels', 'card lines', 'module · name · priority · channels · entries · fallback (raw keys); values "leads", "Api"', 'bad'],
  ['Card: entries', 'who gets the leads', '[{"condition":{"kind":"AlwaysTrue"},"target":{"kind":"Category","members":[{"userId":"7e5e7c27-…","kind":"User","order":0},{"userId":"d23fb4e0-…","kind":"User","order":1}]}}]', 'bad'],
  ['Card: fallback', 'if no one is available', '{"kind":"LeaveUnassigned"}', 'bad'],
  ['09:22 reply', '"update the name and fallback in the draft you suggested earlier"', '"…I need the unique target_id of the assignment rule … and the user ID (not email) for the fallback user."', 'bad']];
const CARD_B = [['08:44 card', 'card 02e0627f-… "New in Assignment rules"', 'expires_at 08:59:12 UTC', 'info'],
  ['09:20 (Jam 2:00)', 'panel still shows the card', 'card with Confirm, 21 min after it expired', 'bad'],
  ['09:22 (Jam 4:03)', 'click Confirm → POST /agents/tia/actions/02e0627f-…/confirm', '409 "This request has expired. Ask Tia again." (nothing created, correct)', 'bad']];
const CARD_C = [['08:44 card', 'assignment rule card (name "Assign leads from import, webform, API", fallback leave unassigned)', 'shown', 'info'],
  ['09:20 ask', '"change the name to Tia-Created Assignment Rule 01 and Fallback to <user 3 email>"', '"I couldn\'t build this. Here\'s what is missing: fallback, object. You can finish it yourself on this page: /settings/automation/assignment-rules" · no card', 'bad'],
  ['09:22 ask', '"update the name and fallback in the draft you suggested earlier"', '"I could not update the draft assignment rule because I need the unique target_id … and the user ID (not email) for the fallback user." · no card', 'bad'],
  ['09:22 Confirm', 'only card left = the 08:44 card', '409 expired', 'info']];
const NEW = {
  B: { name: 'Tia | An expired card still shows Confirm while the chat stays open', priority: 'low', card: CARD_B,
    rows: [F('2, 3', 'Card after it expires', 'Marked expired, no Confirm', 'Confirm shown; click → 409 expired')],
    html: P([['Summary', 'A Tia card expires 15 minutes after it is made. If the chat stays open, the card keeps its Confirm button after it expires, and Confirm then fails with "This request has expired. Ask Tia again."'],
      ['Steps to reproduce', '1) Sign in to CRM and open Tia. 2) Ask for a change that gives a card, e.g. "Create an assignment rule for leads from import, web form and API with no criteria that assigns new leads to <user>." 3) Leave the chat open; do not press Confirm or Cancel for more than 15 minutes. 4) Press Confirm.'],
      ['Expected result', 'When the card expires it is marked expired, with no Confirm button and the note "This request has expired. Ask Tia again.", the same as a chat reopened from Past chats (fixed in NDC-3370).'],
      ['Actual result', 'The card still shows Confirm 23 minutes after it expired (made 08:44, expires_at 08:59:12 UTC, Confirm at 09:22 UTC). Confirm → POST /agents/tia/actions/02e0627f-…/confirm → 409 "This request has expired. Ask Tia again." Nothing was created, which is correct.'],
      ['Related', 'NDC-3370 (expired card in a reopened chat, Done). Not checked: the recording has no readable frames, so whether the panel was reopened before 09:20 could not be seen.'],
      ['Evidence', `Jam ${JAM} (Confirm at 4:03). Annotated image attached.`], ['Account', 'The Jam reporter, CRM.'], ['Environment', ENV + ', Tia chat 45a284d9.']]) },
  C: { name: 'Tia | Tia cannot change a card it proposed; it asks for internal IDs instead of making a new card', priority: 'medium', card: CARD_C,
    rows: [F('2, 3', 'Change name + fallback of a proposed card', 'New card with the changes', 'No card; "missing: fallback, object", then asks for target_id and user ID')],
    html: P([['Summary', 'After Tia proposes a card, asking it to change the proposal (a new name, a fallback user given by email) gives no new card. Tia says fields are missing or asks the user for internal IDs.'],
      ['Steps to reproduce', '1) Sign in to CRM and open Tia. 2) Ask: "create an assignment rule that assigns leads coming from import, webform, and API with no criteria, that assigns the new records to <user 1> and <user 2>". A card is shown. 3) In the same chat send: change the name to "Tia-Created Assignment Rule 01" and Fallback to <user 3 email>. 4) Then send: "update the name and fallback in the draft you suggested earlier".'],
      ['Expected result', 'A new card with the new name and the fallback user (found from the email), replacing the old card.'],
      ['Actual result', 'Step 3: "I couldn\'t build this. Here\'s what is missing: fallback, object. You can finish it yourself on this page: /settings/automation/assignment-rules". Step 4: "I could not update the draft assignment rule because I need the unique target_id of the assignment rule you want to update and the user ID (not email) for the fallback user." No new card either time, so the only card left was the first one, which had expired.'],
      ['Related', 'NDC-3318 (items Tia creates cannot be updated or deleted), NDC-3342 (assignment rule with no criteria refused), NDC-3259 (internal IDs in replies).'],
      ['Evidence', `Jam ${JAM} (2:44–4:03). Annotated image attached.`], ['Account', 'The Jam reporter, CRM.'], ['Environment', ENV + ', Tia chat 45a284d9.']]) } };
(async () => { const dry = process.argv[2] === 'dry'; const log = [];
  const all = require('../out/plane-all-items-10dec.json');
  for (const [k, t] of Object.entries(NEW)) {
    if (done[k]?.id) { log.push(k + ' already filed NDC-' + done[k].seq); continue; }
    if (dry) { log.push(k + ' DRY ' + t.name); continue; }
    const c = await call('POST', '/work-items/', { name: t.name, description_html: t.html, priority: t.priority, state: BUG, labels: [LABEL], assignees: ASSIGNEES });
    if (c.s >= 300) { log.push(k + ' create ' + c.s + ' ' + c.t); continue; }
    done[k] = { id: c.j.id, seq: c.j.sequence_id }; fs.writeFileSync(OUT, JSON.stringify(done, null, 1));
    const cy = await call('POST', `/cycles/${CYCLE}/cycle-issues/`, { issues: [c.j.id] }); done[k].cycle = cy.s;
    const img = image(k, 'NDC-' + c.j.sequence_id, t.name, t.priority, t.card, t.rows, 'NEW BUG');
    done[k].attach = await attach(c.j.id, img); fs.writeFileSync(OUT, JSON.stringify(done, null, 1)); log.push(`${k} NDC-${c.j.sequence_id} create ${c.s} · cycle ${cy.s} · image ${done[k].attach}`); }
  // A: comment on 3259
  if (!done.A && !dry) { const id = all.find(x => x.sequence_id === 3259).id;
    const img = image('A', 'NDC-3259', 'Tia | Answers and action cards show internal field keys and raw IDs instead of field labels and names', 'low', CARD_A,
      [F('2–4', 'Setup-change card', 'Labels, user names, plain wording', 'Raw keys, JSON, user IDs'), F(5, 'Tia reply', 'No internal IDs asked of the user', 'Asks for target_id and user ID')], 'NEW CASE');
    const html = `<p><strong>New case, 10 Dec 2026:</strong> Jam ${JAM}, ${esc(ENV)}.</p>` + P([['Setup-change card', 'Asked to "create an assignment rule that assigns leads coming from import, webform, and API with no criteria, that assigns the new records to <user 1> and <user 2>", Tia showed a "New in Assignment rules" card whose lines are raw stored data: labels module, name, priority, channels, entries, fallback; entries = [{"condition":{"kind":"AlwaysTrue"},"target":{"kind":"Category","members":[{"userId":"7e5e7c27-…","kind":"User","order":0},{"userId":"d23fb4e0-…","kind":"User","order":1}]}}]; fallback = {"kind":"LeaveUnassigned"}; values "leads", "Api".'],
      ['Expected', 'Module Leads · Rule name · Priority · Channels Import, Web form, API · Criteria: none (all records) · Assign to: the two users by name, in order · If no one is available: leave unassigned.'],
      ['Replies', 'Asked to change the name and fallback, Tia answered "I need the unique target_id of the assignment rule … and the user ID (not email) for the fallback user", so it asks the user for internal IDs (the editing part is filed as NDC-' + (done.C?.seq || '?') + ').'],
      ['Evidence', 'NDC-3259-jam-05330b9b.png attached. Stays in Bug.']]);
    const p = await call('POST', `/work-items/${id}/comments/`, { comment_html: html }); const a = p.s < 300 ? await attach(id, img) : 'held';
    done.A = { comment: p.s, attach: a }; fs.writeFileSync(OUT, JSON.stringify(done, null, 1)); log.push(`A NDC-3259 comment ${p.s} · image ${a}`); }
  console.log(log.join('\n')); })();
