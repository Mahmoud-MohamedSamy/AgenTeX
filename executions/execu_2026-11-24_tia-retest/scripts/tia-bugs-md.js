const fs = require('fs'); const [inp, outp] = process.argv.slice(2);
const T = JSON.parse(fs.readFileSync(inp, 'utf8')).sort((a, b) => a.n - b.n);
const ent = s => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'");
const md = h => ent(String(h || '')
  .replace(/<image-component[^>]*>(<\/image-component>)?/g, '_[image in Plane]_ ')
  .replace(/<img[^>]*>/g, '_[image in Plane]_ ')
  .replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, (m, u, t) => t.replace(/<[^>]+>/g, '') === u ? u : `[${t.replace(/<[^>]+>/g, '')}](${u})`)
  .replace(/<(strong|b)>(.*?)<\/\1>/g, '**$2**').replace(/<(em|i)>(.*?)<\/\1>/g, '_$2_').replace(/<code>(.*?)<\/code>/g, '`$1`')
  .replace(/<li[^>]*>/g, '\n- ').replace(/<br\s*\/?>/g, '\n').replace(/<\/(p|div|h\d|ul|ol)>/g, '\n\n').replace(/<[^>]+>/g, ''))
  .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
const URL = n => `https://app.plane.so/ahmed-hegazy/browse/NDC-${n}/`;
const PR = { urgent: 0, high: 1, medium: 2, low: 3, none: 4 };
const NOTE = { 3283: 'QA note: retest on 10 Dec PASSED (workspace cap enforced; per-person limit passed 9 Dec). PASS comment not posted yet — please treat as fixed, QA will close it.', 3349: 'QA note: retest on 10 Dec PASSED (status shows the limit/cap correctly). PASS comment not posted yet — please treat as fixed, QA will close it.', 3326: 'QA note: 9 Dec retest result could not be confirmed either way; still open.', 3334: 'QA note: 9 Dec retest result could not be confirmed either way; still open.', 3350: 'QA note: 9 Dec retest result could not be confirmed either way; still open.', 3352: 'Teamspaces bug carrying the AI Features label; included because it is labelled AI and in the same list.', 3405: 'UI bug in the blueprint designer (the "Ask Tia" button).' };
const parents = T.filter(t => T.some(c => c.parentN === t.n));
const groups = [['Parent: Tia must do what the user can do (NDC-3685) and its child tickets', t => t.n === 3685 || t.parentN === 3685], ['Other open Tia bugs', t => !(t.n === 3685 || t.parentN === 3685)]];
let o = `# Tia — open bugs (state "Bug" in Plane)\n\nProject NDC · pulled from Plane on 13 Dec 2026 · ${T.length} tickets · test environment NDC-Staging\n\n`;
o += `**Rule for every ticket:** Tia acts as the person talking to it, with exactly that person's permissions in each app. It reads, offers and does only what that person could do themselves, makes changes only after the person confirms a card, and refuses with a plain reason when the person lacks the permission.\n\n`;
const c = {}; T.forEach(t => c[t.priority] = (c[t.priority] || 0) + 1);
o += `**By priority:** ${['urgent', 'high', 'medium', 'low'].filter(p => c[p]).map(p => `${p[0].toUpperCase() + p.slice(1)} ${c[p]}`).join(' · ')}\n\n`;
o += `**Where to start:** NDC-3685 is the parent feature ticket; its checklist of 149 user actions (with the last result for each) is at https://claude.ai/artifact/FKYyWL7UrXCwMiMYPUCW7z. Its 10 child bugs (NDC-3686 to NDC-3695) were found on 13 Dec. The other tickets come from the 23–24 Nov test cycle and the 9–10 Dec retest; the latest comment on each says what still fails.\n\n`;
o += `## Summary\n\n| Ticket | Priority | Title | Parent |\n|---|---|---|---|\n`;
for (const [g, f] of groups) { const L = T.filter(f).sort((a, b) => (a.n === 3685 ? -1 : b.n === 3685 ? 1 : 0) || PR[a.priority] - PR[b.priority] || a.n - b.n); o += `| **${g}** | | | |\n` + L.map(t => `| [NDC-${t.n}](${URL(t.n)}) | ${t.priority} | ${t.name.replace(/\|/g, '\\|')} | ${t.parentN ? 'NDC-' + t.parentN : ''} |`).join('\n') + '\n'; }
o += `\n---\n\n## Details\n`;
for (const [g, f] of groups) { o += `\n### ${g}\n`; const L = T.filter(f).sort((a, b) => (a.n === 3685 ? -1 : b.n === 3685 ? 1 : 0) || PR[a.priority] - PR[b.priority] || a.n - b.n);
  for (const t of L) { o += `\n#### NDC-${t.n} — ${t.name}\n\n- **Priority:** ${t.priority}\n- **Link:** ${URL(t.n)}\n- **Assignees:** ${t.assignees.join(', ') || '—'}\n${t.parentN ? `- **Parent:** NDC-${t.parentN}\n` : ''}- **Labels:** ${t.labels.join(', ')}\n`;
    if (NOTE[t.n]) o += `\n> ${NOTE[t.n]}\n`;
    o += `\n**Description**\n\n${md(t.desc) || '_(no description)_'}\n`;
    if (t.lastComment) o += `\n**Latest comment (${t.lastComment.at.slice(0, 10)})**\n\n${md(t.lastComment.html)}\n`; } }
fs.writeFileSync(outp, o); console.log('written', outp, o.length, 'chars');
