-- v463: السماح لخريج سابق بالتسجيل من جديد كطالب مستجد بحساب مستقل،
-- ومنع التكرار الحقيقي فقط: طلب قيد المراجعة، أو طالب نشط في الفصل نفسه.
-- يُطبَّق في Supabase SQL Editor (إدارة مركزية). لا يغيّر أي سجل قائم.
-- ملاحظة: v155_dup_check الحالي ملفوف بمحدّد v196؛ هذه الدالة جديدة مستقلة.

create or replace function public.v463_dup_check(nid text, email text, phone text)
returns text
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  n text := regexp_replace(coalesce(nid,''), '\D', '', 'g');
  e text := lower(trim(coalesce(email,'')));
  p text := regexp_replace(coalesce(phone,''), '\D', '', 'g');
  cur_term text;
begin
  -- الفصل الحالي من الإعدادات إن وُجد، وإلا لا حسم بالفصل
  select data->>'term' into cur_term from public.settings where key = 'home' limit 1;

  -- 1) طلب قيد المراجعة بالبيانات نفسها: مانع حقيقي
  if exists (
    select 1 from public.requests r
    where coalesce(r.data->>'status','') in ('قيد المراجعة','بانتظار المستندات','جديد')
      and coalesce(r.data->>'deleted','') not in ('true','t','1')
      and (
        (length(n) >= 5 and regexp_replace(coalesce(r.data->>'pid',''), '\D','','g') = n)
        or (e <> '' and lower(trim(coalesce(r.data->>'email',''))) = e)
        or (length(p) >= 7 and regexp_replace(coalesce(r.data->>'phone',''), '\D','','g') = p)
      )
  ) then
    return 'pending';
  end if;

  -- 2) طالب نشط (غير متخرج/منسحب/مفصول/محذوف/مكرر معزول) في الفصل الحالي:
  --    مانع حقيقي. المتخرج وحده لا يمنع أبداً.
  if exists (
    select 1 from public.students s
    where coalesce(s.data->>'deleted','') not in ('true','t','1')
      and coalesce(s.data->>'dup357','') in ('','false','f','0')
      and coalesce(s.data->>'status','') !~ '(متخرج|خريج|منسحب|مفصول|محروم|موقوف|graduat|withdr|dismiss)'
      and (cur_term is null or cur_term = ''
           or coalesce(s.data->>'regTerm64', s.data->>'term', s.data->>'semester','') = cur_term
           or coalesce(s.data->>'status','') ~ '(منتظم|مقبول)')
      and (
        (length(n) >= 5 and regexp_replace(coalesce(s.data->>'pid',''), '\D','','g') = n)
        or (e <> '' and lower(trim(coalesce(s.data->>'email',''))) = e)
        or (length(p) >= 7 and regexp_replace(coalesce(s.data->>'phone',''), '\D','','g') = p)
      )
  ) then
    return 'student';
  end if;

  return null;  -- خريج سابق أو بيانات جديدة: يُسمح بالتسجيل
end $$;

revoke all on function public.v463_dup_check(text,text,text) from public;
grant execute on function public.v463_dup_check(text,text,text) to anon, authenticated;

-- تحقق سريع بعد التطبيق (لا يغيّر شيئاً):
-- select public.v463_dup_check('', '', '');            -- متوقع null
-- select public.v463_dup_check('0000000000','none@example.com','0500000000'); -- متوقع null
