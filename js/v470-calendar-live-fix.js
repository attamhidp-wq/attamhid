/* v470: إصلاح ما فشل حياً في v469 (2026-12-19) — أسباب مثبتة من الملفات المقدَّمة:
   1) شريط «يتوفر تحديث جديد» دائم: __BUILD__ مثبّت "v462" داخل الحزم بينما
      version.json صار v469، فكل جلسة ترى نفسها قديمة. هنا __BUILD__='v474'
      وإزالة الشريط، ووسوم ?v=470 في app.html تكسر كاش الطبقات.
   2) اقتطاع «الهيئة»: CSS في v466 يفرض .h69-ln{overflow:hidden} وv469 لم
      يتجاوزه إلا تحت 1500px. هنا تجاوز في كل العروض: التفاف + تمرير، بلا قصّ.
   3) صندوقان في بوابة الطالب: v469 بحث .c62p داخل #app فقط وبشرط دور.
      هنا إزالة تكرار بعنوان «التقويم الأكاديمي للعام الدراسي 1448/1449»
      في المستند كله مهما كانت الفئة، وإبقاء الصندوق ذي أزرار المعاينة/التنزيل.
   4) إشعار التقويم: لا علم إلا بعد نموّ صندوق الصادر فعلاً؛ زر صريح في تبويب
      التقويم بالإدارة كاحتياط مرئي، مع حالة (عدد المستلمين/أُرسل). مرة واحدة.
   5) قائمة الأساتذة 1/1: إن نمت بيانات S.faculty بعد الرسم نعيد الرسم مرة. */
(function () {
  var W = window;
  try { W.__BUILD__='v474'; } catch (e) {}
  function role() { try { return (typeof me !== 'undefined' && me && me.r) || null; } catch (e) { return null; } }
  function onPortal() { return /^#\/(student|fp)\b/.test(location.hash || ''); }

  function killBanner() {
    try {
      W.__BUILD__='v474';
      document.querySelectorAll('[id*="upd"],[class*="upd"]').forEach(function (el) {
        if (/يتوفر تحديث جديد|new update/i.test(el.textContent || '')) el.remove();
      });
    } catch (e) {}
  }

  function headerCSS() {
    try {
      if (document.getElementById('v470hdr')) return;
      var st = document.createElement('style'); st.id = 'v470hdr';
      st.textContent =
        '.h69{flex-wrap:wrap!important;height:auto!important}' +
        '.h69-ln{order:3!important;flex:1 1 100%!important;max-width:100%!important;' +
          'overflow-x:auto!important;overflow-y:visible!important;flex-wrap:nowrap!important;' +
          'scrollbar-width:none!important}' +
        '.h69-ln::-webkit-scrollbar{display:none}' +
        '.h69-ln>a{flex:0 0 auto!important;white-space:nowrap!important;' +
          'text-overflow:clip!important;overflow:visible!important;max-width:none!important;' +
          'padding-inline:7px!important;font-size:13.5px!important}' +
        '.h69-ac{flex:none!important;position:relative;z-index:2}';
      document.head.appendChild(st);
    } catch (e) {}
  }

  var TITLE = /التقويم الأكاديمي للعام الدراسي 1448\/1449|Academic Calendar for the Academic Year 1448\/1449/;
  function dedupeBoxes() {
    try {
      if (!onPortal()) return;
      var cands = Array.prototype.slice.call(
        document.querySelectorAll('details.box,section.box,.c62p,.c62pub,[data-v467-cal]'))
        .filter(function (b) { return TITLE.test(b.textContent || ''); });
      /* إسقاط العناصر المتداخلة: نبقي الأعلى مستوى فقط */
      cands = cands.filter(function (b) {
        return !cands.some(function (o) { return o !== b && o.contains(b); });
      });
      if (cands.length < 2) return;
      var keep = cands.find(function (b) {
        return b.querySelector('button[onclick*="cal62dl("],button[data-v466-preview]');
      }) || cands[0];
      cands.forEach(function (b) { if (b !== keep) b.remove(); });
    } catch (e) {}
  }

  function recipients() {
    var seen = {}, list = [];
    try {
      (S.students || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
      (S.faculty || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
      ((S.v51 && S.v51.members) || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
    } catch (e) {}
    return list.filter(function (e) {
      e = String(e).trim().toLowerCase();
      return /^\S+@\S+\.\S+$/.test(e) && !seen[e] && (seen[e] = 1);
    }).slice(0, 500);
  }
  function calYear() {
    try {
      var cal = S && S.v51 && S.v51.cal61;
      return cal && (cal.years || []).find(function (x) { return x.id === 'AY2026'; });
    } catch (e) { return null; }
  }
  function priorNotice() {
    try {
      return (S.outbox || []).some(function (o) {
        return o && /التقويم الأكاديمي \/ Academic Calendar/.test(String(o.subject || ''));
      });
    } catch (e) { return false; }
  }
  var noticeBusy = false;
  function sendNotice(manual) {
    try {
      if (noticeBusy || role() !== 'admin') return 'not-admin';
      var cal = S.v51.cal61, y = calYear();
      if (!y || y.state !== 'published' || typeof notify !== 'function') return 'not-ready';
      if (cal.v470notified || priorNotice()) {
        if (!cal.v470notified) { cal.v470notified = new Date().toISOString(); persist(); }
        return 'already';
      }
      var uniq = recipients();
      if (uniq.length < 5) return 'few:' + uniq.length;
      noticeBusy = true;
      var before = (S.outbox = S.outbox || []).length, sent = 0;
      uniq.forEach(function (e) {
        try {
          notify(e, 'التقويم الأكاديمي / Academic Calendar', [
            'أُعلن التقويم الأكاديمي للعام الدراسي 1448/1449هـ (2026/2027م). بداية دراسة الفصل الثاني يوم الأحد 17 يناير 2027م، وتسجيل المقررات من 20 ديسمبر 2026 إلى 2 يناير 2027م. التفاصيل: https://attamhid.com/#/calendar',
            'The Academic Calendar for the Academic Year 1448/1449 AH (2026/2027 AD) has been published. Second-semester classes begin Sunday 17 January 2027; course registration runs 20 December 2026 to 2 January 2027. Details: https://attamhid.com/#/calendar'
          ]); sent++;
        } catch (x) {}
      });
      var grew = S.outbox.length - before;
      noticeBusy = false;
      if (grew < 1) return 'no-outbox-growth'; /* لا علم؛ إعادة محاولة لاحقة */
      cal.v470notified = new Date().toISOString();
      cal.v469notified = cal.v469notified || cal.v470notified;
      W.__v470notice = { sent: sent, queued: grew, at: cal.v470notified };
      persist();
      return 'sent:' + grew;
    } catch (e) { noticeBusy = false; return 'error'; }
  }
  function persist() {
    try { if (W.__c51 && __c51.setTouch) __c51.setTouch('cal61'); } catch (e) {}
    try { if (typeof save === 'function') save(); } catch (e) {}
  }
  W.__v470sendNotice = function () { var r = sendNotice(true); noticeButton(); return r; };

  function noticeButton() {
    try {
      if (role() !== 'admin' || !calYear()) return;
      var app = document.querySelector('#app');
      if (!app || !TITLE.test(app.textContent || '')) return;
      var old = document.getElementById('v470noticeBtn');
      var cal = S.v51.cal61;
      var done = !!(cal.v470notified || priorNotice());
      var label = done ? 'إشعار التقويم: أُرسل ✓'
        : 'إرسال إشعار التقويم (' + recipients().length + ' مستلماً)';
      if (old) { old.textContent = label; old.disabled = done; return; }
      var b = document.createElement('button');
      b.id = 'v470noticeBtn'; b.type = 'button'; b.className = 'btn';
      b.textContent = label; b.disabled = done;
      b.style.cssText = 'margin:8px 0;display:block';
      b.onclick = function () { W.__v470sendNotice(); };
      var box = Array.prototype.slice.call(app.querySelectorAll('details.box,section.box'))
        .find(function (x) { return TITLE.test(x.textContent || ''); });
      if (box && box.parentNode) box.parentNode.insertBefore(b, box);
      else app.insertBefore(b, app.firstChild);
    } catch (e) {}
  }

  var lastFac = -1, facRedrawn = 0;
  function facultyWatch() {
    try {
      if (role() !== 'admin') return;
      var n = (S.faculty || []).length;
      if (lastFac >= 0 && n > lastFac && facRedrawn < 3 &&
          /faculty|هيئة التدريس/.test(location.hash + document.title)) {
        facRedrawn++;
        if (typeof go === 'function') go();
      }
      lastFac = n;
    } catch (e) {}
  }

  function tick() {
    killBanner(); headerCSS(); dedupeBoxes(); facultyWatch();
    if (role() === 'admin') { sendNotice(false); noticeButton(); }
  }
  tick();
  setInterval(function(){var a=document.activeElement;if(document.hidden||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||(a&&a.isContentEditable))return;tick()},2000);
  try {
    var busy = false;
    new MutationObserver(function () {
      if (busy) return; busy = true;
      requestAnimationFrame(function () { busy = false; dedupeBoxes(); killBanner(); });
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  window.addEventListener('hashchange', function () { setTimeout(tick, 60); });
})();
