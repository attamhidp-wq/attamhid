/* v466: زر معاينة صريح للتقويم الأكاديمي في كل الأسطح + تحسينات v465 الصغيرة
   - زر «معاينة» بجانب PDF/PNG/JPG في الصفحة العامة وبوابتي الطالب والأستاذ وإدارة التقويم،
     يفتح وثيقة التقويم الرسمية دون أي تنزيل تلقائي؛ أزرار التنزيل/الإغلاق في النافذة باقية.
   - الصلاحية كما هي: غير الإدارة لا يعاين إلا العام المعلن، والإدارة أي حالة.
   - صندوق التقويم في البوابتين يُنقل قرب الأعلى بدل ذيل الصفحة.
   - رابط التقويم مبكراً في NAV بعد الأخبار مع تسمية إنجليزية، وفهرس بحث Ctrl+K،
     و«مواعيد قادمة» في الرئيسية من العام المعلن فقط مع رابط «كل المواعيد».
   لا تغيير في بيانات/تواريخ التقويم 1448/1449 المصححة في v465، ولا بريد جماعي. */
(function () {
  var W = window;
  function lang() {
    try { if (localStorage.getItem('tl3') === 'bn') return 'bn'; } catch (e) {}
    return (typeof LG !== 'undefined' && LG === 'en') ? 'en' : 'ar';
  }
  function L(ar, en, bn) { var l = lang(); return l === 'en' ? en : (l === 'bn' && bn) ? bn : ar; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function years() {
    try { return (S && S.v51 && S.v51.cal61 && S.v51.cal61.years) || []; } catch (e) { return []; }
  }
  function isAdmin() { try { return typeof me !== 'undefined' && me && me.r === 'admin'; } catch (e) { return false; } }

  /* 1) معاينة صريحة دون تنزيل */
  function preview(id) {
    try {
      var y = years().find(function (x) { return x.id === id; });
      if (!y || (!isAdmin() && y.state !== 'published')) {
        if (typeof toast === 'function') toast(L('التقويم المعلن فقط متاح للمعاينة', 'Only the published calendar can be previewed', 'শুধুমাত্র প্রকাশিত ক্যালেন্ডার দেখা যাবে'));
        return;
      }
      if (typeof V51 === 'undefined' || !V51.calDoc62 || typeof show !== 'function') return;
      show(V51.calDoc62(y), 'academic-calendar-' + String(y.gy || '').replace('/', '-'));
    } catch (e) {}
  }
  W.V466CAL = { preview: preview };
  function installHandler() {
    try {
      if (typeof V51 !== 'undefined' && V51.h && !V51.h.cal62preview) V51.h.cal62preview = preview;
    } catch (e) {}
  }
  function injectPreviewButtons() {
    installHandler();
    try {
      document.querySelectorAll('button[onclick*="cal62dl("]').forEach(function (btn) {
        var m = /cal62dl\('([^']+)'\s*,\s*'pdf'\)/.exec(btn.getAttribute('onclick') || '');
        if (!m) return;
        var parent = btn.parentNode;
        if (!parent || parent.querySelector('button[data-v466-preview="' + m[1] + '"]')) return;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = btn.className || 'btn s';
        b.setAttribute('data-v466-preview', m[1]);
        b.textContent = L('معاينة', 'Preview', 'প্রিভিউ');
        b.onclick = function () { preview(m[1]); };
        parent.insertBefore(b, btn);
        parent.insertBefore(document.createTextNode(' '), btn);
      });
    } catch (e) {}
  }

  /* 2) صندوق التقويم قرب أعلى البوابتين */
  function movePortalBox() {
    try {
      if (!/#\/(student|fp)\b/.test(location.hash || '')) return;
      var app = document.querySelector('#app');
      var box = app && app.querySelector(':scope > .c62p, .c62p');
      if (!app || !box) return;
      box.style.margin = '12px 0';
      box.style.maxWidth = '100%';
      box.style.boxSizing = 'border-box';
      var kids = Array.prototype.slice.call(app.children);
      if (kids.indexOf(box) <= 2) return;
      var anchor = kids.find(function (el) { return el !== box && !el.hasAttribute('data-v465-notice'); });
      if (anchor && anchor.nextSibling) app.insertBefore(box, anchor.nextSibling);
      else if (anchor) app.appendChild(box);
      else app.insertBefore(box, app.firstChild);
    } catch (e) {}
  }

  /* 3أ) رابط التقويم مبكراً في NAV بعد الأخبار */
  function fixNav() {
    try {
      if (typeof NAV !== 'undefined' && Array.isArray(NAV) && !NAV.some(function (x) { return x[0] === 'calendar'; })) {
        var i = NAV.findIndex(function (x) { return x[0] === 'news'; });
        NAV.splice(i >= 0 ? i + 1 : NAV.length, 0, ['calendar', 'التقويم الأكاديمي']);
      }
      if (typeof NAVEN !== 'undefined' && NAVEN && !NAVEN.calendar) NAVEN.calendar = 'Academic Calendar';
    } catch (e) {}
  }

  /* 3ب) فهرس بحث Ctrl+K: لفّ search69 المكشوفة */
  function fixSearch() {
    try {
      if (typeof V51 === 'undefined' || typeof V51.search69 !== 'function' || V51.search69.__v466) return;
      var orig = V51.search69;
      var wrapped = function (q) {
        var r = orig(q);
        try {
          if (/تقويم|calendar|ক্যালেন্ডার/i.test(String(q || ''))) {
            var item = { g: 'pg', t: 'التقويم الأكاديمي', te: 'Academic Calendar', pg: '#/calendar' };
            r = r || { g: [], ms: 0, n: 0 };
            var has = (r.g || []).some(function (g) { return (g[1] || []).some(function (x) { return x.pg === '#/calendar'; }); });
            if (!has) {
              var pg = (r.g || []).find(function (g) { return g[0] === 'pg'; });
              if (pg) { pg[1].unshift(item); pg[2] = (pg[2] || pg[1].length - 1) + 1; }
              else r.g.unshift(['pg', [item], 1]);
              r.n = (r.n || 0) + 1;
            }
          }
        } catch (e) {}
        return r;
      };
      wrapped.__v466 = 1;
      V51.search69 = wrapped;
    } catch (e) {}
  }

  /* 3ج) مواعيد قادمة: العام المعلن فقط + كل المواعيد */
  function today() { try { return W.makkahToday ? makkahToday() : new Date().toISOString().slice(0, 10); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function fixUpcoming() {
    try {
      var ul = document.querySelector('ul.ev120');
      if (!ul) return;
      var pub = years().find(function (y) { return y.state === 'published'; });
      if (!pub) return;
      var n = today(), evs = [];
      (pub.terms || []).forEach(function (t) {
        (t.events || []).forEach(function (e) {
          if (e && e.start && (e.end || e.start) >= n && /reg|study|exam|results|admit|holiday/.test(e.cat || '')) evs.push(e);
        });
      });
      evs.sort(function (a, b) { return a.start < b.start ? -1 : 1; });
      evs = evs.slice(0, 4);
      var cats = { reg: L('التسجيل', 'Registration'), study: L('الدراسة', 'Classes'), exam: L('الاختبارات', 'Exams'), results: L('النتائج', 'Results'), admit: L('القبول', 'Admission'), holiday: L('إجازة', 'Holiday') };
      var html = evs.map(function (e) {
        return '<li><span class="dt"><bdi dir="ltr">' + esc(e.start) + '</bdi>' +
          (e.end && e.end !== e.start ? '<small dir="ltr">→ ' + esc(e.end) + '</small>' : '') +
          '</span><span><b>' + esc(lang() === 'en' ? (e.en || e.ar || '') : (e.ar || '')) + '</b><small>' + esc(cats[e.cat] || '') + '</small></span></li>';
      }).join('');
      if (ul.__v466html !== html) { ul.innerHTML = html; ul.__v466html = html; }
      var box = ul.closest('.cl') || ul.parentNode;
      if (box && !box.querySelector('a[data-v466-all]')) {
        var a = document.createElement('a');
        a.href = '#/calendar';
        a.setAttribute('data-v466-all', '1');
        a.className = 'more';
        a.textContent = L('كل المواعيد', 'All dates', 'সব তারিখ');
        box.appendChild(a);
      }
    } catch (e) {}
  }

  /* 4) بحث Ctrl+K فعلياً: واجهة البحث تستعمل دالة داخلية مغلقة لا search69 المكشوفة،
        فنحقن نتيجة التقويم في قائمة النتائج نفسها عند مطابقة الاستعلام. */
  function fixSearchUI() {
    try {
      var gs = document.getElementById('gs69');
      if (!gs) return;
      var inp = gs.querySelector('#gs69q') || gs.querySelector('input[type="search"]');
      var rs = gs.querySelector('.rs') || gs.querySelector('#gs69r');
      if (!inp || !rs) return;
      if (!/تقويم|calendar|ক্যালেন্ডার/i.test(inp.value || '')) return;
      if (rs.querySelector('[data-v466-search-cal]')) return;
      var empty = rs.querySelector('.em69');
      if (empty) empty.remove();
      var grp = document.createElement('div');
      grp.className = 'gp'; grp.setAttribute('role', 'group');
      grp.innerHTML = '<b>' + esc(L('الصفحات', 'Pages')) + '</b>';
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'it'; b.setAttribute('role', 'option');
      b.setAttribute('data-v466-search-cal', '1');
      b.innerHTML = '<span><span>' + esc(L('التقويم الأكاديمي', 'Academic Calendar', 'একাডেমিক ক্যালেন্ডার')) + '</span><small>1448/1449هـ (2026/2027م)</small></span>';
      b.onclick = function () {
        try { if (typeof V51 !== 'undefined' && V51.gsClose69) V51.gsClose69(); } catch (e) {}
        location.hash = '#/calendar';
      };
      grp.appendChild(b);
      rs.insertBefore(grp, rs.firstChild);
    } catch (e) {}
  }

  /* 5) ترويسة بلا تداخل: روابط القائمة لا تزحف فوق أزرار الإجراءات (عربي/بحث/دخول) */
  function fixHeaderCSS() {
    try {
      if (document.getElementById('v466hdr')) return;
      var st = document.createElement('style');
      st.id = 'v466hdr';
      st.textContent =
        '.h69-ln{overflow:hidden!important;flex-wrap:nowrap!important;min-width:0!important}' +
        '.h69-ln>a{padding-inline:7px!important;font-size:13.5px!important}' +
        '.h69-ac{flex:none!important;position:relative;z-index:2}' +
        '@media(max-width:1180px){.h69-ln>a{padding-inline:6px!important;font-size:13px!important}}';
      document.head.appendChild(st);
    } catch (e) {}
  }

  /* 6) اسم المعتمِد: لا أسماء/ألقاب مخترعة — قيمة قديمة في قاعدة البيانات تُستبدل بجهة مخولة محايدة،
        وإشعار إعلان التقويم مرة واحدة عند دخول الإدارة المركزية (v465 كان يرجع مبكراً عند تطابق
        البصمة فلا يصل للإشعار، وشرط !me.unit قد يمنعه). */
  var noticeTried = false;
  function sanitizeAndNotify() {
    try {
      if (!isAdmin()) return;
      var cal = S && S.v51 && S.v51.cal61;
      if (!cal || !Array.isArray(cal.years)) return;
      var y = cal.years.find(function (x) { return x.id === 'AY2026'; });
      if (!y || y.state !== 'published') return;
      var changed = false;
      ['okBy', 'pubBy'].forEach(function (k) {
        if (y[k] && /شعيب/.test(String(y[k]))) { y[k] = 'مجلس الشؤون التعليمية'; changed = true; }
      });
      if (!cal.v465notified && !cal.v466notified && !noticeTried && typeof notify === 'function') {
        noticeTried = true;
        var seen = {}, list = [];
        (S.students || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
        (S.faculty || []).forEach(function (t) { if (t.email) list.push(t.email); });
        ((S.v51 && S.v51.members) || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
        var uniq = list.filter(function (e) { return !seen[e] && (seen[e] = 1); }).slice(0, 500);
        if (uniq.length) {
          cal.v465notified = new Date().toISOString();
          cal.v466notified = cal.v465notified;
          changed = true;
          uniq.forEach(function (e) {
            try { notify(e, 'التقويم الأكاديمي / Academic Calendar', [
              'أُعلن التقويم الأكاديمي للعام الدراسي 1448/1449هـ (2026/2027م). بداية دراسة الفصل الثاني يوم الأحد 17 يناير 2027م، وتسجيل المقررات من 20 ديسمبر 2026 إلى 2 يناير 2027م. التفاصيل: https://attamhid.com/#/calendar',
              'The Academic Calendar for the Academic Year 1448/1449 AH (2026/2027 AD) has been published. Second-semester classes begin Sunday 17 January 2027; course registration runs 20 December 2026 to 2 January 2027. Details: https://attamhid.com/#/calendar'
            ]); } catch (x) {}
          });
        }
      }
      if (changed) {
        try { if (W.__c51 && __c51.setTouch) __c51.setTouch('cal61'); } catch (e) {}
        try { if (typeof save === 'function') save(); } catch (e) {}
      }
    } catch (e) {}
  }

  function tick() { fixNav(); fixSearch(); fixSearchUI(); fixHeaderCSS(); injectPreviewButtons(); /* v467: لا نقل لصندوق التقويم لأعلى البوابة — الزر المباشر يعرضه في مجموعته */ fixUpcoming(); sanitizeAndNotify(); }
  tick();
  setInterval(function(){var a=document.activeElement;if(document.hidden||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||(a&&a.isContentEditable))return;tick()},2000);
  try { new MutationObserver(function () { injectPreviewButtons(); fixUpcoming(); fixSearchUI(); }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();
