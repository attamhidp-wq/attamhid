/* v467: إصلاح زر «التقويم الأكاديمي» المباشر في بوابتي الطلاب وأعضاء هيئة التدريس.
   السبب: الزر الموجود أصلاً (دليل خدمات البوابة #svc361 وتبويب pv180) كان يحوّل إلى
   #/calendar أو مجموعة pv180 بينما صندوق التقويم .c62p المنقول لأعلى البوابة في v466
   خارج تصنيف المجموعات (عند الأساتذة تُحسب العناصر بعد .tabs فقط)، فتظهر صفحة/قسم
   فارغ شفاف دون تقويم، مع صندوق مكرر في الأعلى.
   الإصلاح: الزر المباشر نفسه يعرض التقويم المعلن داخل البوابة (صندوق واحد، مصنَّف في
   مجموعته، مفتوحاً ومرئياً مع معاينة/PDF/PNG/JPG)، ومسار #/calendar لا يبقى فارغاً
   أبداً (احتياط من بيانات العام المعلن)، وزر عودة للبوابة. لا تغيير في التواريخ. */
(function () {
  var W = window;
  function lang() {
    try { if (localStorage.getItem('tl3') === 'bn') return 'bn'; } catch (e) {}
    return (typeof LG !== 'undefined' && LG === 'en') ? 'en' : 'ar';
  }
  function L(ar, en, bn) { var l = lang(); return l === 'en' ? en : (l === 'bn' && bn) ? bn : ar; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function role() {
    try {
      if (typeof me === 'undefined' || !me) return null;
      if (me.r === 'student') return 'student';
      if (me.r === 'faculty') return 'faculty';
    } catch (e) {}
    return null;
  }
  function onPortal() { return /^#\/(student|fp)\b/.test(location.hash || ''); }
  function group() { return role() === 'faculty' ? 'cal' : 'crs'; }
  function years() {
    try { return (S && S.v51 && S.v51.cal61 && S.v51.cal61.years) || []; } catch (e) { return []; }
  }
  function published() { return years().find(function (y) { return y.state === 'published'; }) || null; }

  function fallbackHTML() {
    var y = published();
    var terms = (y && y.terms && y.terms.length) ? y.terms : ((W.V465CAL && W.V465CAL.terms) || []);
    var id = y ? y.id : 'AY2026';
    var html = '<details class="box c62p" open data-v467-cal="1"><summary><b>' +
      esc(L('التقويم الأكاديمي للعام الدراسي 1448/1449هـ (2026/2027م)',
            'Academic Calendar for the Academic Year 1448/1449 AH (2026/2027 AD)',
            'একাডেমিক ক্যালেন্ডার 1448/1449 হিজরি (2026/2027)')) + '</b></summary>';
    terms.slice().sort(function (a, b) { return a.start < b.start ? -1 : 1; }).forEach(function (t) {
      html += '<h4>' + esc(L(t.n === 2 ? 'الفصل الدراسي الثاني' : 'الفصل الدراسي الأول',
                             t.n === 2 ? 'Second Semester' : 'First Semester')) + '</h4>' +
        '<div style="overflow:auto"><table style="width:100%"><thead><tr><th>' + esc(L('الإجراء', 'Event')) +
        '</th><th>' + esc(L('البداية', 'Start')) + '</th><th>' + esc(L('النهاية', 'End')) + '</th></tr></thead><tbody>' +
        (t.events || []).map(function (e) {
          return '<tr' + (e.cat === 'holiday' ? ' class="c62-hol"' : '') + '><td>' +
            esc(lang() === 'en' ? (e.en || e.ar || '') : (e.ar || '')) + '</td><td dir="ltr">' + esc(e.start || '') +
            '</td><td dir="ltr">' + esc(e.end || e.start || '') + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    });
    html += '<p><button type="button" class="btn s" data-v466-preview="' + esc(id) + '">' +
      esc(L('معاينة', 'Preview', 'প্রিভিউ')) + '</button> ' +
      ['pdf', 'png', 'jpg'].map(function (f) {
        return '<button type="button" class="btn s" onclick="V51.h.cal62dl(\'' + esc(id) + '\',\'' + f + '\')">' + f.toUpperCase() + '</button>';
      }).join(' ') + '</p></details>';
    return html;
  }

  function ensureBox() {
    var app = document.querySelector('#app');
    if (!app) return null;
    var boxes = Array.prototype.slice.call(app.querySelectorAll('.c62p'));
    var box = boxes[0] || null;
    boxes.slice(1).forEach(function (b) { b.remove(); }); /* صندوق واحد فقط، لا تكرار في الأعلى */
    if (!box) {
      var html = '';
      try { if (typeof V51 !== 'undefined' && V51.pubBox62) html = V51.pubBox62('c62p') || ''; } catch (e) {}
      if (!html || html.indexOf('cal62dl') < 0) html = fallbackHTML();
      var wrap = document.createElement('div');
      wrap.innerHTML = html;
      box = wrap.firstElementChild;
      if (!box) return null;
      var svc = app.querySelector('#svc361');
      var nav = app.querySelector('.pv180, .pn69, .tabs');
      var anchor = svc || nav;
      if (anchor && anchor.parentNode === app) app.insertBefore(box, anchor.nextSibling);
      else app.appendChild(box);
    }
    box.dataset.pv = group();
    box.dataset.pv180 = '1';
    box.setAttribute('data-v467-cal', '1');
    return box;
  }

  function showInPortal(scroll) {
    var box = ensureBox();
    if (!box) return false;
    try { sessionStorage.setItem('pv180_' + role(), group()); } catch (e) {}
    try { if (typeof V51 !== 'undefined' && V51.pv180) V51.pv180(role(), group(), 0); } catch (e) {}
    box.classList.remove('pv-off');
    box.style.display = '';
    box.style.opacity = '1';
    box.style.visibility = 'visible';
    if (box.tagName === 'DETAILS') box.open = true;
    if (scroll !== false) {
      try { box.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {}
    }
    return true;
  }
  W.V467CAL = { show: showInPortal, ensure: ensureBox };

  /* الزر المباشر الموجود: رابط #/calendar داخل البوابة يعرض التقويم داخلها لا صفحة فارغة */
  document.addEventListener('click', function (ev) {
    try {
      var a = ev.target.closest && ev.target.closest('a[href="#/calendar"]');
      if (a && onPortal() && role()) {
        ev.preventDefault();
        showInPortal(true);
        return;
      }
      var b = ev.target.closest && ev.target.closest('[data-g]');
      if (b && onPortal() && role()) {
        var g = b.getAttribute('data-g');
        if ((role() === 'faculty' && g === 'cal') || (role() === 'student' && g === 'crs')) {
          setTimeout(function () { showInPortal(g === 'cal'); }, 80);
        }
      }
    } catch (e) {}
  }, true);

  /* مسار #/calendar نفسه: لا صفحة فارغة/شفافة أبداً، مع عودة للبوابة */
  function fixCalendarRoute() {
    try {
      if (!/^#\/calendar\b/.test(location.hash || '')) return;
      var app = document.querySelector('#app');
      if (!app) return;
      var has = app.querySelector('.c62pub, .c62p, [data-v467-cal]');
      var txt = (app.textContent || '').replace(/\s+/g, ' ');
      if (!has || txt.length < 80 || /لا يوجد تقويم معلن|No calendar is published/.test(txt)) {
        var r = role();
        app.innerHTML = '<section class="box"><h2>' + esc(L('التقويم الأكاديمي', 'Academic Calendar')) + '</h2>' +
          (r ? '<p><a class="btn s" href="#/' + (r === 'faculty' ? 'fp' : 'student') + '">' +
            esc(L('عودة إلى البوابة', 'Back to portal')) + '</a></p>' : '') + fallbackHTML() + '</section>';
        var box = app.querySelector('.c62p');
        if (box) { box.classList.remove('pv-off'); box.style.display = ''; box.open = true; }
      }
    } catch (e) {}
  }

  function tick() {
    try {
      if (onPortal() && role()) {
        var box = ensureBox();
        if (box) {
          /* يبقى مصنَّفاً في مجموعته؛ لا يُنقل لأعلى البوابة ولا يُخفى بلا مجموعة */
          var cur = null;
          try { cur = sessionStorage.getItem('pv180_' + role()); } catch (e) {}
          if (cur === group()) { box.classList.remove('pv-off'); box.style.display = ''; }
        }
      }
      fixCalendarRoute();
    } catch (e) {}
  }
  tick();
  setInterval(function(){var a=document.activeElement;if(document.hidden||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||(a&&a.isContentEditable))return;tick()},2000);
  try {
    var busy = false;
    new MutationObserver(function () {
      if (busy) return; busy = true;
      setTimeout(function () { busy = false; tick(); }, 60);
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  window.addEventListener('hashchange', function () { setTimeout(tick, 80); });
})();
