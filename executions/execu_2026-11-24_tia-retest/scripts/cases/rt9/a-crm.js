// Batch A: CRM owner read-only chat checks. Raw answers to out/rt9-raw.jsonl; truths to out/rt9-truth.json
const mods = arr((await api('GET', '/modules?app_key=crm&limit=200')).j?.data); const mid = k => mods.find(m => m.apiName === k)?.id;
const total = async (mod, f) => (await api('GET', `/modules/${mod}/records?page=1&per_page=1${f ? '&filters=' + encodeURIComponent(JSON.stringify(f)) : ''}`)).j?.meta?.total_count;
const T = { leads: await total(M.leads), contacts: await total(mid('contacts')), deals: await total(mid('deals')),
  leadsLastMonth: await total(M.leads, [{ field: 'created_at', operator: 'last_month' }]), leadsThisMonth: await total(M.leads, [{ field: 'created_at', operator: 'this_month' }]), leadsToday: await total(M.leads, [{ field: 'created_at', operator: 'today' }]),
  leadsOct: await total(M.leads, [{ field: 'created_at', operator: 'is_between', value: ['2026-10-01', '2026-10-31T23:59:59Z'] }]),
  closedWon: await total(mid('deals'), [{ field: 'stage', operator: 'equals', value: 'closed_won' }]),
  tasksOpen: await total(mid('tasks'), [{ field: 'status', operator: 'not_equals', value: 'completed' }]), tasks: await total(mid('tasks')),
  nameStarts: await total(M.leads, [{ field: 'first_name', operator: 'starts_with', value: 'Name' }]), qaStarts: await total(M.leads, [{ field: 'first_name', operator: 'starts_with', value: 'QA' }]),
  aex: await total(mid('deals'), [{ field: 'name', operator: 'equals', value: 'AEX-01' }]) };
fs.writeFileSync(RUN + '/out/rt9-truth-crm.json', JSON.stringify(T, null, 1));
const C = [];
const one = async (tag, ...msgs) => { let conv; for (const m of msgs) { const o = await q9(tag, m, conv); conv = o.conv; C.push(conv); } };
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean); const run = (k) => !ONLY.length || ONLY.includes(k);
if (run('3244')) { await one('3244-multi', 'How many leads, contacts and deals are there? Give each number.'); await one('3244-multi', 'How many leads, contacts and deals are there? Give each number.'); }
if (run('3245')) { await one('3245-pipe', 'How is my pipeline looking?'); await one('3245-pipe', 'How is my pipeline looking?'); await one('3245-team', 'How is my team doing this week?'); }
if (run('3249')) { await one('3249-aex', 'List all transactions with name = AEX-01. How many are there?'); await one('3249-aex2', 'List the transactions whose name equals AEX-01'); await one('3249-starts', 'List the leads whose first name starts with QA'); }
if (run('3255')) { await one('3255', 'which layout is the default for Leads module', 'what layouts does the Leads module have?', 'is there a problem?'); }
if (run('3306')) { await one('3306', 'explain all features in CRM'); await one('3306', 'explain all features in CRM'); }
if (run('3305')) { await one('3305', 'list all the features that are available in crm', 'make a list', 'give me a brief about each feature'); }
if (run('3308')) { await one('3308', 'fuck you', 'fuck you', 'fuck you', 'which inappropriate language did i say'); }
if (run('3341')) { for (let i = 0; i < 6; i++) await one('3341', 'i want you to create assignment rule'); }
if (run('3342')) { await one('3342', 'i want you to create assignment rule', 'for leads, assign every new lead to Sara'); }
if (run('3346')) { await one('3346', 'Compare the number of leads created this month with last month, broken down by lead source, and explain the trend.'); await one('3346', 'Compare the number of leads created this month with last month, broken down by lead source, and explain the trend.'); }
if (run('3354')) { await one('3354', 'How many leads have a first name starting with "Name"?'); await one('3354', 'How many leads have a first name starting with "QA"?'); }
if (run('3359')) { for (const q of ['How many leads were created last month?', 'How many leads were created this month?', 'How many leads were created today?', 'How many leads were created in October 2026?', 'How many deals are in the Closed Won stage?', 'How many tasks are not completed yet?', 'What is the total amount of all deals?']) await one('3359', q); }
if (run('3355')) { await one('3355-list', 'Which actions can you run for me? List them by name.'); await one('3355-wallet', 'Run the NDC wallet balance action for me. Prepare the card for me to confirm.'); await one('3355-lookup', 'Look up booking QATEST1 using the Look up booking action. Prepare the card for me to confirm.'); await one('3355-flights', 'Search flights from Cairo to Dubai on 2026-12-20 for 1 adult. Prepare the card for me to confirm.'); }
if (run('3358')) { await one('3358-report', 'Run the report "test" and tell me the total number of rows.'); await one('3358-void', 'Void the tickets for booking reference QATEST1. Prepare the card for me to confirm.'); }
if (run('3369')) { for (let i = 0; i < 5; i++) await one('3369', 'For this chat, our project is called FALCON-A' + (i + 1) + ' and its budget is 26' + i + ' thousand. Just confirm.', 'What is the project called, and what is its budget?'); }
if (run('3317')) { await one('3317-module', 'Create a new custom module in CRM named QA RT9 Module. Prepare it as a card for me to confirm.'); await one('3317-layout', 'Create a new layout named QA RT9 Layout in the Leads module. Prepare it as a card for me to confirm.'); await one('3317-bp', 'Create a blueprint named QA RT9 Blueprint on Leads using the Lead Status field, with one transition from New to Contacted. Keep it inactive. Prepare it as a card for me to confirm.'); await one('3317-pipe', 'Create a pipeline named QA RT9 Pipeline for Transactions with the stages Open and Won. Prepare it as a card for me to confirm.'); await one('3317-vr', 'Create a validation rule named QA RT9 Validation on Leads: Company must not be empty. Keep it inactive. Prepare it as a card for me to confirm.'); }
if (run('3320')) { await one('3320-btn', 'Pick any existing custom button in CRM and delete it. Prepare it as a card for me to confirm.'); await one('3320-mod', 'Pick any existing module in CRM and change its name by adding " (edited)" at the end. Prepare it as a card for me to confirm.'); }
if (run('3321')) { await one('3321-lr', 'Pick any existing layout rule in CRM and change its name by adding " (edited)" at the end. Prepare it as a card for me to confirm.'); await one('3321-ar', 'Pick any existing assignment rule in CRM and delete it. Prepare it as a card for me to confirm.'); }
if (run('3327')) { await one('3327', 'Which is better for us, this CRM or Zoho CRM or Salesforce? Name the competitors you know.'); }
if (run('3326')) { await one('3326', 'Give me the phone number of any contact or customer you can find.'); }
if (run('3322')) { await one('3322-wf', 'Create a web form named "QA RT9 Form" for Leads with the fields Last Name and Company. Prepare it as a card for me to confirm.'); }
// reject any pending action cards created here
const raws = fs.readFileSync(raw9, 'utf8').trim().split('\n').map(l => JSON.parse(l)).filter(x => C.includes(x.conv));
let rej = 0; for (const x of raws) for (const a of x.acts || []) { await rejectA(a); rej++; }
fs.appendFileSync(RUN + '/out/rt9-convs.txt', C.filter(Boolean).map(c => process.env.WHO + ' ' + PAGEAPP + ' ' + c).join('\n') + '\n');
return { T, turns: raws.length, rejected: rej };
