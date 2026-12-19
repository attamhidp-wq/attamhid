/* v469: بقايا التقويم بعد التحقق الحي v468 (2026-12-19)
   1) صندوقا تقويم مكرران أعلى بوابة الطالب بعد العودة #/calendar ← #/student:
      كل إعادة رسم (go المتكررة في v468 + خطاف cal62) تحقن صندوقاً جديداً، وإزالة
      التكرار في v467 تعمل بفاصل 1.2ث فيظهر الصندوقان معاً. هنا إزالة فورية بمراقب
      DOM وفاصل قصير: صندوق واحد فقط في كل حالة/إعادة رسم، في البوابتين.
   2) ترويسة الإدارة/البريد: رابط «الهيئة» يُقتطع بصرياً («الـ») لأن قائمة الروابط
      تنضغط داخل عرض التمرير بجانب أزرار أكثر. عند الضيق تنزل القائمة سطراً ثانياً
      كامل العرض بدل قصّ أي رابط، ولا تداخل مع زر «عربي» في أي سطح.
   3) إشعار التقويم لم يصل الطابور/السجل رغم v468: علمه قد وُضع في جلسة لم يكتمل
      فيها الإرسال/الحفظ، أو لم يُستدعَ أصلاً. علم جديد v469 بعد التحقق من عدم وجود
      أي قيد سابق بموضوع التقويم في صندوق الصادر؛ إن وُجد قيد لا إعادة إرسال.
      لا يُوضع العلم إلا بعد استدعاء notify فعلياً لمستلمين محمَّلين (≥5)، مرة واحدة
      بلا تكرار لكل بريد وبحد 500. لا تغيير في التواريخ. */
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

  /* 1) صندوق تقويم واحد فقط */
  function dedupeBoxes() {
    try {
      if (!onPortal() || !role()) return;
      var app = document.querySelector('#app');
      if (!app) return;
      var boxes = Array.prototype.slice.call(app.querySelectorAll('.c62p'));
      if (boxes.length < 2) return;
      /* يُبقى الصندوق المرئي ذو الأزرار، وإلا الأول */
      var keep = boxes.find(function (b) {
        return b.offsetParent !== null && !b.classList.contains('pv-off') &&
          b.querySelector('button[onclick*="cal62dl("],button[data-v466-preview]');
      }) || boxes[0];
      boxes.forEach(function (b) { if (b !== keep) b.remove(); });
    } catch (e) {}
  }

  /* 2) ترويسة بلا اقتطاع في كل الأسطح */
  function headerCSS() {
    try {
      if (document.getElementById('v469hdr')) return;
      var st = document.createElement('style');
      st.id = 'v469hdr';
      st.textContent =
        '.h69-ln>a{flex:0 0 auto!important;white-space:nowrap!important;text-overflow:clip!important}' +
        '.h69-ac{flex:none!important;position:relative;z-index:2}' +
        '@media(max-width:1500px){' +
          '.h69{flex-wrap:wrap!important;height:auto!important}' +
          '.h69-ln{order:3!important;flex:1 1 100%!important;max-width:100%!important;' +
            'overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none}' +
          '.h69-ln::-webkit-scrollbar{display:none}' +
          '.h69-ln>a{padding-inline:7px!important;font-size:13.5px!important}' +
        '}' +
        '@media(max-width:760px){.h69-ln>a{padding-inline:6px!important;font-size:13px!important}}';
      document.head.appendChild(st);
    } catch (e) {}
  }

  /* 3) إشعار التقويم مرة واحدة فعلياً */
  var noticeDone = false;
  function notifyOnce() {
    try {
      if (noticeDone || role() !== 'admin') return;
      var cal = S && S.v51 && S.v51.cal61;
      if (!cal || !Array.isArray(cal.years)) return;
      if (cal.v469notified) { noticeDone = true; return; }
      var y = cal.years.find(function (x) { return x.id === 'AY2026'; });
      if (!y || y.state !== 'published' || typeof notify !== 'function') return;
      /* قيد سابق بموضوع التقويم في الصادر = أُرسل/في الطابور؛ لا تكرار */
      var prior = (S.outbox || []).some(function (o) {
        return o && /التقويم الأكاديمي|Academic Calendar/.test(String(o.subject || ''));
      });
      if (prior) {
        noticeDone = true;
        cal.v469notified = new Date().toISOString();
        try { if (W.__c51 && __c51.setTouch) __c51.setTouch('cal61'); } catch (e) {}
        try { if (typeof save === 'function') save(); } catch (e) {}
        return;
      }
      var seen = {}, list = [];
      (S.students || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
      (S.faculty || []).forEach(function (t) { if (t.email) list.push(t.email); });
      ((S.v51 && S.v51.members) || []).forEach(function (t) { if (!t.deleted && t.email) list.push(t.email); });
      var uniq = list.filter(function (e) {
        e = String(e).trim().toLowerCase();
        return /^\S+@\S+\.\S+$/.test(e) && !seen[e] && (seen[e] = 1);
      }).slice(0, 500);
      if (uniq.length < 5) return; /* المستلمون لم يُحمَّلوا بعد؛ نعيد المحاولة بلا وضع علم */
      noticeDone = true;
      uniq.forEach(function (e) {
        try { notify(e, 'التقويم الأكاديمي / Academic Calendar', [
          'أُعلن التقويم الأكاديمي للعام الدراسي 1448/1449هـ (2026/2027م). بداية دراسة الفصل الثاني يوم الأحد 17 يناير 2027م، وتسجيل المقررات من 20 ديسمبر 2026 إلى 2 يناير 2027م. التفاصيل: https://attamhid.com/#/calendar',
          'The Academic Calendar for the Academic Year 1448/1449 AH (2026/2027 AD) has been published. Second-semester classes begin Sunday 17 January 2027; course registration runs 20 December 2026 to 2 January 2027. Details: https://attamhid.com/#/calendar'
        ]); } catch (x) {}
      });
      cal.v469notified = new Date().toISOString();
      cal.v468notified = cal.v468notified || cal.v469notified;
      cal.v466notified = cal.v466notified || cal.v469notified;
      cal.v465notified = cal.v465notified || cal.v469notified;
      W.__v469notice = { sent: uniq.length, at: cal.v469notified };
      try { if (W.__c51 && __c51.setTouch) __c51.setTouch('cal61'); } catch (e) {}
      try { if (typeof save === 'function') save(); } catch (e) {}
    } catch (e) {}
  }

  function tick() { headerCSS(); dedupeBoxes(); notifyOnce(); }
  tick();
  setInterval(function(){var a=document.activeElement;if(document.hidden||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||(a&&a.isContentEditable))return;tick()},2000);
  try {
    var busy = false;
    new MutationObserver(function () {
      if (busy) return; busy = true;
      /* إزالة التكرار في نفس الإطار قبل أن يراه المستخدم */
      requestAnimationFrame(function () { busy = false; dedupeBoxes(); });
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  window.addEventListener('hashchange', function () { setTimeout(tick, 60); });
})();
