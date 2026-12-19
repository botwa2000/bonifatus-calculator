/**
 * HTML for the confidential /admin/stats pages (login, code entry, dashboard).
 * Plain server-rendered HTML outside the localized app: no NextAuth, no
 * analytics, no third-party scripts except Turnstile on the login form. The
 * dashboard loads GET /api/admin/usage-stats and renders client-side with
 * inline SVG. Every API string (reviews, comments, referrers) is user-generated
 * and goes through esc() before touching innerHTML.
 */

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!
  )

const BASE_CSS = `
:root{--bg:#f6f5fb;--surface:#fff;--text:#1c1830;--muted:#6b6785;--border:#e6e3f0;--accent:#7c3aed;--link:#6d28d9;
  --web:#7c3aed;--ios:#0a9490;--android:#d97706;--app:#8d8aa3;--parent:#0a9490;--child:#d97706;
  --quick:#7c3aed;--term:#d97706;--settlement:#0a9490;--bad:#d64545;--good:#1e9e5a;--grid:#eeecf5;--star:#f5a623}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#100e19;--surface:#1a1727;--text:#e9e7f3;--muted:#9c98b8;--border:#2b2740;
  --web:#8d6ef2;--ios:#17a394;--android:#c4851f;--app:#6f6b88;--parent:#17a394;--child:#c4851f;--quick:#8d6ef2;--term:#c4851f;
  --settlement:#17a394;--good:#3cc47c;--grid:#25213a;--link:#b9a3f9}}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--text);font:14px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;padding:16px}
`

function shell(title: string, body: string, extraHead = '') {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta name="referrer" content="no-referrer">
<title>${esc(title)}</title>
<style>${BASE_CSS}
.auth{max-width:380px;margin:12vh auto 0;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:28px}
.auth h1{font-size:1.2rem;font-weight:800;margin-bottom:6px}.auth h1 span{color:var(--accent)}
.auth p{color:var(--muted);margin-bottom:16px}
.auth label{display:block;font-weight:600;font-size:.85rem;margin-bottom:6px}
.auth input{width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--bg);color:var(--text);font:inherit;margin-bottom:14px}
.auth input::placeholder{color:var(--muted);opacity:.6}
.auth input.code{font:700 1.7rem/1.2 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.4em;text-indent:.4em;text-align:center;padding:12px}
.auth button{width:100%;padding:10px;border:0;border-radius:10px;background:var(--accent);color:#fff;font:inherit;font-weight:700;cursor:pointer}
.auth button:disabled{opacity:.5;cursor:default}
.auth .err{background:#fde8e8;color:#8a1c1c;padding:8px 10px;border-radius:8px;margin-bottom:12px;font-size:.85rem}
.auth .ts{margin-bottom:6px}
.auth .tstat{color:var(--muted);font-size:.8rem;margin-bottom:12px}
.auth .tstat.ok{color:var(--good)}
.auth .tstat.bad{color:var(--bad)}
.auth .hint{color:var(--muted);font-size:.85rem;margin:14px 0 0}
.auth .back{display:block;text-align:center;font-size:.85rem;margin-top:14px;color:var(--muted)}
.auth strong{color:var(--text);overflow-wrap:anywhere}
.auth a{color:var(--accent)}
</style>
${extraHead}
</head>
<body>${body}</body>
</html>`
}

const BACK_LINK = '<a class="back" href="/">← bonifatus.com</a>'

// The send button waits for Cloudflare's token, and the line under the widget says
// what is happening: a site key in Invisible mode draws nothing of its own, and an
// early click would only come back as "bot check failed".
const TURNSTILE_SCRIPT = `<script>
(function () {
  function set(cls, text, ready) {
    var el = document.getElementById("tstat"), b = document.getElementById("send");
    if (!el || !b) return;
    el.className = "tstat" + cls; el.textContent = text; b.disabled = !ready;
  }
  var done = false;
  window.tsOk = function () { done = true; set(" ok", "✓ Verified by Cloudflare", true); };
  window.tsWait = function () { done = false; set("", "Checking with Cloudflare that you are human…", false); };
  window.tsErr = function () { done = false; set(" bad", "The Cloudflare check failed. Reload the page, or turn off a blocker for this site.", false); };
  setTimeout(function () { if (!done) window.tsErr(); }, 20000);
})();
</script>
<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer onerror="tsErr()"></script>`

export function renderLoginPage(
  o: { siteKey?: string; error?: boolean; rateLimited?: boolean } = {}
) {
  const msg = o.rateLimited
    ? '<div class="err">Too many attempts. Try again in an hour.</div>'
    : o.error
      ? '<div class="err">Bot check failed. Please try again.</div>'
      : ''
  const turnstile = o.siteKey
    ? `<div class="ts"><div class="cf-turnstile" data-sitekey="${esc(o.siteKey)}" data-theme="auto" data-size="flexible" data-callback="tsOk" data-error-callback="tsErr" data-expired-callback="tsWait" data-timeout-callback="tsErr"></div></div>
  <p class="tstat" id="tstat" role="status">Checking with Cloudflare that you are human…</p>`
    : ''
  return shell(
    'Bonifatus Stats',
    `<form class="auth" method="post" action="/admin/stats/login">
  <h1>Bonifatus <span>stats</span></h1>
  <p>Confidential. Enter your email to receive a 6-digit sign-in code.</p>
  ${msg}
  <label for="email">Email address</label>
  <input id="email" name="email" type="email" placeholder="your@email.com" autocomplete="email" required autofocus>
  ${turnstile}
  <button type="submit" id="send"${o.siteKey ? ' disabled' : ''}>Send code →</button>
  ${BACK_LINK}
</form>`,
    o.siteKey ? TURNSTILE_SCRIPT : ''
  )
}

export function renderOtpPage(o: { email?: string; error?: boolean; rateLimited?: boolean } = {}) {
  const msg = o.rateLimited
    ? '<div class="err">Too many wrong codes. Try again in 15 minutes.</div>'
    : o.error
      ? '<div class="err">That code is wrong or expired. Check your email and try again.</div>'
      : ''
  const to = o.email ? `<strong>${esc(o.email)}</strong>` : 'your email'
  return shell(
    'Bonifatus Stats',
    `<form class="auth" id="f" method="post" action="/admin/stats/verify">
  <h1>Check your <span>email</span></h1>
  <p>We sent a 6-digit code to ${to}. It expires in 10 minutes.</p>
  ${msg}
  <label for="code">6-digit code</label>
  <input id="code" class="code" name="code" type="text" inputmode="numeric" pattern="[0-9]{6}" maxlength="7" placeholder="000000" autocomplete="one-time-code" required autofocus>
  <input type="hidden" name="email" value="${esc(o.email ?? '')}">
  <button type="submit">Sign in →</button>
  <p class="hint">Didn't receive it? Check spam or <a href="/admin/stats/login">request a new code</a>.</p>
  ${BACK_LINK}
</form>
<script>(function(){var c=document.getElementById('code'),sent=false;
c.addEventListener('input',function(){c.value=c.value.replace(/\\D/g,'').slice(0,6);
if(c.value.length===6&&!sent){sent=true;document.getElementById('f').submit()}})})()</script>`
  )
}

// The token travels in the URL fragment, which browsers never send to a server,
// so it stays out of proxy and access logs; the script moves it into a POST.
export function renderLinkPage(o: { error?: boolean } = {}) {
  if (o.error) {
    return shell(
      'Bonifatus Stats',
      `<div class="auth">
  <h1>Bonifatus <span>stats</span></h1>
  <div class="err">This sign-in link is invalid, expired or already used.</div>
  <p style="margin:0"><a href="/admin/stats/login">Sign in with an email code</a></p>
</div>`
    )
  }
  return shell(
    'Bonifatus Stats',
    `<form class="auth" id="f" method="post" action="/admin/stats/link">
  <h1>Bonifatus <span>stats</span></h1>
  <p>Signing you in…</p>
  <input type="hidden" name="token" id="t">
  <noscript><div class="err">This link needs JavaScript.</div></noscript>
</form>
<script>(function(){var t=location.hash.slice(1);history.replaceState(null,'',location.pathname);
if(!t){location.replace('/admin/stats/login');return}
document.getElementById('t').value=t;document.getElementById('f').submit()})()</script>`
  )
}

export function renderDashboardPage() {
  return shell(
    'Bonifatus Stats',
    `<div class="wrap">
<header>
  <h1>Bonifatus <span>stats</span></h1>
  <div class="pills" id="traffic" title="Real users leaves out bots, visitors who never interacted, store review, test devices and the team">
    <button data-v="real">Real users</button><button data-v="all">All traffic</button>
  </div>
  <div class="pills" id="platform">
    <button data-v="all">All</button><button data-v="web">Web</button><button data-v="ios">iOS</button><button data-v="android">Android</button>
  </div>
  <button class="btn" id="import" title="Re-run the store imports now">↻ Store import</button>
  <a class="btn" href="/admin/stats/logout">Sign out</a>
</header>
<div class="periodbar">
  <div class="pills" id="range">
    <button data-v="day">Day</button><button data-v="week">Week</button><button data-v="month">Month</button><button data-v="ytd">Year to date</button><button data-v="7d">7 days</button><button data-v="30d">30 days</button><button data-v="90d">90 days</button><button data-v="12m">12 months</button><button data-v="custom">Custom</button>
  </div>
  <div id="step" class="custom" hidden>
    <button class="btn" type="button" id="prev" title="Previous" aria-label="Previous">◀</button>
    <input type="date" id="at" aria-label="Date">
    <button class="btn" type="button" id="next" title="Next" aria-label="Next">▶</button>
    <button class="btn" type="button" id="now">Today</button>
  </div>
  <form id="custom" class="custom" hidden>
    <label>From <input type="date" id="cfrom" required></label>
    <label>To <input type="date" id="cto" required></label>
    <button class="btn" type="submit">Apply</button>
  </form>
</div>
<div class="meta" id="meta">Loading…</div>
<div id="root"></div>
</div>
<dialog id="person" class="person" aria-label="Person timeline"></dialog>
<div id="tip" role="status"></div>
<script>${DASHBOARD_JS}</script>`,
    `<style>${DASHBOARD_CSS}</style>`
  )
}

const DASHBOARD_CSS = `
.wrap{max-width:1240px;margin:0 auto}
header{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-bottom:16px}
h1{font-size:1.25rem;font-weight:800;margin-right:auto}
h1 span{color:var(--accent)}
.pills{display:flex;flex-wrap:wrap;gap:4px;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:3px}
.pills button{border:0;background:none;color:var(--muted);padding:5px 10px;border-radius:7px;cursor:pointer;font:inherit;font-weight:600}
.pills button.on{background:var(--accent);color:#fff}
.btn{border:1px solid var(--border);background:var(--surface);color:var(--text);padding:6px 10px;border-radius:8px;cursor:pointer;font:inherit;text-decoration:none}
.btn:disabled{opacity:.4;cursor:default}
.meta{color:var(--muted);font-size:.8rem;margin-bottom:12px}
.periodbar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;margin:-6px 0 10px}
.custom[hidden]{display:none}
.custom{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:.84rem;color:var(--muted)}
.custom input,.classify input,.classify select{padding:5px 8px;border:1px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text);font:inherit}
.card.wide{grid-column:1/-1}
.card h2 .pills{margin-left:auto;font-size:.8rem}
.card h2 .btn{align-self:center}
.note{background:var(--surface);border:1px dashed var(--border);border-radius:10px;padding:8px 12px;font-size:.82rem;color:var(--muted);margin-bottom:12px}
.note a{color:var(--accent);cursor:pointer;text-decoration:underline}
.classify{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px;font-size:.84rem}
.classify input{flex:1 1 220px;min-width:0}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-bottom:14px}
.tile{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:12px 14px;min-width:0}
.tile .k{color:var(--muted);font-size:.74rem;font-weight:600;text-transform:uppercase;letter-spacing:.03em}
.tile .v{font-size:1.6rem;font-weight:800;margin:2px 0;font-variant-numeric:tabular-nums}
.tile .s{color:var(--muted);font-size:.78rem;overflow-wrap:anywhere}
.up{color:var(--good)} .down{color:var(--bad)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:12px;margin-bottom:12px}
.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:14px;min-width:0}
.card h2{font-size:.95rem;font-weight:700;margin-bottom:8px;display:flex;flex-wrap:wrap;gap:4px 8px;align-items:baseline}
.card h2 small{color:var(--muted);font-weight:500;font-size:.75rem}
table{width:100%;border-collapse:collapse;font-size:.84rem}
th{color:var(--muted);font-weight:600;text-align:left;padding:4px 6px;border-bottom:1px solid var(--border)}
td{padding:4px 6px;border-bottom:1px solid var(--grid);vertical-align:top;overflow-wrap:break-word}
td.nw{white-space:nowrap}
td.n,th.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.legend{display:flex;gap:12px;font-size:.76rem;color:var(--muted);margin:4px 0 0;flex-wrap:wrap}
.dot{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:4px;vertical-align:-1px}
.bar{height:6px;border-radius:3px;background:var(--accent);opacity:.75}
.muted{color:var(--muted)} .bad{color:var(--bad)} .ok{color:var(--good)}
.stars{color:var(--star);letter-spacing:1px}
.review{border-bottom:1px solid var(--grid);padding:6px 0}
.review:last-child{border:0}
details summary{cursor:pointer;color:var(--accent);font-weight:600;font-size:.84rem;margin:6px 0}
.scroll{max-height:360px;overflow:auto}
.tw{overflow-x:auto}
.stick{max-height:440px;overflow:auto}
.stick th{position:sticky;top:0;background:var(--surface);z-index:1}
.stick td:first-child,.stick th:first-child{white-space:nowrap}
tr.we td{background:var(--grid)}
.small{font-size:.78rem;padding:3px 8px;font-weight:500}
svg text{fill:var(--muted);font-size:10px}
.hit{fill:transparent}
.hit:hover{fill:var(--accent);fill-opacity:.1}
#tip{position:fixed;z-index:9;left:0;top:0;pointer-events:none;display:none;background:var(--text);color:var(--surface);font-size:.76rem;line-height:1.4;padding:6px 9px;border-radius:8px;max-width:240px;white-space:pre-line;font-variant-numeric:tabular-nums}
h2.sec{font-size:1.05rem;font-weight:800;margin:22px 0 4px}
p.fresh{color:var(--muted);font-size:.72rem;margin-top:10px}
p.secnote{color:var(--muted);font-size:.8rem;margin-bottom:10px}
.badge{display:inline-block;font-size:.7rem;font-weight:700;padding:1px 6px;border-radius:6px;background:var(--grid);color:var(--muted)}
.badge.ok{background:rgba(30,158,90,.15);color:var(--good)}
.big{font-size:2rem;font-weight:800;font-variant-numeric:tabular-nums}
.err{background:#fde8e8;color:#8a1c1c;padding:10px 12px;border-radius:8px;margin-bottom:12px}
.ins{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:14px}
td a{color:var(--link)}
.card>h3{font-size:.8rem;text-transform:uppercase;letter-spacing:.04em;margin:14px 0 8px;color:var(--muted)}
.ins h3{font-size:.8rem;text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px}
.ins h3.w{color:var(--bad)} .ins h3.s{color:var(--good)}
.in{border-left:3px solid var(--border);padding:6px 10px;margin-bottom:8px;background:var(--bg);border-radius:0 8px 8px 0}
.in.w{border-color:var(--bad)} .in.s{border-color:var(--good)}
.in b{display:block;font-size:.88rem}
.in span{color:var(--muted);font-size:.8rem}
.fun{display:grid;grid-template-columns:minmax(110px,34%) 1fr auto;gap:4px 10px;align-items:center;font-size:.84rem}
.fun .track{background:var(--grid);border-radius:4px;height:18px;overflow:hidden}
.fun .fill{height:100%;background:var(--accent);border-radius:4px}
.fun .drop{grid-column:2/4;color:var(--bad);font-size:.74rem;margin:-2px 0 4px}
.pips{display:inline-flex;gap:2px;vertical-align:middle}
.pips i{width:8px;height:8px;border-radius:2px;background:var(--grid)}
.pips i.on{background:var(--accent)}
.flag{display:inline-block;font-size:.68rem;font-weight:700;padding:1px 6px;border-radius:6px;margin:1px 2px 1px 0;white-space:nowrap}
.flag.stuck_signin,.flag.gave_up{background:rgba(214,69,69,.14);color:var(--bad)}
.flag.power{background:rgba(30,158,90,.15);color:var(--good)}
.flag.new{background:rgba(124,58,237,.13);color:var(--accent)}
.flag.dormant{background:var(--grid);color:var(--muted)}
a.code{font:600 .8rem ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--accent);cursor:pointer;text-decoration:none;white-space:nowrap}
a.code:hover{text-decoration:underline}
.ptools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px}
.ptools input{padding:5px 8px;border:1px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text);font:inherit;width:170px}
.cell-bad{color:var(--bad);font-weight:700} .cell-good{color:var(--good);font-weight:700}
dialog.person{margin:auto;border:1px solid var(--border);border-radius:14px;background:var(--surface);color:var(--text);padding:0;width:min(720px,calc(100vw - 24px));max-height:calc(100vh - 40px)}
dialog.person::backdrop{background:rgba(10,8,20,.55)}
.person .ph{position:sticky;top:0;background:var(--surface);border-bottom:1px solid var(--border);padding:14px 16px;display:flex;gap:10px;align-items:flex-start;z-index:2}
.person .ph div{flex:1;min-width:0}
.person .pb{padding:12px 16px 16px}
.sess{border:1px solid var(--border);border-radius:10px;margin-bottom:10px;overflow:hidden}
.sess .sh{background:var(--bg);padding:7px 10px;font-size:.82rem;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center}
.step{display:grid;grid-template-columns:52px 18px 1fr auto;gap:6px;padding:4px 10px;font-size:.82rem;border-top:1px solid var(--grid);align-items:baseline}
.step .t{color:var(--muted);font-variant-numeric:tabular-nums;font-size:.75rem}
.step .d{color:var(--muted);font-size:.75rem;white-space:nowrap}
.step.screen .i{color:var(--accent)} .step.value .i,.step.value{color:var(--good)} .step.fail .i,.step.fail{color:var(--bad)}
.step.open{color:var(--muted)}
@media (max-width:420px){.card{padding:12px}.tile .v{font-size:1.35rem}.tiles{grid-template-columns:repeat(2,minmax(0,1fr))}}
`

// Client script (ES5-style, no build step). Kept as a plain string so the page
// needs no bundler output and no external script.
const DASHBOARD_JS = String.raw`
(function () {
  "use strict";
  var COL = { web: "var(--web)", ios: "var(--ios)", android: "var(--android)", app: "var(--app)",
    parent: "var(--parent)", child: "var(--child)", quick: "var(--quick)", term: "var(--term)", settlement: "var(--settlement)" };
  var NAME = { web: "Web", ios: "iOS", android: "Android", app: "App (old build)", parent: "Parents", child: "Children",
    quick: "Single grades", term: "Report cards", settlement: "Settlements", password: "Email + password", google: "Google", apple: "Apple" };
  COL.password = "var(--web)"; COL.google = "var(--ios)"; COL.apple = "var(--android)";
  var ACTION = { grade_quick_save: "Grade added", grade_term_save: "Report card saved", grade_term_update: "Report card edited",
    report_scan: "Report card scanned", calculator_preview: "Bonus calculated", settlement_create: "Settlement paid",
    invite_create: "Invite code created", invite_redeem: "Invite redeemed", invite_revoke: "Invite revoked", signup: "Sign-up", signin: "App sign-in",
    market_fetch: "Market data loaded" };
  var CLASS = { review: "Store review", test: "Test devices & accounts", internal: "Team", real: "Counted (override)",
    unengaged: "Left without interacting", bot: "Bots" };
  var WHY = { unengaged: "web visits with no tap, scroll or key: link scanners and one-glance bounces",
    bot: "crawlers, link previews, headless and automated browsers",
    review: "App Review and Play reviewers", test: "Firebase Test Lab devices, test addresses",
    internal: "browsers signed in to this page, the team's accounts and families" };
  var RANGES = ["day", "week", "month", "ytd", "7d", "30d", "90d", "12m", "custom"];
  // at = anchor day of day / week / month ("" = today); from / to = custom period.
  var state = { range: "7d", platform: "all", traffic: "real", bucket: "", at: "", from: "", to: "" };
  try {
    var saved = JSON.parse(localStorage.getItem("bonifatus-stats") || "{}");
    ["platform", "traffic", "bucket", "from", "to"].forEach(function (k) { if (typeof saved[k] === "string") state[k] = saved[k]; });
    var was = { today: "day", yesterday: "day", mtd: "month" }[saved.range] || saved.range;
    if (RANGES.indexOf(was) >= 0) state.range = was;
  } catch (e) {}
  var last = null;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(n) { return n == null ? "—" : Number(n).toLocaleString("en-US"); }
  function money(n, cur) { try { return Number(n).toLocaleString("en-US", { style: "currency", currency: cur, maximumFractionDigits: 0 }); } catch (e) { return fmt(Math.round(n)) + " " + esc(cur); } }
  function pct(x, d) { return x == null ? "—" : (x * 100).toFixed(d == null ? 0 : d) + "%"; }
  function ms(v) { return v == null ? "—" : v >= 1000 ? (v / 1000).toFixed(1) + "s" : v + "ms"; }
  // tracked === false: the comparison period predates tracking, so there is nothing to compare.
  function delta(cur, prev, tracked) {
    if (tracked === false) return "";
    if (!prev) return cur ? '<span class="muted">new</span>' : "";
    var d = (cur - prev) / prev;
    return '<span class="' + (d >= 0 ? "up" : "down") + '">' + (d >= 0 ? "▲" : "▼") + " " + Math.abs(d * 100).toFixed(0) + "%</span> vs prev";
  }
  function join() { return Array.prototype.filter.call(arguments, Boolean).join(" · "); }
  // Google Play without a published rating count: say what Google has, not "0".
  // reportFiles = how many monthly ratings / reviews files the bucket holds.
  function playRatingState(t) {
    var f = t.reportFiles, on = t.reportsCheckedOn ? " (checked " + String(t.reportsCheckedOn).slice(0, 10) + ")" : "";
    if (!f || f.ratings == null) return { short: "ratings not read yet", long: "The Play ratings report has not been read yet, so the number of ratings is unknown. See Store imports." };
    if (!f.ratings) return { short: "no ratings report yet", long: "Google has no ratings report for this app yet" + on + ". It creates one with the first rating; every month is then imported." };
    return { short: "count not public yet", long: "Rated on Google Play, but Google publishes the number of ratings only once there are enough" + on + ". The average comes from its monthly reports (" + f.ratings + " so far)." };
  }
  function ratingCount(p, t) {
    if (t.ratings == null) return p === "android" ? esc(playRatingState(t).short) : "no ratings yet";
    return fmt(t.ratings) + (t.ratingsIsWrittenOnly ? " reviews" : " ratings");
  }
  function stars(n) { var r = Math.round(n || 0); return '<span class="stars">' + "★★★★★".slice(0, r) + '<span class="muted">' + "★★★★★".slice(r) + "</span></span>"; }
  function tile(k, v, s) { return '<div class="tile"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="s">' + (s || "&nbsp;") + "</div></div>"; }
  // Usage columns of periods before tracking started are unknown, not zero.
  function tracked(r, html) { return r.tracked ? html : '<span class="muted" title="before usage tracking started">—</span>'; }
  function wide(cardHtml) { return cardHtml.replace('<div class="card">', '<div class="card wide">'); }
  // Every panel ends with the newest day its source has (lib/stats/freshness.ts), whatever the
  // period. section() names the source of its panels; a panel with another source passes it.
  var fresh = {}, curSrc = "usage";
  function freshLine(src) {
    var f = fresh[src || curSrc];
    return '<p class="fresh">Last data: ' + (f && f.last ? "<b>" + esc(f.last) + "</b>" : "none yet") + (f ? " · " + esc(f.label) : "") + "</p>";
  }
  function card(title, body, sub, src) {
    return '<div class="card"><h2>' + title + (sub ? " <small>" + sub + "</small>" : "") + "</h2>" + body +
      freshLine(src) + "</div>";
  }
  function table(cols, rows, empty) {
    if (!rows.length) return '<p class="muted">' + (empty || "No data in this range yet.") + "</p>";
    return '<div class="tw"><table><tr>' + cols.map(function (c) { return '<th class="' + (c.n ? "n" : "") + '">' + c.h + "</th>"; }).join("") + "</tr>" +
      rows.map(function (r) { return "<tr>" + cols.map(function (c) { return '<td class="' + (c.n ? "n" : "") + '">' + c.f(r) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div>";
  }
  function legend(keys) { return '<div class="legend">' + keys.map(function (k) { return '<span><i class="dot" style="background:' + COL[k] + '"></i>' + NAME[k] + "</span>"; }).join("") + "</div>"; }
  function section(title, note, src) { curSrc = src || "usage"; return '<h2 class="sec">' + title + "</h2>" + (note ? '<p class="secnote">' + note + "</p>" : '<p class="secnote"></p>'); }
  function attr(v) { return esc(v).replace(/\n/g, "&#10;"); }
  var bucketNow = "day";
  function tick(day) { return bucketNow === "month" ? MON[+day.slice(5, 7) - 1] : day.slice(5); }
  function tipFor(r, rows, total) {
    var filled = rows.filter(function (x) { return x[1]; });
    return periodLabel(r.day, bucketNow) + "\n" + (filled.length
      ? filled.map(function (x) { return x[0] + ": " + x[1]; }).join("\n") + (filled.length > 1 && total != null ? "\nTotal: " + fmt(total) : "")
      : "None");
  }
  function dot(p) { var n = esc(NAME[p] || p || "app"); return '<i class="dot" title="' + n + '" role="img" aria-label="' + n + '" style="background:' + (COL[p] || "var(--app)") + '"></i>'; }
  function actionName(a) { return esc(ACTION[a] || a.replace(/_/g, " ")); }

  function lineChart(rows, series, fmtY) {
    var W = 560, H = 150, padL = 34, padB = 18;
    var vals = [];
    rows.forEach(function (r) { series.forEach(function (s) { if (r[s.key] != null) vals.push(r[s.key]); }); });
    if (!vals.length) return '<p class="muted">No snapshots in this range yet — the store import runs nightly.</p>';
    var max = Math.max.apply(null, vals), min = Math.min.apply(null, vals);
    if (max === min) { max = max + 1; min = Math.max(0, min - 1); }
    var n = rows.length, x = function (i) { return padL + (n === 1 ? (W - padL) / 2 : i * (W - padL - 22) / (n - 1)); };
    var y = function (v) { return (H - padB) - (v - min) / (max - min) * (H - padB - 8); };
    var out = [];
    [min, (min + max) / 2, max].forEach(function (v) {
      out.push('<line x1="' + padL + '" x2="' + W + '" y1="' + y(v).toFixed(1) + '" y2="' + y(v).toFixed(1) + '" stroke="var(--grid)"/>');
      out.push('<text x="' + (padL - 4) + '" y="' + (y(v) + 3).toFixed(1) + '" text-anchor="end">' + (fmtY ? fmtY(v) : fmt(Math.round(v))) + "</text>");
    });
    series.forEach(function (s) {
      var pts = [];
      rows.forEach(function (r, i) { if (r[s.key] != null) pts.push([x(i), y(r[s.key]), r]); });
      if (pts.length > 1) out.push('<polyline fill="none" stroke="' + s.color + '" stroke-width="2" stroke-linejoin="round" points="' + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '"/>');
      if (n <= 31) pts.forEach(function (p) { out.push('<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4" fill="' + s.color + '" stroke="var(--surface)" stroke-width="2"/>'); });
    });
    var every = Math.ceil(n / 8), cw = (W - padL) / Math.max(1, n - 1);
    rows.forEach(function (r, i) { if (i % every === 0 || n <= 8) out.push('<text x="' + x(i).toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle">' + r.day.slice(5) + "</text>"); });
    rows.forEach(function (r, i) {
      var tip = r.day + "\n" + series.filter(function (s) { return r[s.key] != null; }).map(function (s) { return s.name + ": " + (fmtY ? fmtY(r[s.key]) : fmt(r[s.key])); }).join("\n");
      out.push('<rect class="hit" x="' + (n === 1 ? padL : Math.max(padL, x(i) - cw / 2)).toFixed(1) + '" y="0" width="' + (n === 1 ? W - padL : cw).toFixed(1) + '" height="' + (H - padB) + '" data-tip="' + attr(tip) + '"/>');
    });
    return '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" role="img">' + out.join("") + "</svg>";
  }

  function stacked(points, keys) {
    var W = 560, H = 150, padL = 30, padB = 18, n = points.length || 1;
    var max = 1;
    points.forEach(function (p) { var t = 0; keys.forEach(function (k) { t += p[k] || 0; }); if (t > max) max = t; });
    if (max > 1) max = Math.ceil(max / 2) * 2; // keeps the middle gridline a whole number
    var bw = (W - padL) / n, out = [], every = Math.ceil(n / 8);
    (max === 1 ? [0, 1] : [0, 0.5, 1]).forEach(function (f) {
      var y = (H - padB) * (1 - f);
      out.push('<line x1="' + padL + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="var(--grid)"/>');
      out.push('<text x="' + (padL - 4) + '" y="' + (y + 3) + '" text-anchor="end">' + fmt(max * f) + "</text>");
    });
    points.forEach(function (p, i) {
      var y = H - padB, x = padL + i * bw + bw * 0.15, w = Math.max(1, bw * 0.7), total = 0;
      keys.forEach(function (k) {
        var v = p[k] || 0; if (!v) return;
        total += v;
        var h = (H - padB) * v / max; y -= h;
        out.push('<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + COL[k] + '" rx="1.5" stroke="var(--surface)" stroke-width="1"/>');
      });
      if (i % every === 0 || n <= 8) out.push('<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle">' + tick(p.day) + "</text>");
      out.push('<rect class="hit" x="' + (padL + i * bw).toFixed(1) + '" y="0" width="' + bw.toFixed(1) + '" height="' + (H - padB) + '" data-tip="' +
        attr(tipFor(p, keys.map(function (k) { return [NAME[k], p[k] || 0]; }), total)) + '"/>');
    });
    return '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" role="img">' + out.join("") + "</svg>";
  }
  function keysIn(points, order) {
    var seen = {};
    points.forEach(function (p) { Object.keys(p).forEach(function (k) { if (COL[k] && p[k]) seen[k] = 1; }); });
    return order.filter(function (k) { return seen[k]; });
  }
  var PLAT = ["web", "ios", "android", "app"];
  function chartOrEmpty(points, order, empty) {
    var k = keysIn(points, order);
    return k.length ? stacked(points, k) + legend(k) : '<p class="muted">' + (empty || "Nothing in this range yet.") + "</p>";
  }
  function hbars(rows, label, value, color) {
    if (!rows.length) return '<p class="muted">No data in this range yet.</p>';
    var max = Math.max.apply(null, rows.map(value)) || 1;
    return "<table>" + rows.map(function (r) {
      return '<tr><td style="width:42%">' + label(r) + '</td><td style="width:43%"><div class="bar" style="width:' + (100 * value(r) / max).toFixed(1) + "%" + (color ? ";background:" + color : "") + '"></div></td><td class="n">' + fmt(value(r)) + "</td></tr>";
    }).join("") + "</table>";
  }
  function ago(ts) {
    var s = (Date.now() - new Date(ts).getTime()) / 1000;
    if (s < 3600) return Math.max(1, Math.round(s / 60)) + "m ago";
    if (s < 86400) return Math.round(s / 3600) + "h ago";
    return Math.round(s / 86400) + "d ago";
  }

  // Columns of the activity table that mean something on the selected platform.
  function activityCols(p) {
    return [
      { k: "users", h: "Active users", usage: 1, bold: 1 },
      { k: "web", h: "Web", usage: 1, only: "all" }, { k: "ios", h: "iOS", usage: 1, only: "all" }, { k: "android", h: "Android", usage: 1, only: "all" },
      { k: "pageViews", h: "Page views", usage: 1, not: ["ios", "android"] },
      { k: "opens", h: "App opens", usage: 1, not: ["web"] },
      { k: "actions", h: "Core actions", usage: 1 }, { k: "installs", h: "New installs", usage: 1 },
      { k: "accounts", h: "New accounts" }, { k: "grades", h: "Grades" },
      { k: "downloads", h: "Downloads", not: ["web"] }
    ].filter(function (c) { return (!c.only || c.only === p) && (!c.not || c.not.indexOf(p) < 0); });
  }
  function downloadCsv() {
    if (!last) return;
    var cols = activityCols(last.platform), nl = String.fromCharCode(10);
    var lines = [["Period"].concat(cols.map(function (c) { return c.h; })).join(",")].concat(last.activity.map(function (r) {
      return [r.period].concat(cols.map(function (c) { return c.usage && !r.tracked ? "" : r[c.k]; })).join(",");
    }));
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join(nl)], { type: "text/csv" }));
    a.download = "bonifatus-activity-" + last.bucket + "-" + last.platform + "-" + last.from + "_" + last.to + ".csv";
    document.body.appendChild(a); a.click(); a.remove();
  }

  // ── App behaviour (lib/stats/behaviour.ts) ──────────────────────────────────
  var SEG = { parent: "Parents", child: "Children", guest: "Not signed in" };
  var FLAG = { stuck_signin: "stuck at sign-in", gave_up: "gave up after error", power: "power user", "new": "new", dormant: "inactive 7d+" };
  var FLAG_HELP = { stuck_signin: "Tried to sign in, was rejected and never got in",
    gave_up: "An action failed and the person never succeeded with it afterwards",
    power: "Active on 4+ days or 5+ completed actions", "new": "First seen in this period", dormant: "No activity in the last 7 days" };
  var pplFilter = "all", pplSearch = "";
  function dur(ms) {
    if (ms == null) return "—";
    var s = Math.round(ms / 1000);
    if (s < 60) return s + "s";
    if (s < 3600) return Math.floor(s / 60) + "m" + (s % 60 ? " " + (s % 60) + "s" : "");
    return Math.floor(s / 3600) + "h " + Math.round((s % 3600) / 60) + "m";
  }
  function pips(i) { var o = '<span class="pips" title="' + (i + 1) + ' of 5 funnel steps">'; for (var k = 0; k < 5; k++) o += '<i class="' + (k <= i ? "on" : "") + '"></i>'; return o + "</span>"; }
  function flags(f) { return f.map(function (x) { return '<span class="flag ' + esc(x) + '" title="' + esc(FLAG_HELP[x] || "") + '">' + esc(FLAG[x] || x) + "</span>"; }).join(""); }
  function early(base) { return base < 20 ? ' <span class="badge" title="Few people or sessions behind this. Treat it as a signal to watch, not a conclusion.">early signal · n=' + fmt(base) + "</span>" : ""; }
  function codeLink(c) { return '<a class="code" data-person="' + esc(c) + '">' + esc(c) + "</a>"; }
  function insightList(list, kind) {
    var cls = kind === "weakness" ? "w" : "s";
    var rows = list.filter(function (x) { return x.kind === kind; });
    return '<div><h3 class="' + cls + '">' + (kind === "weakness" ? "▼ Weaknesses — fix first" : "▲ Strengths — keep") + "</h3>" +
      (rows.length ? rows.map(function (x) { return '<div class="in ' + cls + '"><b>' + esc(x.title) + early(x.base) + "</b><span>" + esc(x.detail) + "</span></div>"; }).join("")
        : '<p class="muted">' + (kind === "weakness" ? "Nothing stands out in this period." : "Not enough activity yet to call a strength.") + "</p>") + "</div>";
  }
  function funnelHtml(f) {
    var top = f[0].people || 1;
    return '<div class="fun">' + f.map(function (s, i) {
      var prev = i ? f[i - 1].people : null, lost = prev == null ? 0 : prev - s.people;
      return "<div>" + esc(s.label) + '</div><div class="track"><div class="fill" style="width:' + (100 * s.people / top).toFixed(1) + '%"></div></div><div class="n"><b>' + fmt(s.people) + "</b> " +
        '<span class="muted">' + pct(s.people / top) + "</span></div>" +
        (lost > 0 ? '<div class="drop">−' + fmt(lost) + " (" + pct(lost / prev) + ") " + esc(s.miss) + "</div>" : "");
    }).join("") + "</div>";
  }
  function behaviourHtml(b) {
    var sm = b.summary, out = [];
    out.push(section("App behaviour", "iOS and Android. A session ends after 30 minutes without activity. People are shown by code only: <b>P-</b> parent, <b>C-</b> child, <b>G-</b> not signed in (merges into the account once that device signs in). Click a code for the person's step-by-step timeline." +
      (b.truncated ? ' <span class="bad">Very large period: only the first 250,000 events are analysed — pick a shorter range.</span>' : ""), "app"));
    if (!sm.people) return out.join("") + '<div class="card" style="margin-bottom:12px"><p class="muted">No app activity in this period.</p>' + freshLine() + "</div>";
    out.push('<div class="tiles">' +
      tile("App users", fmt(sm.people), fmt(sm.newPeople) + " new in period") +
      tile("Sessions", fmt(sm.sessions), (sm.sessionsPerPerson == null ? "—" : sm.sessionsPerPerson.toFixed(1)) + " per person") +
      tile("Median session", dur(sm.medianSessionMs), (sm.medianScreensPerSession == null ? "—" : sm.medianScreensPerSession) + (sm.medianScreensPerSession === 1 ? " screen · " : " screens · ") + pct(sm.bounceShare) + " bounced") +
      tile("Productive sessions", pct(sm.productiveShare), "with at least one completed action") +
      tile("Came back", pct(sm.returnedShare), "active on 2+ days in period") +
      tile("Hit an error", fmt(sm.failingPeople), sm.people ? pct(sm.failingPeople / sm.people) + " of people" : "&nbsp;") +
      "</div>");
    out.push('<div class="grid">' +
      wide(card("Strengths &amp; weaknesses", '<div class="ins">' + insightList(b.insights, "weakness") + insightList(b.insights, "strength") + "</div>", "worked out from the numbers below, biggest impact first")) +
      card("Activation funnel", funnelHtml(b.funnel), "people in this period; each step includes the ones before") +
      wide(card("Segments", table([
        { h: "", f: function (r) { return "<b>" + SEG[r.segment] + "</b>"; } },
        { h: "People", n: 1, f: function (r) { return fmt(r.people) + ' <span class="muted">' + fmt(r.newPeople) + " new</span>"; } },
        { h: "Sessions/person", n: 1, f: function (r) { return r.sessionsPerPerson == null ? "—" : r.sessionsPerPerson.toFixed(1); } },
        { h: "Median session", n: 1, f: function (r) { return dur(r.medianSessionMs); } },
        { h: "Days active", n: 1, f: function (r) { return r.activeDaysPerPerson == null ? "—" : r.activeDaysPerPerson.toFixed(1); } },
        { h: "Productive", n: 1, f: function (r) { return pct(r.productiveShare); } },
        { h: "Came back", n: 1, f: function (r) { return pct(r.returnedShare); } }], b.segments.filter(function (r) { return r.people; }), "No one in this period."), "new = first seen in this period · productive = sessions with a completed action")) +
      wide(card("Screens", table([
        { h: "Screen", f: function (r) { return "<b>" + esc(r.label) + '</b><br><span class="muted" style="font-size:.72rem">' + esc(r.screen) + "</span>"; } },
        { h: "People", n: 1, f: function (r) { return fmt(r.people); } },
        { h: "Views", n: 1, f: function (r) { return fmt(r.views); } },
        { h: "Median time", n: 1, f: function (r) { return dur(r.medianDwellMs); } },
        { h: "Led to action", n: 1, f: function (r) { var v = r.valueRate; return v ? '<span class="' + (v >= 0.25 ? "cell-good" : "") + '">' + pct(v) + "</span>" : '<span class="muted">0%</span>'; } },
        { h: "Dead end", n: 1, f: function (r) { var v = r.deadEndRate; return '<span class="' + (v >= 0.3 && r.sessions >= 2 ? "cell-bad" : v ? "" : "muted") + '" title="' + fmt(r.deadEnds) + " of " + fmt(r.sessions) + ' sessions ended here with nothing done">' + pct(v) + "</span>"; } },
        { h: "Errors", n: 1, f: function (r) { return r.fails ? '<span class="cell-bad">' + fmt(r.fails) + "</span>" : '<span class="muted">0</span>'; } },
        { h: "Where people go next", f: function (r) { return r.next.map(function (x) { return '<span style="white-space:nowrap' + (x.to === "(exit)" ? ";color:var(--muted)" : "") + '">' + esc(x.label) + " " + pct(x.share) + "</span>"; }).join(" · "); } }], b.screens),
        "led to action = visits with a completed action · dead end = sessions that closed the app here with nothing done")) +
      card("Errors &amp; rejections", table([
        { h: "What", f: function (r) { return "<b>" + esc(r.label) + "</b> " + esc(r.outcomeLabel) + '<br><span class="muted" style="font-size:.75rem">' + r.screens.filter(function (x) { return x.screen !== "(unknown)"; }).map(function (x) { return "on " + esc(x.label) + " " + fmt(x.n) + "×"; }).join(" · ") + "</span>"; } },
        { h: "Times", n: 1, f: function (r) { return fmt(r.n); } },
        { h: "People", n: 1, f: function (r) { return fmt(r.people); } },
        { h: "Gave up", n: 1, f: function (r) { return r.gaveUp ? '<span class="cell-bad">' + fmt(r.gaveUp) + "</span>" : "0"; } }], b.failures, "No failed actions or app errors in this period."),
        "gave up = never succeeded with that action afterwards") +
      card("Common paths", table([
        { h: "From", f: function (r) { return esc(r.from); } },
        { h: "", f: function () { return '<span class="muted">→</span>'; } },
        { h: "To", f: function (r) { return esc(r.to); } },
        { h: "Times", n: 1, f: function (r) { return fmt(r.n); } }], b.transitions) +
        (b.loops.length ? '<h2 style="margin-top:12px">Back and forth <small>A → B → A in one session</small></h2>' + table([
          { h: "Screens", f: function (r) { return esc(r.a) + " ↔ " + esc(r.b); } },
          { h: "Sessions", n: 1, f: function (r) { return fmt(r.sessions); } },
          { h: "People", n: 1, f: function (r) { return fmt(r.people); } }], b.loops) : "")) +
      card("Feature adoption", table([
        { h: "Feature", f: function (r) { return esc(r.label) + ' <span class="muted">' + (r.role === "child" ? "children" : "parents") + "</span>"; } },
        { h: "", f: function (r) { return '<div style="width:110px;background:var(--grid);border-radius:3px"><div class="bar" style="width:' + (100 * (r.share || 0)).toFixed(0) + '%;min-width:2px"></div></div>'; } },
        { h: "Used", n: 1, f: function (r) { return r.base ? fmt(r.people) + "/" + fmt(r.base) + " · " + pct(r.share) : '<span class="muted">no one signed in</span>'; } }], b.adoption),
        "share of signed-in children / parents who opened it or did it") +
      card("How often people come", hbars(b.activeDays, function (r) { return esc(r.label); }, function (r) { return r.people; }) +
        '<h2 style="margin-top:12px">Session length</h2>' + hbars(b.sessionLengths, function (r) { return esc(r.label); }, function (r) { return r.sessions; }), "active days per person · sessions") +
      wide(card("People", '<div class="ptools"><input id="pplq" type="search" placeholder="Find code, e.g. C-1A2B…" value="' + esc(pplSearch) + '" aria-label="Find a person by code">' +
        '<span class="pills" id="pplf">' + [["all", "All"], ["stuck_signin", "Stuck at sign-in"], ["gave_up", "Gave up"], ["power", "Power users"], ["new", "New"], ["dormant", "Inactive 7d+"]].map(function (x) {
          var n = x[0] === "all" ? b.people.length : b.people.filter(function (p) { return p.flags.indexOf(x[0]) >= 0; }).length;
          return '<button data-v="' + x[0] + '" class="' + (pplFilter === x[0] ? "on" : "") + '">' + x[1] + " " + n + "</button>";
        }).join("") + "</span></div>" +
        '<div class="stick" id="ppl"></div>', fmt(b.peopleTotal) + " in period" + (b.peopleTotal > b.people.length ? ", latest " + fmt(b.people.length) + " shown" : ""))) +
      "</div>");
    return out.join("");
  }
  function renderPeople() {
    var el = $("ppl"); if (!el || !last || !last.behaviour) return;
    var q = pplSearch.trim().toUpperCase();
    var rows = last.behaviour.people.filter(function (p) {
      return (pplFilter === "all" || p.flags.indexOf(pplFilter) >= 0) && (!q || p.code.indexOf(q) >= 0);
    });
    el.innerHTML = table([
      { h: "Person", f: function (r) { return codeLink(r.code) + " " + r.platforms.map(dot).join(""); } },
      { h: "Type", f: function (r) { return esc(SEG[r.segment]); } },
      { h: "Reached", f: function (r) { return pips(r.stageIndex) + ' <span class="muted" style="font-size:.76rem">' + esc(r.stage) + "</span>"; } },
      { h: "Last seen", f: function (r) { return '<span class="muted" style="white-space:nowrap">' + ago(r.lastSeen) + "</span>"; } },
      { h: "Days", n: 1, f: function (r) { return fmt(r.activeDays); } },
      { h: "Sessions", n: 1, f: function (r) { return fmt(r.sessions); } },
      { h: "Time", n: 1, f: function (r) { return dur(r.timeMs); } },
      { h: "Screens", n: 1, f: function (r) { return fmt(r.views); } },
      { h: "Done", n: 1, f: function (r) { return r.value ? '<span class="cell-good">' + fmt(r.value) + "</span>" : '<span class="muted">0</span>'; } },
      { h: "Errors", n: 1, f: function (r) { return r.fails ? '<span class="cell-bad">' + fmt(r.fails) + "</span>" : '<span class="muted">0</span>'; } },
      { h: "Last screen", f: function (r) { return esc(r.lastScreen || "—"); } },
      { h: "", f: function (r) { return flags(r.flags) + (r.gaveUp.length ? ' <span class="muted" style="font-size:.74rem">' + esc(r.gaveUp.join(", ")) + "</span>" : ""); } }], rows,
      q ? "No one with that code in this period. Press Enter to look the code up across the last 90 days." : "No one matches this filter.");
  }
  function closeBtn() { return '<button class="btn" data-close="1" aria-label="Close">✕</button>'; }
  function openPerson(code) {
    var dlg = $("person");
    dlg.innerHTML = '<div class="ph"><div><b>' + esc(code) + '</b><br><span class="muted">Loading…</span></div>' + closeBtn() + "</div>";
    if (!dlg.open) dlg.showModal();
    fetch("/api/admin/usage-stats?person=" + encodeURIComponent(code) + "&traffic=" + encodeURIComponent(state.traffic), { credentials: "same-origin" })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || "HTTP " + r.status); return j; }); })
      .then(function (p) {
        var t = p.totals;
        dlg.innerHTML = '<div class="ph"><div><b style="font-size:1.05rem">' + esc(p.code) + "</b> · " + esc(SEG[p.segment]) +
          '<br><span class="muted">Last ' + p.days + " days: " + fmt(t.sessions) + " sessions · " + fmt(t.activeDays) + " active days · " + fmt(t.views) + " screens · " +
          '<span class="ok">' + fmt(t.value) + " done</span> · " + (t.fails ? '<span class="bad">' + fmt(t.fails) + " errors</span>" : "0 errors") +
          (p.firstSeen ? " · first seen " + esc(p.firstSeen.slice(0, 10)) : "") + "</span></div>" + closeBtn() + '</div><div class="pb">' +
          p.sessions.map(function (s) {
            var t0 = new Date(s.start).getTime();
            return '<div class="sess"><div class="sh">' + dot(s.platform) + "<b>" + esc(new Date(s.start).toLocaleString()) + '</b><span class="muted">' + dur(s.durationMs) + "</span>" +
              (s.value ? '<span class="badge ok">' + fmt(s.value) + " done</span>" : "") + (s.fails ? '<span class="flag gave_up">' + fmt(s.fails) + " errors</span>" : "") + "</div>" +
              s.steps.map(function (x) {
                var off = Math.round((new Date(x.at).getTime() - t0) / 1000);
                var cls = x.fail ? "fail" : x.value ? "value" : x.kind;
                var icon = x.fail ? "✕" : x.value ? "✓" : x.kind === "screen" ? "▸" : x.kind === "open" ? "↻" : "•";
                return '<div class="step ' + cls + '"><span class="t">+' + (off < 60 ? off + "s" : Math.floor(off / 60) + ":" + ("0" + (off % 60)).slice(-2)) + '</span><span class="i">' + icon + "</span><span>" + esc(x.label) +
                  (x.outcomeLabel ? " — " + esc(x.outcomeLabel) : "") + '</span><span class="d">' + (x.dwellMs != null ? dur(x.dwellMs) : "") + "</span></div>";
              }).join("") + "</div>";
          }).join("") + (p.sessionsTotal > p.sessions.length ? '<p class="muted">Latest ' + p.sessions.length + " of " + p.sessionsTotal + " sessions shown.</p>" : "") + "</div>";
      })
      .catch(function (e) {
        dlg.innerHTML = '<div class="ph"><div><b>' + esc(code) + '</b><br><span class="bad">' + esc(e.message) + "</span></div>" + closeBtn() + "</div>";
      });
  }

  function render(d) {
    last = d; bucketNow = d.bucket; fresh = d.freshness;
    var k = d.kpis.cur, kp = d.kpis.prev, st = d.store, rv = st.reviews, h = d.health, rec = d.records;
    var pt = d.prevTracked; // usage numbers of the comparison period exist
    var dlIos = st.downloads.ios || 0, dlAnd = st.downloads.android || 0;
    var dlPrev = (st.prevDownloads.ios || 0) + (st.prevDownloads.android || 0);
    var failRate = k.actions ? k.actionsFailed / k.actions : null;
    var html = [];
    // Which store feeds last imported successfully (drives the "needs …" hints).
    var feedOk = {};
    (h.imports || []).forEach(function (r) { feedOk[r.source] = r.ok; });

    // ── Headline tiles
    var tm = d.teamMessages;
    html.push('<div class="tiles">' +
      tile("Unsent messages", tm.unsent ? '<a class="bad" href="#unsent">' + fmt(tm.unsent) + "</a>" : "0", tm.unsent ? "contact form and feedback, mail not out yet" : "contact form and feedback, all mailed") +
      tile("Active users", fmt(k.activeUsers), join("≈ " + (k.avgDailyUsers < 10 ? k.avgDailyUsers.toFixed(1) : fmt(Math.round(k.avgDailyUsers))) + "/day", delta(k.activeUsers, kp.activeUsers, pt))) +
      tile("New accounts", fmt(k.newAccounts), join(fmt(k.newParents) + " parents", fmt(k.newChildren) + " children", delta(k.newAccounts, kp.newAccounts))) +
      tile("Grades entered", fmt(k.quickGrades + k.termGrades), join(fmt(k.quickGrades) + " single", fmt(k.termGrades) + " report cards", delta(k.quickGrades + k.termGrades, kp.quickGrades + kp.termGrades))) +
      tile("Settlements", fmt(k.settlements), join(k.settledByCurrency.map(function (c) { return money(c.amount, c.currency); }).join(" · ") || "none", delta(k.settlements, kp.settlements))) +
      tile("Families connected", fmt(k.newConnections), delta(k.newConnections, kp.newConnections) || "&nbsp;") +
      tile("Core actions", fmt(k.actions), join(failRate == null ? "" : '<span class="' + (failRate > 0.02 ? "bad" : "") + '">' + pct(failRate, 1) + " failed</span>", delta(k.actions, kp.actions, pt))) +
      tile("New installs", fmt(k.newInstalls), join("apps + consented web", delta(k.newInstalls, kp.newInstalls, pt))) +
      (d.platform === "web" ? "" : tile("Downloads", fmt(dlIos + dlAnd), ["iOS " + fmt(dlIos), "Android " + fmt(dlAnd), delta(dlIos + dlAnd, dlPrev)].filter(Boolean).join(" · "))) +
      (rv && rv.perPlatform.android && rv.perPlatform.android.installsTotal != null ? tile("Google Play installs", fmt(rv.perPlatform.android.installsTotal), "lifetime, all countries") : "") +
      (d.edge && d.edge.days.length ? tile("Site visitors", fmt(Math.round(d.edge.totals.uniquesPerDay)) + "/day", fmt(d.edge.totals.pageviews) + " page views · Cloudflare") : "") +
      (rv ? Object.keys(rv.perPlatform).map(function (p) {
        var t = rv.perPlatform[p], gained = t.ratingsAtStart == null || t.ratings == null ? null : t.ratings - t.ratingsAtStart;
        return tile(p === "ios" ? "App Store rating" : "Google Play rating", t.avg ? t.avg.toFixed(2) + " ★" : "—",
          ratingCount(p, t) + (gained ? ' · <span class="up">+' + fmt(gained) + "</span> in range" : ""));
      }).join("") + (Object.keys(rv.perPlatform).length > 1 ? tile("Store ratings total", fmt(rv.total), rv.avg ? stars(rv.avg) + " " + rv.avg.toFixed(2) + " weighted" : "no ratings yet") : "") : "") +
      tile("In-app rating", d.feedback.app.avg ? d.feedback.app.avg.toFixed(2) + " ★" : "—", fmt(d.feedback.app.n) + " ratings in range") +
      tile("Retention", pct(d.retention.d1) + " / " + pct(d.retention.d7), "D1 / D7 · D30 " + pct(d.retention.d30) + " · cohorts " + fmt(d.retention.d1Base) + " / " + fmt(d.retention.d7Base) + " / " + fmt(d.retention.d30Base)) +
      tile("Stickiness", pct(d.stickiness.dauMau), "DAU ÷ MAU · " + fmt(d.stickiness.mau) + " monthly accounts + installs") +
      "</div>");

    // ── App behaviour
    if (d.behaviour) html.push(behaviourHtml(d.behaviour));

    // ── Store ratings
    if (rv) {
      var maxH = 1;
      Object.keys(rv.perPlatform).forEach(function (p) { var hh = rv.perPlatform[p].histogram || {}; Object.keys(hh).forEach(function (x) { if (hh[x] > maxH) maxH = hh[x]; }); });
      var storeCards = Object.keys(rv.perPlatform).map(function (p) {
        var t = rv.perPlatform[p], hh = t.histogram || {};
        var gained = t.ratingsAtStart == null || t.ratings == null ? null : t.ratings - t.ratingsAtStart;
        var avgMove = t.avgAtStart != null && t.avg != null ? t.avg - t.avgAtStart : null;
        var histRows = t.histogramSource ? [5, 4, 3, 2, 1].map(function (s) {
          var v = hh[s] || 0;
          return '<tr><td class="nw">' + s + ' <span class="stars">★</span></td><td style="width:70%"><div class="bar" style="width:' + (100 * v / maxH).toFixed(1) + '%;background:var(--star)"></div></td><td class="n">' + fmt(v) + "</td></tr>";
        }).join("") : "";
        var note = t.histogramSource ? "" : p === "android"
          ? '<p class="muted" style="margin-top:6px">' + esc(playRatingState(t).long) + "</p>"
          : '<p class="muted" style="margin-top:6px">Apple publishes only the count and average; the star split comes from written reviews' + (feedOk.asc_reviews ? "" : " (needs the App Store Connect key)") + ".</p>";
        return card(p === "ios" ? "App Store" : "Google Play",
          '<p><span class="big">' + (t.avg ? t.avg.toFixed(2) : "—") + "</span> " + (t.avg ? stars(t.avg) : "") + "</p>" +
          '<p class="muted" style="margin-bottom:8px">' + ratingCount(p, t) +
          (gained != null ? " · " + (gained > 0 ? '<span class="up">+' + fmt(gained) + "</span>" : "±0") + " in range" : "") +
          (avgMove ? " · avg " + (avgMove > 0 ? '<span class="up">▲' : '<span class="down">▼') + Math.abs(avgMove).toFixed(2) + "</span>" : "") +
          " · " + fmt(t.written) + " written (" + fmt(t.writtenPeriod) + " new)" +
          (t.repliedKnown ? " · replied " + fmt(t.replied) + "/" + fmt(t.repliedKnown) : "") +
          (t.installsTotal != null ? " · " + fmt(t.installsTotal) + " installs" : "") +
          (t.activeDevices != null ? " · " + fmt(t.activeDevices) + " active devices" : "") + "</p>" +
          (histRows ? "<table>" + histRows + "</table>" : "") +
          (t.histogramSource ? '<p class="muted" style="font-size:.75rem;margin-top:4px">distribution: ' + esc(t.histogramSource) + "</p>" : "") + note,
          p === "ios" ? "all App Store storefronts" : "public Play listing", "ratings");
      }).join("");
      var trendSeries = [];
      if (rv.perPlatform.ios) trendSeries.push({ key: "ios_count", color: "var(--ios)", name: "App Store ratings" });
      if (rv.perPlatform.android) trendSeries.push({ key: "android_count", color: "var(--android)", name: "Google Play ratings" });
      var avgSeries = trendSeries.map(function (x) { return { key: x.key.replace("_count", "_avg"), color: x.color, name: x.name.replace("ratings", "average") }; });
      var recentRv = rv.recent.length ? rv.recent.map(function (r) {
        return '<div class="review">' + dot(r.platform) + stars(r.rating) + ' <span class="muted">' + esc(String(r.created_at).slice(0, 10)) + " " + esc(r.territory || r.lang || "") + (r.app_version ? " v" + esc(r.app_version) : "") + "</span> " +
          (r.replied === true ? '<span class="badge ok">replied</span>' : r.replied === false ? '<span class="badge">no reply</span>' : "") +
          (r.title ? "<br><b>" + esc(r.title) + "</b>" : "") + (r.body ? "<br>" + esc(r.body) : "") + "</div>";
      }).join("") : '<p class="muted">' + (feedOk.asc_reviews && feedOk.play_reviews
        ? "No written reviews yet on either store."
        : "No written reviews imported yet (" + [feedOk.asc_reviews ? "" : "iOS needs the App Store Connect key", feedOk.play_reviews ? "" : "Android needs the Play service account"].filter(Boolean).join("; ") + ").") + "</p>";
      html.push(section("App Store &amp; Google Play ratings", "", "ratings") + '<div class="grid">' + storeCards +
        card("Rating count over time", lineChart(rv.trend, trendSeries) + legend(Object.keys(rv.perPlatform)), "daily snapshot") +
        card("Average over time", lineChart(rv.trend, avgSeries, function (v) { return Number(v).toFixed(2); }) + legend(Object.keys(rv.perPlatform))) +
        (rv.iosCountries.length ? card("App Store ratings by country", hbars(rv.iosCountries, function (r) { return esc(r.country); }, function (r) { return r.n; }, "var(--star)")) : "") +
        card("Latest written reviews", '<div class="scroll">' + recentRv + "</div>", "", "reviews") +
        "</div>");
    }

    // ── Users & activity (tracked)
    html.push(section("Users &amp; activity", "Tracked since " + (d.trackingSince ? esc(d.trackingSince.slice(0, 10)) : "— (nothing recorded yet)") + ". Signed-in people count once across devices; anonymous web visitors count once per day."));
    var fails = d.series.actions.reduce(function (a, p) { return a + p._fail; }, 0);
    var ex = d.excluded.activity.filter(function (r) { return r.people; });
    if (d.traffic === "real") {
      html.push('<div class="note">Real users only.' + (ex.length ? " Left out in this period: " + ex.map(function (r) { return esc(CLASS[r["class"]] || r["class"]) + " " + fmt(r.people) + (r.people === 1 ? " person" : " people"); }).join(", ") + "." : " Nothing left out in this period.") +
        ' <a data-traffic="all">Show all traffic</a></div>');
    } else {
      html.push('<div class="note">All traffic, including store review, test devices and the team. <a data-traffic="real">Show real users only</a></div>');
    }
    var bucketPills = '<span class="pills" id="bucket">' + ["day", "week", "month"].map(function (b) { return '<button data-v="' + b + '" class="' + (b === d.bucket ? "on" : "") + '">' + b.charAt(0).toUpperCase() + b.slice(1) + "</button>"; }).join("") + "</span>";
    var cols = activityCols(d.platform);
    var rowsHtml = table([{ h: "Period", f: function (r) { return '<span style="white-space:nowrap">' + periodLabel(r.period, d.bucket) + "</span>"; } }].concat(cols.map(function (c) {
      return { h: c.h, n: 1, f: function (r) {
        var v = c.bold ? "<b>" + fmt(r[c.k]) + "</b>" : r[c.k] ? fmt(r[c.k]) : '<span class="muted">0</span>';
        return c.usage ? tracked(r, v) : v;
      } };
    })), d.activity);
    // Weekends stand out in the day view.
    if (d.bucket === "day") rowsHtml = rowsHtml.replace(/<tr><td class=""><span style="white-space:nowrap">(Sat|Sun)/g, '<tr class="we"><td class=""><span style="white-space:nowrap">$1');
    var csv = '<button class="btn small" id="csv" type="button">⬇ CSV</button>';
    var per = d.bucket;
    html.push('<div class="grid">' +
      wide(card("Activity by " + per + bucketPills + csv, '<div class="stick">' + rowsHtml + "</div>")) +
      card("Active users per " + per, chartOrEmpty(d.series.activeUsers, PLAT), "accounts + app installs + web visitors who interacted") +
      card("Core actions per " + per, chartOrEmpty(d.series.actions, PLAT), fmt(fails) + " failed in range") +
      (d.platform === "web" ? "" : card("Downloads per " + per, chartOrEmpty(d.series.downloads, ["ios", "android"], "Needs the store sales feeds (see Store imports below)."), "App Store + Google Play", "downloads")) +
      "</div>");

    // ── Who is not counted
    var acc = d.excluded.accounts;
    html.push('<div class="grid">' + wide(card("Not counted as real users",
      table([
        { h: "Traffic", f: function (r) { return "<b>" + esc(CLASS[r["class"]] || r["class"]) + '</b> <span class="muted">' + esc(WHY[r["class"]] || "") + "</span>"; } },
        { h: "People", n: 1, f: function (r) { return fmt(r.people); } },
        { h: "Events", n: 1, f: function (r) { return fmt(r.rows); } }], d.excluded.activity, "Nothing left out in this period.") +
      '<h2 style="margin-top:14px">Accounts <small>' + fmt(acc.filter(function (r) { return r["class"] !== "real"; }).length) + " left out</small></h2>" +
      '<div class="scroll">' + table([
        { h: "Account", f: function (r) { return esc(r.email) + ' <span class="muted">' + esc(r.role) + "</span>"; } },
        { h: "Counted as", f: function (r) { return '<span class="badge' + (r["class"] === "real" ? " ok" : "") + '">' + esc(CLASS[r["class"]] || r["class"]) + "</span>"; } },
        { h: "Why", f: function (r) { return '<span class="muted">' + esc(r.reason) + (r.manual ? " (manual)" : "") + "</span>"; } },
        { h: "Created", f: function (r) { return '<span class="muted" style="white-space:nowrap">' + esc(r.created) + "</span>"; } }], acc, "Every account counts as a real user.") + "</div>" +
      '<form class="classify" id="classify"><input type="email" name="email" placeholder="account email" required>' +
      '<select name="class"><option value="internal">Team</option><option value="test">Test</option><option value="review">Store review</option><option value="real">Real user</option><option value="auto">Automatic</option></select>' +
      '<button class="btn" type="submit">Save</button><span class="muted" id="classifyMsg"></span></form>' +
      '<p class="muted" style="margin-top:8px;font-size:.78rem">Automatic: Google Play reviewers (name.12345@gmail.com), Test Lab robots, the App Review demo account, test addresses, the team and their linked family. Store review and test devices are also recognised by their network; this browser is marked as the team\'s when you sign in here.</p>')) + "</div>");

    // ── Sign-up & sign-in
    html.push(section("Sign-up &amp; sign-in", "Devices, not people: an app install, or a web visitor (one per day unless they accepted cookies). Steps after the first are counted up to now, so a device from this period that signs up next week still counts."));
    var sg = d.signin, provRows = sg.providers.filter(function (x) { return x.attempts; });
    var refusedTotal = sg.providers.reduce(function (s, x) { return s + x.refused; }, 0);
    html.push('<div class="grid">' +
      card("Sign-in refusals", (refusedTotal ? stacked(sg.days, keysIn(sg.days, ["password", "google", "apple"])) + legend(keysIn(sg.days, ["password", "google", "apple"])) : '<p class="muted">No refused sign-in in this range.</p>') +
        table([
          { h: "Method", f: function (r) { return NAME[r.provider]; } },
          { h: "Attempts", n: 1, f: function (r) { return fmt(r.attempts); } },
          { h: "Refused", n: 1, f: function (r) { return fmt(r.refused) + ' <span class="muted">' + pct(r.refusedShare) + "</span>"; } },
          { h: "Devices refused", n: 1, f: function (r) { return fmt(r.people); } },
          { h: "Never got in", n: 1, f: function (r) { return r.stuck ? '<span class="bad">' + fmt(r.stuck) + "</span>" : "0"; } }
        ], provRows, "No sign-in attempts in this range."),
        "per " + d.bucket + ", by sign-in method · never got in = refused and no successful sign-in from that device since") +
      card("Why sign-ins were refused", table([
          { h: "Reason", f: function (r) { return esc(r.label); } },
          { h: "Password", n: 1, f: function (r) { return r.password ? fmt(r.password) : '<span class="muted">0</span>'; } },
          { h: "Google", n: 1, f: function (r) { return r.google ? fmt(r.google) : '<span class="muted">0</span>'; } },
          { h: "Apple", n: 1, f: function (r) { return r.apple ? fmt(r.apple) : '<span class="muted">0</span>'; } },
          { h: "Total", n: 1, f: function (r) { return "<b>" + fmt(r.total) + "</b>"; } }
        ], sg.reasons, "No refused sign-in in this range."), "what the server saw; the person is shown one generic message") +
      "</div>");

    var av = d.activation;
    html.push('<div class="grid">' + wide(card("Activation funnel", av.rows.length ? '<div class="tw stick"><table><tr><th>Step</th>' +
        av.rows.map(function (r) { return '<th class="n">' + (r.platform === "all" ? "All" : dot(r.platform) + esc(NAME[r.platform] || r.platform)) + "</th>"; }).join("") + "</tr>" +
        av.steps.map(function (s, i) {
          return "<tr><td>" + esc(s.label) + "</td>" + av.rows.map(function (r) {
            var c = r.steps[i];
            if (c.n == null) return '<td class="n muted" title="the website has no onboarding">n/a</td>';
            var rate = c.stepRate == null ? "" : ' <span class="' + (c.stepRate < 0.3 ? "bad" : "muted") + '" title="of the step before">' + pct(c.stepRate) + "</span>";
            return '<td class="n">' + fmt(c.n) + rate + "</td>";
          }).join("") + "</tr>";
        }).join("") + "</table></div>" : '<p class="muted">No new device in this range.</p>',
        "new devices first seen in this period, per platform · % = of the step before (red below 30%) · registration and account include Google / Apple sign-ups · grade, settlement and family count the account's linked family too")) + "</div>");

    var ld = d.landing;
    if (d.platform === "all" || d.platform === "web") html.push('<div class="grid">' + wide(card("Landing pages → sign-up", table([
        { h: "Entry page", f: function (r) { return esc(r.page); } },
        { h: "Visits", n: 1, f: function (r) { return fmt(r.visits); } },
        { h: "Started sign-up", n: 1, f: function (r) { return fmt(r.started) + ' <span class="muted">' + pct(r.visits ? r.started / r.visits : null) + "</span>"; } },
        { h: "Account created", n: 1, f: function (r) { return r.created ? '<span class="ok">' + fmt(r.created) + "</span>" : '<span class="muted">0</span>'; } }
      ], ld.rows, "No web visits in this range."), "first page of each visit (one device, one day) · started = opened the sign-up page or began a Google sign-up the same day · " + fmt(ld.visits) + " visits · <b>Ratgeber + its calculators</b>: " + fmt(ld.tracked.visits) + " visits → " + fmt(ld.tracked.started) + " started (" + pct(ld.tracked.visits ? ld.tracked.started / ld.tracked.visits : null) + ") → " + fmt(ld.tracked.created) + " accounts")) + "</div>");

    var ap = ld.articlePath || [];
    if (d.platform === "all" || d.platform === "web") html.push('<div class="grid">' + wide(card("Ratgeber article → calculator → sign-up", table([
        { h: "Entry article", f: function (r) { return r.page === "all articles" ? "<b>" + esc(r.page) + "</b>" : esc(r.page); } },
        { h: "Visits", n: 1, f: function (r) { return fmt(r.visits); } },
        { h: "Opened calculator", n: 1, f: function (r) { return fmt(r.calculator) + ' <span class="muted">' + pct(r.visits ? r.calculator / r.visits : null) + "</span>"; } },
        { h: "Saw a result", n: 1, f: function (r) { return fmt(r.result) + ' <span class="muted">' + pct(r.calculator ? r.result / r.calculator : null) + "</span>"; } },
        { h: "Started sign-up", n: 1, f: function (r) { return fmt(r.started) + ' <span class="muted">' + pct(r.result ? r.started / r.result : null) + "</span>"; } },
        { h: "Account created", n: 1, f: function (r) { return r.created ? '<span class="ok">' + fmt(r.created) + "</span>" : '<span class="muted">0</span>'; } }
      ], ap.length > 1 ? ap : [], "No visit entered on a Ratgeber article in this range."), "visits that entered on an article (one device, one day), then the same day: opened the Zeugnisgeld-Rechner → saw a result → opened sign-up or began a Google sign-up → account · each step needs the one before · % = of the step before")) + "</div>");

    var rm = ld.reminders || { rows: [], mails: [] };
    var rmMails = (rm.mails || []).map(function (m) { return (m.which === "pre" ? "week-before" : "report-day") + " " + (m.outcome === "ok" ? "sent " : "failed ") + fmt(m.n); }).join(" · ") || "none sent yet";
    if (d.platform === "all" || d.platform === "web") html.push('<div class="grid">' + wide(card("Zeugnis-Erinnerung sign-ups per page", table([
        { h: "Page", f: function (r) { return r.page === "all pages" ? "<b>" + esc(r.page) + "</b>" : esc(r.page); } },
        { h: "Visits", n: 1, f: function (r) { return fmt(r.visits); } },
        { h: "Requested", n: 1, f: function (r) { return fmt(r.requested) + ' <span class="muted">' + pct(r.visits ? r.requested / r.visits : null) + "</span>"; } },
        { h: "Confirmed", n: 1, f: function (r) { return (r.confirmed ? '<span class="ok">' + fmt(r.confirmed) + "</span>" : '<span class="muted">0</span>') + ' <span class="muted">' + pct(r.requested ? r.confirmed / r.requested : null) + "</span>"; } },
        { h: "Unsubscribed", n: 1, f: function (r) { return fmt(r.unsubscribed); } }
      ], rm.rows.length > 1 ? rm.rows : [], "No visit to a Halbjahreszeugnis page and no sign-up in this range."), "visits = devices per day on the page · requested = form accepted (opt-in mail sent) · confirmed = double opt-in completed · unsubscribed = confirmed sign-ups that left · % = of the step before · mails: " + esc(rmMails))) + "</div>");

    // ── Season scorecard (also mailed on Mondays)
    var sc = d.season;
    html.push('<div class="grid">' + wide(card("Zeugnis season scorecard",
      '<div class="tiles">' + sc.metrics.map(function (m) { return tile(esc(m.label), fmt(sc.total[m.key]), "season so far"); }).join("") + "</div>" +
      table([{ h: "Week from", f: function (r) { return esc(r.week); } }].concat(sc.metrics.map(function (m) {
        return { h: esc(m.label), n: 1, f: function (r) { return fmt(r[m.key]); } };
      })), sc.weeks.slice().reverse()) +
      "<h3>Land pages on Google</h3>" + '<div class="stick">' + table([
        { h: "Page", f: function (r) { return '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.name) + "</a>"; } },
        { h: "Impr. last 7 days", n: 1, f: function (r) { return fmt(r.recent); } },
        { h: "Pos. last 7 days", n: 1, f: function (r) { return r.position == null ? "—" : r.position.toFixed(1); } },
        { h: "Impr. season", n: 1, f: function (r) { return fmt(r.impressions); } },
        { h: "Clicks season", n: 1, f: function (r) { return fmt(r.clicks); } }
      ], sc.pages) + "</div>",
      esc(sc.from) + " to " + esc(sc.to) + ", whatever period is selected · real users only · this week is still running · mailed to contact@bonifatus.com every Monday", "season")) + "</div>");

    var gs = d.searchConsole;
    var gscBody;
    if (!gs.status) gscBody = '<p class="muted">Not imported yet — it runs with the nightly store import (↻ Store import runs it now).</p>';
    else if (!gs.connected && !gs.rows.some(function (r) { return r.checkedAt; })) gscBody = '<p class="bad">Not connected: ' + esc(gs.status.detail) + "</p>";
    else gscBody = (gs.connected ? "" : '<p class="bad">Last import failed: ' + esc(gs.status.detail) + "</p>") +
      '<div class="tiles">' + tile("Clicks", fmt(gs.site.clicks), "whole site") + tile("Impressions", fmt(gs.site.impressions), "whole site") +
      tile("Avg position", gs.site.position == null ? "—" : gs.site.position.toFixed(1), gs.site.lastDay ? "data up to " + esc(gs.site.lastDay) : "") + "</div>" +
      '<div class="stick">' + table([
        { h: "Page", f: function (r) { return '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.page) + "</a>"; } },
        { h: "Clicks", n: 1, f: function (r) { return fmt(r.clicks); } },
        { h: "Impressions", n: 1, f: function (r) { return fmt(r.impressions); } },
        { h: "Avg pos.", n: 1, f: function (r) { return r.position == null ? "—" : r.position.toFixed(1); } },
        { h: "Indexed", f: function (r) {
            if (!r.verdict) return '<span class="muted">not checked</span>';
            return '<span class="' + (r.verdict === "PASS" ? "ok" : "bad") + '" title="' + attr((r.coverage || "") + (r.lastCrawl ? "\nlast crawl " + r.lastCrawl.slice(0, 10) : "")) + '">' + esc(r.coverage || r.verdict) + "</span>";
          } }
      ], gs.rows, "No tracked page.") + "</div>";
    html.push('<div class="grid">' + wide(card("Google Search", gscBody, "Search Console · Ratgeber pages and the grade calculator, every language they exist in · Google reports with 2–3 days delay · index status checked nightly", "gscPages")) + "</div>");

    // ── Search terms (Search Console query × page) and the SEO work list
    var st = d.searchTerms;
    var hidden = "Google leaves out rare search terms (“anonymized queries”), so these totals stay below the page numbers above.";
    var pageLink = function (url, path) { return url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(path) + "</a>" : '<span class="muted">—</span>'; };
    var termsTable = function (x, kind) {
      if (!x) return "";
      var ctr = function (c, i) { return i ? pct(c / i, 1) : "—"; };
      return '<div class="tiles">' + tile("Terms", fmt(x.terms), kind) + tile("Clicks", fmt(x.clicks), "from these terms") +
        tile("Impressions", fmt(x.impressions), x.lastDay ? "data up to " + esc(x.lastDay) : "") + "</div>" +
        '<div class="stick">' + table([
          { h: "Search term", f: function (r) { return esc(r.query); } },
          { h: "Impr.", n: 1, f: function (r) { return fmt(r.impressions) + " " + delta(r.impressions, r.prevImpressions).replace(" vs prev", ""); } },
          { h: "Clicks", n: 1, f: function (r) { return fmt(r.clicks); } },
          { h: "CTR", n: 1, f: function (r) { return ctr(r.clicks, r.impressions); } },
          { h: "Pos.", n: 1, f: function (r) { return r.position == null ? "—" : r.position.toFixed(1); } },
          { h: "Page that ranks", f: function (r) { return pageLink(r.url, r.page); } }
        ], x.rows, "No search term in this range.") + "</div>";
    };
    var stBody;
    if (!st.status) stBody = '<p class="muted">Not imported yet — it runs with the nightly store import (↻ Store import runs it now).</p>';
    else stBody = (st.status.ok ? "" : '<p class="bad">Last import failed: ' + esc(st.status.detail) + "</p>") +
      "<h3>Web search</h3>" + termsTable(st.web, "web search") +
      (st.image && st.image.terms ? "<h3>Image search</h3>" + termsTable(st.image, "image search") : "");
    html.push('<div class="grid">' + wide(card("Top search terms", stBody, "Search Console · what people searched before they saw one of our pages · impressions ▲▼ vs the previous period · page that ranks = most impressions for the term · " + hidden, "gscTerms")) + "</div>");

    var KIND = {
      almost: ["Almost there", "position 4–20, ≥ 20 impressions → strengthen this page (depth, examples, FAQ, internal links)"],
      noclick: ["Ranks but no clicks", "position ≤ 5, CTR under 2 % → rewrite title and description for this term"],
      competing: ["Wrong or competing page", "2+ of our pages rank → decide on one, link the others to it"],
      missing: ["Missing page", "only a hub or a loosely related page ranks → new page, or strengthen the page that fits"]
    };
    var wl = st.worklist;
    var wlBody = table([
      { h: "#", n: 1, f: function (r) { return fmt(r.rank); } },
      { h: "Kind", f: function (r) { return '<span title="' + attr(KIND[r.kind] ? KIND[r.kind][1] : "") + '">' + esc(KIND[r.kind] ? KIND[r.kind][0] : r.kind) + "</span>" + (r.searchType === "image" ? ' <span class="muted">image</span>' : ""); } },
      { h: "Search term", f: function (r) { return esc(r.query); } },
      { h: "Impr.", n: 1, f: function (r) { return fmt(r.impressions); } },
      { h: "Clicks", n: 1, f: function (r) { return fmt(r.clicks); } },
      { h: "Pos.", n: 1, f: function (r) { return r.position == null ? "—" : Number(r.position).toFixed(1); } },
      { h: "Work on", f: function (r) {
          if (r.kind === "competing") return r.pages.map(function (p) { return pageLink(p.page, p.path) + ' <span class="muted">' + fmt(p.impressions) + " impr. · pos. " + Number(p.position).toFixed(1) + "</span>"; }).join("<br>");
          if (r.kind === "missing") return (r.suggest ? "fits better: " + pageLink(r.suggest, r.suggestPath) + '<br><span class="muted">ranks: ' : '<span class="muted">new page? ranks: ') +
            r.pages.map(function (p) { return esc(p.path); }).join(", ") + "</span>";
          return pageLink(r.url, r.page);
        } }
    ], wl.rows, st.status ? "Nothing on the list: no term meets a rule in the last " + wl.days + " days of data." : "Built after the first import.");
    html.push('<div class="grid">' + wide(card("SEO work list", '<div class="stick">' + wlBody + "</div>",
      "rebuilt nightly from the last " + wl.days + " days of Search Console data" + (wl.builtAt ? " (" + esc(wl.builtAt.slice(0, 16).replace("T", " ")) + " UTC)" : "") +
      " · biggest first · at each checkpoint, work the top 10 and log before/after in GROWTH-PLAN.md · hover a kind for its rule · " + hidden, "gscWork")) + "</div>");

    // ── Accounts & data (records)
    var t = rec.totals, a = rec.activation;
    html.push(section("Accounts &amp; data", "Straight from the product tables — exact for all time, all platforms (these rows carry no platform)." + (d.traffic === "real" ? " Real users only." : ""), "records"));
    html.push('<div class="grid">' +
      card("Totals", "<table>" +
        "<tr><td>Accounts</td><td class=\"n\">" + fmt(t.accounts) + ' <span class="muted">' + fmt(t.parents) + " parents · " + fmt(t.children) + " children</span></td></tr>" +
        "<tr><td>Email not verified</td><td class=\"n\">" + fmt(t.unverified) + "</td></tr>" +
        "<tr><td>Deactivated</td><td class=\"n\">" + fmt(t.inactive) + "</td></tr>" +
        "<tr><td>Families (parents with a linked child)</td><td class=\"n\">" + fmt(t.families) + ' <span class="muted">' + fmt(t.connections) + " links</span></td></tr>" +
        "<tr><td>Children with at least one grade</td><td class=\"n\">" + fmt(t.children_with_grades) + ' <span class="muted">of ' + fmt(t.children) + "</span></td></tr>" +
        "<tr><td>Single grades</td><td class=\"n\">" + fmt(t.quick_grades) + "</td></tr>" +
        "<tr><td>Report cards</td><td class=\"n\">" + fmt(t.term_grades) + ' <span class="muted">' + fmt(t.subject_grades) + " subject grades</span></td></tr>" +
        "<tr><td>Settlements</td><td class=\"n\">" + fmt(t.settlements) + "</td></tr></table>", "all time") +
      card("Sign-ups per " + per, chartOrEmpty(rec.signupsPerDay, ["parent", "child"], "No sign-ups in this range."),
        "activation: " + (a.children ? pct(a.childrenGraded / a.children) : "—") + " of new children entered a grade · " + (a.signups ? pct(a.connected / a.signups) : "—") + " of new accounts linked a family") +
      card("Grades &amp; settlements per " + per, chartOrEmpty(rec.gradesPerDay.map(function (g, i) { var s = rec.settlementsPerDay[i] || {}; return Object.assign({}, g, { settlement: s.settlement || 0 }); }), ["quick", "term", "settlement"], "No grades or settlements in this range.")) +
      card("Grading systems used", hbars(rec.gradingSystems, function (r) { return esc(r.system); }, function (r) { return r.n; }), "grades entered in range") +
      "</div>");

    // ── Website traffic: Cloudflare edge, everyone including bots
    if (d.edge) {
      var tr = d.edge;
      html.push(section("Website traffic", "Every request Cloudflare saw, bots included. The numbers above count real visitors only.", "edge") + (tr.days.length
        ? '<div class="grid">' +
            card("Visitors &amp; page views per day", lineChart(tr.days, [
              { key: "uniques", color: "var(--web)", name: "Unique visitors" },
              { key: "pageviews", color: "var(--ios)", name: "Page views" }]) +
              '<div class="legend"><span><i class="dot" style="background:var(--web)"></i>Unique visitors</span><span><i class="dot" style="background:var(--ios)"></i>Page views</span></div>', "Cloudflare edge") +
            card("Edge totals", "<table>" +
              "<tr><td>Requests</td><td class=\"n\">" + fmt(tr.totals.requests) + "</td></tr>" +
              "<tr><td>Served from cache</td><td class=\"n\">" + (tr.totals.requests ? pct(tr.totals.cached / tr.totals.requests) : "—") + "</td></tr>" +
              "<tr><td>Page views</td><td class=\"n\">" + fmt(tr.totals.pageviews) + "</td></tr>" +
              "<tr><td>Unique visitors / day</td><td class=\"n\">" + fmt(Math.round(tr.totals.uniquesPerDay || 0)) + "</td></tr>" +
              "<tr><td>Threats blocked</td><td class=\"n\">" + fmt(tr.totals.threats) + "</td></tr></table>") +
            card("Countries", hbars(tr.countries, function (r) { return esc(r.country); }, function (r) { return r.n; }), "requests") +
          "</div>"
        : '<div class="card" style="margin-bottom:12px"><p class="muted">' + (feedOk.cf_traffic
          ? "Cloudflare connected ✓ — no traffic imported for this period."
          : "Not connected yet. Needs a Cloudflare API token with <b>Zone → Analytics → Read</b> for bonifatus.com as the <code>CF_ANALYTICS_TOKEN</code> secret; the last 30 days fill in on the next import.") + "</p>" + freshLine() + "</div>"));
    }

    // ── App quality: Android vitals
    if (d.vitals) {
      var vt = d.vitals, lv = vt.latest, rate = function (v) { return v == null ? "—" : (v * 100).toFixed(2) + "%"; };
      var flag = function (v, lim) { return v == null ? "" : v > lim ? '<span class="bad">▲ above Play\'s bad-behaviour line (' + rate(lim) + ")</span>" : '<span class="ok">✓ under Play\'s ' + rate(lim) + " line</span>"; };
      html.push(section("App quality", "Android vitals from Google Play: crash and ANR rates of real devices.", "vitals") + (vt.days.length
        ? '<div class="tiles">' +
            tile("User-perceived crash rate", rate(lv.crash_rate_user), flag(lv.crash_rate_user, vt.thresholds.crash_rate_user)) +
            tile("User-perceived ANR rate", rate(lv.anr_rate_user), flag(lv.anr_rate_user, vt.thresholds.anr_rate_user)) +
            tile("Crash rate (all)", rate(lv.crash_rate), "ANR " + rate(lv.anr_rate)) +
            tile("Users measured", fmt(lv.vitals_users), "latest day " + esc(lv.day)) +
          '</div><div class="grid">' + card("Crash &amp; ANR rate per day", lineChart(vt.days, [
              { key: "crash_rate_user", color: "var(--bad)", name: "Crash rate" },
              { key: "anr_rate_user", color: "var(--star)", name: "ANR rate" }], rate) +
              '<div class="legend"><span><i class="dot" style="background:var(--bad)"></i>Crash (user-perceived)</span><span><i class="dot" style="background:var(--star)"></i>ANR (user-perceived)</span></div>', "last 30 days") + "</div>"
        : '<div class="card" style="margin-bottom:12px"><p class="muted">' + (feedOk.play_vitals
          ? "Reporting API connected ✓ — Play publishes crash and ANR rates only once enough users are active; they appear here automatically."
          : "No vitals yet. Needs the <b>Google Play Developer Reporting API</b> switched on for the service account\'s Cloud project (see Store imports below).") + "</p>" + freshLine() + "</div>"));
    }

    // ── Usage
    html.push(section("What people do"));
    html.push('<div class="grid">' +
      wide(card("Core actions", table([
        { h: "Action", f: function (r) { return actionName(r.action); } },
        { h: "Total", n: 1, f: function (r) { return fmt(r.n); } },
        { h: "OK", n: 1, f: function (r) { return pct(r.n ? r.ok / r.n : null) ; } },
        { h: "Fail", n: 1, f: function (r) { return r.fail ? '<span class="bad">' + fmt(r.fail) + "</span>" : "0"; } },
        { h: "p50", n: 1, f: function (r) { return ms(r.p50); } },
        { h: "p95", n: 1, f: function (r) { return ms(r.p95); } },
        { h: "Web", n: 1, f: function (r) { return fmt(r.web); } },
        { h: "iOS", n: 1, f: function (r) { return fmt(r.ios); } },
        { h: "Android", n: 1, f: function (r) { return fmt(r.android); } },
        { h: "Old app", n: 1, f: function (r) { return fmt(r.app); } }], d.usage.core), "server-side, every request; rejected = invalid / denied / rate-limited")) +
      card("Tracked events", table([
        { h: "Event", f: function (r) { return esc(r.e.replace(/_/g, " ")); } },
        { h: "Total", n: 1, f: function (r) { return fmt(r.a.total); } },
        { h: "Web", n: 1, f: function (r) { return fmt(r.a.web); } },
        { h: "iOS", n: 1, f: function (r) { return fmt(r.a.ios); } },
        { h: "Android", n: 1, f: function (r) { return fmt(r.a.android); } }],
        Object.keys(d.usage.events).sort(function (x, y) { return d.usage.events[y].total - d.usage.events[x].total; }).map(function (e) { return { e: e, a: d.usage.events[e] }; }))) +
      card("App screens", table([
        { h: "Screen", f: function (r) { return esc(r.screen); } },
        { h: "Views", n: 1, f: function (r) { return fmt(r.n); } },
        { h: "Users", n: 1, f: function (r) { return fmt(r.users); } }], d.usage.screens, "No app screen views yet (needs the app release with usage stats).")) +
      card("Web pages", '<div class="scroll">' + table([
        { h: "Page", f: function (r) { return esc(r.screen); } },
        { h: "Views", n: 1, f: function (r) { return fmt(r.n); } },
        { h: "Visitors", n: 1, f: function (r) { return fmt(r.users); } }], d.usage.pages) + "</div>") +
      "</div>");

    // ── Content
    html.push(section("What people work on", "", "grades"));
    html.push('<div class="grid">' +
      card("Top subjects", '<div class="scroll">' + table([
        { h: "Subject", f: function (r) { return esc(r.subject); } },
        { h: "Grades", n: 1, f: function (r) { return fmt(r.n); } },
        { h: "Web", n: 1, f: function (r) { return fmt(r.web); } },
        { h: "iOS", n: 1, f: function (r) { return fmt(r.ios); } },
        { h: "Android", n: 1, f: function (r) { return fmt(r.android); } },
        { h: "Untracked", n: 1, f: function (r) { return fmt(r.other); } }], d.content.subjects) + "</div>", "grades entered in range; platform from the request that saved them") +
      card("Where actions start", table([
        { h: "Action", f: function (r) { return actionName(r.action); } },
        { h: "Entry point", f: function (r) { return esc(r.source); } },
        { h: "OK", n: 1, f: function (r) { return fmt(r.n); } }], d.content.sources), "X-Source sent by the app / web button") +
      card("Latest feedback &amp; messages", '<div class="scroll">' + (d.content.latestText.length ? d.content.latestText.map(function (c) {
        return '<div class="review">' + dot(c.platform) + (c.rating ? stars(c.rating) + " " : "") + '<span class="badge">' + esc(c.kind) + '</span> <span class="muted">' + ago(c.ts) + " " + esc(c.country || "") + " " + esc(c.lang || "") + "</span><br>" + esc(c.comment) + "</div>";
      }).join("") : '<p class="muted">No feedback comments or contact messages in the last 30 days.</p>') + "</div>", "raw text kept 30 days") +
      "</div>");

    // ── Acquisition
    var ac = d.acquisition, inv = ac.invites;
    html.push(section("Where users come from"));
    html.push('<div class="grid">' +
      card("Visit sources", table([
        { h: "Source", f: function (r) { return esc(r.source) + (r.medium ? ' <span class="muted">' + esc(r.medium) + "</span>" : ""); } },
        { h: "Campaign", f: function (r) { return esc(r.campaign || ""); } },
        { h: "Visits", n: 1, f: function (r) { return fmt(r.n); } }], ac.visits, "No referred visits in this range."), "referrer domain / UTM") +
      card("New installs by source", table([
        { h: "", f: function (r) { return dot(r.platform); } },
        { h: "Source", f: function (r) { return esc(r.source) + (r.campaign ? ' <span class="muted">' + esc(r.campaign) + "</span>" : ""); } },
        { h: "Installs", n: 1, f: function (r) { return fmt(r.n); } }], ac.installs), "first touch; Android via Play Install Referrer") +
      card("Family invites", '<div class="tiles" style="grid-template-columns:repeat(auto-fit,minmax(90px,1fr));margin:0">' +
        tile("Created", fmt(inv.created)) + tile("Shared", fmt(inv.shared)) + tile("Opened", fmt(inv.opened)) + tile("Redeemed", fmt(inv.redeemed)) + tile("New children", fmt(inv.newChildren)) + "</div>",
        "codes created → link/QR opened → redeemed") +
      card("Store sources", table([
        { h: "", f: function (r) { return dot(r.platform); } },
        { h: "Source / campaign", f: function (r) { return esc(String(r.metric).replace(/^src:/, "").replace(/^cmp:/, "campaign: ").replace(/^ref:/, "referrer: ")); } },
        { h: "Downloads", n: 1, f: function (r) { return fmt(r.n); } }], ac.store, "Needs the App Store Analytics / Play reports feeds (see Store imports below)."), "App Store Analytics · Play acquisition", "downloads") +
      "</div>");

    // ── Feedback
    var fb = d.feedback, app = fb.app;
    var maxDist = Math.max.apply(null, app.distribution.map(function (x) { return x.n; })) || 1;
    var dist = app.distribution.slice().reverse().map(function (x) {
      return '<tr><td class="nw">' + x.rating + ' <span class="stars">★</span></td><td style="width:70%"><div class="bar" style="width:' + (100 * x.n / maxDist).toFixed(1) + '%;background:var(--star)"></div></td><td class="n">' + fmt(x.n) + "</td></tr>";
    }).join("");
    var appBody = app.n
      ? '<p style="margin-bottom:6px"><b style="font-size:1.4rem">' + app.avg.toFixed(2) + "</b> " + stars(app.avg) + ' <span class="muted">' + fmt(app.n) + " ratings" +
        (app.prevN ? " · prev " + (app.prevAvg ? app.prevAvg.toFixed(2) + " ★ (" + fmt(app.prevN) + ")" : "—") : "") +
        " · web " + fmt(app.byPlatform.web) + " · iOS " + fmt(app.byPlatform.ios) + " · Android " + fmt(app.byPlatform.android) + "</span></p><table>" + dist + "</table>"
      : '<p class="muted">No in-app ratings in this range yet (parents rate via Settings → Rate Bonifatus).</p>';
    var rd = fb.redo;
    var signals = "<table>" +
      "<tr><td>Contact messages</td><td class=\"n\">" + fmt(fb.contact.n) + "</td></tr>" +
      "<tr><td>Store review prompt shown → store opened</td><td class=\"n\">" + fmt(fb.reviewPrompts.shown) + " → " + fmt(fb.reviewPrompts.storeOpened) + "</td></tr>" +
      "<tr><td>Feedback form opened</td><td class=\"n\">" + fmt(fb.reviewPrompts.feedbackOpened) + "</td></tr>" +
      '<tr><td>Scans per saved report card <span class="muted">(re-scans = OCR trouble)</span></td><td class="n">' + (rd.saves ? (rd.scans / rd.saves).toFixed(2) : "—") + ' <span class="muted">' + fmt(rd.scans) + "/" + fmt(rd.saves) + "</span></td></tr>" +
      '<tr><td>Report cards edited after saving</td><td class="n">' + (rd.saves ? pct(rd.edits / rd.saves) : "—") + ' <span class="muted">' + fmt(rd.edits) + "</span></td></tr></table>";
    html.push(section("Feedback &amp; ratings", "", "feedback") + '<div class="grid">' +
      card("In-app rating", appBody, "parents, 1–5 ★") +
      card("Result ratings", table([
        { h: "Rated", f: function (r) { return actionName(r.action); } },
        { h: "Ratings", n: 1, f: function (r) { return fmt(r.n); } },
        { h: "Avg", n: 1, f: function (r) { return r.avg == null ? "—" : r.avg.toFixed(2) + " ★"; } }], fb.results, "No result ratings in this range yet."), "one tap after a scan / calculation") +
      card("Other signals", signals) +
      wide(card("Unsent messages", table([
        { h: "Received", f: function (r) { return ago(r.created_at); } },
        { h: "From", f: function (r) { return r.kind === "contact" ? esc(r.name) + '<br><span class="muted">' + esc(r.reply_to) + "</span>" : "App feedback " + stars(r.rating); } },
        { h: "Message", f: function (r) { return (r.subject ? "<b>" + esc(r.subject) + "</b><br>" : "") + '<span style="white-space:pre-wrap">' + esc(r.body || "(no comment)") + "</span>"; } },
        { h: "Attempts", n: 1, f: function (r) { return fmt(r.attempts); } },
        { h: "Next attempt", f: function (r) { return esc(new Date(r.next_attempt_at).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" })); } },
        { h: "Last error", f: function (r) { return '<span class="bad">' + esc(r.last_error || "") + "</span>"; } }], tm.messages, "Nothing waiting: every stored message was mailed."),
        fmt(tm.sent) + " mailed in the last 30 days · whatever period is selected", "messages")).replace("<div ", '<div id="unsent" ') +
      "</div>");

    // ── Health
    html.push(section("Health &amp; imports"));
    html.push('<div class="grid">' +
      card("Backends", table([
        { h: "Provider", f: function (r) { return esc(r.provider); } },
        { h: "Requests", n: 1, f: function (r) { return fmt(r.n); } },
        { h: "OK", n: 1, f: function (r) { return pct(r.n ? r.ok / r.n : null, 1); } },
        { h: "p50", n: 1, f: function (r) { return ms(r.p50); } },
        { h: "p95", n: 1, f: function (r) { return ms(r.p95); } }], h.providers) +
        '<p class="muted" style="margin-top:8px">Today: FMP market API <b>' + fmt(h.quota.fmpToday) + "</b> / " + fmt(h.quota.fmpLimit) + " requests · OCR scans <b>" + fmt(h.quota.scansToday) + "</b></p>") +
      card("Outcomes", hbars(h.outcomes, function (r) { return '<span class="' + (r.outcome === "ok" ? "ok" : r.outcome === "fail" ? "bad" : "") + '">' + esc(r.outcome) + "</span>"; }, function (r) { return Number(r.n); }) +
        "<details><summary>Bot check (Turnstile) per day</summary>" + table([
          { h: "Day", f: function (r) { return esc(r.day.slice(5)); } },
          { h: "Passed", n: 1, f: function (r) { return fmt(r.ok); } },
          { h: "Blocked", n: 1, f: function (r) { return r.blocked ? '<span class="bad">' + fmt(r.blocked) + "</span>" : "0"; } }], h.botGate) + "</details>") +
      card("Countries", hbars(h.countries, function (r) { return esc(r.country); }, function (r) { return Number(r.users); }), "people") +
      card("Languages", hbars(h.languages, function (r) { return esc(r.lang); }, function (r) { return Number(r.users); }), "people") +
      card("App versions", table([
        { h: "", f: function (r) { return dot(r.platform); } },
        { h: "Version", f: function (r) { return esc(r.app_version); } },
        { h: "Installs", n: 1, f: function (r) { return fmt(r.installs); } }], h.versions, "Needs the app release with usage stats.")) +
      wide(card("Store imports", table([
        { h: "Feed", f: function (r) { return '<span style="white-space:nowrap">' + esc(r.source) + "</span>"; } },
        { h: "", f: function (r) { return r.ok ? '<span class="ok">✓</span>' : '<span class="bad">✗</span>'; } },
        { h: "Last run", f: function (r) { return '<span class="muted">' + ago(r.ran_at) + "</span>"; } },
        { h: "Detail", f: function (r) { return '<span class="muted">' + esc(r.detail) + "</span>"; } }], h.imports, "Not run yet — first run ~2 min after deploy, then nightly 04:30 UTC."), "nightly 04:30 UTC", "imports")) +
      "</div>");

    document.getElementById("root").innerHTML = html.join("");
    renderPeople();
  }

  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function periodLabel(day, bucket) {
    var x = new Date(day + "T00:00:00Z");
    if (bucket === "month") return MON[x.getUTCMonth()] + " " + x.getUTCFullYear();
    var dm = x.getUTCDate() + " " + MON[x.getUTCMonth()] + " " + x.getUTCFullYear();
    return bucket === "week" ? "Week of " + dm : WD[x.getUTCDay()] + " " + dm;
  }

  function $(id) { return document.getElementById(id); }
  function todayUtc() { return new Date().toISOString().slice(0, 10); }
  function addDays(s, n) { var t = new Date(s + "T00:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); }
  function addMonths(s, n) { var t = new Date(s.slice(0, 8) + "01T00:00:00Z"); t.setUTCMonth(t.getUTCMonth() + n); return t.toISOString().slice(0, 10); }
  function stepped() { return ["day", "week", "month"].indexOf(state.range) >= 0; }
  function dayName(s) { return WD[new Date(s + "T00:00:00Z").getUTCDay()] + " " + s; }
  function spanName(a, b) { return a === b ? dayName(a) : a + " → " + b; }

  function setPills() {
    document.getElementById("custom").hidden = state.range !== "custom";
    document.getElementById("cfrom").value = state.from;
    document.getElementById("cto").value = state.to;
    $("step").hidden = !stepped();
    $("at").value = state.at || todayUtc();
    $("at").max = $("cfrom").max = $("cto").max = todayUtc();
    $("next").disabled = !state.at || state.at >= todayUtc();
    ["range", "platform", "traffic"].forEach(function (id) {
      Array.prototype.forEach.call(document.querySelectorAll("#" + id + " button"), function (b) { b.classList.toggle("on", b.dataset.v === state[id]); });
    });
  }

  function load() {
    setPills();
    try { localStorage.setItem("bonifatus-stats", JSON.stringify({ range: state.range, platform: state.platform, traffic: state.traffic, bucket: state.bucket, from: state.from, to: state.to })); } catch (e) {}
    document.getElementById("meta").textContent = "Loading…";
    if (state.range === "custom" && !(state.from && state.to)) { document.getElementById("meta").textContent = "Pick a start and end date."; return; }
    var qs = "range=" + encodeURIComponent(state.range) + "&platform=" + encodeURIComponent(state.platform) + "&traffic=" + encodeURIComponent(state.traffic) +
      (state.bucket ? "&bucket=" + encodeURIComponent(state.bucket) : "") +
      (state.at && stepped() ? "&at=" + encodeURIComponent(state.at) : "") +
      (state.range === "custom" ? "&from=" + encodeURIComponent(state.from) + "&to=" + encodeURIComponent(state.to) : "");
    fetch("/api/admin/usage-stats?" + qs, { credentials: "same-origin" })
      .then(function (r) { if (r.status === 401) { location.href = "/admin/stats/login"; throw new Error("auth"); } if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (d) {
        document.getElementById("meta").textContent = spanName(d.from, d.to) + " (UTC, " + d.days + (d.days === 1 ? " day" : " days") + ") · compared with " + spanName(d.prevFrom, d.prevTo) + " · " + (NAME[d.platform] || "All platforms") + " · " + (d.traffic === "real" ? "real users" : "all traffic") + " · updated " + new Date(d.generatedAt).toLocaleTimeString();
        render(d);
      })
      .catch(function (e) { if (e.message !== "auth") { document.getElementById("meta").textContent = ""; document.getElementById("root").innerHTML = '<div class="err">Could not load stats: ' + esc(e.message) + "</div>"; } });
  }

  ["range", "platform", "traffic"].forEach(function (id) {
    document.getElementById(id).addEventListener("click", function (e) {
      var v = e.target.dataset && e.target.dataset.v; if (!v) return; state[id] = v;
      if (id === "range") { state.bucket = ""; state.at = ""; } // the server picks day / week / month for the new period
      if (id === "range" && v === "custom" && !(state.from && state.to)) { setPills(); document.getElementById("cfrom").focus(); return; }
      load();
    });
  });
  function step(n) {
    var at = state.at || todayUtc();
    at = state.range === "month" ? addMonths(at, n) : addDays(at, n * (state.range === "week" ? 7 : 1));
    state.at = at >= todayUtc() ? "" : at;
    load();
  }
  $("prev").addEventListener("click", function () { step(-1); });
  $("next").addEventListener("click", function () { step(1); });
  $("now").addEventListener("click", function () { state.at = ""; load(); });
  $("at").addEventListener("change", function () { state.at = this.value && this.value < todayUtc() ? this.value : ""; load(); });
  document.getElementById("custom").addEventListener("submit", function (e) {
    e.preventDefault();
    state.from = document.getElementById("cfrom").value; state.to = document.getElementById("cto").value;
    state.range = "custom"; state.bucket = "";
    load();
  });
  // Controls inside the re-rendered report (event delegation).
  document.getElementById("root").addEventListener("click", function (e) {
    var el = e.target;
    if (el.closest && el.closest("#bucket") && el.dataset.v) { state.bucket = el.dataset.v; load(); }
    if (el.dataset && el.dataset.traffic) { state.traffic = el.dataset.traffic; load(); }
    if (el.id === "csv") downloadCsv();
    var pf = el.closest && el.closest("#pplf");
    if (pf && el.dataset.v) { pplFilter = el.dataset.v; Array.prototype.forEach.call(pf.children, function (b) { b.classList.toggle("on", b === el); }); renderPeople(); }
    if (el.dataset && el.dataset.person) openPerson(el.dataset.person);
  });
  document.getElementById("root").addEventListener("input", function (e) {
    if (e.target.id === "pplq") { pplSearch = e.target.value; renderPeople(); }
  });
  document.getElementById("root").addEventListener("keydown", function (e) {
    if (e.target.id === "pplq" && e.key === "Enter" && /^[PCG]-?[0-9A-F]{8}$/i.test(e.target.value.trim())) openPerson(e.target.value.trim().toUpperCase());
  });
  $("person").addEventListener("click", function (e) {
    if (e.target === this || (e.target.closest && e.target.closest("[data-close]"))) this.close();
  });
  // One tooltip for every chart; a tap shows it on touch screens.
  var tip = $("tip");
  function showTip(e) {
    var t = e.target.closest && e.target.closest("[data-tip]");
    if (!t) { tip.style.display = "none"; return; }
    tip.textContent = t.getAttribute("data-tip");
    tip.style.display = "block";
    var x = Math.min(e.clientX + 12, innerWidth - tip.offsetWidth - 8), y = e.clientY - tip.offsetHeight - 10;
    tip.style.transform = "translate(" + Math.max(8, x) + "px," + (y < 8 ? e.clientY + 14 : y) + "px)";
  }
  document.addEventListener("pointermove", showTip);
  document.addEventListener("pointerdown", showTip);
  document.getElementById("root").addEventListener("submit", function (e) {
    if (e.target.id !== "classify") return;
    e.preventDefault();
    var f = e.target, msg = document.getElementById("classifyMsg");
    msg.textContent = "Saving…";
    fetch("/api/admin/usage-stats", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "classify", email: f.email.value, "class": f["class"].value }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || "HTTP " + r.status); }); })
      .then(load)
      .catch(function (err) { msg.textContent = err.message; });
  });
  document.getElementById("import").addEventListener("click", function () {
    var b = this; b.disabled = true; b.textContent = "Import started…";
    fetch("/api/admin/usage-stats", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "import" }) })
      .then(function () { setTimeout(function () { b.disabled = false; b.textContent = "↻ Store import"; load(); }, 20000); });
  });
  load();
  // Auto-refresh, but never while someone is typing into a field on the page.
  setInterval(function () {
    var a = document.activeElement;
    if (!document.hidden && !$("person").open && !(a && /^(INPUT|SELECT)$/.test(a.tagName))) load();
  }, 60 * 1000);
})();
`
