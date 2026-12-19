/* v465: إصلاح التقويم الأكاديمي 1448/1449هـ (2026/2027م)
   - إطار الدراسة وفق تقويم جامعة الإمام: تسجيل المقررات، بداية الدراسة ونهايتها، الاختبارات.
   - الإجازات بنغلاديشية (المعهد مؤسسة بنغلاديشية): لا يوم تأسيس ولا يوم وطني سعودي
     ولا إجازات مطولة/خريف سعودية؛ إجازات بنغلاديش + عيدا الفطر والأضحى بمدى الإمام.
   - تصحيح بيانات cal61 الحية (AY2026) واعتمادها وإعلانها، وإشعار واحد عند دخول الإدارة المركزية.
   - إضافة التقويم إلى القائمة الرئيسية والتذييل والبحث، وتنبيه فترة الدراسة في البوابات. */
(function () {
  var W = window;
  function ev(id, ar, en, cat, start, end) { return { id: id, ar: ar, en: en, cat: cat, start: start, end: end || start }; }
  var TERMS = [
    { id: '2026-1', n: 1, start: '2026-08-23', end: '2027-01-07', events: [
      ev('v465a01', 'تسجيل المقررات', 'Course registration', 'reg', '2026-07-26', '2026-08-08'),
      ev('v465a02', 'بداية الدراسة', 'Classes begin', 'study', '2026-08-23'),
      ev('v465a03', 'التسجيل الإلحاقي والحذف والإضافة', 'Late registration, drop & add', 'reg', '2026-08-20', '2026-08-22'),
      ev('v465a04', 'إجازة اليوم الوطني للثورة والتضامن (بنغلاديش)', 'National Revolution and Solidarity Day (Bangladesh)', 'holiday', '2026-11-07'),
      ev('v465a05', 'آخر موعد للاعتذار أو الانسحاب', 'Last day to withdraw', 'admin', '2026-12-12'),
      ev('v465a06', 'إجازة يوم النصر (بنغلاديش)', 'Victory Day (Bangladesh)', 'holiday', '2026-12-16'),
      ev('v465a07', 'الاختبارات النهائية', 'Final examinations', 'exam', '2026-12-27', '2027-01-07'),
      ev('v465a08', 'نهاية الفصل الدراسي', 'End of semester', 'admin', '2027-01-07'),
      ev('v465a09', 'إجازة منتصف العام الدراسي', 'Mid-year break', 'holiday', '2027-01-08', '2027-01-16')
    ] },
    { id: '2026-2', n: 2, start: '2027-01-17', end: '2027-06-17', events: [
      ev('v465b01', 'تسجيل المقررات', 'Course registration', 'reg', '2026-12-20', '2027-01-02'),
      ev('v465b02', 'التسجيل الإلحاقي والحذف والإضافة', 'Late registration, drop & add', 'reg', '2027-01-14', '2027-01-16'),
      ev('v465b03', 'بداية الدراسة', 'Classes begin', 'study', '2027-01-17'),
      ev('v465b04', 'إجازة ليلة النصف من شعبان (بنغلاديش)', 'Shab-e-Barat (Bangladesh)', 'holiday', '2027-01-24'),
      ev('v465b05', 'إجازة اليوم العالمي للغة الأم (بنغلاديش)', 'International Mother Language Day (Bangladesh)', 'holiday', '2027-02-21'),
      ev('v465b06', 'إجازة عيد الفطر المبارك', 'Eid al-Fitr holiday', 'holiday', '2027-02-26', '2027-03-13'),
      ev('v465b07', 'بداية الدراسة بعد إجازة عيد الفطر', 'Classes resume after Eid al-Fitr', 'study', '2027-03-14'),
      ev('v465b08', 'إجازة يوم الاستقلال واليوم الوطني (بنغلاديش)', 'Independence and National Day (Bangladesh)', 'holiday', '2027-03-26'),
      ev('v465b09', 'إجازة رأس السنة البنغالية (باهيلا بويشاخ)', 'Bengali New Year (Pahela Baishakh)', 'holiday', '2027-04-14'),
      ev('v465b10', 'إجازة عيد الأضحى المبارك', 'Eid al-Adha holiday', 'holiday', '2027-05-07', '2027-05-22'),
      ev('v465b11', 'بداية الدراسة بعد إجازة عيد الأضحى', 'Classes resume after Eid al-Adha', 'study', '2027-05-23'),
      ev('v465b12', 'آخر موعد للاعتذار أو الانسحاب', 'Last day to withdraw', 'admin', '2027-05-22'),
      ev('v465b13', 'الاختبارات النهائية', 'Final examinations', 'exam', '2027-06-06', '2027-06-17'),
      ev('v465b14', 'إجازة عاشوراء (بنغلاديش)', 'Ashura (Bangladesh)', 'holiday', '2027-06-16'),
      ev('v465b15', 'نهاية الفصل الدراسي', 'End of semester', 'admin', '2027-06-17'),
      ev('v465b16', 'إجازة نهاية العام الدراسي للطلاب والطالبات', 'End-of-year break for students', 'holiday', '2027-06-18', '2027-08-21')
    ] }
  ];
  function isCentral() { try { return typeof me !== 'undefined' && me && me.r === 'admin' && !me.unit; } catch (e) { return false; } }
  function today() { try { return W.makkahToday ? makkahToday() : new Date().toISOString().slice(0, 10); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function fixData() {
    try {
      if (typeof S === 'undefined' || !S || !S.v51) return false;
      var cal = S.v51.cal61;
      if (!cal || !Array.isArray(cal.years)) return false;
      var y = cal.years.find(function (x) { return x.id === 'AY2026'; });
      if (!y) { y = { id: 'AY2026', terms: [] }; cal.years.push(y); }
      var sig = JSON.stringify(TERMS);
      if (y.v465sig === sig && y.state === 'published' && y.hy === '1448/1449') return true;
      y.start = '2026-08-23'; y.end = '2027-06-17';
      y.hy = '1448/1449'; y.gy = '2026/2027';
      y.terms = JSON.parse(sig);
      y.proposed = 0; delete y.hist;
      y.state = 'published';
      y.okBy = y.okBy || 'الإدارة العامة';
      y.okAt = y.okAt || new Date().toISOString();
      y.pubBy = y.pubBy || 'الإدارة العامة';
      y.pubAt = y.pubAt || new Date().toISOString();
      y.v465sig = sig;
      cal.v465fix = 1;
      if (isCentral()) {
        try { if (W.__c51 && __c51.V5 && __c51.V5.aud) __c51.V5.aud('اعتماد وإعلان التقويم الأكاديمي 1448/1449هـ بعد تصحيحه (v465)', 'AY2026', ''); } catch (e) {}
        try { if (W.__c51 && __c51.setTouch) __c51.setTouch('cal61'); } catch (e) {}
        if (!cal.v465notified && typeof notify === 'function') {
          cal.v465notified = new Date().toISOString();
          var seen = {}, list = [];
          (S.students || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
          (S.faculty || []).forEach(function (t) { if (t.email) list.push(t.email); });
          ((S.v51 && S.v51.members) || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
          list.filter(function (e) { return !seen[e] && (seen[e] = 1); }).slice(0, 500).forEach(function (e) {
            try { notify(e, 'التقويم الأكاديمي / Academic Calendar', [
              'أُعلن التقويم الأكاديمي للعام الدراسي 1448/1449هـ (2026/2027م). بداية دراسة الفصل الثاني يوم الأحد 17 يناير 2027م، وتسجيل المقررات من 20 ديسمبر 2026 إلى 2 يناير 2027م. التفاصيل: https://attamhid.com/#/calendar',
              'The Academic Calendar for the Academic Year 1448/1449 AH (2026/2027 AD) has been published. Second-semester classes begin Sunday 17 January 2027; course registration runs 20 December 2026 to 2 January 2027. Details: https://attamhid.com/#/calendar'
            ]); } catch (x) {}
          });
        }
        try { if (typeof save === 'function') save(); } catch (e) {}
        try { if (typeof go === 'function') go(); } catch (e) {}
      }
      return true;
    } catch (e) { return false; }
  }
  W.V465CAL = { terms: TERMS, fix: fixData };
  function lang() {
    try { if (localStorage.getItem('tl3') === 'bn') return 'bn'; } catch (e) {}
    return (typeof LG !== 'undefined' && LG === 'en') ? 'en' : 'ar';
  }
  function label() { var l = lang(); return l === 'en' ? 'Academic Calendar' : l === 'bn' ? 'একাডেমিক ক্যালেন্ডার' : 'التقويم الأكاديمي'; }
  function injectNav() {
    try {
      var nav = document.querySelector('.h69-ln');
      if (nav && !nav.querySelector('a[href="#/calendar"]')) {
        var a = document.createElement('a');
        a.href = '#/calendar'; a.textContent = label(); a.setAttribute('data-v465', 'cal');
        nav.appendChild(a);
      }
      var foot = document.querySelector('footer');
      if (foot && !foot.querySelector('a[href="#/calendar"]')) {
        var links = foot.querySelectorAll('a[href^="#/"]');
        if (links.length) {
          var f = document.createElement('a');
          f.href = '#/calendar'; f.textContent = label(); f.setAttribute('data-v465', 'cal');
          var last = links[links.length - 1];
          last.parentNode.insertBefore(f, last.nextSibling);
        }
      }
    } catch (e) {}
  }
  function phase() {
    var t = today();
    for (var i = 0; i < TERMS.length; i++) {
      var term = TERMS[i];
      if (t < term.start) return { phase: 'before', term: term, from: term.start };
      if (t <= term.end) {
        var hol = term.events.find(function (e) { return e.cat === 'holiday' && e.start <= t && t <= e.end && e.id !== 'v465a09' && e.id !== 'v465b16'; });
        if (hol) return { phase: 'break', term: term, event: hol };
        var exam = term.events.find(function (e) { return e.cat === 'exam' && e.start <= t && t <= e.end; });
        if (exam) return { phase: 'exam', term: term, event: exam };
        return { phase: 'study', term: term };
      }
    }
    return { phase: 'between', term: TERMS[1] };
  }
  W.V465CAL.phase = phase;
  function portalNotice() {
    try {
      var h = location.hash || '';
      if (!/#\/(student|fp|att)\b/.test(h)) return;
      var ph = phase(), app = document.querySelector('#app') || document.body;
      var old = document.querySelector('[data-v465-notice]');
      if (ph.phase === 'study' && today() < '2027-01-17') {
        ph = { phase: 'sem2soon', term: TERMS[1], from: '2027-01-17' };
      } else if (ph.phase === 'study') { if (old) old.remove(); return; }
      var msg = ph.phase === 'sem2soon'
        ? 'محاضرات الفصل الدراسي الثاني تبدأ يوم الأحد 17 يناير 2027م بإذن الله، والجدول الأسبوعي للاطّلاع والاستعداد. / Second-semester lectures begin Sunday 17 January 2027; the weekly timetable is for preparation.'
        : ph.phase === 'before'
        ? 'تبدأ الدراسة يوم الأحد 17 يناير 2027م بإذن الله، وهذا الجدول الأسبوعي للاطّلاع والاستعداد. / Classes begin Sunday 17 January 2027; this weekly timetable is for preparation.'
        : ph.phase === 'exam'
          ? 'فترة الاختبارات النهائية، لا محاضرات في هذه الفترة. / Final examinations period — no lectures.'
          : 'إجازة: ' + (ph.event ? ph.event.ar : '') + '، وتستأنف الدراسة بعدها بإذن الله. / Break: ' + (ph.event ? ph.event.en : '') + '.';
      if (!old) {
        var d = document.createElement('div');
        d.setAttribute('data-v465-notice', '1');
        d.style.cssText = 'margin:12px;padding:12px 16px;border:1px solid #1B3560;border-radius:10px;background:#eef3fb;color:#14284B;font-weight:600';
        d.textContent = msg;
        app.insertBefore(d, app.firstChild);
      } else if (old.textContent !== msg) old.textContent = msg;
      if (ph.phase !== 'sem2soon') document.querySelectorAll('a,button').forEach(function (el) {
        var tx = (el.textContent || '').trim();
        if (/الانضمام إلى المحاضرة|Join (the )?lecture/i.test(tx)) el.style.display = 'none';
      });
    } catch (e) {}
  }
  function searchInject() {
    try {
      document.querySelectorAll('input[type="search"],input[placeholder*="بحث"],input[placeholder*="Search"]').forEach(function (inp) {
        if (inp.__v465) return; inp.__v465 = 1;
        inp.addEventListener('input', function () {
          setTimeout(function () {
            var q = (inp.value || '').trim();
            if (!/تقويم|calendar|ক্যালেন্ডার/i.test(q)) return;
            var box = inp.closest('div');
            for (var i = 0; i < 4 && box && !box.querySelector('a'); i++) box = box.parentElement;
            if (box && !box.querySelector('a[href="#/calendar"]')) {
              var a = document.createElement('a');
              a.href = '#/calendar'; a.textContent = label() + ' — 1448/1449هـ (2026/2027م)';
              a.style.cssText = 'display:block;padding:10px 14px;font-weight:700';
              box.appendChild(a);
            }
          }, 350);
        });
      });
    } catch (e) {}
  }
  function tick() { fixData(); injectNav(); portalNotice(); searchInject(); }
  tick();
  setInterval(function(){var a=document.activeElement;if(document.hidden||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||(a&&a.isContentEditable))return;tick()},2000);
  try { new MutationObserver(function () { injectNav(); portalNotice(); searchInject(); }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();
