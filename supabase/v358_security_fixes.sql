-- v358 إصلاحات تدقيق 2026-12-15 — تُطبَّق يدوياً على قاعدة البيانات الحية بعد مراجعة الإدارة المركزية.
-- ملاحظة: التحقق الثنائي للإدارة المركزية فقط بقرار الإدارة؛ لا يُفرض على بقية الفئات.

-- 1) محو نسخ كلمات المرور التي اختارها أصحاب الحسابات (كانت محفوظة مشفّرة وقابلة للعرض).
--    تبقى كلمة المرور الأولى المؤقتة فقط حتى أول دخول وتغييرها.
update public.v83_acc
   set init_enc = null, init_exp = null
 where must_change = false and init_enc is not null;

-- 2) إيقاف إعادة إرسال الرسائل المتعثرة إلى عناوين محظورة/مرتدة نهائياً.
update public.v63_mail_log
   set attempts = 5, payload = null,
       error = coalesce(error, 'suppressed: عنوان محظور بعد ارتداد الرسائل')
 where status = 'failed' and payload is not null
   and error ilike '%suppressed%';

-- 3) تحقق يدوي مطلوب قبل التطبيق (لا يُنفَّذ آلياً لعدم وجود السياسات الحية في المستودع):
--    أ) سياسة profiles: يجب ألا يستطيع المستخدم تحديث role/ref_id الخاص به.
--       select polname, polcmd, pg_get_expr(polqual, polrelid), pg_get_expr(polwithcheck, polrelid)
--         from pg_policy where polrelid = 'public.profiles'::regclass;
--    ب) دوال is_admin()/v51_is_central(): يُفضَّل اشتراط aal2 للإدارة المركزية:
--       (auth.jwt() ->> 'aal') = 'aal2'
--    ج) سياسة إدراج requests للزوار: فرض status='قيد المراجعة' وتوليد id من الخادم
--       (trigger before insert) حتى لا يتحكم العميل فيهما.
--    د) إلغاء جلسات حساب الإدارة المركزية القديمة بعد تغيير كلمة المرور والمفتاح:
--       delete from auth.refresh_tokens where user_id = '<central-admin-user-id>';
--       (يُسجّل خروج الإدارة من كل الأجهزة؛ يُنفَّذ بموافقتها فقط)
