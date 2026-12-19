/* v472 (2026-12-19): عيبان بعد تحقق v471 الحي.
   1) زر الإشعار حُقن على بطاقة المسودة 1449/1450 (أول بطاقة فيها cal62dl)
      لا على بطاقة 1448/1449 المعلنة. هنا: الحقن على البطاقة المعلنة/المنشورة
      فقط، وحذف أي زر إشعار من بطاقة مسودة.
   2) المستلمون 0 وقائمة الأساتذة 0/0 وسجل البريد فارغ في جلسة الإدارة:
      sbPull (v457) مخنوق مرة/60ثانية ومهلة إجهاض 10ثوانٍ لكل جدول؛ إن فشل
      السحب الأول أو أُجهض بقيت المصفوفات فارغة ومنع الخنق أي إعادة فورية.
      هنا: جلب مباشر لجداول students/faculty/v51_members متجاوزاً الخنق عند
      فتح الإدارة والمصفوفات فارغة، إعادة بمباعدة متزايدة، تعبئة S وحفظ
      وإعادة رسم، ثم إشعار تلقائي مرة واحدة بمستلمين حقيقيين. */
(function () {
  var W = window;
  try { W.__BUILD__ = 'v472'; } catch (e) {}
  function role() { try { return (typeof me !== 'undefined' && me && me.r) || null; } catch (e) { return null; } }
  function arr(k) { try { return (S && S[k]) || []; } catch (e) { return []; } }
  function cal() { try { return S && S.v51 && S.v51.cal61; } catch (e) { return null; } }
  function publishedYear() {
    var c = cal();
    return c && (c.years || []).find(function (y) { return y.state === 'published'; });
  }
  function recipients() {
    var seen = {}, list = [];
    try {
      arr('students').forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
      arr('faculty').forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
      ((S.v51 && S.v51.members) || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
    } catch (e) {}
    return list.filter(function (e) {
      e = String(e).trim().toLowerCase();
      return /^\S+@\S+\.\S+$/.test(e) && !seen[e] && (seen[e] = 1);
    }).slice(0, 500);
  }
  function priorNotice() {
    try {
      return arr('outbox').some(function (o) {
        return o && /التقويم الأكاديمي \/ Academic Calendar/.test(String(o.subject || ''));
      });
    } catch (e) { return false; }
  }
  function noticeDone() {
    var c = cal();
    return !!((c && (c.v472notified || c.v471notified)) || priorNotice());
  }
  function persist() {
    try { if (W.__c51 && __c51.setTouch) __c51.setTouch('cal61'); } catch (e) {}
    try { if (typeof save === 'function') save(); } catch (e) {}
  }
  var busy = false;
  function sendNotice() {
    try {
      if (busy || role() !== 'admin') return 'not-admin';
      var c = cal(), y = publishedYear();
      if (!c || !y || typeof notify !== 'function') return 'not-ready';
      if (noticeDone()) {
        if (!c.v472notified) { c.v472notified = new Date().toISOString(); persist(); }
        return 'already';
      }
      var uniq = recipients();
      if (uniq.length < 5) return 'few:' + uniq.length;
      busy = true;
      var sent = 0;
      uniq.forEach(function (e) {
        try {
          notify(e, 'التقويم الأكاديمي / Academic Calendar', [
            'أُعلن التقويم الأكاديمي للعام الدراسي 1448/1449هـ (2026/2027م). بداية دراسة الفصل الثاني يوم الأحد 17 يناير 2027م، وتسجيل المقررات من 20 ديسمبر 2026 إلى 2 يناير 2027م. التفاصيل: https://attamhid.com/#/calendar',
            'The Academic Calendar for the Academic Year 1448/1449 AH (2026/2027 AD) has been published. Second-semester classes begin Sunday 17 January 2027; course registration runs 20 December 2026 to 2 January 2027. Details: https://attamhid.com/#/calendar'
          ]); sent++;
        } catch (x) {}
      });
      busy = false;
      if (!sent || !priorNotice()) return 'no-outbox-entry';
      c.v472notified = new Date().toISOString();
      W.__v472notice = { sent: sent, at: c.v472notified };
      persist();
      return 'sent:' + sent;
    } catch (e) { busy = false; return 'error'; }
  }
  W.__v472sendNotice = function () { var r = sendNotice(); noticeButton(); return r; };

  /* --- بطاقة العام المعلن فقط --- */
  function cardHead(card) {
    var sum = card.querySelector && card.querySelector('summary');
    return ((sum && sum.textContent) || (card.textContent || '').slice(0, 400)) || '';
  }
  function isDraft(card) { return /مسودة|draft/i.test(cardHead(card)); }
  function isPublished(card) {
    var h = cardHead(card);
    return !isDraft(card) && (/معلن|منشور|published|announced/i.test(h) || /1448\/1449/.test(h));
  }
  function adminCards() {
    var out = [], seen = [];
    var btns = document.querySelectorAll('#app button[onclick*="cal62dl("]');
    for (var i = 0; i < btns.length; i++) {
      var card = btns[i].closest && btns[i].closest('details.v51box,details.box,section.box');
      if (card && seen.indexOf(card) < 0 && /العام الدراسي|Academic year/.test(card.textContent || '')) {
        seen.push(card); out.push({ card: card, pdfBtn: btns[i] });
      }
    }
    return out;
  }
  function noticeButton() {
    try {
      if (role() !== 'admin') return;
      var cards = adminCards();
      if (!cards.length) return;
      /* حذف أي زر إشعار (v471/v472) من بطاقات المسودة */
      cards.forEach(function (f) {
        if (isDraft(f.card)) {
          f.card.querySelectorAll('#v471noticeBtn,#v472noticeBtn').forEach(function (b) { b.remove(); });
        }
      });
      var found = cards.find(function (f) { return isPublished(f.card); });
      if (!found) return;
      var done = noticeDone();
      var label = done ? 'إشعار التقويم: أُرسل ✓'
        : 'إرسال إشعار التقويم (' + recipients().length + ' مستلماً)';
      var old471 = document.getElementById('v471noticeBtn');
      if (old471) old471.remove();
      var old = document.getElementById('v472noticeBtn');
      if (old && found.card.contains(old)) {
        old.textContent = label; old.disabled = done; return;
      }
      if (old) old.remove();
      var b = document.createElement('button');
      b.id = 'v472noticeBtn'; b.type = 'button'; b.className = 'btn';
      b.textContent = label; b.disabled = done;
      b.onclick = function () { W.__v472sendNotice(); };
      var p = found.pdfBtn.parentNode;
      if (p) { p.appendChild(document.createTextNode(' ')); p.appendChild(b); }
      else found.card.appendChild(b);
    } catch (e) {}
  }

  /* --- جلب البيانات عند فراغ المصفوفات (تجاوز خنق sbPull) --- */
  var fetching = false, attempts = 0, nextAt = 0;
  var BACKOFF = [0, 3000, 8000, 20000, 45000, 90000];
  function dataEmpty() {
    return role() === 'admin' && (!arr('faculty').length || !arr('students').length);
  }
  function fill(key, rows) {
    if (!rows || !rows.length) return false;
    var old = arr(key);
    S[key] = rows.map(function (x) {
      var o = old.find(function (y) { return String(y.id) === String(x.id); });
      var d = x.data || {};
      return o && o.pass ? Object.assign({}, d, { pass: o.pass }) : d;
    });
    return true;
  }
  function fetchData() {
    if (fetching || !dataEmpty()) return;
    if (typeof sb === 'undefined' || !sb || !sb.from) return;
    if (Date.now() < nextAt) return;
    fetching = true;
    attempts++;
    nextAt = Date.now() + (BACKOFF[Math.min(attempts, BACKOFF.length - 1)] || 90000);
    try { if (typeof sbPull === 'function') sbPull(); } catch (e) {}
    var jobs = [
      sb.from('students').select('id,data').then(function (r) { return r && !r.error && fill('students', r.data); }).catch(function () { return false; }),
      sb.from('faculty').select('id,data').then(function (r) { return r && !r.error && fill('faculty', r.data); }).catch(function () { return false; }),
      sb.from('v51_members').select('id,data').then(function (r) {
        if (!r || r.error || !r.data || !r.data.length) return false;
        try {
          S.v51 = S.v51 || {};
          var old = S.v51.members || [];
          S.v51.members = r.data.map(function (x) {
            var o = old.find(function (y) { return String(y.id) === String(x.id); });
            return o && o.pass ? Object.assign({}, x.data || {}, { pass: o.pass }) : (x.data || {});
          });
          return true;
        } catch (e) { return false; }
      }).catch(function () { return false; })
    ];
    Promise.all(jobs).then(function (res) {
      fetching = false;
      if (res.some(Boolean)) {
        persist();
        try { if (typeof go === 'function') go(); } catch (e) {}
      }
      tick();
    }).catch(function () { fetching = false; });
  }
  W.__v472fetchData = fetchData;

  function tick() {
    try { W.__BUILD__ = 'v472'; } catch (e) {}
    if (role() !== 'admin') return;
    fetchData();
    if (!dataEmpty()) sendNotice();
    noticeButton();
  }
  tick();
  setInterval(tick, 500);
  try {
    var pending = false;
    new MutationObserver(function () {
      if (pending) return; pending = true;
      requestAnimationFrame(function () { pending = false; tick(); });
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  window.addEventListener('hashchange', function () { setTimeout(tick, 60); });
})();
