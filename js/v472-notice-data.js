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
  try { W.__BUILD__='v474'; } catch (e) {}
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
  var SUBJECT = 'التقويم الأكاديمي / Academic Calendar';
  function recipientRows() {
    var seen = {}, rows = [];
    function add(t, kind) {
      if (!t || t.deleted || !t.email) return;
      var e = String(t.email).trim().toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(e) || seen[e]) return;
      seen[e] = 1; rows.push({ email: e, name: String(t.name || '').trim(), id: String(t.id || ''), kind: kind });
    }
    try {
      arr('students').forEach(function (t) { add(t, 'student'); });
      arr('faculty').forEach(function (t) { add(t, 'faculty'); });
      ((S.v51 && S.v51.members) || []).forEach(function (t) { add(t, 'staff'); });
    } catch (e) {}
    return rows.slice(0, 500);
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
  var busy = false, lastStatus = '';
  function setStatus(txt) {
    lastStatus = txt;
    try {
      var el = document.getElementById('v472noticeStatus');
      if (el) el.textContent = txt;
    } catch (e) {}
  }
  function fn63() {
    try { return (W.__c51 && __c51.V5 && __c51.V5.fn63) || (W.V51 && V51.fn63) || null; }
    catch (e) { return null; }
  }
  /* v473: السبب الجذري — notify() ليست عالمية (الحقيقية notify4 محلية وحالتها
     local فقط)، فكان الضغط يرمي خطأً صامتاً لكل مستلم ولا قيود. البريد الفعلي
     عبر fn63 action:"mail" بالقالب المصمم كما بريد القبول. */
  async function sendNotice() {
    try {
      if (busy) return 'busy';
      if (role() !== 'admin') { setStatus('الدخول ليس إدارة مركزية'); return 'not-admin'; }
      var c = cal(), y = publishedYear();
      if (!c || !y) { setStatus('التقويم المعلن غير محمّل بعد'); return 'not-ready'; }
      if (c.v472notified && priorNotice()) return 'already';
      var fn = fn63();
      if (!fn) { setStatus('خدمة البريد fn63 غير متاحة'); return 'no-fn63'; }
      var rows = recipientRows();
      if (rows.length < 5) { setStatus('المستلمون ' + rows.length + ' فقط — البيانات لم تكتمل'); return 'few:' + rows.length; }
      busy = true;
      /* منع التكرار من سجل الخادم نفسه: من وصله الموضوع نفسه لا يُعاد */
      var already = {};
      try {
        var log = await fn({ action: 'mail_log', limit: 500 });
        ((log && log.items) || []).forEach(function (x) {
          if (x && x.subject === SUBJECT && x.status === 'sent') already[String(x.to || x.to_addr || '').toLowerCase()] = 1;
        });
      } catch (e) {}
      arr('outbox').forEach(function (o) {
        if (o && o.subject === SUBJECT && o.status === 'sent') already[String(o.to || '').toLowerCase()] = 1;
      });
      var todo = rows.filter(function (r) { return !already[r.email]; });
      if (!todo.length) {
        busy = false;
        c.v472notified = c.v472notified || new Date().toISOString();
        c.v471notified = c.v471notified || c.v472notified;
        persist(); setStatus('أُرسل سابقاً إلى ' + rows.length + ' مستلماً ✓');
        noticeButton(); return 'already';
      }
      var ok = 0, bad = 0, firstErr = '';
      for (var i = 0; i < todo.length; i++) {
        var r = todo[i];
        setStatus('جارٍ الإرسال ' + (i + 1) + ' / ' + todo.length + ' …');
        var name = r.name || 'الكريم';
        var res = null;
        try {
          res = await fn({
            action: 'mail', type: 'calendar_notice', ref_id: r.id || undefined,
            tpl_kind: 'reply', recipient_kind: r.kind === 'faculty' ? 'faculty' : 'student',
            to: r.email, subject: SUBJECT,
            tpl: {
              subject: SUBJECT,
              titleAr: 'التقويم الأكاديمي للعام الدراسي 1448/1449هـ',
              titleEn: 'Academic Calendar for the Academic Year 1448/1449 AH',
              dearAr: 'السلام عليكم ورحمة الله وبركاته، أخي ' + name + '، حفظك الله',
              dearEn: 'Peace be upon you, dear ' + (r.name || 'colleague'),
              ar: 'أُعلن التقويم الأكاديمي للعام الدراسي 1448/1449هـ (2026/2027م). بداية دراسة الفصل الدراسي الثاني يوم الأحد 17 يناير 2027م، وتسجيل المقررات من 20 ديسمبر 2026 إلى 2 يناير 2027م، والاختبارات النهائية للفصل الثاني تبدأ يوم الأحد 6 يونيو 2027م. تجدون التفاصيل كاملة في صفحة التقويم الأكاديمي بموقع المعهد، ويمكنكم معاينتها وتنزيلها PDF أو PNG أو JPG من بوابتكم.',
              en: 'The Academic Calendar for the Academic Year 1448/1449 AH (2026/2027 AD) has been published. Second-semester classes begin on Sunday 17 January 2027; course registration runs from 20 December 2026 to 2 January 2027; second-semester final examinations begin on Sunday 6 June 2027. Full details are on the Academic Calendar page of the Institute website, and you can preview or download it as PDF, PNG or JPG from your portal.',
              btn: { url: 'https://attamhid.com/#/calendar', ar: 'التقويم الأكاديمي', en: 'Academic Calendar' },
              from: ['الإدارة العامة', 'General Administration']
            },
            cred_with: '', cred_without: '', cred_with_text: '', cred_without_text: '',
            from_name: 'الإدارة العامة — At Tamhid Institute', reply_to: ''
          });
        } catch (e) { res = { error: String(e && e.message || e) }; }
        if (res && (res.ok || res.duplicate)) {
          ok++;
          try {
            S.outbox = S.outbox || [];
            S.outbox.push({ id: 'CAL' + Date.now().toString(36) + i, t: new Date().toISOString(), to: r.email, subject: SUBJECT, ref: r.id, status: 'sent', p: ['إشعار التقويم الأكاديمي 1448/1449هـ'] });
            if (S.outbox.length > 500) S.outbox.splice(0, S.outbox.length - 500);
          } catch (e) {}
        } else {
          bad++;
          if (!firstErr) firstErr = (res && (res.error || res.detail)) || 'unknown';
        }
      }
      busy = false;
      if (ok > 0) {
        c.v472notified = new Date().toISOString();
        c.v471notified = c.v471notified || c.v472notified;
        W.__v473notice = { sent: ok, failed: bad, at: c.v472notified };
        persist();
        setStatus('أُرسل ✓ إلى ' + ok + ' مستلماً' + (bad ? ' · فشل ' + bad + ' (' + firstErr + ')' : ''));
      } else {
        setStatus('لم يُرسل: ' + firstErr);
      }
      noticeButton();
      return ok ? 'sent:' + ok : 'failed:' + firstErr;
    } catch (e) { busy = false; setStatus('خطأ: ' + String(e && e.message || e)); return 'error'; }
  }
  W.__v472sendNotice = function () { return sendNotice(); }; W.__v473sendNotice = W.__v472sendNotice;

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
        old.textContent = label; old.disabled = done || busy;
        if (!document.getElementById('v472noticeStatus')) {
          var sp0 = document.createElement('span');
          sp0.id = 'v472noticeStatus'; sp0.className = 'mu'; sp0.textContent = lastStatus;
          old.parentNode && old.parentNode.appendChild(document.createTextNode(' '));
          old.parentNode && old.parentNode.appendChild(sp0);
        }
        return;
      }
      if (old) old.remove();
      var b = document.createElement('button');
      b.id = 'v472noticeBtn'; b.type = 'button'; b.className = 'btn';
      b.textContent = label; b.disabled = done;
      b.onclick = function () { W.__v472sendNotice(); };
      var sp = document.createElement('span');
      sp.id = 'v472noticeStatus'; sp.className = 'mu'; sp.textContent = lastStatus;
      var p = found.pdfBtn.parentNode;
      if (p) { p.appendChild(document.createTextNode(' ')); p.appendChild(b); p.appendChild(document.createTextNode(' ')); p.appendChild(sp); }
      else { found.card.appendChild(b); found.card.appendChild(sp); }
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
    try { W.__BUILD__='v474'; } catch (e) {}
    if (role() !== 'admin') return;
    fetchData();
    if (!dataEmpty()) sendNotice();
    noticeButton();
  }
  tick();
  setInterval(function(){var a=document.activeElement;if(document.hidden||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||(a&&a.isContentEditable))return;tick()},2000);
  try {
    var pending = false;
    new MutationObserver(function () {
      if (pending) return; pending = true;
      requestAnimationFrame(function () { pending = false; tick(); });
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  window.addEventListener('hashchange', function () { setTimeout(tick, 60); });
})();
