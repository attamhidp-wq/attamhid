/* v471 (2026-12-19): آخر عيبين بعد تحقق v470 الحي.
   1) بوابة الطالب: صفر صناديق تقويم عند الدخول/العودة؛ الصندوق مصنَّف pv=crs
      في v467 فيخفيه pv180 ما لم تكن مجموعة crs مفتوحة (تظهر فقط بعد ضغط رابط
      الترويسة). هنا: صندوق واحد مرئي قرب الأعلى دائماً في بوابة الطالب —
      إلغاء تصنيف pv، إزالة pv-off، موضع بعد «مواعيد قادمة»، إزالة أي تكرار.
   2) زر إشعار التقويم غائب في تبويب التقويم بالإدارة: بطاقة العام الحقيقية
      details.v51box بعنوان «العام الدراسي 1448/1449هـ» لا details.box بعنوان
      «التقويم الأكاديمي للعام الدراسي…» الذي اشترطه v470، فلم يُحقن الزر أبداً.
      هنا الحقن داخل فقرة أزرار البطاقة نفسها (بجانب PDF) بمراقب DOM يعيد
      الحقن عند كل إعادة رسم، بعدد المستلمين، إرسال مرة واحدة ثم «أُرسل ✓».
      ملاحظة: notify() يقصّ outbox عند 500 فلا ينمو الطول؛ التحقق بموضوع
      الإشعار في الصادر لا بنموّ الطول. علم v470 قد وُضع دون إرسال فلا يُعتمد. */
(function () {
  var W = window;
  try { W.__BUILD__='v474'; } catch (e) {}
  function role() { try { return (typeof me !== 'undefined' && me && me.r) || null; } catch (e) { return null; } }
  var TITLE = /التقويم الأكاديمي للعام الدراسي 1448\/1449|Academic Calendar for the Academic Year 1448\/1449/;

  function studentBox() {
    try {
      if (!/^#\/student\b/.test(location.hash || '')) return;
      var app = document.querySelector('#app');
      if (!app || (app.textContent || '').length < 40) return;
      var boxes = Array.prototype.slice.call(
        app.querySelectorAll('.c62p,.c62pub,[data-v467-cal],details.box,section.box'))
        .filter(function (b) { return TITLE.test(b.textContent || ''); });
      boxes = boxes.filter(function (b) {
        return !boxes.some(function (o) { return o !== b && o.contains(b); });
      });
      var box = boxes.find(function (b) {
        return b.querySelector('button[onclick*="cal62dl("],button[data-v466-preview]');
      }) || boxes[0] || null;
      if (!box) {
        if (W.V467CAL && W.V467CAL.ensure) box = W.V467CAL.ensure();
        if (!box) return;
      }
      boxes.forEach(function (b) { if (b !== box) b.remove(); });
      box.removeAttribute('data-pv');
      box.removeAttribute('data-pv180');
      box.classList.remove('pv-off');
      box.setAttribute('data-v471-cal', '1');
      box.style.display = 'block';
      box.style.opacity = '1';
      box.style.visibility = 'visible';
      if (box.tagName === 'DETAILS') box.open = true;
      var upcoming = Array.prototype.slice.call(app.querySelectorAll('details.box,section.box,.box'))
        .find(function (b) { return b !== box && /مواعيد قادمة|Upcoming/.test(b.textContent || ''); });
      var anchor = upcoming && upcoming.parentNode === app ? upcoming : null;
      if (anchor) {
        if (anchor.nextSibling !== box) app.insertBefore(box, anchor.nextSibling);
      } else if (box.parentNode !== app || app.firstElementChild !== box) {
        app.insertBefore(box, app.firstChild);
      }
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
  function cal() { try { return S && S.v51 && S.v51.cal61; } catch (e) { return null; } }
  function publishedYear() {
    var c = cal();
    return c && (c.years || []).find(function (y) { return y.state === 'published'; });
  }
  function priorNotice() {
    try {
      return (S.outbox || []).some(function (o) {
        return o && /التقويم الأكاديمي \/ Academic Calendar/.test(String(o.subject || ''));
      });
    } catch (e) { return false; }
  }
  function noticeDone() {
    var c = cal();
    return !!((c && c.v471notified) || priorNotice());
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
        if (!c.v471notified) { c.v471notified = new Date().toISOString(); persist(); }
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
      c.v471notified = new Date().toISOString();
      c.v470notified = c.v470notified || c.v471notified;
      W.__v471notice = { sent: sent, at: c.v471notified };
      persist();
      return 'sent:' + sent;
    } catch (e) { busy = false; return 'error'; }
  }
  W.__v471sendNotice = function () { var r = sendNotice(); noticeButton(); return r; };

  function adminCalCard() {
    var btns = document.querySelectorAll('#app button[onclick*="cal62dl("]');
    for (var i = 0; i < btns.length; i++) {
      var card = btns[i].closest && btns[i].closest('details.v51box,details.box,section.box');
      if (card && /العام الدراسي|Academic year/.test(card.textContent || '')) {
        return { card: card, pdfBtn: btns[i] };
      }
    }
    return null;
  }
  function noticeButton() {
    try {
      if (role() !== 'admin') return;
      var found = adminCalCard();
      if (!found) return;
      var done = noticeDone();
      var label = done ? 'إشعار التقويم: أُرسل ✓'
        : 'إرسال إشعار التقويم (' + recipients().length + ' مستلماً)';
      var old = document.getElementById('v471noticeBtn');
      if (old && found.card.contains(old)) {
        old.textContent = label; old.disabled = done; return;
      }
      if (old) old.remove();
      var b = document.createElement('button');
      b.id = 'v471noticeBtn'; b.type = 'button'; b.className = 'btn';
      b.textContent = label; b.disabled = done;
      b.onclick = function () { W.__v471sendNotice(); };
      var p = found.pdfBtn.parentNode;
      if (p) { p.appendChild(document.createTextNode(' ')); p.appendChild(b); }
      else found.card.appendChild(b);
    } catch (e) {}
  }

  function tick() {
    try { W.__BUILD__='v474'; } catch (e) {}
    studentBox();
    if (role() === 'admin') { sendNotice(); noticeButton(); }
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
