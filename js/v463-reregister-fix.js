/* v463: إصلاح جذري — تسجيل الخريج من جديد، منع تكرار صفوف الحفظ، إلغاء تسجيل مقرر
   1) dedupe: أي مصفوفة بيانات فيها نفس المعرّف مرتين كانت تُفشل upsert كاملاً
      (ON CONFLICT DO UPDATE cannot affect row a second time) فيضيع الحفظ كله.
      الآن تُزال النسخ المكررة (تُبقى الأحدث) قبل كل حفظ.
   2) فحص التكرار عند التسجيل: يُستعمل v463_dup_check على الخادم إن وُجد،
      وهو يمنع فقط: طلب قيد المراجعة، أو طالب نشط (غير متخرج/منسحب) في الفصل نفسه.
      الخريج السابق يسجّل من جديد بحساب مستجد دون مساس بسجله القديم.
   3) إلغاء تسجيل مقرر من الإدارة: V463.unreg(sid, courseId) مع تدقيق وحفظ. */
(function () {
  var W = window;
  function keyOf(k, e) { return String(k === 'certs' ? (e.rec || e.id) : e.id); }
  function dedupe() {
    try {
      if (typeof S === 'undefined' || !S) return 0;
      var removed = 0;
      ['students','requests','certs','faculty','programs','news','library','docReqs','subs','exams'].forEach(function (k) {
        var a = S[k]; if (!Array.isArray(a) || a.length < 2) return;
        var seen = {}, out = [];
        for (var i = a.length - 1; i >= 0; i--) {           // الأحدث أولاً: تُبقى آخر نسخة
          var e = a[i]; if (!e || (e.id == null && e.rec == null)) { out.unshift(e); continue; }
          var id = keyOf(k, e);
          if (seen[id]) { removed++; continue; }
          seen[id] = 1; out.unshift(e);
        }
        if (out.length !== a.length) S[k] = out;
      });
      return removed;
    } catch (x) { return 0; }
  }
  W.V463 = W.V463 || {};
  W.V463.dedupe = dedupe;

  /* لفّ الحفظ: إزالة التكرار قبل أي دفع إلى Supabase */
  try {
    if (typeof sbPush === 'function' && !sbPush.__v463) {
      var _push = sbPush;
      sbPush = function () { dedupe(); return _push.apply(this, arguments); };
      sbPush.__v463 = 1;
    }
  } catch (x) {}
  try {
    if (typeof save === 'function' && !save.__v463) {
      var _save = save;
      save = function () { dedupe(); return _save.apply(this, arguments); };
      save.__v463 = 1;
    }
  } catch (x) {}
  setInterval(function(){if(document.hidden)return;var a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;var sig="";try{sig=["students","requests","certs","faculty","programs","news","library","docReqs","subs","exams"].map(function(k){return (window.S&&Array.isArray(S[k]))?S[k].length:0}).join(",")}catch(e){}if(sig===window.__atiDedupeSig)return;window.__atiDedupeSig=sig;dedupe()},4000);

  /* فحص تكرار التسجيل: الخريج لا يُمنع */
  function wrapRpc() {
    try {
    if (typeof sb !== 'undefined' && sb && sb.rpc && !sb.rpc.__v463) {
      var _rpc = sb.rpc.bind(sb);
      sb.rpc = function (fn, args) {
        if (fn === 'v155_dup_check' || fn === 'v135_dup_check') {
          return _rpc('v463_dup_check', args).then(function (r) {
            if (r && !r.error) return r;                    // الخادم الجديد حسم
            return _rpc(fn, args).then(function (old) {     // احتياط قبل تطبيق SQL:
              /* لا نمنع بـ student/admitted وحدهما؛ قد يكون خريجاً سابقاً.
                 المنع الحقيقي (نشط في الفصل نفسه) يحسمه الخادم بعد SQL،
                 وقبول الإدارة يتحقق قبل إنشاء الحساب. pending يبقى مانعاً. */
              if (old && (old.data === 'student' || old.data === 'admitted'))
                return { data: null, error: null };
              return old;
            });
          });
        }
        return _rpc(fn, args);
      };
      sb.rpc.__v463 = 1;
    }
    } catch (x) {}
  }
  wrapRpc(); setInterval(wrapRpc, 3000);

  /* إلغاء تسجيل مقرر من الإدارة المركزية فقط، دون مساس بالدرجات/الشهادات */
  W.V463.unreg = function (sid, courseId) {
    try {
      if (typeof me === 'undefined' || !me || me.r !== 'admin' || (W.V51 && V51.imp64))
        return { ok: false, why: 'central-admin only' };
      var st = (S.students || []).find(function (e) { return String(e.id) === String(sid); });
      if (!st) return { ok: false, why: 'student not found' };
      var before = Array.isArray(st.reg) ? st.reg.length : 0;
      st.reg = (st.reg || []).filter(function (c) { return String(c) !== String(courseId); });
      var removed = before - st.reg.length;
      if (removed) {
        st.u = new Date().toISOString();
        try { if (typeof audit === 'function') audit('إلغاء تسجيل مقرر', String(sid), String(courseId)); } catch (x) {}
        dedupe(); if (typeof save === 'function') save();
        if (typeof go === 'function') go();
      }
      return { ok: true, removed: removed, reg: st.reg.slice() };
    } catch (x) { return { ok: false, why: String(x && x.message || x) }; }
  };
  /* إلغاء كل تسجيلات مستوى من سجل (لإزالة تسجيلات خاطئة من سجل متخرج) */
  W.V463.unregLevel = function (sid, courseIds) {
    var n = 0;
    (courseIds || []).forEach(function (c) { var r = W.V463.unreg(sid, c); if (r.ok) n += r.removed; });
    return { ok: true, removed: n };
  };
})();
/* v463b: واجهة الإدارة كانت تعزل حساب الطالب المستجد (dup357) لمجرد مطابقة
   بريده/هويته لسجل متخرج، فيختفي من القوائم ولا تثبت مقرراته.
   القاعدة: حساب نشط (منتظم/مقبول) لا يُعزل أبداً بسبب متخرج؛ يُعاد من
   S.dup357 إلى S.students ويُمسح علم العزل عنه، مع حفظ. */
(function () {
  function active(s) {
    var st = String((s && s.status) || '');
    return /(منتظم|مقبول)/.test(st) && !/(متخرج|خريج|منسحب|مفصول|graduat|withdr|dismiss)/i.test(st)
      && !(s.deleted === true || s.deleted === 1 || s.deleted === 'true');
  }
  function unisolate() {
    try {
      if (typeof S === 'undefined' || !S) return 0;
      var n = 0;
      (S.students || []).forEach(function (s) {
        if (s && s.dup357 && active(s)) { delete s.dup357; n++; }
      });
      if (Array.isArray(S.dup357)) {
        for (var i = S.dup357.length - 1; i >= 0; i--) {
          var s = S.dup357[i];
          if (s && active(s)) {
            delete s.dup357;
            S.dup357.splice(i, 1);
            if (!S.students.some(function (y) { return String(y.id) === String(s.id); }))
              S.students.push(s);
            n++;
          }
        }
      }
      if (n && typeof save === 'function') save();
      return n;
    } catch (x) { return 0; }
  }
  if (window.V463) window.V463.unisolate = unisolate;
  unisolate(); setInterval(unisolate, 2500);
})();
