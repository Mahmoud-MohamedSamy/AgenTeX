// node build.js : write the full survey content (34 question types + validation + logic) via PUT /content,
// then read back /content and /content/check.
const path = require('path');
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../build';
fs.mkdirSync(OUT, { recursive: true });
const SURVEY = '3dbde4d7-e738-4017-b818-838e3fd85a38';
const BRAND = '1b7b8ed1-8a4f-5862-8939-fdd649e6a42f';
const BASE = `/api/v1/survey/brands/${BRAND}/surveys/${SURVEY}`;

// --- helpers to build question objects
const q = (id, type, text, extra = {}) => ({ id, type, text, ...extra });
const opt = (id, label, export_value = null) => export_value ? { id, label, export_value } : { id, label };
const cond = (id, question_id, operator, value, row_id = null) => ({ id, subject: { kind: 'question', question_id, row_id }, operator, value });
const group = (conditions, join = 'and', pattern = null) => ({ join, pattern, conditions });

(async () => {
  await withSession(async ({ page }) => {
    // generate ids in page context
    const ids = await page.evaluate(() => {
      const u = () => crypto.randomUUID();
      const o = {};
      const grab = (n) => Array.from({ length: n }, u);
      o.pages = { welcome: u(), p1: u(), p2: u(), p3: u(), p4: u(), p5: u(), end: u(), disq: u() };
      o.q = {}; ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34'].forEach(k => o.q[k] = u());
      o.o = {}; for (const k of ['q1r','q1g','q1b','q2a','q2b','q2c','q3a','q3b','q3c','q4a','q4b','q4c','q5a','q5b','q5c','q7a','q7b','q7c','q14a','q14b','q14c']) o.o[k] = u();
      o.row = {}; for (const k of ['r1','r2','r3']) o.row[k] = u();
      o.col = {}; for (let i = 1; i <= 12; i++) o.col['c' + i] = u();
      o.rules = { skip1: u(), skip3: u(), c1: u(), c2: u(), c3: u(), adl: u() };
      return o;
    });
    const { q: Q, o: O, row: R, col: C, rules: RL } = ids;

    const content = {
      schema_version: 1,
      pages: [
        { id: ids.pages.welcome, kind: 'welcome', title: 'QA TAVI QT All Types', description: 'Test survey that exercises every question type, answer validation and survey logic.', questions: [], skip_rules: [] },
        {
          id: ids.pages.p1, kind: 'questions', title: 'Choice questions', description: null,
          questions: [
            q(Q.q1, 'choice_one', 'Pick a colour', {
              required: true, required_message: 'Please pick a colour to continue.',
              options: [opt(O.q1r, 'Red', 'R'), opt(O.q1g, 'Green', 'G'), opt(O.q1b, 'Blue', 'B')],
              config: {},
            }),
            q(Q.q2, 'choice_many', 'Toppings you like (shown only if you picked Red)', {
              validation: { min_selected: 1, max_selected: 2, error_message: 'Pick 1 or 2 toppings.' },
              display_logic: { mode: 'show_if', when: group([cond('C1', Q.q1, 'selected', [O.q1r])]) },
              options: [opt(O.q2a, 'Cheese'), opt(O.q2b, 'Mushrooms'), opt(O.q2c, 'Pepperoni')],
              config: {},
            }),
            q(Q.q3, 'dropdown_one', 'Pick a city', {
              required: true,
              options: [opt(O.q3a, 'Cairo'), opt(O.q3b, 'Alexandria'), opt(O.q3c, 'Luxor')],
              config: {},
            }),
            q(Q.q4, 'dropdown_many', 'Animals you like (option "Bird" only if you picked Blue)', {
              required: true,
              answer_display_logic: [{ id: RL.adl, option_ids: [O.q4c], mode: 'show_when', when: group([cond('C1', Q.q1, 'selected', [O.q1b])]) }],
              options: [opt(O.q4a, 'Cat'), opt(O.q4b, 'Dog'), opt(O.q4c, 'Bird')],
              config: {},
            }),
            q(Q.q5, 'image_choice', 'Pick a picture', {
              options: [opt(O.q5a, 'Sun'), opt(O.q5b, 'Moon'), opt(O.q5c, 'Star')],
              config: {},
            }),
            q(Q.q6, 'yes_no', 'Do you agree to proceed?', {
              required: true, required_message: 'Please answer Yes or No.',
              options: [opt(crypto.randomUUID ? '' : '', '')].slice(1), // placeholder removed below
              config: {},
            }),
            q(Q.q7, 'ranking', 'Rank these fruits', {
              required: true,
              options: [opt(O.q7a, 'Apple'), opt(O.q7b, 'Banana'), opt(O.q7c, 'Orange')],
              config: {},
            }),
          ],
          skip_rules: [
            { id: RL.skip1, when: group([cond('C1', Q.q6, 'selected', [yesId])]), action: { kind: 'disqualify' } },
          ],
        },
        {
          id: ids.pages.p2, kind: 'questions', title: 'Text and number questions', description: null,
          questions: [
            q(Q.q8, 'short_text', 'Your first name', {
              required: true, validation: { min_length: 2, max_length: 50, error_message: 'Enter 2 to 50 characters.' },
              config: {},
            }),
            q(Q.q9, 'long_text', 'Tell us why not (shown only if you answered No above)', {
              validation: { max_length: 500, error_message: 'Keep it under 500 characters.' },
              display_logic: { mode: 'show_if', when: group([cond('C1', Q.q6, 'selected', [noId])]) },
              config: {},
            }),
            q(Q.q10, 'number', 'Your age', {
              required: true, validation: { min_value: 18, max_value: 99, error_message: 'Age must be between 18 and 99.' },
              config: {},
            }),
            q(Q.q11, 'email', 'Your email address', {
              required: true, required_message: 'We need your email.', validation: { error_message: 'That does not look like an email address.' },
              config: {},
            }),
            q(Q.q12, 'phone', 'Your phone number', {
              required: true, validation: { error_message: 'That does not look like a phone number.' },
              config: {},
            }),
            q(Q.q13, 'date_time', 'Preferred appointment date', {
              required: true, validation: { min_date: '2026-01-01', max_date: '2027-12-31', error_message: 'Pick a date between 2026 and 2027.' },
              config: { date_mode: 'date' },
            }),
            q(Q.q14, 'constant_sum', 'Split 100 points between these three', {
              required: true, validation: { error_message: 'The points must add up to 100.' },
              options: [opt(O.q14a, 'Speed'), opt(O.q14b, 'Quality'), opt(O.q14c, 'Price')],
              config: { sum_total: 100 },
            }),
          ],
          skip_rules: [],
        },
        {
          id: ids.pages.p3, kind: 'questions', title: 'Rating questions', description: null,
          questions: [
            q(Q.q15, 'rating_scale', 'How satisfied are you overall?', {
              required: true,
              options: [],
              config: { scale_min: 1, scale_max: 5, scale_step: 1, scale_labels: { start: 'Poor', middle: 'OK', end: 'Great' } },
            }),
            q(Q.q16, 'star_rating', 'Rate our service', { required: true, options: [], config: { star_count: 5 } }),
            q(Q.q17, 'emoji_rating', 'How do you feel today?', { required: true, options: [], config: {} }),
            q(Q.q18, 'nps', 'How likely are you to recommend us?', { required: true, options: [], config: {} }),
            q(Q.q19, 'csat', 'How satisfied are you with support?', { required: true, options: [], config: {} }),
            q(Q.q20, 'ces', 'How easy was it to use?', { required: true, options: [], config: {} }),
            q(Q.q21, 'slider', 'Pick a value between 0 and 100', {
              required: true, validation: { min_value: 10, max_value: 90, error_message: 'Move the slider between 10 and 90.' },
              options: [], config: { scale_min: 0, scale_max: 100, scale_step: 5, scale_labels: { start: 'Low', end: 'High' } },
            }),
          ],
          skip_rules: [
            { id: RL.skip3, when: group([cond('C1', Q.q18, 'between', [0, 6])]), action: { kind: 'end' } },
          ],
        },
        {
          id: ids.pages.p4, kind: 'questions', title: 'Matrix questions', description: null,
          questions: [
            q(Q.q22, 'matrix_choice_one', 'Rate each statement (one answer per row)', {
              required: true,
              rows: [opt(R.r1, 'The product is reliable'), opt(R.r2, 'Support is helpful')],
              columns: [opt(C.c1, 'Agree'), opt(C.c2, 'Neutral'), opt(C.c3, 'Disagree')],
              config: {},
            }),
            q(Q.q23, 'matrix_choice_many', 'Pick all that apply per row', {
              rows: [opt(R.r1, 'Feature A'), opt(R.r2, 'Feature B')],
              columns: [opt(C.c4, 'Use it daily'), opt(C.c5, 'Recommend it'), opt(C.c6, 'Want improvements')],
              config: {},
            }),
            q(Q.q24, 'matrix_likert', 'Likert scale per statement', {
              required: true,
              rows: [opt(R.r1, 'Statements are clear'), opt(R.r2, 'The survey is too long')],
              columns: [opt(C.c7, 'Strongly disagree'), opt(C.c8, 'Disagree'), opt(C.c9, 'Neutral'), opt(C.c10, 'Agree'), opt(C.c11, 'Strongly agree')],
              config: {},
            }),
            q(Q.q25, 'matrix_star', 'Stars per item', {
              required: true,
              rows: [opt(R.r1, 'Website'), opt(R.r2, 'Mobile app')],
              columns: [opt(C.c6, '1 star'), opt(C.c7, '2 stars'), opt(C.c8, '3 stars'), opt(C.c9, '4 stars'), opt(C.c10, '5 stars')],
              config: {},
            }),
            q(Q.q26, 'matrix_dropdown', 'Pick one option per row', {
              rows: [opt(R.r1, 'Preferred city'), opt(R.r2, 'Backup city')],
              columns: [opt(C.c11, 'Choice 1'), opt(C.c12, 'Choice 2')],
              options: [opt(O.q3a, 'Cairo'), opt(O.q3b, 'Alexandria'), opt(O.q3c, 'Luxor')],
              config: {},
            }),
            q(Q.q27, 'matrix_grid', 'Enter values in the grid', {
              rows: [opt(R.r1, 'Week 1'), opt(R.r2, 'Week 2')],
              columns: [opt(C.c4, 'Hours'), opt(C.c5, 'Score')],
              config: {},
            }),
          ],
          skip_rules: [],
        },
        {
          id: ids.pages.p5, kind: 'questions', title: 'Contact and other questions', description: null,
          questions: [
            q(Q.q28, 'full_name', 'Your full name', { required: true, config: {} }),
            q(Q.q29, 'contact_info', 'How can we reach you?', { config: { contact_fields: ['email', 'phone', 'address'] } }),
            q(Q.q30, 'file_upload', 'Upload a document', { config: { max_file_size_mb: 5, file_types: ['image', 'pdf'] } }),
            q(Q.q31, 'signature', 'Sign to confirm', { required: true, config: {} }),
            q(Q.q32, 'heading', 'Almost done - final questions', { config: {} }),
            q(Q.q33, 'consent', 'I agree to the terms of this test survey', { required: true, config: {} }),
            q(Q.q34, 'hidden_field', 'Hidden tracking field', { config: { variable_name: 'booking_ref' } }),
          ],
          skip_rules: [],
        },
        { id: ids.pages.end, kind: 'end', title: 'Thank you!', description: 'Your test response has been recorded.', questions: [], skip_rules: [] },
        { id: ids.pages.disq, kind: 'disqualified', title: 'Thank you', description: 'You do not meet the criteria for this survey.', questions: [], skip_rules: [] },
      ],
      settings: {
        progress_bar: true, question_numbers: true, back_button: true, captcha: false,
        button_labels: { next: null, previous: null, submit: null },
        anonymous: false, scoring: { enabled: false },
        special_pages: { end: null, closed: null, disqualified: null, limit_reached: null },
        languages: [], response_limit: null, close_at: null, response_limit_action: null,
      },
      theme: { base_theme_id: null, colors: { primary: null, background: null, text: null, button: null }, font_en: null, font_ar: null, text_size: null, button_shape: null, base_theme_version: null },
      translations: {},
    };

    // yes_no options: default Yes/No with fixed ids
    const yesId = '11111111-1111-4111-8111-111111111111';
    const noId = '22222222-2222-4222-8222-222222222222';
    content.pages[1].questions[5].options = [opt(yesId, 'Yes'), opt(noId, 'No')];
    // fix references to yes/no values
    content.pages[1].skip_rules[0].when.conditions[0].value = yesId;
    content.pages[2].questions[1].display_logic.when.conditions[0].value = noId;

    fs.writeFileSync(OUT + '/content-sent.json', JSON.stringify(content, null, 1));

    const result = await page.evaluate(async ([base, body]) => {
      const t = document.cookie.split('; ').find(c => c.startsWith('aw_staging_access_token='))?.split('=').slice(1).join('=');
      const H = { 'content-type': 'application/json', 'x-app-key': 'survey', authorization: 'Bearer ' + t, accept: 'application/json' };
      const cur = await fetch(base + '/content', { headers: H });
      const curJson = JSON.parse(await cur.text());
      const version = curJson.data.version;
      const put = await fetch(base + '/content', { method: 'PUT', headers: { ...H, 'if-match': String(version) }, body });
      const putText = await put.text();
      const check = await fetch(base + '/content/check', { headers: H });
      const checkText = await check.text();
      const get = await fetch(base + '/content', { headers: H });
      const getText = await get.text();
      return { version, putStatus: put.status, putText: putText.slice(0, 3000), checkStatus: check.status, checkText: checkText.slice(0, 6000), getStatus: get.status, getText: getText.slice(0, 400000) };
    }, [BASE, JSON.stringify(content)]);

    console.log('version was', result.version);
    console.log('PUT', result.putStatus, result.putText.slice(0, 1200));
    console.log('CHECK', result.checkStatus, result.checkText.slice(0, 3000));
    fs.writeFileSync(OUT + '/content-readback.json', result.getText);
    console.log('GET', result.getStatus, 'readback saved,', result.getText.length, 'chars');
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
