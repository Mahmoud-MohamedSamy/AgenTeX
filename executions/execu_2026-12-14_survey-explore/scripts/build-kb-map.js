const fs = require('fs');
const path = require('path');
const P = path.resolve(__dirname, '../../..');
const runDir = path.resolve(__dirname, '..');
const inv = JSON.parse(fs.readFileSync(path.join(runDir, 'kb-inventory.json'), 'utf8'));
const planHtml = fs.readFileSync(path.join(P, 'docs/zoho-survey/zoho-survey-test-plan-v3.html'), 'utf8');
const C = Function('return (' + planHtml.match(/const C = (\[[\s\S]*?\]);\n/)[1] + ')')();

const bySlug = new Map();
for (const a of inv.articles) {
  const slug = (a.url.split('/articles/')[1] || '').replace(/\.md$/, '');
  if (!slug) continue;
  const mdPath = path.join(runDir, 'kb-articles', a.url.split('/kb/survey/')[1].replace(/\//g, '__'));
  let title = slug.replace(/-\d+-\d+-\d+$/, '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  try {
    const first = fs.readFileSync(mdPath, 'utf8').split(/\r?\n/).find(l => l.startsWith('# '));
    if (first) title = first.slice(2).replace(/\s+/g, ' ').trim();
  } catch (e) {}
  const titleOverrides = {
    'overview-12-5-2025': 'Zoho Survey Overview',
    'overview-4-9-2026': 'Reports Overview',
    'questions-general-features': 'Question General Features',
    'exporting-individual-responses': 'Export Individual Responses (PDF)',
    'export-responses': 'Export Responses (CSV / XLSX / PDF)'
  };
  if (titleOverrides[slug]) title = titleOverrides[slug];
  bySlug.set(slug, { slug, title, url: a.url.replace(/\.md$/, ''), sec: a.sec });
}
const A = (...slugs) => slugs.map(s => {
  if (!bySlug.has(s)) throw new Error('Unknown KB slug: ' + s);
  const a = bySlug.get(s);
  return { title: a.title, url: a.url };
});

const overrides = {
  'SL-01': A('create-survey-from-scratch'), 'SL-02': A('create-survey-from-scratch'),
  'SL-09': A('copy-existing-surveys'), 'SL-10': A('close-survey'), 'SL-12': A('transfer-survey'), 'SL-13': A('copy-existing-surveys', 'share-survey'),
  'CR-01': A('create-survey-using-templates'), 'CR-02': A('create-surveys-using-quick-editor'), 'CR-03': A('import-survey', 'upgrade-downgrade-billing'),
  'CR-04': A('question-bank'), 'CR-05': A('create-surveys-using-quick-editor'), 'CR-06': A('import-survey', 'upgrade-downgrade-billing'),
  'PG-06': A('custom-variables', 'questions-and-pages'), 'PG-07': A('questions-and-pages', 'skip-logic'),
  'QT-33': A('edit-or-change-question-type'), 'QT-34': A('edit-or-change-question-type'), 'QT-35': A('csat-score'),
  'QS-09': A('custom-script-using-javascript'), 'QS-11': A('what-is-the-autofill-feature', 'how-does-the-pre-populate-answers-option-work'),
  'QS-12': A('can-i-add-pictures-and-videos-in-my-survey'), 'QS-13': A('validat'),
  'LG-15': A('skip-logic', 'survey-end-page'), 'LG-16': A('custom-script-using-javascript'),
  'VR-01': A('custom-variables', 'create-variables-to-pass-data-as-url-parameters'),
  'VR-02': A('create-variables-to-pass-data-as-url-parameters'), 'VR-03': A('how-does-the-insert-variable-feature-work'),
  'VR-04': A('what-is-the-autofill-feature'), 'VR-05': A('custom-variables'), 'VR-06': A('skip-logic', 'custom-variables'),
  'VR-07': A('encrypt-parameter-values', 'custom-variables'), 'VR-08': A('how-does-the-insert-variable-feature-work'),
  'ST-01': A('introduction-page'), 'ST-02': A('terms-and-conditions'), 'ST-03': A('survey-end-page'),
  'ST-04': A('survey-end-page', 'how-can-i-redirect-a-person-to-another-page-when-they-complete-a-survey'),
  'ST-05': A('survey-preferences'), 'ST-06': A('header', 'footer'), 'ST-07': A('save-and-continue-later'),
  'ST-08': A('timer'), 'ST-09': A('survey-disqualification-page', 'closed-survey-page'), 'ST-10': A('social-media-preview'),
  'ST-11': A('general-restrictions'), 'ST-12': A('scoring', 'assign-negative-scores-to-incorrect-answers'),
  'ST-13': A('response-restriction'), 'ST-14': A('survey-end-page', 'closed-survey-page'), 'ST-15': A('survey-end-page'),
  'ST-17': A('response-preferences'), 'ST-18': A('timer'), 'ST-19': A('save-and-continue-later'),
  'ST-20': A('assign-grades-to-scores', 'create-certificates-for-a-quiz'),
  'TH-03': A('survey-themes', 'zoho-survey-accessibility-controls'),
  'LN-03': A('view-responses-in-other-languages'), 'LN-05': A('how-do-i-change-the-language-of-the-user-interface-in-zoho-survey'),
  'PB-04': A('embed-survey-on-a-website'), 'PB-07': A('create-qr-code-for-your-survey'),
  'PB-08': A('create-unique-survey-urls-using-csv-file-upload'), 'PB-09': A('send-survey-through-social-media-3-7-2026'),
  'PB-11': A('embed-survey-on-a-website'), 'PB-13': A('offline-surveys', 'kiosk-mode'),
  'PB-14': A('website-insert'),
  'EM-02': A('customize-the-email-invitation-template'), 'EM-03': A('schedule-an-email-invite', 'set-up-recurring-email-invite'),
  'EM-05': A('is-it-possible-to-resend-a-reminder-to-recipients-who-haven-t-responded-yet'),
  'EM-07': A('email-distribution'), 'EM-09': A('customize-the-email-invitation-template', 'embed-a-survey-question-in-the-email'),
  'EM-10': A('domain-authentication-dkim'),
  'RS-01': A('set-cut-off-date-and-time'), 'RS-05': A('configure-response-update-permissions'),
  'RS-06': A('password-restriction'), 'RS-07': A('ip-address-restriction'),
  'RS-08': A('article-3-6-2022', 'limiting-responses-for-each-collector'),
  'RS-09': A('article-3-6-2022'), 'RS-10': A('general-restrictions'),
  'RS-11': A('set-cut-off-date-and-time'), 'RS-12': A('article-3-6-2022'),
  'RS-13': A('create-unique-survey-urls-using-csv-file-upload', 'set-up-hash-algorithm-for-the-collector'),
  'RS-14': A('article-3-6-2022', 'sending-email-alerts-when-quota-is-complete'),
  'RT-09': A('publish-your-survey', 'close-survey'), 'RT-10': A('preview'), 'RT-14': A('zoho-survey-accessibility-controls'),
  'RP-03': A('show-or-hide-columns-in-the-response-grid', 'manage-custom-views-for-responses'),
  'RP-04': A('manage-response-tags', 'response-notes'), 'RP-06': A('delete-responses', 'trash-responses'),
  'RP-07': A('delete-responses'), 'RP-11': A('response-notes', 'trash-responses'),
  'AN-02': A('net-promoter-score'), 'AN-03': A('csat-score'), 'AN-05': A('create-and-manage-filters'),
  'AN-06': A('create-and-manage-filters'), 'AN-07': A('cross-tab-report'), 'AN-08': A('trend-report'),
  'AN-09': A('dashboard-27-6-2025'), 'AN-10': A('share-report'), 'AN-11': A('schedule-report'),
  'AN-12': A('export-responses'), 'AN-13': A('export-responses'), 'AN-14': A('exporting-individual-responses'),
  'AN-15': A('text-analysis'), 'AN-16': A('cross-tab-report', 'csat-score'), 'AN-17': A('csat-score'),
  'AN-18': A('survey-export-management', 'export-responses'),
  'HB-01': A('zoho-crm'), 'HB-02': A('zoho-crm', 'how-can-i-map-contact-information-collected-from-a-survey-first-name-last-name-billing-address-and-so-on-to-crm'),
  'HB-03': A('zoho-desk-integration-20-6-2025'), 'HB-04': A('zoho-desk-integration-20-6-2025'),
  'HB-05': A('trigger-email'), 'HB-06': A('webhook'), 'HB-07': A('zoho-crm'), 'HB-08': A('zoho-crm'),
  'HB-09': A('webhook'), 'HB-10': A('trigger-email'),
  'AD-01': A('roles-and-permissions', 'various-roles-in-zoho-survey'), 'AD-02': A('share-survey'),
  'AD-03': A('view-audit-logs'), 'AD-04': A('review', 'how-can-i-share-the-survey-with-my-manager-for-feedback-before-launching'),
  'AD-05': A('custom-field-encryption'), 'AD-06': A('roles-and-permissions'), 'AD-07': A('custom-field-encryption'),
  'API-01': A('overview-12-5-2025'), 'API-02': A('trigger-invitations-using-zoho-survey-api-10-7-2024'),
  'API-03': A('overview-12-5-2025'), 'PF-01': A('questions-and-pages'), 'PF-02': A('overview-4-9-2026'),
  'PF-03': A('publish-your-survey'), 'PF-04': A('survey-export-management'),
  'HP-01': A('introduction-page'), 'HP-02': A('skip-logic'), 'HP-03': A('default-language-and-additional-languages-19-7-2022'),
  'HP-04': A('survey-end-page', 'closed-survey-page'), 'HP-05': A('preview'), 'HP-06': A('save-and-continue-later'),
  'HP-07': A('set-up-portals'), 'RR-02': A('summary-of-responses'), 'RR-03': A('individual-responses'),
  'RR-04': A('dashboard-27-6-2025'), 'RR-05': A('export-responses'), 'RR-06': A('summary-of-responses'),
  'RR-07': A('csat-score'), 'RR-08': A('individual-responses'), 'RR-09': A('overview-4-9-2026'),
  'CI-01': A('zoho-crm'), 'CI-02': A('how-do-i-remove-my-crm-integration'),
  'CI-06': A('will-survey-responses-automatically-create-new-records-or-update-existing-records-in-zoho-crm'),
  'CI-07': A('if-a-lead-or-contact-is-already-in-zoho-crm-will-survey-responses-update-the-existing-record'),
  'CI-10': A('how-do-i-view-survey-responses-linked-to-a-crm-record'), 'CI-11': A('how-do-i-view-survey-responses-linked-to-a-crm-record'),
  'CI-12': A('how-do-i-view-survey-responses-linked-to-a-crm-record'), 'CI-13': A('can-i-send-out-surveys-from-within-crm'),
  'LS-08': A('overview-12-5-2025'), 'CP-03': A('copy-existing-surveys'), 'CP-04': A('copy-existing-surveys'),
  'CP-05': A('import-survey'), 'CP-06': A('create-surveys-using-ai'), 'CP-08': A('copy-existing-surveys'),
  'ED-08': A('skip-logic', 'custom-script-variable'), 'ED-15': A('default-language-and-additional-languages-19-7-2022'),
  'ED-16': A('default-language-and-additional-languages-19-7-2022'), 'ED-17': A('default-language-and-additional-languages-19-7-2022'),
  'ED-19': A('questions-and-pages'), 'ED-20': A('questions-and-pages'), 'TM-05': A('survey-themes'),
  'TM-06': A('survey-themes'), 'TM-07': A('survey-themes', 'default-language-and-additional-languages-19-7-2022'),
  'TG-01': A('working-with-tags-13-2-2024'), 'TG-02': A('working-with-tags-13-2-2024'), 'TG-03': A('tagging-in-zoho-survey'),
  'SM-01': A('dashboard'), 'SM-05': A('dashboard', 'view-responses'), 'SM-06': A('dashboard'),
  'SM-07': A('dashboard'), 'SM-09': A('dashboard'), 'PU-09': A('close-survey'),
  'BR-02': A('set-up-portals'), 'BR-04': A('set-up-portals', 'white-label'), 'BR-13': A('roles-and-permissions'),
  'BR-14': A('roles-and-permissions'), 'BR-18': A('survey-themes', 'default-language-and-additional-languages-19-7-2022'),
  'BR-20': A('view-audit-logs'), 'BR-21': A('set-up-portals'), 'CO-05': A('upgrade-downgrade-billing'),
  'US-07': A('can-i-remove-a-user-from-one-of-my-departments'), 'US-08': A('can-i-remove-a-user-from-one-of-my-departments'),
  'US-11': A('view-audit-logs'), 'PM-05': A('view-audit-logs'), 'PM-09': A('publish-your-survey'),
  'PM-10': A('export-responses'), 'PM-11': A('share-survey'), 'PM-15': A('survey-themes'),
  'PM-16': A('various-roles-in-zoho-survey'), 'PM-17': A('share-survey'), 'PM-19': A('view-audit-logs'),
  'PM-20': A('roles-and-permissions'), 'SH-03': A('share-report'), 'SH-05': A('managing-your-surveys'),
  'SH-07': A('transfer-survey'), 'SH-08': A('view-audit-logs'), 'AL-03': A('view-audit-logs'),
  'AL-09': A('view-audit-logs'), 'AL-11': A('view-audit-logs'), 'RB-04': A('survey-themes', 'create-survey-using-templates'),
  'RB-06': A('managing-your-surveys'), 'RB-07': A('view-audit-logs')
};

const qtMap = {
  1: 'multiple-choice-question-one-answer-many-answers', 2: 'multiple-choice-question-one-answer-many-answers',
  3: 'multiple-choice-question-one-answer-many-answers', 4: 'multiple-choice-question-one-answer-many-answers',
  5: 'dropdown-one-answer-many-answers', 6: 'image-selection', 7: 'image-selection',
  8: 'rating', 9: 'rating', 10: 'star-rating', 11: 'net-promoter-score', 12: 'slider-scale',
  13: 'continuous-sum', 14: 'ranking', 15: 'boolean-yes-no', 16: 'matrix', 17: 'matrix',
  18: 'matrix', 19: 'matrix', 20: 'matrix', 21: 'short-answer', 22: 'short-answer',
  23: 'long-answer', 24: 'number-question', 25: 'email-question', 26: 'date-time',
  27: 'multiple-textboxes', 28: 'contact-information', 29: 'signature', 30: 'file-upload',
  31: 'file-upload', 32: 'heading-description', 36: 'boolean-yes-no', 37: 'matrix',
  38: 'date-time', 39: 'rating', 40: 'net-promoter-score', 41: 'image-selection'
};

const prefixDefaults = {
  SL: ['managing-your-surveys', 'search-surveys'],
  CR: ['create-a-survey'],
  PG: ['questions-and-pages'],
  QT: ['questions-general-features'],
  QS: ['questions-general-features', 'validat'],
  LG: ['skip-logic'],
  VR: ['custom-variables'],
  ST: ['survey-preferences'],
  TH: ['survey-themes'],
  TM: ['survey-themes'],
  LN: ['default-language-and-additional-languages-19-7-2022', 'response-translation'],
  PB: ['collectors', 'create-a-web-link-for-your-survey-2-7-2026'],
  PU: ['collectors', 'publish-your-survey'],
  EM: ['send-survey-invitation-via-zoho-survey', 'import-contacts-for-email-invitations'],
  RS: ['general-restrictions', 'response-restriction'],
  RT: ['preview', 'zoho-survey-accessibility-controls'],
  HP: ['publish-your-survey'],
  RP: ['individual-responses', 'manage-individual-responses'],
  RR: ['overview-4-9-2026'],
  AN: ['summary-of-responses'],
  HB: ['trigger-functions'],
  CI: ['zoho-crm'],
  AD: ['roles-and-permissions'],
  AL: ['view-audit-logs'],
  RB: ['managing-your-surveys'],
  LS: ['managing-your-surveys'],
  CP: ['create-a-survey'],
  ED: ['questions-and-pages'],
  TP: ['create-survey-using-templates'],
  TG: ['working-with-tags-13-2-2024'],
  SM: ['dashboard'],
  BR: ['set-up-portals', 'department-setup'],
  CO: ['portal-information', 'department-information'],
  US: ['roles-and-permissions'],
  PR: ['roles-and-permissions'],
  PM: ['roles-and-permissions'],
  SH: ['share-survey'],
  API: ['overview-12-5-2025'],
  PF: ['overview-4-9-2026']
};
const taviOnlyPrefixes = new Set(['BR', 'CO', 'PR', 'PM']);

const map = {};
for (const c of C) {
  const id = c[0], [prefix, num] = id.split('-');
  let kb = overrides[id] || (prefix === 'QT' && qtMap[Number(num)] ? A(qtMap[Number(num)]) : A(...(prefixDefaults[prefix] || ['overview-12-5-2025'])));
  if (id === 'QT-38') kb = A('date-time', 'number-question');
  if (id === 'QT-28') kb = A('full-name', 'contact-information');
  if (id === 'RB-01') kb = A('managing-your-surveys');
  map[id] = {
    ticket: c[7] || null,
    kb,
    note: taviOnlyPrefixes.has(prefix) ? 'Closest Zoho baseline (TAVI PRD)' : null
  };
}

const missing = C.filter(c => !map[c[0]]?.kb?.length);
if (missing.length) console.log('Missing KB:', missing.map(c => c[0]));
fs.writeFileSync(path.join(P, 'docs/zoho-survey/survey-kb-map.json'), JSON.stringify(map, null, 2));
const uniqueUrls = new Set(Object.values(map).flatMap(v => v.kb.map(k => k.url)));
console.log('Mapped', Object.keys(map).length, 'cases to', uniqueUrls.size, 'verified Zoho KB articles.');
