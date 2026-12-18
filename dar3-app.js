/* درع — منطق التطبيق. كل الحساب محلي، مفيش أي طلب شبكة. */
(function () {
  'use strict';
  var KEY = 'dar3.state.v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]; }); }
  function num(n) { return Number(n || 0).toLocaleString('ar-EG'); }
  function egp(n) { return num(Math.round(n)) + ' ج.م'; }
  function today() { return new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }); }
  function nowISO() { return new Date().toISOString(); }
  function stamp() { return new Date().toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }); }

  var S = {
    step: 0,
    ans: { utype: '', org: '', sector: '', devices: '', users: '', systems: [], concerns: [], budget: '', duration: '', exp: '' },
    done: {}, theme: 'dark', generatedAt: null, snapshot: null, savedAt: null
  };

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return false;
      var o = JSON.parse(raw);
      if (o && o.ans) {
        S = Object.assign(S, o);
        S.ans = Object.assign({ utype: '', org: '', sector: '', devices: '', users: '', systems: [], concerns: [], budget: '', duration: '', exp: '' }, o.ans);
        return true;
      }
    } catch (e) { }
    return false;
  }
  function save(silent) {
    S.savedAt = nowISO();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
    var el = $('#saveState');
    if (el) el.innerHTML = '<i class="dot"></i> محفوظ ' + stamp();
    if (!silent) toast('تم الحفظ في المتصفح');
  }
  var tT;
  function toast(m) {
    var t = $('#toast'); if (!t) return;
    t.textContent = m; t.hidden = false;
    clearTimeout(tT); tT = setTimeout(function () { t.hidden = true; }, 2800);
  }

  function pick(arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; return null; }
  function ctx() {
    var a = S.ans;
    var ut = pick(D.userTypes, a.utype) || { name: 'منشأتك', id: '' };
    var dev = (pick(D.sizeDevices, a.devices) || { n: 1 }).n;
    var usr = (pick(D.sizeUsers, a.users) || { n: 1 }).n;
    var bud = pick(D.budgets, a.budget) || { cap: 0, name: 'غير محدد' };
    var dur = pick(D.durations, a.duration) || { days: 90, name: '٣ شهور' };
    var exp = pick(D.experience, a.exp) || { id: 'e0', name: 'مبتدئ' };
    var sysNames = a.systems.map(function (id) { var s = pick(D.systems, id); return s ? s.name : null; }).filter(Boolean);
    var owner = a.utype === 'ind' ? 'أنت' : 'مسؤول النظام';
    return {
      utype: a.utype, utypeName: ut.name,
      orgLabel: (a.org || '').trim() || (a.utype === 'ind' ? 'شغلك الشخصي' : ut.name),
      sector: a.sector || 'غير محدد',
      devices: dev, users: usr,
      deviceCount: num(dev) + ' جهاز', userCount: num(usr) + ' مستخدم',
      systems: a.systems.slice(), systemsNames: sysNames.length ? sysNames.join('، ') : 'الأنظمة الأساسية',
      budget: bud, duration: dur, exp: exp, owner: owner,
      escalate: a.utype === 'ind' ? 'المستشار أو المحاسب' : 'الإدارة العليا',
      spokesperson: a.utype === 'ind' ? 'أنت' : 'مسؤول معتمد من الإدارة',
      reportChannel: a.utype === 'ind' ? 'محادثة مباشرة معك على واتساب أو تليفون' : 'قناة الإبلاغ الداخلية (جروب فريق أو بريد مخصص)',
      pmName: bud.cap >= 15000 ? 'Bitwarden Teams أو 1Password' : 'Bitwarden المجاني',
      authenticator: 'Google Authenticator أو Microsoft Authenticator',
      twofaTargets: (sysNames.length ? sysNames.slice(0, 5).join('، ') : 'البريد والكلاود'),
      rto: '٨ ساعات للأنظمة الحرجة و٢٤ ساعة للباقي',
      backupOwner: owner, big: dev >= 51
    };
  }

  /* ===== المخاطر ===== */
  function riskList() {
    var a = S.ans, c = ctx();
    var list = D.risks.filter(function (r) {
      return r.sys.indexOf('all') >= 0 || r.sys.some(function (s) { return a.systems.indexOf(s) >= 0; });
    });
    var out = list.map(function (r) {
      var l = r.l, i = r.i, why = [];
      if (a.concerns.length && r.con.indexOf(a.concerns[0]) >= 0) { l = Math.min(5, l + 1); why.push('قلقك الأساسي'); }
      if (a.exp === 'e0' && ['r_aware', 'r_phish', 'r_backup', 'r_pass'].indexOf(r.id) >= 0) { l = Math.min(5, l + 1); why.push('خبرة مبتدئة'); }
      if (a.exp === 'e2' && r.id === 'r_aware') { l = Math.max(1, l - 1); }
      if (c.devices >= 110 && ['r_assets', 'r_offboard', 'r_device'].indexOf(r.id) >= 0) { l = Math.min(5, l + 1); why.push('عدد أجهزة كبير'); }
      if (c.users >= 100 && ['r_bec', 'r_phish'].indexOf(r.id) >= 0) { l = Math.min(5, l + 1); why.push('عدد مستخدمين كبير'); }
      if ((a.utype === 'edu' || a.utype === 'gov') && ['r_ai_leak', 'r_incident', 'r_share'].indexOf(r.id) >= 0) { i = Math.min(5, i + 1); why.push('بيانات حساسة'); }
      var score = l * i;
      return { id: r.id, title: r.title, why: r.why, l: l, i: i, score: score, band: band(score), flags: why, tasks: D.tasks.filter(function (t) { return t.risks.indexOf(r.id) >= 0; }).map(function (t) { return t.id; }) };
    });
    out.sort(function (x, y) { return y.score - x.score || x.title.localeCompare(y.title); });
    return out;
  }
  function band(s) { return s >= 18 ? 'c' : s >= 12 ? 'h' : s >= 6 ? 'm' : 'l'; }
  function bandName(b) { return { c: 'حرج', h: 'مرتفع', m: 'متوسط', l: 'منخفض' }[b]; }

  /* ===== الخطة ===== */
  function planList(risks) {
    var c = ctx();
    var byId = {}; risks.forEach(function (r) { byId[r.id] = r; });
    var mult = c.devices > 200 ? 1.8 : c.devices > 50 ? 1.4 : 1;
    var out = D.tasks.map(function (t) {
      var linked = t.risks.map(function (id) { return byId[id]; }).filter(Boolean);
      if (!linked.length) return null;
      var top = linked.reduce(function (m, r) { return Math.max(m, r.score); }, 0);
      var cost = Math.round(((t.cost + t.perDevice * c.devices) * mult) / 50) * 50;
      return { id: t.id, phase: t.phase, title: t.title, why: t.why, owner: t.owner, effort: t.effort, cost: cost, outcome: t.outcome, tools: t.tools, policy: t.policy || null, score: top, risks: linked.map(function (r) { return r.title; }) };
    }).filter(Boolean);
    out.sort(function (x, y) { return x.phase - y.phase || y.score - x.score || x.effort - y.effort; });
    return out;
  }
  function planStats(plan) {
    var total = plan.reduce(function (s, t) { return s + t.cost; }, 0);
    var hours = plan.reduce(function (s, t) { return s + t.effort; }, 0);
    var done = plan.filter(function (t) { return S.done[t.id]; }).length;
    var byPhase = { 30: 0, 60: 0, 90: 0 };
    plan.forEach(function (t) { byPhase[t.phase] += t.cost; });
    return { total: total, hours: hours, done: done, count: plan.length, byPhase: byPhase, pct: plan.length ? Math.round(done / plan.length * 100) : 0 };
  }
  function budgetFit(total) {
    var cap = ctx().budget.cap;
    if (!cap) return { txt: 'الميزانية مش محددة، فالخطة بتتعرض كاملة بالتكاليف التقديرية.', cls: 'w' };
    if (total <= cap) return { txt: 'الخطة كلها جوّه ميزانيتك التقديرية (' + egp(cap) + ') بهامش ' + egp(cap - total) + '.', cls: 'b' };
    var p = planList(riskList()), acc = 0, fit = 0;
    for (var i = 0; i < p.length; i++) { if (acc + p[i].cost > cap) break; acc += p[i].cost; fit++; }
    return { txt: 'إجمالي الخطة ' + egp(total) + ' أكبر من ميزانيتك التقديرية (' + egp(cap) + '). أول ' + num(fit) + ' مهمة بتغطي ' + egp(acc) + ' — ابدأ بيهم.', cls: 'w' };
  }
  function regenerate(silent) {
    var risks = riskList(), plan = planList(risks), st = planStats(plan);
    var snap = { at: nowISO(), risks: risks.map(function (r) { return r.id; }), tasks: plan.map(function (t) { return t.id; }), cost: st.total };
    var msg = 'الخطة اتولّدت: ' + num(risks.length) + ' خطر و' + num(plan.length) + ' مهمة.';
    if (S.snapshot) {
      var add = snap.tasks.filter(function (t) { return S.snapshot.tasks.indexOf(t) < 0; }).length;
      var rem = S.snapshot.tasks.filter(function (t) { return snap.tasks.indexOf(t) < 0; }).length;
      var diff = snap.cost - S.snapshot.cost;
      msg = 'الخطة اتحدّثت: ' + (add ? '+' + num(add) + ' مهام ' : '') + (rem ? '−' + num(rem) + ' مهام ' : '') + (diff ? 'وتغيير ' + (diff > 0 ? '+' : '−') + egp(Math.abs(diff)) : 'بدون تغيير في التكلفة');
    }
    S.snapshot = snap; S.generatedAt = snap.at;
    save(true);
    if (!silent) toast(msg);
    return { risks: risks, plan: plan, stats: st };
  }
  function ready() {
    var a = S.ans;
    return !!(a.utype && a.devices && a.users && a.systems.length && a.budget && a.duration && a.exp);
  }

  /* ===== الواجهة العامة ===== */
  function brandSVG(size) {
    var s = size || 26;
    return '<svg viewBox="0 0 32 32" aria-hidden="true" width="' + s + '" height="' + s + '"><path d="M16 2 4 7v9c0 7 5 12 12 14 7-2 12-7 12-14V7L16 2z" fill="#17c8a4"/><path d="M11 16l4 4 7-8" stroke="#04211b" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  var ICON = {
    today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>',
    risks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 16H3z"/><path d="M12 9v4M12 16.5v.01"/></svg>',
    plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
    policies: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 1 5 5L9 22H2v-7z"/><path d="M15 7l2 2"/></svg>',
    kpis: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'
  };
  var TABS = [
    { id: 'today', name: 'خطة اليوم', svg: ICON.today },
    { id: 'risks', name: 'المخاطر', svg: ICON.risks },
    { id: 'plan', name: 'الخطة', svg: ICON.plan },
    { id: 'policies', name: 'السياسات', svg: ICON.policies },
    { id: 'tools', name: 'الأدوات', svg: ICON.tools },
    { id: 'kpis', name: 'المؤشرات', svg: ICON.kpis }
  ];
  function renderTop() {
    var has = !!S.generatedAt;
    $('#top').innerHTML = '<div class="top-in">' +
      '<div class="brand">' + brandSVG() + '<span>درع<small>خطة أمن سيبراني وذكاء اصطناعي</small></span></div>' +
      '<div class="top-act">' +
      (has ? '<span class="autosave small" id="saveState"><i class="dot"></i> محفوظ ' + (S.savedAt ? stamp() : '') + '</span>' : '') +
      (has ? '<button class="btn sm sm-hide" data-act="regen">حدّث الخطة</button>' : '') +
      (has ? '<button class="btn sm ghost sm-hide" data-act="export-json">JSON</button>' : '') +
      (has ? '<button class="btn sm ghost sm-hide" data-act="import-json">استيراد</button>' : '') +
      (has ? '<button class="btn sm pri" data-act="pdf">تصدير PDF</button>' : '') +
      '<button class="iconbtn" data-act="theme" title="الوضع الليلي أو النهاري" aria-label="تبديل الوضع">' + (S.theme === 'dark' ? '☀️' : '🌙') + '</button>' +
      '</div></div>';
  }
  function renderTabbar(active) {
    var tb = $('#tabbar');
    if (!S.generatedAt) { tb.innerHTML = ''; tb.hidden = true; return; }
    tb.hidden = false;
    tb.innerHTML = TABS.map(function (t) {
      return '<a href="#/plan/' + t.id + '" class="' + (active === t.id ? 'on' : '') + '">' + t.svg + t.name + '</a>';
    }).join('');
  }

  /* ===== الويزارد ===== */
  var STEP_NAMES = ['مين إنت', 'القطاع والحجم', 'الأنظمة', 'اللي بيقلقك', 'الميزانية والوقت', 'خبرتك'];
  function optRow(q, v, label, hint, selected, multi) {
    return '<label class="opt' + (selected ? ' sel' : '') + '" data-q="' + q + '" data-v="' + v + '" data-multi="' + (multi ? 1 : 0) + '">' +
      '<span class="tick">✓</span><span class="lbl"><b>' + esc(label) + '</b>' + (hint ? '<i>' + esc(hint) + '</i>' : '') + '</span></label>';
  }
  function renderWizard() {
    var a = S.ans, st = S.step;
    var pct = Math.round((st + 1) / 6 * 100);
    var body = '';
    if (st === 0) {
      body = '<div class="q"><label>مين اللي بيستخدم الخطة؟</label><p class="hint">ده بيحدد شكل المسؤوليات ومستوى الالتزامات.</p><div class="opts">' +
        D.userTypes.map(function (u) { return optRow('utype', u.id, u.icon + ' ' + u.name, u.hint, a.utype === u.id); }).join('') + '</div></div>';
    } else if (st === 1) {
      body = '<div class="q"><label>اسم الجهة أو الشغل (اختياري)</label><p class="hint">بيظهر في عنوان الخطة والسياسات.</p>' +
        '<div class="field"><input id="orgName" type="text" placeholder="مثال: أكاديمية النيل للتدريب" value="' + esc(a.org) + '" maxlength="60"></div></div>' +
        '<div class="q"><label>القطاع</label><div class="opts">' + D.sectors.map(function (s) { return optRow('sector', s, s, '', a.sector === s); }).join('') + '</div></div>' +
        '<div class="q"><label>عدد الأجهزة اللي عليها بيانات العمل</label><p class="hint">لابتوبات، موبايلات، سيرفرات، أجهزة قاعة.</p><div class="opts">' + D.sizeDevices.map(function (d) { return optRow('devices', d.id, d.name, '', a.devices === d.id); }).join('') + '</div></div>' +
        '<div class="q"><label>عدد المستخدمين</label><div class="opts">' + D.sizeUsers.map(function (u) { return optRow('users', u.id, u.name, '', a.users === u.id); }).join('') + '</div></div>';
    } else if (st === 2) {
      body = '<div class="q"><label>الأنظمة اللي بتستخدمها فعليًا</label><p class="hint">اختار كل اللي بينطبق. المخاطر والخطة بتتبني على اللي تختاره بس.</p><div class="opts">' +
        D.systems.map(function (s) { return optRow('systems', s.id, s.icon + ' ' + s.name, s.hint, a.systems.indexOf(s.id) >= 0, true); }).join('') + '</div>' +
        '<p class="small faint" style="margin-top:10px">مختارتش حاجة؟ مفيش مشكلة، بس الخطة هتكون عامة أكتر.</p></div>';
    } else if (st === 3) {
      body = '<div class="q"><label>إيه أكتر حاجة بتقلقك؟</label><p class="hint">اختار اللي يهمك فعلًا — الأولويات بتترتب على أساسه.</p><div class="opts">' +
        D.concerns.map(function (c) { return optRow('concerns', c.id, c.icon + ' ' + c.name, c.hint, a.concerns.indexOf(c.id) >= 0, true); }).join('') + '</div></div>';
    } else if (st === 4) {
      body = '<div class="q"><label>الميزانية التقريبية للـ ٩٠ يوم الجايين</label><p class="hint">تقديري، ومش التزام. الأرقام في الخطة تقديرات للسوق المصري.</p><div class="opts">' +
        D.budgets.map(function (b) { return optRow('budget', b.id, b.name, '', a.budget === b.id); }).join('') + '</div></div>' +
        '<div class="q"><label>المدة المتاحة للتنفيذ</label><div class="opts">' + D.durations.map(function (d) { return optRow('duration', d.id, d.name, '', a.duration === d.id); }).join('') + '</div></div>';
    } else {
      var missing = [];
      if (!a.utype) missing.push('نوع المستخدم');
      if (!a.systems.length) missing.push('الأنظمة');
      if (!a.budget) missing.push('الميزانية');
      body = '<div class="q"><label>مستوى خبرتك الحالية في الأمن السيبراني</label><p class="hint">بيحدد صياغة المهام: خطوات إيدك، ولا إشراف على مزوّد.</p><div class="opts">' +
        D.experience.map(function (e) { return optRow('exp', e.id, e.name, e.hint, a.exp === e.id); }).join('') + '</div></div>' +
        '<div class="card tight"><h3 style="margin-bottom:8px">ملخص إجاباتك</h3><div class="row small muted" style="gap:8px">' +
        '<span class="chip b">' + esc((pick(D.userTypes, a.utype) || { name: '—' }).name) + '</span>' +
        '<span class="chip">' + esc((pick(D.sizeDevices, a.devices) || { name: '— أجهزة' }).name) + '</span>' +
        '<span class="chip">' + esc((pick(D.sizeUsers, a.users) || { name: '— مستخدم' }).name) + '</span>' +
        '<span class="chip">' + num(a.systems.length) + ' نظام</span>' +
        '<span class="chip">' + num(a.concerns.length) + ' قلق</span>' +
        '<span class="chip">' + esc((pick(D.budgets, a.budget) || { name: 'ميزانية غير محددة' }).name) + '</span>' +
        '<span class="chip">' + esc((pick(D.durations, a.duration) || { name: '—' }).name) + '</span>' +
        '</div>' + (missing.length ? '<p class="small" style="color:var(--warn);margin:8px 0 0">ناقص: ' + esc(missing.join('، ')) + '</p>' : '') + '</div>';
    }
    $('#main').innerHTML = '<div class="wiz">' +
      '<div class="hero"><h1>خطة أمن سيبراني وذكاء اصطناعي على مقاسك</h1><p>٦ خطوات قصيرة، وبعدها تطلع لك خطة كاملة: مخاطر مرتبة، مهام ٣٠/٦٠/٩٠ يوم بتكاليف، سياسات جاهزة، وأدوات بلينكاتها. كل حاجة بتتحسب في متصفحك.</p>' +
      '<div class="pills"><span class="pill"><b>بدون سيرفر</b> · بياناتك عندك</span><span class="pill"><b>بدون تتبّع</b></span><span class="pill"><b>تصدير</b> PDF و JSON</span></div></div>' +
      '<div class="card" style="margin-top:16px">' +
      '<div class="between small"><span class="muted">خطوة ' + num(st + 1) + ' من ٦ · ' + STEP_NAMES[st] + '</span><span class="autosave" id="saveState"><i class="dot"></i> ' + (S.savedAt ? 'محفوظ ' + stamp() : 'حفظ تلقائي') + '</span></div>' +
      '<div class="prog"><i style="width:' + pct + '%"></i></div>' +
      '<div class="steps">' + STEP_NAMES.map(function (n, i) { return '<span class="' + (i === st ? 'on' : i < st ? 'done' : '') + '">' + n + '</span>'; }).join('') + '</div>' +
      body +
      '<div class="wiz-nav">' +
      '<button class="btn" data-act="prev"' + (st === 0 ? ' disabled' : '') + '>السابق</button>' +
      (st < 5 ? '<button class="btn pri" data-act="next">التالي</button>' : '<button class="btn pri" data-act="generate"' + (ready() ? '' : ' disabled') + '>اعمل الخطة</button>') +
      '</div></div>' +
      '<p class="legal">درع بيحسب كل حاجة محليًا في متصفحك. مفيش أي بيانات بتطلع على أي سيرفر، ومفيش تحليلات ولا تتبّع. التكاليف تقديرية للسوق المصري ومحتاجة عرض سعر فعلي.</p>' +
      '</div>';
  }

  /* ===== شاشة الخطة ===== */
  function planHeader(risks, plan, st, tab) {
    var c = ctx();
    var crit = risks.filter(function (r) { return r.band === 'c'; }).length;
    var hi = risks.filter(function (r) { return r.band === 'h'; }).length;
    return '<div class="between" style="margin-bottom:14px">' +
      '<div><h1>' + esc(c.orgLabel) + ' — خطة الأمان</h1>' +
      '<p class="small muted" style="margin:4px 0 0">' + esc(c.utypeName) + ' · ' + esc(c.sector) + ' · ' + c.deviceCount + ' · ' + c.userCount + ' · مدة ' + esc(c.duration.name) + ' · اتعملت ' + (S.generatedAt ? new Date(S.generatedAt).toLocaleDateString('ar-EG', { dateStyle: 'medium' }) : today()) + '</p></div>' +
      '<div class="row no-print"><button class="btn sm" data-act="regen">حدّث الخطة</button><button class="btn sm ghost" data-act="wizard">تعديل الإجابات</button></div>' +
      '</div>' +
      '<div class="grid g4" style="margin-bottom:16px">' +
      '<div class="stat"><div class="v">' + num(risks.length) + '</div><div class="k">خطر مرتبط بأنظمتك (' + num(crit) + ' حرج، ' + num(hi) + ' مرتفع)</div></div>' +
      '<div class="stat"><div class="v">' + num(plan.length) + '</div><div class="k">مهمة على ٩٠ يوم</div></div>' +
      '<div class="stat"><div class="v">' + egp(st.total) + '</div><div class="k">تكلفة تقديرية إجمالية</div></div>' +
      '<div class="stat"><div class="v" dir="ltr">' + num(st.pct) + '%</div><div class="k">منجز (' + num(st.done) + ' من ' + num(st.count) + ')</div></div>' +
      '</div>' +
      '<div class="bar" style="margin-bottom:16px"><i style="width:' + st.pct + '%"></i></div>' +
      '<div class="tabs no-print">' + TABS.map(function (t) { return '<a class="tab ' + (tab === t.id ? 'on' : '') + '" href="#/plan/' + t.id + '">' + t.svg + ' ' + t.name + '</a>'; }).join('') + '</div>';
  }
  function riskCard(r) {
    var col = r.band === 'c' ? 'bad' : r.band === 'h' ? 'warn' : r.band === 'm' ? 'accent' : 'ok';
    return '<div class="risk"><div class="rk-score ' + r.band + '" title="احتمال × تأثير">' + num(r.score) + '</div>' +
      '<div><h3>' + esc(r.title) + '</h3><p class="why">' + esc(r.why) + '</p>' +
      '<div class="meta"><span class="chip">احتمال ' + num(r.l) + '/٥</span><span class="chip">تأثير ' + num(r.i) + '/٥</span>' +
      r.flags.map(function (f) { return '<span class="chip b">' + esc(f) + '</span>'; }).join('') +
      '<span class="chip">' + num(r.tasks.length) + ' مهمة مرتبطة</span></div></div>' +
      '<div class="lv"><b style="color:var(--' + col + ')">' + bandName(r.band) + '</b><br><span class="xs">' + num(r.score) + '/٢٥</span></div></div>';
  }
  function toolById(id) { for (var i = 0; i < D.tools.length; i++) if (D.tools[i].id === id) return D.tools[i]; return null; }
  function taskCard(t, label) {
    var done = !!S.done[t.id];
    var tools = t.tools.map(toolById).filter(Boolean);
    return '<div class="task' + (done ? ' done' : '') + '" data-id="' + t.id + '">' +
      '<div class="task-h"><button class="cb" data-act="toggle" data-id="' + t.id + '" aria-label="تعليم كمكتمل" aria-pressed="' + done + '">✓</button><div style="flex:1">' +
      '<div class="t-title">' + (label ? '<span class="tnum">' + label + '</span> ' : '') + esc(t.title) + '</div><p class="t-why">' + esc(t.why) + '</p>' +
      '<div class="t-meta"><span class="chip b">مسؤول: ' + esc(t.owner) + '</span><span class="chip">جهد ~' + num(t.effort) + ' ساعة</span><span class="chip w">' + egp(t.cost) + ' (تقديري)</span>' +
      '<span class="chip">النتيجة: ' + esc(t.outcome) + '</span>' + (t.risks.length ? '<span class="chip">بيعالج: ' + esc(t.risks.slice(0, 2).join(' · ')) + '</span>' : '') + '</div>' +
      (tools.length ? '<div class="t-meta">' + tools.slice(0, 3).map(function (x) { return '<a class="chip" href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + esc(x.name) + ' ↗</a>'; }).join('') + '</div>' : '') +
      '</div></div></div>';
  }
  function viewRisks(risks) {
    var groups = { c: [], h: [], m: [], l: [] };
    risks.forEach(function (r) { groups[r.band].push(r); });
    var head = '<div class="card tight" style="margin-bottom:14px"><p style="margin:0" class="small muted">الترتيب بالأولوية: الدرجة = الاحتمال × التأثير (من ٢٥). المخاطر دي مبنية على الأنظمة اللي اختارتها بس: ' + esc(ctx().systemsNames) + '.</p></div>';
    var body = '';
    [['c', 'حرج — ابدأ بيه فورًا'], ['h', 'مرتفع — أول ٣٠ يوم'], ['m', 'متوسط — خلال ٦٠ يوم'], ['l', 'منخفض — راقبه']].forEach(function (g) {
      if (!groups[g[0]].length) return;
      body += '<div class="sec"><div class="sec-h"><h2>' + g[1] + '</h2><span class="muted">' + num(groups[g[0]].length) + ' خطر</span></div>' + groups[g[0]].map(riskCard).join('') + '</div>';
    });
    return head + (body || '<div class="empty">مفيش مخاطر مطابقة.</div>');
  }
  function viewPlan(plan, st) {
    var fit = budgetFit(st.total);
    var head = '<div class="card tight" style="margin-bottom:14px"><div class="between"><p style="margin:0" class="small">' + esc(fit.txt) + '</p>' +
      '<span class="chip ' + fit.cls + '">' + egp(st.total) + ' إجمالي تقديري · ' + num(st.hours) + ' ساعة عمل</span></div>' +
      '<p class="xs faint" style="margin:8px 0 0">' + esc(D.meta.disclaimer) + '</p></div>';
    var phases = [[30, 'أول ٣٠ يوم — الأساسيات اللي متستناش'], [60, 'يوم ٣١–٦٠ — تثبيت الحماية'], [90, 'يوم ٦١–٩٠ — القياس والتحسين']];
    var body = phases.map(function (p) {
      var list = plan.filter(function (t) { return t.phase === p[0]; });
      if (!list.length) return '';
      var cost = list.reduce(function (s, t) { return s + t.cost; }, 0);
      var hrs = list.reduce(function (s, t) { return s + t.effort; }, 0);
      var note = (p[0] > 30 && S.ans.duration === 'm1') ? ' <span class="chip w">بعد المدة اللي حددتها</span>' : '';
      var pn = p[0] / 30;
      return '<div class="phase"><div class="phase-h"><span class="badge">' + p[1] + '</span>' + note + '<span class="phase-sum">' + num(list.length) + ' مهمة · ' + egp(cost) + ' · ~' + num(hrs) + ' ساعة</span></div>' +
        list.map(function (t, i) { return taskCard(t, num(pn) + '.' + num(i + 1)); }).join('') + '</div>';
    }).join('');
    return head + (body || '<div class="empty">مفيش مهام — راجع إجاباتك.</div>');
  }
  function viewPolicies() {
    return '<div class="card tight" style="margin-bottom:14px"><p style="margin:0" class="small muted">كل سياسة اتولّدت من إجاباتك، وبتتطبع في صفحة مستقلة بتوقيع ومراجعة. عدّل الاسم والتواريخ قبل التوزيع.</p></div>' +
      '<div class="pol-list">' + D.policies.map(function (p) {
        return '<div class="pol-card"><div class="row" style="gap:8px"><span style="font-size:20px">' + p.icon + '</span><h3>' + esc(p.name) + '</h3></div>' +
          '<p>' + esc(p.desc) + '</p><div class="row" style="margin-top:auto"><a class="btn sm" href="#/policy/' + p.id + '">اقرا واطبع</a></div></div>';
      }).join('') + '</div>';
  }
  function viewTools(plan) {
    var used = {};
    plan.forEach(function (t) { t.tools.forEach(function (id) { used[id] = 1; }); });
    var rows = plan.filter(function (t) { return t.tools.length; }).map(function (t) {
      var tools = t.tools.map(toolById).filter(Boolean);
      if (!tools.length) return '';
      return '<div class="sec"><div class="sec-h"><h3>' + esc(t.title) + '</h3><span class="xs faint">' + num(tools.length) + ' أداة</span></div>' +
        tools.map(function (x) {
          return '<div class="tool"><div style="flex:1"><div class="row" style="gap:8px"><span class="nm">' + esc(x.name) + '</span>' +
            '<span class="free ' + (x.free === 0 ? 'n' : 'y') + '">' + (x.free === 1 ? 'مجاني' : x.free === 2 ? 'مجاني جزئيًا' : 'مدفوع') + '</span></div>' +
            '<p class="ds">' + esc(x.note) + '</p><a class="lk" href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer">' + esc(x.url.replace(/^https?:\/\//, '')) + ' ↗</a></div></div>';
        }).join('') + '</div>';
    }).join('');
    return '<div class="card tight" style="margin-bottom:14px"><p style="margin:0" class="small muted">' + num(Object.keys(used).length) + ' أداة مرتبطة بمهام خطتك. كل اللينكات دي اتفحصت وبتفتح. المجاني بيغطي أغلب الأساسيات، والمدفوع بيوفر وقت ومتابعة مركزية.</p></div>' +
      (rows || '<div class="empty">مفيش أدوات مطابقة.</div>');
  }
  function viewKpis(risks, plan, st) {
    return '<div class="card tight" style="margin-bottom:14px"><div class="between"><p style="margin:0" class="small muted">قيس دي مرة كل شهر، في نفس اليوم. السجل نفسه أهم من الرقم.</p><span class="chip b">اجتماع شهري ٣٠ دقيقة</span></div></div>' +
      '<div class="grid g2">' + D.kpis.map(function (k) {
        return '<div class="kpi"><div class="nm">' + esc(k.name) + '</div><div class="tg">الهدف: ' + esc(k.target) + '</div><div class="hw">' + esc(k.how) + '</div></div>';
      }).join('') + '</div>' +
      '<div class="card tight" style="margin-top:14px"><h3 style="margin-bottom:6px">حالتك الحالية</h3><div class="row small muted">' +
      '<span class="chip">' + num(st.done) + ' مهمة منجزة من ' + num(st.count) + '</span><span class="chip"><span dir="ltr">' + num(st.pct) + '%</span> تقدم</span><span class="chip">' + num(risks.filter(function (r) { return r.band === 'c'; }).length) + ' خطر حرج لسه مفتوح</span></div></div>';
  }
  function viewToday(risks, plan, st) {
    var open = plan.filter(function (t) { return !S.done[t.id]; });
    open.sort(function (a, b) { return a.phase - b.phase || b.score - a.score || a.effort - b.effort; });
    var top = open.slice(0, 3);
    var crit = risks.filter(function (r) { return r.band === 'c'; })[0];
    return '<div class="today-hero"><div class="between"><div><h1>خطة اليوم</h1><p class="small muted" style="margin:6px 0 0">' + today() + ' · أهم ٣ حاجات تعملها النهاردة من خطة ' + esc(ctx().orgLabel) + '</p></div>' +
      '<div class="row"><span class="chip b"><span dir="ltr">' + num(st.pct) + '%</span> من الخطة خلص</span><button class="btn sm no-print" data-act="pdf">اطبع الخطة</button></div></div></div>' +
      (top.length ? '<div style="margin-top:14px">' + top.map(function (t, i) {
        var tools = t.tools.map(toolById).filter(Boolean);
        return '<div class="today-item"><div class="n">' + num(i + 1) + '</div><div style="flex:1">' +
          '<div class="t-title">' + esc(t.title) + '</div><p class="t-why">' + esc(t.why) + '</p>' +
          '<div class="t-meta"><span class="chip b">' + esc(t.owner) + '</span><span class="chip">~' + num(t.effort) + ' ساعة</span><span class="chip w">' + egp(t.cost) + '</span>' +
          (tools.length ? '<a class="chip" href="' + esc(tools[0].url) + '" target="_blank" rel="noopener noreferrer">' + esc(tools[0].name) + ' ↗</a>' : '') + '</div>' +
          '<p class="small" style="margin:8px 0 0;color:var(--brand)">النتيجة المتوقعة: ' + esc(t.outcome) + '</p>' +
          '<div class="row" style="margin-top:8px"><button class="btn sm" data-act="toggle" data-id="' + t.id + '">خلصتها</button>' +
          '<button class="btn sm ghost" data-act="details" data-id="' + t.id + '">التفاصيل</button></div></div></div>';
      }).join('') + '</div>' : '<div class="empty" style="margin-top:14px">كل مهام الخطة خلصت. وقت المراجعة الشهرية للمؤشرات.</div>') +
      '<div class="grid g2" style="margin-top:16px"><div class="card tight"><h3 style="margin-bottom:6px">أعلى خطر عندك دلوقتي</h3>' +
      (crit ? '<p class="small muted" style="margin:0">' + esc(crit.title) + ' — درجة ' + num(crit.score) + ' من ٢٥. ' + esc(crit.why) + '</p>' : '<p class="small muted" style="margin:0">مفيش خطر حرج مسجّل. راجع المؤشرات الشهرية.</p>') + '</div>' +
      '<div class="card tight"><h3 style="margin-bottom:6px">آخر تحديث</h3><p class="small muted" style="margin:0">' + (S.generatedAt ? new Date(S.generatedAt).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : '—') + ' · النسخة محفوظة في متصفحك' + (S.snapshot ? ' · ' + num(S.snapshot.tasks.length) + ' مهمة في اللقطة' : '') + '</p></div></div>';
  }
  function renderPlan(tab) {
    if (!S.generatedAt || !ready()) { location.hash = '#/wizard'; return; }
    var risks = riskList(), plan = planList(risks), st = planStats(plan);
    var view = tab === 'risks' ? viewRisks(risks) : tab === 'plan' ? viewPlan(plan, st) : tab === 'policies' ? viewPolicies() : tab === 'tools' ? viewTools(plan) : tab === 'kpis' ? viewKpis(risks, plan, st) : viewToday(risks, plan, st);
    $('#main').innerHTML = planHeader(risks, plan, st, tab) + view + '<p class="legal">' + esc(D.meta.disclaimer) + ' التقييم ده إرشادي وبيغطي الأساسيات، مش بديل عن مراجعة أمنية متخصصة للحالات الحرجة.</p>';
    renderTabbar(tab);
    renderTop();
  }

  /* ===== صفحة سياسة ===== */
  function policyDocHTML(id) {
    var p = null; D.policies.forEach(function (x) { if (x.id === id) p = x; });
    if (!p) return '';
    var c = ctx(), d = p.build(c);
    var review = new Date(Date.now() + 365 * 864e5).toLocaleDateString('ar-EG', { dateStyle: 'long' });
    return '<div class="doc">' +
      '<div class="row" style="justify-content:space-between"><div class="brand" style="font-size:16px">' + brandSVG(22) + ' درع</div><span class="xs faint">وثيقة سياسة · نسخة ١.٠</span></div>' +
      '<h1 style="margin-top:14px">' + esc(p.name) + '</h1>' +
      '<div class="doc-meta"><span>الجهة: ' + esc(c.orgLabel) + '</span><span>تاريخ الإصدار: ' + today() + '</span><span>المراجعة القادمة: ' + review + '</span><span>المسؤول: ' + esc(c.owner) + '</span></div>' +
      '<h2>الغرض</h2><p>' + esc(d.purpose) + '</p>' +
      '<h2>نطاق التطبيق</h2><p>' + esc(d.scope) + '</p>' +
      '<h2>القواعد</h2><ol>' + d.rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol>' +
      '<h2>المسؤوليات والمتابعة</h2><div class="box">' + esc(d.notes) + '</div>' +
      '<div class="sig"><div><b>اعتماد الإدارة</b>الاسم: ..............................<br>التاريخ: ................</div>' +
      '<div><b>مسؤول تنفيذ السياسة</b>الاسم: ' + esc(c.owner) + '<br>التاريخ: ................</div></div>' +
      '<p class="xs faint" style="margin-top:18px">السياسة دي اتولّدت من إجاباتك في تطبيق درع، ومحتاجة مراجعة قانونية لو بتتعامل مع بيانات شخصية أو مدفوعات.</p>' +
      '</div>';
  }
  function renderPolicy(id) {
    $('#main').innerHTML = '<div class="row no-print" style="margin-bottom:12px;justify-content:space-between">' +
      '<a class="btn sm" href="#/plan/policies">← كل السياسات</a>' +
      '<div class="row"><button class="btn sm" data-act="print">اطبع الصفحة</button><button class="btn sm pri" data-act="pdf">تصدير PDF كامل</button></div></div>' +
      policyDocHTML(id) + '<p class="legal no-print">في نافذة الطباعة اختار «حفظ كـ PDF» لو عايز نسخة رقمية.</p>';
    renderTabbar('policies'); renderTop();
  }

  /* ===== تقرير الطباعة الكامل ===== */
  function renderPrint() {
    var risks = riskList(), plan = planList(risks), st = planStats(plan), c = ctx();
    var a = S.ans;
    var summary = [
      ['نوع المستخدم', c.utypeName], ['القطاع', c.sector], ['الأجهزة', c.deviceCount], ['المستخدمون', c.userCount],
      ['الأنظمة', c.systemsNames],
      ['القلق الأساسي', a.concerns.map(function (id) { var x = pick(D.concerns, id); return x ? x.name : ''; }).filter(Boolean).join('، ') || 'غير محدد'],
      ['الميزانية', c.budget.name], ['المدة', c.duration.name], ['الخبرة', c.exp.name]
    ];
    var cover = '<div class="doc" style="text-align:center;padding-top:36px">' +
      '<div style="display:flex;justify-content:center;margin-bottom:10px">' + brandSVG(58) + '</div>' +
      '<h1 style="font-size:27px">خطة الأمن السيبراني والذكاء الاصطناعي</h1>' +
      '<p class="muted" style="font-size:16px;margin-top:6px">' + esc(c.orgLabel) + '</p>' +
      '<p class="small faint">اتولّدت في ' + today() + ' · ' + esc(D.meta.title) + ' · نسخة ' + esc(D.meta.version) + '</p>' +
      '<div class="grid g2" style="margin-top:24px;text-align:start">' + summary.map(function (s) { return '<div class="card tight"><div class="xs faint">' + esc(s[0]) + '</div><div class="small">' + esc(s[1]) + '</div></div>'; }).join('') + '</div>' +
      '<div class="grid g3" style="margin-top:12px;text-align:start">' +
      '<div class="stat"><div class="v">' + num(risks.length) + '</div><div class="k">خطر مرتبط</div></div>' +
      '<div class="stat"><div class="v">' + num(plan.length) + '</div><div class="k">مهمة</div></div>' +
      '<div class="stat"><div class="v">' + egp(st.total) + '</div><div class="k">تكلفة تقديرية</div></div></div>' +
      '<p class="xs faint" style="margin-top:22px">' + esc(D.meta.disclaimer) + '</p></div>';

    var riskSec = '<div class="pb"><h2>١. تقييم المخاطر بالأولوية</h2><p class="small muted">الدرجة = الاحتمال × التأثير (من ٢٥). مرتبة تنازليًا.</p>' +
      '<table style="width:100%;border-collapse:collapse;font-size:10.5pt"><thead><tr>' +
      ['#', 'الخطر', 'احتمال', 'تأثير', 'الدرجة', 'المستوى'].map(function (h) { return '<th style="text-align:start;border-bottom:1px solid var(--line2);padding:6px 4px">' + h + '</th>'; }).join('') +
      '</tr></thead><tbody>' + risks.map(function (r, i) {
        return '<tr><td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + num(i + 1) + '</td>' +
          '<td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + esc(r.title) + '</td>' +
          '<td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + num(r.l) + '</td>' +
          '<td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + num(r.i) + '</td>' +
          '<td style="padding:5px 4px;border-bottom:1px solid var(--line)"><b>' + num(r.score) + '</b></td>' +
          '<td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + bandName(r.band) + '</td></tr>';
      }).join('') + '</tbody></table></div>';

    var planSec = '<div class="pb"><h2>٢. خطة ٣٠ / ٦٠ / ٩٠ يوم</h2>' + [30, 60, 90].map(function (ph) {
      var list = plan.filter(function (t) { return t.phase === ph; });
      if (!list.length) return '';
      var cost = list.reduce(function (s, t) { return s + t.cost; }, 0);
      return '<h3 style="margin-top:14px">' + (ph === 30 ? 'أول ٣٠ يوم' : ph === 60 ? 'يوم ٣١–٦٠' : 'يوم ٦١–٩٠') + ' · ' + num(list.length) + ' مهمة · ' + egp(cost) + ' تقديري</h3>' +
        '<table style="width:100%;border-collapse:collapse;font-size:10pt"><thead><tr>' +
        ['#', 'المهمة', 'المسؤول', 'الجهد', 'التكلفة', 'النتيجة'].map(function (h) { return '<th style="text-align:start;border-bottom:1px solid var(--line2);padding:5px 4px">' + h + '</th>'; }).join('') +
        '</tr></thead><tbody>' + list.map(function (t, i) {
          return '<tr><td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + num(ph / 30) + '.' + num(i + 1) + '</td>' +
            '<td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + esc(t.title) + '</td>' +
            '<td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + esc(t.owner) + '</td>' +
            '<td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + num(t.effort) + ' س</td>' +
            '<td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + egp(t.cost) + '</td>' +
            '<td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + esc(t.outcome) + '</td></tr>';
        }).join('') + '</tbody></table>';
    }).join('') + '<p class="xs faint">إجمالي الخطة: ' + egp(st.total) + ' تقديري و~' + num(st.hours) + ' ساعة عمل. ' + esc(D.meta.disclaimer) + '</p></div>';

    var polSec = '<div class="pb"><h2>٣. السياسات الجاهزة</h2><p class="small muted">كل سياسة صفحة مستقلة، جاهزة للتوقيع والتوزيع.</p></div>' +
      D.policies.map(function (p) { return '<div class="pb">' + policyDocHTML(p.id) + '</div>'; }).join('');

    var toolsSec = '<div class="pb"><h2>٤. أدوات لكل مهمة</h2>' + plan.filter(function (t) { return t.tools.length; }).map(function (t) {
      var tools = t.tools.map(toolById).filter(Boolean);
      return '<h3 style="margin:10px 0 4px;font-size:12pt">' + esc(t.title) + '</h3><ul style="margin:0;padding-inline-start:18px">' +
        tools.map(function (x) { return '<li style="font-size:10pt">' + esc(x.name) + ' — ' + (x.free === 1 ? 'مجاني' : x.free === 2 ? 'مجاني جزئيًا' : 'مدفوع') + ' · <span style="word-break:break-all">' + esc(x.url) + '</span></li>'; }).join('') + '</ul>';
    }).join('') + '</div>';

    var kpiSec = '<div class="pb"><h2>٥. مؤشرات القياس الشهرية</h2><table style="width:100%;border-collapse:collapse;font-size:10pt"><thead><tr>' +
      ['المؤشر', 'الهدف', 'طريقة القياس'].map(function (h) { return '<th style="text-align:start;border-bottom:1px solid var(--line2);padding:5px 4px">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      D.kpis.map(function (k) { return '<tr><td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + esc(k.name) + '</td><td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + esc(k.target) + '</td><td style="padding:5px 4px;border-bottom:1px solid var(--line)">' + esc(k.how) + '</td></tr>'; }).join('') +
      '</tbody></table><p class="xs faint" style="margin-top:16px">اتولّد بواسطة درع · ' + today() + ' · كل الحساب تم في المتصفح بدون أي إرسال بيانات.</p></div>';

    $('#main').innerHTML = '<div class="row no-print" style="margin-bottom:12px;justify-content:space-between"><a class="btn sm" href="#/plan/today">← رجوع للخطة</a>' +
      '<div class="row"><button class="btn sm" data-act="export-json">حفظ JSON</button><button class="btn sm pri" data-act="print">طباعة / حفظ PDF</button></div></div>' +
      '<p class="small muted no-print" style="margin-bottom:14px">في نافذة الطباعة: اختار «حفظ كـ PDF» من قايمة الطابعة، مقاس A4، وفعّل «طباعة الخلفيات» لو عايز الهوية كاملة.</p>' +
      cover + riskSec + planSec + polSec + toolsSec + kpiSec;
    renderTop();
  }

  /* ===== تصدير واستيراد ===== */
  function exportJSON() {
    var payload = { app: 'dar3-plan', version: D.meta.version, exportedAt: nowISO(), answers: S.ans, done: S.done, generatedAt: S.generatedAt };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    var d = new Date();
    var nm = 'dar3-plan-' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '.json';
    a.href = URL.createObjectURL(blob); a.download = nm;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    toast('تم تنزيل ' + nm + ' — احتفظ بيه لاستكمال الخطة بعدين');
  }
  function importJSON() {
    var inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'application/json,.json';
    inp.onchange = function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try {
          var o = JSON.parse(rd.result);
          if (!o || !o.answers) throw new Error('bad');
          S.ans = Object.assign(S.ans, o.answers);
          S.done = o.done || {};
          S.generatedAt = o.generatedAt || nowISO();
          save(true); regenerate(true);
          toast('تم استيراد الخطة'); location.hash = '#/plan/today'; route();
        } catch (e) { toast('الملف مش نسخة صالحة من درع'); }
      };
      rd.readAsText(f);
    };
    inp.click();
  }

  /* ===== التوجيه ===== */
  function route() {
    var h = (location.hash || '').replace(/^#/, '');
    window.scrollTo(0, 0);
    if (h.indexOf('/policy/') === 0) { renderPolicy(h.slice(8)); return; }
    if (h === '/print') { renderPrint(); return; }
    if (h.indexOf('/plan/') === 0) { renderPlan(h.slice(6)); return; }
    if (h === '/wizard') { renderTabbar(''); renderTop(); renderWizard(); return; }
    if (S.generatedAt && ready()) { location.replace('#/plan/today'); return; }
    location.replace('#/wizard');
  }

  /* ===== الأحداث ===== */
  document.addEventListener('click', function (e) {
    var opt = e.target.closest ? e.target.closest('.opt') : null;
    if (opt) {
      e.preventDefault();
      var q = opt.getAttribute('data-q'), v = opt.getAttribute('data-v'), multi = opt.getAttribute('data-multi') === '1';
      if (multi) {
        var arr = S.ans[q] || [];
        var i = arr.indexOf(v);
        if (i >= 0) arr.splice(i, 1); else arr.push(v);
        S.ans[q] = arr;
      } else { S.ans[q] = S.ans[q] === v ? '' : v; }
      save(true);
      if (multi) {
        $$('.opt[data-q="' + q + '"]').forEach(function (el) { el.classList.toggle('sel', (S.ans[q] || []).indexOf(el.getAttribute('data-v')) >= 0); });
      } else {
        $$('.opt[data-q="' + q + '"]').forEach(function (el) { el.classList.toggle('sel', S.ans[q] === el.getAttribute('data-v')); });
      }
      if (S.step === 5) renderWizard();
      return;
    }
    var btn = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!btn) return;
    var act = btn.getAttribute('data-act');
    if (act === 'theme') {
      S.theme = S.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', S.theme); save(true); renderTop();
    } else if (act === 'prev') { S.step = Math.max(0, S.step - 1); save(true); renderWizard(); }
    else if (act === 'next') { S.step = Math.min(5, S.step + 1); save(true); renderWizard(); }
    else if (act === 'generate') {
      if (!ready()) { toast('كمّل الإجابات الناقصة الأول'); return; }
      regenerate(false);
      location.hash = '#/plan/today';
    }
    else if (act === 'regen') { regenerate(false); route(); }
    else if (act === 'wizard') { S.step = 0; location.hash = '#/wizard'; }
    else if (act === 'toggle') {
      var id = btn.getAttribute('data-id');
      S.done[id] = !S.done[id]; save(true);
      route();
    }
    else if (act === 'details') {
      var tid = btn.getAttribute('data-id');
      location.hash = '#/plan/plan';
      setTimeout(function () { var el = document.querySelector('.task[data-id="' + tid + '"]'); if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.style.outline = '2px solid var(--brand)'; } }, 150);
    }
    else if (act === 'pdf') { location.hash = '#/print'; setTimeout(function () { window.print(); }, 450); }
    else if (act === 'print') { window.print(); }
    else if (act === 'export-json') { exportJSON(); }
    else if (act === 'import-json') { importJSON(); }
  });
  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'orgName') { S.ans.org = e.target.value; save(true); }
  });
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeprint', function () { document.documentElement.setAttribute('data-theme', 'light'); });
  window.addEventListener('afterprint', function () { document.documentElement.setAttribute('data-theme', S.theme); });

  function init() {
    load();
    document.documentElement.setAttribute('data-theme', S.theme || 'dark');
    if (!location.hash) location.replace(S.generatedAt && ready() ? '#/plan/today' : '#/wizard');
    route();
  }
  init();
})();
