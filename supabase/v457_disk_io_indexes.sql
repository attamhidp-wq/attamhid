-- v457: فهارس تخفيف إدخال/إخراج القرص (تنبيه Supabase Disk IO 2026-12-17)
-- لا يُطبَّق تلقائياً من المستودع: يُنفَّذ مرة واحدة من لوحة Supabase (SQL Editor)
-- أو عبر أي قناة SQL معتمدة، ثم يُتحقق من وجود الفهارس. كلها IF NOT EXISTS وقابلة للتراجع بـ DROP INDEX.
-- الاستعلامات الحارة في supabase/functions/v63-accounts:
--   طابور إعادة البريد: status='failed' and attempts<5 order by at desc limit 100
--   كشف الارتداد/التسليم والتكرار: ilike(to_addr) مع delivery/status وat
--   سجل البريد والحسابات: order by at desc؛ بحث الحساب بـ ref_id

create index if not exists v457_mail_log_failed_at
  on public.v63_mail_log (at desc)
  where status = 'failed' and attempts < 5;

create index if not exists v457_mail_log_addr_at
  on public.v63_mail_log (lower(to_addr), at desc);

create index if not exists v457_mail_log_at
  on public.v63_mail_log (at desc);

create index if not exists v457_acc_ref
  on public.v83_acc (ref_id);

create index if not exists v457_profiles_ref
  on public.profiles (ref_id);

create index if not exists v457_acc_log_at
  on public.v63_acc_log (at desc);

-- طوابير الإشعارات/الإعلانات/فيسبوك (تُمسح دورياً):
create index if not exists v457_push_q_pending
  on public.v293_push_q (at)
  where sent_at is null and tries < 3;

-- اختياري منفصل (قرار إداري): مهمة v138_ann_tick تعمل كل دقيقة وتمسح طابورَي
-- الإعلانات وفيسبوك؛ تخفيضها إلى كل 5 دقائق يقلل المسح 5 مرات مقابل تأخير
-- إعلان/منشور حتى 5 دقائق. لا يُنفَّذ إلا بقرار صريح:
-- do $$ begin perform cron.unschedule('v138_ann_tick'); exception when others then null; end $$;
-- select cron.schedule('v138_ann_tick', '*/5 * * * *', 'select public.v138_tick()');
