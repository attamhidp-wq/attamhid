/* v468: إصلاحات إعادة الإنتاج الحي 2026-12-19
   1) الرجوع #/calendar ← #/student أو #/fp: لا هيكل تحميل فارغ طويل — إعادة رسم قسرية
      حتى يظهر محتوى البوابة فعلياً.
   2) تبويب «التقويم الأكاديمي» داخل بوابة الأساتذة: صندوق التقويم يُعاد لموضعه بعد
      التبويبات (عناصر pv180 عند الأساتذة تُحسب بعد .tabs فقط، والصندوق المنقول للأعلى
      في v466 كان خارجها فلا يظهر عند اختيار التبويب) ويُعرض مفتوحاً بأزراره.
   3) إشعار إعلان التقويم: لم يصل بريد ولا ظهر في الطابور/السجل؛ أعلام v465/v466
      وُضعت قبل اكتمال تحميل المستلمين فمنعت الإرسال. علم مستقل v468 يرسل مرة واحدة
      عند دخول الإدارة المركزية بعد تحميل المستلمين، بلا تكرار لكل بريد.
   4) ترويسة: روابط القائمة لا تُقتطع («المكتبة» لا تصير «المكت») — تمرير أفقي
      عند الضيق بدل القص، مع تصغير الحشو تدريجياً. */
(function () {
  var W = window;
  function role() {
    try {
      if (typeof me === 'undefined' || !me) return null;
      if (me.r === 'student') return 'student';
      if (me.r === 'faculty') return 'faculty';
      if (me.r === 'admin') return 'admin';
    } catch (e) {}
    return null;
  }
  function onPortal() { return /^#\/(student|fp)\b/.test(location.hash || ''); }

  /* 4) الترويسة */
  function headerCSS() {
    try {
      if (document.getElementById('v468hdr')) return;
      var st = document.createElement('style');
      st.id = 'v468hdr';
      st.textContent =
        '.h69-ln{overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
        '.h69-ln::-webkit-scrollbar{display:none}' +
        '.h69-ln>a{flex:0 0 auto!important;white-space:nowrap!important;text-overflow:clip!important;overflow:visible!important}' +
        '@media(max-width:1280px){.h69-ln>a{padding-inline:6px!important;font-size:13px!important}}' +
        '@media(max-width:1080px){.h69-ln>a{padding-inline:5px!important;font-size:12.5px!important}}';
      document.head.appendChild(st);
    } catch (e) {}
  }

  /* 2) موضع صندوق التقويم عند الأساتذة بعد التبويبات، وعرضه عند اختيار تبويبه */
  function placeBox() {
    try {
      if (!onPortal() || !role()) return;
      var app = document.querySelector('#app');
      if (!app) return;
      var box = app.querySelector('.c62p');
      if (!box) return;
      var tabs = app.querySelector('.tabs, .pv180, .pn69');
      if (role() === 'faculty' && tabs && tabs.parentNode === app &&
          (box.compareDocumentPosition(tabs) & Node.DOCUMENT_POSITION_FOLLOWING)) {
        app.insertBefore(box, tabs.nextSibling);
      }
      box.dataset.pv = role() === 'faculty' ? 'cal' : 'crs';
      box.dataset.pv180 = '1';
    } catch (e) {}
  }
  document.addEventListener('click', function (ev) {
    try {
      var b = ev.target.closest && ev.target.closest('[data-g]');
      if (!b || !onPortal()) return;
      var g = b.getAttribute('data-g');
      if ((role() === 'faculty' && g === 'cal') || (role() === 'student' && g === 'crs')) {
        setTimeout(function () {
          placeBox();
          if (W.V467CAL && V467CAL.show) V467CAL.show(g === 'cal');
          var box = document.querySelector('#app .c62p');
          if (box) {
            box.classList.remove('pv-off');
            box.style.display = ''; box.style.opacity = '1'; box.style.visibility = 'visible';
            if (box.tagName === 'DETAILS') box.open = true;
            if (g === 'cal') { try { box.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {} }
          }
        }, 90);
      }
    } catch (e) {}
  }, true);

  /* 1) الرجوع للبوابة: رسم فوري لا هيكل فارغ */
  var returnTries = 0, returnTimer = null;
  function appHasContent() {
    var app = document.querySelector('#app');
    if (!app) return false;
    var txt = (app.textContent || '').replace(/\s+/g, ' ').trim();
    var skel = app.querySelector('.sk129');
    return txt.length > 120 && !skel;
  }
  function forceRender() {
    try {
      if (!onPortal()) return;
      if (appHasContent()) { returnTries = 0; return; }
      if (returnTries++ > 12) return;
      try { W.__goK = ''; } catch (e) {}
      try { if (typeof go === 'function') go(); } catch (e) {}
      placeBox();
      clearTimeout(returnTimer);
      returnTimer = setTimeout(forceRender, 450);
    } catch (e) {}
  }
  window.addEventListener('hashchange', function () {
    returnTries = 0;
    setTimeout(forceRender, 120);
  });

  /* 3) إشعار التقويم مرة واحدة فعلياً */
  var noticeTried = false;
  function notifyOnce() {
    try {
      if (noticeTried || role() !== 'admin') return;
      var cal = S && S.v51 && S.v51.cal61;
      if (!cal || !Array.isArray(cal.years) || cal.v468notified) return;
      var y = cal.years.find(function (x) { return x.id === 'AY2026'; });
      if (!y || y.state !== 'published' || typeof notify !== 'function') return;
      var seen = {}, list = [];
      (S.students || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
      (S.faculty || []).forEach(function (t) { if (t.email) list.push(t.email); });
      ((S.v51 && S.v51.members) || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
      var uniq = list.filter(function (e) { return !seen[e] && (seen[e] = 1); }).slice(0, 500);
      if (uniq.length < 5) return; /* المستلمون لم يُحمَّلوا بعد؛ لا نضع العلم */
      noticeTried = true;
      cal.v468notified = new Date().toISOString();
      cal.v465notified = cal.v465notified || cal.v468notified;
      cal.v466notified = cal.v466notified || cal.v468notified;
      uniq.forEach(function (e) {
        try { notify(e, 'التقويم الأكاديمي / Academic Calendar', [
          'أُعلن التقويم الأكاديمي للعام الدراسي 1448/1449هـ (2026/2027م). بداية دراسة الفصل الثاني يوم الأحد 17 يناير 2027م، وتسجيل المقررات من 20 ديسمبر 2026 إلى 2 يناير 2027م. التفاصيل: https://attamhid.com/#/calendar',
          'The Academic Calendar for the Academic Year 1448/1449 AH (2026/2027 AD) has been published. Second-semester classes begin Sunday 17 January 2027; course registration runs 20 December 2026 to 2 January 2027. Details: https://attamhid.com/#/calendar'
        ]); } catch (x) {}
      });
      try { if (W.__c51 && __c51.setTouch) __c51.setTouch('cal61'); } catch (e) {}
      try { if (typeof save === 'function') save(); } catch (e) {}
    } catch (e) {}
  }

  function tick() { headerCSS(); placeBox(); notifyOnce(); if (onPortal() && !appHasContent()) forceRender(); }
  tick();
  setInterval(function(){var a=document.activeElement;if(document.hidden||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||(a&&a.isContentEditable))return;tick()},2000);
})();
