-- v459: أرشفة قبل الحذف — لا يُحذف أي صف إلا بعد نسخة أرشيف موثقة (Drive/بريد)
-- 1) تصدير: select json_agg(t) from (select * from public.v63_mail_log where at < now()-interval '90 days') t;
-- 2) بعد رفع النسخة والتحقق من حجمها/عدد صفوفها، يُسجَّل التحقق ثم الحذف يدوياً بقرار.
create table if not exists public.v459_archive_verified(
  id bigserial primary key, tbl text not null, rows_count bigint not null,
  archive_ref text not null, verified_at timestamptz not null default now());
-- الحذف مقصوداً غير مفعّل هنا.
