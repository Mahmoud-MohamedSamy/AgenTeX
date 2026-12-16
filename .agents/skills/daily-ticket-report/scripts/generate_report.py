#!/usr/bin/env python3
"""
Generate the NDC daily ticket-status HTML report (stakeholder-facing, interactive,
self-contained — no external dependencies).

Usage:
    python generate_report.py config.json [output.html]

If output path is omitted it defaults to
/mnt/user-data/outputs/TAVI Portal Status DD-MM-YYYY.html
(date taken from config 'file_date' if present, else derived from config 'date').

See references/report-config-schema.md (or the example below) for the config JSON.
Fill the config from live Plane data following SKILL.md, then run this script.
The template is fixed on purpose so the report looks identical every day.
"""
import json, sys, re, html, os, datetime

# Fixed Plane state colours — keep these stable so stakeholders learn them.
COLORS = {
    "bug": "#eb144c",          # Bug
    "prog": "#f59e0b",         # In Progress
    "rfd": "#0693e3",          # Ready for Deployment
    "rft": "#9900ef",          # Ready For Test
    "done": "#46a758",         # Done
}
# Canonical display names by key
NAMES = {
    "bug": "Bug", "prog": "In Progress", "rfd": "Ready for Deployment",
    "rft": "Ready For Test", "done": "Done",
}

def esc(s):
    return html.escape(str(s), quote=True)

def build(cfg):
    date = cfg["date"]
    sprint = cfg["sprint"]                       # {"name","range"}
    counts = cfg["counts"]                       # {key: int} for the 5 states
    into_today = cfg.get("into_today", {})       # {key: int} bar "+N today" (Done omitted -> dash)
    bugs_raised = cfg["bugs_raised_today"]        # int (counted by CREATION, all raised as bugs)
    raised_breakdown = cfg.get("raised_breakdown", "")
    retested = cfg["retested"]                    # {"passed":int,"failed":int}
    flows = cfg["flows"]                          # list of {label,count,state,tag?,sub?,hl?}

    total = sum(counts.values())
    retested_total = retested["passed"] + retested["failed"]

    # STATES array ordered by count desc
    ordered = sorted(counts.keys(), key=lambda k: -counts[k])
    states_js = ",\n  ".join(
        '{{key:"{k}", name:"{n}", count:{c}, today:{t}, color:"{col}"}}'.format(
            k=k, n=NAMES[k], c=counts[k],
            t=(into_today[k] if k in into_today else "null"),
            col=COLORS[k])
        for k in ordered
    )

    flows_js = ",\n  ".join(
        "{{label:{lbl}, count:{c}, color:\"{col}\"{tag}{sub}{hl}}}".format(
            lbl=json.dumps(f["label"]),
            c=f["count"], col=COLORS[f["state"]],
            tag=(", tag:%s" % json.dumps(f["tag"])) if f.get("tag") else "",
            sub=(", sub:%s" % json.dumps(f["sub"])) if f.get("sub") else "",
            hl=(", hl:true" if f.get("hl") else ""))
        for f in flows
    )

    raised_sub = ("All %d tickets raised today are bugs — %s" % (bugs_raised, raised_breakdown)) \
        if raised_breakdown else ("%d bugs raised today" % bugs_raised)

    return TEMPLATE.format(
        date=esc(date),
        sprint_name=esc(sprint["name"]),
        sprint_range=esc(sprint["range"]),
        total=total,
        bugs_raised=bugs_raised,
        raised_sub=esc(raised_sub),
        retested_total=retested_total,
        retested_passed=retested["passed"],
        retested_failed=retested["failed"],
        states_js=states_js,
        flows_js=flows_js,
    )

TEMPLATE = r"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TAVI Portal — Ticket Status Report</title>
<style>
  :root{{
    --ink:#182131; --slate:#5a6675; --muted:#8b96a5; --paper:#eef1f6; --card:#ffffff;
    --line:#e5e9f0; --accent:#2f5bd0; --accent-2:#1b3a8f;
    --bug:#eb144c; --prog:#f59e0b; --rfd:#0693e3; --rft:#9900ef; --done:#46a758;
    --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    --mono:ui-monospace,"SFMono-Regular","Cascadia Code",Menlo,Consolas,monospace;
  }}
  *{{box-sizing:border-box}}
  @media (prefers-reduced-motion:reduce){{*{{transition:none!important;animation:none!important}}}}
  body{{margin:0;font-family:var(--sans);color:var(--ink);
    background:radial-gradient(1200px 500px at 80% -10%,#dfe7f6 0,var(--paper) 55%);min-height:100vh}}
  .wrap{{max-width:1080px;margin:0 auto;padding:26px clamp(16px,4vw,40px) 70px}}
  .top{{display:flex;flex-wrap:wrap;align-items:flex-end;gap:14px;justify-content:space-between;
    padding-bottom:18px;border-bottom:1px solid var(--line);margin-bottom:22px}}
  .top .eyebrow{{font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}}
  .top h1{{margin:6px 0 0;font-size:clamp(22px,3.2vw,30px);letter-spacing:-.02em}}
  .meta{{display:flex;flex-direction:column;gap:6px;align-items:flex-end}}
  .pill{{display:inline-flex;align-items:center;gap:7px;background:var(--card);border:1px solid var(--line);
    border-radius:999px;padding:6px 13px;font-size:12.5px;color:var(--slate);box-shadow:0 1px 2px rgba(20,32,46,.04)}}
  .pill b{{color:var(--ink)}}
  .pill .dot{{width:7px;height:7px;border-radius:50%;background:var(--accent)}}
  .pill.sprint .dot{{background:var(--done)}}
  .kpis{{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:22px}}
  .kpi{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 18px;position:relative;overflow:hidden;
    box-shadow:0 6px 20px -16px rgba(20,32,46,.5)}}
  .kpi .lbl{{font-family:var(--mono);font-size:10.5px;letter-spacing:.09em;text-transform:uppercase;color:var(--muted)}}
  .kpi .val{{font-size:38px;font-weight:720;letter-spacing:-.03em;margin-top:4px;line-height:1}}
  .kpi .sub{{font-size:12px;color:var(--slate);margin-top:6px}}
  .kpi.total .val{{color:var(--accent-2)}}
  .kpi.up .val{{color:var(--bug)}}
  .kpi.re .val{{color:var(--done)}}
  .kpi .spark{{position:absolute;right:14px;top:14px;width:26px;height:26px;opacity:.9}}
  .grid{{display:grid;grid-template-columns:1.35fr 1fr;gap:16px;align-items:start}}
  @media (max-width:820px){{.grid{{grid-template-columns:1fr}}.kpis{{grid-template-columns:1fr}}}}
  .panel{{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px 20px;
    box-shadow:0 6px 20px -16px rgba(20,32,46,.5)}}
  .panel h2{{margin:0 0 4px;font-size:15px;letter-spacing:-.01em}}
  .panel .cap{{font-size:12px;color:var(--muted);margin-bottom:14px}}
  .toolbar{{display:flex;gap:6px;margin-left:auto}}
  .phead{{display:flex;align-items:center;gap:10px;margin-bottom:6px}}
  .seg{{display:inline-flex;background:var(--paper);border:1px solid var(--line);border-radius:9px;padding:2px}}
  .seg button{{border:none;background:none;font-family:var(--mono);font-size:11px;color:var(--slate);
    padding:4px 9px;border-radius:7px;cursor:pointer}}
  .seg button.on{{background:var(--card);color:var(--ink);box-shadow:0 1px 2px rgba(0,0,0,.08)}}
  .bars{{display:flex;flex-direction:column;gap:13px;margin-top:6px}}
  .bar .row1{{display:flex;align-items:center;gap:9px;margin-bottom:5px}}
  .bar .sw{{width:10px;height:10px;border-radius:3px;flex:none}}
  .bar .nm{{font-size:13px;font-weight:600}}
  .bar .today{{font-family:var(--mono);font-size:10.5px;padding:2px 7px;border-radius:999px;
    background:var(--paper);color:var(--slate);border:1px solid var(--line)}}
  .bar .today.pos{{color:#0b6b2f;background:#e7f6ec;border-color:#c7ecd3}}
  .bar .cnt{{margin-left:auto;font-family:var(--mono);font-weight:600;font-size:13px}}
  .track{{height:12px;background:var(--paper);border-radius:7px;overflow:hidden}}
  .fill{{height:100%;width:0;border-radius:7px;transition:width 1s cubic-bezier(.2,.7,.2,1)}}
  .bar.dim{{opacity:.32}}
  .donut-wrap{{display:flex;flex-direction:column;align-items:center;gap:12px}}
  .donut{{position:relative;width:210px;height:210px}}
  .donut svg{{transform:rotate(-90deg)}}
  .donut .center{{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}}
  .donut .center .big{{font-size:30px;font-weight:720;letter-spacing:-.02em}}
  .donut .center .cap{{font-family:var(--mono);font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}}
  .seg-arc{{transition:opacity .15s, stroke-width .15s;cursor:pointer}}
  .legend{{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px;width:100%}}
  .lg{{display:flex;align-items:center;gap:8px;font-size:12px;cursor:pointer;padding:3px 4px;border-radius:6px}}
  .lg:hover{{background:var(--paper)}}
  .lg .sw{{width:9px;height:9px;border-radius:3px;flex:none}}
  .lg .v{{margin-left:auto;font-family:var(--mono);color:var(--slate)}}
  .lg.dim{{opacity:.4}}
  .flow{{display:flex;flex-direction:column;gap:9px;margin-top:6px}}
  .frow{{display:flex;align-items:center;gap:12px;padding:12px 14px;background:var(--paper);border:1px solid var(--line);border-radius:11px;border-left:4px solid var(--line)}}
  .frow .flabel{{font-size:13.5px;font-weight:600;color:var(--ink)}}
  .frow .fsub{{font-size:11px;color:var(--muted);margin-top:1px}}
  .frow .ftag{{font-family:var(--mono);font-size:10px;padding:2px 8px;border-radius:999px;background:var(--card);border:1px solid var(--line);color:var(--slate)}}
  .frow .fcount{{margin-left:auto;font-family:var(--mono);font-size:22px;font-weight:720;letter-spacing:-.02em}}
  .frow.hl{{background:linear-gradient(90deg,#fdecf0,#fff)}}
  .tag{{display:inline-block;margin-top:22px;font-size:12px;color:var(--slate)}}
</style>
</head>
<body>
<div class="wrap">
  <div class="top">
    <div><div class="eyebrow">QA Status · TAVI Portal</div><h1>Ticket Status Report</h1></div>
    <div class="meta">
      <span class="pill"><span class="dot"></span>As of <b id="today"></b></span>
      <span class="pill sprint"><span class="dot"></span>Current sprint&nbsp;<b>{sprint_name}</b>&nbsp;· {sprint_range}</span>
    </div>
  </div>

  <div class="kpis">
    <div class="kpi total">
      <div class="lbl">Tickets in reported states</div>
      <div class="val" data-count="{total}">0</div>
      <div class="sub">Across Bug, In Progress, Ready for Deployment, Ready For Test &amp; Done</div>
      <svg class="spark" viewBox="0 0 24 24" fill="none" stroke="#2f5bd0" stroke-width="2"><path d="M3 17l5-5 4 4 8-9"/><path d="M17 3h4v4"/></svg>
    </div>
    <div class="kpi up">
      <div class="lbl">Bugs raised today</div>
      <div class="val" data-count="{bugs_raised}">0</div>
      <div class="sub">{raised_sub}</div>
      <svg class="spark" viewBox="0 0 24 24" fill="none" stroke="#eb144c" stroke-width="2"><path d="M12 19V5"/><path d="M6 11l6-6 6 6"/></svg>
    </div>
    <div class="kpi re">
      <div class="lbl">Retested today</div>
      <div class="val" data-count="{retested_total}">0</div>
      <div class="sub">Moved out of Ready For Test today — {retested_passed} passed to Done, {retested_failed} returned to Bug</div>
      <svg class="spark" viewBox="0 0 24 24" fill="none" stroke="#46a758" stroke-width="2"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v5h-5"/></svg>
    </div>
  </div>

  <div class="grid">
    <section class="panel">
      <div class="phead">
        <div><h2>Tickets by state</h2><div class="cap">Hover a bar to focus · switch between count and share</div></div>
        <div class="toolbar"><div class="seg"><button id="mAbs" class="on">Count</button><button id="mPct">% share</button></div></div>
      </div>
      <div class="bars" id="bars"></div>
    </section>
    <section class="panel">
      <h2>Distribution</h2>
      <div class="cap">Share of the {total} reported tickets</div>
      <div class="donut-wrap">
        <div class="donut">
          <svg id="donut" width="210" height="210" viewBox="0 0 210 210"></svg>
          <div class="center"><div class="big" id="dCount">{total}</div><div class="cap" id="dLabel">total</div></div>
        </div>
        <div class="legend" id="legend"></div>
      </div>
    </section>
  </div>

  <section class="panel" style="margin-top:16px">
    <h2>Today’s movement</h2>
    <div class="cap">How tickets flowed between states today ({date}) — bugs move straight from Bug to whichever stage they’re ready for</div>
    <div class="flow" id="flow"></div>
    <span class="tag">New bugs raised today: <b>{bugs_raised}</b> &nbsp;·&nbsp; Retested today: <b>{retested_total}</b> ({retested_passed} passed, {retested_failed} failed)</span>
  </section>
</div>

<script>
const TODAY = "{date}";
document.getElementById("today").textContent = TODAY;
const STATES = [
  {states_js}
];
const FLOWS = [
  {flows_js}
];
const TOTAL = STATES.reduce((a,s)=>a+s.count,0);
const MAX = Math.max(...STATES.map(s=>s.count));
function countUp(el,to,ms){{const start=performance.now();function tick(t){{const p=Math.min(1,(t-start)/ms);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick);}}requestAnimationFrame(tick);}}
document.querySelectorAll(".kpi .val").forEach(el=>countUp(el,+el.dataset.count,900));
let mode="abs";
const barsEl=document.getElementById("bars");
barsEl.innerHTML=STATES.map(s=>{{
  return `<div class="bar" data-key="${{s.key}}"><div class="row1"><span class="sw" style="background:${{s.color}}"></span><span class="nm">${{s.name}}</span><span class="cnt">${{s.count}}</span></div><div class="track"><div class="fill" style="background:${{s.color}}"></div></div></div>`;
}}).join("");
function drawBars(){{STATES.forEach(s=>{{const bar=barsEl.querySelector(`[data-key="${{s.key}}"]`);const fill=bar.querySelector(".fill");const w=mode==="abs"?(s.count/MAX*100):(s.count/TOTAL*100);fill.style.width=w+"%";bar.querySelector(".cnt").textContent=mode==="abs"?s.count:(s.count/TOTAL*100).toFixed(1)+"%";}});}}
setTimeout(drawBars,80);
document.getElementById("mAbs").onclick=()=>{{mode="abs";toggleSeg(true);drawBars();}};
document.getElementById("mPct").onclick=()=>{{mode="pct";toggleSeg(false);drawBars();}};
function toggleSeg(abs){{document.getElementById("mAbs").classList.toggle("on",abs);document.getElementById("mPct").classList.toggle("on",!abs);}}
const R=80,C=2*Math.PI*R,cx=105,cy=105;const svg=document.getElementById("donut");let off=0;const arcs={{}};
svg.innerHTML=`<circle cx="${{cx}}" cy="${{cy}}" r="${{R}}" fill="none" stroke="#eef1f6" stroke-width="26"/>`+STATES.map(s=>{{const len=s.count/TOTAL*C;const el=`<circle class="seg-arc" data-key="${{s.key}}" cx="${{cx}}" cy="${{cy}}" r="${{R}}" fill="none" stroke="${{s.color}}" stroke-width="22" stroke-dasharray="0 ${{C}}" stroke-dashoffset="${{-off}}" data-len="${{len}}"/>`;off+=len;return el;}}).join("");
setTimeout(()=>{{svg.querySelectorAll(".seg-arc").forEach((el,i)=>{{const len=+el.dataset.len;el.style.transition="stroke-dasharray 900ms cubic-bezier(.2,.7,.2,1)";setTimeout(()=>{{el.setAttribute("stroke-dasharray",`${{len}} ${{C-len}}`);}},i*90);arcs[el.dataset.key]=el;}});}},120);
document.getElementById("legend").innerHTML=STATES.map(s=>`<div class="lg" data-key="${{s.key}}"><span class="sw" style="background:${{s.color}}"></span>${{s.name}}<span class="v">${{s.count}}</span></div>`).join("");
function focus(key){{STATES.forEach(s=>{{const on=!key||s.key===key;barsEl.querySelector(`[data-key="${{s.key}}"]`).classList.toggle("dim",!on);document.querySelector(`.lg[data-key="${{s.key}}"]`).classList.toggle("dim",!on);if(arcs[s.key]){{arcs[s.key].style.opacity=on?1:.25;arcs[s.key].setAttribute("stroke-width",s.key===key?26:22);}}}});const dC=document.getElementById("dCount"),dL=document.getElementById("dLabel");if(key){{const s=STATES.find(x=>x.key===key);dC.textContent=s.count;dL.textContent=s.name;}}else{{dC.textContent=TOTAL;dL.textContent="total";}}}}
function clearFocus(){{focus(null);}}
["#bars .bar",".lg",".seg-arc"].forEach(sel=>{{document.querySelectorAll(sel).forEach(el=>{{el.addEventListener("mouseenter",()=>focus(el.dataset.key));el.addEventListener("mouseleave",clearFocus);}});}});
document.getElementById("flow").innerHTML=FLOWS.map(f=>`<div class="frow ${{f.hl?'hl':''}}" style="border-left-color:${{f.color}}"><div><div class="flabel">${{f.label}}</div>${{f.sub?`<div class="fsub">${{f.sub}}</div>`:""}}</div>${{f.tag?`<span class="ftag">${{f.tag}}</span>`:""}}<span class="fcount" style="color:${{f.color}}">${{f.count}}</span></div>`).join("");
</script>
</body>
</html>
"""

def report_filename(cfg):
    """Report file name: 'TAVI Portal Status DD-MM-YYYY.html'.
    Uses cfg['file_date'] (dd-mm-yyyy) if given, else derives it from cfg['date']
    (e.g. 'Monday, 10 August 2026')."""
    fd = cfg.get("file_date")
    if not fd:
        try:
            fd = datetime.datetime.strptime(cfg["date"], "%A, %d %B %Y").strftime("%d-%m-%Y")
        except Exception:
            fd = None
    return ("TAVI Portal Status %s.html" % fd) if fd else "TAVI Portal Status.html"

def main():
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(1)
    cfg = json.load(open(sys.argv[1], encoding="utf-8"))
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(
        "/mnt/user-data/outputs", report_filename(cfg))
    htmlout = build(cfg)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(htmlout)
    print("Wrote", out, "(%d bytes)" % len(htmlout))

if __name__ == "__main__":
    main()
