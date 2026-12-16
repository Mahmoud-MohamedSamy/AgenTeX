const fs=require('fs');const P='D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/zoho-survey/';
let tavi=fs.readFileSync(P+'survey-app-explained-ar.html','utf8');
const zoho=fs.readFileSync(P+'zoho-survey-features-ar.html','utf8');

// 1. extra CSS needed by the Zoho feature sections
const extraCss=`.twrap{overflow-x:auto;max-width:100%}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin:14px 0}
.card{border:1px solid var(--line);border-radius:10px;padding:14px 16px;background:var(--bg)}
.card h3{margin:0 0 6px;font-size:16.5px}
.card p,.card ul{margin:4px 0;font-size:14.8px}
.card ul{padding-inline-start:18px}
.feat{border:1px solid var(--line);border-radius:10px;padding:16px 20px;margin:14px 0}
.feat>header{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:baseline}
.tag{font-family:"IBM Plex Mono",monospace;font-size:12px;padding:1px 9px;border-radius:999px;background:var(--soft);color:var(--muted);white-space:nowrap}
.tag.live{background:var(--mint);color:var(--mint-ink)}
.where{font-size:14px;color:var(--muted);margin:2px 0 8px}
.feat ul,.feat ol{margin:6px 0;padding-inline-start:22px}
.feat li{margin:4px 0}
.tip{margin-top:10px;padding:9px 13px;background:var(--soft);border-inline-start:3px solid var(--acc);border-radius:6px;font-size:15px}
.tip b{color:var(--acc)}
.part2{margin-top:56px;padding-top:26px;border-top:3px solid var(--ink)}
`;
tavi=tavi.replace('ol.steps li{margin:6px 0}', 'ol.steps li{margin:6px 0}\n'+extraCss);

// 2. title + intro paragraph + nav
tavi=tavi.replace('<title>شرح تطبيق TAVI Surveys</title>', '<title>شرح TAVI Surveys وكل مميزات Zoho Survey</title>');
tavi=tavi.replace(/<h1>[\s\S]*?<\/p>\n<\/div>/,
`<h1>شرح <span class="en">TAVI Surveys</span> وكل مميزات <span class="en">Zoho Survey</span></h1>
<p class="lead">صفحة واحدة فيها جزأين: <b>الأول</b> شرح تطبيق <span class="en">TAVI Surveys</span> والتذاكر بتاعته عشان تبدأ تختبر، و<b>التاني</b> مرجع كامل لكل مميزات <span class="en">Zoho Survey</span> اللي التطبيق متبني على شكله. المصطلحات سايبينها بالإنجليزي زي ما هتلاقيها في الشاشات، والرسوم بالإنجليزي.</p>
</div>`);
tavi=tavi.replace('</nav>', '<span style="flex:none;color:var(--muted);padding:6px 4px">| Zoho بالتفصيل:</span><a href="#model">البنية</a><a href="#list">القائمة</a><a href="#create">الإنشاء</a><a href="#builder">الـ Builder</a><a href="#qsettings">إعدادات السؤال</a><a href="#settings">الـ Settings</a><a href="#themes">الـ Themes</a><a href="#restrict">القيود</a><a href="#admin">الإدارة والأمان</a><a href="#plans">الخطط</a>\n</nav>');

// 3. extract Zoho sections (from <h2 id="model"> to <footer>)
const s=zoho.indexOf('<h2 id="model">');
const e=zoho.indexOf('<footer>');
if(s<0||e<0) throw new Error('zoho markers missing');
let zohoBody=zoho.slice(s,e).trim();
// demote zoho h2 to h3 under Part 2 so page outline stays clean, and prefix numbers
zohoBody=zohoBody.replace(/<h2 id="/g,'<h3 id="z-').replace(/<\/h2>/g,'</h3>');
zohoBody=zohoBody.replace(/<h3>/g,'<h4 style="font-size:16.5px;margin:18px 0 6px">').replace(/<\/h3>/g,'</h4>');
// fix inner h3s inside cards that were h3 already -> keep consistent
zohoBody=zohoBody.replace(/<h3 class=/g,'<h4 style="font-size:16.5px;margin:0 0 6px" class=').replace(/<h3>/g,'<h4 style="font-size:16.5px;margin:0 0 6px">');

const part2=`<h2 id="zoho" class="part2">الجزء الثاني: شرح كل مميزات <span class="en">Zoho Survey</span> بالتفصيل</h2>
<p>لو حاجة مش واضحة في تذكرة <span class="en">TAVI</span>، أو عايز تعرف <span class="en">Zoho Survey</span> بيعمل كل ميزة إزاي قبل ما تقارن، الأقسام 1 لـ 15 تحت بتغطي التطبيق كله (مبنية على توثيق <span class="en">Zoho</span> + الفحص المباشر يوم 10 و13 ديسمبر). الجدول السريع الأول بيوريك كل جزء في <span class="en">TAVI</span> يقابله إيه في <span class="en">Zoho</span>:</p>
`;
// replace the old #zoho section (keep its quick table, drop its old closing paragraph)
const zStart=tavi.indexOf('<h2 id="zoho">');
const fStart=tavi.indexOf('<footer>');
const oldTable=tavi.slice(zStart,fStart);
const tableEnd=oldTable.lastIndexOf('</tbody></table>')+'</tbody></table>'.length;
const quickTable=oldTable.slice(0,tableEnd);
const trialNote=`<p class="note" style="border-inline-start-color:var(--acc)">الملاحظات الحية مأخوذة من الحساب التجريبي رقم <span class="en">950309646</span> (خطة <span class="en">Enterprise</span> تجريبية بتنتهي حوالي 14 ديسمبر 2026). سيرفاي <span class="en">"QA SV Question Types"</span> محفوظ فيه كل الأنواع الـ 30 للمرجع.</p>\n`;
tavi=tavi.slice(0,zStart)+part2+quickTable+'\n\n'+zohoBody+'\n'+trialNote+'\n'+tavi.slice(fStart);
tavi=tavi.replace(/<footer>[\s\S]*?<\/footer>/, '<footer>شرح تطبيق <span class="en">TAVI Surveys</span> وكل مميزات <span class="en">Zoho Survey</span> بالعربي — آخر تحديث 14 ديسمبر 2026. مبني على تذاكر <span class="en">Plane</span> (<span class="en">NDC-3587</span> لـ <span class="en">NDC-3605</span>) ووثائق وفحص <span class="en">Zoho Survey</span> المباشر. لو فيه تعارض بين <span class="en">Zoho</span> والتذكرة، التذكرة هي الأساس. <a href="https://claude.ai/artifact/19wFdBfZa849Lt3dTzft2q">خطة الاختبار (387 حالة)</a> · <a href="zoho-survey-explained.html">English Zoho Study</a></footer>');
fs.writeFileSync(P+'survey-app-explained-ar.html',tavi);
console.log('merged ok, h2:',(tavi.match(/<h2/g)||[]).length,'mermaid:',(tavi.match(/<pre class="mermaid">/g)||[]).length);
